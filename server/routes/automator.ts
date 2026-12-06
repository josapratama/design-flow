import { logActivity } from "../db";
import { verifyToken } from "../auth";

const AUTOMATOR_BASE_URL = process.env.TIKTOK_AUTOMATOR_URL || "http://localhost:5050";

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

function getUserInfo(token: string | null) {
  if (!token) return { userId: null, username: null };
  const user = verifyToken(token);
  return { userId: user?.userId ?? null, username: user?.username ?? null };
}

// ── Render-specific rate limiter (max 10 render calls / minute per user/IP) ──
const renderRateLimitMap = new Map<string, { count: number; resetAt: number }>();
const RENDER_RATE_LIMIT = 10;
const RENDER_RATE_WINDOW_MS = 60_000;

function checkRenderRateLimit(key: string): boolean {
  const now = Date.now();
  if (renderRateLimitMap.size > 200) {
    for (const [k, v] of renderRateLimitMap.entries()) {
      if (now > v.resetAt) renderRateLimitMap.delete(k);
    }
  }
  const entry = renderRateLimitMap.get(key);
  if (!entry || now > entry.resetAt) {
    renderRateLimitMap.set(key, { count: 1, resetAt: now + RENDER_RATE_WINDOW_MS });
    return true;
  }
  entry.count++;
  return entry.count <= RENDER_RATE_LIMIT;
}

function clampUnitNumber(value: unknown, fallback: number): number {
  const n = Number(value ?? fallback);
  if (!Number.isFinite(n)) return fallback;
  return Math.max(0, Math.min(1, n));
}

// ── Option whitelists (mirror tiktok-automator /api/config) ──────────────────
const VALID_SUBTITLE_STYLES = ["hormozi", "mrbeast", "ali_abdaal", "neon_cyber", "red_punch", "cyberpunk", "minimalist"];
const VALID_VOICE_EQ = ["flat", "warm_podcast", "radio_broadcast", "crisp_clarity"];
const VALID_COLOR_GRADES = ["none", "cinema", "moody", "cyberpunk", "nostalgia"];
const VALID_ASPECTS = ["9:16", "16:9", "1:1"];

function pickAllowed(
  value: unknown,
  allowed: string[],
  fallback: string,
  label: string,
  warnings: string[],
): string {
  if (value === undefined || value === null || value === "") return fallback;
  if (typeof value === "string" && allowed.includes(value)) return value;
  warnings.push(`${label} "${String(value)}" tidak dikenal, memakai default "${fallback}".`);
  return fallback;
}

function absUrl(u: unknown): string {
  if (typeof u !== "string" || !u) return "";
  if (u.startsWith("http")) return u;
  return `${AUTOMATOR_BASE_URL}${u.startsWith("/") ? "" : "/"}${u}`;
}

function buildGeneratePayload(body: any, topic: string, script: string) {
  const warnings: string[] = [];
  const payload = {
    topic: topic || "Presentasi DesignFlow",
    niche: body.niche || "psikologi",
    custom_script: script,
    voice: body.voice || "gadis",
    voice_speed: typeof body.voice_speed === "string" ? body.voice_speed : "+10%",
    voice_pitch: typeof body.voice_pitch === "string" ? body.voice_pitch : "+0Hz",
    subtitle_style: pickAllowed(body.subtitle_style, VALID_SUBTITLE_STYLES, "hormozi", "Gaya subtitle", warnings),
    subtitle_position: body.subtitle_position || "safe_bottom",
    watermark: body.watermark || "DesignFlow AI",
    target_duration: typeof body.target_duration === "string" ? body.target_duration : "standard",
    enable_progress_bar: body.enable_progress_bar !== false,
    progress_bar_color: body.progress_bar_color || "cyan",
    background: body.background || "niche_smart",
    bgm_track: body.bgm_track || "lofi_chill.mp3",
    bgm_volume: clampUnitNumber(body.bgm_volume, 0.12),
    enable_sfx: Boolean(body.enable_sfx ?? true),
    aspect_ratio: pickAllowed(body.aspect_ratio, VALID_ASPECTS, "9:16", "Rasio layar", warnings),
    background_dim: clampUnitNumber(body.background_dim, 0.20),
    auto_ducking: Boolean(body.auto_ducking ?? true),
    language: body.language || "id",
    seamless_loop: Boolean(body.seamless_loop ?? false),
    enable_headline_banner: Boolean(body.enable_headline_banner ?? true),
    headline_banner_text: body.headline_banner_text || topic,
    enable_waveform: Boolean(body.enable_waveform ?? false),
    voice_eq: pickAllowed(body.voice_eq, VALID_VOICE_EQ, "flat", "Voice EQ", warnings),
    hook_punch_in: body.hook_punch_in !== false,
    color_grade: pickAllowed(body.color_grade, VALID_COLOR_GRADES, "none", "Color grade", warnings),
  };
  return { payload, warnings };
}

