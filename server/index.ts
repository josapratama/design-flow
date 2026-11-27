import { registerUser, verifyToken } from "./auth";
import { handleProjects } from "./routes/projects";
import { handleTemplates } from "./routes/templates";
import { handleUpload } from "./routes/upload";
import { seedMarketplace } from "./seedMarketplace";
import { checkpointDb, getDbStats, backupDatabase, listBackups, db } from "./db";

// Auto-seed 50 Community Marketplace Templates if needed
try {
  seedMarketplace();
} catch (e) {
  console.warn("Marketplace seed notice:", e);
}

// Initial WAL checkpoint
checkpointDb();

const PORT = Number(process.env.PORT ?? 4000);

/** Active collaboration rooms: projectId → connected websockets */
const collabRooms = new Map<string, Set<{ ws: any; userId: string; lastSeen: number }>>();

/** Cursor message throttling map: userId → last sent timestamp */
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

function cors(res: Response): Response {
  res.headers.set("Access-Control-Allow-Origin", "*");
  res.headers.set(
    "Access-Control-Allow-Methods",
    "GET, POST, PUT, DELETE, OPTIONS",
  );
  res.headers.set(
    "Access-Control-Allow-Headers",
    "Content-Type, Authorization, X-Share-Password",
  );
  return res;
}

function json(data: unknown, status = 200): Response {
  return cors(
    new Response(JSON.stringify(data), {
      headers: { "Content-Type": "application/json" },
      status,
    }),
  );
}

const server = Bun.serve({
  port: PORT,

  async fetch(req, server) {
    const startTime = performance.now();
    const url = new URL(req.url);
    const path = url.pathname;

    // ── Static uploaded media serving ──────────────────────────
    if (path.startsWith("/uploads/")) {
      const filename = path.replace("/uploads/", "");
      // sanitize filename against path traversal
      if (filename.includes("..") || filename.includes("/") || filename.includes("\\")) {
        return json({ error: "Nama berkas tidak valid" }, 400);
      }
      const file = Bun.file(`server/uploads/${filename}`);
      if (await file.exists()) {
        const res = new Response(file);
        res.headers.set("Cache-Control", "public, max-age=31536000, immutable");
        return cors(res);
      }
      return json({ error: "Berkas tidak ditemukan" }, 404);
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
      );
    }

    // ── CORS preflight ─────────────────────────────────────────
    if (req.method === "OPTIONS") {
      return cors(new Response(null, { status: 204 }));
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
      response = json({
        status: "ok",
        version: "2.1.0",
        uptime: Math.floor(process.uptime()),
        timestamp: Date.now(),
        memory: {
          rssMb: Math.round(mem.rss / 1024 / 1024),
          heapUsedMb: Math.round(mem.heapUsed / 1024 / 1024),
          rateLimitEntries: rateLimitMap.size,
          cursorThrottleEntries: userCursorThrottle.size,
        },
        database: {
          status: "connected",
          ...stats,
        },
        collaboration: {
          activeRooms: collabRooms.size,
          activePeers: totalCollabUsers,
        },
      });
    }

    // ── Auth ───────────────────────────────────────────────────
    else if (path === "/api/auth/register" && req.method === "POST") {
      try {
        const body = await req.json();
        const result = registerUser(body.username ?? "", body.password);
        response = json(result);
      } catch (err: any) {
        response = json({ error: err.message ?? "Gagal registrasi" }, 400);
      }
    }

    else if (path === "/api/auth/verify" && req.method === "GET") {
      const token =
        req.headers.get("Authorization")?.replace("Bearer ", "") ?? null;
      const user = verifyToken(token);
      if (!user) response = json({ error: "Token tidak valid" }, 401);
      else response = json(user);
    }

    // ── Media Upload ───────────────────────────────────────────
    else if (path === "/api/upload") {
      response = await handleUpload(req);
    }

    // ── Admin Database Snapshots & Backups ─────────────────────
    else if (path === "/api/admin/backup" && req.method === "POST") {
      try {
        const backup = backupDatabase();
        response = json({ ok: true, message: "Snapshot basis data berhasil dibuat.", backup });
      } catch (err: any) {
        response = json({ error: err.message || "Gagal membuat cadangan basis data" }, 500);
      }
    }

    else if (path === "/api/admin/backups" && req.method === "GET") {
      try {
        const backups = listBackups();
        response = json({ ok: true, backups });
      } catch (err: any) {
        response = json({ error: err.message || "Gagal mengambil daftar cadangan" }, 500);
      }
    }

    // ── Projects (Active, Trash, Restore, Versioning, Shared) ──
    else if (path.startsWith("/api/projects") || path.startsWith("/api/shared")) {
      response = await handleProjects(req, path);
    }

    // ── Templates marketplace (Search, Filter, Pagination) ─────
    else if (path.startsWith("/api/templates")) {
      response = await handleTemplates(req, path);
    }

    // ── WebSocket upgrade (real-time collaboration) ────────────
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
      response = json({ error: "Endpoint tidak ditemukan" }, 404);
    }

    // Request logging
    const duration = (performance.now() - startTime).toFixed(1);
    if (!path.startsWith("/uploads/")) {
      console.log(`[${new Date().toLocaleTimeString()}] ${req.method} ${path} ${response.status} (${duration}ms)`);
    }

    return response;
  },

  websocket: {
    open(ws) {
      const { projectId, userId, username } = ws.data as any;
      if (!collabRooms.has(projectId)) collabRooms.set(projectId, new Set());
      collabRooms.get(projectId)!.add({ ws, userId, lastSeen: Date.now() });

      const room = collabRooms.get(projectId)!;
      ws.send(
        JSON.stringify({
          type: "COLLAB_JOINED",
          projectId,
          userId,
          username,
          userCount: room.size,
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
      const { projectId, userId } = ws.data as any;
      let data: any;
      try {
        data = JSON.parse(raw.toString());
      } catch {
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
      const room = collabRooms.get(projectId);
      if (!room) return;

      room.forEach((peer) => {
        if (peer.ws === ws) room.delete(peer);
      });

      if (room.size === 0) {
        collabRooms.delete(projectId);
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

// ── Periodic In-Memory Map Cleanup (Every 60s) to Prevent Leaks ─────────────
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
}, 60_000);

// ── Periodic SQLite WAL Checkpoint (Every 30 mins) ──────────────────────────
const walInterval = setInterval(() => {
  checkpointDb();
}, 30 * 60 * 1000);

// ── Automated Daily Database Backup Snapshot (Every 24 hours) ───────────────
const backupInterval = setInterval(() => {
  try {
    const res = backupDatabase();
    console.log(`[Backup] Automated snapshot created: ${res.filename} (${Math.round(res.size / 1024)} KB)`);
  } catch (err) {
    console.error("[Backup] Automated snapshot failed:", err);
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
  } catch {}
  process.exit(0);
}

process.on("SIGINT", () => handleShutdown("SIGINT"));
process.on("SIGTERM", () => handleShutdown("SIGTERM"));

console.log(`
  ╔══════════════════════════════════════════════════╗
  ║      DesignFlow Backend  •  Bun + SQLite         ║
  ╠══════════════════════════════════════════════════╣
  ║  REST   http://localhost:${PORT}/api/             ║
  ║  STATIC http://localhost:${PORT}/uploads/        ║
  ║  WS     ws://localhost:${PORT}/api/collab/:id    ║
  ╚══════════════════════════════════════════════════╝
`);
