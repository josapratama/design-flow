import { test, expect } from "bun:test";
import { resolveFontOption, getFontFamilyStyle, POPULAR_FONTS } from "../src/utils/fontLoader";
import { generateStandaloneHtmlPresentation } from "../src/engine/html-exporter";
import { exportToReactTailwind, exportProjectToReactDeck } from "../src/engine/tailwind-exporter";
import { makeProject } from "./_testdata";

// ─── resolveFontOption ────────────────────────────────────────────────────────

test("resolveFontOption resolves alias 'sans' to Inter", () => {
  const opt = resolveFontOption("sans");
  expect(opt?.name).toBe("Inter");
  expect(opt?.googleFont).toContain("Inter");
});

test("resolveFontOption resolves alias 'serif' to Playfair Display", () => {
  const opt = resolveFontOption("serif");
  expect(opt?.name).toBe("Playfair Display");
});

test("resolveFontOption resolves alias 'mono' to Fira Code", () => {
  const opt = resolveFontOption("mono");
  expect(opt?.name).toBe("Fira Code");
});

test("resolveFontOption resolves a named font id ('poppins') to its FontOption", () => {
  const opt = resolveFontOption("poppins");
  expect(opt?.name).toBe("Poppins");
  // googleFont must carry correct casing: "Poppins" not "poppins"
  expect(opt?.googleFont).toMatch(/^Poppins/);
});

test("resolveFontOption returns null for undefined / empty", () => {
  expect(resolveFontOption(undefined)).toBeNull();
  expect(resolveFontOption("")).toBeNull();
});

// ─── Google Fonts URL casing ──────────────────────────────────────────────────

test("every POPULAR_FONTS googleFont spec starts with an uppercase letter (required by Google Fonts CSS2 API)", () => {
  for (const f of POPULAR_FONTS) {
    if (f.googleFont) {
      expect(f.googleFont[0]).toBe(f.googleFont[0].toUpperCase());
    }
  }
});

// ─── HTML exporter ────────────────────────────────────────────────────────────

test("HTML export loads Fira Code when fontFamily='mono' (alias resolution)", () => {
  const project = makeProject();
  project.slides[0].elements[0].fontFamily = "mono";
  const html = generateStandaloneHtmlPresentation(project);
  // The <link> tag must reference Fira+Code (correctly cased), not 'mono'
  expect(html).toMatch(/Fira\+Code|Fira%2BCode/i);
  expect(html).not.toContain("family=mono");
});

test("HTML export loads Inter when fontFamily='sans' (alias resolution)", () => {
  const project = makeProject();
  project.slides[0].elements[0].fontFamily = "sans";
  const html = generateStandaloneHtmlPresentation(project);
  expect(html).toMatch(/Inter/);
  expect(html).not.toContain("family=sans");
});

test("HTML export loads Poppins using its correctly-cased name (not raw id)", () => {
  const project = makeProject();
  project.slides[0].elements[0].fontFamily = "poppins";
  const html = generateStandaloneHtmlPresentation(project);
  // Must use correctly-cased "Poppins" in the Google Fonts URL, not "poppins"
  expect(html).toMatch(/family=Poppins/);
  expect(html).not.toContain("family=poppins");
});

test("HTML export pre-resolves font family and inlines it in slide JSON", () => {
  const project = makeProject();
  project.slides[0].elements[0].fontFamily = "poppins";
  const html = generateStandaloneHtmlPresentation(project);
  // resolvedFontFamily must be present in the JSON blob so the runtime slideshow
  // applies the correct font-family CSS without having access to the resolver
  expect(html).toContain("resolvedFontFamily");
  expect(html).toContain("Poppins");
});

// ─── Tailwind / React exporter ────────────────────────────────────────────────

test("Tailwind single-slide export emits correctly-cased Google Fonts URL for alias 'serif'", () => {
  const project = makeProject();
  project.slides[0].elements[0].fontFamily = "serif";
  const code = exportToReactTailwind(project.slides[0]);
  // Must load "Playfair+Display" (resolved), not "serif" or "playfair-display"
  expect(code).toMatch(/Playfair\+Display|Playfair%2BDisplay/i);
  expect(code).not.toContain("family=serif");
});

test("Tailwind single-slide export resolves named font id to its family stack", () => {
  const project = makeProject();
  project.slides[0].elements[0].fontFamily = "poppins";
  const code = exportToReactTailwind(project.slides[0]);
  // The baseStyle fontFamily must be the full stack, not just the raw id
  expect(code).toContain("Poppins");
  expect(code).not.toContain('"poppins"');
});

test("Tailwind deck export emits correctly-cased Google Fonts URL", () => {
  const project = makeProject();
  project.slides[0].elements[0].fontFamily = "mono";
  const code = exportProjectToReactDeck(project);
  expect(code).toMatch(/Fira\+Code|Fira%2BCode/i);
  expect(code).not.toContain("family=mono");
});
