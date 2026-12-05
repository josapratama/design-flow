import type { DesignElement, DesignProject, Slide } from "../types";
import { genElementId } from "./id";

export interface BrandKit {
  id: string;
  name: string;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  backgroundColor: string;
  textColor: string;
  headingFont: string;
  bodyFont: string;
  logoUrl?: string;
  customFontName?: string;
  customFontUrl?: string;
}

export function isSafeFontUrl(rawUrl?: string): boolean {
  if (!rawUrl) return false;
  const trimmed = rawUrl.trim();
  return (
    /^https?:\/\//i.test(trimmed) ||
    trimmed.startsWith("/uploads/") ||
    /^data:(?:font\/|application\/(?:font-|x-font-|octet-stream))/i.test(trimmed)
  );
}

/**
 * Dynamically injects a @font-face rule into document.head for custom brand fonts (.woff2/.ttf/.otf).
 */
export function injectCustomBrandFont(fontName?: string, fontUrl?: string): void {
  if (typeof document === "undefined" || !fontName?.trim() || !isSafeFontUrl(fontUrl)) return;
  const cleanName = fontName.trim().replace(/['"{};()\r\n]/g, "");
  const cleanUrl = fontUrl!.trim().replace(/['"();{}\r\n]/g, "");
  if (!cleanName || !cleanUrl) return;
  const styleId = `df-brand-font-${cleanName.toLowerCase().replace(/[^a-z0-9]/g, "-")}`;
  const cssRule = `@font-face { font-family: '${cleanName}'; src: url('${cleanUrl}'); font-display: swap; }`;
  const existing = document.getElementById(styleId);
  if (existing) {
    if (existing.textContent !== cssRule) {
      existing.textContent = cssRule;
    }
    return;
  }

  const style = document.createElement("style");
  style.id = styleId;
  style.textContent = cssRule;
  document.head.appendChild(style);
}

export const DEFAULT_BRAND_KITS: BrandKit[] = [
  {
    id: "indigo-tech",
    name: "Indigo Tech",
    primaryColor: "#6366f1",
    secondaryColor: "#1e1b4b",
    accentColor: "#06b6d4",
    backgroundColor: "linear-gradient(135deg, #090d16 0%, #1e1b4b 100%)",
    textColor: "#f8fafc",
    headingFont: "sans",
    bodyFont: "sans",
  },
  {
    id: "emerald-growth",
    name: "Emerald Growth",
    primaryColor: "#10b981",
    secondaryColor: "#064e3b",
    accentColor: "#34d399",
    backgroundColor: "linear-gradient(135deg, #022c22 0%, #0f172a 100%)",
    textColor: "#ecfdf5",
    headingFont: "sans",
    bodyFont: "sans",
  },
  {
    id: "rose-studio",
    name: "Rose Studio",
    primaryColor: "#f43f5e",
    secondaryColor: "#4c0519",
    accentColor: "#fb923c",
    backgroundColor: "linear-gradient(135deg, #1f0812 0%, #2e1065 100%)",
    textColor: "#fff1f2",
    headingFont: "serif",
    bodyFont: "sans",
  },
  {
    id: "minimal-light",
    name: "Minimal Light",
    primaryColor: "#2563eb",
    secondaryColor: "#e2e8f0",
    accentColor: "#0f172a",
    backgroundColor: "#f8fafc",
    textColor: "#0f172a",
    headingFont: "sans",
    bodyFont: "sans",
  },
];

const BRAND_KIT_STORAGE_KEY = "designflow_brand_kits_v1";

export function loadBrandKits(): BrandKit[] {
  try {
    const raw = localStorage.getItem(BRAND_KIT_STORAGE_KEY);
    if (!raw) return DEFAULT_BRAND_KITS;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) return parsed;
  } catch {}
  return DEFAULT_BRAND_KITS;
}

export function saveBrandKits(kits: BrandKit[]): void {
  try {
    localStorage.setItem(BRAND_KIT_STORAGE_KEY, JSON.stringify(kits));
  } catch {}
}

/**
 * Re-injects all saved custom brand fonts into document.head on app startup.
 */
export function initSavedBrandFonts(): void {
  const kits = loadBrandKits();
  for (const kit of kits) {
    if (kit.customFontName && kit.customFontUrl) {
      injectCustomBrandFont(kit.customFontName, kit.customFontUrl);
    }
  }
}

export interface ApplyBrandKitOptions {
  applyBackground?: boolean;
  applyTypography?: boolean;
  applyColors?: boolean;
  stampLogo?: boolean;
  targetSlideId?: string;
}

/**
 * Applies a BrandKit's palette, typography, and optional logo consistently
 * across all slides in a DesignProject.
 */
export function applyBrandKitToProject(
  project: DesignProject,
  kit: BrandKit,
  options: ApplyBrandKitOptions = {},
): DesignProject {
  const applyBg = options.applyBackground ?? true;
  const applyTypo = options.applyTypography ?? true;
  const applyColors = options.applyColors ?? true;
  const stampLogo = options.stampLogo ?? Boolean(kit.logoUrl?.trim());
  if (kit.customFontName && kit.customFontUrl) {
    injectCustomBrandFont(kit.customFontName, kit.customFontUrl);
  }
  const effectiveHeadingFont = kit.customFontName?.trim() || kit.headingFont;

  const updatedSlides: Slide[] = project.slides.map((slide) => {
    if (options.targetSlideId && slide.id !== options.targetSlideId) {
      return slide;
    }
    const nextElements: DesignElement[] = slide.elements
      .filter((el) => !(stampLogo && el.name === "__brand_logo__"))
      .map((el) => {
        const next: DesignElement = { ...el };
        const isHeading =
          el.type === "heading" ||
          (el.type === "text" && (el.fontSize ?? 24) >= 36);

        if (applyTypo) {
          if (isHeading) next.fontFamily = effectiveHeadingFont;
          else if (el.type === "text" || el.type === "quote" || el.type === "badge-shape") {
            next.fontFamily = kit.bodyFont;
          }
        }

        if (applyColors) {
          if (el.type === "heading" || el.type === "text" || el.type === "quote") {
            next.color = kit.textColor;
          } else if (el.type === "button" || el.type === "badge-shape") {
            next.fill = kit.primaryColor;
            next.color = "#ffffff";
          } else if (el.type === "rect" || el.type === "circle" || el.type === "card") {
            if (el.stroke) next.stroke = kit.accentColor;
          }
        }
        return next;
      });

    if (stampLogo && kit.logoUrl?.trim()) {
      const slideW = slide.width || 1920;
      const slideH = slide.height || 1080;
      const logoSize = Math.max(48, Math.round(Math.min(slideW, slideH) * 0.065));
      nextElements.push({
        id: genElementId(),
        type: "image",
        name: "__brand_logo__",
        x: slideW - logoSize - 32,
        y: 28,
        width: logoSize,
        height: logoSize,
        zIndex: 99,
        imageUrl: kit.logoUrl.trim(),
        borderRadius: 8,
      });
    }

    return {
      ...slide,
      background: applyBg ? kit.backgroundColor : slide.background,
      elements: nextElements,
    };
  });

  return {
    ...project,
    slides: updatedSlides,
  };
}
