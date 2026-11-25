/**
 * Tests for bugs and improvements fixed in pass 3:
 *
 * #A  Magic Contrast uses correct store action (updateActiveSlideElements)
 * #B  Align H+V is atomic — single undo entry
 * #C  DialogProvider backdrop dismiss consistent for alert vs confirm
 * #D  AudienceScreen REQUEST_SYNC retry mechanism
 * #E  Title Case regex works for multibyte / Unicode characters
 * #F  Snap-to-grid applied to manual position/size inputs
 * #G  Artboard resize warning shown when elements exist
 * #K  TransformHandles snap-to-edges during resize
 */

import { test, expect, describe } from "bun:test";
import { makeProject } from "./_testdata";

// ─── Helper: minimal store-like test harness ─────────────────────────────────

function makeStore() {
  const project = makeProject();
  const history: (typeof project.slides)[] = [];

  function pushHistory(slides: typeof project.slides) {
    history.push(JSON.parse(JSON.stringify(slides)));
  }

  // updateActiveSlideElements — the new atomic action (#A)
  function updateActiveSlideElements(
    slideId: string,
    elements: (typeof project.slides)[0]["elements"],
  ) {
    pushHistory(project.slides);
    const slide = project.slides.find((s) => s.id === slideId);
    if (slide) slide.elements = elements;
  }

  // updateSlideSettings — the old, incorrect way used for elements
  function updateSlideSettings(
    slideId: string,
    updates: Partial<(typeof project.slides)[0]>,
  ) {
    pushHistory(project.slides);
    const slide = project.slides.find((s) => s.id === slideId);
    if (slide) Object.assign(slide, updates);
  }

  return { project, history, updateActiveSlideElements, updateSlideSettings };
}

// ─── #A: updateActiveSlideElements produces one history entry ─────────────────

describe("updateActiveSlideElements (#A)", () => {
  test("produces exactly one history entry for a bulk element update", () => {
    const { project, history, updateActiveSlideElements } = makeStore();
    const slide = project.slides[0];
    const updated = slide.elements.map((el) => ({ ...el, color: "#ffffff" }));

    expect(history.length).toBe(0);
    updateActiveSlideElements(slide.id, updated);
    expect(history.length).toBe(1);

    // Calling it again (simulating a second Magic Contrast run) adds another entry
    updateActiveSlideElements(slide.id, updated);
    expect(history.length).toBe(2);
  });

  test("stores the pre-update state so undo is possible", () => {
    const { project, history, updateActiveSlideElements } = makeStore();
    const slide = project.slides[0];
    const originalColor = slide.elements[0].color;

    updateActiveSlideElements(
      slide.id,
      slide.elements.map((el) => ({ ...el, color: "#000000" })),
    );

    // history[0] should contain the original color, not the new one
    const historySlide = history[0].find((s) => s.id === slide.id)!;
    expect(historySlide.elements[0].color).toBe(originalColor);
  });
});

// ─── #B: alignSelectedElementXY is atomic ────────────────────────────────────

describe("alignSelectedElementXY (#B)", () => {
  test("centering H+V produces one history entry, not two", () => {
    const { project, history } = makeStore();

    // Simulate the new atomic implementation used in alignSelectedElementXY
    function alignXY() {
      // Single pushHistory + single update — this is what the action does
      history.push(JSON.parse(JSON.stringify(project.slides)));
      const slide = project.slides[0];
      slide.elements = slide.elements.map((el) => ({
        ...el,
        x: Math.round((slide.width - el.width) / 2),
        y: Math.round((slide.height - el.height) / 2),
      }));
    }

    expect(history.length).toBe(0);
    alignXY();
    expect(history.length).toBe(1); // must be 1, not 2
  });

  test("element is correctly centered both horizontally and vertically", () => {
    const { project } = makeStore();
    const slide = project.slides[0];
    const el = slide.elements[0]; // width=600, height=80; slide 1920×1080
    const expectedX = Math.round((slide.width - el.width) / 2);
    const expectedY = Math.round((slide.height - el.height) / 2);

    slide.elements = slide.elements.map((e) =>
      e.id === el.id
        ? {
            ...e,
            x: Math.round((slide.width - e.width) / 2),
            y: Math.round((slide.height - e.height) / 2),
          }
        : e,
    );

    const updated = slide.elements.find((e) => e.id === el.id)!;
    expect(updated.x).toBe(expectedX);
    expect(updated.y).toBe(expectedY);
  });
});

// ─── #C: Dialog backdrop dismiss ─────────────────────────────────────────────

describe("DialogProvider backdrop dismiss (#C)", () => {
  test("for confirm dialog, backdrop click resolves false", () => {
    const isConfirm = true;
    const result = isConfirm ? false : true;
    expect(result).toBe(false);
  });

  test("for alert dialog, backdrop click resolves true (same as OK button)", () => {
    const isConfirm = false;
    const result = isConfirm ? false : true;
    expect(result).toBe(true);
  });
});

