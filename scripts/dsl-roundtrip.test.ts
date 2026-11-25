import { test, expect } from "bun:test";
import { generateDesignDSL } from "../src/engine/dsl-generator";
import { parseDesignDSL } from "../src/engine/dsl-parser";
import { makeProject } from "./_testdata";

test("DSL round-trip preserves slide ids", () => {
  const project = makeProject();
  const parsed = parseDesignDSL(generateDesignDSL(project), project.mode);
  expect(parsed.slides.map((s) => s.id)).toEqual(["slide_aaa_1", "slide_bbb_2"]);
});

test("DSL round-trip preserves element ids", () => {
  const project = makeProject();
  const parsed = parseDesignDSL(generateDesignDSL(project), project.mode);
  const ids = parsed.slides[0].elements.map((e) => e.id).sort();
  expect(ids).toEqual(["el_alpha_1", "el_beta_2"]);
});

test("DSL round-trip preserves linkToSlideId (slide-to-slide prototyping link)", () => {
  // This is the headline regression: before ids were round-tripped, parsing DSL
  // assigned every slide a brand-new id, so linkToSlideId dangled and the link
  // silently stopped working after editing the DSL.
  const project = makeProject();
  const parsed = parseDesignDSL(generateDesignDSL(project), project.mode);
  const button = parsed.slides[0].elements.find((e) => e.type === "button")!;
  expect(button.linkToSlideId).toBe("slide_bbb_2");
  expect(parsed.slides.some((s) => s.id === button.linkToSlideId)).toBe(true);
});

test("DSL round-trip preserves content and styling", () => {
  const project = makeProject();
  const parsed = parseDesignDSL(generateDesignDSL(project), project.mode);
  const heading = parsed.slides[0].elements.find((e) => e.type === "heading")!;
  expect(heading.content).toBe("Halo Dunia");
  expect(heading.color).toBe("#ffffff");
  expect(heading.fontSize).toBe(48);
  const button = parsed.slides[0].elements.find((e) => e.type === "button")!;
  expect(button.content).toBe("Mulai");
  expect(button.fill).toBe("#6366f1");
  expect(button.borderRadius).toBe(12);
});

test("DSL round-trip preserves < > & in text content", () => {
  const project = makeProject();
  project.slides[0].elements[0].content = "a < b & c > d";
  const parsed = parseDesignDSL(generateDesignDSL(project), project.mode);
  const heading = parsed.slides[0].elements.find((e) => e.type === "heading")!;
  expect(heading.content).toBe("a < b & c > d");
});

test("DSL round-trip keeps the active slide resolvable (CodeEditorDrawer logic)", () => {
  const project = makeProject();
  const parsed = parseDesignDSL(generateDesignDSL(project), project.mode);
  // Mirrors CodeEditorDrawer.handleApply's preservedActiveId resolution.
  const preserved = parsed.slides.some((s) => s.id === project.activeSlideId)
    ? project.activeSlideId
    : parsed.slides[0]?.id;
  expect(preserved).toBe(project.activeSlideId);
});

test("DSL round-trip preserves project title and mode", () => {
  const project = makeProject();
  const parsed = parseDesignDSL(generateDesignDSL(project), project.mode);
  expect(parsed.title).toBe("Tes Round Trip");
  expect(parsed.mode).toBe("slide");
});

test("DSL round-trip preserves wallpaperBlur and wallpaperOverlay", () => {
  const project = makeProject();
  project.slides[0].wallpaper = "https://images.unsplash.com/photo-1579546929518-9e396f3cc809";
  project.slides[0].wallpaperOverlay = 0.45;
  project.slides[0].wallpaperBlur = 12;

  const parsed = parseDesignDSL(generateDesignDSL(project), project.mode);
  expect(parsed.slides[0].wallpaper).toBe(project.slides[0].wallpaper);
  expect(parsed.slides[0].wallpaperOverlay).toBe(0.45);
  expect(parsed.slides[0].wallpaperBlur).toBe(12);
});

test("DSL round-trip is idempotent (parse -> generate -> parse yields same ids)", () => {
  const project = makeProject();
  const once = parseDesignDSL(generateDesignDSL(project), project.mode);
  const twice = parseDesignDSL(generateDesignDSL({ ...project, slides: once.slides }), once.mode);
  expect(twice.slides.map((s) => s.id)).toEqual(once.slides.map((s) => s.id));
  expect(twice.slides[0].elements.map((e) => e.id).sort()).toEqual(
    once.slides[0].elements.map((e) => e.id).sort(),
  );
});
