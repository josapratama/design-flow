import { Slide, DesignProject, DesignElement } from "../types";

/**
 * Transforms plain ASCII quotes, hyphens, dots, and symbols into professional typographic equivalents.
 */
export function beautifyText(text: string): string {
  if (!text || typeof text !== "string") return text;

  let res = text;

  // 1. Triple dots (...) -> typographic ellipsis (…)
  res = res.replace(/\.{3}/g, "…");

  // 2. Double hyphens (--) or spaced hyphens ( - ) -> em-dash (—)
  res = res.replace(/--/g, "—");
  res = res.replace(/\s+-\s+/g, " — ");

  // 3. Common symbols: (c) -> ©, (r) -> ®, (tm) -> ™
  res = res.replace(/\((c|C)\)/g, "©");
  res = res.replace(/\((r|R)\)/g, "®");
  res = res.replace(/\((tm|TM)\)/g, "™");

  // 4. Common vulgar fractions
  res = res.replace(/\b1\/2\b/g, "½");
  res = res.replace(/\b1\/4\b/g, "¼");
  res = res.replace(/\b3\/4\b/g, "¾");
  res = res.replace(/\b1\/3\b/g, "⅓");
  res = res.replace(/\b2\/3\b/g, "⅔");

  // 4b. Dimensions multiplication (e.g. 1920x1080 -> 1920 × 1080)
  res = res.replace(/\b(\d+)\s*[xX]\s*(\d+)\b/g, "$1 × $2");

  // 4c. Simple arrows: -> to →, <- to ←
  res = res.replace(/->/g, "→");
  res = res.replace(/<-/g, "←");

  // 4d. Cleanup multiple spaces (except newlines)
  res = res.replace(/[ \t]{2,}/g, " ");

  // 5. Smart curly double quotes ("..." -> “...”)
  // Opening quote: after whitespace, start of line, or open parenthesis/bracket
  res = res.replace(/(^|[\s([{\-—])"([^\s"])/g, "$1“$2");
  // Closing quote: after a non-space character
  res = res.replace(/([^\s"])"/g, "$1”");

  // 6. Smart curly single quotes / apostrophes ('...' -> ‘...’, it's -> it’s)
  // Apostrophes inside words (e.g. it's, don't, Jum'at)
  res = res.replace(/([a-zA-Z\u00C0-\u024F])'([a-zA-Z\u00C0-\u024F])/g, "$1’$2");
  // Opening single quote
  res = res.replace(/(^|[\s([{\-—])'([^\s'])/g, "$1‘$2");
  // Closing single quote
  res = res.replace(/([^\s'])'/g, "$1’");

  return res;
}

/**
 * Beautifies all typography on a single slide.
 */
export function beautifySlideTypography(slide: Slide): {
  slide: Slide;
  changedCount: number;
} {
  let changedCount = 0;

  const elements = slide.elements.map((el) => {
    let hasChanged = false;
    const updated: DesignElement = { ...el };

    if (updated.content && typeof updated.content === "string") {
      const formatted = beautifyText(updated.content);
      if (formatted !== updated.content) {
        updated.content = formatted;
        hasChanged = true;
      }
    }

    if (updated.subTitle && typeof updated.subTitle === "string") {
      const formatted = beautifyText(updated.subTitle);
      if (formatted !== updated.subTitle) {
        updated.subTitle = formatted;
        hasChanged = true;
      }
    }

    if (updated.badgeText && typeof updated.badgeText === "string") {
      const formatted = beautifyText(updated.badgeText);
      if (formatted !== updated.badgeText) {
        updated.badgeText = formatted;
        hasChanged = true;
      }
    }

    if (hasChanged) {
      changedCount++;
      return updated;
    }
    return el;
  });

  let notes = slide.notes;
  if (notes && typeof notes === "string") {
    const formattedNotes = beautifyText(notes);
    if (formattedNotes !== notes) {
      notes = formattedNotes;
      changedCount++;
    }
  }

  let title = slide.title;
  if (title && typeof title === "string") {
    const formattedTitle = beautifyText(title);
    if (formattedTitle !== title) {
      title = formattedTitle;
      changedCount++;
    }
  }

  return {
    slide: {
      ...slide,
      title,
      notes,
      elements,
    },
    changedCount,
  };
}

/**
 * Beautifies typography across all slides in a project.
 */
export function beautifyProjectTypography(project: DesignProject): {
  project: DesignProject;
  totalChanged: number;
} {
  let totalChanged = 0;

  const slides = project.slides.map((s) => {
    const { slide: fixed, changedCount } = beautifySlideTypography(s);
    totalChanged += changedCount;
    return fixed;
  });

  return {
    project: {
      ...project,
      slides,
    },
    totalChanged,
  };
}
