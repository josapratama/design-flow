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
  /** Format preference: 'mp4' (WhatsApp & mobile friendly) or 'webm' */
  format?: "mp4" | "webm";
  /** Target video bitrate in bps (default 6 Mbps for sharp 1080p) */
  videoBitsPerSecond?: number;
  /** Whether to enable smooth crossfade transition between slides (default true) */
  enableTransition?: boolean;
  /** Transition duration in seconds (default 0.35) */
  transitionDuration?: number;
  /** 1-based range of slides to export: [startSlide, endSlide] (default all) */
  slideRange?: [number, number];
  /** Optional background music audio URL to mix into recording */
  bgmAudioUrl?: string;
  /** Volume for background music from 0 to 1 (default 0.25) */
  bgmVolume?: number;
  /** Progress callback — receives a human-readable status string */
  onProgress?: (message: string) => void;
}

export interface VideoFormatSupport {
  hasMediaRecorder: boolean;
  supportsMp4: boolean;
  supportsWebm: boolean;
  recommendedFormat: "mp4" | "webm";
  detectedMimeType: string;
}

/**
 * Checks browser capability for video recording and WhatsApp-compatible MP4.
 */
export function checkVideoFormatSupport(): VideoFormatSupport {
  if (typeof window === "undefined" || !("MediaRecorder" in window)) {
    return {
      hasMediaRecorder: false,
      supportsMp4: false,
      supportsWebm: false,
      recommendedFormat: "mp4",
      detectedMimeType: "",
    };
  }

  const mp4Mimes = [
    "video/mp4;codecs=avc1.42E01E,mp4a.40.2",
    "video/mp4;codecs=avc1.42E01E",
    "video/mp4;codecs=avc1",
    "video/mp4;codecs=h264",
    "video/mp4",
  ];

  const webmMimes = [
    "video/webm;codecs=vp9,opus",
    "video/webm;codecs=vp8,opus",
    "video/webm;codecs=vp9",
    "video/webm;codecs=vp8",
    "video/webm",
  ];

  const supportsMp4 = mp4Mimes.some((m) => MediaRecorder.isTypeSupported(m));
  const supportsWebm = webmMimes.some((m) => MediaRecorder.isTypeSupported(m));

  const recommendedFormat: "mp4" | "webm" = supportsMp4 ? "mp4" : "webm";
  const detectedMimeType =
    (supportsMp4 ? mp4Mimes.find((m) => MediaRecorder.isTypeSupported(m)) : null) ||
    webmMimes.find((m) => MediaRecorder.isTypeSupported(m)) ||
    "video/webm";

  return {
    hasMediaRecorder: true,
    supportsMp4,
    supportsWebm,
    recommendedFormat,
    detectedMimeType,
  };
}

export function getResolvedMimeType(preferred: "mp4" | "webm" = "mp4"): {
  mimeType: string;
  extension: "mp4" | "webm";
} {
  const mp4Mimes = [
    "video/mp4;codecs=avc1.42E01E,mp4a.40.2",
    "video/mp4;codecs=avc1.42E01E",
    "video/mp4;codecs=avc1",
    "video/mp4;codecs=h264",
    "video/mp4",
  ];
  const webmMimes = [
    "video/webm;codecs=vp9,opus",
    "video/webm;codecs=vp8,opus",
    "video/webm;codecs=vp9",
    "video/webm;codecs=vp8",
    "video/webm",
  ];

  if (preferred === "mp4") {
    const match = mp4Mimes.find((m) => MediaRecorder.isTypeSupported(m));
    if (match) return { mimeType: match, extension: "mp4" };
  } else {
    const match = webmMimes.find((m) => MediaRecorder.isTypeSupported(m));
    if (match) return { mimeType: match, extension: "webm" };
  }

  // Fallback to any supported
  const all =
    preferred === "mp4"
      ? [...mp4Mimes, ...webmMimes]
      : [...webmMimes, ...mp4Mimes];
  for (const m of all) {
    if (MediaRecorder.isTypeSupported(m)) {
      return { mimeType: m, extension: m.includes("mp4") ? "mp4" : "webm" };
    }
  }

  return { mimeType: "video/webm", extension: "webm" };
}

/**
 * Creates an audio track using Web Audio API.
 * If bgmAudioUrl is provided, it streams and loops that audio; otherwise creates a silent track.
 * Attaching an audio track to MediaStream prevents mobile players (especially WhatsApp
 * and Android ExoPlayer) from throwing "something is wrong with the video file" due to
 * missing audio descriptors or container corruption.
 */
