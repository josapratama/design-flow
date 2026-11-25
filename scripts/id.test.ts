import { test, expect } from "bun:test";
import { genElementId, genSlideId, genGroupId, ensureId } from "../src/utils/id";

test("genElementId is unique across many synchronous calls in the same millisecond", () => {
  // The original `Date.now() + short Math.random()` scheme could collide when many
  // ids were generated in a tight loop within one ms (e.g. duplicating a slide with
  // dozens of elements). The per-session sequence counter must prevent that.
  const ids = new Set<string>();
  for (let i = 0; i < 5000; i++) ids.add(genElementId());
  expect(ids.size).toBe(5000);
});

test("genSlideId and genGroupId are unique and correctly prefixed", () => {
  const slides = new Set<string>();
  const groups = new Set<string>();
  for (let i = 0; i < 2000; i++) {
    const s = genSlideId();
    const g = genGroupId();
    slides.add(s);
    groups.add(g);
    expect(s.startsWith("slide_")).toBe(true);
    expect(g.startsWith("grp_")).toBe(true);
  }
  expect(slides.size).toBe(2000);
  expect(groups.size).toBe(2000);
});

test("ensureId keeps safe identifiers and regenerates unsafe ones", () => {
  expect(ensureId("slide", "slide_abc_123")).toBe("slide_abc_123");
  expect(ensureId("el", "el_xy-9")).toBe("el_xy-9");
  // Empty / whitespace / quote / special chars are not safe -> regenerate.
  expect(ensureId("slide", "")).toMatch(/^slide_/);
  expect(ensureId("el", "bad id with space")).toMatch(/^el_/);
  expect(ensureId("el", 'has"quote')).toMatch(/^el_/);
  expect(ensureId("slide", undefined as unknown as string)).toMatch(/^slide_/);
  expect(ensureId("el", null as unknown as string)).toMatch(/^el_/);
});
