import { db, genId, logActivity, getProjectActivities, recordProjectView } from "../db";
import { verifyToken } from "../auth";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "fs";
import { detectImageFormat, sanitizeSvg } from "./upload";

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

// In-memory failed attempts tracker for password-protected shares: key -> { count, lockedUntil }
const shareFailedAttempts = new Map<string, { count: number; lockedUntil: number }>();

function clientIpFrom(req: Request): string {
  return (
    req.headers.get("x-forwarded-for")?.split(",")[0].trim() ||
    req.headers.get("x-real-ip") ||
    "127.0.0.1"
  );
}

function checkShareLockout(key: string): { locked: boolean; retryAfterSeconds: number } {
  const entry = shareFailedAttempts.get(key);
  if (!entry) return { locked: false, retryAfterSeconds: 0 };
  const now = Date.now();
  if (entry.lockedUntil > now) {
    return { locked: true, retryAfterSeconds: Math.ceil((entry.lockedUntil - now) / 1000) };
  }
  if (entry.lockedUntil > 0 && entry.lockedUntil <= now) {
    shareFailedAttempts.delete(key);
  }
  return { locked: false, retryAfterSeconds: 0 };
}

function recordShareFailedAttempt(key: string) {
  const now = Date.now();
  const entry = shareFailedAttempts.get(key) || { count: 0, lockedUntil: 0 };
  entry.count++;
  if (entry.count >= 5) {
    entry.lockedUntil = now + 15 * 60 * 1000; // 15 minutes lockout
  }
  shareFailedAttempts.set(key, entry);
}

function resetShareFailedAttempts(key: string) {
  shareFailedAttempts.delete(key);
}

function getUserInfo(token: string | null) {
  if (!token) return { userId: null, username: null };
  const user = verifyToken(token);
  return { userId: user?.userId ?? null, username: user?.username ?? null };
}

