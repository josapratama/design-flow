import type { DesignProject } from "../types";

export interface SlideHealthIssue {
  slideIndex: number;
  slideTitle: string;
  elementId?: string;
  kind: "out-of-bounds" | "empty-text" | "invalid-image";
  message: string;
}

export function checkDeckHealth(project: DesignProject): SlideHealthIssue[] {
  const issues: SlideHealthIssue[] = [];

  project.slides.forEach((slide, slideIndex) => {
    const slideTitle = slide.title || `Slide ${slideIndex + 1}`;
    const width = slide.width || 1920;
    const height = slide.height || 1080;

    for (const el of slide.elements) {
      if (el.hidden) continue;

      if (
        el.x + el.width < 0 ||
        el.y + el.height < 0 ||
        el.x > width ||
        el.y > height
      ) {
        issues.push({
          slideIndex,
          slideTitle,
          elementId: el.id,
          kind: "out-of-bounds",
          message: `Slide ${slideIndex + 1} (${slideTitle}): elemen "${el.name || el.type}" berada di luar batas kanvas.`,
        });
      }

      if (
        (el.type === "text" || el.type === "heading") &&
        (!el.content || !el.content.trim())
      ) {
        issues.push({
          slideIndex,
          slideTitle,
          elementId: el.id,
          kind: "empty-text",
          message: `Slide ${slideIndex + 1} (${slideTitle}): elemen teks "${el.name || el.id}" masih kosong.`,
        });
      }

      if (el.type === "image") {
        const url = (el.imageUrl || "").trim();
        if (
          !url ||
          /^(?:javascript|vbscript):/i.test(url)
        ) {
          issues.push({
            slideIndex,
            slideTitle,
            elementId: el.id,
            kind: "invalid-image",
            message: `Slide ${slideIndex + 1} (${slideTitle}): gambar "${el.name || el.id}" tidak memiliki URL valid.`,
          });
        }
      }
    }
  });

  return issues;
}
