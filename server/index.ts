import { registerUser, verifyToken, loginWithAuthHub } from "./auth";
import { handleProjects } from "./routes/projects";
import { handleTemplates } from "./routes/templates";
import { handleAutomator } from "./routes/automator";
import { handleUpload, getUploadStats, cleanupOrphanUploads } from "./routes/upload";
import { seedMarketplace } from "./seedMarketplace";
import {
  checkpointDb,
  getDbStats,
  backupDatabase,
  listBackups,
  pruneOldBackups,
  deleteBackupFile,
  pruneOldActivityLogs,
  vacuumIncremental,
  checkDbIntegrity,
  restoreDatabaseFromBackup,
  exportDatabaseToPgSql,
  getDetailedDbStatus,
  db,
  genId,
} from "./db";

// Auto-seed 50 Community Marketplace Templates if needed
try {
  seedMarketplace();
} catch (e) {
  console.warn("Marketplace seed notice:", e);
}

// Initial WAL checkpoint & Database Integrity Quick Check
checkpointDb();
const integrity = checkDbIntegrity();
if (integrity.ok) {
  console.log(`[Database] ${integrity.message}`);
} else {
  console.warn(`[Database Warning] ${integrity.message}`);
}

const PORT = Number(process.env.PORT ?? 4000);
const ADMIN_SECRET =
  process.env.ADMIN_SECRET_KEY ||
  (process.env.NODE_ENV === "production"
    ? genId("adm_sec")
    : "designflow-admin-secret");
const ALLOWED_ORIGINS = process.env.ALLOWED_ORIGINS
  ? process.env.ALLOWED_ORIGINS.split(",").map((o) => o.trim())
  : null;

/** HTTP request metrics tracking for Prometheus */
let totalHttpRequests = 0;
const httpRequestsByStatus: Record<string, number> = {};

/** Active collaboration rooms: projectId → connected websockets */
const collabRooms = new Map<string, Set<{ ws: any; userId: string; role?: string; lastSeen: number }>>();

/** Real-time element-level locks: projectId → (elementId → { userId, username, lockedAt }) */
const projectLocks = new Map<string, Map<string, { userId: string; username: string; lockedAt: number }>>();

/** Message throttling map: key → last sent timestamp */
const userCursorThrottle = new Map<string, number>();

// ── Rate limiter (simple in-memory token bucket per IP) ─────────────────────
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT = 120; // requests per window
const RATE_WINDOW_MS = 60_000; // 1 minute
const MAX_BODY_BYTES = 10 * 1024 * 1024; // 10 MB per request

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);
  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return true;
  }
  entry.count++;
  return entry.count <= RATE_LIMIT;
}

function cors(res: Response, reqOrigin?: string | null): Response {
  let originToSet = "*";
  if (ALLOWED_ORIGINS && reqOrigin) {
    if (ALLOWED_ORIGINS.includes(reqOrigin)) {
      originToSet = reqOrigin;
    } else {
      originToSet = ALLOWED_ORIGINS[0];
    }
  }

  res.headers.set("Access-Control-Allow-Origin", originToSet);
  if (ALLOWED_ORIGINS) {
    res.headers.set("Vary", "Origin");
  }
  res.headers.set(
    "Access-Control-Allow-Methods",
    "GET, POST, PUT, PATCH, DELETE, OPTIONS",
  );
  res.headers.set(
    "Access-Control-Allow-Headers",
    "Content-Type, Authorization, X-Share-Password, X-Admin-Secret, If-Match, If-None-Match, X-Request-Id",
  );
  res.headers.set(
    "Access-Control-Expose-Headers",
    "ETag, Content-Encoding, X-Request-Id",
  );

  // Security Hardening Headers
  res.headers.set("X-Content-Type-Options", "nosniff");
  res.headers.set("X-Frame-Options", "SAMEORIGIN");
  res.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  res.headers.set("Permissions-Policy", "camera=(), microphone=(), geolocation=()");

  return res;
}

