import { describe, it, expect } from "bun:test";
import {
  lintSlide,
  lintProject,
  autoFixSlide,
  autoFixAllSlides,
  estimateTextRequiredHeight,
} from "../src/utils/layoutLinter";
import { createCoverSlide, createClosingSlide, PALETTES } from "../src/templates/templateBuilder";
import {
  CURATED_GLOBAL_FONTS,
  CURATED_FONT_PAIRINGS,
} from "../src/components/inspector/canvas/SlideGlobalFontSection";
import { Slide, DesignElement } from "../src/types";

describe("Layout Linter & Auto-Fix Engine", () => {
  it("estimateTextRequiredHeight accurately estimates height for multiline text", () => {
    // 56px font in 400px width with 100 characters should span ~5 lines
    const h = estimateTextRequiredHeight("Ini adalah kalimat panjang untuk menguji kalkulasi baris tinggi teks.", 400, 56, 1.2);
    expect(h).toBeGreaterThan(150);
  });

  it("detects OUT_OF_BOUNDS element and autoFix clamps it into canvas bounds", () => {
    const testSlide: Slide = {
      id: "slide_test_oob",
      title: "Test OOB",
      background: "#0f172a",
      width: 1920,
      height: 1080,
      elements: [
        {
          id: "el_oob",
          type: "card",
          name: "Kartu Terlempar",
          x: 2000, // outside slide width
          y: -50,  // outside slide top
          width: 300,
          height: 200,
          zIndex: 1,
        },
      ],
    };

    const issues = lintSlide(testSlide);
    expect(issues.some((i) => i.type === "OUT_OF_BOUNDS")).toBe(true);

    const { fixedSlide, fixCount } = autoFixSlide(testSlide);
    expect(fixCount).toBeGreaterThan(0);
    const fixedEl = fixedSlide.elements.find((e) => e.id === "el_oob");
    expect(fixedEl?.x).toBeLessThanOrEqual(1920 - 300);
    expect(fixedEl?.y).toBeGreaterThanOrEqual(10);
  });

  it("detects TEXT_OVERFLOW in a cramped text element and auto-expands height", () => {
    const testSlide: Slide = {
      id: "slide_test_overflow",
      title: "Test Overflow",
      background: "#0f172a",
      width: 1920,
      height: 1080,
      elements: [
        {
          id: "el_text_cramped",
          type: "heading",
          name: "Judul Panjang",
          content: "Model Optimasi Pembelajaran Mesin Terdistribusi pada Dataset Medis Multimodal Skala Besar",
          fontSize: 56,
          x: 160,
          y: 200,
          width: 400, // Very narrow width for 88 chars of 56px text
          height: 50,  // Only 50px tall (only 1 line fits, but text needs ~5 lines)
          zIndex: 1,
        },
      ],
    };

    const issues = lintSlide(testSlide);
    expect(issues.some((i) => i.type === "TEXT_OVERFLOW")).toBe(true);

    const { fixedSlide } = autoFixSlide(testSlide);
    const fixedEl = fixedSlide.elements.find((e) => e.id === "el_text_cramped");
    expect(fixedEl?.height).toBeGreaterThan(150);
  });

  it("detects NARROW_BADGE and auto-expands width of text and companion background rect", () => {
    const testSlide: Slide = {
      id: "slide_test_badge",
      title: "Test Badge",
      background: "#0f172a",
      width: 1920,
      height: 1080,
      elements: [
        {
          id: "badge_bg",
          type: "rect",
          name: "Badge BG",
          x: 160,
          y: 150,
          width: 160, // Too narrow
          height: 42,
          zIndex: 1,
        },
        {
          id: "badge_txt",
          type: "text",
          name: "Badge Text",
          content: "✦ 18 Slide • Sales Kickoff Annual Conference",
          fontSize: 14,
          x: 178,
          y: 156,
          width: 140, // Too narrow
          height: 26,
          zIndex: 2,
        },
      ],
    };

    const issues = lintSlide(testSlide);
    expect(issues.some((i) => i.type === "NARROW_BADGE")).toBe(true);

    const { fixedSlide } = autoFixSlide(testSlide);
    const fixedTxt = fixedSlide.elements.find((e) => e.id === "badge_txt");
    const fixedBg = fixedSlide.elements.find((e) => e.id === "badge_bg");
    expect(fixedTxt?.width).toBeGreaterThanOrEqual(300);
    expect(fixedBg?.width).toBeGreaterThanOrEqual(336);
  });

  it("detects COLLISION between upper title and lower subtitle and cascades lower element down", () => {
    const testSlide: Slide = {
      id: "slide_test_collision",
      title: "Test Collision",
      background: "#0f172a",
      width: 1920,
      height: 1080,
      elements: [
        {
          id: "title_el",
          type: "heading",
          name: "Judul",
          x: 160,
          y: 200,
          width: 1000,
          height: 200,
          zIndex: 1,
        },
        {
          id: "sub_el",
          type: "text",
          name: "Subjudul",
          x: 160,
          y: 300, // Colliding inside title_el (200 to 400)
          width: 1000,
          height: 60,
          zIndex: 1,
        },
      ],
    };

    const issues = lintSlide(testSlide);
    expect(issues.some((i) => i.type === "COLLISION")).toBe(true);

    const { fixedSlide } = autoFixSlide(testSlide);
    const fixedSub = fixedSlide.elements.find((e) => e.id === "sub_el");
    expect(fixedSub?.y).toBeGreaterThanOrEqual(400);
  });

  it("lintProject aggregates issues across multi-slide decks", () => {
    const slides: Slide[] = [
      {
        id: "s1",
        title: "Slide 1",
        background: "#0f172a",
        elements: [
          { id: "e1", type: "heading", content: "Short", x: 100, y: 100, width: 600, height: 100, zIndex: 1 },
        ],
      },
      {
        id: "s2",
        title: "Slide 2",
        background: "#0f172a",
        elements: [
          { id: "e2", type: "card", x: 2200, y: 100, width: 200, height: 100, zIndex: 1 }, // OOB
        ],
      },
    ];

    const result = lintProject(slides);
    expect(result.totalIssues).toBeGreaterThan(0);
    expect(result.issuesBySlide["s2"]).toBeDefined();
    expect(result.issuesBySlide["s1"]).toBeUndefined();
  });

  it("autoFixAllSlides fixes issues across all slides in deck", () => {
    const slides: Slide[] = [
      {
        id: "s1",
        title: "Slide 1",
        background: "#0f172a",
        elements: [
          { id: "e1", type: "card", x: 2500, y: 100, width: 200, height: 100, zIndex: 1 },
        ],
      },
      {
        id: "s2",
        title: "Slide 2",
        background: "#0f172a",
        elements: [
          { id: "e2", type: "card", x: 100, y: -80, width: 200, height: 100, zIndex: 1 },
        ],
      },
    ];

    const { fixedSlides, totalFixed } = autoFixAllSlides(slides);
    expect(totalFixed).toBe(2);
    expect(fixedSlides[0].elements[0].x).toBeLessThan(1920);
    expect(fixedSlides[1].elements[0].y).toBeGreaterThanOrEqual(10);
  });
});