/** Rewrite relative asset URLs inside one SSE event so the browser can load them directly. */
function rewriteSseEvent(evt: string): string {
  if (!evt.startsWith("data:")) return evt;
  try {
    const data = JSON.parse(evt.slice(5).trim());
    if (data && data.video && typeof data.video === "object") {
      for (const key of ["video_url", "srt_url", "audio_url", "cover_url"]) {
        if (data.video[key]) data.video[key] = absUrl(data.video[key]);
      }
    }
    return `data: ${JSON.stringify(data)}`;
  } catch {
    return evt;
  }
}

export async function handleAutomator(req: Request, path: string): Promise<Response> {
  const token = tokenFrom(req);
  const { userId, username } = getUserInfo(token);

  // GET /api/automator/status — Check health of TikTok Automator service
  if (req.method === "GET" && path === "/api/automator/status") {
    try {
      const res = await fetch(`${AUTOMATOR_BASE_URL}/api/config`, {
        signal: AbortSignal.timeout(2000),
      });
      if (res.ok) {
        const config = (await res.json()) as any;
        return json({
          online: true,
          url: AUTOMATOR_BASE_URL,
          version: "1.0.0",
          voices: [
            { id: "gadis", name: "Gadis (Wanita Natural ID)", code: "id-ID-GadisNeural" },
            { id: "ardi", name: "Ardi (Pria Tegas ID)", code: "id-ID-ArdiNeural" },
          ],
          config,
        });
      }
    } catch {
      // Fallback when automator server is offline
    }

    return json({
      online: false,
      url: AUTOMATOR_BASE_URL,
      message: "Server TikTok Automator belum aktif di http://localhost:5050. Buka terminal dan jalankan: cd 'D:\\coding\\raspberry pi\\project\\tiktok-automator'; python app.py",
      voices: [
        { id: "gadis", name: "Gadis (Wanita Natural ID)", code: "id-ID-GadisNeural" },
        { id: "ardi", name: "Ardi (Pria Tegas ID)", code: "id-ID-ArdiNeural" },
      ],
    });
  }

  // GET /api/automator/backgrounds — Fetch background video presets
  if (req.method === "GET" && path === "/api/automator/backgrounds") {
    try {
      const res = await fetch(`${AUTOMATOR_BASE_URL}/api/backgrounds`, {
        signal: AbortSignal.timeout(2000),
      });
      if (res.ok) {
        const raw = await res.json();
        const list = Array.isArray(raw) ? raw : (raw.backgrounds || []);
        return json({
          backgrounds: list.map((b: any) => ({
            id: b.filename || b.id || "gameplay",
            name: b.display_name || b.name || b.filename || "Background Clip",
            category: b.category || "gameplay",
          })),
        });
      }
    } catch {}

    // Fallback presets if offline
    return json({
      backgrounds: [
        { id: "gameplay", name: "Gameplay Dinamis (GTA/Subway/Minecraft)", category: "gameplay" },
        { id: "subway_surfers", name: "Subway Surfers Loop", category: "gameplay" },
        { id: "minecraft", name: "Minecraft Parkour", category: "gameplay" },
        { id: "tech", name: "Cyber Tech Grid", category: "abstract" },
        { id: "nature", name: "Nature 4K Drone", category: "nature" },
        { id: "procedural", name: "Procedural Canvas Motion", category: "motion" },
      ],
    });
  }

  // GET /api/automator/bgm — Fetch background music tracks
  if (req.method === "GET" && path === "/api/automator/bgm") {
    try {
      const res = await fetch(`${AUTOMATOR_BASE_URL}/api/bgm`, {
        signal: AbortSignal.timeout(2000),
      });
      if (res.ok) {
        const raw = await res.json();
        const list = Array.isArray(raw) ? raw : (raw.tracks || []);
        return json({
          tracks: list.map((t: any) => ({
            id: t.filename || t.id || "lofi_chill",
            name: t.name || t.filename || "Background Music",
          })),
        });
      }
    } catch {}

    return json({
      tracks: [
        { id: "lofi_chill", name: "Lofi Hip Hop Chill (Soft Ducking)" },
        { id: "cinematic_epic", name: "Cinematic Motivational" },
        { id: "upbeat_vibes", name: "Upbeat Modern Pop" },
        { id: "ambient_focus", name: "Ambient Piano Focus" },
      ],
    });
  }

  // GET /api/automator/videos — Fetch recent generated videos
  if (req.method === "GET" && path === "/api/automator/videos") {
    try {
      const res = await fetch(`${AUTOMATOR_BASE_URL}/api/videos`, {
        signal: AbortSignal.timeout(3000),
      });
      if (res.ok) {
        const raw = await res.json();
        const list = Array.isArray(raw) ? raw : (raw.videos || []);
        return json({
          videos: list.map((v: any) => ({
            id: v.filename || v.id,
            title: v.title || v.filename,
            url: v.url?.startsWith("http") ? v.url : `${AUTOMATOR_BASE_URL}${v.url?.startsWith("/") ? "" : "/"}${v.url || ""}`,
            coverUrl: v.cover_url,
            duration: v.duration,
            sizeMb: v.size_mb,
            createdAt: v.created_at,
            caption: v.caption || "",
            hashtags: v.hashtags || "",
            status: v.status || "draft",
            tiktokUrl: v.tiktok_url || "",
            viewsCount: v.views_count || 0,
          })),
        });
      }
    } catch {}

    return json({ videos: [] });
  }

  // GET /api/automator/scheduler — Retrieve Auto-Pilot scheduler configuration and telemetry
  if (req.method === "GET" && path === "/api/automator/scheduler") {
    try {
      const res = await fetch(`${AUTOMATOR_BASE_URL}/api/scheduler`, {
        signal: AbortSignal.timeout(3000),
      });
      if (res.ok) {
        const data = await res.json();
        return json(data);
      }
      return json({ error: "Gagal mengambil konfigurasi scheduler dari TikTok Automator." }, res.status);
    } catch {
      return json({
        enabled: false,
        is_worker_running: false,
        next_trigger_text: null,
        next_trigger_minutes: 0,
        schedule_times: ["07:00", "17:00"],
        offline: true,
      });
    }
  }

  // POST /api/automator/scheduler/trigger-now — Trigger Auto-Pilot queue immediately
  if (req.method === "POST" && path === "/api/automator/scheduler/trigger-now") {
    if (process.env.NODE_ENV !== "test" && !userId) {
      return json({ error: "Silakan login terlebih dahulu untuk menjalankan scheduler." }, 401);
    }
    try {
      const res = await fetch(`${AUTOMATOR_BASE_URL}/api/scheduler/trigger-now`, {
        method: "POST",
        signal: AbortSignal.timeout(10000),
      });
      if (res.ok) {
        const data = await res.json();
        if (userId) {
          logActivity(userId, "TIKTOK_SCHEDULER_TRIGGERED", { manual: true });
        }
        return json(data);
      }
      const err = await res.text();
      return json({ error: `Gagal memicu scheduler: ${err}` }, res.status);
    } catch {
      return json({ error: "Server TikTok Automator tidak terjangkau di http://localhost:5050." }, 503);
    }
  }

  // GET /api/automator/videos/download-all.zip — Download all generated videos as master ZIP archive
  if (req.method === "GET" && path === "/api/automator/videos/download-all.zip") {
    try {
      const res = await fetch(`${AUTOMATOR_BASE_URL}/api/videos/download-all.zip`, {
        signal: AbortSignal.timeout(60_000),
      });
      if (!res.ok) {
        return json({ error: "Belum ada video di galeri untuk diunduh sebagai ZIP." }, res.status);
      }
      return new Response(res.body, {
        headers: {
          "Content-Type": "application/zip",
          "Content-Disposition": 'attachment; filename="tiktok_videos_master.zip"',
          "Access-Control-Allow-Origin": "*",
        },
        status: 200,
      });
    } catch {
      return json({ error: "Gagal mengunduh arsip ZIP dari server TikTok Automator." }, 503);
    }
  }

  // POST /api/automator/videos/:filename/reburn — Fast ASS Subtitle Re-burn (~3s)
  const reburnVideoMatch = path.match(/^\/api\/automator\/videos\/(.+)\/reburn$/);
  if (req.method === "POST" && reburnVideoMatch) {
    if (process.env.NODE_ENV !== "test" && !userId) {
      return json({ error: "Silakan login terlebih dahulu untuk mengubah subtitle video." }, 401);
    }
    const cleanFn = decodeURIComponent(reburnVideoMatch[1]).replace(/[/\\?%*:|"<>]/g, "");
    if (!cleanFn) {
      return json({ error: "Nama file video tidak valid." }, 400);
    }
    let body: any = {};
    try {
      body = await req.json();
    } catch {
      body = {};
    }

    try {
      const upstream = await fetch(`${AUTOMATOR_BASE_URL}/api/videos/${encodeURIComponent(cleanFn)}/reburn`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          subtitle_style: body.subtitle_style || "hormozi",
          subtitle_position: body.subtitle_position || "safe_bottom",
          font_name: body.font_name || "Impact",
          font_size: Number(body.font_size || 78),
          watermark: body.watermark || "",
          headline_banner_text: body.headline_banner_text,
          enable_progress_bar: body.enable_progress_bar !== false,
          progress_bar_color: body.progress_bar_color || "cyan",
        }),
        signal: AbortSignal.timeout(60_000),
      });
      if (upstream.ok) {
        const data = (await upstream.json()) as any;
        if (data.video_url && !data.video_url.startsWith("http")) {
          data.video_url = `${AUTOMATOR_BASE_URL}${data.video_url.startsWith("/") ? "" : "/"}${data.video_url}`;
        }
        if (userId) {
          logActivity(userId, "TIKTOK_VIDEO_REBURNED", { filename: cleanFn, subtitle_style: body.subtitle_style });
        }
        return json(data);
      }
      const errText = await upstream.text();
      return json({ error: `Gagal reburn subtitle: ${errText}` }, upstream.status);
    } catch {
      return json({ error: "Gagal menghubungi server TikTok Automator untuk reburn subtitle." }, 503);
    }
  }

  // POST /api/automator/videos/:filename/status — Update video lifecycle status (draft/uploaded/viral)
  const statusVideoMatch = path.match(/^\/api\/automator\/videos\/(.+)\/status$/);
  if (req.method === "POST" && statusVideoMatch) {
    if (process.env.NODE_ENV !== "test" && !userId) {
      return json({ error: "Silakan login terlebih dahulu untuk memperbarui status video." }, 401);
    }
    const cleanFn = decodeURIComponent(statusVideoMatch[1]).replace(/[/\\?%*:|"<>]/g, "");
    if (!cleanFn) {
      return json({ error: "Nama file video tidak valid." }, 400);
    }
    let body: any = {};
    try {
      body = await req.json();
    } catch {
      return json({ error: "Payload JSON tidak valid" }, 400);
    }

    try {
      const upstream = await fetch(`${AUTOMATOR_BASE_URL}/api/videos/${encodeURIComponent(cleanFn)}/status`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          status: body.status || "draft",
          tiktok_url: body.tiktok_url,
          views_count: body.views_count,
        }),
        signal: AbortSignal.timeout(5000),
      });
      if (upstream.ok) {
        const data = await upstream.json();
        return json(data);
      }
      const errText = await upstream.text();
      return json({ error: `Gagal memperbarui status: ${errText}` }, upstream.status);
    } catch {
      return json({ error: "Gagal menghubungi server TikTok Automator." }, 503);
    }
  }

  // DELETE /api/automator/videos/:filename — Delete a generated video file and associated assets
  const deleteVideoMatch = path.match(/^\/api\/automator\/videos\/(.+)$/);
  if (req.method === "DELETE" && deleteVideoMatch) {
    if (process.env.NODE_ENV !== "test" && !userId) {
      return json({ error: "Silakan login terlebih dahulu untuk menghapus video." }, 401);
    }
    const rawFilename = decodeURIComponent(deleteVideoMatch[1]);
    const cleanFn = rawFilename.replace(/[/\\?%*:|"<>]/g, "");
    if (!cleanFn) {
      return json({ error: "Nama file video tidak valid." }, 400);
    }

    try {
      const res = await fetch(`${AUTOMATOR_BASE_URL}/api/videos/${encodeURIComponent(cleanFn)}`, {
        method: "DELETE",
        signal: AbortSignal.timeout(5000),
      });
      if (res.ok) {
        const data = (await res.json()) as any;
        if (userId) {
          logActivity(userId, "TIKTOK_VIDEO_DELETED", { filename: cleanFn });
        }
        return json(data);
      }
      const errText = await res.text();
      return json({ error: `Gagal menghapus video: ${errText}` }, res.status);
    } catch {
      return json({ error: "Gagal menghubungi server TikTok Automator untuk menghapus video." }, 503);
    }
  }

  // POST /api/automator/generate — Trigger video rendering pipeline on TikTok Automator
  if (req.method === "POST" && path === "/api/automator/generate") {
    if (process.env.NODE_ENV !== "test") {
      if (!userId) {
        return json({ error: "Silakan login terlebih dahulu untuk merender video AI." }, 401);
      }
      const rateKey = userId || req.headers.get("x-forwarded-for") || req.headers.get("x-real-ip") || "anonymous";
      if (!checkRenderRateLimit(rateKey)) {
        return json({ error: "Batas render video tercapai (maksimal 10 render per menit). Silakan tunggu sebentar." }, 429);
      }
    }

    let body: any = {};
    try {
      body = await req.json();
    } catch {
      return json({ error: "Payload JSON tidak valid" }, 400);
    }

    const script = (body.custom_script ?? body.script ?? "").trim();
    const topic = (body.topic ?? "").trim();

    if (!script && !topic) {
      return json({ error: "Naskah narasi (custom_script) atau topik harus diisi." }, 400);
    }

    const { payload, warnings } = buildGeneratePayload(body, topic, script);

    try {
      const automatorRes = await fetch(`${AUTOMATOR_BASE_URL}/api/generate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(180_000), // 3 minutes timeout for video render
      });

      if (!automatorRes.ok) {
        const errorText = await automatorRes.text();
        return json({ error: `TikTok Automator gagal: ${errorText}` }, automatorRes.status);
      }

      const result = (await automatorRes.json()) as any;

      // Ensure full absolute URL for client video player and assets
      let videoUrl = result.video_url || "";
      if (videoUrl && !videoUrl.startsWith("http")) {
        videoUrl = `${AUTOMATOR_BASE_URL}${videoUrl.startsWith("/") ? "" : "/"}${videoUrl}`;
      }
      let srtUrl = result.srt_url || "";
      if (srtUrl && !srtUrl.startsWith("http")) {
        srtUrl = `${AUTOMATOR_BASE_URL}${srtUrl.startsWith("/") ? "" : "/"}${srtUrl}`;
      }
      let audioUrl = result.audio_url || "";
      if (audioUrl && !audioUrl.startsWith("http")) {
        audioUrl = `${AUTOMATOR_BASE_URL}${audioUrl.startsWith("/") ? "" : "/"}${audioUrl}`;
      }
      let coverUrl = result.cover_url || "";
      if (coverUrl && !coverUrl.startsWith("http")) {
        coverUrl = `${AUTOMATOR_BASE_URL}${coverUrl.startsWith("/") ? "" : "/"}${coverUrl}`;
      }

      logActivity(
        body.projectId || null,
        userId,
        username,
        "TIKTOK_VIDEO_GENERATED",
        `Membuat video TikTok Automator AI 9:16: "${topic}" (${result.duration || 60}s)`,
      );

      return json({
        ok: true,
        video_url: videoUrl,
        srt_url: srtUrl,
        audio_url: audioUrl,
        cover_url: coverUrl,
        srt_filename: result.srt_filename,
        audio_filename: result.audio_filename,
        video_path: result.video_path,
        filename: result.filename,
        caption: result.caption,
        hashtags: result.hashtags,
        captions_all: result.captions_all,
        duration: result.duration,
        topic: payload.topic,
        voice: payload.voice,
        aspect_ratio: payload.aspect_ratio,
        warnings,
      });
    } catch (err: any) {
      if (err.name === "TimeoutError") {
        return json({ error: "Proses rendering video melebihi batas waktu (timeout 3 menit)." }, 504);
      }
      return json(
        {
          error: `Gagal menghubungi server TikTok Automator di ${AUTOMATOR_BASE_URL}. Pastikan server aktif dengan menjalankan: cd 'D:\\coding\\raspberry pi\\project\\tiktok-automator'; python app.py`,
          details: err.message,
        },
        503,
      );
    }
  }

  // POST /api/automator/polish-script — Polish & condense raw slide text into viral TikTok hook & script
  if (req.method === "POST" && path === "/api/automator/polish-script") {
    let body: any = {};
    try {
      body = await req.json();
    } catch {
      return json({ error: "Payload JSON tidak valid" }, 400);
    }
    const rawScript = (body.script || "").trim();
    if (!rawScript) {
      return json({ error: "Teks naskah tidak boleh kosong." }, 400);
    }
    try {
      const res = await fetch(`${AUTOMATOR_BASE_URL}/api/script/polish`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          script: rawScript,
          niche: body.niche || "psikologi",
          language: body.language || "id",
        }),
        signal: AbortSignal.timeout(5000),
      });
      if (res.ok) {
        const data = (await res.json()) as any;
        // Automator returns `polished_script`; normalize to `full_text` for the client
        const polished = data.full_text ?? data.polished_script ?? "";
        return json({
          success: true,
          full_text: polished,
          hook: data.hook ?? polished.split(/(?<=[.!?])\s+/)[0] ?? "",
          body: data.body ?? "",
          outro: data.outro ?? "",
          improvements: data.improvements ?? [],
          original_word_count: data.original_word_count,
          polished_word_count: data.polished_word_count,
        });
      }
    } catch {}

    // Fallback if automator offline: Smart local condensation
    const sentences = rawScript.split(/[.\n]+/).map((s: string) => s.trim()).filter(Boolean);
    const hook = sentences[0] || "Trik rahasia yang wajib kamu tahu!";
    const bodyContent = sentences.slice(1, 4).join(". ") + ".";
    const outro = "Komen mau lanjut part 2!";
    return json({
      success: true,
      hook: `🔥 ${hook}`,
      body: bodyContent,
      outro: outro,
      full_text: `🔥 ${hook}. ${bodyContent} ${outro}`,
    });
  }

  // POST /api/automator/generate-series — Queue multiple slide topics as sequential TikTok series
  if (req.method === "POST" && path === "/api/automator/generate-series") {
    if (process.env.NODE_ENV !== "test") {
      if (!userId) {
        return json({ error: "Silakan login terlebih dahulu untuk menjadwalkan serial AI." }, 401);
      }
      const rateKey = userId || req.headers.get("x-forwarded-for") || req.headers.get("x-real-ip") || "anonymous";
      if (!checkRenderRateLimit(rateKey)) {
        return json({ error: "Batas antrean render tercapai. Silakan tunggu sebentar." }, 429);
      }
    }

    let body: any = {};
    try {
      body = await req.json();
    } catch {
      return json({ error: "Payload JSON tidak valid" }, 400);
    }
    const topics: string[] = body.topics || [];
    if (!topics.length) {
      return json({ error: "Daftar topik serial kosong." }, 400);
    }

    try {
      const res = await fetch(`${AUTOMATOR_BASE_URL}/api/content-bank/bulk-import`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topics_text: topics.join("\n"),
          niche: body.niche || "psikologi",
          target_duration: body.target_duration || "standard",
        }),
        signal: AbortSignal.timeout(5000),
      });
      if (res.ok) {
        const data = (await res.json()) as any;
        return json({
          ok: true,
          message: `Berhasil menambahkan ${data.added_count ?? topics.length} topik serial ke Content Bank TikTok Automator!`,
          count: data.added_count ?? topics.length,
        });
      }
      const detail = await res.text();
      return json(
        { error: `TikTok Automator menolak antrean serial: ${detail}` },
        res.status,
      );
    } catch {
      return json(
        {
          error: `Server TikTok Automator tidak terjangkau di ${AUTOMATOR_BASE_URL}. Jalankan python app.py terlebih dahulu.`,
        },
        503,
      );
    }
  }

  // POST /api/automator/generate-stream — SSE progress proxy (script → TTS → background → render)
  if (req.method === "POST" && path === "/api/automator/generate-stream") {
    if (process.env.NODE_ENV !== "test") {
      if (!userId) {
        return json({ error: "Silakan login terlebih dahulu untuk merender video AI." }, 401);
      }
      const rateKey = userId || req.headers.get("x-forwarded-for") || req.headers.get("x-real-ip") || "anonymous";
      if (!checkRenderRateLimit(rateKey)) {
        return json({ error: "Batas render video tercapai (maksimal 10 render per menit). Silakan tunggu sebentar." }, 429);
      }
    }

    let body: any = {};
    try {
      body = await req.json();
    } catch {
      return json({ error: "Payload JSON tidak valid" }, 400);
    }
    const script = (body.custom_script ?? body.script ?? "").trim();
    const topic = (body.topic ?? "").trim();
    if (!script && !topic) {
      return json({ error: "Naskah narasi (custom_script) atau topik harus diisi." }, 400);
    }
    const { payload } = buildGeneratePayload(body, topic, script);

    let upstream: Response;
    try {
      upstream = await fetch(`${AUTOMATOR_BASE_URL}/api/generate-stream`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        // Abort upstream render if the browser cancels; hard cap at 10 minutes
        signal: AbortSignal.any([req.signal, AbortSignal.timeout(600_000)]),
      });
    } catch (err: any) {
      return json(
        {
          error: `Gagal menghubungi server TikTok Automator di ${AUTOMATOR_BASE_URL}. Pastikan server aktif dengan menjalankan: cd 'D:\\\\coding\\\\raspberry pi\\\\project\\\\tiktok-automator'; python app.py`,
          details: err?.message,
        },
        503,
      );
    }
    if (!upstream.ok || !upstream.body) {
      const text = await upstream.text().catch(() => "");
      return json({ error: `TikTok Automator gagal: ${text}` }, upstream.status || 502);
    }

    const decoder = new TextDecoder();
    const encoder = new TextEncoder();
    let buf = "";
    const rewriter = new TransformStream<Uint8Array, Uint8Array>({
      transform(chunk, controller) {
        buf += decoder.decode(chunk, { stream: true }).replace(/\r\n/g, "\n");
        let idx: number;
        while ((idx = buf.indexOf("\n\n")) !== -1) {
          const evt = buf.slice(0, idx);
          buf = buf.slice(idx + 2);
          controller.enqueue(encoder.encode(rewriteSseEvent(evt) + "\n\n"));
        }
      },
      flush(controller) {
        if (buf.trim()) controller.enqueue(encoder.encode(rewriteSseEvent(buf.trim()) + "\n\n"));
      },
    });

    logActivity(
      body.projectId || null,
      userId,
      username,
      "TIKTOK_VIDEO_STREAM_STARTED",
      `Memulai render streaming TikTok Automator: "${topic || script.slice(0, 40)}"`,
    );

    return new Response(upstream.body.pipeThrough(rewriter), {
      status: 200,
      headers: {
        "Content-Type": "text/event-stream; charset=utf-8",
        "Cache-Control": "no-cache, no-transform",
        Connection: "keep-alive",
        "Access-Control-Allow-Origin": "*",
      },
    });
  }

  // POST /api/automator/preview-voice — short audition clip of an Edge-TTS voice
  if (req.method === "POST" && path === "/api/automator/preview-voice") {
    let body: any = {};
    try {
      body = await req.json();
    } catch {
      return json({ error: "Payload JSON tidak valid" }, 400);
    }
    const text = String(body.text ?? "").trim().slice(0, 300);
    try {
      const upstream = await fetch(`${AUTOMATOR_BASE_URL}/api/preview-voice`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          voice: body.voice || "gadis",
          text,
          rate: typeof body.rate === "string" ? body.rate : undefined,
          pitch: typeof body.pitch === "string" ? body.pitch : "+0Hz",
        }),
        signal: AbortSignal.timeout(20_000),
      });
      if (!upstream.ok) {
        return json({ error: `Preview suara gagal: ${await upstream.text()}` }, upstream.status);
      }
      return new Response(await upstream.arrayBuffer(), {
        status: 200,
        headers: {
          "Content-Type": "audio/mpeg",
          "Cache-Control": "no-store",
          "Access-Control-Allow-Origin": "*",
        },
      });
    } catch {
      return json(
        { error: `Server TikTok Automator tidak terjangkau di ${AUTOMATOR_BASE_URL}. Jalankan python app.py terlebih dahulu.` },
        503,
      );
    }
  }

  // POST /api/automator/hook-score — virality score (0-100) for the opening hook
  if (req.method === "POST" && path === "/api/automator/hook-score") {
    let body: any = {};
    try {
      body = await req.json();
    } catch {
      return json({ error: "Payload JSON tidak valid" }, 400);
    }
    const hook = String(body.hook ?? "").trim();
    if (!hook) {
      return json({ error: "Teks hook tidak boleh kosong." }, 400);
    }
    try {
      const upstream = await fetch(`${AUTOMATOR_BASE_URL}/api/seo/hook-score`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          hook,
          niche: body.niche || "psikologi",
          language: body.language || "id",
        }),
        signal: AbortSignal.timeout(8000),
      });
      if (!upstream.ok) {
        return json({ error: `Skor hook gagal: ${await upstream.text()}` }, upstream.status);
      }
      return json(await upstream.json());
    } catch {
      return json(
        { error: `Server TikTok Automator tidak terjangkau di ${AUTOMATOR_BASE_URL}. Jalankan python app.py terlebih dahulu.` },
        503,
      );
    }
  }

  return json({ error: "Endpoint tidak ditemukan" }, 404);
}
