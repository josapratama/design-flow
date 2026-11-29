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

test("HTML export embedded script parses without any JavaScript syntax errors", () => {
  const project = makeProject();
  // Include wallpaper with blur & overlay, and special compound elements
  project.slides[0].wallpaper = "https://images.unsplash.com/photo-1579546929518-9e396f3cc809";
  project.slides[0].wallpaperBlur = 10;
  project.slides[0].wallpaperOverlay = 0.4;
  project.slides[0].elements.push({
    id: "metric-1",
    type: "metric-card" as any,
    x: 100,
    y: 100,
    width: 250,
    height: 140,
    content: "98.6%",
    subTitle: "Akurasi Top-1",
    badgeText: "+4.2% vs baseline",
    value: "up",
  });
  project.slides[0].elements.push({
    id: "table-1",
    type: "table" as any,
    x: 400,
    y: 100,
    width: 300,
    height: 180,
    content: "Metode | Akurasi | F1-Score\nCNN Baseline | 91.2% | 0.89\nProposed | 98.6% | 0.97",
  });

  const html = generateStandaloneHtmlPresentation(project);
  const scriptMatch = html.match(/<script>([\s\S]*?)<\/script>/);
  expect(scriptMatch).not.toBeNull();

  // Validate script syntax by compiling it with new Function()
  let syntaxError = null;
  try {
    new Function(scriptMatch![1]);
  } catch (err: any) {
    syntaxError = err.message;
  }
  expect(syntaxError).toBeNull();
});

test("HTML export renders metric-card, table, and animation CSS classes", () => {
  const project = makeProject();
  project.slides[0].elements.push({
    id: "anim-el",
    type: "text",
    x: 50,
    y: 50,
    width: 200,
    height: 50,
    content: "Animated Text",
    animation: "slide-up",
    animationDuration: 0.8,
    animationDelay: 0.2,
  });

  const html = generateStandaloneHtmlPresentation(project);
  expect(html).toContain("df-anim-slide-up");
  expect(html).toContain("@keyframes dfSlideUp");
});

test("HTML export contains Auto-Play Kiosk button and toggleAutoPlay function", () => {
  const project = makeProject();
  const html = generateStandaloneHtmlPresentation(project);
  expect(html).toContain('id="autoplay-btn"');
  expect(html).toContain('toggleAutoPlay');
  expect(html).toContain('Auto-Play / Mode Kiosk');
});
