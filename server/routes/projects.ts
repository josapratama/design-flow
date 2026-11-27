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

  // GET /api/projects — active non-deleted projects
  if (req.method === "GET" && path === "/api/projects") {
    if (!userId) return json({ error: "Unauthorized" }, 401);
    const projects = db
      .prepare(
        "SELECT id, title, share_id, created_at, updated_at FROM projects WHERE user_id = ? AND is_deleted = 0 ORDER BY updated_at DESC",
      )
      .all(userId);
    return json({ projects });
  }

  // GET /api/projects/trash — list trashed projects
  if (req.method === "GET" && path === "/api/projects/trash") {
    if (!userId) return json({ error: "Unauthorized" }, 401);
    const trashed = db
      .prepare(
        "SELECT id, title, share_id, deleted_at, updated_at FROM projects WHERE user_id = ? AND is_deleted = 1 ORDER BY deleted_at DESC",
      )
      .all(userId);
    return json({ projects: trashed });
  }

  // POST /api/projects/trash/empty — empty all trashed projects
  if (req.method === "POST" && path === "/api/projects/trash/empty") {
    if (!userId) return json({ error: "Unauthorized" }, 401);
    db.prepare("DELETE FROM projects WHERE user_id = ? AND is_deleted = 1").run(userId);
    return json({ ok: true, message: "Tempat sampah berhasil dikosongkan." });
  }

  // POST /api/projects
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
    db.prepare(
      "INSERT INTO projects (id, user_id, title, data_json, share_id, is_deleted) VALUES (?, ?, ?, ?, ?, 0)",
    ).run(id, userId, body.title ?? "Untitled", JSON.stringify(body), shareId);
    return json({ id, shareId, title: body.title ?? "Untitled" });
  }

  // POST /api/projects/:id/restore — restore from trash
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

  // DELETE /api/projects/:id/permanent — permanently remove from database
  const permanentDeleteMatch = path.match(/^\/api\/projects\/([^/]+)\/permanent$/);
  if (req.method === "DELETE" && permanentDeleteMatch) {
    if (!userId) return json({ error: "Unauthorized" }, 401);
    const projectId = permanentDeleteMatch[1];
    const project = db.prepare("SELECT * FROM projects WHERE id = ?").get(projectId) as any;
    if (!project) return json({ error: "Not found" }, 404);
    if (project.user_id !== userId) return json({ error: "Unauthorized" }, 401);

    db.prepare("DELETE FROM projects WHERE id = ?").run(projectId);
    return json({ ok: true, message: "Proyek dihapus permanen." });
  }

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
      },
    });
  }

  // PUT /api/projects/:id
  if (req.method === "PUT" && projectMatch) {
    if (!userId) return json({ error: "Unauthorized" }, 401);
    const project = db
      .prepare("SELECT * FROM projects WHERE id = ?")
      .get(projectMatch[1]) as any;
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
    db.prepare(
      "UPDATE projects SET data_json = ?, title = ?, updated_at = unixepoch() WHERE id = ?",
    ).run(JSON.stringify(body), body.title ?? project.title, projectMatch[1]);
    return json({ ok: true });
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

  // GET /api/shared/:shareId — public read-only (only non-deleted projects)
  const sharedMatch = path.match(/^\/api\/shared\/([^/]+)$/);
  if (req.method === "GET" && sharedMatch) {
    const project = db
      .prepare("SELECT * FROM projects WHERE share_id = ? AND is_deleted = 0")
      .get(sharedMatch[1]) as any;
    if (!project) return json({ error: "Not found" }, 404);
    return json({
      ...JSON.parse(project.data_json),
      _meta: {
        id: project.id,
        title: project.title,
        shareId: project.share_id,
      },
    });
  }

  return json({ error: "Not found" }, 404);
}