async function finalizeResponse(
  rawResponse: Response,
  req: Request,
  reqOrigin?: string | null,
  requestId?: string,
): Promise<Response> {
  let res = cors(rawResponse, reqOrigin);
  if (requestId) {
    res.headers.set("X-Request-Id", requestId);
  }

  const contentType = res.headers.get("content-type") || "";
  const isJson = contentType.includes("application/json");

  // For successful GET JSON responses: compute ETag & transparent Gzip compression
  if (req.method === "GET" && res.status === 200 && isJson) {
    const bodyBuffer = Buffer.from(await res.arrayBuffer());
    const etag = `W/"${bodyBuffer.length.toString(36)}-${Bun.hash(bodyBuffer).toString(36)}"`;
    res.headers.set("ETag", etag);

    const clientIfNoneMatch = req.headers.get("if-none-match");
    if (clientIfNoneMatch && (clientIfNoneMatch === etag || clientIfNoneMatch === "*")) {
      const notMod = new Response(null, { status: 304, headers: res.headers });
      return notMod;
    }

    // Transparent gzip compression if client supports it and body > 1024 bytes
    const acceptEncoding = req.headers.get("accept-encoding") || "";
    if (acceptEncoding.includes("gzip") && bodyBuffer.length > 1024 && !res.headers.get("content-encoding")) {
      try {
        const compressed = Bun.gzipSync(bodyBuffer);
        const compRes = new Response(compressed, {
          status: res.status,
          statusText: res.statusText,
          headers: res.headers,
        });
        compRes.headers.set("Content-Encoding", "gzip");
        compRes.headers.set("Vary", "Accept-Encoding");
        return compRes;
      } catch {
        // Fallback to uncompressed
      }
    }

    return new Response(bodyBuffer, {
      status: res.status,
      statusText: res.statusText,
      headers: res.headers,
    });
  }

  return res;
}

function json(data: unknown, status = 200, reqOrigin?: string | null): Response {
  return cors(
    new Response(JSON.stringify(data), {
      headers: { "Content-Type": "application/json" },
      status,
    }),
    reqOrigin,
  );
}

function verifyAdmin(req: Request): boolean {
  const secret = req.headers.get("X-Admin-Secret");
  if (secret && secret === ADMIN_SECRET) return true;

  const token = req.headers.get("Authorization")?.replace("Bearer ", "") ?? null;
  const user = verifyToken(token);
  if (user?.username === "admin") return true;

  return false;
}