async function createAudioTrack(options?: {
  audioUrl?: string;
  volume?: number;
}): Promise<{ track: MediaStreamTrack; close: () => void } | null> {
  try {
    const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioCtx) return null;
    const ctx = new AudioCtx();
    const dest = ctx.createMediaStreamDestination();
    const gain = ctx.createGain();
    gain.connect(dest);

    let audioEl: HTMLAudioElement | null = null;
    let osc: OscillatorNode | null = null;

    if (options?.audioUrl) {
      try {
        audioEl = new Audio(options.audioUrl);
        audioEl.crossOrigin = "anonymous";
        audioEl.loop = true;
        audioEl.volume = options.volume ?? 0.25;
        const source = ctx.createMediaElementSource(audioEl);
        source.connect(gain);
        gain.gain.value = options.volume ?? 0.25;
        await audioEl.play().catch(() => {});
      } catch {
        // Fallback to oscillator if audio fails to load
        osc = ctx.createOscillator();
        gain.gain.value = 0;
        osc.connect(gain);
        osc.start();
      }
    } else {
      osc = ctx.createOscillator();
      gain.gain.value = 0; // Pure silence
      osc.connect(gain);
      osc.start();
    }

    const tracks = dest.stream.getAudioTracks();
    if (!tracks || tracks.length === 0) return null;
    return {
      track: tracks[0],
      close: () => {
        try {
          if (audioEl) {
            audioEl.pause();
            audioEl.src = "";
          }
          if (osc) {
            osc.stop();
          }
          ctx.close();
        } catch (_) {}
      },
    };
  } catch (_) {
    return null;
  }
}

function drawFittedSlide(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  canvasW: number,
  canvasH: number,
  bgColor?: string,
) {
  ctx.fillStyle = bgColor || "#0f172a";
  ctx.fillRect(0, 0, canvasW, canvasH);
  if (!img.width || !img.height) return;
  const scale = Math.min(canvasW / img.width, canvasH / img.height);
  const dw = Math.round(img.width * scale);
  const dh = Math.round(img.height * scale);
  const dx = Math.round((canvasW - dw) / 2);
  const dy = Math.round((canvasH - dh) / 2);
  ctx.drawImage(img, dx, dy, dw, dh);
}

/**
 * High-fidelity Video Exporter for Slides.
 *
 * Solves mobile & WhatsApp playback issues:
 * 1. Prioritizes MP4 (H.264) container natively so WhatsApp mobile can play it directly.
 * 2. Pre-renders all slide frames to memory first, eliminating recorder freezes, zero-frame drops, and corrupt PTS timestamps.
 * 3. Enforces even width/height dimensions (required by H.264 encoders).
 * 4. Adds a silent audio track to generate a complete, valid AV stream that passes WhatsApp ingestion checks.
 * 5. Uses a smooth continuous 30 FPS render loop with subtle cross-fade transitions.
 */
