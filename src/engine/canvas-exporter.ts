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

/**
 * Exports all project slides into a single multi-page PDF document.
 */
export async function exportProjectToPDF(
  project: DesignProject,
  artboardElementsMap: Map<string, HTMLElement>,
): Promise<void> {
  if (project.slides.length === 0) return;

  // Build the document lazily from the first slide that actually has a rendered
  // artboard, so a missing first slide never leaves a blank page 0 with mismatched
  // dimensions, and every page is sized/oriented to its own slide.
  let pdf: jsPDF | null = null;

  for (let i = 0; i < project.slides.length; i++) {
    const slide = project.slides[i];
    const el = artboardElementsMap.get(slide.id);
    if (!el) continue;

    const imgData = await toJpeg(el, {
      quality: 0.90,
      pixelRatio: 1.25,
      filter: exportFilter,
    });
    const orientation = slide.width > slide.height ? "landscape" : "portrait";

    if (!pdf) {
      pdf = new jsPDF({
        orientation,
        unit: "px",
        format: [slide.width, slide.height],
        compress: true,
      });
    } else {
      pdf.addPage([slide.width, slide.height], orientation);
    }
    pdf.addImage(imgData, "JPEG", 0, 0, slide.width, slide.height, undefined, "FAST");
  }

  if (!pdf) return; // no renderable artboards found

  pdf.save(`${project.title.toLowerCase().replace(/[^a-z0-9]/g, "_")}.pdf`);
}
