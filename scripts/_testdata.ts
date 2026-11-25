import type { DesignElement, DesignProject, Slide } from "../src/types";

/**
 * Shared minimal but representative DesignProject used by the script-level tests.
 * Uses stable, human-readable ids so round-trip assertions are easy to read.
 */
export function makeProject(): DesignProject {
  const slideAId = "slide_aaa_1";
  const slideBId = "slide_bbb_2";

  const heading: DesignElement = {
    id: "el_alpha_1",
    type: "heading",
    name: "Judul Utama",
    x: 120,
    y: 80,
    width: 600,
    height: 80,
    zIndex: 1,
    content: "Halo Dunia",
    fontSize: 48,
    fontWeight: "bold",
    color: "#ffffff",
  };

  const button: DesignElement = {
    id: "el_beta_2",
    type: "button",
    name: "CTA",
    x: 120,
    y: 200,
    width: 180,
    height: 48,
    zIndex: 2,
    content: "Mulai",
    fill: "#6366f1",
    color: "#ffffff",
    borderRadius: 12,
    // Slide-to-slide prototyping link (the feature that broke before ids were
    // round-tripped through the DSL).
    linkToSlideId: slideBId,
  };

  const slideA: Slide = {
    id: slideAId,
    title: "Pendahuluan",
    background: "#0f172a",
    elements: [heading, button],
    width: 1920,
    height: 1080,
    presetName: "Slide 16:9 (FHD)",
  };

  const slideB: Slide = {
    id: slideBId,
    title: "Penutup",
    background: "#0f172a",
    elements: [],
    width: 1920,
    height: 1080,
    presetName: "Slide 16:9 (FHD)",
  };

  return {
    id: "proj_test_1",
    title: "Tes Round Trip",
    mode: "slide",
    slides: [slideA, slideB],
    activeSlideId: slideAId,
    selectedElementIds: [],
    scale: 0.55,
    panX: 40,
    panY: 30,
    showGrid: true,
    snapToGrid: true,
    gridSize: 20,
    showRulers: true,
  };
}
