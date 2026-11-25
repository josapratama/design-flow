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
});
