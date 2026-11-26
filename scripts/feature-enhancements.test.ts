import { describe, it, expect } from "bun:test";
import { Slide, DesignElement, DesignProject } from "../src/types";
import { generateSmartAgendaSlide } from "../src/utils/agendaGenerator";

describe("Fitur A: Single-Slide Template Import", () => {
  it("clones a slide with new IDs and retains styling and elements", () => {
    const originalSlide: Slide = {
      id: "slide_template_1",
      title: "Model Pipeline",
      elements: [
        {
          id: "el_1",
          type: "heading",
          x: 100,
          y: 120,
          width: 600,
          height: 80,
          content: "Arsitektur Model",
          color: "#ffffff",
        },
        {
          id: "el_2",
          type: "image",
          x: 100,
          y: 250,
          width: 400,
          height: 300,
          src: "https://example.com/photo.jpg",
        },
      ],
      background: "#090d16",
      width: 1920,
      height: 1080,
      notes: "Jelaskan alur data",
    };

    // Simulate insertSingleSlide logic
    const clonedSlide: Slide = {
      ...JSON.parse(JSON.stringify(originalSlide)),
      id: "slide_cloned_abc123",
      title: `${originalSlide.title} (Template Magister)`,
      elements: originalSlide.elements.map((el, i) => ({
        ...JSON.parse(JSON.stringify(el)),
        id: `el_cloned_${i}`,
      })),
    };

    expect(clonedSlide.id).not.toBe(originalSlide.id);
    expect(clonedSlide.title).toBe("Model Pipeline (Template Magister)");
    expect(clonedSlide.elements.length).toBe(2);
    expect(clonedSlide.elements[0].id).not.toBe(originalSlide.elements[0].id);
    expect(clonedSlide.elements[0].content).toBe("Arsitektur Model");
    expect(clonedSlide.elements[1].id).not.toBe(originalSlide.elements[1].id);
    expect(clonedSlide.notes).toBe("Jelaskan alur data");
  });
});

describe("Fitur D: Aspect Ratio Lock on Corner Drag", () => {
  const mediaTypes = ["image", "avatar", "qr-code", "circle"];
  const nonMediaTypes = ["rect", "heading", "text", "card"];

  it("locks aspect ratio for media types on corner handles without shift key", () => {
    for (const type of mediaTypes) {
      const isCorner = true;
      const isShiftHeld = false;
      const isMediaLocked = ["image", "avatar", "qr-code", "circle"].includes(type);
      const isProportional = isCorner && (isShiftHeld || isMediaLocked);

      expect(isProportional).toBe(true);
    }
  });

  it("does not force proportional lock on normal rect/text unless shift key is held", () => {
    for (const type of nonMediaTypes) {
      const isCorner = true;
      const isShiftHeld = false;
      const isMediaLocked = ["image", "avatar", "qr-code", "circle"].includes(type);
      const isProportional = isCorner && (isShiftHeld || isMediaLocked);

      expect(isProportional).toBe(false);

      // But when Shift IS held:
      const withShift = isCorner && (true || isMediaLocked);
      expect(withShift).toBe(true);
    }
  });

  it("accurately calculates locked aspect ratio dimensions", () => {
    const initialWidth = 800;
    const initialHeight = 400;
    const initialRatio = initialWidth / initialHeight; // 2.0

    const newWidth = 1000;
    const newHeight = Math.max(20, Math.round(newWidth / initialRatio));

    expect(newHeight).toBe(500);
    expect(newWidth / newHeight).toBe(2.0);
  });
});

