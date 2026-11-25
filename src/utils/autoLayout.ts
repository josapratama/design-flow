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