export async function handleProjects(
  req: Request,
  path: string,
): Promise<Response> {
  const token = tokenFrom(req);
  const { userId, username } = getUserInfo(token);
  const url = new URL(req.url);

  // ── GET /api/projects — active non-deleted projects with search, sort & pagination
  if (req.method === "GET" && path === "/api/projects") {
    if (!userId) return json({ error: "Unauthorized" }, 401);

    const q = url.searchParams.get("q")?.trim() || "";
    const sort = url.searchParams.get("sort") || "updated_desc";
    const parsedPage = parseInt(url.searchParams.get("page") || "1", 10);
    const parsedLimit = parseInt(url.searchParams.get("limit") || "50", 10);
    const page = Number.isFinite(parsedPage) && parsedPage >= 1 ? parsedPage : 1;
    const limit = Number.isFinite(parsedLimit) && parsedLimit >= 1 ? Math.min(100, parsedLimit) : 50;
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
             view_count, last_viewed_at,
             created_at, updated_at
      FROM projects
      WHERE user_id = ? AND is_deleted = 0
    `;
    const params: any[] = [userId];

    if (q) {
      const escapedQ = q.replace(/[\\%_]/g, "\\$&");
      countQuery += " AND (title LIKE ? ESCAPE '\\' OR data_json LIKE ? ESCAPE '\\')";
      dataQuery += " AND (title LIKE ? ESCAPE '\\' OR data_json LIKE ? ESCAPE '\\')";
      params.push(`%${escapedQ}%`, `%${escapedQ}%`);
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
    const trashedIds = db
      .prepare("SELECT id FROM projects WHERE user_id = ? AND is_deleted = 1")
      .all(userId) as { id: string }[];
    for (const row of trashedIds) {
      db.prepare("DELETE FROM project_versions WHERE project_id = ?").run(row.id);
      try {
        db.prepare("DELETE FROM project_comments WHERE project_id = ?").run(row.id);
      } catch {}
    }
    db.prepare("DELETE FROM projects WHERE user_id = ? AND is_deleted = 1").run(userId);
    logActivity(null, userId, username, "TRASH_EMPTIED", "Mengosongkan tempat sampah");
    return json({ ok: true, message: "Tempat sampah berhasil dikosongkan." });
  }

  // ── POST /api/projects/import-bundle — import portable .dflow bundle
  if (req.method === "POST" && path === "/api/projects/import-bundle") {
    if (!userId) return json({ error: "Unauthorized" }, 401);
    let body: any;
    try {
      body = await req.json();
    } catch {
      return json({ error: "Body tidak valid" }, 400);
    }

    const bundleProject = body.project;
    if (!bundleProject) return json({ error: "Paket proyek tidak valid" }, 400);

    // Import referenced assets to server/uploads/ (validated via magic bytes & SVG sanitizer)
    let assetsImported = 0;
    if (body.assets && typeof body.assets === "object") {
      mkdirSync("server/uploads", { recursive: true });
      for (const [filename, base64Data] of Object.entries(body.assets)) {
        if (
          typeof base64Data === "string" &&
          !filename.includes("/") &&
          !filename.includes("\\") &&
          !filename.includes("..")
        ) {
          const dest = `server/uploads/${filename}`;
          if (!existsSync(dest)) {
            try {
              const rawBuf = Buffer.from(base64Data, "base64");
              if (rawBuf.length === 0 || rawBuf.length > 10 * 1024 * 1024) continue;
              const detected = detectImageFormat(new Uint8Array(rawBuf));
              if (!detected.valid) continue;
              const finalBuf =
                detected.ext === "svg"
                  ? Buffer.from(sanitizeSvg(rawBuf.toString("utf8")), "utf8")
                  : rawBuf;
              writeFileSync(dest, finalBuf);
              assetsImported++;
            } catch { }
          }
        }
      }
    }

    const id = genId("proj");
    const shareId = genId("share");
    const title = bundleProject.title ? `${bundleProject.title} (Impor)` : "Proyek Impor";
    const now = Math.floor(Date.now() / 1000);

    db.prepare(`
      INSERT INTO projects (
        id, user_id, title, data_json, share_id, thumbnail_url,
        is_deleted, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, 0, ?, ?)
    `).run(id, userId, title, JSON.stringify(bundleProject), shareId, bundleProject.thumbnail_url ?? null, now, now);

    // Create Initial Version
    const verId = genId("ver");
    db.prepare(`
      INSERT INTO project_versions (id, project_id, version_num, title, data_json, created_at)
      VALUES (?, ?, 1, 'Versi Awal Impor', ?, ?)
    `).run(verId, id, JSON.stringify(bundleProject), now);

    logActivity(id, userId, username, "PROJECT_IMPORTED", `Mengimpor paket proyek "${title}"`);

    return json({
      ok: true,
      id,
      shareId,
      title,
      assetsImported,
    });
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

    logActivity(id, userId, username, "PROJECT_CREATED", `Membuat proyek baru "${title}"`);

    return json({ id, shareId, title, thumbnailUrl, versionId: verId });
  }

  // ── GET /api/projects/:id/bundle — export portable .dflow bundle
  const bundleMatch = path.match(/^\/api\/projects\/([^/]+)\/bundle$/);
  if (req.method === "GET" && bundleMatch) {
    if (!userId) return json({ error: "Unauthorized" }, 401);
    const projectId = bundleMatch[1];
    const project = db.prepare("SELECT * FROM projects WHERE id = ?").get(projectId) as any;
    if (!project || project.is_deleted === 1) return json({ error: "Not found" }, 404);
    if (project.user_id !== userId) return json({ error: "Unauthorized" }, 401);

    const projectData = JSON.parse(project.data_json);
    const referencedFiles = new Set<string>();
    const regex = /\/uploads\/([a-zA-Z0-9_\-\.]+)/g;
    let match: RegExpExecArray | null;
    while ((match = regex.exec(project.data_json)) !== null) {
      referencedFiles.add(match[1]);
    }

    const assets: Record<string, string> = {};
    for (const file of referencedFiles) {
      const p = `server/uploads/${file}`;
      if (existsSync(p)) {
        try {
          const buf = readFileSync(p);
          assets[file] = buf.toString("base64");
        } catch { }
      }
    }

    const bundlePayload = {
      version: "2.3.0",
      exportedAt: Date.now(),
      project: {
        ...projectData,
        title: project.title,
        thumbnail_url: project.thumbnail_url,
      },
      assets,
    };

    const res = new Response(JSON.stringify(bundlePayload, null, 2), {
      headers: {
        "Content-Type": "application/json",
        "Content-Disposition": `attachment; filename="${project.title.replace(/[^a-zA-Z0-9_-]/g, "_")}_bundle.dflow"`,
        "Access-Control-Allow-Origin": "*",
      },
    });
    return res;
  }

  // ── PATCH /api/projects/:id/element/:elId — Granular Delta Element Patching
  const patchElementMatch = path.match(/^\/api\/projects\/([^/]+)\/element\/([^/]+)$/);
  if (req.method === "PATCH" && patchElementMatch) {
    if (!userId) return json({ error: "Unauthorized" }, 401);
    const projectId = patchElementMatch[1];
    const elId = patchElementMatch[2];

    const project = db.prepare("SELECT * FROM projects WHERE id = ?").get(projectId) as any;
    if (!project || project.is_deleted === 1) return json({ error: "Not found" }, 404);
    if (project.user_id !== userId) return json({ error: "Unauthorized" }, 401);

    let patchBody: any;
    try {
      patchBody = await req.json();
    } catch {
      return json({ error: "Payload JSON tidak valid" }, 400);
    }

    const rawPatch = patchBody?.patch !== undefined ? patchBody.patch : patchBody;
    if (!rawPatch || typeof rawPatch !== "object" || Array.isArray(rawPatch)) {
      return json({ error: "Payload patch elemen harus berupa objek." }, 400);
    }
    const safePatch: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(rawPatch)) {
      if (k === "__proto__" || k === "constructor" || k === "prototype" || k === "id") {
        continue;
      }
      safePatch[k] = v;
    }
    const projectData = JSON.parse(project.data_json);
    let elementFound = false;

    // Search in slides[].elements[]
    if (Array.isArray(projectData.slides)) {
      for (const slide of projectData.slides) {
        if (Array.isArray(slide.elements)) {
          const el = slide.elements.find((e: any) => e.id === elId);
          if (el) {
            Object.assign(el, safePatch);
            elementFound = true;
            break;
          }
        }
      }
    }

    // Also check root elements[] if any
    if (!elementFound && Array.isArray(projectData.elements)) {
      const el = projectData.elements.find((e: any) => e.id === elId);
      if (el) {
        Object.assign(el, safePatch);
        elementFound = true;
      }
    }

    if (!elementFound) {
      return json({ error: `Elemen dengan ID '${elId}' tidak ditemukan.` }, 404);
    }

    const now = Math.floor(Date.now() / 1000);
    db.prepare("UPDATE projects SET data_json = ?, updated_at = ? WHERE id = ?").run(
      JSON.stringify(projectData),
      now,
      projectId,
    );

    return json({ ok: true, elementId: elId, patch: safePatch });
  }

  // ── POST /api/projects/:id/restore — restore from trash
  const restoreMatch = path.match(/^\/api\/projects\/([^/]+)\/restore$/);
  if (req.method === "POST" && restoreMatch) {
    if (!userId) return json({ error: "Unauthorized" }, 401);
    const projectId = restoreMatch[1];
    const project = db.prepare("SELECT * FROM projects WHERE id = ?").get(projectId) as any;
    if (!project) return json({ error: "Not found" }, 404);
    if (project.user_id !== userId) return json({ error: "Unauthorized" }, 401);

    const now = Math.floor(Date.now() / 1000);
    db.prepare("UPDATE projects SET is_deleted = 0, deleted_at = NULL, updated_at = ? WHERE id = ?").run(now, projectId);
    logActivity(projectId, userId, username, "PROJECT_RESTORED", `Memulihkan proyek "${project.title}"`);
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

    // Delete versions, comments, and project
    db.prepare("DELETE FROM project_versions WHERE project_id = ?").run(projectId);
    try {
      db.prepare("DELETE FROM project_comments WHERE project_id = ?").run(projectId);
    } catch {}
    db.prepare("DELETE FROM projects WHERE id = ?").run(projectId);
    logActivity(null, userId, username, "PROJECT_PERMANENTLY_DELETED", `Menghapus permanen proyek "${project.title}"`);
    return json({ ok: true, message: "Proyek dihapus permanen." });
  }

  // ── Activities Route: GET /api/projects/:id/activities ──────────────────────
  const activitiesMatch = path.match(/^\/api\/projects\/([^/]+)\/activities$/);
  if (req.method === "GET" && activitiesMatch) {
    if (!userId) return json({ error: "Unauthorized" }, 401);
    const projectId = activitiesMatch[1];
    const project = db.prepare("SELECT user_id, is_deleted FROM projects WHERE id = ?").get(projectId) as any;
    if (!project || project.is_deleted === 1) return json({ error: "Not found" }, 404);
    if (project.user_id !== userId) return json({ error: "Unauthorized" }, 401);

    const activities = getProjectActivities(projectId);
    return json({ activities });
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
      if (text.trim()) body = JSON.parse(text);
    } catch {
      return json({ error: "Payload JSON versi tidak valid." }, 400);
    }

    const maxVerRow = db.prepare("SELECT MAX(version_num) as max_v FROM project_versions WHERE project_id = ?").get(projectId) as any;
    const nextVer = (maxVerRow?.max_v ?? 0) + 1;
    const verId = genId("ver");
    const verTitle =
      typeof body?.title === "string" && body.title.trim()
        ? body.title.trim()
        : `Revisi ${nextVer}`;
    const dataJson = body.data ? JSON.stringify(body.data) : project.data_json;
    const now = Math.floor(Date.now() / 1000);

    db.prepare(`
      INSERT INTO project_versions (id, project_id, version_num, title, data_json, created_at)
      VALUES (?, ?, ?, ?, ?, ?)
    `).run(verId, projectId, nextVer, verTitle, dataJson, now);

    logActivity(projectId, userId, username, "VERSION_CREATED", `Membuat revisi ${nextVer}: "${verTitle}"`);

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
    let restoredTitle = project.title;
    try {
      const parsedVer = JSON.parse(version.data_json);
      if (typeof parsedVer?.title === "string" && parsedVer.title.trim()) {
        restoredTitle = parsedVer.title.trim();
      }
    } catch {}
    // Update main project data and title
    db.prepare("UPDATE projects SET title = ?, data_json = ?, updated_at = ? WHERE id = ?").run(
      restoredTitle,
      version.data_json,
      now,
      projectId,
    );

    // Create a checkpoint noting this restore
    const maxVerRow = db.prepare("SELECT MAX(version_num) as max_v FROM project_versions WHERE project_id = ?").get(projectId) as any;
    const nextVer = (maxVerRow?.max_v ?? 0) + 1;
    const newVerId = genId("ver");
    db.prepare(`
      INSERT INTO project_versions (id, project_id, version_num, title, data_json, created_at)
      VALUES (?, ?, ?, ?, ?, ?)
    `).run(newVerId, projectId, nextVer, `Dipulihkan dari Revisi ${version.version_num}`, version.data_json, now);

    logActivity(projectId, userId, username, "VERSION_RESTORED", `Memulihkan kanvas ke Revisi ${version.version_num}`);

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
        updatedAt: project.updated_at,
        viewCount: project.view_count || 0,
        lastViewedAt: project.last_viewed_at || null,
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

    // Optimistic Concurrency Control (Conflict Detection)
    const ifMatch = req.headers.get("if-match")?.replace(/"/g, "") || null;
    const hasExpectedUpdatedAt =
      body.expected_updated_at !== undefined &&
      body.expected_updated_at !== null &&
      body.expected_updated_at !== "" &&
      Number.isFinite(Number(body.expected_updated_at));
    const expectedUpdatedAt = hasExpectedUpdatedAt ? Number(body.expected_updated_at) : null;
    if (ifMatch && ifMatch !== "*" && ifMatch !== String(project.updated_at)) {
      return json({
        error: "Konflik revisi proyek (Optimistic Lock). Dokumen di server telah diperbarui oleh sesi lain.",
        conflict: true,
        serverUpdatedAt: project.updated_at,
      }, 409);
    }
    if (expectedUpdatedAt !== null && expectedUpdatedAt !== project.updated_at) {
      return json({
        error: "Konflik revisi proyek (Optimistic Lock). Dokumen di server telah diperbarui oleh sesi lain.",
        conflict: true,
        serverUpdatedAt: project.updated_at,
      }, 409);
    }

    const title =
      typeof body.title === "string" && body.title.trim()
        ? body.title.trim()
        : project.title;
    const thumbnailUrl = body.thumbnail_url !== undefined ? body.thumbnail_url : project.thumbnail_url;

    let sharePasswordHash = project.share_password_hash;
    if (body.share_password === null || body.share_password === "") {
      sharePasswordHash = null;
    } else if (typeof body.share_password === "string") {
      sharePasswordHash = Bun.password.hashSync(body.share_password, { algorithm: "argon2id" });
    }

    const shareExpiresAt =
      body.share_expires_at !== undefined
        ? body.share_expires_at && Number.isFinite(Number(body.share_expires_at))
          ? Number(body.share_expires_at)
          : null
        : project.share_expires_at;
    const now = Math.floor(Date.now() / 1000);

    db.prepare(`
      UPDATE projects
      SET data_json = ?, title = ?, thumbnail_url = ?,
          share_password_hash = ?, share_expires_at = ?, updated_at = ?
      WHERE id = ?
    `).run(JSON.stringify(body), title, thumbnailUrl, sharePasswordHash, shareExpiresAt, now, projectId);

    logActivity(projectId, userId, username, "PROJECT_UPDATED", `Memperbarui proyek "${title}"`);

    // If requested to save version checkpoint
    if (body.save_version || body.version_title) {
      const maxVerRow = db.prepare("SELECT MAX(version_num) as max_v FROM project_versions WHERE project_id = ?").get(projectId) as any;
      const nextVer = (maxVerRow?.max_v ?? 0) + 1;
      const verId = genId("ver");
      const verTitle = body.version_title || `Revisi ${nextVer}`;
      db.prepare(`
        INSERT INTO project_versions (id, project_id, version_num, title, data_json, created_at)
        VALUES (?, ?, ?, ?, ?, ?)
      `).run(verId, projectId, nextVer, verTitle, JSON.stringify(body), now);

      logActivity(projectId, userId, username, "VERSION_CREATED", `Membuat revisi ${nextVer}: "${verTitle}"`);
    }

    return json({ ok: true, id: projectId, title, thumbnailUrl, updated_at: now });
  }

  // DELETE /api/projects/:id — Soft Delete
  if (req.method === "DELETE" && projectMatch) {
    if (!userId) return json({ error: "Unauthorized" }, 401);
    const project = db
      .prepare("SELECT * FROM projects WHERE id = ?")
      .get(projectMatch[1]) as any;
    if (!project) return json({ error: "Not found" }, 404);
    if (project.user_id !== userId) return json({ error: "Unauthorized" }, 401);

    const now = Math.floor(Date.now() / 1000);
    db.prepare("UPDATE projects SET is_deleted = 1, deleted_at = ?, updated_at = ? WHERE id = ?").run(now, now, projectMatch[1]);
    logActivity(projectMatch[1], userId, username, "PROJECT_TRASHED", `Memindahkan proyek "${project.title}" ke tempat sampah`);
    return json({ ok: true, message: "Proyek dipindahkan ke tempat sampah." });
  }

  // ── POST /api/projects/:id/duplicate — Server-side instant project clone (1ms)
  const duplicateMatch = path.match(/^\/api\/projects\/([^/]+)\/duplicate$/);
  if (req.method === "POST" && duplicateMatch) {
    if (!userId) return json({ error: "Unauthorized" }, 401);
    const sourceId = duplicateMatch[1];
    const sourceProject = db
      .prepare("SELECT * FROM projects WHERE id = ?")
      .get(sourceId) as any;
    if (!sourceProject || sourceProject.is_deleted === 1) return json({ error: "Proyek tidak ditemukan" }, 404);
    if (sourceProject.user_id !== userId) return json({ error: "Unauthorized" }, 401);

    const newId = genId("proj");
    const newShareId = genId("share");
    const newTitle = `${sourceProject.title} (Salinan)`;
    const now = Math.floor(Date.now() / 1000);

    let projectData: any = {};
    try {
      projectData = JSON.parse(sourceProject.data_json);
      projectData.id = newId;
      projectData.title = newTitle;
    } catch {
      projectData = { title: newTitle, slides: [] };
    }

    db.prepare(`
      INSERT INTO projects (id, user_id, title, data_json, share_id, thumbnail_url, view_count, created_at, updated_at)
      VALUES (?, ?, ?, ?, ?, ?, 0, ?, ?)
    `).run(newId, userId, newTitle, JSON.stringify(projectData), newShareId, sourceProject.thumbnail_url, now, now);

    // Initial version for duplicated project
    const verId = genId("ver");
    db.prepare(`
      INSERT INTO project_versions (id, project_id, version_num, title, data_json, created_at)
      VALUES (?, ?, 1, 'Versi Awal (Duplikasi)', ?, ?)
    `).run(verId, newId, JSON.stringify(projectData), now);

    logActivity(newId, userId, username, "PROJECT_DUPLICATED", `Menduplikasi proyek dari "${sourceProject.title}"`);

    return json({
      ok: true,
      id: newId,
      title: newTitle,
      share_id: newShareId,
      thumbnail_url: sourceProject.thumbnail_url,
      created_at: now,
      updated_at: now,
    });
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
    } catch { }

    const password = typeof body?.password === "string" ? body.password : "";
    const clientIp = clientIpFrom(req);
    const lockoutKey = `${clientIp}_${shareId}`;
    const lockout = checkShareLockout(lockoutKey);
    if (lockout.locked) {
      return json(
        {
          error: `Terlalu banyak percobaan sandi salah. Tautan ini dikunci sementara selama ${Math.ceil(lockout.retryAfterSeconds / 60)} menit.`,
          locked: true,
          retryAfterSeconds: lockout.retryAfterSeconds,
        },
        429,
      );
    }

    if (project.share_password_hash) {
      const match = Bun.password.verifySync(password, project.share_password_hash);
      if (!match) {
        recordShareFailedAttempt(lockoutKey);
        return json({ error: "Kata sandi salah.", is_password_protected: true }, 401);
      }
      resetShareFailedAttempts(lockoutKey);
    }

    const viewStats = recordProjectView(shareId);
    const unlockRes = json({
      ok: true,
      project: {
        ...JSON.parse(project.data_json),
        _meta: {
          id: project.id,
          title: project.title,
          shareId: project.share_id,
          thumbnailUrl: project.thumbnail_url,
          viewCount: viewStats?.viewCount ?? (project.view_count || 0) + 1,
          lastViewedAt: viewStats?.lastViewedAt ?? now,
        },
      },
    });
    if (project.share_password_hash) {
      unlockRes.headers.set("Cache-Control", "no-store");
    }
    return unlockRes;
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
      const clientIp = clientIpFrom(req);
      const lockoutKey = `${clientIp}_${shareId}`;
      const lockout = checkShareLockout(lockoutKey);
      if (lockout.locked) {
        return json(
          {
            error: `Terlalu banyak percobaan sandi salah. Tautan ini dikunci sementara selama ${Math.ceil(lockout.retryAfterSeconds / 60)} menit.`,
            locked: true,
            retryAfterSeconds: lockout.retryAfterSeconds,
          },
          429,
        );
      }
      const match = Bun.password.verifySync(passHeader, project.share_password_hash);
      if (!match) {
        recordShareFailedAttempt(lockoutKey);
        return json({
          error: "Kata sandi salah.",
          is_password_protected: true,
          title: project.title,
        }, 401);
      }
      resetShareFailedAttempts(lockoutKey);
    }

    const viewStats = recordProjectView(shareId);
    const sharedRes = json({
      ...JSON.parse(project.data_json),
      _meta: {
        id: project.id,
        title: project.title,
        shareId: project.share_id,
        thumbnailUrl: project.thumbnail_url,
        viewCount: viewStats?.viewCount ?? (project.view_count || 0) + 1,
        lastViewedAt: viewStats?.lastViewedAt ?? now,
      },
    });
    if (project.share_password_hash) {
      sharedRes.headers.set("Cache-Control", "no-store");
    }
    return sharedRes;
  }

  return json({ error: "Not found" }, 404);
}