describe("Template Dynamic Sizing & Collision Prevention", () => {
  it("createCoverSlide dynamically scales badge width and pushes elements for long titles", () => {
    const slide = createCoverSlide("cover_test", PALETTES.cyberDark, {
      kicker: "Konferensi Tahunan B2B",
      title: "Menembus Batas Kuota Penjualan & Memimpin Pasar Perusahaan Skala Global Terdepan di Indonesia",
      subtitle: "Strategi penjualan inovatif dengan insentif akselerator performa tim lapangan",
      author: "Fajar Pratama, S.Kom.",
      institutionOrRole: "Direktur Penjualan Enterprise",
      badgeText: "18 Slide • Sales Kickoff Enterprise Special Edition",
    });

    const badgeBg = slide.elements.find((e) => e.id === "cover_test_badge_bg");
    const badgeTxt = slide.elements.find((e) => e.id === "cover_test_badge_txt");
    const titleEl = slide.elements.find((e) => e.id === "cover_test_title");
    const subEl = slide.elements.find((e) => e.id === "cover_test_sub");
    const authorCard = slide.elements.find((e) => e.id === "cover_test_author_card");

    // Badge width must be wide enough for long text
    expect(badgeTxt?.width).toBeGreaterThanOrEqual(350);
    expect(badgeBg?.width).toBeGreaterThanOrEqual(380);

    // Subtitle must be placed below title without vertical collision
    expect(subEl!.y).toBeGreaterThanOrEqual(titleEl!.y + titleEl!.height);

    // Author card must be placed below subtitle without vertical collision
    expect(authorCard!.y).toBeGreaterThanOrEqual(subEl!.y + subEl!.height);
  });

  it("createClosingSlide dynamically cascades message and contact box for long closing titles", () => {
    const slide = createClosingSlide("closing_test", PALETTES.corporateNavy, {
      title: "Terima Kasih Atas Kesempatan Berharga dan Perhatian Dewan Direksi serta Seluruh Peserta",
      message: "Kode sumber, dataset sintetis, dan panduan reproduksi eksperimen tersedia secara bebas untuk komunitas.",
      contact: {
        email: "kontak@designflow.id",
        website: "https://designflow.id",
        phone: "+62 812-3456-7890",
      },
    });

    const titleEl = slide.elements.find((e) => e.id === "closing_test_title");
    const msgEl = slide.elements.find((e) => e.id === "closing_test_msg");
    const contactCard = slide.elements.find((e) => e.id === "closing_test_contact_card");

    // Title should be allocated sufficient height for 2+ lines
    expect(titleEl!.height).toBeGreaterThanOrEqual(130);

    // Message must be placed below title
    expect(msgEl!.y).toBeGreaterThanOrEqual(titleEl!.y + titleEl!.height);

    // Contact card must be placed below message without collision
    expect(contactCard!.y).toBeGreaterThanOrEqual(msgEl!.y + msgEl!.height);
  });

  it("detects BROKEN_LINK and auto-fix clears the invalid slide link", () => {
    const slide1: Slide = {
      id: "slide_active_1",
      title: "Slide 1",
      width: 1920,
      height: 1080,
      elements: [
        {
          id: "btn_action",
          type: "button",
          name: "Tombol Menuju Slide Dihapus",
          x: 100,
          y: 100,
          width: 200,
          height: 60,
          zIndex: 1,
          linkToSlideId: "slide_deleted_999", // Invalid link!
        },
      ],
    };

    const validSlides: Slide[] = [
      slide1,
      {
        id: "slide_active_2",
        title: "Slide 2",
        width: 1920,
        height: 1080,
        elements: [],
      },
    ];

    const issues = lintSlide(slide1, validSlides);
    expect(issues.some((i) => i.type === "BROKEN_LINK")).toBe(true);

    const { fixedSlide, fixCount } = autoFixSlide(
      slide1,
      new Set(validSlides.map((s) => s.id)),
    );
    expect(fixCount).toBeGreaterThan(0);
    const fixedBtn = fixedSlide.elements.find((e) => e.id === "btn_action");
    expect(fixedBtn?.linkToSlideId).toBeUndefined();
  });

  it("detects DUPLICATE_STACK and auto-fix purges identical overlapping elements", () => {
    const testSlide: Slide = {
      id: "slide_dup_test",
      title: "Test Duplicate",
      width: 1920,
      height: 1080,
      elements: [
        {
          id: "card_original",
          type: "card",
          x: 200,
          y: 300,
          width: 400,
          height: 250,
          zIndex: 1,
          content: "Konten Kartu Asli",
        },
        {
          id: "card_ghost_copy",
          type: "card",
          x: 200, // Identical position & size & content!
          y: 300,
          width: 400,
          height: 250,
          zIndex: 2,
          content: "Konten Kartu Asli",
        },
      ],
    };

    const issues = lintSlide(testSlide);
    expect(issues.some((i) => i.type === "DUPLICATE_STACK")).toBe(true);

    const { fixedSlide, fixCount } = autoFixSlide(testSlide);
    expect(fixCount).toBeGreaterThan(0);
    // Only 1 element should remain after deduplication
    expect(fixedSlide.elements.length).toBe(1);
    expect(fixedSlide.elements[0].id).toBe("card_original");
  });
});

describe("Global Font Switcher Presets", () => {
  it("CURATED_GLOBAL_FONTS has all required typography families", () => {
    expect(CURATED_GLOBAL_FONTS.length).toBeGreaterThanOrEqual(6);
    const ids = CURATED_GLOBAL_FONTS.map((f) => f.family);
    expect(ids).toContain("sans");
    expect(ids).toContain("serif");
    expect(ids).toContain("mono");
    expect(ids).toContain("poppins");
  });

  it("CURATED_FONT_PAIRINGS has balanced heading and body typography presets", () => {
    expect(CURATED_FONT_PAIRINGS.length).toBeGreaterThanOrEqual(5);
    CURATED_FONT_PAIRINGS.forEach((p) => {
      expect(p.headingFont).toBeDefined();
      expect(p.bodyFont).toBeDefined();
      expect(p.name).toBeDefined();
    });
  });
});
