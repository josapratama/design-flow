import { test, expect } from "bun:test";
import { generateStandaloneHtmlPresentation } from "../src/engine/html-exporter";
import { makeProject } from "./_testdata";

test("HTML export escapes </script> in slide content so it cannot break the script block", () => {
  const project = makeProject();
  project.slides[0].elements[0].content = "</script><script>alert(1)</script>";
  const html = generateStandaloneHtmlPresentation(project);

  // The only literal </script> allowed in the file is the genuine closing tag of
  // the embedded <script> block. User-supplied </script> must be escaped
  // (turned into \u003c/script>) so it can never terminate the block early or
  // inject code.
  const closingTags = html.match(/<\/script>/g) || [];
  expect(closingTags.length).toBe(1);
  // The escaped form of the user content must be present.
  expect(html).toContain("\\u003c/script");
});

test("HTML export keeps exactly one <script> open tag", () => {
  const project = makeProject();
  project.slides[0].elements[0].content = "<script>alert(1)</script>";
  const html = generateStandaloneHtmlPresentation(project);
  const openTags = html.match(/<script>/g) || [];
  expect(openTags.length).toBe(1);
});

test("HTML export preserves the original text at runtime (escaped -> decoded)", () => {
  const project = makeProject();
  const payload = "a < b & c > d";
  project.slides[0].elements[0].content = payload;
  const html = generateStandaloneHtmlPresentation(project);
  // The escaped JSON keeps \u003c; nothing raw leaks.
  expect(html).toContain("\\u003c");
  // And the data round-trips because JS decodes \u003c back to < at runtime.
  const slidesMatch = html.match(/const slides = (\[[\s\S]*?\]);/);
  expect(slidesMatch).not.toBeNull();
  const decoded = JSON.parse(slidesMatch![1].replace(/\\u003c/g, "<"));
  expect(decoded[0].elements[0].content).toBe(payload);
});

test("HTML export respects custom slidesToExport subset", () => {
  const project = makeProject();
  // makeProject has 2 slides by default; let's export only the second slide
  expect(project.slides.length).toBeGreaterThanOrEqual(2);
  const subset = [project.slides[1]];
  const html = generateStandaloneHtmlPresentation(project, subset);
  const slidesMatch = html.match(/const slides = (\[[\s\S]*?\]);/);
  expect(slidesMatch).not.toBeNull();
  const decoded = JSON.parse(slidesMatch![1].replace(/\\u003c/g, "<"));
  expect(decoded.length).toBe(1);
  expect(decoded[0].id).toBe(project.slides[1].id);
});
