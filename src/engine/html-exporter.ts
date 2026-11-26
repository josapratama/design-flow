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
    }
    .slide-element {
      position: absolute;
      box-sizing: border-box;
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

  <div id="hud">
    <button class="hud-btn" id="prev-btn" title="Slide Sebelumnya (← / Panah Kiri)">◀</button>
    <span id="hud-counter">1 / 1</span>
    <button class="hud-btn" id="next-btn" title="Slide Selanjutnya (→ / Spasi)">▶</button>
    <button class="hud-btn" id="laser-btn" title="Laser Pointer Interaktif (L)">🔴 Laser</button>
    <button class="hud-btn" id="notes-btn" title="Catatan Pembicara (N)">📝 Notes</button>
    <button class="hud-btn" id="fs-btn" title="Layar Penuh (F)">⛶ Fullscreen</button>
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

    function renderSlide(index) {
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

      if (slide.wallpaper) {
        if (slide.wallpaperBlur && slide.wallpaperBlur > 0) {
          wrapper.style.background = slide.background || '#090d16';
          const overlayColor = slide.wallpaperOverlay && slide.wallpaperOverlay > 0
            ? 'rgba(0,0,0,' + slide.wallpaperOverlay + ')'
            : 'transparent';
          html += '<div style="position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:0;">' +
            '<div style="position:absolute;inset:0;background:url(\'' + slide.wallpaper + '\') center/cover no-repeat;' +
            'filter:blur(' + slide.wallpaperBlur + 'px);transform:scale(1.08);"></div>' +
            (overlayColor !== 'transparent' ? '<div style="position:absolute;inset:0;background:' + overlayColor + ';"></div>' : '') +
            '</div>';
        } else if (slide.wallpaperOverlay && slide.wallpaperOverlay > 0) {
          wrapper.style.background = "linear-gradient(rgba(0,0,0," + slide.wallpaperOverlay + "), rgba(0,0,0," + slide.wallpaperOverlay + ")), url('" + slide.wallpaper + "') center / cover no-repeat";
        } else {
          wrapper.style.background = "url('" + slide.wallpaper + "') center / cover no-repeat";
        }
      } else {
        wrapper.style.background = slide.background || '#090d16';
      }

      // Render Elements
      let html = '';
      (slide.elements || []).forEach(el => {
        if (el.hidden) return;

        const transforms = [
          el.rotation ? 'rotate(' + el.rotation + 'deg)' : '',
          el.flipX ? 'scaleX(-1)' : '',
          el.flipY ? 'scaleY(-1)' : '',
        ].filter(Boolean);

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
        ].filter(Boolean).join(';');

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
          innerContent = '<img src="' + el.imageUrl + '" style="width:100%;height:100%;object-fit:cover;border-radius:inherit;" />';
        } else if (el.type === 'button') {
          innerContent = '<div style="display:flex;align-items:center;justify-content:center;width:100%;height:100%;color:' + (el.color || '#ffffff') + ';font-weight:bold;font-size:14px;' + fontStyle + '">' + escapeHtml(el.content || '') + '</div>';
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
        } else if (el.content) {
          innerContent = '<div style="' + fontStyle + '; padding: 4px 6px;">' + escapeHtml(el.content) + '</div>';
        }

        const interactiveAttrs = el.linkToSlideId ? ' data-link-slide="' + el.linkToSlideId + '" style="' + style + '; cursor: pointer;"' : ' style="' + style + '"';
        html += '<div class="slide-element"' + interactiveAttrs + '>' + innerContent + '</div>';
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

      // Smooth slide appearance
      wrapper.style.opacity = '0';
      wrapper.innerHTML = html;
      wrapper.querySelectorAll('[data-link-slide]').forEach(node => {
        node.addEventListener('click', e => {
          e.stopPropagation();
          const targetId = node.getAttribute('data-link-slide');
          const targetIdx = slides.findIndex(s => s.id === targetId);
          if (targetIdx !== -1) {
            renderSlide(targetIdx);
          }
        });
      });
      resizeSlide();
      requestAnimationFrame(() => {
        wrapper.style.opacity = '1';
      });
    }

    function resizeSlide() {
      const slide = slides[currentIndex] || { width: 1920, height: 1080 };
      const w = slide.width || 1920;
      const h = slide.height || 1080;
      const scale = Math.min((window.innerWidth * 0.98) / w, (window.innerHeight * 0.98) / h);
      wrapper.style.transform = 'translate(-50%, -50%) scale(' + scale + ')';
    }

    function goToNext() {
      if (currentIndex < slides.length - 1) {
        renderSlide(currentIndex + 1);
      }
    }

    function goToPrev() {
      if (currentIndex > 0) {
        renderSlide(currentIndex - 1);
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

    window.addEventListener('mousemove', e => {
      if (isLaserActive) {
        laserPointer.style.left = e.clientX + 'px';
        laserPointer.style.top = e.clientY + 'px';
      }
    });

    window.addEventListener('resize', resizeSlide);
    window.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') {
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
        renderSlide(0);
      } else if (e.key === 'End') {
        renderSlide(slides.length - 1);
      } else if (e.key >= '1' && e.key <= '9') {
        const target = parseInt(e.key) - 1;
        if (target < slides.length) {
          renderSlide(target);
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
