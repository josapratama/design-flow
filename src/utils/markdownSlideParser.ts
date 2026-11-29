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
    const rawSection = rawSlideSections[sIdx];

    // Extract speaker notes if present: <!-- notes ... -->
    let slideNotes: string | undefined = undefined;
    const notesMatch = rawSection.match(/<!--\s*notes?\s*\n?([\s\S]*?)-->/i);
    if (notesMatch) {
      slideNotes = notesMatch[1].trim();
    }
    const section = rawSection.replace(/<!--\s*notes?\s*\n?[\s\S]*?-->/gi, "").trim();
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

      const isList = joined.split("\n").some((l) => /^\s*(\d+\.|[-*+])\s+/.test(l));
      const hasNumberedList = joined.split("\n").some((l) => /^\s*\d+\.\s+/.test(l));

      elements.push({
        id: genElementId(),
        type: "text",
        name: hasNumberedList ? "Daftar Berurutan" : isList ? "Daftar Poin" : "Konten Teks",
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

      // Image: ![alt](url)
      const imgMatch = trimmed.match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
      if (imgMatch) {
        flushTextBuffer();
        const altText = imgMatch[1] || "Gambar";
        const imgUrl = imgMatch[2];
        elements.push({
          id: genElementId(),
          type: "image",
          name: altText,
          imageUrl: imgUrl,
          x: 180,
          y: cursorY,
          width: 800,
          height: 450,
          borderRadius: 16,
          zIndex: elements.length + 1,
        });
        cursorY += 480;
        i++;
        continue;
      }

      // Metric Card: - **Value** — Subtitle [Badge]
      const metricMatch = trimmed.match(/^-\s*\*\*([^*]+)\*\*\s*—\s*([^[]+?)(?:\s*\[([^\]]+)\])?$/);
      if (metricMatch) {
        flushTextBuffer();
        const val = metricMatch[1].trim();
        const sub = metricMatch[2].trim();
        const badge = metricMatch[3]?.trim();
        elements.push({
          id: genElementId(),
          type: "metric-card",
          name: sub || "Metric",
          content: val,
          subTitle: sub,
          badgeText: badge,
          x: 180,
          y: cursorY,
          width: 480,
          height: 180,
          fill: "#1e293b",
          stroke: "#334155",
          strokeWidth: 1,
          zIndex: elements.length + 1,
        });
        cursorY += 210;
        i++;
        continue;
      }

      // Regular text / bullet points / ordered lists
      if (trimmed.length > 0) {
        textBuffer.push(line);
      } else {
        const nextNonEmpty = lines.slice(i + 1).find((l) => l.trim().length > 0);
        const bufferHasList = textBuffer.some((l) => /^\s*(\d+\.|[-*+])\s+/.test(l));
        const nextIsListContinuation =
          nextNonEmpty &&
          (/^\s*(\d+\.|[-*+])\s+/.test(nextNonEmpty) || /^\s{2,}/.test(nextNonEmpty));

        if (bufferHasList && nextIsListContinuation) {
          textBuffer.push("");
        } else {
          flushTextBuffer();
        }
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
      notes: slideNotes,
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

/**
 * Converts a DesignProject back into a structured Markdown / Slidev presentation deck.
 * Supports:
 * - YAML Frontmatter (`---` title, totalSlides, theme)
 * - `---` slide separator between slides
 * - Heading elements `#` and `##`
 * - Paragraphs and lists
 * - Blockquotes `> quote`
 * - Code fences ```lang ... ```
 * - Image references `![alt](url)`
 * - Key metric cards, badges, and buttons
 * - Speaker notes as `<!-- notes ... -->`
 */
export function exportProjectToMarkdown(project: DesignProject): string {
  const parts: string[] = [];

  // Frontmatter
  parts.push("---");
  parts.push(`title: "${(project.title || "Presentasi").replace(/"/g, '\\"')}"`);
  parts.push(`totalSlides: ${project.slides.length}`);
  parts.push("theme: default");
  parts.push("---");
  parts.push("");

  project.slides.forEach((slide, idx) => {
    if (idx > 0) {
      parts.push("---");
      parts.push("");
    }

    const elements = [...(slide.elements || [])].sort((a, b) => {
      if (Math.abs(a.y - b.y) > 15) return a.y - b.y;
      return a.x - b.x;
    });

    let hasH1 = false;

    // Slide Title if explicit
    if (slide.title && !elements.some((e) => e.type === "heading" && (e.fontSize || 32) >= 36)) {
      parts.push(`# ${slide.title}\n`);
      hasH1 = true;
    }

    elements.forEach((el) => {
      if (el.hidden) return;

      switch (el.type) {
        case "heading": {
          const content = (el.content || el.name || "Judul").trim();
          if (!hasH1 && (el.fontSize || 32) >= 36) {
            parts.push(`# ${content}\n`);
            hasH1 = true;
          } else {
            parts.push(`## ${content}\n`);
          }
          break;
        }

        case "text": {
          const text = (el.content || "").trim();
          if (text) {
            parts.push(`${text}\n`);
          }
          break;
        }

        case "quote": {
          const quote = (el.content || "").trim();
          if (quote) {
            parts.push(`> ${quote}`);
            if (el.subTitle) {
              parts.push(`> — *${el.subTitle.trim()}*`);
            }
            parts.push("");
          }
          break;
        }

        case "code-snippet": {
          const code = el.content || "// kode cuplikan";
          const rawSub = el.subTitle || "";
          const langMatch = rawSub.match(/\.(ts|js|py|html|css|json|jsx|tsx|sh)$/i);
          const lang = langMatch ? langMatch[1] : "typescript";
          parts.push(`\`\`\`${lang}\n${code}\n\`\`\`\n`);
          break;
        }

        case "image": {
          if (el.imageUrl) {
            parts.push(`![${el.name || "Gambar"}](${el.imageUrl})\n`);
          }
          break;
        }

        case "metric-card": {
          const val = el.content || "0";
          const sub = el.subTitle || el.name || "";
          const badge = el.badgeText ? ` [${el.badgeText}]` : "";
          parts.push(`- **${val}** — ${sub}${badge}\n`);
          break;
        }

        case "button": {
          const label = el.content || "Tombol";
          const link = el.linkToSlideId ? ` (#slide-${el.linkToSlideId})` : "";
          parts.push(`[${label}]${link}\n`);
          break;
        }

        case "badge-shape": {
          const badge = el.content || el.badgeText || "Badge";
          parts.push(`\`[ ${badge} ]\`\n`);
          break;
        }

        default: {
          if (el.content && el.content.trim()) {
            parts.push(`${el.content.trim()}\n`);
          }
          break;
        }
      }
    });

    if (slide.notes && slide.notes.trim()) {
      parts.push(`<!-- notes\n${slide.notes.trim()}\n-->\n`);
    }
  });

  return parts.join("\n").trim() + "\n";
}