const server = Bun.serve({
  port: PORT,

  async fetch(req, server) {
    totalHttpRequests++;
    const startTime = performance.now();
    const requestId = req.headers.get("x-request-id") || genId("req");
    const url = new URL(req.url);
    const path = url.pathname;
    const reqOrigin = req.headers.get("origin");

    // ── Static uploaded media serving ──────────────────────────
    if (path.startsWith("/uploads/")) {
      const filename = path.replace("/uploads/", "");
      // sanitize filename against path traversal
      if (filename.includes("..") || filename.includes("/") || filename.includes("\\")) {
        return json({ error: "Nama berkas tidak valid" }, 400, reqOrigin);
      }
      const file = Bun.file(`server/uploads/${filename}`);
      if (await file.exists()) {
        const res = new Response(file);
        res.headers.set("Cache-Control", "public, max-age=31536000, immutable");
        res.headers.set("X-Content-Type-Options", "nosniff");
        if (filename.toLowerCase().endsWith(".svg")) {
          res.headers.set("Content-Security-Policy", "sandbox");
        }
        return cors(res, reqOrigin);
      }
      return json({ error: "Berkas tidak ditemukan" }, 404, reqOrigin);
    }

    // ── Prometheus Metrics Endpoint ────────────────────────────
    if (path === "/metrics" && req.method === "GET") {
      const stats = getDbStats();
      const mem = process.memoryUsage();
      let totalCollabPeers = 0;
      for (const room of collabRooms.values()) {
        totalCollabPeers += room.size;
      }
      let totalLocks = 0;
      for (const locks of projectLocks.values()) {
        totalLocks += locks.size;
      }

      const metricsText = [
        `# HELP designflow_http_requests_total Total number of HTTP requests processed`,
        `# TYPE designflow_http_requests_total counter`,
        `designflow_http_requests_total ${totalHttpRequests}`,
        `# HELP designflow_uptime_seconds Server uptime in seconds`,
        `# TYPE designflow_uptime_seconds gauge`,
        `designflow_uptime_seconds ${Math.floor(process.uptime())}`,
        `# HELP designflow_memory_rss_bytes Resident memory size in bytes`,
        `# TYPE designflow_memory_rss_bytes gauge`,
        `designflow_memory_rss_bytes ${mem.rss}`,
        `# HELP designflow_memory_heap_bytes V8/Bun heap memory used in bytes`,
        `# TYPE designflow_memory_heap_bytes gauge`,
        `designflow_memory_heap_bytes ${mem.heapUsed}`,
        `# HELP designflow_collab_rooms Active real-time collaboration rooms`,
        `# TYPE designflow_collab_rooms gauge`,
        `designflow_collab_rooms ${collabRooms.size}`,
        `# HELP designflow_collab_peers Active connected peers across all rooms`,
        `# TYPE designflow_collab_peers gauge`,
        `designflow_collab_peers ${totalCollabPeers}`,
        `# HELP designflow_element_locks Currently active element locks`,
        `# TYPE designflow_element_locks gauge`,
        `designflow_element_locks ${totalLocks}`,
        `# HELP designflow_db_projects Total active projects stored in database`,
        `# TYPE designflow_db_projects gauge`,
        `designflow_db_projects ${stats.projectCount}`,
        `# HELP designflow_db_users Total registered users in database`,
        `# TYPE designflow_db_users gauge`,
        `designflow_db_users ${stats.userCount}`,
        `# HELP designflow_db_versions Total revision checkpoints in database`,
        `# TYPE designflow_db_versions gauge`,
        `designflow_db_versions ${stats.versionCount}`,
        `# HELP designflow_db_activity_logs Total activity audit logs recorded`,
        `# TYPE designflow_db_activity_logs gauge`,
        `designflow_db_activity_logs ${stats.activityCount}`,
      ].join("\n");

      const res = new Response(metricsText, {
        headers: { "Content-Type": "text/plain; version=0.0.4; charset=utf-8" },
      });
      return cors(res, reqOrigin);
    }

    // ── Rate limit ─────────────────────────────────────────────
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0].trim() ??
      req.headers.get("x-real-ip") ??
      "unknown";
    if (!checkRateLimit(ip)) {
      return json(
        { error: "Terlalu banyak permintaan. Coba lagi dalam 1 menit." },
        429,
        reqOrigin,
      );
    }

    // ── CORS preflight ─────────────────────────────────────────
    if (req.method === "OPTIONS") {
      return cors(new Response(null, { status: 204 }), reqOrigin);
    }

    let response: Response | undefined;

    // ── Health & Observability ────────────────────────────────
    if (path === "/api/health") {
      const stats = getDbStats();
      const mem = process.memoryUsage();
      let totalCollabUsers = 0;
      for (const room of collabRooms.values()) {
        totalCollabUsers += room.size;
      }
      let totalLocks = 0;
      for (const locks of projectLocks.values()) {
        totalLocks += locks.size;
      }

      response = json({
        status: "ok",
        version: "2.3.0",
        uptime: Math.floor(process.uptime()),
        timestamp: Date.now(),
        memory: {
          rssMb: Math.round(mem.rss / 1024 / 1024),
          heapUsedMb: Math.round(mem.heapUsed / 1024 / 1024),
          rateLimitEntries: rateLimitMap.size,
          cursorThrottleEntries: userCursorThrottle.size,
          activeLocksCount: totalLocks,
        },
        database: {
          status: "connected",
          ...stats,
        },
        collaboration: {
          activeRooms: collabRooms.size,
          activePeers: totalCollabUsers,
          activeLocks: totalLocks,
        },
      }, 200, reqOrigin);
    }

    // ── Auth ───────────────────────────────────────────────────
    else if (path === "/api/auth/register" && req.method === "POST") {
      try {
        const body = await req.json();
        const result = registerUser(body.username ?? "", body.password);
        response = json(result, 200, reqOrigin);
      } catch (err: any) {
        response = json({ error: err.message ?? "Gagal registrasi" }, 400, reqOrigin);
      }
    }

    else if (path === "/api/auth/sso" && req.method === "POST") {
      try {
        const body = await req.json();
        const result = await loginWithAuthHub(body.ssoToken, body.code);
        response = json(result, 200, reqOrigin);
      } catch (err: any) {
        response = json({ error: err.message ?? "Gagal login SSO AuthHub" }, 401, reqOrigin);
      }
    }

    else if (path === "/api/auth/verify" && req.method === "GET") {
      const token =
        req.headers.get("Authorization")?.replace("Bearer ", "") ?? null;
      const user = verifyToken(token);
      if (!user) response = json({ error: "Token tidak valid" }, 401, reqOrigin);
      else response = json(user, 200, reqOrigin);
    }

    // ── Collaboration Comments Persistence ─────────────────────
    else if (path.startsWith("/api/comments/")) {
      const projectId = decodeURIComponent(path.slice("/api/comments/".length));
      if (req.method === "GET") {
        const rows = db
          .prepare(
            "SELECT id, slide_id as slideId, element_id as elementId, x, y, author, text, resolved, replies_json as repliesJson, created_at as createdAt FROM project_comments WHERE project_id = ? ORDER BY created_at DESC",
          )
          .all(projectId) as any[];
        response = json(
          {
            comments: rows.map((r) => {
              let replies = [];
              try {
                const parsed = JSON.parse(r.repliesJson || "[]");
                if (Array.isArray(parsed)) replies = parsed;
              } catch {}
              return {
                id: r.id,
                slideId: r.slideId,
                elementId: r.elementId,
                x: r.x,
                y: r.y,
                author: r.author,
                text: r.text,
                resolved: Boolean(r.resolved),
                replies,
                createdAt: Number(r.createdAt) * 1000,
              };
            }),
          },
          200,
          reqOrigin,
        );
      } else if (req.method === "POST") {
        let body: any;
        try {
          body = await req.json();
        } catch {
          response = json({ error: "Payload JSON komentar tidak valid." }, 400, reqOrigin);
        }
        if (!response) {
          const textVal = typeof body?.text === "string" ? body.text.trim() : "";
          if (!textVal) {
            response = json({ error: "Teks komentar tidak boleh kosong." }, 400, reqOrigin);
          } else {
            const id = typeof body.id === "string" && body.id.trim() ? body.id.trim() : genId("cmt");
            const existingRow = db
              .prepare("SELECT project_id FROM project_comments WHERE id = ?")
              .get(id) as { project_id: string } | null;
            if (existingRow && existingRow.project_id !== projectId) {
              response = json({ error: "ID komentar sudah digunakan proyek lain." }, 409, reqOrigin);
            } else {
              const rawX = Number(body.x ?? 100);
              const rawY = Number(body.y ?? 100);
              const x = Number.isFinite(rawX) ? Math.max(0, Math.round(rawX)) : 100;
              const y = Number.isFinite(rawY) ? Math.max(0, Math.round(rawY)) : 100;
              const repliesJson = JSON.stringify(Array.isArray(body.replies) ? body.replies : []);
              db.prepare(
                "INSERT OR REPLACE INTO project_comments (id, project_id, slide_id, element_id, x, y, author, text, resolved, replies_json, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
              ).run(
                id,
                projectId,
                typeof body.slideId === "string" ? body.slideId : "",
                typeof body.elementId === "string" ? body.elementId : null,
                x,
                y,
                String(body.author ?? "Reviewer").slice(0, 64),
                textVal.slice(0, 2000),
                body.resolved ? 1 : 0,
                repliesJson,
                Math.floor((Number(body.createdAt) || Date.now()) / 1000),
              );
              response = json({ ok: true, id }, 200, reqOrigin);
            }
          }
        }
      } else if (req.method === "PATCH") {
        let body: any;
        try {
          body = await req.json();
        } catch {
          response = json({ error: "Payload JSON komentar tidak valid." }, 400, reqOrigin);
        }
        if (!response) {
          if (!body?.commentId || typeof body.commentId !== "string") {
            response = json({ error: "commentId wajib diisi." }, 400, reqOrigin);
          } else if (body.reply) {
            const existing = db
              .prepare("SELECT replies_json FROM project_comments WHERE id = ? AND project_id = ?")
              .get(body.commentId, projectId) as { replies_json?: string } | null;
            let replies: any[] = [];
            try {
              const parsed = JSON.parse(existing?.replies_json || "[]");
              if (Array.isArray(parsed)) replies = parsed;
            } catch {}
            if (!replies.some((r) => r.id === body.reply.id)) {
              replies.push({
                id: String(body.reply.id || genId("rpl")),
                author: String(body.reply.author || "Reviewer").slice(0, 64),
                text: String(body.reply.text || "").slice(0, 2000),
                createdAt: Number(body.reply.createdAt || Date.now()),
              });
            }
            db.prepare(
              "UPDATE project_comments SET replies_json = ? WHERE id = ? AND project_id = ?",
            ).run(JSON.stringify(replies), body.commentId, projectId);
            response = json({ ok: true }, 200, reqOrigin);
          } else {
            db.prepare(
              "UPDATE project_comments SET resolved = ? WHERE id = ? AND project_id = ?",
            ).run(body.resolved ? 1 : 0, body.commentId, projectId);
            response = json({ ok: true }, 200, reqOrigin);
          }
        }
      } else if (req.method === "DELETE") {
        const commentId = new URL(req.url).searchParams.get("commentId");
        if (commentId) {
          db.prepare(
            "DELETE FROM project_comments WHERE id = ? AND project_id = ?",
          ).run(commentId, projectId);
        }
        response = json({ ok: true }, 200, reqOrigin);
      } else {
        response = json({ error: "Method not allowed" }, 405, reqOrigin);
      }
    }

    // ── Brand Kits Persistence ─────────────────────────────────
    else if (path === "/api/brand-kits") {
      const token =
        req.headers.get("Authorization")?.replace("Bearer ", "") ?? null;
      const user = verifyToken(token);
      if (!user) {
        response = json({ error: "Unauthorized" }, 401, reqOrigin);
      } else if (req.method === "GET") {
        const row = db
          .prepare("SELECT kits_json FROM user_brand_kits WHERE user_id = ?")
          .get(user.userId) as any;
        response = json(
          { kits: row ? JSON.parse(row.kits_json) : null },
          200,
          reqOrigin,
        );
      } else if (req.method === "PUT") {
        let body: any;
        try {
          body = await req.json();
        } catch {
          response = json({ error: "Payload JSON Brand Kit tidak valid." }, 400, reqOrigin);
        }
        if (!response) {
          if (!Array.isArray(body?.kits)) {
            response = json({ error: "Field 'kits' harus berupa array." }, 400, reqOrigin);
          } else {
            const kitsJson = JSON.stringify(body.kits);
            db.prepare(
              "INSERT OR REPLACE INTO user_brand_kits (user_id, kits_json, updated_at) VALUES (?, ?, unixepoch())",
            ).run(user.userId, kitsJson);
            response = json({ ok: true }, 200, reqOrigin);
          }
        }
      } else {
        response = json({ error: "Method not allowed" }, 405, reqOrigin);
      }
    }

    // ── Media Upload ───────────────────────────────────────────
    else if (path === "/api/upload") {
      response = await handleUpload(req);
    }

    // ── Admin Upload Storage & Orphan Cleanup ──────────────────
    else if (path === "/api/admin/uploads/stats" && req.method === "GET") {
      if (!verifyAdmin(req)) {
        response = json({ error: "Unauthorized: Admin secret or credentials required." }, 403, reqOrigin);
      } else {
        const stats = getUploadStats();
        response = json({ ok: true, stats }, 200, reqOrigin);
      }
    }

    else if (path === "/api/admin/uploads/cleanup" && req.method === "POST") {
      if (!verifyAdmin(req)) {
        response = json({ error: "Unauthorized: Admin secret or credentials required." }, 403, reqOrigin);
      } else {
        let body: any = {};
        try {
          body = await req.json();
        } catch { }
        const dryRun = Boolean(body.dryRun ?? false);
        const result = cleanupOrphanUploads(dryRun);
        response = json({ ok: true, ...result }, 200, reqOrigin);
      }
    }

    // ── Admin Database Snapshots, Downloads & Retention ────────
    else if (path === "/api/admin/backup" && req.method === "POST") {
      if (!verifyAdmin(req)) {
        response = json({ error: "Unauthorized: Admin secret or credentials required." }, 403, reqOrigin);
      } else {
        try {
          const backup = backupDatabase();
          pruneOldBackups(7, 3); // auto retention
          response = json({ ok: true, message: "Snapshot basis data berhasil dibuat.", backup }, 200, reqOrigin);
        } catch (err: any) {
          response = json({ error: err.message || "Gagal membuat cadangan basis data" }, 500, reqOrigin);
        }
      }
    }

    else if (path === "/api/admin/backups" && req.method === "GET") {
      if (!verifyAdmin(req)) {
        response = json({ error: "Unauthorized: Admin secret or credentials required." }, 403, reqOrigin);
      } else {
        try {
          const backups = listBackups();
          response = json({ ok: true, backups }, 200, reqOrigin);
        } catch (err: any) {
          response = json({ error: err.message || "Gagal mengambil daftar cadangan" }, 500, reqOrigin);
        }
      }
    }

    else if (path.startsWith("/api/admin/backups/") && path.endsWith("/download") && req.method === "GET") {
      if (!verifyAdmin(req)) {
        response = json({ error: "Unauthorized: Admin secret or credentials required." }, 403, reqOrigin);
      } else {
        const filename = path.replace("/api/admin/backups/", "").replace("/download", "");
        if (filename.includes("..") || filename.includes("/") || filename.includes("\\") || !filename.endsWith(".db")) {
          response = json({ error: "Nama berkas tidak valid" }, 400, reqOrigin);
        } else {
          const file = Bun.file(`server/backups/${filename}`);
          if (await file.exists()) {
            const res = new Response(file);
            res.headers.set("Content-Type", "application/x-sqlite3");
            res.headers.set("Content-Disposition", `attachment; filename="${filename}"`);
            response = cors(res, reqOrigin);
          } else {
            response = json({ error: "Berkas cadangan tidak ditemukan" }, 404, reqOrigin);
          }
        }
      }
    }

    else if (path.startsWith("/api/admin/backups/") && req.method === "DELETE") {
      if (!verifyAdmin(req)) {
        response = json({ error: "Unauthorized: Admin secret or credentials required." }, 403, reqOrigin);
      } else {
        const filename = path.replace("/api/admin/backups/", "");
        try {
          deleteBackupFile(filename);
          response = json({ ok: true, message: `Berkas cadangan ${filename} berhasil dihapus.` }, 200, reqOrigin);
        } catch (err: any) {
          response = json({ error: err.message || "Gagal menghapus berkas cadangan" }, 400, reqOrigin);
        }
      }
    }

    else if (path === "/api/admin/backups/prune" && req.method === "POST") {
      if (!verifyAdmin(req)) {
        response = json({ error: "Unauthorized: Admin secret or credentials required." }, 403, reqOrigin);
      } else {
        try {
          let body: any = {};
          try {
            body = await req.json();
          } catch { }
          const retentionDays = Number(body.retentionDays || 7);
          const minKeep = Number(body.minKeep || 3);
          const result = pruneOldBackups(retentionDays, minKeep);
          response = json({ ok: true, message: "Pembersihan cadangan lama selesai.", ...result }, 200, reqOrigin);
        } catch (err: any) {
          response = json({ error: err.message || "Gagal membersihkan cadangan" }, 500, reqOrigin);
        }
      }
    }

    else if (path.startsWith("/api/admin/backups/") && path.endsWith("/restore") && req.method === "POST") {
      if (!verifyAdmin(req)) {
        response = json({ error: "Unauthorized: Admin secret or credentials required." }, 403, reqOrigin);
      } else {
        const filename = path.replace("/api/admin/backups/", "").replace("/restore", "");
        try {
          const result = restoreDatabaseFromBackup(filename);
          response = json(result, 200, reqOrigin);
        } catch (err: any) {
          response = json({ error: err.message || "Gagal memulihkan basis data" }, 500, reqOrigin);
        }
      }
    }

    else if (path === "/api/admin/db/export-sql" && req.method === "GET") {
      try {
        const sqlDump = exportDatabaseToPgSql();
        response = new Response(sqlDump, {
          headers: {
            "Content-Type": "application/sql",
            "Content-Disposition": 'attachment; filename="designflow_pg_dump.sql"',
            "Access-Control-Allow-Origin": "*",
          },
          status: 200,
        });
      } catch (err: any) {
        response = json({ error: err.message || "Gagal membuat dump SQL PostgreSQL" }, 500, reqOrigin);
      }
    }

    else if (path === "/api/admin/db/status" && req.method === "GET") {
      try {
        const status = await getDetailedDbStatus();
        response = json(status, 200, reqOrigin);
      } catch (err: any) {
        response = json({ error: err.message || "Gagal memeriksa status basis data" }, 500, reqOrigin);
      }
    }

    // ── Projects (Active, Trash, Versioning, Activities, Shared, Bundle) ──
    else if (path.startsWith("/api/projects") || path.startsWith("/api/shared")) {
      response = await handleProjects(req, path);
    }

    // ── Templates marketplace (Search, Filter, Pagination) ─────
    else if (path.startsWith("/api/templates")) {
      response = await handleTemplates(req, path);
    }

    // ── TikTok Automator AI Bridge (Video 9:16, Edge-TTS & Subtitles) ──
    else if (path.startsWith("/api/automator")) {
      response = await handleAutomator(req, path);
    }

    // ── WebSocket upgrade (collab, remote controller & element locking) ──
    else if (path.startsWith("/api/collab/")) {
      const projectId = path.slice("/api/collab/".length);
      const token =
        new URL(req.url).searchParams.get("token") ??
        req.headers.get("Authorization")?.replace("Bearer ", "") ??
        null;
      const user = verifyToken(token);
      const userId =
        user?.userId ?? `anon_${Math.random().toString(36).slice(2, 8)}`;
      const username = user?.username ?? "Guest";

      const upgraded = server.upgrade(req, {
        data: { projectId, userId, username },
      });
      if (upgraded) return undefined as unknown as Response;
      return new Response("WebSocket upgrade gagal", { status: 400 });
    }

    else {
      response = json({ error: "Endpoint tidak ditemukan" }, 404, reqOrigin);
    }

    // Finalize response with ETag, transparent Gzip, security headers, and request ID
    response = await finalizeResponse(response, req, reqOrigin, requestId);

    // Track status code counts for Prometheus
    const statusKey = String(response.status);
    httpRequestsByStatus[statusKey] = (httpRequestsByStatus[statusKey] || 0) + 1;

    // Structured Request Logging
    const duration = (performance.now() - startTime).toFixed(1);
    const enc = response.headers.get("content-encoding") ? `[${response.headers.get("content-encoding")}] ` : "";
    if (!path.startsWith("/uploads/") && path !== "/metrics") {
      console.log(`[HTTP] ${req.method} ${path} ${response.status} (${duration}ms) ${enc}- IP:${ip} - reqId:${requestId}`);
    }

    return response;
  },

  websocket: {
    open(ws) {
      const { projectId, userId, username } = ws.data as any;
      if (!collabRooms.has(projectId)) collabRooms.set(projectId, new Set());
      if (!projectLocks.has(projectId)) projectLocks.set(projectId, new Map());

      collabRooms.get(projectId)!.add({ ws, userId, lastSeen: Date.now() });

      const room = collabRooms.get(projectId)!;
      const locksMap = projectLocks.get(projectId)!;

      // Send joined info and existing active locks to newly joined peer
      const activeLocks = Array.from(locksMap.entries()).map(([elementId, info]) => ({
        elementId,
        userId: info.userId,
        username: info.username,
      }));

      ws.send(
        JSON.stringify({
          type: "COLLAB_JOINED",
          projectId,
          userId,
          username,
          userCount: room.size,
          activeLocks,
        }),
      );

      // Notify other peers
      for (const peer of room) {
        if (peer.ws !== ws) {
          peer.ws.send(
            JSON.stringify({
              type: "COLLAB_PEER_JOINED",
              userId,
              username,
              userCount: room.size,
            }),
          );
        }
      }
    },

    message(ws, raw) {
      const { projectId, userId, username } = ws.data as any;
      let data: any;
      try {
        data = JSON.parse(raw.toString());
      } catch {
        return;
      }

      // Handle heartbeat ping / pong latency calculation
      if (data.type === "PING") {
        ws.send(
          JSON.stringify({
            type: "PONG",
            clientTime: data.clientTime ?? data.t ?? null,
            serverTime: Date.now(),
          }),
        );
        return;
      }

      // Handle heartbeat pong
      if (data.type === "PONG") {
        const room = collabRooms.get(projectId);
        if (room) {
          for (const peer of room) {
            if (peer.ws === ws) peer.lastSeen = Date.now();
          }
        }
        return;
      }

      const room = collabRooms.get(projectId);
      if (!room) return;

      // ── Smartphone Remote Controller Protocol ───────────────────
      if (
        data.type === "REMOTE_SLIDE_CHANGE" ||
        data.type === "REMOTE_LASER_POINTER" ||
        data.type === "REMOTE_BLACKOUT" ||
        data.type === "REMOTE_NOTES_SYNC"
      ) {
        if (data.type === "REMOTE_LASER_POINTER" && data.active !== false) {
          const now = Date.now();
          const last = userCursorThrottle.get(`laser_${userId}`) || 0;
          if (now - last < 35) return;
          userCursorThrottle.set(`laser_${userId}`, now);
        }

        const remoteMsg = JSON.stringify({ ...data, senderId: userId, senderName: username });
        for (const peer of room) {
          if (peer.ws !== ws) {
            try {
              peer.ws.send(remoteMsg);
            } catch { }
          }
        }
        return;
      }

      // ── Real-time Element Lock handling ────────────────────────
      if (data.type === "COLLAB_LOCK_ELEMENT") {
        const elementId = data.elementId;
        if (!elementId) return;

        if (!projectLocks.has(projectId)) projectLocks.set(projectId, new Map());
        const locks = projectLocks.get(projectId)!;
        const existing = locks.get(elementId);
        const now = Date.now();

        // If locked by another user and not expired (< 30s)
        if (existing && existing.userId !== userId && (now - existing.lockedAt) < 30_000) {
          ws.send(JSON.stringify({
            type: "COLLAB_LOCK_REJECTED",
            elementId,
            lockedBy: existing.username,
          }));
          return;
        }

        // Grant lock
        locks.set(elementId, { userId, username, lockedAt: now });
        const lockMsg = JSON.stringify({
          type: "COLLAB_ELEMENT_LOCKED",
          elementId,
          userId,
          username,
        });
        for (const peer of room) {
          try {
            peer.ws.send(lockMsg);
          } catch { }
        }
        return;
      }

      // ── Real-time Element Unlock handling ──────────────────────
      if (data.type === "COLLAB_UNLOCK_ELEMENT") {
        const elementId = data.elementId;
        if (!elementId) return;

        const locks = projectLocks.get(projectId);
        if (locks) {
          const existing = locks.get(elementId);
          if (existing && existing.userId === userId) {
            locks.delete(elementId);
            const unlockMsg = JSON.stringify({
              type: "COLLAB_ELEMENT_UNLOCKED",
              elementId,
              userId,
            });
            for (const peer of room) {
              try {
                peer.ws.send(unlockMsg);
              } catch { }
            }
          }
        }
        return;
      }

      // Throttle mouse cursor & drag movements (max 1 event per 35ms per user)
      if (data.type === "COLLAB_CURSOR" || data.type === "COLLAB_SELECTION") {
        const now = Date.now();
        const last = userCursorThrottle.get(userId) || 0;
        if (now - last < 35) return;
        userCursorThrottle.set(userId, now);
      }

      // Stamp the sender's userId before broadcasting
      const stamped = JSON.stringify({ ...data, senderId: userId });

      for (const peer of room) {
        if (peer.ws !== ws) {
          try {
            peer.ws.send(stamped);
          } catch {
            /* ignore closed */
          }
        }
      }
    },

    close(ws) {
      const { projectId, userId, username } = ws.data as any;
      userCursorThrottle.delete(userId);
      userCursorThrottle.delete(`laser_${userId}`);
      const room = collabRooms.get(projectId);
      if (!room) return;

      room.forEach((peer) => {
        if (peer.ws === ws) room.delete(peer);
      });

      // Release all locks held by this disconnected user
      const locks = projectLocks.get(projectId);
      if (locks) {
        for (const [elId, info] of locks.entries()) {
          if (info.userId === userId) {
            locks.delete(elId);
            const unlockMsg = JSON.stringify({
              type: "COLLAB_ELEMENT_UNLOCKED",
              elementId: elId,
              userId,
            });
            for (const peer of room) {
              try {
                peer.ws.send(unlockMsg);
              } catch { }
            }
          }
        }
      }

      if (room.size === 0) {
        collabRooms.delete(projectId);
        projectLocks.delete(projectId);
      } else {
        const msg = JSON.stringify({
          type: "COLLAB_PEER_LEFT",
          userId,
          username,
          userCount: room.size,
        });
        for (const peer of room) {
          try {
            peer.ws.send(msg);
          } catch {
            /* ignore */
          }
        }
      }
    },
  },
});

