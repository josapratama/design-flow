import { describe, it, expect } from "bun:test";
import { handleAutomator } from "../server/routes/automator";

describe("TikTok Automator Bridge API", () => {
  it("GET /api/automator/status returns voice list and engine status", async () => {
    const req = new Request("http://localhost:4000/api/automator/status", { method: "GET" });
    const res = await handleAutomator(req, "/api/automator/status");
    expect(res.status).toBe(200);

    const data = (await res.json()) as any;
    expect(data).toBeDefined();
    expect(typeof data.online).toBe("boolean");
    expect(Array.isArray(data.voices)).toBe(true);
    expect(data.voices.length).toBeGreaterThanOrEqual(2);
    expect(data.voices.some((v: any) => v.id === "gadis")).toBe(true);
    expect(data.voices.some((v: any) => v.id === "ardi")).toBe(true);
  });

  it("GET /api/automator/backgrounds returns visual presets", async () => {
    const req = new Request("http://localhost:4000/api/automator/backgrounds", { method: "GET" });
    const res = await handleAutomator(req, "/api/automator/backgrounds");
    expect(res.status).toBe(200);

    const data = (await res.json()) as any;
    expect(Array.isArray(data.backgrounds)).toBe(true);
    expect(data.backgrounds.length).toBeGreaterThanOrEqual(1);
    expect(data.backgrounds[0].id).toBeDefined();
    expect(data.backgrounds[0].name).toBeDefined();
  });

  it("GET /api/automator/bgm returns background music presets", async () => {
    const req = new Request("http://localhost:4000/api/automator/bgm", { method: "GET" });
    const res = await handleAutomator(req, "/api/automator/bgm");
    expect(res.status).toBe(200);

    const data = (await res.json()) as any;
    expect(Array.isArray(data.tracks)).toBe(true);
    expect(data.tracks.length).toBeGreaterThanOrEqual(1);
    expect(data.tracks[0].id).toBeDefined();
    expect(data.tracks[0].name).toBeDefined();
  });

  it("GET /api/automator/videos returns list", async () => {
    const req = new Request("http://localhost:4000/api/automator/videos", { method: "GET" });
    const res = await handleAutomator(req, "/api/automator/videos");
    expect(res.status).toBe(200);

    const data = (await res.json()) as any;
    expect(data).toBeDefined();
    expect(Array.isArray(data.videos)).toBe(true);
  });

  it("DELETE /api/automator/videos/:filename proxies delete request or handles offline gracefully", async () => {
    const origFetch = globalThis.fetch;
    try {
      globalThis.fetch = (async (url: any, opts: any) => {
        if (typeof url === "string" && url.includes("/api/videos/test_vid.mp4") && opts?.method === "DELETE") {
          return new Response(JSON.stringify({ success: true, message: "Video berhasil dihapus" }), {
            status: 200,
            headers: { "Content-Type": "application/json" },
          });
        }
        return origFetch(url, opts);
      }) as any;

      const req = new Request("http://localhost:4000/api/automator/videos/test_vid.mp4", { method: "DELETE" });
      const res = await handleAutomator(req, "/api/automator/videos/test_vid.mp4");
      expect(res.status).toBe(200);
      const data = (await res.json()) as any;
      expect(data.success).toBe(true);
    } finally {
      globalThis.fetch = origFetch;
    }
  });

  it("GET /api/automator/videos/download-all.zip proxies zip archive or handles empty gallery", async () => {
    const origFetch = globalThis.fetch;
    try {
      globalThis.fetch = (async (url: any) => {
        if (typeof url === "string" && url.includes("/api/videos/download-all.zip")) {
          return new Response(new Uint8Array([0x50, 0x4b, 0x03, 0x04]), {
            status: 200,
            headers: { "Content-Type": "application/zip" },
          });
        }
        return origFetch(url);
      }) as any;

      const req = new Request("http://localhost:4000/api/automator/videos/download-all.zip", { method: "GET" });
      const res = await handleAutomator(req, "/api/automator/videos/download-all.zip");
      expect(res.status).toBe(200);
      expect(res.headers.get("Content-Type")).toBe("application/zip");
    } finally {
      globalThis.fetch = origFetch;
    }
  });

  it("POST /api/automator/generate validates empty payload", async () => {
    const req = new Request("http://localhost:4000/api/automator/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ custom_script: "", topic: "" }),
    });
    const res = await handleAutomator(req, "/api/automator/generate");
    expect(res.status).toBe(400);

    const data = (await res.json()) as any;
    expect(data.error).toContain("Naskah narasi");
  });

  it("POST /api/automator/generate proxies successfully or handles errors gracefully", async () => {
    const origFetch = globalThis.fetch;
    try {
      // Mock fast response from automator
      globalThis.fetch = (async (url: any) => {
        if (typeof url === "string" && url.includes("/api/generate")) {
          return new Response(
            JSON.stringify({
              video_url: "/videos/mock_tiktok.mp4",
              video_path: "output/mock_tiktok.mp4",
              filename: "mock_tiktok.mp4",
              duration: 35,
              caption: "Mock caption #fyp",
            }),
            { status: 200, headers: { "Content-Type": "application/json" } },
          );
        }
        return origFetch(url);
      }) as any;

      const req = new Request("http://localhost:4000/api/automator/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          custom_script: "Halo semuanya, selamat datang di tutorial DesignFlow!",
          topic: "Tutorial Singkat",
          voice: "gadis",
          aspect_ratio: "9:16",
        }),
      });

      const res = await handleAutomator(req, "/api/automator/generate");
      expect(res.status).toBe(200);

      const data = (await res.json()) as any;
      expect(data.ok).toBe(true);
      expect(data.video_url).toContain("mock_tiktok.mp4");
      expect(data.duration).toBe(35);
    } finally {
      globalThis.fetch = origFetch;
    }
  });

  it("POST /api/automator/generate handles offline service with 503 and clear command instruction", async () => {
    const origFetch = globalThis.fetch;
    try {
      globalThis.fetch = (async () => {
        throw new Error("Connection refused to port 5050");
      }) as any;

      const req = new Request("http://localhost:4000/api/automator/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          custom_script: "Halo semuanya, selamat datang di tutorial DesignFlow!",
          topic: "Tutorial Singkat",
        }),
      });

      const res = await handleAutomator(req, "/api/automator/generate");
      expect(res.status).toBe(503);

      const data = (await res.json()) as any;
      expect(data.error).toContain("python app.py");
    } finally {
      globalThis.fetch = origFetch;
    }
  });

  it("returns 404 for unknown automator sub-route", async () => {
    const req = new Request("http://localhost:4000/api/automator/unknown-path", { method: "GET" });
    const res = await handleAutomator(req, "/api/automator/unknown-path");
    expect(res.status).toBe(404);
  });

  // ── Helpers for the extended endpoints ──────────────────────────────────────
  const post = (path: string, body: unknown) =>
    new Request(`http://localhost:4000${path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

  async function withFetch(mock: (url: string, init?: any) => Promise<Response>, fn: () => Promise<void>) {
    const orig = globalThis.fetch;
    try {
      globalThis.fetch = (async (url: any, init: any) => mock(String(url), init)) as any;
      await fn();
    } finally {
      globalThis.fetch = orig;
    }
  }

  const offline = async () => {
    throw new Error("Connection refused to port 5050");
  };

  it("POST /api/automator/generate falls back to defaults for unknown options and reports warnings", async () => {
    let sent: any = null;
    await withFetch(
      async (_url, init) => {
        sent = JSON.parse(init.body);
        return new Response(JSON.stringify({ video_url: "/videos/a.mp4", duration: 20 }), { status: 200 });
      },
      async () => {
        const res = await handleAutomator(
          post("/api/automator/generate", {
            custom_script: "Tes naskah.",
            subtitle_style: "nonexistent_style",
            voice_eq: "warm_podcast",
            color_grade: "weird",
            aspect_ratio: "4:3",
          }),
          "/api/automator/generate",
        );
        expect(res.status).toBe(200);
        const data = (await res.json()) as any;
        expect(sent.subtitle_style).toBe("hormozi");
        expect(sent.voice_eq).toBe("warm_podcast");
        expect(sent.color_grade).toBe("none");
        expect(sent.aspect_ratio).toBe("9:16");
        expect(data.warnings.length).toBe(3);
      },
    );
  });

  it("POST /api/automator/polish-script rejects empty script", async () => {
    const res = await handleAutomator(post("/api/automator/polish-script", { script: "  " }), "/api/automator/polish-script");
    expect(res.status).toBe(400);
  });

  it("POST /api/automator/polish-script normalizes polished_script into full_text", async () => {
    await withFetch(
      async () =>
        new Response(
          JSON.stringify({ success: true, polished_script: "Hook kuat. Isi singkat.", improvements: ["x"], polished_word_count: 4 }),
          { status: 200 },
        ),
      async () => {
        const res = await handleAutomator(post("/api/automator/polish-script", { script: "Halo teman-teman, ini naskah." }), "/api/automator/polish-script");
        expect(res.status).toBe(200);
        const data = (await res.json()) as any;
        expect(data.full_text).toBe("Hook kuat. Isi singkat.");
        expect(data.improvements).toEqual(["x"]);
      },
    );
  });

  it("POST /api/automator/polish-script uses local fallback when automator is offline", async () => {
    await withFetch(offline, async () => {
      const res = await handleAutomator(post("/api/automator/polish-script", { script: "Kalimat satu. Kalimat dua. Kalimat tiga." }), "/api/automator/polish-script");
      expect(res.status).toBe(200);
      const data = (await res.json()) as any;
      expect(data.success).toBe(true);
      expect(data.full_text.length).toBeGreaterThan(0);
    });
  });

  it("POST /api/automator/generate-series validates, proxies, and surfaces upstream errors honestly", async () => {
    const empty = await handleAutomator(post("/api/automator/generate-series", { topics: [] }), "/api/automator/generate-series");
    expect(empty.status).toBe(400);

    await withFetch(
      async () => new Response(JSON.stringify({ added_count: 2 }), { status: 200 }),
      async () => {
        const res = await handleAutomator(post("/api/automator/generate-series", { topics: ["[Part 1] A", "[Part 2] B"] }), "/api/automator/generate-series");
        expect(res.status).toBe(200);
        const data = (await res.json()) as any;
        expect(data.ok).toBe(true);
        expect(data.count).toBe(2);
      },
    );

    await withFetch(
      async () => new Response("Tidak ada topik baru", { status: 400 }),
      async () => {
        const res = await handleAutomator(post("/api/automator/generate-series", { topics: ["dup"] }), "/api/automator/generate-series");
        expect(res.status).toBe(400);
        const data = (await res.json()) as any;
        expect(data.error).toContain("Tidak ada topik baru");
        expect(data.ok).toBeUndefined();
      },
    );

    await withFetch(offline, async () => {
      const res = await handleAutomator(post("/api/automator/generate-series", { topics: ["a"] }), "/api/automator/generate-series");
      expect(res.status).toBe(503);
      const data = (await res.json()) as any;
      expect(data.simulated).toBeUndefined();
      expect(data.error).toContain("python app.py");
    });
  });

  it("POST /api/automator/hook-score validates, proxies, and handles offline", async () => {
    const empty = await handleAutomator(post("/api/automator/hook-score", { hook: "" }), "/api/automator/hook-score");
    expect(empty.status).toBe(400);

    let calledUrl = "";
    await withFetch(
      async (url) => {
        calledUrl = url;
        return new Response(JSON.stringify({ success: true, score: 88, grade: "Viral" }), { status: 200 });
      },
      async () => {
        const res = await handleAutomator(post("/api/automator/hook-score", { hook: "Kenapa 90% orang gagal?" }), "/api/automator/hook-score");
        expect(res.status).toBe(200);
        expect(calledUrl).toContain("/api/seo/hook-score");
        expect(((await res.json()) as any).score).toBe(88);
      },
    );

    await withFetch(offline, async () => {
      const res = await handleAutomator(post("/api/automator/hook-score", { hook: "x y z" }), "/api/automator/hook-score");
      expect(res.status).toBe(503);
    });
  });

  it("POST /api/automator/preview-voice returns audio bytes or 503 offline", async () => {
    await withFetch(
      async () => new Response(new Uint8Array([1, 2, 3, 4]), { status: 200, headers: { "Content-Type": "audio/mpeg" } }),
      async () => {
        const res = await handleAutomator(post("/api/automator/preview-voice", { voice: "gadis", text: "Halo" }), "/api/automator/preview-voice");
        expect(res.status).toBe(200);
        expect(res.headers.get("content-type")).toBe("audio/mpeg");
        expect((await res.arrayBuffer()).byteLength).toBe(4);
      },
    );

    await withFetch(offline, async () => {
      const res = await handleAutomator(post("/api/automator/preview-voice", { voice: "gadis" }), "/api/automator/preview-voice");
      expect(res.status).toBe(503);
    });
  });

  it("POST /api/automator/generate-stream validates, streams SSE with absolute URLs, and handles offline", async () => {
    const empty = await handleAutomator(post("/api/automator/generate-stream", {}), "/api/automator/generate-stream");
    expect(empty.status).toBe(400);

    const sse =
      `data: ${JSON.stringify({ step: 1, percent: 20, status: "Menyusun Naskah AI..." })}\n\n` +
      `data: ${JSON.stringify({ complete: true, percent: 100, video: { video_url: "/videos/s.mp4", srt_url: "/videos/s.srt", audio_url: "/videos/s_voice.mp3", filename: "s.mp4" } })}\n\n`;

    await withFetch(
      async () => new Response(sse, { status: 200, headers: { "Content-Type": "text/event-stream" } }),
      async () => {
        const res = await handleAutomator(post("/api/automator/generate-stream", { custom_script: "Tes." }), "/api/automator/generate-stream");
        expect(res.status).toBe(200);
        expect(res.headers.get("content-type")).toContain("text/event-stream");
        const text = await res.text();
        const events = text
          .split("\n\n")
          .filter(Boolean)
          .map((e) => JSON.parse(e.replace(/^data:\s*/, "")));
        expect(events.length).toBe(2);
        expect(events[0].percent).toBe(20);
        expect(events[1].complete).toBe(true);
        expect(events[1].video.video_url).toMatch(/^http.*\/videos\/s\.mp4$/);
        expect(events[1].video.srt_url).toMatch(/^http/);
        expect(events[1].video.audio_url).toMatch(/^http/);
      },
    );

    await withFetch(offline, async () => {
      const res = await handleAutomator(post("/api/automator/generate-stream", { custom_script: "Tes." }), "/api/automator/generate-stream");
      expect(res.status).toBe(503);
      expect(((await res.json()) as any).error).toContain("python app.py");
    });
  });

  it("GET /api/automator/scheduler returns scheduler telemetry and handles offline", async () => {
    await withFetch(
      async (url: any) => {
        if (typeof url === "string" && url.includes("/api/scheduler")) {
          return new Response(JSON.stringify({
            enabled: true,
            is_worker_running: true,
            next_trigger_text: "Hari ini pukul 17:00 WIB",
            next_trigger_minutes: 60,
          }), { status: 200, headers: { "Content-Type": "application/json" } });
        }
        return offline();
      },
      async () => {
        const req = new Request("http://localhost:4000/api/automator/scheduler", { method: "GET" });
        const res = await handleAutomator(req, "/api/automator/scheduler");
        expect(res.status).toBe(200);
        const data = (await res.json()) as any;
        expect(data.enabled).toBe(true);
        expect(data.next_trigger_text).toBe("Hari ini pukul 17:00 WIB");
      }
    );
  });

  it("POST /api/automator/scheduler/trigger-now triggers queue", async () => {
    await withFetch(
      async (url: any) => {
        if (typeof url === "string" && url.includes("/api/scheduler/trigger-now")) {
          return new Response(JSON.stringify({ success: true, message: "Antrean dijalankan!" }), {
            status: 200,
            headers: { "Content-Type": "application/json" },
          });
        }
        return offline();
      },
      async () => {
        const req = new Request("http://localhost:4000/api/automator/scheduler/trigger-now", { method: "POST" });
        const res = await handleAutomator(req, "/api/automator/scheduler/trigger-now");
        expect(res.status).toBe(200);
        const data = (await res.json()) as any;
        expect(data.success).toBe(true);
      }
    );
  });

  it("POST /api/automator/videos/:filename/reburn reburns subtitles", async () => {
    await withFetch(
      async (url: any, opts: any) => {
        if (typeof url === "string" && url.includes("/api/videos/clip1.mp4/reburn") && opts?.method === "POST") {
          return new Response(JSON.stringify({
            success: true,
            video_url: "/videos/clip1.mp4",
            message: "Subtitle berhasil diganti",
          }), { status: 200, headers: { "Content-Type": "application/json" } });
        }
        return offline();
      },
      async () => {
        const req = post("/api/automator/videos/clip1.mp4/reburn", { subtitle_style: "neon_cyber" });
        const res = await handleAutomator(req, "/api/automator/videos/clip1.mp4/reburn");
        expect(res.status).toBe(200);
        const data = (await res.json()) as any;
        expect(data.success).toBe(true);
        expect(data.video_url).toContain("/videos/clip1.mp4");
      }
    );
  });

  it("POST /api/automator/videos/:filename/status updates video status", async () => {
    await withFetch(
      async (url: any, opts: any) => {
        if (typeof url === "string" && url.includes("/api/videos/clip1.mp4/status") && opts?.method === "POST") {
          return new Response(JSON.stringify({
            success: true,
            status: "viral",
            message: "Status video berhasil diperbarui!",
          }), { status: 200, headers: { "Content-Type": "application/json" } });
        }
        return offline();
      },
      async () => {
        const req = post("/api/automator/videos/clip1.mp4/status", { status: "viral" });
        const res = await handleAutomator(req, "/api/automator/videos/clip1.mp4/status");
        expect(res.status).toBe(200);
        const data = (await res.json()) as any;
        expect(data.status).toBe("viral");
      }
    );
  });
});
