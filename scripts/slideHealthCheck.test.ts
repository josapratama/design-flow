import { describe, expect, it } from "bun:test";
import { checkDeckHealth } from "../src/utils/slideHealthCheck";
import type { DesignProject } from "../src/types";

describe("Slide Health Check", () => {
  it("reports out-of-bounds, empty-text, and invalid-image issues", () => {
    const project: DesignProject = {
      id: "proj_health",
      title: "Health Test",
      mode: "presentation",
      activeSlideId: "s1",
      selectedElementIds: [],
      slides: [
        {
          id: "s1",
          title: "Intro",
          width: 1920,
          height: 1080,
          background: "#0f172a",
          elements: [
            {
              id: "el_ok",
              type: "text",
              name: "Judul",
              x: 100,
              y: 100,
              width: 400,
              height: 80,
              content: "Halo",
              zIndex: 1,
            },
            {
              id: "el_oob",
              type: "rect",
              name: "Kotak Luar",
              x: 2200,
              y: 100,
              width: 200,
              height: 200,
              zIndex: 2,
            },
            {
              id: "el_empty",
              type: "text",
              name: "Teks Kosong",
              x: 100,
              y: 250,
              width: 300,
              height: 60,
              content: "   ",
              zIndex: 3,
            },
            {
              id: "el_img",
              type: "image",
              name: "Gambar Rusak",
              x: 100,
              y: 400,
              width: 200,
              height: 200,
              imageUrl: "javascript:alert(1)",
              zIndex: 4,
            },
          ],
        },
      ],
    };

    const issues = checkDeckHealth(project);
    expect(issues.length).toBe(3);
    expect(issues.map((i) => i.kind)).toEqual([
      "out-of-bounds",
      "empty-text",
      "invalid-image",
    ]);
  });
});