// ── WebSocket Heartbeat (Ping every 30s) ────────────────────────────────────
const heartbeatInterval = setInterval(() => {
  const pingMsg = JSON.stringify({ type: "PING" });
  for (const [projectId, peers] of collabRooms.entries()) {
    for (const peer of peers) {
      try {
        peer.ws.send(pingMsg);
      } catch {
        peers.delete(peer);
      }
    }
    if (peers.size === 0) {
      collabRooms.delete(projectId);
    }
  }
}, 30_000);

// ── Periodic In-Memory Map & Lock Cleanup (Every 60s) to Prevent Leaks ─────
const memoryCleanupInterval = setInterval(() => {
  const now = Date.now();
  for (const [ip, entry] of rateLimitMap.entries()) {
    if (now > entry.resetAt) {
      rateLimitMap.delete(ip);
    }
  }
  for (const [userId, lastTime] of userCursorThrottle.entries()) {
    if (now - lastTime > 60_000) {
      userCursorThrottle.delete(userId);
    }
  }
  // Clean expired element locks (> 30s idle)
  for (const [projectId, locks] of projectLocks.entries()) {
    for (const [elId, lock] of locks.entries()) {
      if (now - lock.lockedAt > 30_000) {
        locks.delete(elId);
        const room = collabRooms.get(projectId);
        if (room) {
          const unlockMsg = JSON.stringify({
            type: "COLLAB_ELEMENT_UNLOCKED",
            elementId: elId,
            userId: lock.userId,
            expired: true,
          });
          for (const peer of room) {
            try {
              peer.ws.send(unlockMsg);
            } catch { }
          }
        }
      }
    }
  }
}, 60_000);

