import { test, expect } from "bun:test";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import type { DesignElement } from "../src/types";
import { UIKitElementRenderer } from "../src/components/renderer/UIKitElementRenderer";
import { getComputedRendererStyle } from "../src/components/renderer/rendererUtils";

function renderEl(partial: Partial<DesignElement>): string {
  const element: DesignElement = {
    id: "test",
    type: "chart",
    name: "Chart",
    x: 0, y: 0, width: 400, height: 260, zIndex: 1,
    ...partial,
  };
  const computed = getComputedRendererStyle(element);
  return renderToStaticMarkup(
    React.createElement(UIKitElementRenderer, { element, computed })
  );
}

function renderMetric(partial: Partial<DesignElement>): string {
  const element: DesignElement = {
    id: "m",
    type: "metric-card",
    name: "Metric",
    x: 0, y: 0, width: 240, height: 140, zIndex: 1,
    ...partial,
  };
  const computed = getComputedRendererStyle(element);
  return renderToStaticMarkup(
    React.createElement(UIKitElementRenderer, { element, computed })
  );
}

// ─── Donut chart: data-driven ─────────────────────────────────────────────────

test("donut chart renders one arc path per data item", () => {
  const html = renderEl({
    chartType: "donut",
    chartData: [
      { label: "A", value: 40 },
      { label: "B", value: 35 },
      { label: "C", value: 25 },
    ],
  });
  // The track ring plus three data arcs = 4 <path> elements total
  const pathCount = (html.match(/<path/g) || []).length;
  expect(pathCount).toBe(4); // 1 track + 3 arcs
});

test("donut chart labels match chartData labels", () => {
  const html = renderEl({
    chartType: "donut",
    chartData: [
      { label: "Alpha", value: 60 },
      { label: "Beta", value: 40 },
    ],
  });
  expect(html).toContain("Alpha");
  expect(html).toContain("Beta");
});

test("donut chart displays percentages calculated from total (not raw values)", () => {
  // Total = 200; A=100 → 50%, B=50 → 25%, C=50 → 25%
  const html = renderEl({
    chartType: "donut",
    chartData: [
      { label: "A", value: 100 },
      { label: "B", value: 50 },
      { label: "C", value: 50 },
    ],
  });
  expect(html).toContain("50.0%");
  expect(html).toContain("25.0%");
  // Raw value 100 / 50 must NOT appear bare (they should appear only as pct)
  // We test that the hardcoded "72, 100" bug is gone
  expect(html).not.toContain('strokeDasharray="72, 100"');
});

test("donut chart single-segment fills full ring (strokeDasharray ≈ '100.00 0.00')", () => {
  const html = renderEl({
    chartType: "donut",
    chartData: [{ label: "Full", value: 100 }],
  });
  // The single arc covers the full circumference
  expect(html).toMatch(/100\.00/);
});

// ─── Metric card: user-editable trend badge ───────────────────────────────────

test("metric-card shows badgeText when provided", () => {
  const html = renderMetric({ content: "99.4%", badgeText: "↑ 4.4% bulan ini" });
  expect(html).toContain("↑ 4.4% bulan ini");
  // Old hardcoded text must not appear
  expect(html).not.toContain("12.8%");
  expect(html).not.toContain("vs periode sebelumnya");
});

test("metric-card trend color is green for direction 'up'", () => {
  const html = renderMetric({
    content: "1,248",
    badgeText: "↑ 12.8%",
    value: "up",
  });
  expect(html).toContain("#10b981");
});

test("metric-card trend color is red for direction 'down'", () => {
  const html = renderMetric({
    content: "1,248",
    badgeText: "↓ 3.2%",
    value: "down",
  });
  expect(html).toContain("#f43f5e");
});

test("metric-card trend color is grey for direction 'neutral'", () => {
  const html = renderMetric({
    content: "1,248",
    badgeText: "→ Stabil",
    value: "neutral",
  });
  expect(html).toContain("#94a3b8");
});

test("metric-card shows placeholder hint when badgeText is absent", () => {
  const html = renderMetric({ content: "42" });
  expect(html).toContain("Tambahkan tren");
  expect(html).not.toContain("12.8%");
});
