import { describe, it, expect, beforeEach, afterEach } from "bun:test";
import { disableTransitions } from "../src/theme/ThemeContext";

describe("Instant Zero-Delay Theme Switching Engine", () => {
  const originalDoc = (globalThis as any).document;
  const originalWin = (globalThis as any).window;

  afterEach(() => {
    (globalThis as any).document = originalDoc;
    (globalThis as any).window = originalWin;
  });

  it("handles environment gracefully when document is undefined (SSR / headless)", () => {
    (globalThis as any).document = undefined;
    const cleanup = disableTransitions();
    expect(typeof cleanup).toBe("function");
    cleanup();
  });

  it("injects a style element that locks transition to none during theme toggle in DOM", () => {
    const headChildren: any[] = [];
    const mockHead = {
      appendChild: (node: any) => {
        node.parentNode = mockHead;
        headChildren.push(node);
      },
      removeChild: (node: any) => {
        const idx = headChildren.indexOf(node);
        if (idx !== -1) headChildren.splice(idx, 1);
        node.parentNode = null;
      },
      querySelectorAll: (sel: string) => {
        return headChildren.filter(c => c.getAttribute?.("data-theme-transition-lock"));
      },
      querySelector: (sel: string) => {
        return headChildren.find(c => c.getAttribute?.("data-theme-transition-lock")) || null;
      },
    };

    const mockBody = {};

    const mockDocument = {
      head: mockHead,
      body: mockBody,
      createElement: (tag: string) => {
        const attrs: Record<string, string> = {};
        return {
          tagName: tag.toUpperCase(),
          parentNode: null as any,
          textContent: "",
          setAttribute: (k: string, v: string) => { attrs[k] = v; },
          getAttribute: (k: string) => attrs[k],
          appendChild: (textNode: any) => {
            if (typeof textNode === "string") textNode = { textContent: textNode };
            attrs.text = textNode.textContent;
          },
        };
      },
      createTextNode: (text: string) => ({ textContent: text }),
    };

    (globalThis as any).document = mockDocument;
    (globalThis as any).window = {
      getComputedStyle: () => ({}),
      requestAnimationFrame: (cb: () => void) => { cb(); return 1; },
    };
    (globalThis as any).requestAnimationFrame = (cb: () => void) => { cb(); return 1; };

    expect(mockHead.querySelector("style[data-theme-transition-lock]")).toBeNull();

    const cleanup = disableTransitions();

    const lockStyle = mockHead.querySelector("style[data-theme-transition-lock]");
    expect(lockStyle).not.toBeNull();
    expect(lockStyle?.getAttribute("data-theme-transition-lock")).toBe("true");

    // Invoke cleanup callback
    cleanup();

    // After animation frame cleanup, the style is detached
    expect(mockHead.querySelector("style[data-theme-transition-lock]")).toBeNull();
  });
});
