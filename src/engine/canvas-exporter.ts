import { toPng, toJpeg, toSvg, toCanvas, toBlob } from "html-to-image";
import jsPDF from "jspdf";
import { DesignProject } from "../types";

const exportFilter = (node: HTMLElement) => {
  if (
    node.classList &&
    (node.classList.contains("transform-handles") ||
      node.classList.contains("export-ignore"))
  ) {
    return false;
  }
  if (node.getAttribute && node.getAttribute("data-export-ignore") === "true") {
    return false;
  }
  return true;
};

/**
 * Helper to apply diagonal translucent watermark text across canvas
 */
export function applyWatermarkToCanvas(
  canvas: HTMLCanvasElement,
  watermarkText?: string,
): void {
  if (!watermarkText || !watermarkText.trim()) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  ctx.save();
  ctx.translate(canvas.width / 2, canvas.height / 2);
  ctx.rotate(-Math.PI / 6);
  const fontSize = Math.max(36, Math.round(canvas.width / 18));
  ctx.font = `bold ${fontSize}px sans-serif`;
  ctx.fillStyle = "rgba(148, 163, 184, 0.32)";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(watermarkText.trim().toUpperCase(), 0, 0);
  ctx.restore();
}

/**
 * Copies the active HTML artboard node directly to clipboard as PNG image.
 */
export async function copyArtboardToClipboard(
  element: HTMLElement,
  pixelRatio: number = 2,
  watermarkText?: string,
): Promise<boolean> {
  try {
    let blob: Blob | null = null;
    if (watermarkText && watermarkText.trim()) {
      const canvas = await toCanvas(element, { pixelRatio, filter: exportFilter });
      applyWatermarkToCanvas(canvas, watermarkText);
      blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/png"));
    } else {
      blob = await toBlob(element, {
        pixelRatio,
        filter: exportFilter,
      });
    }

    if (blob && navigator.clipboard && (navigator.clipboard as any).write) {
      await (navigator.clipboard as any).write([
        new ClipboardItem({ "image/png": blob }),
      ]);
      return true;
    }
  } catch (err) {
    console.warn("Gagal menyalin gambar artboard ke clipboard:", err);
  }
  return false;
}

/**
 * Exports the active HTML artboard node as PNG, JPEG, SVG or WebP image.
 */
export async function exportArtboardToImage(
  element: HTMLElement,
  format: "png" | "jpeg" | "svg" | "webp",
  fileName: string = "designflow-export",
  pixelRatio: number = 2,
  watermarkText?: string,
): Promise<void> {
  let dataUrl: string;

  const options = {
    quality: 0.98,
    pixelRatio, // 1x, 2x, or 3x resolution
    filter: exportFilter,
  };

  if (watermarkText && watermarkText.trim() && format !== "svg") {
    const canvas = await toCanvas(element, options);
    applyWatermarkToCanvas(canvas, watermarkText);
    if (format === "jpeg") {
      dataUrl = canvas.toDataURL("image/jpeg", 0.98);
    } else if (format === "webp") {
      dataUrl = canvas.toDataURL("image/webp", 0.95);
    } else {
      dataUrl = canvas.toDataURL("image/png");
    }
  } else if (format === "png") {
    dataUrl = await toPng(element, options);
  } else if (format === "jpeg") {
    dataUrl = await toJpeg(element, options);
  } else if (format === "webp") {
    const canvas = await toCanvas(element, options);
    dataUrl = canvas.toDataURL("image/webp", 0.95);
  } else {
    dataUrl = await toSvg(element, options);
  }

  const link = document.createElement("a");
  link.download = `${fileName}.${format}`;

  if (format === "svg" && typeof Blob !== "undefined" && typeof URL !== "undefined") {
    let svgContent = "";
    if (dataUrl.includes("base64,")) {
      svgContent = atob(dataUrl.split("base64,")[1]);
    } else if (dataUrl.includes(",")) {
      svgContent = decodeURIComponent(dataUrl.split(",")[1]);
    } else {
      svgContent = dataUrl;
    }
    const blob = new Blob([svgContent], { type: "image/svg+xml;charset=utf-8" });
    const objectUrl = URL.createObjectURL(blob);
    link.href = objectUrl;
    link.click();
    setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
    return;
  }

  link.href = dataUrl;
  link.click();
}

/**
 * Exports a single selected DesignElement as a standalone transparent PNG.
 */
export async function exportElementToPng(
  elementId: string,
  fileName: string = "elemen-desain",
  pixelRatio: number = 2,
): Promise<boolean> {
  try {
    const elNode = document.querySelector(
      `[data-element-id="${elementId}"]`,
    ) as HTMLElement;
    if (!elNode) return false;

    const dataUrl = await toPng(elNode, {
      pixelRatio,
      filter: exportFilter,
      backgroundColor: undefined,
    });

    const link = document.createElement("a");
    link.download = `${fileName}.png`;
    link.href = dataUrl;
    link.click();
    return true;
  } catch (err) {
    console.warn("Gagal mengekspor elemen ke PNG transparan:", err);
    return false;
  }
}

export interface ExportPdfOptions {
  quality?: "balanced" | "high" | "uncompressed";
  layout?: "presentation" | "handout";
}

/**
 * Exports all project slides into a single multi-page PDF document.
 */
