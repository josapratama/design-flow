import { DesignProject, Slide, DesignElement } from "../types";
import { genSlideId, genElementId, genProjectId } from "./id";

/**
 * Parses Markdown / Slidev formatted text into a DesignFlow project.
 * Supports:
 * - Frontmatter (`---` block at start) for project title and theme
 * - `---` slide separators
 * - `# Header` as slide title / heading element
 * - `## Subheader` as sub-heading
 * - `> Quote` as quote elements
 * - Code fences (```lang ... ```) as code snippets
 * - Paragraphs & bullet lists as text elements
 */
export function parseMarkdownToProject(markdownContent: string): DesignProject {
  const normalized = markdownContent.replace(/\r\n/g, "\n");

  let projectTitle = "Presentasi Markdown";
  let content = normalized;

  // Extract optional YAML frontmatter
  if (normalized.startsWith("---\n")) {
    const endFmIndex = normalized.indexOf("\n---\n", 4);
    if (endFmIndex !== -1) {
      const frontmatter = normalized.slice(4, endFmIndex);
      content = normalized.slice(endFmIndex + 5);

      const titleMatch = frontmatter.match(/title:\s*["']?([^"'\n]+)["']?/i);
      if (titleMatch) {
        projectTitle = titleMatch[1].trim();
      }
    }
  }

  // Split into raw slide sections by `---`
  const rawSlideSections = content
    .split(/\n---\n/)
    .map((s) => s.trim())
    .filter(Boolean);

  const slides: Slide[] = [];

  const defaultBackground = "linear-gradient(135deg, #090d16 0%, #1e1b4b 100%)";
  const slideWidth = 1920;
  const slideHeight = 1080;

  for (let sIdx = 0; sIdx < rawSlideSections.length; sIdx++) {
    const section = rawSlideSections[sIdx];
    const lines = section.split("\n");

    const elements: DesignElement[] = [];
    let slideTitle = `Slide ${sIdx + 1}`;
    let cursorY = 160;

    // Detect primary header
    const h1Idx = lines.findIndex((l) => /^#\s+/.test(l.trim()));
    if (h1Idx !== -1) {
      const rawTitle = lines[h1Idx].replace(/^#\s+/, "").trim();
      slideTitle = rawTitle;

      elements.push({
        id: genElementId(),
        type: "heading",
        name: "Judul Slide",
        x: 180,
        y: cursorY,
        width: 1560,
        height: 100,
        content: rawTitle,
        fontSize: 48,
        fontWeight: "bold",
        color: "#ffffff",
        textAlign: "left",
        zIndex: elements.length + 1,
      });

      cursorY += 130;
      lines.splice(h1Idx, 1);
    }

    // Process remaining content (paragraphs, quotes, code blocks)
    let textBuffer: string[] = [];

    const flushTextBuffer = () => {
      if (textBuffer.length === 0) return;
      const joined = textBuffer.join("\n").trim();
      textBuffer = [];
      if (!joined) return;

      const lineCount = joined.split("\n").length;
      const elHeight = Math.max(80, Math.min(480, lineCount * 36 + 40));

      elements.push({
        id: genElementId(),
        type: "text",
        name: "Konten Teks",
        x: 180,
        y: cursorY,
        width: 1560,
        height: elHeight,
        content: joined,
        fontSize: 24,
        fontWeight: "normal",
        color: "#cbd5e1",
        textAlign: "left",
        lineHeight: 1.45,
        zIndex: elements.length + 1,
      });

      cursorY += elHeight + 30;
    };

    let i = 0;
    while (i < lines.length) {
      const line = lines[i];
      const trimmed = line.trim();

      // Code Block
      if (trimmed.startsWith("```")) {
        flushTextBuffer();
        const lang = trimmed.slice(3).trim() || "typescript";
        const codeLines: string[] = [];
        i++;
        while (i < lines.length && !lines[i].trim().startsWith("```")) {
          codeLines.push(lines[i]);
          i++;
        }
        i++; // skip closing ```

        const codeHeight = Math.max(160, Math.min(420, codeLines.length * 28 + 80));
        elements.push({
          id: genElementId(),
          type: "code-snippet",
          name: "Cuplikan Kode",
          subTitle: `snippet.${lang === "ts" ? "ts" : lang === "py" ? "py" : "js"}`,
          x: 180,
          y: cursorY,
          width: 1100,
          height: codeHeight,
          content: codeLines.join("\n"),
          fill: "#0f172a",
          stroke: "#334155",
          strokeWidth: 1,
          zIndex: elements.length + 1,
        });

        cursorY += codeHeight + 30;
        continue;
      }

      // Quote Block
      if (trimmed.startsWith(">")) {
        flushTextBuffer();
        const quoteText = trimmed.replace(/^>\s*/, "");
        elements.push({
          id: genElementId(),
          type: "quote",
          name: "Kutipan",
          x: 180,
          y: cursorY,
          width: 1400,
          height: 110,
          content: quoteText,
          fontSize: 24,
          fontStyle: "italic",
          color: "#e2e8f0",
          stroke: "#6366f1",
          strokeWidth: 4,
          zIndex: elements.length + 1,
        });
        cursorY += 140;
        i++;
        continue;
      }

      // Secondary Heading
      if (trimmed.startsWith("## ")) {
        flushTextBuffer();
        const subHead = trimmed.replace(/^##\s+/, "");
        elements.push({
          id: genElementId(),
          type: "heading",
          name: "Sub Judul",
          x: 180,
          y: cursorY,
          width: 1400,
          height: 70,
          content: subHead,
          fontSize: 32,
          fontWeight: "semibold",
          color: "#a5b4fc",
          zIndex: elements.length + 1,
        });
        cursorY += 90;
        i++;
        continue;
      }

      // Regular text / bullet points
      if (trimmed.length > 0) {
        textBuffer.push(line);
      } else {
        flushTextBuffer();
      }

      i++;
    }

    flushTextBuffer();

    slides.push({
      id: genSlideId(),
      title: slideTitle,
      presetName: "Slide 16:9 (FHD)",
      width: slideWidth,
      height: slideHeight,
      background: defaultBackground,
      elements,
    });
  }

  // Fallback if empty
  if (slides.length === 0) {
    slides.push({
      id: genSlideId(),
      title: "Halaman Judul",
      presetName: "Slide 16:9 (FHD)",
      width: slideWidth,
      height: slideHeight,
      background: defaultBackground,
      elements: [
        {
          id: genElementId(),
          type: "heading",
          name: "Judul Utama",
          x: 180,
          y: 380,
          width: 1560,
          height: 120,
          content: projectTitle,
          fontSize: 56,
          fontWeight: "bold",
          color: "#ffffff",
          textAlign: "center",
          zIndex: 1,
        },
      ],
    });
  }

  return {
    id: genProjectId(),
    title: projectTitle,
    mode: "slide",
    slides,
    activeSlideId: slides[0].id,
    selectedElementIds: [],
    scale: 0.45,
    panX: 0,
    panY: 0,
    showGrid: false,
    snapToGrid: true,
    gridSize: 20,
  };
}
