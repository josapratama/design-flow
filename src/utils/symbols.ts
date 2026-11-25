import { DesignElement } from "../types";

/**
 * Symbol / Master Component helpers.
 *
 * Elements with the same non-empty `symbolId` are linked. The one with
 * `isMaster: true` is the canonical source of truth for visual properties.
 * When the master is edited, `computeSymbolPropagation` returns the diff to
 * apply to all instances so they stay visually in sync.
 *
 * Position (x, y) and size (width, height) are intentionally NOT propagated —
 * each instance can be placed independently.
 */

const PROPAGATED_PROPS: (keyof DesignElement)[] = [
  "type",
  "content",
  "fill",
  "color",
  "stroke",
  "strokeWidth",
  "strokeDash",
  "borderRadius",
  "shadow",
  "fontSize",
  "fontWeight",
  "fontStyle",
  "fontFamily",
  "textAlign",
  "letterSpacing",
  "lineHeight",
  "textTransform",
  "textDecoration",
  "animation",
  "animationDuration",
  "animationDelay",
  "iconName",
  "variant",
  "placeholder",
  "subTitle",
  "badgeText",
  "opacity",
];

export function computeSymbolPropagation(
  master: DesignElement,
): Partial<DesignElement> {
  const patch: Partial<DesignElement> = {};
  for (const prop of PROPAGATED_PROPS) {
    if (master[prop] !== undefined) {
      (patch as Record<string, unknown>)[prop] = master[prop];
    }
  }
  return patch;
}

export function isSymbolMaster(el: DesignElement): boolean {
  return Boolean(el.symbolId && el.isMaster);
}

export function getSymbolInstances(
  elements: DesignElement[],
  symbolId: string,
): DesignElement[] {
  return elements.filter((el) => el.symbolId === symbolId);
}
