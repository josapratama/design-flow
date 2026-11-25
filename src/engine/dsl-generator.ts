import { DesignProject } from "../types";

/**
 * Serializes a DesignProject or a single Slide into human-readable DesignFlow DSL.
 */
export function generateDesignDSL(project: DesignProject): string {
  const lines: string[] = [];

  lines.push(
    `@design title="${escapeString(project.title)}" mode="${project.mode}"`,
  );
  lines.push("");

  project.slides.forEach((slide, index) => {
    lines.push(`// --- Slide / Artboard ${index + 1}: ${slide.title} ---`);
    lines.push(`artboard "${escapeString(slide.title)}" {`);
    if (/^[a-zA-Z0-9_-]+$/.test(slide.id)) lines.push(`  id: "${slide.id}"`);
    lines.push(`  size: [${slide.width}, ${slide.height}]`);
    lines.push(`  preset: "${slide.presetName}"`);
    lines.push(`  background: "${slide.background}"`);
    if (slide.wallpaper) {
      lines.push(`  wallpaper: "${escapeString(slide.wallpaper)}"`);
    }
    if (slide.wallpaperOverlay !== undefined && slide.wallpaperOverlay > 0) {
      lines.push(`  wallpaperOverlay: ${slide.wallpaperOverlay}`);
    }
    if (slide.wallpaperBlur !== undefined && slide.wallpaperBlur > 0) {
      lines.push(`  wallpaperBlur: ${slide.wallpaperBlur}`);
    }
    if (slide.transition && slide.transition !== "none") {
      lines.push(`  transition: "${slide.transition}"`);
    }
    if (slide.transitionDuration !== undefined) {
      lines.push(`  transitionDuration: ${slide.transitionDuration}`);
    }
    if (slide.notes && slide.notes.trim()) {
      lines.push(`  notes: "${escapeString(slide.notes)}"`);
    }
    lines.push("");

    slide.elements.forEach((el) => {
      lines.push(`  ${el.type} ${sanitizeIdentifier(el.name || el.id)} {`);
      if (/^[a-zA-Z0-9_-]+$/.test(el.id)) lines.push(`    id: "${el.id}"`);
      lines.push(`    position: [${Math.round(el.x)}, ${Math.round(el.y)}]`);
      lines.push(
        `    size: [${Math.round(el.width)}, ${Math.round(el.height)}]`,
      );
      if (el.zIndex !== undefined) lines.push(`    zIndex: ${el.zIndex}`);
      if (el.rotation) lines.push(`    rotation: ${el.rotation}`);
      if (el.opacity !== undefined && el.opacity < 1)
        lines.push(`    opacity: ${el.opacity}`);
      if (el.locked) lines.push(`    locked: true`);
      if (el.hidden) lines.push(`    hidden: true`);
      if (el.flipX) lines.push(`    flipX: true`);
      if (el.flipY) lines.push(`    flipY: true`);
      if (el.groupId) lines.push(`    groupId: "${escapeString(el.groupId)}"`);
      if (el.chartType) lines.push(`    chartType: "${el.chartType}"`);
      if (el.chartData && el.chartData.length > 0) {
        lines.push(`    chartData: ${JSON.stringify(el.chartData)}`);
      }

      // Content & Typography
      if (el.content !== undefined)
        lines.push(`    content: "${escapeString(el.content)}"`);
      if (el.fontFamily && el.fontFamily !== "sans")
        lines.push(`    fontFamily: "${el.fontFamily}"`);
      if (el.fontSize) lines.push(`    fontSize: ${el.fontSize}`);
      if (el.fontWeight && el.fontWeight !== "normal")
        lines.push(`    fontWeight: "${el.fontWeight}"`);
      if (el.fontStyle && el.fontStyle !== "normal")
        lines.push(`    fontStyle: "${el.fontStyle}"`);
      if (el.textDecoration && el.textDecoration !== "none")
        lines.push(`    textDecoration: "${el.textDecoration}"`);
      if (el.textTransform && el.textTransform !== "none")
        lines.push(`    textTransform: "${el.textTransform}"`);
      if (el.textAlign && el.textAlign !== "left")
        lines.push(`    textAlign: "${el.textAlign}"`);
      if (el.letterSpacing !== undefined && el.letterSpacing !== 0)
        lines.push(`    letterSpacing: ${el.letterSpacing}`);
      if (el.lineHeight !== undefined)
        lines.push(`    lineHeight: ${el.lineHeight}`);
      if (el.color) lines.push(`    color: "${el.color}"`);

      // Styling
      if (el.fill) lines.push(`    fill: "${el.fill}"`);
      if (el.stroke) lines.push(`    stroke: "${el.stroke}"`);
      if (el.strokeWidth) lines.push(`    strokeWidth: ${el.strokeWidth}`);
      if (el.strokeDash && el.strokeDash !== "solid")
        lines.push(`    strokeDash: "${el.strokeDash}"`);
      if (el.borderRadius) lines.push(`    borderRadius: ${el.borderRadius}`);
      if (el.shadow && el.shadow !== "none")
        lines.push(`    shadow: "${el.shadow}"`);

      // Media & UI components
      if (el.imageUrl)
        lines.push(`    imageUrl: "${escapeString(el.imageUrl)}"`);
      if (el.variant) lines.push(`    variant: "${el.variant}"`);
      if (el.placeholder)
        lines.push(`    placeholder: "${escapeString(el.placeholder)}"`);
      if (el.value !== undefined)
        lines.push(`    value: "${escapeString(el.value)}"`);
      if (el.iconName) lines.push(`    iconName: "${el.iconName}"`);
      if (el.subTitle)
        lines.push(`    subTitle: "${escapeString(el.subTitle)}"`);
      if (el.badgeText)
        lines.push(`    badgeText: "${escapeString(el.badgeText)}"`);
      if (el.linkToSlideId)
        lines.push(`    linkToSlideId: "${escapeString(el.linkToSlideId)}"`);
      if (el.animation && el.animation !== "none")
        lines.push(`    animation: "${el.animation}"`);
      if (el.animationDuration !== undefined)
        lines.push(`    animationDuration: ${el.animationDuration}`);
      if (el.animationDelay !== undefined)
        lines.push(`    animationDelay: ${el.animationDelay}`);

      lines.push("  }");
      lines.push("");
    });

    lines.push("}");
    lines.push("");
  });

  return lines.join("\n");
}

function escapeString(str: string): string {
  return str.replace(/\\/g, "\\\\").replace(/"/g, '\\"').replace(/\n/g, "\\n");
}

function sanitizeIdentifier(name: string): string {
  return name.replace(/[^a-zA-Z0-9_]/g, "_").toLowerCase() || "el";
}
