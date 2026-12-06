import { describe, expect, it } from "bun:test";
import { parseSvgToDesignElements } from "../src/utils/svgImporter";
import { createCollabComment, createCollabReply } from "../src/utils/collabComments";
import { sanitizeSvg } from "../server/routes/upload";

describe("SVG Importer", () => {
  it("converts SVG primitives into editable DesignElements", () => {
    const svg = `
      <svg width="400" height="200">
        <rect x="10" y="20" width="120" height="60" rx="8" fill="#4f46e5" />
        <circle cx="200" cy="80" r="30" fill="#10b981" />
        <line x1="10" y1="150" x2="210" y2="150" stroke="#ffffff" stroke-width="3" />
        <text x="20" y="55" font-size="20" fill="#ffffff">Hello SVG</text>
      </svg>
    `;
    const elements = parseSvgToDesignElements(svg, 100, 100);
    expect(elements.length).toBe(4);
    expect(elements[0].type).toBe("rect");
    expect(elements[0].fill).toBe("#4f46e5");
    expect(elements[0].borderRadius).toBe(8);
    expect(elements[1].type).toBe("circle");
    expect(elements[1].width).toBe(60);
    expect(elements[2].type).toBe("line");
    expect(elements[2].width).toBe(200);
    expect(elements[3].type).toBe("text");
    expect(elements[3].content).toBe("Hello SVG");
  });

  it("falls back to sanitized image data URI for complex path-only SVG and preserves outline fill", () => {
    const svg = `<svg viewBox="0 0 24 24" onload="alert(1)"><script>alert(1)</script><path d="M12 2L2 22h20z" /></svg>`;
    const elements = parseSvgToDesignElements(svg);
    expect(elements.length).toBe(1);
    expect(elements[0].type).toBe("image");
    expect(elements[0].imageUrl).toContain("data:image/svg+xml");
    const decoded = decodeURIComponent(elements[0].imageUrl!);
    expect(decoded.includes("<script")).toBe(false);
    expect(decoded.includes("onload=")).toBe(false);

    const outlineSvg = `<svg><rect x="0" y="0" width="50" height="50" fill="none" stroke="#ffffff" /></svg>`;
    const outlineEls = parseSvgToDesignElements(outlineSvg);
    expect(outlineEls[0].fill).toBe("transparent");
    expect(outlineEls[0].stroke).toBe("#ffffff");
  });
});

describe("Collaboration Comments", () => {
  it("creates unresolved comment records with defaults", () => {
    const c = createCollabComment({
      slideId: "slide_1",
      elementId: "el_1",
      x: -12.4,
      y: 245.7,
      author: "Josa",
      text: "Perbesar ukuran judul",
    });
    expect(c.id.startsWith("cmt_")).toBe(true);
    expect(c.resolved).toBe(false);
    expect(c.author).toBe("Josa");
    expect(c.elementId).toBe("el_1");
    expect(c.x).toBe(0);
    expect(c.y).toBe(246);
  });

  it("creates reply records and sanitizes unsafe SVG tags/URIs", () => {
    const r = createCollabReply("Andi", "Sudah diperbaiki");
    expect(r.id.startsWith("rpl_")).toBe(true);
    expect(r.author).toBe("Andi");
    expect(r.text).toBe("Sudah diperbaiki");

    const dirtySvg = `<svg><animate attributeName="href" to="javascript:alert(1)"/><iframe src="https://evil.test"></iframe><a href="data:text/html,<script>alert(1)</script>">x</a><a href="vbscript:msgbox(1)">y</a><rect style="fill:url(javascript:alert(1))" width="10" height="10"/></svg>`;
    const clean = sanitizeSvg(dirtySvg);
    expect(clean.includes("<animate")).toBe(false);
    expect(clean.includes("<iframe")).toBe(false);
    expect(clean.includes("data:text/html")).toBe(false);
    expect(clean.includes("vbscript:")).toBe(false);
    expect(clean.includes("javascript:")).toBe(false);
    expect(clean.includes("<rect")).toBe(true);
  });
});
