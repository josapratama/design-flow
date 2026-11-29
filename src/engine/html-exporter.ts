import { DesignProject, Slide } from "../types";
import { getQrCodeUrl } from "../utils/qrGenerator";
import { getFontFamilyStyle, resolveFontOption } from "../utils/fontLoader";

/**
 * Generates a self-contained, standalone offline HTML presentation file.
 * Requires ZERO external dependencies, works completely offline in any web browser.
 */
export function generateStandaloneHtmlPresentation(
  project: DesignProject,
  slidesToExport?: Slide[],
): string {
  const targetSlides =
    slidesToExport && slidesToExport.length > 0
      ? slidesToExport
      : project.slides;
  const title = project.title || "Presentasi";
  const enrichedSlides = targetSlides.map((s) => ({
    ...s,
    elements: s.elements.map((el) => {
      const base =
        el.type === "qr-code"
          ? {
            ...el,
            meta: {
              ...(el.meta || {}),
              qrDataUri: getQrCodeUrl(
                el.content || "https://designflow.app",
                300,
                el.color || "#000000",
                el.fill || "#ffffff",
              ),
            },
          }
          : el;
      // Pre-resolve the CSS font-family stack at build time so the exported
      // slideshow renders the exact same fonts as the canvas. The exported HTML
      // has no access to the build-time font resolver, so we inline the result.
      return {
        ...base,
        resolvedFontFamily: el.fontFamily
          ? getFontFamilyStyle(el.fontFamily)
          : undefined,
      };
    }),
  }));
  // Escape characters that would prematurely terminate the inline <script> block
  // (e.g. "</script>" appearing in user text/code-snippet content) as well as
  // U+2028/U+2029 which are invalid in JavaScript string literals. JS decodes the
  // \uXXXX sequences back to the original characters at runtime, so the slide data
  // is preserved exactly while the generated source stays script-safe.
  const slidesDataJson = JSON.stringify(enrichedSlides)
    .replace(/</g, "\\u003c")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");

  const slideNumberConfigJson = JSON.stringify({
    show: project.showSlideNumbers ?? false,
    format: project.slideNumberFormat ?? "current_total",
    position: project.slideNumberPosition ?? "bottom-right",
    skipCover: project.skipCoverSlideNumber ?? true,
  });

  // Resolve each element's font (alias or named) to its FontOption so the export
  // loads the exact same Google Fonts as the canvas — including aliases
  // (sans/serif/mono) and correctly-cased family names. The raw font id (e.g.
  // 'inter') is lowercase and rejected by the Google Fonts CSS2 API (HTTP 400);
  // FontOption.googleFont carries the correctly-cased family name and weights.
  const allGoogleFonts = Array.from(
    new Set(
      targetSlides
        .flatMap((s) =>
          s.elements.map((el) => resolveFontOption(el.fontFamily)),
        )
        .map((f) => f?.googleFont)
        .filter((spec): spec is string => Boolean(spec)),
    ),
  );
  const fontLink =
    allGoogleFonts.length > 0
      ? `  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?${allGoogleFonts
        .map((spec) => `family=${encodeURIComponent(spec)}`)
        .join("&")}&display=swap">\n`
      : "";

  return `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(title)} - DesignFlow Slideshow</title>
${fontLink}  <style>
    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }
    body {
      background-color: #030712;
      color: #f3f4f6;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      overflow: hidden;
      width: 100vw;
      height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      user-select: none;
    }
    #viewport {
      position: relative;
      width: 100vw;
      height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      background: #030712;
    }
    #artboard-wrapper {
      position: absolute;
      top: 50%;
      left: 50%;
      transform-origin: center center;
      box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.7);
      transition: opacity 0.2s cubic-bezier(0.16, 1, 0.3, 1), transform 0.2s cubic-bezier(0.16, 1, 0.3, 1);
      overflow: hidden;
      cursor: pointer;
    }
    .slide-element {
      position: absolute;
      box-sizing: border-box;
    }
    /* Element Micro-animations */
    @keyframes dfFadeIn { from { opacity: 0; } to { opacity: 1; } }
    @keyframes dfSlideUp { from { opacity: 0; transform: translateY(32px); } to { opacity: 1; transform: translateY(0); } }
    @keyframes dfSlideDown { from { opacity: 0; transform: translateY(-32px); } to { opacity: 1; transform: translateY(0); } }
    @keyframes dfSlideLeft { from { opacity: 0; transform: translateX(40px); } to { opacity: 1; transform: translateX(0); } }
    @keyframes dfSlideRight { from { opacity: 0; transform: translateX(-40px); } to { opacity: 1; transform: translateX(0); } }
    @keyframes dfZoomIn { from { opacity: 0; transform: scale(0.85); } to { opacity: 1; transform: scale(1); } }
    @keyframes dfBounceIn { 0% { opacity: 0; transform: scale(0.3); } 50% { opacity: 0.9; transform: scale(1.05); } 70% { transform: scale(0.97); } 100% { opacity: 1; transform: scale(1); } }
    @keyframes dfFlipIn { from { opacity: 0; transform: perspective(600px) rotateY(60deg); } to { opacity: 1; transform: perspective(600px) rotateY(0deg); } }
    @keyframes dfRotateIn { from { opacity: 0; transform: rotate(-18deg) scale(0.85); } to { opacity: 1; transform: rotate(0deg) scale(1); } }
    @keyframes dfFloatLevitate { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-8px); } }
    @keyframes dfShimmer { 0% { opacity: 0.85; } 50% { opacity: 1; filter: brightness(1.15); } 100% { opacity: 0.85; } }

    .df-anim-fade-in { animation: dfFadeIn var(--df-anim-dur, 0.6s) ease-out var(--df-anim-delay, 0s) both; }
    .df-anim-slide-up { animation: dfSlideUp var(--df-anim-dur, 0.6s) cubic-bezier(0.16, 1, 0.3, 1) var(--df-anim-delay, 0s) both; }
    .df-anim-slide-down { animation: dfSlideDown var(--df-anim-dur, 0.6s) cubic-bezier(0.16, 1, 0.3, 1) var(--df-anim-delay, 0s) both; }
    .df-anim-slide-left { animation: dfSlideLeft var(--df-anim-dur, 0.6s) cubic-bezier(0.16, 1, 0.3, 1) var(--df-anim-delay, 0s) both; }
    .df-anim-slide-right { animation: dfSlideRight var(--df-anim-dur, 0.6s) cubic-bezier(0.16, 1, 0.3, 1) var(--df-anim-delay, 0s) both; }
    .df-anim-zoom-in { animation: dfZoomIn var(--df-anim-dur, 0.6s) cubic-bezier(0.16, 1, 0.3, 1) var(--df-anim-delay, 0s) both; }
    .df-anim-bounce-in { animation: dfBounceIn var(--df-anim-dur, 0.75s) cubic-bezier(0.34, 1.56, 0.64, 1) var(--df-anim-delay, 0s) both; }
    .df-anim-flip-in { animation: dfFlipIn var(--df-anim-dur, 0.7s) ease-out var(--df-anim-delay, 0s) both; }
    .df-anim-rotate-in { animation: dfRotateIn var(--df-anim-dur, 0.65s) cubic-bezier(0.16, 1, 0.3, 1) var(--df-anim-delay, 0s) both; }
    .df-anim-float-levitate { animation: dfFloatLevitate var(--df-anim-dur, 3s) ease-in-out var(--df-anim-delay, 0s) infinite; }
    .df-anim-shimmer { animation: dfShimmer var(--df-anim-dur, 2.2s) ease-in-out var(--df-anim-delay, 0s) infinite; }

    /* Slide Cinematic Transitions */
    @keyframes dfTransFadeIn { from { opacity: 0; } to { opacity: 1; } }
    @keyframes dfTransSlideLeftIn { from { opacity: 0; transform: translate(-50%, -50%) scale(var(--df-scale, 1)) translateX(80px); } to { opacity: 1; transform: translate(-50%, -50%) scale(var(--df-scale, 1)) translateX(0); } }
    @keyframes dfTransSlideRightIn { from { opacity: 0; transform: translate(-50%, -50%) scale(var(--df-scale, 1)) translateX(-80px); } to { opacity: 1; transform: translate(-50%, -50%) scale(var(--df-scale, 1)) translateX(0); } }
    @keyframes dfTransSlideUpIn { from { opacity: 0; transform: translate(-50%, -50%) scale(var(--df-scale, 1)) translateY(80px); } to { opacity: 1; transform: translate(-50%, -50%) scale(var(--df-scale, 1)) translateY(0); } }
    @keyframes dfTransSlideDownIn { from { opacity: 0; transform: translate(-50%, -50%) scale(var(--df-scale, 1)) translateY(-80px); } to { opacity: 1; transform: translate(-50%, -50%) scale(var(--df-scale, 1)) translateY(0); } }
    @keyframes dfTransZoomIn { from { opacity: 0; transform: translate(-50%, -50%) scale(calc(var(--df-scale, 1) * 0.85)); } to { opacity: 1; transform: translate(-50%, -50%) scale(var(--df-scale, 1)); } }
    @keyframes dfTransFlipCubeIn { from { opacity: 0; transform: translate(-50%, -50%) scale(var(--df-scale, 1)) perspective(800px) rotateY(25deg); } to { opacity: 1; transform: translate(-50%, -50%) scale(var(--df-scale, 1)) perspective(800px) rotateY(0deg); } }

    .df-trans-fade { animation: dfTransFadeIn 0.35s ease-out both; }
    .df-trans-slide-left { animation: dfTransSlideLeftIn 0.35s cubic-bezier(0.16, 1, 0.3, 1) both; }
    .df-trans-slide-right { animation: dfTransSlideRightIn 0.35s cubic-bezier(0.16, 1, 0.3, 1) both; }
    .df-trans-slide-up { animation: dfTransSlideUpIn 0.35s cubic-bezier(0.16, 1, 0.3, 1) both; }
    .df-trans-slide-down { animation: dfTransSlideDownIn 0.35s cubic-bezier(0.16, 1, 0.3, 1) both; }
    .df-trans-zoom { animation: dfTransZoomIn 0.3s cubic-bezier(0.16, 1, 0.3, 1) both; }
    .df-trans-flip-cube { animation: dfTransFlipCubeIn 0.4s ease-out both; }

    /* Slide Overview Grid & Help Modals */
    #grid-modal, #help-modal {
      position: fixed;
      inset: 0;
      z-index: 200;
      background: rgba(3, 7, 18, 0.85);
      backdrop-filter: blur(14px);
      display: none;
      align-items: center;
      justify-content: center;
      padding: 20px;
    }
    #grid-content {
      width: 100%;
      max-width: 900px;
      max-height: 85vh;
      background: #0f172a;
      border: 1px solid #334155;
      border-radius: 18px;
      display: flex;
      flex-direction: column;
      box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.7);
      overflow: hidden;
    }
    #grid-header, #help-header {
      padding: 14px 20px;
      border-bottom: 1px solid #1e293b;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      background: #111827;
    }
    #grid-search {
      flex: 1;
      max-width: 320px;
      background: #1e293b;
      border: 1px solid #334155;
      color: #f1f5f9;
      padding: 6px 12px;
      border-radius: 8px;
      font-size: 12px;
      outline: none;
    }
    .modal-close-btn {
      background: transparent;
      border: none;
      color: #94a3b8;
      font-size: 18px;
      cursor: pointer;
      padding: 4px 8px;
      border-radius: 6px;
    }
    .modal-close-btn:hover {
      color: #fff;
      background: #1e293b;
    }
    #grid-items {
      padding: 16px;
      overflow-y: auto;
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
      gap: 12px;
    }
    .grid-slide-card {
      background: #1e293b;
      border: 2px solid transparent;
      border-radius: 12px;
      padding: 12px;
      cursor: pointer;
      display: flex;
      flex-direction: column;
      gap: 6px;
      transition: all 0.15s ease;
    }
    .grid-slide-card:hover {
      background: #273549;
      border-color: #6366f1;
      transform: translateY(-2px);
    }
    .grid-slide-card.active {
      border-color: #6366f1;
      background: rgba(99, 102, 241, 0.15);
      box-shadow: 0 0 12px rgba(99, 102, 241, 0.3);
    }
    #help-content {
      width: 100%;
      max-width: 520px;
      background: #0f172a;
      border: 1px solid #334155;
      border-radius: 18px;
      overflow: hidden;
      box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.7);
    }
    .help-grid {
      padding: 16px 20px;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .help-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 6px 0;
      border-bottom: 1px solid rgba(255, 255, 255, 0.05);
      font-size: 13px;
      color: #cbd5e1;
    }
    kbd {
      background: #1e293b;
      border: 1px solid #475569;
      border-radius: 6px;
      padding: 2px 7px;
      font-family: monospace;
      font-weight: 700;
      font-size: 11px;
      color: #38bdf8;
    }
    /* Blank screen overlay */
    #blank-overlay {
      position: fixed;
      inset: 0;
      z-index: 100;
      display: none;
      transition: opacity 0.25s ease;
    }
    #blank-overlay.black {
      display: block;
      background: #000000;
    }
    #blank-overlay.white {
      display: block;
      background: #ffffff;
    }
    /* Laser pointer */
    #laser-pointer {
      position: fixed;
      width: 14px;
      height: 14px;
      border-radius: 50%;
      background: #ef4444;
      box-shadow: 0 0 10px #ef4444, 0 0 22px #dc2626;
      pointer-events: none;
      z-index: 9999;
      transform: translate(-50%, -50%);
      display: none;
    }
    /* Bottom Controls HUD */
    #hud {
      position: fixed;
      bottom: 24px;
      left: 50%;
      transform: translateX(-50%);
      z-index: 50;
      display: flex;
      align-items: center;
      gap: 10px;
      background: rgba(15, 23, 42, 0.9);
      border: 1px solid rgba(51, 65, 85, 0.7);
      border-radius: 9999px;
      padding: 7px 18px;
      backdrop-filter: blur(12px);
      box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.5);
      opacity: 0.2;
      transition: opacity 0.2s ease;
    }
    #hud:hover {
      opacity: 1;
    }
    .hud-btn {
      background: transparent;
      border: none;
      color: #94a3b8;
      cursor: pointer;
      font-size: 12px;
      font-weight: 600;
      padding: 5px 9px;
      border-radius: 8px;
      display: flex;
      align-items: center;
      gap: 4px;
      transition: color 0.15s, background 0.15s;
    }
    .hud-btn:hover {
      color: #ffffff;
      background: rgba(51, 65, 85, 0.6);
    }
    #hud-counter {
      font-family: monospace;
      font-size: 12px;
      color: #cbd5e1;
      padding: 0 4px;
    }
    /* Progress bar */
    #progress-bar {
      position: fixed;
      bottom: 0;
      left: 0;
      height: 4px;
      background: #6366f1;
      z-index: 60;
      transition: width 0.3s ease;
    }
    /* Speaker notes drawer */
    #notes-drawer {
      position: fixed;
      bottom: 75px;
      left: 50%;
      transform: translateX(-50%);
      width: 90%;
      max-width: 640px;
      max-height: 200px;
      overflow-y: auto;
      background: rgba(15, 23, 42, 0.95);
      border: 1px solid #4338ca;
      border-radius: 16px;
      padding: 16px;
      z-index: 55;
      font-size: 13px;
      line-height: 1.6;
      color: #e2e8f0;
      box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.5);
      display: none;
    }
  </style>
</head>
<body>
  <div id="viewport">
    <div id="artboard-wrapper"></div>
  </div>

  <div id="blank-overlay"></div>
  <div id="laser-pointer"></div>
  <div id="notes-drawer"></div>

  <div id="grid-modal">
    <div id="grid-content">
      <div id="grid-header">
        <span style="font-weight:700;font-size:13px;color:#f1f5f9;">🗂 Ikhtisar Slide</span>
        <input type="text" id="grid-search" placeholder="Cari slide berdasarkan judul..." />
        <button class="modal-close-btn" id="grid-close">✕</button>
      </div>
      <div id="grid-items"></div>
    </div>
  </div>

  <div id="help-modal">
    <div id="help-content">
      <div id="help-header">
        <span style="font-weight:700;font-size:13px;color:#f1f5f9;">⌨ Pintasan Keyboard Presentasi</span>
        <button class="modal-close-btn" id="help-close">✕</button>
      </div>
      <div class="help-grid">
        <div class="help-row"><span>Slide Selanjutnya</span><div><kbd>→</kbd> <kbd>Spasi</kbd></div></div>
        <div class="help-row"><span>Slide Sebelumnya</span><div><kbd>←</kbd></div></div>
        <div class="help-row"><span>Layar Penuh (Fullscreen)</span><div><kbd>F</kbd></div></div>
        <div class="help-row"><span>Ikhtisar Semua Slide</span><div><kbd>G</kbd></div></div>
        <div class="help-row"><span>Laser Pointer</span><div><kbd>L</kbd></div></div>
        <div class="help-row"><span>Catatan Pembicara</span><div><kbd>N</kbd></div></div>
        <div class="help-row"><span>Layar Kosong (Hitam / Putih)</span><div><kbd>B</kbd> <kbd>W</kbd></div></div>
        <div class="help-row"><span>Slide Pertama / Terakhir</span><div><kbd>Home</kbd> <kbd>End</kbd></div></div>
        <div class="help-row"><span>Auto-Play / Mode Kiosk</span><div><kbd>A</kbd></div></div>
        <div class="help-row"><span>Bantuan Pintasan</span><div><kbd>?</kbd> <kbd>H</kbd></div></div>
      </div>
    </div>
  </div>

  <div id="hud">
    <button class="hud-btn" id="prev-btn" title="Slide Sebelumnya (← / Panah Kiri)">◀</button>
    <span id="hud-counter">1 / 1</span>
    <button class="hud-btn" id="next-btn" title="Slide Selanjutnya (→ / Spasi)">▶</button>
    <button class="hud-btn" id="grid-btn" title="Ikhtisar Slide (G)">🗂 Grid</button>
    <button class="hud-btn" id="laser-btn" title="Laser Pointer Interaktif (L)">🔴 Laser</button>
    <button class="hud-btn" id="autoplay-btn" title="Auto-Play / Kiosk Mode (A)">⏯ Auto-Play</button>
    <button class="hud-btn" id="notes-btn" title="Catatan Pembicara (N)">📝 Notes</button>
    <button class="hud-btn" id="fs-btn" title="Layar Penuh (F)">⛶ Fullscreen</button>
    <button class="hud-btn" id="help-btn" title="Bantuan Pintasan (?)">❓</button>
  </div>

  <div id="progress-bar"></div>

  <script>
    const slides = ${slidesDataJson};
    const slideNumberConfig = ${slideNumberConfigJson};
    let currentIndex = 0;
    let blankMode = 'none';
    let showNotes = false;
    let isLaserActive = false;

    const wrapper = document.getElementById('artboard-wrapper');
    const counter = document.getElementById('hud-counter');
    const progressBar = document.getElementById('progress-bar');
    const notesDrawer = document.getElementById('notes-drawer');
    const blankOverlay = document.getElementById('blank-overlay');
    const laserPointer = document.getElementById('laser-pointer');
    const laserBtn = document.getElementById('laser-btn');

    function renderSlide(index, direction) {
      if (index < 0 || index >= slides.length) return;
      currentIndex = index;
      const slide = slides[index];

      // Update HUD & Progress
      counter.textContent = (currentIndex + 1) + ' / ' + slides.length;
      progressBar.style.width = (((currentIndex + 1) / slides.length) * 100) + '%';

      // Update Notes
      if (slide.notes && slide.notes.trim()) {
        notesDrawer.innerHTML = '<strong>Catatan Slide ' + (currentIndex + 1) + ':</strong><br>' + escapeHtml(slide.notes);
      } else {
        notesDrawer.innerHTML = '<em>(Tidak ada catatan pembicara untuk slide ini)</em>';
      }

      // Set dimensions & background
      const width = slide.width || 1920;
      const height = slide.height || 1080;
      wrapper.style.width = width + 'px';
      wrapper.style.height = height + 'px';

      let wallpaperHtml = '';
      if (slide.wallpaper) {
        if (slide.wallpaperBlur && slide.wallpaperBlur > 0) {
          wrapper.style.backgroundColor = slide.background || '#090d16';
          wrapper.style.backgroundImage = 'none';
          const overlayColor = (slide.wallpaperOverlay && slide.wallpaperOverlay > 0)
            ? 'rgba(0,0,0,' + slide.wallpaperOverlay + ')'
            : 'transparent';
          wallpaperHtml = '<div style="position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:0;">' +
            '<div style="position:absolute;inset:0;background-image:url(' + JSON.stringify(slide.wallpaper) + ');background-size:cover;background-position:center;background-repeat:no-repeat;' +
            'filter:blur(' + slide.wallpaperBlur + 'px);transform:scale(1.08);"></div>' +
            (overlayColor !== 'transparent' ? '<div style="position:absolute;inset:0;background:' + overlayColor + ';"></div>' : '') +
            '</div>';
        } else if (slide.wallpaperOverlay && slide.wallpaperOverlay > 0) {
          wrapper.style.backgroundColor = 'transparent';
          wrapper.style.backgroundImage = 'linear-gradient(rgba(0,0,0,' + slide.wallpaperOverlay + '), rgba(0,0,0,' + slide.wallpaperOverlay + ')), url(' + JSON.stringify(slide.wallpaper) + ')';
          wrapper.style.backgroundSize = 'cover';
          wrapper.style.backgroundPosition = 'center';
          wrapper.style.backgroundRepeat = 'no-repeat';
        } else {
          wrapper.style.backgroundColor = 'transparent';
          wrapper.style.backgroundImage = 'url(' + JSON.stringify(slide.wallpaper) + ')';
          wrapper.style.backgroundSize = 'cover';
          wrapper.style.backgroundPosition = 'center';
          wrapper.style.backgroundRepeat = 'no-repeat';
        }
      } else {
        wrapper.style.backgroundColor = slide.background || '#090d16';
        wrapper.style.backgroundImage = 'none';
      }

      // Render Elements
      let html = wallpaperHtml;
      (slide.elements || []).forEach(el => {
        if (el.hidden) return;

        const transforms = [
          el.rotation ? 'rotate(' + el.rotation + 'deg)' : '',
          el.flipX ? 'scaleX(-1)' : '',
          el.flipY ? 'scaleY(-1)' : '',
        ].filter(Boolean);

        const animClass = (el.animation && el.animation !== 'none') ? ' df-anim-' + el.animation : '';
        const animDuration = el.animationDuration || 0.6;
        const animDelay = el.animationDelay || 0;
        const animCssVars = animClass ? ';--df-anim-dur:' + animDuration + 's;--df-anim-delay:' + animDelay + 's' : '';

        const style = [
          'left:' + el.x + 'px',
          'top:' + el.y + 'px',
          'width:' + el.width + 'px',
          'height:' + el.height + 'px',
          'z-index:' + (el.zIndex || 1),
          el.opacity !== undefined ? 'opacity:' + el.opacity : '',
          el.borderRadius ? 'border-radius:' + el.borderRadius + 'px' : '',
          el.fill ? (el.fill.includes('gradient') ? 'background:' + el.fill : 'background-color:' + el.fill) : '',
          el.fill && (el.fill.includes('rgba') || el.fill === 'transparent') ? 'backdrop-filter: blur(12px)' : '',
          el.stroke ? 'border:' + (el.strokeWidth || 1) + 'px ' + (el.strokeDash || 'solid') + ' ' + el.stroke : '',
          transforms.length > 0 ? 'transform:' + transforms.join(' ') : '',
        ].filter(Boolean).join(';') + animCssVars;

        const fontStyle = [
          'color:' + (el.color || '#ffffff'),
          'font-size:' + (el.fontSize || 18) + 'px',
          'font-weight:' + (el.fontWeight || 500),
          'text-align:' + (el.textAlign || 'left'),
          'line-height:' + (el.lineHeight || 1.35),
          el.letterSpacing !== undefined ? 'letter-spacing:' + el.letterSpacing + 'px' : '',
          el.resolvedFontFamily ? 'font-family:' + el.resolvedFontFamily : '',
          'white-space: pre-wrap',
          'word-break: break-word',
        ].filter(Boolean).join(';');

        let innerContent = '';
        if (el.type === 'heading' || el.type === 'text') {
          innerContent = '<div style="' + fontStyle + '; padding: 4px 6px;">' + escapeHtml(el.content || '') + '</div>';
        } else if (el.type === 'quote') {
          innerContent = '<blockquote style="border-left: 4px solid #6366f1; padding: 4px 14px; ' + fontStyle + '; font-style: italic;">“' + escapeHtml(el.content || '') + '”' +
            (el.subTitle ? '<footer style="font-size: 13px; font-style: normal; color: #94a3b8; margin-top: 6px;">— ' + escapeHtml(el.subTitle) + '</footer>' : '') +
            '</blockquote>';
        } else if (el.type === 'image' && el.imageUrl) {
          innerContent = '<img src="' + escapeHtml(el.imageUrl) + '" style="width:100%;height:100%;object-fit:cover;border-radius:inherit;" />';
        } else if (el.type === 'button') {
          innerContent = '<div style="display:flex;align-items:center;justify-content:center;width:100%;height:100%;color:' + (el.color || '#ffffff') + ';font-weight:bold;font-size:14px;' + fontStyle + '">' + escapeHtml(el.content || '') + '</div>';
        } else if (el.type === 'card') {
          const rawLines = (el.content || '').split('\\n').map(l => l.trim()).filter(Boolean);
          const linesHtml = rawLines.map((line, idx) => {
            const btnMatch = line.match(/^\\[\\s*Tombol:\\s*(.+?)\\s*\\]$/i);
            if (btnMatch) {
              return '<div style="width:100%;margin-top:8px;padding:7px 12px;border-radius:10px;background:linear-gradient(90deg,#4f46e5,#6366f1);color:#fff;font-weight:700;font-size:12px;text-align:center;display:flex;align-items:center;justify-content:center;gap:6px;box-shadow:0 4px 12px rgba(79,70,229,0.3);">' +
                '<span>' + escapeHtml(btnMatch[1]) + '</span><span>→</span></div>';
            }
            const inputMatch = line.match(/^\\[\\s*Masukkan\\s*(.+?)\\s*\\]$/i);
            if (inputMatch) {
              return '<div style="width:100%;height:32px;padding:0 10px;border-radius:8px;background:rgba(15,23,42,0.9);border:1px solid rgba(51,65,85,0.8);display:flex;align-items:center;gap:8px;font-size:11px;color:#94a3b8;margin:4px 0;">' +
                '<span>🔍</span><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">' + escapeHtml(inputMatch[1]) + '</span></div>';
            }
            if (line.includes('★')) {
              const ratingLabel = line.replace(/★/g, '').trim();
              return '<div style="display:flex;align-items:center;gap:6px;margin-bottom:4px;">' +
                '<span style="color:#f59e0b;letter-spacing:1px;font-size:13px;">★★★★★</span>' +
                (ratingLabel ? '<span style="font-size:10px;font-weight:700;padding:2px 6px;border-radius:4px;background:rgba(245,158,11,0.15);color:#fcd34d;font-family:monospace;">' + escapeHtml(ratingLabel) + '</span>' : '') +
                '</div>';
            }
            if (line.startsWith('☑') || line.startsWith('☐')) {
              const isChecked = line.startsWith('☑');
              const cleanText = line.replace(/^[☑☐]\\s*/, '');
              return '<div style="display:flex;align-items:center;gap:8px;font-size:12px;color:#e2e8f0;margin:3px 0;">' +
                '<div style="width:16px;height:16px;border-radius:4px;display:flex;align-items:center;justify-content:center;font-size:10px;font-weight:900;' +
                (isChecked ? 'background:#4f46e5;color:#fff;' : 'border:1px solid #475569;background:rgba(30,41,59,0.8);color:transparent;') + '">' + (isChecked ? '✓' : '') + '</div>' +
                '<span style="' + (isChecked ? 'text-decoration:line-through;color:#94a3b8;' : 'color:#f1f5f9;font-weight:500;') + '">' + escapeHtml(cleanText) + '</span></div>';
            }
            if (line.startsWith('•') || line.startsWith('✓') || line.startsWith('-')) {
              const cleanText = line.replace(/^[•✓-]\\s*/, '');
              return '<div style="display:flex;align-items:center;gap:8px;font-size:11px;color:#e2e8f0;padding:2px 0;">' +
                '<div style="width:16px;height:16px;border-radius:9999px;background:rgba(16,185,129,0.2);border:1px solid rgba(16,185,129,0.4);color:#34d399;display:flex;align-items:center;justify-content:center;font-size:10px;font-weight:900;flex-shrink:0;">✓</div>' +
                '<span style="font-weight:500;line-height:1.3;">' + escapeHtml(cleanText) + '</span></div>';
            }
            if (/^Rp\\s*[\\d.,]+/i.test(line)) {
              const parts = line.split('/');
              return '<div style="display:flex;align-items:baseline;gap:6px;margin:6px 0;">' +
                '<span style="font-size:20px;font-weight:900;color:#ffffff;font-family:monospace;letter-spacing:-0.02em;">' + escapeHtml(parts[0]?.trim() || '') + '</span>' +
                (parts[1] ? '<span style="font-size:10px;color:#94a3b8;font-weight:500;">/' + escapeHtml(parts[1].trim()) + '</span>' : '') +
                '</div>';
            }
            if (idx === 0) {
              return '<div style="display:flex;align-items:center;justify-content:space-between;padding-bottom:5px;margin-bottom:4px;border-bottom:1px solid rgba(99,102,241,0.2);">' +
                '<span style="font-size:12px;font-weight:900;text-transform:uppercase;letter-spacing:0.05em;color:#818cf8;">' + escapeHtml(line) + '</span>' +
                (el.badgeText ? '<span style="font-size:9px;font-weight:800;padding:2px 6px;border-radius:9999px;background:rgba(99,102,241,0.2);color:#a5b4fc;border:1px solid rgba(99,102,241,0.4);">' + escapeHtml(el.badgeText) + '</span>' : '') +
                '</div>';
            }
            return '<div style="font-size:12px;color:#cbd5e1;line-height:1.45;">' + escapeHtml(line) + '</div>';
          }).join('');
          innerContent = '<div style="width:100%;height:100%;padding:14px;display:flex;flex-direction:column;justify-content:space-between;box-sizing:border-box;overflow:hidden;">' +
            '<div style="display:flex;flex-direction:column;gap:5px;flex:1;overflow:hidden;">' + linesHtml + '</div></div>';
        } else if (el.type === 'metric-card') {
          const trendColor = el.value === 'down' ? '#f43f5e' : el.value === 'neutral' ? '#94a3b8' : '#10b981';
          const badgeHtml = el.badgeText
            ? '<div style="font-size:12px;font-weight:600;color:' + trendColor + ';display:flex;align-items:center;gap:4px;">' + escapeHtml(el.badgeText) + '</div>'
            : '';
          innerContent = '<div style="width:100%;height:100%;padding:16px 20px;display:flex;flex-direction:column;justify-content:space-between;box-sizing:border-box;">' +
            '<div style="font-size:11px;font-weight:700;letter-spacing:0.05em;text-transform:uppercase;color:#94a3b8;">' + escapeHtml(el.subTitle || 'Metrik Utama') + '</div>' +
            '<div style="font-size:32px;font-weight:900;letter-spacing:-0.03em;color:' + (el.color || '#818cf8') + ';line-height:1.1;margin:4px 0;">' + escapeHtml(el.content || '0') + '</div>' +
            badgeHtml +
            '</div>';
        } else if (el.type === 'table') {
          const rows = (el.content || '').split('\\n').map(r => r.split('|').map(c => c.trim()));
          const header = rows[0] || [];
          const body = rows.slice(1);
          const headerHtml = header.length > 0
            ? '<thead><tr style="background:rgba(30,41,59,0.7);border-bottom:1px solid rgba(255,255,255,0.1);">' +
              header.map(c => '<th style="padding:8px 12px;font-size:11px;font-weight:700;color:#c7d2fe;text-align:left;border-right:1px solid rgba(255,255,255,0.05);">' + escapeHtml(c) + '</th>').join('') +
              '</tr></thead>'
            : '';
          const bodyHtml = body.map((r, ri) =>
            '<tr style="border-bottom:1px solid rgba(255,255,255,0.05);' + (ri % 2 === 1 ? 'background:rgba(255,255,255,0.02);' : '') + '">' +
            r.map(c => '<td style="padding:8px 12px;font-size:12px;color:#cbd5e1;border-right:1px solid rgba(255,255,255,0.05);">' + escapeHtml(c) + '</td>').join('') +
            '</tr>'
          ).join('');
          innerContent = '<div style="width:100%;height:100%;overflow:auto;border-radius:inherit;"><table style="width:100%;height:100%;border-collapse:collapse;">' + headerHtml + '<tbody>' + bodyHtml + '</tbody></table></div>';
        } else if (el.type === 'chart') {
          const data = el.chartData || [
            { label: 'Q1', value: 45 },
            { label: 'Q2', value: 78 },
            { label: 'Q3', value: 55 },
            { label: 'Q4', value: 92 },
          ];
          const maxV = Math.max.apply(null, data.map(d => d.value).concat([10]));
          const primaryCol = el.fill || '#6366f1';
          const barsHtml = data.map(d => {
            const pct = Math.round((d.value / maxV) * 100);
            return '<div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:4px;height:100%;justify-content:flex-end;">' +
              '<span style="font-size:10px;font-family:monospace;color:#94a3b8;">' + d.value + '</span>' +
              '<div style="width:70%;max-width:36px;height:' + pct + '%;background:' + primaryCol + ';border-radius:6px 6px 0 0;min-height:4px;"></div>' +
              '<span style="font-size:10px;color:#cbd5e1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;">' + escapeHtml(d.label) + '</span>' +
              '</div>';
          }).join('');
          innerContent = '<div style="width:100%;height:100%;padding:14px;display:flex;flex-direction:column;justify-content:space-between;box-sizing:border-box;">' +
            '<div style="font-size:12px;font-weight:700;color:#f1f5f9;margin-bottom:8px;">' + escapeHtml(el.subTitle || 'Statistik & Grafik') + '</div>' +
            '<div style="flex:1;display:flex;align-items:flex-end;gap:8px;padding-bottom:4px;">' + barsHtml + '</div></div>';
        } else if (el.type === 'progress-bar') {
          const val = Math.min(100, Math.max(0, parseInt(el.content || '75', 10) || 75));
          innerContent = '<div style="display:flex;flex-direction:column;justify-content:center;width:100%;height:100%;padding:4px 8px;">' +
            '<div style="display:flex;justify-content:space-between;font-size:12px;font-weight:600;margin-bottom:6px;color:' + (el.color || '#e2e8f0') + ';">' +
            '<span>' + escapeHtml(el.subTitle || 'Progres Tugas') + '</span><span>' + val + '%</span></div>' +
            '<div style="width:100%;height:10px;background:#334155;border-radius:9999px;overflow:hidden;">' +
            '<div style="width:' + val + '%;height:100%;background:#6366f1;border-radius:9999px;"></div></div></div>';
        } else if (el.type === 'rating') {
          const stars = Math.round(parseFloat(el.content || '5') || 5);
          const starHtml = Array.from({ length: 5 }, (_, i) => '<span style="font-size:18px;color:' + (i < stars ? '#eab308' : '#475569') + ';">★</span>').join('');
          innerContent = '<div style="display:flex;align-items:center;gap:4px;height:100%;padding:0 8px;">' + starHtml +
            (el.subTitle ? '<span style="font-size:12px;margin-left:8px;color:' + (el.color || '#cbd5e1') + ';">' + escapeHtml(el.subTitle) + '</span>' : '') + '</div>';
        } else if (el.type === 'alert-box') {
          innerContent = '<div style="display:flex;align-items:flex-start;gap:10px;height:100%;padding:10px 14px;background:rgba(99,102,241,0.1);border:1px solid rgba(99,102,241,0.3);border-radius:inherit;">' +
            '<span style="font-size:16px;">💡</span><div style="font-size:13px;line-height:1.4;color:' + (el.color || '#e2e8f0') + ';">' + escapeHtml(el.content || 'Catatan penting di sini') + '</div></div>';
        } else if (el.type === 'chat-bubble') {
          innerContent = '<div style="display:flex;flex-direction:column;gap:3px;height:100%;padding:10px 14px;background:#1e293b;border-radius:inherit;">' +
            '<span style="font-size:11px;font-weight:bold;color:#818cf8;">' + escapeHtml(el.subTitle || 'Pengguna') + '</span>' +
            '<p style="font-size:13px;margin:0;color:' + (el.color || '#f1f5f9') + ';">' + escapeHtml(el.content || 'Halo!') + '</p></div>';
        } else if (el.type === 'code-snippet') {
          innerContent = '<pre style="height:100%;padding:10px;background:#0f172a;border-radius:inherit;font-family:monospace;font-size:12px;color:#38bdf8;overflow:hidden;margin:0;"><code>' +
            escapeHtml(el.content || 'const x = 42;') + '</code></pre>';
        } else if (el.type === 'heart') {
          innerContent = '<svg viewBox="0 0 100 100" style="width:100%;height:100%;"><path d="M50 88.9L16.7 55.6C7.6 46.5 7.6 31.8 16.7 22.7c9.1-9.1 23.8-9.1 32.9 0l.4.4.4-.4c9.1-9.1 23.8-9.1 32.9 0 9.1 9.1 9.1 23.8 0 32.9L50 88.9z" fill="' + (el.fill || '#f43f5e') + '" stroke="' + (el.stroke || 'none') + '" stroke-width="' + (el.strokeWidth || 0) + '"/></svg>';
        } else if (el.type === 'diamond') {
          innerContent = '<svg viewBox="0 0 100 100" style="width:100%;height:100%;"><polygon points="50,5 95,50 50,95 5,50" fill="' + (el.fill || '#6366f1') + '" stroke="' + (el.stroke || 'none') + '" stroke-width="' + (el.strokeWidth || 0) + '"/></svg>';
        } else if (el.type === 'triangle') {
          innerContent = '<svg viewBox="0 0 100 100" preserveAspectRatio="none" style="width:100%;height:100%;"><polygon points="50,0 100,100 0,100" fill="' + (el.fill || '#6366f1') + '" stroke="' + (el.stroke || 'none') + '" stroke-width="' + (el.strokeWidth || 0) + '" /></svg>';
        } else if (el.type === 'star') {
          innerContent = '<svg viewBox="0 0 100 100" preserveAspectRatio="none" style="width:100%;height:100%;"><polygon points="50,2 62,38 100,38 69,60 81,96 50,74 19,96 31,60 0,38 38,38" fill="' + (el.fill || '#f59e0b') + '" stroke="' + (el.stroke || 'none') + '" stroke-width="' + (el.strokeWidth || 0) + '" /></svg>';
        } else if (el.type === 'arrow') {
          innerContent = '<svg viewBox="0 0 100 100" preserveAspectRatio="none" style="width:100%;height:100%;"><polygon points="0,35 60,35 60,10 100,50 60,90 60,65 0,65" fill="' + (el.fill || '#3b82f6') + '" stroke="' + (el.stroke || 'none') + '" stroke-width="' + (el.strokeWidth || 0) + '" /></svg>';
        } else if (el.type === 'hexagon') {
          innerContent = '<svg viewBox="0 0 100 100" preserveAspectRatio="none" style="width:100%;height:100%;"><polygon points="25,5 75,5 100,50 75,95 25,95 0,50" fill="' + (el.fill || '#6366f1') + '" stroke="' + (el.stroke || 'none') + '" stroke-width="' + (el.strokeWidth || 0) + '" /></svg>';
        } else if (el.type === 'badge-shape') {
          innerContent = '<div style="display:flex;align-items:center;justify-content:center;width:100%;height:100%;padding:2px 8px;font-size:' + (el.fontSize || 12) + 'px;font-weight:700;color:' + (el.color || '#818cf8') + ';">' + escapeHtml(el.content || el.badgeText || 'BADGE') + '</div>';
        } else if (el.type === 'speech-bubble') {
          innerContent = '<svg viewBox="0 0 100 100" style="width:100%;height:100%;"><path d="M10 20 C10 10, 20 10, 30 10 L70 10 C80 10, 90 10, 90 20 L90 60 C90 70, 80 70, 70 70 L35 70 L20 85 L20 70 L20 70 C10 70, 10 60, 10 50 Z" fill="' + (el.fill || '#1e293b') + '" stroke="' + (el.stroke || '#6366f1') + '" stroke-width="' + (el.strokeWidth || 2) + '"/></svg>';
        } else if (el.type === 'qr-code') {
          const qrUri = (el.meta && el.meta.qrDataUri) || '';
          innerContent = '<div style="width:100%;height:100%;padding:10px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;background:' + (el.fill || '#ffffff') + ';border-radius:inherit;">' +
            '<img src="' + qrUri + '" style="width:100%;height:' + (el.subTitle ? '82%' : '100%') + ';object-fit:contain;" />' +
            (el.subTitle ? '<span style="font-size:10px;font-weight:700;color:#0f172a;text-align:center;">' + escapeHtml(el.subTitle) + '</span>' : '') +
            '</div>';
        } else if (el.type === 'pricing-card') {
          innerContent = '<div style="width:100%;height:100%;padding:16px;display:flex;flex-direction:column;justify-content:space-between;">' +
            '<div><div style="font-size:11px;font-weight:700;color:#818cf8;text-transform:uppercase;">' + escapeHtml(el.subTitle || 'Paket Pro') + '</div>' +
            '<div style="font-size:22px;font-weight:900;color:#ffffff;margin:6px 0;">' + escapeHtml(el.content || 'Rp 99.000') + '</div></div>' +
            '<div style="padding:6px;background:#4f46e5;color:#fff;border-radius:8px;text-align:center;font-size:11px;font-weight:700;">Pilih Paket →</div></div>';
        } else if (el.type === 'timeline-item') {
          innerContent = '<div style="width:100%;height:100%;padding:14px;display:flex;flex-direction:column;justify-content:center;">' +
            '<span style="font-size:10px;color:#818cf8;font-family:monospace;font-weight:700;">' + escapeHtml(el.subTitle || 'Fase 01') + '</span>' +
            '<div style="font-size:13px;font-weight:700;color:#fff;margin:3px 0;">' + escapeHtml(el.name || 'Milestone') + '</div>' +
            '<div style="font-size:11px;color:#94a3b8;">' + escapeHtml(el.content || '') + '</div></div>';
        } else if (el.type === 'testimonial-card') {
          innerContent = '<div style="width:100%;height:100%;padding:14px;display:flex;flex-direction:column;justify-content:space-between;">' +
            '<div style="font-size:12px;font-style:italic;color:#e2e8f0;">"' + escapeHtml(el.content || '') + '"</div>' +
            '<div style="font-size:11px;font-weight:700;color:#818cf8;">' + escapeHtml(el.name || 'Reviewer') + ' • <span style="font-weight:400;color:#94a3b8;">' + escapeHtml(el.subTitle || '') + '</span></div></div>';
        } else if (el.type === 'countdown-timer') {
          const target = escapeHtml(el.subTitle || 'Promo Terbatas');
          const units = (el.content || '02 : 14 : 35 : 12').split(':').map(s => s.trim());
          const labels = ['HARI', 'JAM', 'MENIT', 'DETIK'];
          const timerHtml = units.map((u, i) =>
            '<div style="display:flex;flex-direction:column;align-items:center;background:rgba(15,23,42,0.8);padding:6px 10px;border-radius:8px;border:1px solid rgba(255,255,255,0.08);min-width:44px;">' +
            '<span style="font-size:18px;font-weight:900;font-family:monospace;color:#38bdf8;">' + escapeHtml(u) + '</span>' +
            '<span style="font-size:9px;color:#94a3b8;font-weight:700;">' + (labels[i] || '') + '</span>' +
            '</div>'
          ).join('<span style="font-size:18px;font-weight:900;color:#64748b;">:</span>');
          innerContent = '<div style="width:100%;height:100%;padding:10px 14px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;">' +
            '<span style="font-size:11px;font-weight:700;color:#f1f5f9;">⏱ ' + target + '</span>' +
            '<div style="display:flex;align-items:center;gap:6px;">' + timerHtml + '</div></div>';
        } else if (el.type === 'cart-preview') {
          const items = (el.content || '1x Produk A | 2x Paket Pro').split('|').map(s => s.trim()).filter(Boolean);
          const total = escapeHtml(el.value || 'Rp 299.000');
          const itemsHtml = items.map(it => '<div style="font-size:11px;color:#cbd5e1;padding:2px 0;">• ' + escapeHtml(it) + '</div>').join('');
          innerContent = '<div style="width:100%;height:100%;padding:14px;display:flex;flex-direction:column;justify-content:space-between;box-sizing:border-box;">' +
            '<div style="display:flex;justify-content:space-between;align-items:center;font-size:12px;font-weight:700;color:#f1f5f9;border-bottom:1px solid rgba(255,255,255,0.1);padding-bottom:6px;">' +
            '<span>🛒 ' + escapeHtml(el.subTitle || 'Keranjang Belanja') + '</span><span style="color:#818cf8;">' + items.length + ' item</span></div>' +
            '<div style="flex:1;overflow:hidden;padding:6px 0;">' + itemsHtml + '</div>' +
            '<div style="display:flex;justify-content:space-between;font-size:12px;font-weight:800;color:#fff;border-top:1px solid rgba(255,255,255,0.1);padding-top:6px;">' +
            '<span>Total</span><span style="color:#34d399;">' + total + '</span></div></div>';
        } else if (el.type === 'newsletter-box') {
          const title = escapeHtml(el.subTitle || 'Berlangganan Buletin');
          const desc = escapeHtml(el.content || 'Dapatkan wawasan dan panduan terbaru.');
          innerContent = '<div style="width:100%;height:100%;padding:14px;display:flex;flex-direction:column;justify-content:space-between;box-sizing:border-box;">' +
            '<div><div style="font-size:12px;font-weight:700;color:#fff;">✉ ' + title + '</div><div style="font-size:11px;color:#94a3b8;margin-top:2px;">' + desc + '</div></div>' +
            '<div style="display:flex;gap:6px;margin-top:8px;">' +
            '<input type="text" placeholder="Email Anda..." style="flex:1;background:rgba(15,23,42,0.8);border:1px solid rgba(255,255,255,0.1);border-radius:6px;padding:4px 8px;font-size:11px;color:#fff;outline:none;" readonly />' +
            '<button style="background:#4f46e5;color:#fff;border:none;border-radius:6px;padding:4px 10px;font-size:11px;font-weight:700;cursor:pointer;">Daftar</button></div></div>';
        } else if (el.type === 'trust-badges') {
          const badges = (el.content || 'Garansi 30 Hari | Enkripsi SSL 256-bit | Dukungan 24/7').split('|').map(s => s.trim()).filter(Boolean);
          const badgeItems = badges.map(b => '<span style="display:flex;align-items:center;gap:4px;font-size:11px;color:#cbd5e1;background:rgba(255,255,255,0.04);padding:4px 8px;border-radius:6px;border:1px solid rgba(255,255,255,0.06);"><span style="color:#10b981;">🛡</span> ' + escapeHtml(b) + '</span>').join('');
          innerContent = '<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:space-around;padding:4px 10px;flex-wrap:wrap;gap:6px;">' + badgeItems + '</div>';
        } else if (el.type === 'feature-checklist') {
          const title = escapeHtml(el.subTitle || 'Keunggulan Layanan');
          const items = (el.content || 'Ekspor Resolusi Tinggi | Lisensi Komersial | Akses Prioritas').split('|').map(s => s.trim()).filter(Boolean);
          const listHtml = items.map(it => '<div style="display:flex;align-items:center;gap:6px;font-size:11px;color:#e2e8f0;margin:3px 0;"><span style="color:#10b981;font-weight:900;">✓</span><span>' + escapeHtml(it) + '</span></div>').join('');
          innerContent = '<div style="width:100%;height:100%;padding:14px;display:flex;flex-direction:column;justify-content:space-between;box-sizing:border-box;">' +
            '<div style="font-size:12px;font-weight:700;color:#fff;border-bottom:1px solid rgba(255,255,255,0.08);padding-bottom:4px;">' + title + '</div>' +
            '<div style="flex:1;padding-top:4px;">' + listHtml + '</div></div>';
        } else if (el.type === 'crypto-card') {
          const symbol = escapeHtml(el.subTitle || 'BTC / USDT');
          const price = escapeHtml(el.content || '$96,450.00');
          const change = escapeHtml(el.value || '+3.4%');
          const isUp = !change.startsWith('-');
          innerContent = '<div style="width:100%;height:100%;padding:14px;display:flex;flex-direction:column;justify-content:space-between;box-sizing:border-box;">' +
            '<div style="display:flex;justify-content:space-between;align-items:center;"><span style="font-size:12px;font-weight:700;color:#f1f5f9;">' + symbol + '</span><span style="font-size:11px;font-weight:700;padding:2px 6px;border-radius:4px;background:' + (isUp ? 'rgba(16,185,129,0.15);color:#34d399' : 'rgba(239,68,68,0.15);color:#f87171') + ';">' + change + '</span></div>' +
            '<div style="font-size:22px;font-weight:900;color:#fff;font-family:monospace;">' + price + '</div>' +
            '<div style="height:3px;background:linear-gradient(90deg,' + (isUp ? '#10b981,#06b6d4' : '#ef4444,#f59e0b') + ');border-radius:2px;"></div></div>';
        } else if (el.type === 'kanban-card') {
          const tag = escapeHtml(el.subTitle || 'IN PROGRESS');
          const title = escapeHtml(el.content || 'Optimasi Pipeline Data');
          const meta = escapeHtml(el.value || 'Sprint 4 • P1');
          innerContent = '<div style="width:100%;height:100%;padding:12px;display:flex;flex-direction:column;justify-content:space-between;box-sizing:border-box;">' +
            '<div><span style="font-size:9px;font-weight:800;padding:2px 6px;border-radius:4px;background:#312e81;color:#a5b4fc;letter-spacing:0.05em;">' + tag + '</span>' +
            '<div style="font-size:12px;font-weight:600;color:#f8fafc;margin-top:6px;line-height:1.3;">' + title + '</div></div>' +
            '<div style="display:flex;justify-content:space-between;align-items:center;font-size:10px;color:#94a3b8;border-top:1px solid rgba(255,255,255,0.06);padding-top:6px;">' +
            '<span>' + meta + '</span><span>📌</span></div></div>';
        } else if (el.type === 'navbar') {
          const brand = escapeHtml(el.subTitle || 'App Branding');
          const navLinks = (el.content && el.content.trim() ? el.content : 'Home, Fitur, Harga')
            .split(/[,|]/)
            .map(s => s.trim())
            .filter(Boolean);
          const cta = el.value !== undefined ? escapeHtml(el.value) : 'Masuk';
          const linksHtml = navLinks.map(link => '<span style="color:#cbd5e1;font-size:12px;margin-right:12px;cursor:pointer;">' + escapeHtml(link) + '</span>').join('');
          const ctaHtml = cta ? '<span style="padding:4px 12px;background:#4f46e5;color:#ffffff;border-radius:6px;font-size:12px;font-weight:600;">' + cta + '</span>' : '';
          innerContent = '<div style="display:flex;align-items:center;justify-content:space-between;width:100%;height:100%;padding:0 20px;">' +
            '<div style="display:flex;align-items:center;gap:8px;font-weight:700;color:' + (el.color || '#818cf8') + ';font-size:15px;"><span>⚡</span><span>' + brand + '</span></div>' +
            '<div style="display:flex;align-items:center;">' + linksHtml + ctaHtml + '</div></div>';
        } else if (el.type === 'slider') {
          const val = Math.min(100, Math.max(0, parseInt(el.content || '65', 10) || 65));
          innerContent = '<div style="display:flex;flex-direction:column;justify-content:center;height:100%;padding:4px 10px;">' +
            '<div style="display:flex;justify-content:space-between;font-size:11px;font-weight:600;margin-bottom:4px;color:#cbd5e1;">' +
            '<span>' + escapeHtml(el.subTitle || 'Slider') + '</span><span style="color:#818cf8;font-weight:700;">' + val + '%</span></div>' +
            '<div style="width:100%;height:8px;background:#1e293b;border-radius:9999px;position:relative;">' +
            '<div style="width:' + val + '%;height:100%;background:linear-gradient(90deg,#6366f1,#38bdf8);border-radius:9999px;"></div></div></div>';
        } else if (el.type === 'segmented-control') {
          const options = (el.content || 'Bulanan | Tahunan | Seumur Hidup').split('|').map(s => s.trim()).filter(Boolean);
          const activeOpt = el.value || options[0];
          const btns = options.map(opt =>
            '<div style="flex:1;padding:4px 8px;text-align:center;font-size:11px;font-weight:600;border-radius:8px;' +
            (opt === activeOpt ? 'background:#4f46e5;color:#ffffff;box-shadow:0 1px 2px rgba(0,0,0,0.2);' : 'color:#94a3b8;') +
            '">' + escapeHtml(opt) + '</div>'
          ).join('');
          innerContent = '<div style="display:flex;align-items:center;height:100%;padding:3px;background:rgba(15,23,42,0.6);border-radius:10px;gap:2px;">' + btns + '</div>';
        } else if (el.type === 'credit-card') {
          innerContent = '<div style="height:100%;padding:14px;display:flex;flex-direction:column;justify-content:space-between;color:#ffffff;">' +
            '<div style="display:flex;justify-content:space-between;align-items:center;"><div style="width:32px;height:22px;background:#f59e0b;border-radius:4px;"></div><span style="font-size:12px;">📶</span></div>' +
            '<div style="font-family:monospace;font-size:14px;letter-spacing:2px;font-weight:700;">' + escapeHtml(el.content || '•••• •••• •••• 5892') + '</div>' +
            '<div style="display:flex;justify-content:space-between;font-size:10px;text-transform:uppercase;"><span style="font-weight:600;">' + escapeHtml(el.subTitle || 'CARDHOLDER') + '</span><span>' + escapeHtml(el.value || '09/29') + '</span></div></div>';
        } else if (el.type === 'poll-card') {
          const q = escapeHtml(el.content || 'Pertanyaan Polling');
          const opts = (el.subTitle || 'Opsi A (60%) | Opsi B (40%)').split('|').map(s => s.trim()).filter(Boolean);
          const rows = opts.map(o =>
            '<div style="margin-top:6px;padding:6px 10px;background:#1e293b;border-radius:8px;font-size:11px;color:#e2e8f0;display:flex;justify-content:space-between;">' +
            '<span>' + escapeHtml(o) + '</span><span style="color:#818cf8;font-weight:700;">✓</span></div>'
          ).join('');
          innerContent = '<div style="height:100%;padding:12px;display:flex;flex-direction:column;justify-content:space-between;">' +
            '<div style="font-size:12px;font-weight:700;color:#ffffff;">📊 ' + q + '</div><div>' + rows + '</div></div>';
        } else if (el.type === 'kpi-gauge') {
          const score = escapeHtml(el.content || '94');
          const title = escapeHtml(el.subTitle || 'Skor Performa');
          const status = escapeHtml(el.value || 'Sangat Prima');
          innerContent = '<div style="height:100%;padding:12px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;">' +
            '<div style="font-size:32px;font-weight:900;color:#38bdf8;font-family:monospace;line-height:1;">' + score + '</div>' +
            '<div style="font-size:11px;font-weight:700;color:#f1f5f9;margin-top:4px;">' + title + '</div>' +
            '<div style="font-size:10px;color:#10b981;font-weight:600;margin-top:2px;">● ' + status + '</div></div>';
        } else if (el.type === 'stepper') {
          const steps = (el.content || '1. Akun | 2. Verifikasi | 3. Selesai').split('|').map(s => s.trim()).filter(Boolean);
          const curStep = parseInt(el.value || '2', 10) || 2;
          const items = steps.map((st, i) => {
            const isDone = i + 1 < curStep;
            const isCur = i + 1 === curStep;
            const bg = isCur ? '#4f46e5' : isDone ? '#10b981' : '#334155';
            return '<div style="display:flex;align-items:center;gap:6px;font-size:11px;color:' + (isCur ? '#fff' : '#94a3b8') + ';">' +
              '<div style="width:20px;height:20px;border-radius:9999px;background:' + bg + ';color:#fff;display:flex;align-items:center;justify-content:center;font-size:10px;font-weight:700;">' +
              (isDone ? '✓' : String(i + 1)) + '</div><span>' + escapeHtml(st) + '</span></div>';
          }).join('<div style="flex:1;height:2px;background:#334155;margin:0 4px;"></div>');
          innerContent = '<div style="display:flex;align-items:center;justify-content:space-between;height:100%;padding:0 12px;">' + items + '</div>';
        } else if (el.type === 'browser-mockup') {
          const url = escapeHtml(el.subTitle || 'https://designflow.app');
          const bodyText = escapeHtml(el.content || 'Konten Pratinjau Halaman Web');
          innerContent = '<div style="height:100%;display:flex;flex-direction:column;overflow:hidden;border-radius:inherit;">' +
            '<div style="background:#1e293b;padding:6px 10px;display:flex;align-items:center;gap:8px;border-bottom:1px solid #334155;">' +
            '<div style="display:flex;gap:4px;"><span style="width:8px;height:8px;border-radius:9999px;background:#ef4444;display:inline-block;"></span><span style="width:8px;height:8px;border-radius:9999px;background:#f59e0b;display:inline-block;"></span><span style="width:8px;height:8px;border-radius:9999px;background:#10b981;display:inline-block;"></span></div>' +
            '<div style="flex:1;background:#0f172a;border-radius:4px;padding:2px 8px;font-size:10px;color:#94a3b8;font-family:monospace;truncate;">' + url + '</div></div>' +
            '<div style="flex:1;padding:12px;display:flex;align-items:center;justify-content:center;color:#cbd5e1;font-size:12px;">' + bodyText + '</div></div>';
        } else if (el.type === 'toast-notification') {
          const title = escapeHtml(el.subTitle || 'Notifikasi');
          const msg = escapeHtml(el.content || 'Operasi berhasil dilakukan.');
          innerContent = '<div style="height:100%;padding:8px 12px;display:flex;align-items:center;gap:10px;color:#fff;">' +
            '<div style="width:28px;height:28px;border-radius:8px;background:rgba(16,185,129,0.2);color:#34d399;display:flex;align-items:center;justify-content:center;font-size:14px;">✓</div>' +
            '<div style="flex:1;min-width:0;"><div style="font-size:11px;font-weight:700;color:#fff;">' + title + '</div><div style="font-size:10px;color:#94a3b8;truncate;">' + msg + '</div></div></div>';
        } else if (el.type === 'code-tabs') {
          const langs = (el.subTitle || 'TypeScript | Python | cURL').split('|').map(s => s.trim()).filter(Boolean);
          const activeLang = el.value || langs[0] || 'TypeScript';
          const codeText = el.content || 'const client = new DesignFlowClient();';
          const tabHeaders = langs.map(l =>
            '<span style="padding:2px 8px;border-radius:4px;font-size:10px;font-weight:600;' +
            (l === activeLang ? 'background:#4f46e5;color:#fff;' : 'color:#94a3b8;') + '">' + escapeHtml(l) + '</span>'
          ).join('');
          innerContent = '<div style="height:100%;display:flex;flex-direction:column;overflow:hidden;border-radius:inherit;font-family:monospace;">' +
            '<div style="background:#1e293b;padding:6px 10px;display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #334155;">' +
            '<div style="display:flex;gap:4px;">' + tabHeaders + '</div><span style="font-size:10px;color:#818cf8;">Copy</span></div>' +
            '<pre style="flex:1;margin:0;padding:10px;font-size:11px;color:#c7d2fe;overflow:hidden;white-space:pre;"><code>' + escapeHtml(codeText) + '</code></pre></div>';
        } else if (el.type === 'radial-progress') {
          const pct = Math.min(100, Math.max(0, parseInt(el.content || '78', 10) || 78));
          const label = escapeHtml(el.subTitle || 'Target Tercapai');
          const strokeW = el.strokeWidth || 8;
          const radius = 42;
          const circ = 2 * Math.PI * radius;
          const offset = circ - (pct / 100) * circ;
          innerContent = '<div style="height:100%;padding:10px;display:flex;flex-direction:column;align-items:center;justify-content:center;">' +
            '<div style="position:relative;width:68%;height:68%;display:flex;align-items:center;justify-content:center;">' +
            '<svg viewBox="0 0 100 100" style="width:100%;height:100%;transform:rotate(-90deg);">' +
            '<circle cx="50" cy="50" r="' + radius + '" fill="none" stroke="' + (el.stroke || '#334155') + '" stroke-width="' + strokeW + '" />' +
            '<circle cx="50" cy="50" r="' + radius + '" fill="none" stroke="' + (el.color || '#6366f1') + '" stroke-width="' + strokeW + '" stroke-dasharray="' + circ + '" stroke-dashoffset="' + offset + '" stroke-linecap="round" />' +
            '</svg><div style="position:absolute;font-size:18px;font-weight:900;color:#fff;font-family:monospace;">' + pct + '%</div></div>' +
            (label ? '<span style="font-size:10px;font-weight:600;color:#cbd5e1;margin-top:4px;">' + label + '</span>' : '') +
            '</div>';
        } else if (el.type === 'avatar-stack') {
          const names = (el.content || 'Alex | Maya | Budi | Sarah').split('|').map(s => s.trim()).filter(Boolean);
          const extra = escapeHtml(el.value || '+5');
          const title = escapeHtml(el.subTitle || 'Tim Desain');
          const cols = ['#6366f1', '#06b6d4', '#ec4899', '#10b981'];
          const avatars = names.slice(0, 4).map((n, i) =>
            '<div style="width:28px;height:28px;border-radius:9999px;border:2px solid #0f172a;background:' + cols[i % cols.length] + ';color:#fff;display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:700;margin-left:' + (i === 0 ? '0' : '-8px') + ';">' + escapeHtml(n.charAt(0)) + '</div>'
          ).join('');
          innerContent = '<div style="height:100%;padding:4px 12px;display:flex;align-items:center;gap:10px;">' +
            '<div style="display:flex;align-items:center;">' + avatars +
            (extra ? '<div style="width:28px;height:28px;border-radius:9999px;border:2px solid #0f172a;background:#1e293b;color:#cbd5e1;display:flex;align-items:center;justify-content:center;font-size:10px;font-weight:700;margin-left:-8px;">' + extra + '</div>' : '') +
            '</div>' +
            (title ? '<div style="font-size:11px;font-weight:700;color:#fff;">' + title + '</div>' : '') +
            '</div>';
        } else if (el.type === 'audio-player') {
          innerContent = '<div style="height:100%;padding:6px 14px;display:flex;align-items:center;gap:10px;color:#ffffff;">' +
            '<div style="width:32px;height:32px;border-radius:9999px;background:#6366f1;display:flex;align-items:center;justify-content:center;font-size:12px;">▶</div>' +
            '<div style="flex:1;min-width:0;"><div style="font-size:12px;font-weight:700;truncate;">' + escapeHtml(el.subTitle || 'Audio Track') + '</div>' +
            '<div style="font-size:10px;color:#94a3b8;font-family:monospace;">' + escapeHtml(el.value || '02:18 / 05:40') + '</div></div></div>';
        } else if (el.type === 'bottom-nav') {
          const tabs = (el.content && el.content.trim() ? el.content : 'Beranda, Eksplor, Dompet, Profil')
            .split(/[,|]/)
            .map(s => s.trim())
            .filter(Boolean);
          const tabsHtml = tabs.map((tab, idx) =>
            '<div style="display:flex;flex-direction:column;align-items:center;gap:2px;color:' + (idx === 0 ? '#818cf8' : '#94a3b8') + ';font-size:11px;font-weight:500;"><span>' + escapeHtml(tab) + '</span></div>'
          ).join('');
          innerContent = '<div style="display:flex;align-items:center;justify-content:space-around;width:100%;height:100%;padding:0 12px;">' + tabsHtml + '</div>';
        } else if (el.type === 'input') {
          innerContent = '<div style="display:flex;align-items:center;width:100%;height:100%;padding:0 12px;font-size:13px;color:#94a3b8;border-radius:inherit;">' + escapeHtml(el.placeholder || el.content || 'Ketik sesuatu...') + '</div>';
        } else if (el.type === 'toggle') {
          const isActive = el.content !== 'off';
          innerContent = '<div style="width:100%;height:100%;border-radius:9999px;padding:2px;background:' + (isActive ? (el.fill || '#6366f1') : '#334155') + ';display:flex;align-items:center;justify-content:' + (isActive ? 'flex-end' : 'flex-start') + ';"><div style="height:100%;aspect-ratio:1;border-radius:9999px;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,0.3);"></div></div>';
        } else if (el.type === 'breadcrumb') {
          const parts = (el.content || 'Beranda > Fitur > Detail').split('>').map(s => s.trim()).filter(Boolean);
          const bHtml = parts.map((p, i) => '<span style="color:' + (i === parts.length - 1 ? (el.color || '#fff') : '#94a3b8') + ';font-size:11px;font-weight:600;">' + escapeHtml(p) + '</span>').join('<span style="color:#64748b;font-size:11px;margin:0 4px;">/</span>');
          innerContent = '<div style="display:flex;align-items:center;height:100%;padding:0 8px;">' + bHtml + '</div>';
        } else if (el.type === 'accordion-item') {
          const title = escapeHtml(el.subTitle || 'Judul Pertanyaan FAQ');
          const body = escapeHtml(el.content || 'Jawaban detail penjelasan pertanyaan.');
          innerContent = '<div style="height:100%;padding:10px 14px;display:flex;flex-direction:column;justify-content:space-between;border-radius:inherit;"><div style="display:flex;justify-content:space-between;align-items:center;font-size:12px;font-weight:700;color:#fff;"><span>' + title + '</span><span style="color:#818cf8;">▼</span></div><div style="font-size:11px;color:#94a3b8;margin-top:4px;">' + body + '</div></div>';
        } else if (el.content) {
          innerContent = '<div style="' + fontStyle + '; padding: 4px 6px;">' + escapeHtml(el.content) + '</div>';
        }

        const interactiveAttrs = el.linkToSlideId ? ' data-link-slide="' + el.linkToSlideId + '" style="' + style + '; cursor: pointer;"' : ' style="' + style + '"';
        html += '<div class="slide-element' + animClass + '"' + interactiveAttrs + '>' + innerContent + '</div>';
      });

      // Dynamic Slide Number Badge
      if (slideNumberConfig.show) {
        const isCover = index === 0;
        if (!isCover || !slideNumberConfig.skipCover) {
          let numText = '';
          const cur = index + 1;
          const tot = slides.length;
          if (slideNumberConfig.format === 'number_only') numText = String(cur);
          else if (slideNumberConfig.format === 'fraction') numText = cur + ' / ' + tot;
          else if (slideNumberConfig.format === 'dot_prefix') numText = '• ' + cur;
          else numText = cur + ' / ' + tot;

          const posStyles = {
            'bottom-right': 'bottom: 28px; right: 36px;',
            'bottom-left': 'bottom: 28px; left: 36px;',
            'bottom-center': 'bottom: 28px; left: 50%; transform: translateX(-50%);',
            'top-right': 'top: 28px; right: 36px;',
            'top-left': 'top: 28px; left: 36px;',
          }[slideNumberConfig.position || 'bottom-right'] || 'bottom: 28px; right: 36px;';

          html += '<div style="position:absolute;' + posStyles + 'font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:15px;font-weight:700;padding:3px 10px;border-radius:9999px;background:rgba(15,23,42,0.65);color:#e2e8f0;border:1px solid rgba(255,255,255,0.12);backdrop-filter:blur(8px);z-index:9000;pointer-events:none;user-select:none;">' + escapeHtml(numText) + '</div>';
        }
      }

      // Smooth slide transition
      const transAnim = getSlideTransitionAnimation(slide, direction);
      wrapper.className = transAnim;
      wrapper.style.opacity = '0';
      wrapper.innerHTML = html;
      wrapper.querySelectorAll('[data-link-slide]').forEach(node => {
        node.addEventListener('click', e => {
          e.stopPropagation();
          const targetId = node.getAttribute('data-link-slide');
          const targetIdx = slides.findIndex(s => s.id === targetId);
          if (targetIdx !== -1) {
            renderSlide(targetIdx, targetIdx > currentIndex ? 'forward' : 'backward');
          }
        });
      });
      resizeSlide();
      requestAnimationFrame(() => {
        wrapper.style.opacity = '1';
      });
    }

    let currentScale = 1;
    function resizeSlide() {
      const slide = slides[currentIndex] || { width: 1920, height: 1080 };
      const w = slide.width || 1920;
      const h = slide.height || 1080;
      currentScale = Math.min((window.innerWidth * 0.98) / w, (window.innerHeight * 0.98) / h);
      wrapper.style.setProperty('--df-scale', currentScale);
      wrapper.style.transform = 'translate(-50%, -50%) scale(' + currentScale + ')';
    }

    function getSlideTransitionAnimation(slide, direction) {
      let tIn = slide.transitionIn || slide.transition || 'fade';
      if (tIn === 'none') return '';
      if (direction === 'backward') {
        if (tIn === 'slide' || tIn === 'slide-right') tIn = 'slide-left';
        else if (tIn === 'slide-left') tIn = 'slide-right';
        else if (tIn === 'slide-vertical' || tIn === 'slide-up') tIn = 'slide-down';
        else if (tIn === 'slide-down') tIn = 'slide-up';
      }
      return 'df-trans-' + tIn;
    }

    function goToNext() {
      if (currentIndex < slides.length - 1) {
        renderSlide(currentIndex + 1, 'forward');
      }
    }

    function goToPrev() {
      if (currentIndex > 0) {
        renderSlide(currentIndex - 1, 'backward');
      }
    }

    function toggleFullscreen() {
      if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen().catch(() => {});
      } else {
        document.exitFullscreen().catch(() => {});
      }
    }

    function toggleLaser() {
      isLaserActive = !isLaserActive;
      laserPointer.style.display = isLaserActive ? 'block' : 'none';
      if (laserBtn) {
        laserBtn.style.color = isLaserActive ? '#ef4444' : '#94a3b8';
      }
    }

    let isAutoPlaying = false;
    let autoPlayTimer = null;
    const autoPlayIntervalSec = 5;
    const autoplayBtn = document.getElementById('autoplay-btn');

    function toggleAutoPlay(force) {
      isAutoPlaying = (force !== undefined) ? force : !isAutoPlaying;
      if (autoPlayTimer) {
        clearInterval(autoPlayTimer);
        autoPlayTimer = null;
      }
      if (isAutoPlaying) {
        if (autoplayBtn) {
          autoplayBtn.innerText = '⏸ Stop';
          autoplayBtn.style.color = '#38bdf8';
          autoplayBtn.style.borderColor = '#38bdf8';
        }
        autoPlayTimer = setInterval(() => {
          if (currentIndex >= slides.length - 1) {
            renderSlide(0, 'forward');
          } else {
            goToNext();
          }
        }, autoPlayIntervalSec * 1000);
      } else {
        if (autoplayBtn) {
          autoplayBtn.innerText = '⏯ Auto-Play';
          autoplayBtn.style.color = '';
          autoplayBtn.style.borderColor = '';
        }
      }
    }

    const gridModal = document.getElementById('grid-modal');
    const helpModal = document.getElementById('help-modal');
    const gridSearch = document.getElementById('grid-search');
    const gridItems = document.getElementById('grid-items');

    function renderGridItems(filterText) {
      const q = (filterText || '').toLowerCase().trim();
      let cardsHtml = '';
      slides.forEach((s, idx) => {
        const title = s.title || ('Slide ' + (idx + 1));
        if (q && !title.toLowerCase().includes(q) && !(s.notes || '').toLowerCase().includes(q)) {
          return;
        }
        const isActive = idx === currentIndex;
        cardsHtml += '<div class="grid-slide-card' + (isActive ? ' active' : '') + '" data-slide-index="' + idx + '">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;font-size:11px;font-weight:700;color:' + (isActive ? '#818cf8' : '#94a3b8') + ';">' +
          '<span>#' + (idx + 1) + '</span>' + (isActive ? '<span style="font-size:9px;background:#4f46e5;color:#fff;padding:1px 6px;border-radius:4px;">AKTIF</span>' : '') + '</div>' +
          '<div style="font-size:12px;font-weight:600;color:#f1f5f9;margin-top:4px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">' + escapeHtml(title) + '</div>' +
          '<div style="font-size:10px;color:#64748b;margin-top:2px;">' + (s.elements ? s.elements.length : 0) + ' elemen</div>' +
          '</div>';
      });
      gridItems.innerHTML = cardsHtml || '<div style="color:#94a3b8;font-size:12px;padding:20px;text-align:center;grid-column:1/-1;">Tidak ada slide yang cocok dengan pencarian</div>';
      gridItems.querySelectorAll('.grid-slide-card').forEach(el => {
        el.addEventListener('click', () => {
          const target = parseInt(el.getAttribute('data-slide-index'), 10);
          if (!isNaN(target)) {
            renderSlide(target, target > currentIndex ? 'forward' : 'backward');
            toggleGrid(false);
          }
        });
      });
    }

    function toggleGrid(show) {
      const isVisible = show !== undefined ? show : (gridModal.style.display !== 'flex');
      gridModal.style.display = isVisible ? 'flex' : 'none';
      if (isVisible) {
        toggleHelp(false);
        gridSearch.value = '';
        renderGridItems('');
        gridSearch.focus();
      }
    }

    function toggleHelp(show) {
      const isVisible = show !== undefined ? show : (helpModal.style.display !== 'flex');
      helpModal.style.display = isVisible ? 'flex' : 'none';
      if (isVisible) {
        toggleGrid(false);
      }
    }

    gridSearch.addEventListener('input', e => {
      renderGridItems(e.target.value);
    });
    document.getElementById('grid-close').addEventListener('click', () => toggleGrid(false));
    document.getElementById('help-close').addEventListener('click', () => toggleHelp(false));
    document.getElementById('grid-btn').addEventListener('click', () => toggleGrid());
    document.getElementById('help-btn').addEventListener('click', () => toggleHelp());
    gridModal.addEventListener('click', e => { if (e.target === gridModal) toggleGrid(false); });
    helpModal.addEventListener('click', e => { if (e.target === helpModal) toggleHelp(false); });

    window.addEventListener('mousemove', e => {
      if (isLaserActive) {
        laserPointer.style.left = e.clientX + 'px';
        laserPointer.style.top = e.clientY + 'px';
      }
    });

    window.addEventListener('resize', resizeSlide);
    window.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        toggleGrid(false);
        toggleHelp(false);
        if (showNotes) {
          showNotes = false;
          notesDrawer.style.display = 'none';
        }
      } else if (e.key.toLowerCase() === 'g') {
        e.preventDefault();
        toggleGrid();
      } else if (e.key === '?' || (e.key.toLowerCase() === 'h' && !e.ctrlKey && !e.metaKey)) {
        e.preventDefault();
        toggleHelp();
      } else if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') {
        e.preventDefault();
        goToNext();
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        goToPrev();
      } else if (e.key.toLowerCase() === 'f') {
        e.preventDefault();
        toggleFullscreen();
      } else if (e.key.toLowerCase() === 'l') {
        e.preventDefault();
        toggleLaser();
      } else if (e.key.toLowerCase() === 'a' && !e.ctrlKey && !e.metaKey && !e.altKey) {
        e.preventDefault();
        toggleAutoPlay();
      } else if (e.key.toLowerCase() === 'n') {
        e.preventDefault();
        showNotes = !showNotes;
        notesDrawer.style.display = showNotes ? 'block' : 'none';
      } else if (e.key.toLowerCase() === 'b') {
        blankMode = blankMode === 'black' ? 'none' : 'black';
        blankOverlay.className = blankMode;
      } else if (e.key.toLowerCase() === 'w') {
        blankMode = blankMode === 'white' ? 'none' : 'white';
        blankOverlay.className = blankMode;
      } else if (e.key === 'Home') {
        renderSlide(0, 'backward');
      } else if (e.key === 'End') {
        renderSlide(slides.length - 1, 'forward');
      } else if (e.key >= '1' && e.key <= '9') {
        const target = parseInt(e.key) - 1;
        if (target < slides.length) {
          renderSlide(target, target > currentIndex ? 'forward' : 'backward');
        }
      }
    });

    // Mobile & Tablet Touch Swipe Navigation
    let touchStartX = 0;
    let touchStartY = 0;
    window.addEventListener('touchstart', e => {
      if (e.touches.length > 0) {
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
      }
    }, { passive: true });

    window.addEventListener('touchend', e => {
      if (e.changedTouches.length > 0) {
        const deltaX = e.changedTouches[0].clientX - touchStartX;
        const deltaY = e.changedTouches[0].clientY - touchStartY;
        if (Math.abs(deltaX) > 45 && Math.abs(deltaX) > Math.abs(deltaY) * 1.4) {
          if (deltaX < 0) goToNext();
          else goToPrev();
        }
      }
    }, { passive: true });

    document.getElementById('prev-btn').addEventListener('click', goToPrev);
    document.getElementById('next-btn').addEventListener('click', goToNext);
    document.getElementById('laser-btn').addEventListener('click', toggleLaser);
    if (autoplayBtn) autoplayBtn.addEventListener('click', () => toggleAutoPlay());
    document.getElementById('fs-btn').addEventListener('click', toggleFullscreen);
    document.getElementById('notes-btn').addEventListener('click', () => {
      showNotes = !showNotes;
      notesDrawer.style.display = showNotes ? 'block' : 'none';
    });

    function escapeHtml(str) {
      if (!str) return '';
      return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
    }

    // Initialize first slide
    renderSlide(0);
  </script>
</body>
</html>`;
}

function escapeHtml(str: string): string {
  if (!str) return "";
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

export const exportToHtml = generateStandaloneHtmlPresentation;