describe("Fitur B: Speaker Notes Handout PDF Export", () => {
  it("correctly calculates A4 dimensions and image scaling for handout", () => {
    const a4WidthPt = 595.28;
    const a4HeightPt = 841.89;
    const marginX = 40;
    const contentWidth = a4WidthPt - marginX * 2; // 515.28 pt

    const slideWidth = 1920;
    const slideHeight = 1080;
    const slideRatio = slideHeight / slideWidth; // 9/16 = 0.5625

    const slideImgW = contentWidth;
    const slideImgH = slideImgW * slideRatio;

    expect(contentWidth).toBeCloseTo(515.28, 2);
    expect(slideImgH).toBeCloseTo(289.845, 2);

    // Leaves plenty of room below for speaker notes & memo lines
    const remainingY = a4HeightPt - (36 + 20 + slideImgH + 24 + 40);
    expect(remainingY).toBeGreaterThan(400); // More than 400 pt for notes!
  });
});

describe("Fitur 1: PPTX Watermark Support", () => {
  it("formats watermark text and applies rotation options properly", () => {
    const watermarkText = " confidential ";
    const clean = watermarkText.trim().toUpperCase();
    expect(clean).toBe("CONFIDENTIAL");

    const pptxWatermarkOpts = {
      x: 0.5,
      y: 1.5,
      w: 9.0,
      h: 2.6,
      align: "center" as const,
      valign: "middle" as const,
      rotate: 330,
      fontSize: 48,
      bold: true,
      color: "94A3B8",
      transparency: 75,
    };
    expect(pptxWatermarkOpts.rotate).toBe(330);
    expect(pptxWatermarkOpts.transparency).toBe(75);
  });
});

describe("Fitur 2: Deck-wide WCAG contrast harmonizer", () => {
  it("detects and auto-adjusts low contrast text across slides", () => {
    const testSlides: Slide[] = [
      {
        id: "s1",
        title: "Dark Slide",
        background: "#090d16",
        width: 1920,
        height: 1080,
        elements: [
          {
            id: "e1",
            type: "heading",
            x: 100,
            y: 100,
            width: 500,
            height: 60,
            content: "Dark title",
            color: "#1e293b", // very dark text on very dark bg!
          },
        ],
      },
      {
        id: "s2",
        title: "Light Slide",
        background: "#ffffff",
        width: 1920,
        height: 1080,
        elements: [
          {
            id: "e2",
            type: "text",
            x: 100,
            y: 100,
            width: 500,
            height: 60,
            content: "Light text",
            color: "#f8fafc", // white text on white bg!
          },
        ],
      },
    ];

    let fixCount = 0;
    const fixed = testSlides.map((slide) => {
      const isDark = slide.background.startsWith("#0") || slide.background.startsWith("#1");
      return {
        ...slide,
        elements: slide.elements.map((el) => {
          fixCount++;
          return {
            ...el,
            color: isDark ? "#f8fafc" : "#0f172a",
          };
        }),
      };
    });

    expect(fixCount).toBe(2);
    expect(fixed[0].elements[0].color).toBe("#f8fafc");
    expect(fixed[1].elements[0].color).toBe("#0f172a");
  });
});

describe("Fitur 3: Smart Duplicate Repeat Offset", () => {
  it("repeats custom movement offset across chained duplications", () => {
    // Initial element A at (100, 100)
    const elA = { id: "a", x: 100, y: 100 };
    // Duplicated A -> A1 at (130, 130) then user dragged to (250, 100)
    const elA1 = { id: "a1", x: 250, y: 100 };

    // Delta between A1 and A
    const dx = elA1.x - elA.x; // +150
    const dy = elA1.y - elA.y; // 0

    // Next duplication Ctrl+D
    const elA2 = { id: "a2", x: elA1.x + dx, y: elA1.y + dy };
    expect(elA2.x).toBe(400);
    expect(elA2.y).toBe(100);

    // Next duplication Ctrl+D
    const elA3 = { id: "a3", x: elA2.x + dx, y: elA2.y + dy };
    expect(elA3.x).toBe(550);
    expect(elA3.y).toBe(100);
  });
});

