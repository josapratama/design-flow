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
});