export async function exportToVideo(
  project: DesignProject,
  artboardElementsMap: Map<string, HTMLElement>,
  options: VideoExportOptions = {},
): Promise<void> {
  const {
    secondsPerSlide = 3,
    format = "mp4",
    videoBitsPerSecond = 6_000_000,
    enableTransition = true,
    transitionDuration = 0.35,
    slideRange,
    onProgress,
  } = options;

  const totalSlideCount = project.slides.length;
  if (totalSlideCount === 0) return;

  const rangeStart = Math.max(1, slideRange?.[0] ?? 1);
  const rangeEnd = Math.min(totalSlideCount, Math.max(rangeStart, slideRange?.[1] ?? totalSlideCount));
  const slides = project.slides.slice(rangeStart - 1, rangeEnd);
  if (slides.length === 0) return;

  if (typeof window === "undefined" || !("MediaRecorder" in window)) {
    throw new Error(
      "MediaRecorder API tidak didukung di browser ini. Gunakan Chrome atau Edge.",
    );
  }

  // Ensure dimensions are even numbers (strictly required by H.264/AVC encoders)
  const rawW = slides[0].width || 1920;
  const rawH = slides[0].height || 1080;
  const canvasWidth = Math.floor(rawW / 2) * 2;
  const canvasHeight = Math.floor(rawH / 2) * 2;

  // ── Step 1: Pre-render all slides to HTMLImageElement instances in memory ──
  const slideImages: HTMLImageElement[] = [];
  const fontsReady: Promise<unknown> = (document as any).fonts?.ready
    ? (document as any).fonts.ready
    : Promise.resolve();
  await fontsReady.catch(() => {});

  for (let i = 0; i < slides.length; i++) {
    const slide = slides[i];
    onProgress?.(`Menyiapkan slide ${i + 1} dari ${slides.length} ke frame...`);

    const artEl = artboardElementsMap.get(slide.id);
    let dataUrl: string | null = null;

    if (artEl) {
      try {
        dataUrl = await toPng(artEl, {
          quality: 0.95,
          pixelRatio: 1,
          width: slide.width,
          height: slide.height,
          filter: exportFilter,
        });
      } catch (err) {
        console.warn(`Gagal render slide ${i + 1} dengan toPng, gunakan fallback:`, err);
      }
    }

    const img = new Image();
    if (dataUrl) {
      img.src = dataUrl;
    } else {
      // Solid background fallback
      const fallbackCanvas = document.createElement("canvas");
      fallbackCanvas.width = canvasWidth;
      fallbackCanvas.height = canvasHeight;
      const fCtx = fallbackCanvas.getContext("2d");
      if (fCtx) {
        fCtx.fillStyle = slide.background || "#0f172a";
        fCtx.fillRect(0, 0, canvasWidth, canvasHeight);
      }
      img.src = fallbackCanvas.toDataURL("image/png");
    }

    await new Promise<void>((res) => {
      if (img.complete) res();
      else {
        img.onload = () => res();
        img.onerror = () => res();
      }
    });

    slideImages.push(img);
  }

  // ── Step 2: Configure Canvas & MediaStream ──
  const canvas = document.createElement("canvas");
  canvas.width = canvasWidth;
  canvas.height = canvasHeight;
  const ctx = canvas.getContext("2d", { alpha: false });
  if (!ctx) throw new Error("Canvas 2D context tidak tersedia di browser ini.");

  // Prime canvas with first slide
  drawFittedSlide(ctx, slideImages[0], canvasWidth, canvasHeight, slides[0]?.background);

  const resolved = getResolvedMimeType(format);
  const canvasStream = canvas.captureStream(30);
  const audioTrack = await createAudioTrack({
    audioUrl: options.bgmAudioUrl,
    volume: options.bgmVolume,
  });

  const combinedStream = audioTrack
    ? new MediaStream([...canvasStream.getVideoTracks(), audioTrack.track])
    : canvasStream;

  let recorder: MediaRecorder;
  try {
    recorder = new MediaRecorder(combinedStream, {
      mimeType: resolved.mimeType,
      videoBitsPerSecond,
    });
  } catch (err) {
    console.warn(`Gagal inisialisasi MediaRecorder dengan ${resolved.mimeType}:`, err);
    // Fallback to basic
    recorder = new MediaRecorder(canvasStream, { videoBitsPerSecond });
  }

  const chunks: Blob[] = [];
  recorder.ondataavailable = (e) => {
    if (e.data && e.data.size > 0) chunks.push(e.data);
  };

  return new Promise<void>((resolve, reject) => {
    recorder.onstop = () => {
      audioTrack?.close();
      const outputMime = resolved.extension === "mp4" ? "video/mp4" : "video/webm";
      const blob = new Blob(chunks, { type: outputMime });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      const safeTitle = project.title.toLowerCase().replace(/[^a-z0-9]/g, "_") || "presentasi";
      a.download = `${safeTitle}_video.${resolved.extension}`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 2500);
      resolve();
    };

    recorder.onerror = (e) => {
      audioTrack?.close();
      reject(new Error("MediaRecorder error: " + String(e)));
    };

    onProgress?.(`Merekam video ${resolved.extension.toUpperCase()} (${slides.length} slide)...`);
    recorder.start(100);

    const fps = 30;
    const frameIntervalMs = 1000 / fps;
    const totalFramesPerSlide = Math.max(1, Math.round(secondsPerSlide * fps));
    const transDurationSec = enableTransition ? Math.min(transitionDuration, secondsPerSlide * 0.4) : 0;
    const transitionFrames = Math.round(transDurationSec * fps);

    let currentSlideIdx = 0;
    let frameInCurrentSlide = 0;
    let timerId: any = null;

    function renderNextFrame() {
      if (currentSlideIdx >= slides.length) {
        clearInterval(timerId);
        onProgress?.("Menyelesaikan dan mengemas video...");
        setTimeout(() => {
          try {
            if (recorder.state === "recording") {
              recorder.stop();
            }
          } catch (_) {}
        }, 400);
        return;
      }

      const curImg = slideImages[currentSlideIdx];
      const curSlide = slides[currentSlideIdx];
      const nextImg = slideImages[currentSlideIdx + 1];
      const nextSlide = slides[currentSlideIdx + 1];

      // Draw base slide
      drawFittedSlide(ctx!, curImg, canvasWidth, canvasHeight, curSlide.background);

      // Handle smooth cross-fade transition
      const remainingFrames = totalFramesPerSlide - frameInCurrentSlide;
      if (nextImg && transitionFrames > 0 && remainingFrames <= transitionFrames) {
        const progress = (transitionFrames - remainingFrames) / transitionFrames;
        ctx!.save();
        ctx!.globalAlpha = Math.min(1, Math.max(0, progress));
        drawFittedSlide(ctx!, nextImg, canvasWidth, canvasHeight, nextSlide?.background);
        ctx!.restore();
      }

      frameInCurrentSlide++;
      if (frameInCurrentSlide >= totalFramesPerSlide) {
        currentSlideIdx++;
        frameInCurrentSlide = 0;
        if (currentSlideIdx < slides.length) {
          onProgress?.(`Merekam slide ${currentSlideIdx + 1}/${slides.length}...`);
        }
      }
    }

    timerId = setInterval(renderNextFrame, frameIntervalMs);
  });
}