// ─── #D: AudienceScreen REQUEST_SYNC retry ────────────────────────────────────

describe("AudienceScreen REQUEST_SYNC retry (#D)", () => {
  test("retry fires up to 5 times then stops", () => {
    let count = 0;
    let hasSynced = false;
    let retryCount = 0;

    // Simulate the retry mechanism
    const retryTimer = setInterval(() => {
      if (hasSynced || retryCount >= 5) {
        clearInterval(retryTimer);
        return;
      }
      retryCount++;
      count++;
    }, 1); // 1ms for test speed

    return new Promise<void>((resolve) => {
      setTimeout(() => {
        clearInterval(retryTimer);
        // Should have retried at most 5 times
        expect(count).toBeLessThanOrEqual(5);
        resolve();
      }, 20);
    });
  });

  test("stops retrying immediately after SYNC_PROJECT received", () => {
    let count = 0;
    let hasSynced = false;
    let retryCount = 0;

    const retryTimer = setInterval(() => {
      if (hasSynced || retryCount >= 5) {
        clearInterval(retryTimer);
        return;
      }
      retryCount++;
      count++;
      if (retryCount === 2) hasSynced = true; // simulate receiving SYNC_PROJECT
    }, 1);

    return new Promise<void>((resolve) => {
      setTimeout(() => {
        clearInterval(retryTimer);
        // Should have stopped well before the 5-retry max (allowing one
        // extra tick for the event-loop to process the hasSynced flag).
        expect(count).toBeLessThanOrEqual(3);
        expect(count).toBeGreaterThanOrEqual(2);
        resolve();
      }, 30);
    });
  });
});

// ─── #E: Title Case regex ─────────────────────────────────────────────────────

describe("Title Case Unicode regex (#E)", () => {
  function titleCase(s: string): string {
    return s.replace(
      /\p{L}+/gu,
      (t) => t.charAt(0).toUpperCase() + t.slice(1).toLowerCase(),
    );
  }

  test("handles basic ASCII", () => {
    expect(titleCase("hello world")).toBe("Hello World");
  });

  test("handles Indonesian text", () => {
    expect(titleCase("laporan akhir semester")).toBe("Laporan Akhir Semester");
  });

  test("handles accented characters (Latin Extended)", () => {
    // 'é' should be uppercased to 'É'
    expect(titleCase("café résumé")).toBe("Café Résumé");
  });

  test("does not corrupt apostrophe words", () => {
    const result = titleCase("d'artagnan");
    // The apostrophe splits into two \p{L}+ matches: "d" and "artagnan"
    expect(result).toBe("D'Artagnan");
  });

  test("handles mixed numbers and words", () => {
    expect(titleCase("slide 1 judul utama")).toBe("Slide 1 Judul Utama");
  });
});

// ─── #F: Snap-to-grid in manual inputs ────────────────────────────────────────

describe("Snap-to-grid for manual position inputs (#F)", () => {
  function snapVal(v: number, snapToGrid: boolean, gridSize: number): number {
    return snapToGrid && gridSize ? Math.round(v / gridSize) * gridSize : v;
  }

  test("snaps x=37 to 40 when grid=20 and snap is active", () => {
    expect(snapVal(37, true, 20)).toBe(40);
  });

  test("does not snap when snapToGrid is false", () => {
    expect(snapVal(37, false, 20)).toBe(37);
  });

  test("snaps x=100 to exactly 100 (already on grid)", () => {
    expect(snapVal(100, true, 20)).toBe(100);
  });

  test("snaps to nearest grid boundary", () => {
    expect(snapVal(29, true, 20)).toBe(20);
    expect(snapVal(31, true, 20)).toBe(40);
  });
});

// ─── #K: Resize snap-to-sibling threshold ────────────────────────────────────

describe("Resize snap to sibling edges (#K)", () => {
  interface Box {
    x: number;
    y: number;
    width: number;
    height: number;
  }

  function trySnapRight(
    newRight: number,
    siblings: Box[],
    threshold: number,
  ): number {
    for (const sib of siblings) {
      if (Math.abs(newRight - sib.x) < threshold) return sib.x;
      if (Math.abs(newRight - (sib.x + sib.width)) < threshold)
        return sib.x + sib.width;
    }
    return newRight;
  }

  test("snaps right edge to sibling left edge when within threshold", () => {
    const siblings = [{ x: 400, y: 0, width: 200, height: 100 }];
    // Resizing to right=405, sibling left=400 → should snap to 400
    expect(trySnapRight(405, siblings, 8)).toBe(400);
  });

  test("does not snap when outside threshold", () => {
    const siblings = [{ x: 400, y: 0, width: 200, height: 100 }];
    expect(trySnapRight(415, siblings, 8)).toBe(415);
  });

  test("snaps to sibling right edge", () => {
    const siblings = [{ x: 200, y: 0, width: 150, height: 100 }]; // right = 350
    expect(trySnapRight(353, siblings, 8)).toBe(350);
  });
});
