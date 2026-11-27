import { db, genId } from "../db";
import { getUserIdFromToken } from "../auth";

function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    headers: {
      "Content-Type": "application/json",
      "Access-Control-Allow-Origin": "*",
    },
    status,
  });
}

function tokenFrom(req: Request) {
  return req.headers.get("Authorization")?.replace("Bearer ", "") ?? null;
}

export async function handleProjects(
  req: Request,
  path: string,
): Promise<Response> {
  const userId = getUserIdFromToken(tokenFrom(req));
  const url = new URL(req.url);

  // ── GET /api/projects — active non-deleted projects with search, sort & pagination
  if (req.method === "GET" && path === "/api/projects") {
    if (!userId) return json({ error: "Unauthorized" }, 401);

    const q = url.searchParams.get("q")?.trim() || "";
    const sort = url.searchParams.get("sort") || "updated_desc";
    const page = Math.max(1, parseInt(url.searchParams.get("page") || "1", 10));
    const limit = Math.min(100, Math.max(1, parseInt(url.searchParams.get("limit") || "50", 10)));
    const offset = (page - 1) * limit;

    let orderBy = "updated_at DESC";
    if (sort === "updated_asc") orderBy = "updated_at ASC";
    else if (sort === "created_desc") orderBy = "created_at DESC";
    else if (sort === "created_asc") orderBy = "created_at ASC";
    else if (sort === "title_asc") orderBy = "title COLLATE NOCASE ASC";
    else if (sort === "title_desc") orderBy = "title COLLATE NOCASE DESC";

    let countQuery = "SELECT COUNT(*) as total FROM projects WHERE user_id = ? AND is_deleted = 0";
    let dataQuery = `
      SELECT id, title, thumbnail_url, share_id, share_expires_at,
             (share_password_hash IS NOT NULL) as has_password,
             created_at, updated_at
      FROM projects
      WHERE user_id = ? AND is_deleted = 0
    `;
    const params: any[] = [userId];

    if (q) {
      countQuery += " AND title LIKE ?";
      dataQuery += " AND title LIKE ?";
      params.push(`%${q}%`);
    }

    const totalRow = db.prepare(countQuery).get(...params) as { total: number };
    const total = totalRow?.total ?? 0;

    dataQuery += ` ORDER BY ${orderBy} LIMIT ? OFFSET ?`;
    const projects = db.prepare(dataQuery).all(...params, limit, offset);

    return json({
      projects,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit) || 1,
      },
    });
  }

  // ── GET /api/projects/trash — list trashed projects
  if (req.method === "GET" && path === "/api/projects/trash") {
    if (!userId) return json({ error: "Unauthorized" }, 401);
    const trashed = db
      .prepare(
        "SELECT id, title, thumbnail_url, share_id, deleted_at, updated_at FROM projects WHERE user_id = ? AND is_deleted = 1 ORDER BY deleted_at DESC",
      )
      .all(userId);
    return json({ projects: trashed });
  }

  // ── POST /api/projects/trash/empty — empty all trashed projects
  if (req.method === "POST" && path === "/api/projects/trash/empty") {
    if (!userId) return json({ error: "Unauthorized" }, 401);
    db.prepare("DELETE FROM projects WHERE user_id = ? AND is_deleted = 1").run(userId);
    return json({ ok: true, message: "Tempat sampah berhasil dikosongkan." });
  }

  // ── POST /api/projects — create new project
  if (req.method === "POST" && path === "/api/projects") {
    if (!userId) return json({ error: "Unauthorized" }, 401);
    let body: any;
    try {
      const text = await req.text();
      if (text.length > 5 * 1024 * 1024)
        return json({ error: "Payload terlalu besar (maks 5 MB)." }, 413);
      body = JSON.parse(text);
    } catch {
      return json({ error: "Body tidak valid" }, 400);
    }

    const id = genId("proj");
    const shareId = genId("share");
    const title = body.title ?? "Untitled";
    const thumbnailUrl = body.thumbnail_url ?? null;
    let sharePasswordHash: string | null = null;
    if (body.share_password) {
      sharePasswordHash = Bun.password.hashSync(body.share_password, { algorithm: "argon2id" });
    }
    const shareExpiresAt = body.share_expires_at ? Number(body.share_expires_at) : null;
    const now = Math.floor(Date.now() / 1000);

    db.prepare(`
      INSERT INTO projects (
        id, user_id, title, data_json, share_id, thumbnail_url,
        share_password_hash, share_expires_at, is_deleted, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 0, ?, ?)
    `).run(id, userId, title, JSON.stringify(body), shareId, thumbnailUrl, sharePasswordHash, shareExpiresAt, now, now);

    // Create Initial Version 1
    const verId = genId("ver");
    db.prepare(`
      INSERT INTO project_versions (id, project_id, version_num, title, data_json, created_at)
      VALUES (?, ?, 1, 'Versi Awal', ?, ?)
    `).run(verId, id, JSON.stringify(body), now);

    return json({ id, shareId, title, thumbnailUrl, versionId: verId });
  }

  // ── POST /api/projects/:id/restore — restore from trash
  const restoreMatch = path.match(/^\/api\/projects\/([^/]+)\/restore$/);
  if (req.method === "POST" && restoreMatch) {
    if (!userId) return json({ error: "Unauthorized" }, 401);
    const projectId = restoreMatch[1];
    const project = db.prepare("SELECT * FROM projects WHERE id = ?").get(projectId) as any;
    if (!project) return json({ error: "Not found" }, 404);
    if (project.user_id !== userId) return json({ error: "Unauthorized" }, 401);

    db.prepare("UPDATE projects SET is_deleted = 0, deleted_at = NULL, updated_at = unixepoch() WHERE id = ?").run(projectId);
    return json({ ok: true, message: "Proyek berhasil dipulihkan." });
  }

  // ── DELETE /api/projects/:id/permanent — permanently remove from database
  const permanentDeleteMatch = path.match(/^\/api\/projects\/([^/]+)\/permanent$/);
  if (req.method === "DELETE" && permanentDeleteMatch) {
    if (!userId) return json({ error: "Unauthorized" }, 401);
    const projectId = permanentDeleteMatch[1];
    const project = db.prepare("SELECT * FROM projects WHERE id = ?").get(projectId) as any;
    if (!project) return json({ error: "Not found" }, 404);
    if (project.user_id !== userId) return json({ error: "Unauthorized" }, 401);

    // Delete versions and project
    db.prepare("DELETE FROM project_versions WHERE project_id = ?").run(projectId);
    db.prepare("DELETE FROM projects WHERE id = ?").run(projectId);
    return json({ ok: true, message: "Proyek dihapus permanen." });
  }

  // ── Versioning Routes ───────────────────────────────────────────────────────

  // GET /api/projects/:id/versions — list all revision checkpoints
  const versionsMatch = path.match(/^\/api\/projects\/([^/]+)\/versions$/);
  if (req.method === "GET" && versionsMatch) {
    if (!userId) return json({ error: "Unauthorized" }, 401);
    const projectId = versionsMatch[1];
    const project = db.prepare("SELECT user_id, is_deleted FROM projects WHERE id = ?").get(projectId) as any;
    if (!project || project.is_deleted === 1) return json({ error: "Not found" }, 404);
    if (project.user_id !== userId) return json({ error: "Unauthorized" }, 401);

    const versions = db.prepare(`
      SELECT id, version_num, title, created_at, length(data_json) as size
      FROM project_versions
      WHERE project_id = ?
      ORDER BY version_num DESC
    `).all(projectId);

    return json({ versions });
  }

  // POST /api/projects/:id/versions — create a manual version snapshot checkpoint
  if (req.method === "POST" && versionsMatch) {
    if (!userId) return json({ error: "Unauthorized" }, 401);
    const projectId = versionsMatch[1];
    const project = db.prepare("SELECT * FROM projects WHERE id = ?").get(projectId) as any;
    if (!project || project.is_deleted === 1) return json({ error: "Not found" }, 404);
    if (project.user_id !== userId) return json({ error: "Unauthorized" }, 401);

    let body: any = {};
    try {
      const text = await req.text();
      if (text) body = JSON.parse(text);
    } catch {}

    const maxVerRow = db.prepare("SELECT MAX(version_num) as max_v FROM project_versions WHERE project_id = ?").get(projectId) as any;
    const nextVer = (maxVerRow?.max_v ?? 0) + 1;
    const verId = genId("ver");
    const verTitle = body.title?.trim() || `Revisi ${nextVer}`;
    const dataJson = body.data ? JSON.stringify(body.data) : project.data_json;
    const now = Math.floor(Date.now() / 1000);

    db.prepare(`
      INSERT INTO project_versions (id, project_id, version_num, title, data_json, created_at)
      VALUES (?, ?, ?, ?, ?, ?)
    `).run(verId, projectId, nextVer, verTitle, dataJson, now);

    return json({
      ok: true,
      version: {
        id: verId,
        version_num: nextVer,
        title: verTitle,
        created_at: now,
      },
    });
  }

  // GET /api/projects/:id/versions/:vId — fetch a specific version snapshot
  const singleVersionMatch = path.match(/^\/api\/projects\/([^/]+)\/versions\/([^/]+)$/);
  if (req.method === "GET" && singleVersionMatch) {
    if (!userId) return json({ error: "Unauthorized" }, 401);
    const projectId = singleVersionMatch[1];
    const versionId = singleVersionMatch[2];

    const project = db.prepare("SELECT user_id, is_deleted FROM projects WHERE id = ?").get(projectId) as any;
    if (!project || project.is_deleted === 1) return json({ error: "Not found" }, 404);
    if (project.user_id !== userId) return json({ error: "Unauthorized" }, 401);

    const version = db.prepare("SELECT * FROM project_versions WHERE id = ? AND project_id = ?").get(versionId, projectId) as any;
    if (!version) return json({ error: "Version not found" }, 404);

    return json({
      id: version.id,
      version_num: version.version_num,
      title: version.title,
      created_at: version.created_at,
      data: JSON.parse(version.data_json),
    });
  }

  // POST /api/projects/:id/versions/:vId/restore — rollback project data to this version
  const restoreVersionMatch = path.match(/^\/api\/projects\/([^/]+)\/versions\/([^/]+)\/restore$/);
  if (req.method === "POST" && restoreVersionMatch) {
    if (!userId) return json({ error: "Unauthorized" }, 401);
    const projectId = restoreVersionMatch[1];
    const versionId = restoreVersionMatch[2];

    const project = db.prepare("SELECT * FROM projects WHERE id = ?").get(projectId) as any;
    if (!project || project.is_deleted === 1) return json({ error: "Not found" }, 404);
    if (project.user_id !== userId) return json({ error: "Unauthorized" }, 401);

    const version = db.prepare("SELECT * FROM project_versions WHERE id = ? AND project_id = ?").get(versionId, projectId) as any;
    if (!version) return json({ error: "Version not found" }, 404);

    const now = Math.floor(Date.now() / 1000);
    // Update main project data
    db.prepare("UPDATE projects SET data_json = ?, updated_at = ? WHERE id = ?").run(version.data_json, now, projectId);

    // Create a checkpoint noting this restore
    const maxVerRow = db.prepare("SELECT MAX(version_num) as max_v FROM project_versions WHERE project_id = ?").get(projectId) as any;
    const nextVer = (maxVerRow?.max_v ?? 0) + 1;
    const newVerId = genId("ver");
    db.prepare(`
      INSERT INTO project_versions (id, project_id, version_num, title, data_json, created_at)
      VALUES (?, ?, ?, ?, ?, ?)
    `).run(newVerId, projectId, nextVer, `Dipulihkan dari Revisi ${version.version_num}`, version.data_json, now);

    return json({
      ok: true,
      message: `Proyek berhasil dipulihkan ke Revisi ${version.version_num}.`,
      newVersionId: newVerId,
    });
  }

  // ── Standard Project CRUD ──────────────────────────────────────────────────

  const projectMatch = path.match(/^\/api\/projects\/([^/]+)$/);

  // GET /api/projects/:id
  if (req.method === "GET" && projectMatch) {
    const project = db
      .prepare("SELECT * FROM projects WHERE id = ?")
      .get(projectMatch[1]) as any;
    if (!project || project.is_deleted === 1) return json({ error: "Not found" }, 404);
    if (project.user_id !== userId) return json({ error: "Unauthorized" }, 401);
    return json({
      ...JSON.parse(project.data_json),
      _meta: {
        id: project.id,
        title: project.title,
        shareId: project.share_id,
        thumbnailUrl: project.thumbnail_url,
        hasPassword: Boolean(project.share_password_hash),
        shareExpiresAt: project.share_expires_at,
      },
    });
  }

  // PUT /api/projects/:id
  if (req.method === "PUT" && projectMatch) {
    if (!userId) return json({ error: "Unauthorized" }, 401);
    const projectId = projectMatch[1];
    const project = db
      .prepare("SELECT * FROM projects WHERE id = ?")
      .get(projectId) as any;
    if (!project) return json({ error: "Not found" }, 404);
    if (project.user_id !== userId) return json({ error: "Unauthorized" }, 401);

    let body: any;
    try {
      const text = await req.text();
      if (text.length > 5 * 1024 * 1024)
        return json({ error: "Payload terlalu besar (maks 5 MB)." }, 413);
      body = JSON.parse(text);
    } catch {
      return json({ error: "Body tidak valid" }, 400);
    }

    const title = body.title ?? project.title;
    const thumbnailUrl = body.thumbnail_url !== undefined ? body.thumbnail_url : project.thumbnail_url;
    
    let sharePasswordHash = project.share_password_hash;
    if (body.share_password === null || body.share_password === "") {
      sharePasswordHash = null;
    } else if (typeof body.share_password === "string") {
      sharePasswordHash = Bun.password.hashSync(body.share_password, { algorithm: "argon2id" });
    }

    const shareExpiresAt = body.share_expires_at !== undefined ? (body.share_expires_at ? Number(body.share_expires_at) : null) : project.share_expires_at;
    const now = Math.floor(Date.now() / 1000);

    db.prepare(`
      UPDATE projects
      SET data_json = ?, title = ?, thumbnail_url = ?,
          share_password_hash = ?, share_expires_at = ?, updated_at = ?
      WHERE id = ?
    `).run(JSON.stringify(body), title, thumbnailUrl, sharePasswordHash, shareExpiresAt, now, projectId);

    // If requested to save version checkpoint
    if (body.save_version || body.version_title) {
      const maxVerRow = db.prepare("SELECT MAX(version_num) as max_v FROM project_versions WHERE project_id = ?").get(projectId) as any;
      const nextVer = (maxVerRow?.max_v ?? 0) + 1;
      const verId = genId("ver");
      db.prepare(`
        INSERT INTO project_versions (id, project_id, version_num, title, data_json, created_at)
        VALUES (?, ?, ?, ?, ?, ?)
      `).run(verId, projectId, nextVer, body.version_title || `Revisi ${nextVer}`, JSON.stringify(body), now);
    }

    return json({ ok: true, id: projectId, title, thumbnailUrl });
  }

  // DELETE /api/projects/:id — Soft Delete
  if (req.method === "DELETE" && projectMatch) {
    if (!userId) return json({ error: "Unauthorized" }, 401);
    const project = db
      .prepare("SELECT * FROM projects WHERE id = ?")
      .get(projectMatch[1]) as any;
    if (!project) return json({ error: "Not found" }, 404);
    if (project.user_id !== userId) return json({ error: "Unauthorized" }, 401);

    db.prepare("UPDATE projects SET is_deleted = 1, deleted_at = unixepoch() WHERE id = ?").run(projectMatch[1]);
    return json({ ok: true, message: "Proyek dipindahkan ke tempat sampah." });
  }

  // ── Protected & Shared Link Routes ──────────────────────────────────────────

  // POST /api/shared/:shareId/unlock — verify password and unlock protected project
  const shareUnlockMatch = path.match(/^\/api\/shared\/([^/]+)\/unlock$/);
  if (req.method === "POST" && shareUnlockMatch) {
    const shareId = shareUnlockMatch[1];
    const project = db
      .prepare("SELECT * FROM projects WHERE share_id = ? AND is_deleted = 0")
      .get(shareId) as any;
    if (!project) return json({ error: "Proyek tidak ditemukan" }, 404);

    // Check expiration
    const now = Math.floor(Date.now() / 1000);
    if (project.share_expires_at && now > project.share_expires_at) {
      return json({ error: "Tautan berbagi telah kedaluwarsa.", expired: true }, 410);
    }

    let body: any = {};
    try {
      body = await req.json();
    } catch {}

    const password = body.password || "";
    if (project.share_password_hash) {
      const match = Bun.password.verifySync(password, project.share_password_hash);
      if (!match) {
        return json({ error: "Kata sandi salah.", is_password_protected: true }, 401);
      }
    }

    return json({
      ok: true,
      project: {
        ...JSON.parse(project.data_json),
        _meta: {
          id: project.id,
          title: project.title,
          shareId: project.share_id,
          thumbnailUrl: project.thumbnail_url,
        },
      },
    });
  }

  // GET /api/shared/:shareId — public read-only (password & expiration guarded)
  const sharedMatch = path.match(/^\/api\/shared\/([^/]+)$/);
  if (req.method === "GET" && sharedMatch) {
    const shareId = sharedMatch[1];
    const project = db
      .prepare("SELECT * FROM projects WHERE share_id = ? AND is_deleted = 0")
      .get(shareId) as any;
    if (!project) return json({ error: "Not found" }, 404);

    // Check expiration
    const now = Math.floor(Date.now() / 1000);
    if (project.share_expires_at && now > project.share_expires_at) {
      return json({ error: "Tautan berbagi telah kedaluwarsa.", expired: true }, 410);
    }

    // Check password protection
    if (project.share_password_hash) {
      const passHeader = req.headers.get("X-Share-Password") || url.searchParams.get("password");
      if (!passHeader) {
        return json({
          error: "Tautan ini dilindungi kata sandi.",
          is_password_protected: true,
          title: project.title,
        }, 401);
      }
      const match = Bun.password.verifySync(passHeader, project.share_password_hash);
      if (!match) {
        return json({
          error: "Kata sandi salah.",
          is_password_protected: true,
          title: project.title,
        }, 401);
      }
    }

    return json({
      ...JSON.parse(project.data_json),
      _meta: {
        id: project.id,
        title: project.title,
        shareId: project.share_id,
        thumbnailUrl: project.thumbnail_url,
      },
    });
  }

  return json({ error: "Not found" }, 404);
}
