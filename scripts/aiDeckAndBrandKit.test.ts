import { describe, expect, it } from "bun:test";
import { generateDeckMarkdownLocal, generateDeckWithAI } from "../src/utils/aiDeckGenerator";
import { DEFAULT_BRAND_KITS, applyBrandKitToProject, isSafeFontUrl } from "../src/utils/brandKit";
import { parseMarkdownToProject } from "../src/utils/markdownSlideParser";

describe("AI Deck Generator", () => {
  it("generates structured Markdown with requested slide count", () => {
    const md = generateDeckMarkdownLocal("Strategi Produk Q4", {
      slideCount: 5,
      language: "id",
    });
    const project = parseMarkdownToProject(md);
    expect(project.title).toBe("Strategi Produk Q4");
    expect(project.slides.length).toBe(5);
  });

  it("supports English and Japanese outline generation", () => {
    const enMd = generateDeckMarkdownLocal("AI Platform", { slideCount: 4, language: "en" });
    expect(enMd).toContain("Agenda & Key Focus");

    const jaMd = generateDeckMarkdownLocal("AIプラットフォーム", { slideCount: 3, language: "ja" });
    expect(jaMd).toContain("アジェンダと重点項目");
  });

  it("uses tone-aware framing and sequential section numbers for larger decks", () => {
    const md = generateDeckMarkdownLocal("SaaS Logistik", {
      slideCount: 8,
      language: "id",
      tone: "pitch",
    });
    expect(md).toContain("Pitch Deck, Nilai Jual & Proyeksi Pertumbuhan");
    expect(md).toContain("# Bagian 1: SaaS Logistik");
    expect(md).toContain("# Bagian 2: SaaS Logistik");
    const project = parseMarkdownToProject(md);
    expect(project.slides.length).toBe(8);
    expect(Boolean(project.slides[0].notes?.trim())).toBe(true);
  });

  it("falls back cleanly to local smart outline when AI Hub is unreachable", async () => {
    const originalFetch = globalThis.fetch;
    globalThis.fetch = (async () => {
      throw new Error("Network offline");
    }) as any;

    try {
      const result = await generateDeckWithAI("Launch Plan", { slideCount: 4, language: "en" });
      expect(result.source).toBe("local-smart");
      expect(result.project.slides.length).toBe(4);
      expect(result.notice).toBeDefined();
    } finally {
      globalThis.fetch = originalFetch;
    }
  });
});

describe("Brand Kit Engine", () => {
  it("applies background, typography, colors, and logo across all slides", () => {
    const md = generateDeckMarkdownLocal("Brand Demo", { slideCount: 3 });
    const project = parseMarkdownToProject(md);
    const kit = {
      ...DEFAULT_BRAND_KITS[1],
      logoUrl: "https://example.com/logo.png",
    };

    const updated = applyBrandKitToProject(project, kit, {
      applyBackground: true,
      applyColors: true,
      applyTypography: true,
      stampLogo: true,
    });

    expect(updated.slides.length).toBe(3);
    for (const slide of updated.slides) {
      expect(slide.background).toBe(kit.backgroundColor);
      const logo = slide.elements.find((e) => e.name === "__brand_logo__");
      expect(logo).toBeDefined();
      expect(logo?.imageUrl).toBe("https://example.com/logo.png");
      const textEls = slide.elements.filter((e) => e.type === "heading" || e.type === "text");
      for (const t of textEls) {
        expect(t.color).toBe(kit.textColor);
      }
    }
  });

  it("validates safe custom brand font URLs", () => {
    expect(isSafeFontUrl("https://cdn.example.com/font.woff2")).toBe(true);
    expect(isSafeFontUrl("/uploads/font_abc123.woff2")).toBe(true);
    expect(isSafeFontUrl("data:font/woff2;base64,AAAA")).toBe(true);
    expect(isSafeFontUrl("data:application/octet-stream;base64,AAAA")).toBe(true);
    expect(isSafeFontUrl("javascript:alert(1)")).toBe(false);
    expect(isSafeFontUrl("data:text/html,<script>")).toBe(false);
  });
});