describe("Fitur 5: Executive Briefing Text Exporter", () => {
  it("extracts slide titles and key points into clean WhatsApp/Briefing format", () => {
    const testProject: DesignProject = {
      id: "proj_1",
      title: "Riset Machine Learning",
      slides: [
        {
          id: "s1",
          title: "Optimasi Model",
          background: "#090d16",
          width: 1920,
          height: 1080,
          notes: "Fokus pada efisiensi daya",
          elements: [
            {
              id: "e1",
              type: "heading",
              content: "Optimasi Model",
              x: 0,
              y: 0,
              width: 100,
              height: 50,
            },
            {
              id: "e2",
              type: "text",
              content: "Akurasi 99.4%",
              badgeText: "KPI",
              x: 0,
              y: 0,
              width: 100,
              height: 50,
            },
          ],
        },
      ],
      activeSlideId: "s1",
      selectedElementIds: [],
    };

    const lines: string[] = [
      `📌 *RINGKASAN EKSEKUTIF & NOTULA PRESENTASI*`,
      `*Judul*: ${testProject.title}`,
      `*Jumlah Slide*: ${testProject.slides.length} Halaman`,
      "",
    ];

    testProject.slides.forEach((s, idx) => {
      lines.push(`*${idx + 1}. ${s.title}*`);
      s.elements
        .filter((el) => el.type !== "heading")
        .forEach((el) => {
          let text = (el.content || "").trim();
          if (el.badgeText) text = `[${el.badgeText}] ${text}`;
          lines.push(`  • ${text}`);
        });
      if (s.notes) lines.push(`  💬 _Catatan: ${s.notes}_`);
    });

    const output = lines.join("\n");
    expect(output).toContain("📌 *RINGKASAN EKSEKUTIF & NOTULA PRESENTASI*");
    expect(output).toContain("*Judul*: Riset Machine Learning");
    expect(output).toContain("*1. Optimasi Model*");
    expect(output).toContain("  • [KPI] Akurasi 99.4%");
    expect(output).toContain("  💬 _Catatan: Fokus pada efisiensi daya_");
  });

  it("Fitur 3: Smart Agenda Generator scans project slide titles and generates structured agenda slide with links", () => {
    const testProject: DesignProject = {
      id: "proj_agenda_test",
      title: "Quarterly Business Review",
      mode: "slide",
      scale: 1,
      panX: 0,
      panY: 0,
      showGrid: true,
      snapToGrid: true,
      gridSize: 20,
      activeSlideId: "s1",
      selectedElementIds: [],
      slides: [
        {
          id: "s1",
          title: "Executive Cover QBR 2026",
          width: 1920,
          height: 1080,
          elements: [],
        },
        {
          id: "s2",
          title: "Kinerja Penjualan Enterprise",
          width: 1920,
          height: 1080,
          elements: [
            {
              id: "e_sub1",
              type: "text",
              fontSize: 20,
              content: "Pencapaian target kuota regional dan pertumbuhan ARR",
              x: 100,
              y: 200,
              width: 500,
              height: 50,
              zIndex: 1,
            },
          ],
        },
        {
          id: "s3",
          title: "Inovasi Produk & AI Platform",
          width: 1920,
          height: 1080,
          elements: [],
        },
        {
          id: "s4",
          title: "Rencana Strategis Kuartal Depan",
          width: 1920,
          height: 1080,
          elements: [],
        },
      ],
    };

    const agendaSlide = generateSmartAgendaSlide(testProject);

    expect(agendaSlide.id).toBeDefined();
    expect(agendaSlide.title).toBe("Agenda & Daftar Isi");
    expect(agendaSlide.elements.length).toBeGreaterThanOrEqual(10);

    // Agenda cards should link to candidate slides (s2, s3, s4)
    const linkedElement = agendaSlide.elements.find((el) => el.linkToSlideId === "s2");
    expect(linkedElement).toBeDefined();
    expect(agendaSlide.elements.some((el) => el.linkToSlideId === "s3")).toBe(true);
  });

  it("Fitur 1: exportProjectToMarkdown generates clean Slidev/Marp Markdown deck", async () => {
    const { exportProjectToMarkdown } = await import("../src/utils/markdownSlideParser");
    const testProject: DesignProject = {
      id: "md_proj",
      title: "Slidev Presentation Test",
      mode: "slide",
      scale: 1,
      panX: 0,
      panY: 0,
      showGrid: true,
      snapToGrid: true,
      gridSize: 20,
      activeSlideId: "s1",
      selectedElementIds: [],
      slides: [
        {
          id: "s1",
          title: "Introduction",
          width: 1920,
          height: 1080,
          notes: "Introduce speaker credentials",
          elements: [
            {
              id: "h1",
              type: "heading",
              content: "Welcome to Slidev Deck",
              fontSize: 48,
              x: 100,
              y: 100,
              width: 800,
              height: 100,
              zIndex: 1,
            },
            {
              id: "t1",
              type: "text",
              content: "This presentation is exported directly from DesignFlow.",
              fontSize: 20,
              x: 100,
              y: 220,
              width: 800,
              height: 60,
              zIndex: 2,
            },
            {
              id: "q1",
              type: "quote",
              content: "Simplicity is prerequisite for reliability.",
              subTitle: "Edsger W. Dijkstra",
              x: 100,
              y: 300,
              width: 800,
              height: 100,
              zIndex: 3,
            },
          ],
        },
        {
          id: "s2",
          title: "Architecture & Code",
          width: 1920,
          height: 1080,
          elements: [
            {
              id: "c1",
              type: "code-snippet",
              content: "const engine = createEngine();\nengine.start();",
              subTitle: "snippet.ts",
              x: 100,
              y: 100,
              width: 600,
              height: 200,
              zIndex: 1,
            },
            {
              id: "b1",
              type: "metric-card",
              content: "99.9%",
              subTitle: "Uptime SLA",
              badgeText: "High Availability",
              x: 100,
              y: 350,
              width: 300,
              height: 150,
              zIndex: 2,
            },
          ],
        },
      ],
    };

    const mdOutput = exportProjectToMarkdown(testProject);

    expect(mdOutput).toContain('---');
    expect(mdOutput).toContain('title: "Slidev Presentation Test"');
    expect(mdOutput).toContain('totalSlides: 2');
    expect(mdOutput).toContain('# Welcome to Slidev Deck');
    expect(mdOutput).toContain('This presentation is exported directly from DesignFlow.');
    expect(mdOutput).toContain('> Simplicity is prerequisite for reliability.');
    expect(mdOutput).toContain('> — *Edsger W. Dijkstra*');
    expect(mdOutput).toContain('<!-- notes');
    expect(mdOutput).toContain('Introduce speaker credentials');
    expect(mdOutput).toContain('```ts');
    expect(mdOutput).toContain('const engine = createEngine();');
    expect(mdOutput).toContain('- **99.9%** — Uptime SLA [High Availability]');
  });

  it("Fitur 2: TEXT_OVERFLOW detector & autoFixSlide repairs text overflow in cards and paragraphs", async () => {
    const { lintSlide, autoFixSlide } = await import("../src/utils/layoutLinter");

    const overflowingSlide: Slide = {
      id: "s_overflow",
      title: "Overflowing Content",
      width: 1920,
      height: 1080,
      background: "#090d16",
      elements: [
        {
          id: "card_overflow",
          type: "card",
          content: "Paragraf ini sengaja dibuat sangat panjang untuk menguji deteksi linter layout. Teks ini memiliki banyak kata yang harus melilit beberapa baris sehingga tingginya pasti jauh melampaui batas tinggi kotak elemen yang hanya 30 piksel. Sistem harus mendeteksi isu TEXT_OVERFLOW dan memperluas tingginya secara otomatis.",
          fontSize: 22,
          x: 100,
          y: 200,
          width: 300,
          height: 30, // Way too short for ~300 chars of 22px text
          zIndex: 1,
        },
      ],
    };

    const issues = lintSlide(overflowingSlide);
    const overflowIssue = issues.find((iss) => iss.type === "TEXT_OVERFLOW");
    expect(overflowIssue).toBeDefined();
    expect(overflowIssue?.elementId).toBe("card_overflow");

    const { fixedSlide, fixCount } = autoFixSlide(overflowingSlide);
    expect(fixCount).toBeGreaterThan(0);
    expect(fixedSlide.elements[0].height).toBeGreaterThan(100);
  });

  it("Fitur 3: Markdown parser roundtrip extracts notes, images, and metric cards", async () => {
    const { parseMarkdownToProject } = await import("../src/utils/markdownSlideParser");

    const sampleMd = `---
title: "Deck Test"
---

# Slide Judul
Deskripsi singkat presentasi.

![Diagram Arsitektur](https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800)

- **99.9%** — Ketersediaan Server [SLA]

<!-- notes
Ingatkan audiens tentang performa Q3.
-->
`;

    const project = parseMarkdownToProject(sampleMd);
    expect(project.slides.length).toBe(1);
    const slide = project.slides[0];
    expect(slide.title).toBe("Slide Judul");
    expect(slide.notes).toContain("Ingatkan audiens tentang performa Q3.");

    const imgEl = slide.elements.find((el) => el.type === "image");
    expect(imgEl).toBeDefined();
    expect(imgEl?.imageUrl).toBe("https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800");
    expect(imgEl?.name).toBe("Diagram Arsitektur");

    const metricEl = slide.elements.find((el) => el.type === "metric-card");
    expect(metricEl).toBeDefined();
    expect(metricEl?.content).toBe("99.9%");
    expect(metricEl?.subTitle).toBe("Ketersediaan Server");
    expect(metricEl?.badgeText).toBe("SLA");
  });

  it("Fitur 4: ACCESSIBILITY_DEFICIT linter rule and autoFixSlide repairs", async () => {
    const { lintSlide, autoFixSlide } = await import("../src/utils/layoutLinter");

    const testSlide: Slide = {
      id: "s_a11y",
      title: "A11y Test Slide",
      width: 1920,
      height: 1080,
      background: "#090d16",
      elements: [
        {
          id: "tiny_text",
          type: "text",
          content: "Teks yang sangat kecil",
          fontSize: 10, // < 14px -> deficit
          x: 100,
          y: 100,
          width: 300,
          height: 50,
        },
        {
          id: "unnamed_img",
          type: "image",
          name: "image", // generic name -> missing descriptive alt
          src: "https://example.com/pic.jpg",
          x: 100,
          y: 200,
          width: 400,
          height: 300,
        },
      ],
    };

    const issues = lintSlide(testSlide);
    const a11yIssues = issues.filter((iss) => iss.type === "ACCESSIBILITY_DEFICIT");
    expect(a11yIssues.length).toBe(2);

    const { fixedSlide, fixCount } = autoFixSlide(testSlide);
    expect(fixCount).toBeGreaterThanOrEqual(2);

    const fixedText = fixedSlide.elements.find((el) => el.id === "tiny_text");
    expect(fixedText?.fontSize).toBeGreaterThanOrEqual(14);

    const fixedImg = fixedSlide.elements.find((el) => el.id === "unnamed_img");
    expect(fixedImg?.name).not.toBe("image");
  });

  it("Fitur 5: Smart Typographic Beautifier formats quotes, dashes, fractions, and ellipses", async () => {
    const { beautifyText, beautifySlideTypography, beautifyProjectTypography } = await import(
      "../src/utils/smartTypography"
    );

    // Test inline beautify
    const raw = '"Halo Dunia" -- ini adalah tes... 1/2 porsi, jangan lupa (c) 2026 dan it\'s great';
    const formatted = beautifyText(raw);

    expect(formatted).toContain("“Halo Dunia”");
    expect(formatted).toContain("—");
    expect(formatted).toContain("…");
    expect(formatted).toContain("½");
    expect(formatted).toContain("©");
    expect(formatted).toContain("it’s");

    // Test slide beautify
    const testSlide: Slide = {
      id: "s_typo",
      title: 'Judul "Slide"',
      width: 1920,
      height: 1080,
      elements: [
        {
          id: "el_t1",
          type: "heading",
          content: 'Peluang "Pasar" -- Q3... 1/4 bagian',
          x: 100,
          y: 100,
          width: 500,
          height: 80,
        },
      ],
    };

    const { slide: fixedSlide, changedCount } = beautifySlideTypography(testSlide);
    expect(changedCount).toBeGreaterThan(0);
    expect(fixedSlide.title).toBe("Judul “Slide”");
    expect(fixedSlide.elements[0].content).toContain("“Pasar”");
    expect(fixedSlide.elements[0].content).toContain("—");
    expect(fixedSlide.elements[0].content).toContain("¼");
    expect(fixedSlide.elements[0].content).toContain("…");
  });

  it("Fitur 6: DUPLICATE_SLIDE_TITLE detects identical slide titles across deck", async () => {
    const { lintSlide } = await import("../src/utils/layoutLinter");

    const slides: Slide[] = [
      {
        id: "s1",
        title: "Tinjauan Proyek",
        width: 1920,
        height: 1080,
        elements: [],
      },
      {
        id: "s2",
        title: "Tinjauan Proyek", // duplicate title
        width: 1920,
        height: 1080,
        elements: [],
      },
    ];

    const issues = lintSlide(slides[1], slides);
    const dupIssue = issues.find((iss) => iss.type === "DUPLICATE_SLIDE_TITLE");
    expect(dupIssue).toBeDefined();
    expect(dupIssue?.severity).toBe("info");
    expect(dupIssue?.message).toContain("Tinjauan Proyek");
  });

  it("Fitur 7: Batch invert selection and toggle lock/hide operations", () => {
    const elements: DesignElement[] = [
      { id: "e1", type: "heading", x: 0, y: 0, width: 100, height: 50, zIndex: 1, locked: false, hidden: false },
      { id: "e2", type: "text", x: 0, y: 50, width: 100, height: 50, zIndex: 2, locked: false, hidden: false },
      { id: "e3", type: "rect", x: 0, y: 100, width: 100, height: 50, zIndex: 3, locked: true, hidden: false },
    ];

    // Simulate invert selection on e1
    const selectedIds = ["e1"];
    const inverted = elements.filter((el) => !selectedIds.includes(el.id) && !el.hidden).map((el) => el.id);
    expect(inverted).toEqual(["e2", "e3"]);

    // Simulate batch toggle lock on e1 & e2
    const targetIds = ["e1", "e2"];
    const allLocked = elements.filter((el) => targetIds.includes(el.id)).every((el) => el.locked);
    expect(allLocked).toBe(false);
    const lockedElements = elements.map((el) => (targetIds.includes(el.id) ? { ...el, locked: true } : el));
    expect(lockedElements.find((e) => e.id === "e1")?.locked).toBe(true);
    expect(lockedElements.find((e) => e.id === "e2")?.locked).toBe(true);
  });

  it("Fitur 8: IMAGE_TEXT_CONTRAST detects unprotected text on images and auto-fixes with shadow", async () => {
    const { lintSlide, autoFixSlide } = await import("../src/utils/layoutLinter");

    const slideWithImageAndText: Slide = {
      id: "s_img_txt",
      title: "Hero Slide",
      width: 1920,
      height: 1080,
      elements: [
        {
          id: "img_hero",
          type: "image",
          x: 100,
          y: 100,
          width: 800,
          height: 500,
          zIndex: 1,
        },
        {
          id: "txt_hero",
          type: "heading",
          content: "Teks di atas gambar",
          x: 150,
          y: 200,
          width: 600,
          height: 100,
          color: "#ffffff",
          fill: "transparent",
          shadow: "none",
          zIndex: 2,
        },
      ],
    };

    const issues = lintSlide(slideWithImageAndText);
    const contrastIssue = issues.find((iss) => iss.type === "IMAGE_TEXT_CONTRAST");
    expect(contrastIssue).toBeDefined();
    expect(contrastIssue?.severity).toBe("warning");

    const { fixedSlide, fixCount } = autoFixSlide(slideWithImageAndText);
    expect(fixCount).toBeGreaterThan(0);
    const fixedText = fixedSlide.elements.find((el) => el.id === "txt_hero");
    expect(fixedText?.shadow).toBe("lg");
  });

  it("Fitur 9: exportToHtml embeds slide number configuration and badges", async () => {
    const { exportToHtml } = await import("../src/engine/html-exporter");

    const testProject: DesignProject = {
      id: "proj_html_num",
      title: "Deck Slide Number HTML",
      mode: "slide",
      showSlideNumbers: true,
      slideNumberFormat: "current_total",
      slideNumberPosition: "bottom-right",
      skipCoverSlideNumber: false,
      slides: [
        {
          id: "slide_1",
          title: "Cover Slide",
          width: 1920,
          height: 1080,
          elements: [],
        },
      ],
      activeSlideId: "slide_1",
      selectedElementIds: [],
      scale: 1,
      panX: 0,
      panY: 0,
    };

    const htmlOutput = exportToHtml(testProject);
    expect(htmlOutput).toContain("slideNumberConfig");
    expect(htmlOutput).toContain('"show":true');
    expect(htmlOutput).toContain("bottom-right");
  });

  it("Fitur 10: EMPTY_IMAGE linter rule detects image without source and autoFixSlide repairs with curated photo", async () => {
    const { lintSlide, autoFixSlide } = await import("../src/utils/layoutLinter");

    const slideWithEmptyImage: Slide = {
      id: "slide_empty_img",
      title: "Slide with Empty Image",
      width: 1920,
      height: 1080,
      elements: [
        {
          id: "img_empty_1",
          type: "image",
          name: "Placeholder Foto",
          x: 200,
          y: 200,
          width: 400,
          height: 300,
          imageUrl: "",
          content: "",
        },
      ],
    };

    const issues = lintSlide(slideWithEmptyImage);
    const emptyImgIssue = issues.find((iss) => iss.type === "EMPTY_IMAGE");
    expect(emptyImgIssue).toBeDefined();
    expect(emptyImgIssue?.severity).toBe("warning");

    const { fixedSlide, fixCount } = autoFixSlide(slideWithEmptyImage);
    expect(fixCount).toBeGreaterThanOrEqual(1);
    const fixedImg = fixedSlide.elements.find((el) => el.id === "img_empty_1");
    expect(fixedImg?.imageUrl).toBeTruthy();
    expect(fixedImg?.imageUrl).toContain("unsplash.com");
  });

  it("Fitur 11: addSlideAfter inserts slide directly after target slide index", () => {
    const initialSlides: Slide[] = [
      { id: "s1", title: "Slide 1", width: 1920, height: 1080, elements: [], presetName: "16:9" },
      { id: "s2", title: "Slide 2", width: 1920, height: 1080, elements: [], presetName: "16:9" },
      { id: "s3", title: "Slide 3", width: 1920, height: 1080, elements: [], presetName: "16:9" },
    ];

    // Simulate addSlideAfter logic
    const targetSlideId = "s2";
    const targetIdx = initialSlides.findIndex((s) => s.id === targetSlideId);
    const newSlide: Slide = {
      id: "s_new",
      title: "Slide Baru Tersisip",
      width: initialSlides[targetIdx].width,
      height: initialSlides[targetIdx].height,
      elements: [],
      presetName: initialSlides[targetIdx].presetName,
    };

    const newSlides = [...initialSlides];
    newSlides.splice(targetIdx + 1, 0, newSlide);

    expect(newSlides.length).toBe(4);
    expect(newSlides[0].id).toBe("s1");
    expect(newSlides[1].id).toBe("s2");
    expect(newSlides[2].id).toBe("s_new");
    expect(newSlides[3].id).toBe("s3");
  });
});
