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

  // GET /api/projects
  if (req.method === "GET" && path === "/api/projects") {
    if (!userId) return json({ error: "Unauthorized" }, 401);
    const projects = db
      .prepare(
        "SELECT id, title, share_id, created_at, updated_at FROM projects WHERE user_id = ? ORDER BY updated_at DESC",
      )
      .all(userId);
    return json({ projects });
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
      "INSERT INTO projects (id, user_id, title, data_json, share_id) VALUES (?, ?, ?, ?, ?)",
    ).run(id, userId, body.title ?? "Untitled", JSON.stringify(body), shareId);
    return json({ id, shareId, title: body.title ?? "Untitled" });
  }

  const projectMatch = path.match(/^\/api\/projects\/([^/]+)$/);

  // GET /api/projects/:id
  if (req.method === "GET" && projectMatch) {
    const project = db
      .prepare("SELECT * FROM projects WHERE id = ?")
      .get(projectMatch[1]) as any;
    if (!project) return json({ error: "Not found" }, 404);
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

  // DELETE /api/projects/:id
  if (req.method === "DELETE" && projectMatch) {
    if (!userId) return json({ error: "Unauthorized" }, 401);
    const project = db
      .prepare("SELECT * FROM projects WHERE id = ?")
      .get(projectMatch[1]) as any;
    if (!project) return json({ error: "Not found" }, 404);
    if (project.user_id !== userId) return json({ error: "Unauthorized" }, 401);
    db.prepare("DELETE FROM projects WHERE id = ?").run(projectMatch[1]);
    return json({ ok: true });
  }

  // GET /api/shared/:shareId — public read-only
  const sharedMatch = path.match(/^\/api\/shared\/([^/]+)$/);
  if (req.method === "GET" && sharedMatch) {
    const project = db
      .prepare("SELECT * FROM projects WHERE share_id = ?")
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
