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

export async function handleTemplates(
  req: Request,
  path: string,
): Promise<Response> {
  const token =
    req.headers.get("Authorization")?.replace("Bearer ", "") ?? null;
  const userId = getUserIdFromToken(token);
  const url = new URL(req.url);

  // ── GET /api/templates — marketplace listing with search, category & pagination
  if (req.method === "GET" && path === "/api/templates") {
    const q = url.searchParams.get("q")?.trim() || "";
    const category = url.searchParams.get("category")?.trim() || "all";
    const parsedPage = parseInt(url.searchParams.get("page") || "1", 10);
    const parsedLimit = parseInt(url.searchParams.get("limit") || "50", 10);
    const page = Number.isFinite(parsedPage) && parsedPage >= 1 ? parsedPage : 1;
    const limit = Number.isFinite(parsedLimit) && parsedLimit >= 1 ? Math.min(100, parsedLimit) : 50;
    const offset = (page - 1) * limit;

    let countQuery = "SELECT COUNT(*) as total FROM templates WHERE 1=1";
    let dataQuery = `
      SELECT id, name, category, description, downloads, created_at, data_json
      FROM templates
      WHERE 1=1
    `;
    const params: any[] = [];

    if (category && category !== "all") {
      countQuery += " AND category = ?";
      dataQuery += " AND category = ?";
      params.push(category);
    }

    if (q) {
      const escapedQ = q.replace(/[\\%_]/g, "\\$&");
      countQuery += " AND (name LIKE ? ESCAPE '\\' OR description LIKE ? ESCAPE '\\')";
      dataQuery += " AND (name LIKE ? ESCAPE '\\' OR description LIKE ? ESCAPE '\\')";
      params.push(`%${escapedQ}%`, `%${escapedQ}%`);
    }

    const totalRow = db.prepare(countQuery).get(...params) as { total: number };
    const total = totalRow?.total ?? 0;

    dataQuery += " ORDER BY downloads DESC, created_at DESC LIMIT ? OFFSET ?";
    const rawTemplates = db.prepare(dataQuery).all(...params, limit, offset) as any[];
    const templates = rawTemplates.map(({ data_json, ...rest }) => {
      let slidesCount = 0;
      try {
        const parsed = typeof data_json === "string" ? JSON.parse(data_json) : data_json;
        if (Array.isArray(parsed?.slides)) slidesCount = parsed.slides.length;
      } catch {}
      return { ...rest, slidesCount };
    });

    return json({
      templates,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit) || 1,
      },
    });
  }

  // ── POST /api/templates — upload a template to the marketplace
  if (req.method === "POST" && path === "/api/templates") {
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
    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return json({ error: "Payload template harus berupa objek JSON." }, 400);
    }
    const safeName =
      typeof body.name === "string" && body.name.trim()
        ? body.name.trim()
        : "Untitled Template";
    const safeCategory =
      typeof body.category === "string" && body.category.trim()
        ? body.category.trim()
        : "slide";
    const safeDescription =
      typeof body.description === "string" ? body.description.trim() : "";

    const id = genId("tmpl");
    db.prepare(
      "INSERT INTO templates (id, user_id, name, category, description, data_json) VALUES (?, ?, ?, ?, ?, ?)",
    ).run(
      id,
      userId,
      safeName,
      safeCategory,
      safeDescription,
      JSON.stringify(body),
    );
    return json({ id, name: safeName });
  }

  // ── GET /api/templates/:id — fetch template data + bump download count
  const match = path.match(/^\/api\/templates\/([^/]+)$/);
  if (req.method === "GET" && match) {
    const tmpl = db
      .prepare("SELECT * FROM templates WHERE id = ?")
      .get(match[1]) as any;
    if (!tmpl) return json({ error: "Not found" }, 404);
    db.prepare(
      "UPDATE templates SET downloads = downloads + 1 WHERE id = ?",
    ).run(match[1]);
    return json({
      ...JSON.parse(tmpl.data_json),
      id: tmpl.id,
      name: tmpl.name,
      category: tmpl.category,
      description: tmpl.description,
    });
  }

  // ── DELETE /api/templates/:id — only the uploader may delete
  if (req.method === "DELETE" && match) {
    if (!userId) return json({ error: "Unauthorized" }, 401);
    const tmpl = db
      .prepare("SELECT * FROM templates WHERE id = ?")
      .get(match[1]) as any;
    if (!tmpl) return json({ error: "Not found" }, 404);
    if (tmpl.user_id !== userId) return json({ error: "Unauthorized" }, 401);
    db.prepare("DELETE FROM templates WHERE id = ?").run(match[1]);
    return json({ ok: true });
  }

  return json({ error: "Not found" }, 404);
}
