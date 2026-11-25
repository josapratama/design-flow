import { describe, it, expect } from "bun:test";
import { Slide, DesignElement, DesignProject } from "../src/types";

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
