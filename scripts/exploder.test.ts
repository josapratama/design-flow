import { describe, expect, test } from "bun:test";
import {
  explodeCompound,
  isExplodable,
  EXPLODABLE_TYPES,
} from "../src/utils/componentExploder";
import type { DesignElement } from "../src/types";

const base = (type: string): DesignElement =>
  ({
    id: "el_1",
    type,
    name: "x",
    x: 100,
    y: 50,
    width: 320,
    height: 220,
    zIndex: 3,
  }) as DesignElement;

describe("componentExploder", () => {
  for (const type of EXPLODABLE_TYPES) {
    test(`${type} explodes into grouped native elements inside its bounds`, () => {
      const el = base(type);
      const parts = explodeCompound(el)!;
      expect(parts.length).toBeGreaterThan(1);

      // all parts share one groupId and have unique ids
      const groups = new Set(parts.map((p) => p.groupId));
      expect(groups.size).toBe(1);
      expect(new Set(parts.map((p) => p.id)).size).toBe(parts.length);

      // no compound type left behind, and nothing escapes the original box
      for (const p of parts) {
        expect(isExplodable(p.type)).toBe(false);
        expect(p.x).toBeGreaterThanOrEqual(el.x - 0.5);
        expect(p.y).toBeGreaterThanOrEqual(el.y - 0.5);
        expect(p.x + p.width).toBeLessThanOrEqual(el.x + el.width + 0.5);
        expect(p.y + p.height).toBeLessThanOrEqual(el.y + el.height + 0.5);
      }
    });
  }

  test("returns null for non-compound types", () => {
    expect(explodeCompound(base("rect"))).toBeNull();
  });
});