export async function exportProjectToPDF(
  project: DesignProject,
  artboardElementsMap: Map<string, HTMLElement>,
  options?: ExportPdfOptions,
): Promise<void> {
  if (project.slides.length === 0) return;

  const layout = options?.layout || "presentation";
  const quality = options?.quality || "balanced";
  const jpegQuality = quality === "uncompressed" ? 0.99 : quality === "high" ? 0.95 : 0.90;
  const pixelRatio = quality === "uncompressed" ? 2.0 : quality === "high" ? 1.5 : 1.25;
  const shouldCompress = quality !== "uncompressed";

  if (layout === "handout") {
    const a4Width = 595.28;
    const a4Height = 841.89;
    const marginX = 40;
    const marginY = 36;
    const contentWidth = a4Width - marginX * 2;

    const pdf = new jsPDF({
      orientation: "portrait",
      unit: "pt",
      format: "a4",
      compress: shouldCompress,
    });

    let renderedCount = 0;

    for (let i = 0; i < project.slides.length; i++) {
      const slide = project.slides[i];
      const el = artboardElementsMap.get(slide.id);
      if (!el) continue;

      if (renderedCount > 0) {
        pdf.addPage("a4", "portrait");
      }
      renderedCount++;

      const imgData = await toJpeg(el, {
        quality: jpegQuality,
        pixelRatio,
        filter: exportFilter,
      });

      // Top Header
      pdf.setFont("helvetica", "bold");
      pdf.setFontSize(8);
      pdf.setTextColor(100, 116, 139);
      pdf.text(
        (project.title || "PRESENTASI").toUpperCase(),
        marginX,
        marginY + 6,
      );
      pdf.text(
        `SLIDE ${i + 1} / ${project.slides.length}`,
        a4Width - marginX,
        marginY + 6,
        { align: "right" },
      );

      // Divider rule
      pdf.setDrawColor(226, 232, 240);
      pdf.setLineWidth(0.75);
      pdf.line(marginX, marginY + 12, a4Width - marginX, marginY + 12);

      // Slide image preview
      const slideImgW = contentWidth;
      const slideImgH = slideImgW * (slide.height / slide.width);
      const slideImgY = marginY + 20;

      pdf.addImage(imgData, "JPEG", marginX, slideImgY, slideImgW, slideImgH, undefined, "FAST");

      // Slide frame
      pdf.setDrawColor(203, 213, 225);
      pdf.setLineWidth(0.5);
      pdf.rect(marginX, slideImgY, slideImgW, slideImgH);

      // Title & Notes
      let curY = slideImgY + slideImgH + 24;
      pdf.setFont("helvetica", "bold");
      pdf.setFontSize(13);
      pdf.setTextColor(15, 23, 42);
      const titleLines = pdf.splitTextToSize(
        `${i + 1}. ${slide.title || `Slide ${i + 1}`}`,
        contentWidth,
      );
      pdf.text(titleLines, marginX, curY);
      curY += titleLines.length * 16 + 10;

      pdf.setFont("helvetica", "bold");
      pdf.setFontSize(9);
      pdf.setTextColor(79, 70, 229);
      pdf.text("CATATAN PEMBICARA & POIN UTAMA", marginX, curY);
      curY += 14;

      const notesText = (slide.notes || "").trim();
      if (notesText) {
        pdf.setFont("helvetica", "normal");
        pdf.setFontSize(10);
        pdf.setTextColor(51, 65, 85);
        const noteLines = pdf.splitTextToSize(notesText, contentWidth - 8);
        pdf.text(noteLines, marginX + 2, curY);
        curY += noteLines.length * 14 + 14;
      } else {
        pdf.setFont("helvetica", "italic");
        pdf.setFontSize(9);
        pdf.setTextColor(148, 163, 184);
        pdf.text(
          "*(Tidak ada catatan khusus untuk slide ini. Gunakan area bergaris di bawah untuk memo rapat/presentasi)*",
          marginX + 2,
          curY,
        );
        curY += 18;
      }

      // Memo lines
      const linesRemaining = Math.max(
        2,
        Math.min(6, Math.floor((a4Height - marginY - 36 - curY) / 22)),
      );
      pdf.setDrawColor(226, 232, 240);
      pdf.setLineWidth(0.5);
      for (let l = 0; l < linesRemaining; l++) {
        pdf.line(marginX + 2, curY + l * 22, a4Width - marginX - 2, curY + l * 22);
      }

      // Footer
      pdf.setFont("helvetica", "normal");
      pdf.setFontSize(8);
      pdf.setTextColor(148, 163, 184);
      pdf.text("DesignFlow Presentation Handout Document", marginX, a4Height - marginY + 12);
      pdf.text(`Halaman ${i + 1} dari ${project.slides.length}`, a4Width - marginX, a4Height - marginY + 12, { align: "right" });
    }

    if (renderedCount === 0) return;
    pdf.save(`${(project.title || "presentasi").toLowerCase().replace(/[^a-z0-9]/g, "_")}_handout.pdf`);
    return;
  }

  // Build the document lazily from the first slide that actually has a rendered
  // artboard, so a missing first slide never leaves a blank page 0 with mismatched
  // dimensions, and every page is sized/oriented to its own slide.
  let pdf: jsPDF | null = null;

  for (let i = 0; i < project.slides.length; i++) {
    const slide = project.slides[i];
    const el = artboardElementsMap.get(slide.id);
    if (!el) continue;

    const imgData = await toJpeg(el, {
      quality: jpegQuality,
      pixelRatio,
      filter: exportFilter,
    });
    const orientation = slide.width > slide.height ? "landscape" : "portrait";

    if (!pdf) {
      pdf = new jsPDF({
        orientation,
        unit: "px",
        format: [slide.width, slide.height],
        compress: shouldCompress,
      });
    } else {
      pdf.addPage([slide.width, slide.height], orientation);
    }
    pdf.addImage(imgData, "JPEG", 0, 0, slide.width, slide.height, undefined, "FAST");
  }

  if (!pdf) return; // no renderable artboards found

  pdf.save(`${(project.title || "presentasi").toLowerCase().replace(/[^a-z0-9]/g, "_")}.pdf`);
}
