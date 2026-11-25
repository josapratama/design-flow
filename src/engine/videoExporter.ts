import { toPng } from "html-to-image";
import { DesignProject } from "../types";

const exportFilter = (node: HTMLElement) => {
  if (
    node.classList?.contains("transform-handles") ||
    node.classList?.contains("export-ignore")
  )
    return false;
  if (node.getAttribute?.("data-export-ignore") === "true") return false;
  return true;
};

export interface VideoExportOptions {
  /** Seconds each slide is held on screen (default 3) */
  secondsPerSlide?: number;
  /** Target video bitrate in bps (default 5 Mbps) */
  videoBitsPerSecond?: number;
  /** Progress callback — receives a human-readable status string */
  onProgress?: (message: string) => void;
}

/**
 * Records the deck as a WebM video using the browser's MediaRecorder API.
 *
 * Each slide is rendered to a canvas via html-to-image, displayed for
 * `secondsPerSlide` seconds, then the recorder captures the stream.
 * No server round-trip is needed — entirely browser-side.
 *
 * Supported by Chrome / Edge / Opera. Firefox supports WebM/VP8 but not VP9.
 * Safari does not yet support MediaRecorder with canvas streams.
 */
export async function exportToVideo(
  project: DesignProject,
  artboardElementsMap: Map<string, HTMLElement>,
  options: VideoExportOptions = {},
): Promise<void> {
  const {
    secondsPerSlide = 3,
    videoBitsPerSecond = 5_000_000,
    onProgress,
  } = options;

  const { slides } = project;
  if (slides.length === 0) return;

  const { width, height } = slides[0];
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas 2D context tidak tersedia di browser ini.");

  if (!("MediaRecorder" in window)) {
    throw new Error(
      "MediaRecorder API tidak didukung di browser ini. Gunakan Chrome atau Edge.",
    );
  }

  const mimeType = [
    "video/webm;codecs=vp9",
    "video/webm;codecs=vp8",
    "video/webm",
  ].find((m) => MediaRecorder.isTypeSupported(m));
  if (!mimeType) throw new Error("Browser tidak mendukung format video WebM.");

  const stream = canvas.captureStream(30);
  const recorder = new MediaRecorder(stream, { mimeType, videoBitsPerSecond });
  const chunks: Blob[] = [];

  recorder.ondataavailable = (e) => {
    if (e.data.size > 0) chunks.push(e.data);
  };

  return new Promise<void>((resolve, reject) => {
    // Make sure web fonts are loaded before the first frame is captured.
    const fontsReady: Promise<unknown> = (document as any).fonts?.ready
      ? (document as any).fonts.ready
      : Promise.resolve();
    fontsReady.then(() => start()).catch(() => start());

    function start() {
    recorder.onstop = () => {
      const blob = new Blob(chunks, { type: "video/webm" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${project.title.toLowerCase().replace(/[^a-z0-9]/g, "_")}_video.webm`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 2000);
      resolve();
    };
    recorder.onerror = (e) =>
      reject(new Error("MediaRecorder error: " + String(e)));

    recorder.start(100); // collect data every 100 ms

    let idx = 0;

    function renderSlide() {
      if (idx >= slides.length) {
        onProgress?.("Finalisasi video...");
        // Give the recorder a moment to flush the last frames
        setTimeout(() => recorder.stop(), 500);
        return;
      }

      const slide = slides[idx];
      onProgress?.(`Merender slide ${idx + 1}/${slides.length} ke video...`);

      // Fill background first so there's always something in the frame
      ctx!.fillStyle = slide.background || "#0f172a";
      ctx!.fillRect(0, 0, canvas.width, canvas.height);

      const artEl = artboardElementsMap.get(slide.id);

      const proceed = () => {
        idx++;
        setTimeout(renderSlide, secondsPerSlide * 1000);
      };

      if (!artEl) {
        proceed();
        return;
      }

      toPng(artEl, {
        quality: 0.95,
        pixelRatio: 1,
        width: slide.width,
        height: slide.height,
        filter: exportFilter,
      })
        .then((dataUrl) => {
          const img = new Image();
          img.onload = () => {
            // Letterbox / pillarbox: keep the slide's own aspect ratio so decks
            // with mixed formats are never stretched.
            const scale = Math.min(
              canvas.width / img.width,
              canvas.height / img.height,
            );
            const dw = img.width * scale;
            const dh = img.height * scale;
            ctx!.drawImage(
              img,
              (canvas.width - dw) / 2,
              (canvas.height - dh) / 2,
              dw,
              dh,
            );
            proceed();
          };
          img.onerror = () => proceed();
          img.src = dataUrl;
        })
        .catch(() => proceed());
    }

    renderSlide();
    }
  });
}
