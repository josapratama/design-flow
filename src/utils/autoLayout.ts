import { DesignElement } from "../types";

export interface AutoLayoutConfig {
  direction: "horizontal" | "vertical";
  gap: number;
  padding: number;
  align: "start" | "center" | "end";
}

export const DEFAULT_AUTO_LAYOUT: AutoLayoutConfig = {
  direction: "horizontal",
  gap: 16,
  padding: 16,
  align: "center",
};

/**
 * Repositions all given elements according to an auto-layout configuration.
 *
 * Elements flow in `direction` with `gap` pixels between them. The
 * perpendicular axis is aligned with `align`. The layout is anchored to the
 * top-left corner of the selection bounding box.
 *
 * This is a "one-shot tidy" operation, not a live constraint — it repositions
 * elements once and the user may then adjust them manually.
 */
export function applyAutoLayout(
  elements: DesignElement[],
  config: AutoLayoutConfig,
): DesignElement[] {
  if (elements.length < 2) return elements;

  const minX = Math.min(...elements.map((e) => e.x));
  const minY = Math.min(...elements.map((e) => e.y));
  const maxX = Math.max(...elements.map((e) => e.x + e.width));
  const maxY = Math.max(...elements.map((e) => e.y + e.height));
  const spanW = maxX - minX;
  const spanH = maxY - minY;

  // Sort by position in the flow direction
  const sorted = [...elements].sort((a, b) =>
    config.direction === "horizontal" ? a.x - b.x : a.y - b.y,
  );

  let cursor = config.padding;

  return sorted.map((el) => {
    let newX: number;
    let newY: number;

    if (config.direction === "horizontal") {
      newX = minX + cursor;
      if (config.align === "center") {
        newY = minY + Math.round((spanH - el.height) / 2);
      } else if (config.align === "end") {
        newY = minY + spanH - el.height - config.padding;
      } else {
        newY = minY + config.padding;
      }
      cursor += el.width + config.gap;
    } else {
      newY = minY + cursor;
      if (config.align === "center") {
        newX = minX + Math.round((spanW - el.width) / 2);
      } else if (config.align === "end") {
        newX = minX + spanW - el.width - config.padding;
      } else {
        newX = minX + config.padding;
      }
      cursor += el.height + config.gap;
    }

    return { ...el, x: Math.round(newX), y: Math.round(newY) };
  });
}

export interface GapIndicator {
  /** Rectangle (artboard px) covering the empty space between two elements. */
  x: number;
  y: number;
  width: number;
  height: number;
  /** Distance in px. */
  value: number;
}

export interface SpacingInfo {
  axis: "horizontal" | "vertical";
  gaps: GapIndicator[];
  /** True when every gap has (nearly) the same value — i.e. it looks like an auto-layout row/column. */
  uniform: boolean;
}

/**
 * Measures the empty space between neighbouring elements of a multi-selection,
 * Figma-style. Elements are ordered along the dominant axis of the selection;
 * only positive gaps are reported. Pure function — safe to unit test.
 */
export function computeSpacing(elements: DesignElement[]): SpacingInfo | null {
  if (elements.length < 2) return null;

  const minX = Math.min(...elements.map((e) => e.x));
  const maxX = Math.max(...elements.map((e) => e.x + e.width));
  const minY = Math.min(...elements.map((e) => e.y));
  const maxY = Math.max(...elements.map((e) => e.y + e.height));
  const axis: "horizontal" | "vertical" =
    maxX - minX >= maxY - minY ? "horizontal" : "vertical";

  const sorted = [...elements].sort((a, b) =>
    axis === "horizontal" ? a.x - b.x : a.y - b.y,
  );

  const gaps: GapIndicator[] = [];
  for (let i = 0; i < sorted.length - 1; i++) {
    const a = sorted[i];
    const b = sorted[i + 1];
    if (axis === "horizontal") {
      const value = Math.round(b.x - (a.x + a.width));
      if (value <= 0) continue;
      const top = Math.max(a.y, b.y);
      const bottom = Math.min(a.y + a.height, b.y + b.height);
      const midY =
        bottom > top
          ? (top + bottom) / 2
          : (a.y + a.height / 2 + b.y + b.height / 2) / 2;
      gaps.push({ x: a.x + a.width, y: midY - 6, width: value, height: 12, value });
    } else {
      const value = Math.round(b.y - (a.y + a.height));
      if (value <= 0) continue;
      const left = Math.max(a.x, b.x);
      const right = Math.min(a.x + a.width, b.x + b.width);
      const midX =
        right > left
          ? (left + right) / 2
          : (a.x + a.width / 2 + b.x + b.width / 2) / 2;
      gaps.push({ x: midX - 6, y: a.y + a.height, width: 12, height: value, value });
    }
  }

  if (gaps.length === 0) return null;
  const uniform =
    gaps.length > 1 && gaps.every((g) => Math.abs(g.value - gaps[0].value) <= 1);
  return { axis, gaps, uniform };
}
