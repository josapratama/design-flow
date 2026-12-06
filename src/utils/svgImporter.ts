import type { DesignElement } from "../types";
import { genElementId } from "./id";

function parseAttr(attrStr: string, name: string): string | undefined {
  const regex = new RegExp(`\\b${name}\\s*=\\s*["']([^"']*)["']`, "i");
  const m = attrStr.match(regex);
  return m ? m[1] : undefined;
}

function num(val: string | undefined, fallback = 0): number {
  if (!val) return fallback;
  const n = parseFloat(val);
  return Number.isFinite(n) ? n : fallback;
}

function resolveShapeFill(
  fill: string | undefined,
  stroke: string | undefined,
  fallback: string,
): string {
  if (fill === "none" && stroke && stroke !== "none") return "transparent";
  return fill && fill !== "none" ? fill : fallback;
}

function sanitizeClientSvg(svgContent: string): string {
  return svgContent
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, "")
    .replace(/<foreignObject\b[^<]*(?:(?!<\/foreignObject>)<[^<]*)*<\/foreignObject>/gi, "")
    .replace(/<(?:iframe|embed|object)\b[^<]*(?:(?!<\/(?:iframe|embed|object)>)<[^<]*)*<\/(?:iframe|embed|object)>/gi, "")
    .replace(/<(?:iframe|embed|object)\b[^>]*\/?>/gi, "")
    .replace(/<(?:animate|set)\b[^>]*(?:href|xlink:href|on[a-z]+)[^>]*\/?>/gi, "")
    .replace(/\s+on[a-z]+\s*=\s*(?:'[^']*'|"[^"]*"|[^\s>]+)/gi, "")
    .replace(/(?:href|xlink:href)\s*=\s*['"]\s*(?:javascript:|vbscript:|data:text\/html|data:image\/svg\+xml)[^'"]*['"]/gi, "")
    .replace(/url\s*\(\s*['"]?\s*(?:javascript:|vbscript:|data:text\/html)[^)]*\)/gi, "none");
}

/**
 * Parses an SVG string into editable native DesignFlow elements (`rect`, `circle`,
 * `line`, `text`, and `image` fallback for complex vector paths).
 */
export function parseSvgToDesignElements(
  svgText: string,
  offsetX = 120,
  offsetY = 120,
  baseZIndex = 10,
): DesignElement[] {
  const elements: DesignElement[] = [];
  let z = baseZIndex;

  // Match self-closing or paired basic SVG primitives
  const tagRegex = /<(rect|circle|ellipse|line|text)\b([^>]*?)(?:\/>|>([\s\S]*?)<\/\1>)/gi;
  let match: RegExpExecArray | null;

  while ((match = tagRegex.exec(svgText)) !== null) {
    const tag = match[1].toLowerCase();
    const attrs = match[2] || "";
    const innerText = (match[3] || "").replace(/<[^>]+>/g, "").trim();

    const fill = parseAttr(attrs, "fill");
    const stroke = parseAttr(attrs, "stroke");
    const strokeWidth = num(parseAttr(attrs, "stroke-width"), stroke ? 2 : 0);
    const opacityAttr = parseAttr(attrs, "opacity");
    const opacity = opacityAttr !== undefined ? Math.max(0, Math.min(1, num(opacityAttr, 1))) : undefined;

    if (tag === "rect") {
      const x = num(parseAttr(attrs, "x"), 0);
      const y = num(parseAttr(attrs, "y"), 0);
      const width = Math.max(12, num(parseAttr(attrs, "width"), 120));
      const height = Math.max(12, num(parseAttr(attrs, "height"), 80));
      const rx = num(parseAttr(attrs, "rx"), 0);

      elements.push({
        id: genElementId(),
        type: "rect",
        name: "SVG Rect",
        x: Math.round(offsetX + x),
        y: Math.round(offsetY + y),
        width: Math.round(width),
        height: Math.round(height),
        zIndex: z++,
        fill: resolveShapeFill(fill, stroke, "#6366f1"),
        stroke: stroke && stroke !== "none" ? stroke : undefined,
        strokeWidth,
        borderRadius: Math.round(rx),
        opacity,
      });
    } else if (tag === "circle") {
      const cx = num(parseAttr(attrs, "cx"), 50);
      const cy = num(parseAttr(attrs, "cy"), 50);
      const r = Math.max(6, num(parseAttr(attrs, "r"), 40));

      elements.push({
        id: genElementId(),
        type: "circle",
        name: "SVG Circle",
        x: Math.round(offsetX + cx - r),
        y: Math.round(offsetY + cy - r),
        width: Math.round(r * 2),
        height: Math.round(r * 2),
        zIndex: z++,
        fill: resolveShapeFill(fill, stroke, "#06b6d4"),
        stroke: stroke && stroke !== "none" ? stroke : undefined,
        strokeWidth,
        opacity,
      });
    } else if (tag === "ellipse") {
      const cx = num(parseAttr(attrs, "cx"), 60);
      const cy = num(parseAttr(attrs, "cy"), 40);
      const rx = Math.max(6, num(parseAttr(attrs, "rx"), 50));
      const ry = Math.max(6, num(parseAttr(attrs, "ry"), 30));

      elements.push({
        id: genElementId(),
        type: "circle",
        name: "SVG Ellipse",
        x: Math.round(offsetX + cx - rx),
        y: Math.round(offsetY + cy - ry),
        width: Math.round(rx * 2),
        height: Math.round(ry * 2),
        zIndex: z++,
        fill: resolveShapeFill(fill, stroke, "#06b6d4"),
        stroke: stroke && stroke !== "none" ? stroke : undefined,
        strokeWidth,
        opacity,
      });
    } else if (tag === "line") {
      const x1 = num(parseAttr(attrs, "x1"), 0);
      const y1 = num(parseAttr(attrs, "y1"), 0);
      const x2 = num(parseAttr(attrs, "x2"), 120);
      const y2 = num(parseAttr(attrs, "y2"), 0);
      const minX = Math.min(x1, x2);
      const minY = Math.min(y1, y2);

      elements.push({
        id: genElementId(),
        type: "line",
        name: "SVG Line",
        x: Math.round(offsetX + minX),
        y: Math.round(offsetY + minY),
        width: Math.max(16, Math.round(Math.abs(x2 - x1))),
        height: Math.max(4, Math.round(Math.abs(y2 - y1))),
        zIndex: z++,
        stroke: stroke && stroke !== "none" ? stroke : "#94a3b8",
        strokeWidth: Math.max(2, strokeWidth),
        opacity,
      });
    } else if (tag === "text" && innerText) {
      const x = num(parseAttr(attrs, "x"), 0);
      const y = num(parseAttr(attrs, "y"), 24);
      const fontSize = Math.max(12, num(parseAttr(attrs, "font-size"), 24));

      elements.push({
        id: genElementId(),
        type: "text",
        name: "SVG Text",
        x: Math.round(offsetX + x),
        y: Math.round(offsetY + Math.max(0, y - fontSize)),
        width: Math.max(120, innerText.length * Math.round(fontSize * 0.65)),
        height: Math.round(fontSize * 1.6),
        zIndex: z++,
        content: innerText,
        fontSize: Math.round(fontSize),
        color: fill && fill !== "none" ? fill : "#f8fafc",
        opacity,
      });
    }
  }

  // Fallback for complex SVGs containing only <path>/<polygon>
  if (elements.length === 0 && /<svg[\s>]/i.test(svgText)) {
    const cleanedSvg = sanitizeClientSvg(svgText.trim());
    const encoded = `data:image/svg+xml;utf8,${encodeURIComponent(cleanedSvg)}`;
    elements.push({
      id: genElementId(),
      type: "image",
      name: "Imported SVG Vector",
      x: offsetX,
      y: offsetY,
      width: 280,
      height: 220,
      zIndex: z++,
      imageUrl: encoded,
    });
  }

  return elements;
}
