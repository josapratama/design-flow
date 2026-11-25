import { registerUser, verifyToken } from "./auth";
import { handleProjects } from "./routes/projects";
import { handleTemplates } from "./routes/templates";
import { seedMarketplace } from "./seedMarketplace";

// Auto-seed 50 Community Marketplace Templates if needed
try {
  seedMarketplace();
} catch (e) {
  console.warn("Marketplace seed notice:", e);
}

const PORT = Number(process.env.PORT ?? 4000);

/** Active collaboration rooms: projectId → connected websockets */
const collabRooms = new Map<string, Set<{ ws: any; userId: string }>>();

// ── Rate limiter (simple in-memory token bucket per IP) ─────────────────────
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT = 60; // requests per window
const RATE_WINDOW_MS = 60_000; // 1 minute
const MAX_BODY_BYTES = 5 * 1024 * 1024; // 5 MB per request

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

async function readBodyWithLimit(req: Request): Promise<string> {
  const contentLength = req.headers.get("content-length");
  if (contentLength && Number(contentLength) > MAX_BODY_BYTES) {
    throw new Error("Payload terlalu besar (maks 5 MB).");
  }
  const text = await req.text();
  if (text.length > MAX_BODY_BYTES)
    throw new Error("Payload terlalu besar (maks 5 MB).");
  return text;
}

function cors(res: Response): Response {
  res.headers.set("Access-Control-Allow-Origin", "*");
  res.headers.set(
    "Access-Control-Allow-Methods",
    "GET, POST, PUT, DELETE, OPTIONS",
  );
  res.headers.set(
    "Access-Control-Allow-Headers",
    "Content-Type, Authorization",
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
    const url = new URL(req.url);
    const path = url.pathname;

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

    // ── Health ─────────────────────────────────────────────────
    if (path === "/api/health") {
      return json({ status: "ok", version: "1.0.0", uptime: process.uptime() });
    }

    // ── Auth ───────────────────────────────────────────────────
    if (path === "/api/auth/register" && req.method === "POST") {
      try {
        const body = await req.json();
        const result = registerUser(body.username ?? "");
        return json(result);
      } catch (err: any) {
        return json({ error: err.message ?? "Gagal registrasi" }, 400);
      }
    }

    if (path === "/api/auth/verify" && req.method === "GET") {
      const token =
        req.headers.get("Authorization")?.replace("Bearer ", "") ?? null;
      const user = verifyToken(token);
      if (!user) return json({ error: "Token tidak valid" }, 401);
      return json(user);
    }

    // ── Projects ───────────────────────────────────────────────
    if (path.startsWith("/api/projects") || path.startsWith("/api/shared")) {
      return handleProjects(req, path);
    }

    // ── Templates marketplace ──────────────────────────────────
    if (path.startsWith("/api/templates")) {
      return handleTemplates(req, path);
    }

    // ── WebSocket upgrade (real-time collaboration) ────────────
    if (path.startsWith("/api/collab/")) {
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

    return json({ error: "Endpoint tidak ditemukan" }, 404);
  },

  websocket: {
    open(ws) {
      const { projectId, userId, username } = ws.data as any;
      if (!collabRooms.has(projectId)) collabRooms.set(projectId, new Set());
      collabRooms.get(projectId)!.add({ ws, userId });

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

      const room = collabRooms.get(projectId);
      if (!room) return;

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

console.log(`
  ╔══════════════════════════════════════════════════╗
  ║      DesignFlow Backend  •  Bun + SQLite         ║
  ╠══════════════════════════════════════════════════╣
  ║  REST   http://localhost:${PORT}/api/             ║
  ║  WS     ws://localhost:${PORT}/api/collab/:id    ║
  ╚══════════════════════════════════════════════════╝
`);
