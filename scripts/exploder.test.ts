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

  test("crypto-card explodes with exact visual fidelity and dynamic props", () => {
    const el = {
      ...base("crypto-card"),
      subTitle: "Ethereum (ETH / IDR)",
      content: "Rp 124.250.000",
      value: "+12.4% (24j)",
      fill: "linear-gradient(135deg, #171717 0%, #2e1065 100%)",
      stroke: "#8b5cf6",
    } as DesignElement;

    const parts = explodeCompound(el)!;
    expect(parts.some((p) => p.content === "Ethereum (ETH / IDR)")).toBe(true);
    expect(parts.some((p) => p.content === "Rp 124.250.000")).toBe(true);
    expect(parts.some((p) => p.content === "Ξ")).toBe(true);
    expect(parts.some((p) => p.content?.includes("+12.4% (24j)"))).toBe(true);
    expect(parts.some((p) => p.content === "Kirim" && p.fill === "#9333ea")).toBe(true);
    expect(parts.some((p) => p.content === "Terima" && p.fill === "#1e293b")).toBe(true);
  });

  test("feature-checklist explodes with exact checklist items and icon badges", () => {
    const el = {
      ...base("feature-checklist"),
      subTitle: "ALOKASI BELANJA BULANAN",
      content: "Operasional & Server 45% | Riset & Akselerasi 35% | Pemasaran & Outreach 20%",
    } as DesignElement;

    const parts = explodeCompound(el)!;
    expect(parts.some((p) => p.content === "ALOKASI BELANJA BULANAN")).toBe(true);
    expect(parts.some((p) => p.content === "Operasional & Server 45%")).toBe(true);
    expect(parts.some((p) => p.content === "Riset & Akselerasi 35%")).toBe(true);
    expect(parts.some((p) => p.content === "Pemasaran & Outreach 20%")).toBe(true);
    expect(parts.filter((p) => p.content === "✓").length).toBe(3);
  });
});