// ── Periodic SQLite WAL Checkpoint (Every 30 mins) ──────────────────────────
const walInterval = setInterval(() => {
  checkpointDb();
}, 30 * 60 * 1000);

// ── Automated Daily Database Backup Snapshot & Maintenance (Every 24 hours) ──
const backupInterval = setInterval(() => {
  try {
    const res = backupDatabase();
    const pruneRes = pruneOldBackups(7, 3);
    const pruneLogsRes = pruneOldActivityLogs(60);
    const vacuumPages = vacuumIncremental(200);
    console.log(
      `[Maintenance] Daily snapshot: ${res.filename} (${Math.round(res.size / 1024)} KB) | Pruned backups: ${pruneRes.deletedCount} | Pruned logs: ${pruneLogsRes.deletedCount} | Reclaimed pages: ${vacuumPages}`,
    );
  } catch (err) {
    console.error("[Maintenance] Automated snapshot/maintenance failed:", err);
  }
}, 24 * 60 * 60 * 1000);

// ── Graceful Shutdown ───────────────────────────────────────────────────────
function handleShutdown(signal: string) {
  console.log(`\n[Server] Menutup server DesignFlow (${signal})...`);
  clearInterval(heartbeatInterval);
  clearInterval(memoryCleanupInterval);
  clearInterval(walInterval);
  clearInterval(backupInterval);
  checkpointDb();
  try {
    db.close();
  } catch { }
  process.exit(0);
}

// ── Process Resilience & Uncaught Error Handlers ────────────────────────────
process.on("uncaughtException", (err) => {
  console.error(`[Process Error] Uncaught Exception at ${new Date().toISOString()}:`, err);
});

process.on("unhandledRejection", (reason) => {
  console.error(`[Process Error] Unhandled Rejection at ${new Date().toISOString()}:`, reason);
});

process.on("SIGINT", () => handleShutdown("SIGINT"));
process.on("SIGTERM", () => handleShutdown("SIGTERM"));

console.log(`
  ╔══════════════════════════════════════════════════╗
  ║      DesignFlow Backend  •  Bun + SQLite         ║
  ╠══════════════════════════════════════════════════╣
  ║  REST   http://localhost:${PORT}/api/             ║
  ║  STATIC http://localhost:${PORT}/uploads/        ║
  ║  METRIC http://localhost:${PORT}/metrics         ║
  ║  WS     ws://localhost:${PORT}/api/collab/:id    ║
  ╚══════════════════════════════════════════════════╝
`);
