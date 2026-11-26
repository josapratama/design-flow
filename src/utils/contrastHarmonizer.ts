import { Slide } from "../types";

function parseHex(hex: string): { r: number; g: number; b: number } | null {
  if (!hex || typeof hex !== "string") return null;
  let clean = hex.trim();
  if (clean.startsWith("#")) clean = clean.slice(1);
  if (clean.length === 3) {
    clean = clean.split("").map((c) => c + c).join("");
  }
  if (clean.length !== 6) return null;
  const num = parseInt(clean, 16);
  if (isNaN(num)) return null;
  return {
    r: (num >> 16) & 255,
    g: (num >> 8) & 255,
    b: num & 255,
  };
}

function getLuminance(r: number, g: number, b: number): number {
  const [rs, gs, bs] = [r, g, b].map((c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
}

function getContrastRatio(l1: number, l2: number): number {
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

/**
 * Harmonizes all text and icon colors on a slide according to WCAG contrast standards.
 */
export function harmonizeSlideContrast(slide: Slide): { slide: Slide; adjustedCount: number } {
  const bgRgb = parseHex(slide.background || "#090d16") || { r: 9, g: 13, b: 22 };
  const bgLuminance = getLuminance(bgRgb.r, bgRgb.g, bgRgb.b);
  const isDarkBg = bgLuminance < 0.45;

  let adjustedCount = 0;
  const updatedElements = slide.elements.map((el) => {
    // Only adjust elements that have text color or are text-based types
    if (!el.color && !["heading", "text", "badge-shape", "quote"].includes(el.type)) {
      return el;
    }

    const curColor = el.color || (isDarkBg ? "#ffffff" : "#0f172a");
    const curRgb = parseHex(curColor);

    if (curRgb) {
      const elLum = getLuminance(curRgb.r, curRgb.g, curRgb.b);
      const ratio = getContrastRatio(bgLuminance, elLum);

      // If contrast is poor (< 4.0:1)
      if (ratio < 4.0) {
        adjustedCount++;
        return {
          ...el,
          color: isDarkBg ? "#f8fafc" : "#0f172a",
        };
      }
    }

    return el;
  });

  return {
    slide: {
      ...slide,
      elements: updatedElements,
    },
    adjustedCount,
  };
}
