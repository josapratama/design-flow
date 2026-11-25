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
  instance?: DesignElement,
): Partial<DesignElement> {
  const overridden = new Set<string>(instance?.symbolOverrides ?? []);
  const patch: Partial<DesignElement> = {};
  for (const prop of PROPAGATED_PROPS) {
    if (overridden.has(prop as string)) continue; // instance keeps its own value
    if (master[prop] !== undefined) {
      (patch as Record<string, unknown>)[prop] = master[prop];
    }
  }
  return patch;
}

export function isPropagatedProp(field: string): boolean {
  return (PROPAGATED_PROPS as string[]).includes(field);
}

/** An instance is a linked, non-master symbol element. */
export function isSymbolInstance(el: DesignElement): boolean {
  return Boolean(el.symbolId && !el.isMaster);
}

/**
 * Extra fields to merge into an instance update so that editing a propagated
 * property is remembered as a local override (e.g. "override text only").
 * Returns an empty object when the edit is not an override.
 */
export function overridePatchFor(
  el: DesignElement,
  field: string,
): Partial<DesignElement> {
  if (!isSymbolInstance(el) || !isPropagatedProp(field)) return {};
  const current = el.symbolOverrides ?? [];
  if (current.includes(field)) return {};
  return { symbolOverrides: [...current, field] };
}

/** Patch that turns a symbol instance into a normal, independent element. */
export function detachSymbolPatch(): Partial<DesignElement> {
  return {
    symbolId: undefined,
    isMaster: undefined,
    symbolOverrides: undefined,
  };
}

/** Patch that drops all overrides and re-syncs an instance from its master. */
export function resetOverridesPatch(
  master: DesignElement,
): Partial<DesignElement> {
  return { ...computeSymbolPropagation(master), symbolOverrides: undefined };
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
