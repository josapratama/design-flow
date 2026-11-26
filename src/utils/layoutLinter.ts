import { Slide, DesignElement, DesignProject } from '../types';

export interface LayoutIssue {
  id: string;
  slideId: string;
  elementId?: string;
  elementName?: string;
  type:
    | 'OUT_OF_BOUNDS'
    | 'TEXT_OVERFLOW'
    | 'COLLISION'
    | 'NARROW_BADGE'
    | 'CONTRAST_DEFICIT'
    | 'BROKEN_LINK'
    | 'DUPLICATE_STACK'
    | 'ACCESSIBILITY_DEFICIT'
    | 'DUPLICATE_SLIDE_TITLE'
    | 'IMAGE_TEXT_CONTRAST'
    | 'EMPTY_IMAGE';
  severity: 'warning' | 'error' | 'info';
  message: string;
  suggestion: string;
}

/**
 * Calculates perceived relative luminance of a hex color (0 to 255)
 */
function getHexLuminance(hex: string): number {
  const clean = hex.replace('#', '').trim();
  if (clean.length === 3) {
    const r = parseInt(clean[0] + clean[0], 16);
    const g = parseInt(clean[1] + clean[1], 16);
    const b = parseInt(clean[2] + clean[2], 16);
    return 0.299 * r + 0.587 * g + 0.114 * b;
  }
  if (clean.length >= 6) {
    const r = parseInt(clean.substring(0, 2), 16) || 0;
    const g = parseInt(clean.substring(2, 4), 16) || 0;
    const b = parseInt(clean.substring(4, 6), 16) || 0;
    return 0.299 * r + 0.587 * g + 0.114 * b;
  }
  return 128;
}

let cachedCanvasContext: CanvasRenderingContext2D | null = null;
function getCanvasContext(): CanvasRenderingContext2D | null {
  if (cachedCanvasContext) return cachedCanvasContext;
  if (typeof document !== 'undefined' && typeof document.createElement === 'function') {
    try {
      const canvas = document.createElement('canvas');
      cachedCanvasContext = canvas.getContext('2d');
    } catch {
      cachedCanvasContext = null;
    }
  }
  return cachedCanvasContext;
}

/**
 * Estimates required height for textual content given container width and font size.
 * Utilizes Canvas 2D measureText when running in DOM for pixel-perfect word-wrapping,
 * with reliable proportional heuristic fallback in headless/test environments.
 */
export function estimateTextRequiredHeight(
  content: string,
  width: number,
  fontSize: number,
  lineHeight: number = 1.3,
  fontFamily: string = 'Inter, sans-serif'
): number {
  if (!content || width <= 0) return 0;
  const singleLineHeight = fontSize * lineHeight;
  const paragraphs = content.split('\n');

  const ctx = getCanvasContext();
  if (ctx) {
    try {
      ctx.font = `${fontSize}px ${fontFamily}`;
      let totalLines = 0;

      for (const para of paragraphs) {
        if (!para.trim()) {
          totalLines += 1;
          continue;
        }

        const words = para.split(/\s+/).filter(Boolean);
        let currentLine = '';

        for (const word of words) {
          const testLine = currentLine ? `${currentLine} ${word}` : word;
          const metrics = ctx.measureText(testLine);
          if (metrics.width > width && currentLine) {
            totalLines += 1;
            currentLine = word;
          } else {
            currentLine = testLine;
          }
        }
        if (currentLine) {
          totalLines += 1;
        }
      }

      return Math.ceil(totalLines * singleLineHeight);
    } catch {
      // Fallback below
    }
  }

  // Proportional sans-serif fallback heuristic:
  const avgCharWidth = fontSize * 0.52;
  const charsPerLine = Math.max(1, Math.floor(width / avgCharWidth));

  let totalLines = 0;
  for (const para of paragraphs) {
    if (para.length === 0) {
      totalLines += 1;
    } else {
      totalLines += Math.max(1, Math.ceil(para.length / charsPerLine));
    }
  }

  return Math.ceil(totalLines * singleLineHeight);
}

/**
 * Scans a slide for layout, typography, overlap, and readability issues
 */
export function lintSlide(slide: Slide, allSlides?: Slide[]): LayoutIssue[] {
  const issues: LayoutIssue[] = [];
  const slideW = slide.width || 1920;
  const slideH = slide.height || 1080;
  const slideBgLum = getHexLuminance(slide.background || '#0f172a');
  const validSlideIds = allSlides && allSlides.length > 0 ? new Set(allSlides.map((s) => s.id)) : null;

  const visibleElements = slide.elements.filter((el) => !el.hidden);

  visibleElements.forEach((el) => {
    // 1. Check Out of Canvas Bounds
    if (el.x < -10 || el.y < -10 || el.x + el.width > slideW + 10 || el.y + el.height > slideH + 10) {
      issues.push({
        id: `oob_${el.id}`,
        slideId: slide.id,
        elementId: el.id,
        elementName: el.name || el.type,
        type: 'OUT_OF_BOUNDS',
        severity: 'warning',
        message: `Elemen "${el.name || el.type}" melintasi batas luar kanvas slide (${el.x}, ${el.y}).`,
        suggestion: 'Posisikan elemen kembali ke dalam area aman kanvas.',
      });
    }

    // 2. Check Text Overflow in text/heading/quote/card/speech-bubble
    if (['heading', 'text', 'quote', 'card', 'speech-bubble'].includes(el.type) && el.content && el.width > 0 && el.height > 0) {
      const fontSize = el.fontSize || (el.type === 'heading' ? 36 : el.type === 'card' ? 18 : 20);
      const padding = el.type === 'card' || el.type === 'speech-bubble' ? 32 : 12;
      const effectiveW = Math.max(20, el.width - padding);
      const estHeight = estimateTextRequiredHeight(
        el.content,
        effectiveW,
        fontSize,
        el.lineHeight || 1.3,
        el.fontFamily || 'Inter, sans-serif'
      ) + padding;

      if (estHeight > el.height * 1.2) {
        issues.push({
          id: `overflow_${el.id}`,
          slideId: slide.id,
          elementId: el.id,
          elementName: el.name || el.type,
          type: 'TEXT_OVERFLOW',
          severity: 'error',
          message: `Teks "${el.content.slice(0, 25)}..." diperkirakan meluap dari kotaknya (perlu ~${estHeight}px, tersedia ${el.height}px).`,
          suggestion: 'Tingkatkan tinggi kotak teks atau gunakan auto-fix untuk memperluasnya secara otomatis.',
        });
      }
    }

    // 3. Check Narrow Badge Pill
    if (el.type === 'text' && el.content && (el.content.startsWith('✦') || el.content.startsWith('•'))) {
      const minReqW = Math.ceil((el.content.length + 3) * 9.2);
      if (el.width < minReqW) {
        issues.push({
          id: `narrow_badge_${el.id}`,
          slideId: slide.id,
          elementId: el.id,
          elementName: el.name || el.type,
          type: 'NARROW_BADGE',
          severity: 'warning',
          message: `Badge tag "${el.content.slice(0, 20)}..." terlalu sempit (${el.width}px, perlu ~${minReqW}px) sehingga berpotensi terpotong.`,
          suggestion: 'Perlebar badge tag agar teks pas dalam satu baris elegan.',
        });
      }
    }

    // 4. Contrast Deficit Check
    if (['heading', 'text', 'quote'].includes(el.type) && el.color && (!el.fill || el.fill === 'transparent')) {
      const textLum = getHexLuminance(el.color);
      const diff = Math.abs(textLum - slideBgLum);
      if (diff < 35) {
        issues.push({
          id: `contrast_${el.id}`,
          slideId: slide.id,
          elementId: el.id,
          elementName: el.name || el.type,
          type: 'CONTRAST_DEFICIT',
          severity: 'warning',
          message: `Kontras teks "${el.name || el.type}" sangat rendah terhadap warna latar slide.`,
          suggestion: 'Tingkatkan kontras warna teks agar mudah dibaca audiens.',
        });
      }
    }

    // 5. Check Broken Prototyping Slide Link
    if (el.linkToSlideId && validSlideIds && !validSlideIds.has(el.linkToSlideId)) {
      issues.push({
        id: `broken_link_${el.id}`,
        slideId: slide.id,
        elementId: el.id,
        elementName: el.name || el.type,
        type: 'BROKEN_LINK',
        severity: 'error',
        message: `Elemen "${el.name || el.type}" menautkan ke slide yang sudah dihapus atau tidak valid (${el.linkToSlideId}).`,
        suggestion: 'Perbaiki tautan ke slide aktif terdekat atau bersihkan tautan rusak secara otomatis.',
      });
    }

    // 6. Check Accessibility Deficit (Font size < 14px or missing image descriptive name)
    if (['heading', 'text', 'quote'].includes(el.type) && el.fontSize && el.fontSize < 14) {
      issues.push({
        id: `a11y_font_${el.id}`,
        slideId: slide.id,
        elementId: el.id,
        elementName: el.name || el.type,
        type: 'ACCESSIBILITY_DEFICIT',
        severity: 'warning',
        message: `Ukuran font pada "${el.name || el.type}" (${el.fontSize}px) terlalu kecil untuk audiens presentasi (min 14px).`,
        suggestion: 'Tingkatkan ukuran font minimal 14px agar mudah dibaca.',
      });
    } else if (el.type === 'image' && (!el.name || el.name.trim().toLowerCase() === 'image' || el.name.trim().toLowerCase() === 'gambar')) {
      issues.push({
        id: `a11y_img_${el.id}`,
        slideId: slide.id,
        elementId: el.id,
        elementName: el.name || el.type,
        type: 'ACCESSIBILITY_DEFICIT',
        severity: 'info',
        message: `Gambar tidak memiliki nama deskriptif atau teks alternatif (alt).`,
        suggestion: 'Beri nama deskriptif pada gambar untuk mempermudah aksesibilitas dan navigasi layer.',
      });
    }

    if (el.type === 'image' && (!el.imageUrl || !el.imageUrl.trim()) && (!el.content || !el.content.trim())) {
      issues.push({
        id: `empty_img_${el.id}`,
        slideId: slide.id,
        elementId: el.id,
        elementName: el.name || 'Kotak Gambar',
        type: 'EMPTY_IMAGE',
        severity: 'warning',
        message: `Elemen gambar "${el.name || 'Kotak Gambar'}" tidak memiliki sumber file foto (kosong).`,
        suggestion: 'Pasang URL gambar atau unggah foto agar elemen tidak tampil kosong saat dipresentasikan.',
      });
    }
  });

  // 6. Check Duplicate Ghost Stacks (identical elements placed exactly on top of each other)
  for (let i = 0; i < visibleElements.length; i++) {
    for (let j = i + 1; j < visibleElements.length; j++) {
      const a = visibleElements[i];
      const b = visibleElements[j];
      if (
        a.type === b.type &&
        Math.abs(a.x - b.x) < 2 &&
        Math.abs(a.y - b.y) < 2 &&
        Math.abs(a.width - b.width) < 2 &&
        Math.abs(a.height - b.height) < 2 &&
        (a.content === b.content || (!a.content && !b.content))
      ) {
        issues.push({
          id: `dup_stack_${b.id}`,
          slideId: slide.id,
          elementId: b.id,
          elementName: b.name || b.type,
          type: 'DUPLICATE_STACK',
          severity: 'warning',
          message: `Elemen "${b.name || b.type}" menumpuk identik persis di atas elemen lain (${Math.round(b.x)}, ${Math.round(b.y)}).`,
          suggestion: 'Hapus elemen tumpukan duplikat untuk merapikan kanvas dan menghemat memori.',
        });
      }
    }
  }

  // 5. Check Collisions Between Consecutive Elements
  for (let i = 0; i < visibleElements.length; i++) {
    for (let j = i + 1; j < visibleElements.length; j++) {
      const a = visibleElements[i];
      const b = visibleElements[j];

      // Only check vertical collision for textual / card elements on same column
      if (
        ['heading', 'text', 'quote', 'rect', 'card'].includes(a.type) &&
        ['heading', 'text', 'quote', 'rect', 'card'].includes(b.type)
      ) {
        // Horizontal overlap
        const hOverlap = Math.min(a.x + a.width, b.x + b.width) - Math.max(a.x, b.x);
        if (hOverlap > 80) {
          // Vertical collision (b directly on top of a or a on top of b)
          const isAAboveB = a.y <= b.y && a.y + a.height > b.y + 4;
          const isBAboveA = b.y <= a.y && b.y + b.height > a.y + 4;
          if (isAAboveB || isBAboveA) {
            const upper = isAAboveB ? a : b;
            const lower = isAAboveB ? b : a;
            // Ignore intentional background cards behind text
            if (upper.type === 'rect' && upper.width > 300 && upper.height > 200 && lower.type === 'text') {
              continue;
            }
            issues.push({
              id: `collision_${upper.id}_${lower.id}`,
              slideId: slide.id,
              elementId: lower.id,
              elementName: `${upper.name || upper.type} & ${lower.name || lower.type}`,
              type: 'COLLISION',
              severity: 'error',
              message: `Elemen "${upper.name || upper.type}" bertabrakan/tumpang-tindih vertikal dengan "${lower.name || lower.type}".`,
              suggestion: 'Geser elemen ke bawah agar memiliki jeda jarak yang nyaman.',
            });
          }
        }
      }

      // Check Text directly on Image without background or shadow protection
      const isTextA = ['heading', 'text', 'quote'].includes(a.type);
      const isImageB = ['image', 'avatar'].includes(b.type);
      const isTextB = ['heading', 'text', 'quote'].includes(b.type);
      const isImageA = ['image', 'avatar'].includes(a.type);

      if ((isTextA && isImageB) || (isTextB && isImageA)) {
        const textEl = isTextA ? a : b;
        const imgEl = isTextA ? b : a;
        const overlapX = Math.min(textEl.x + textEl.width, imgEl.x + imgEl.width) - Math.max(textEl.x, imgEl.x);
        const overlapY = Math.min(textEl.y + textEl.height, imgEl.y + imgEl.height) - Math.max(textEl.y, imgEl.y);

        if (overlapX > 40 && overlapY > 20) {
          const hasProtection =
            (textEl.fill && textEl.fill !== 'transparent') ||
            (textEl.shadow && textEl.shadow !== 'none');

          if (!hasProtection) {
            issues.push({
              id: `img_contrast_${textEl.id}_${imgEl.id}`,
              slideId: slide.id,
              elementId: textEl.id,
              elementName: textEl.name || textEl.type,
              type: 'IMAGE_TEXT_CONTRAST',
              severity: 'warning',
              message: `Teks "${textEl.name || textEl.type}" berada di atas gambar tanpa bayangan atau latar pelindung.`,
              suggestion: 'Tambahkan efek bayangan (Drop Shadow) agar teks terbaca jelas di atas gambar.',
            });
          }
        }
      }
    }
  }

  // 7. Check Duplicate Slide Title across the deck
  if (allSlides && allSlides.length > 1 && slide.title && slide.title.trim()) {
    const cleanTitle = slide.title.trim().toLowerCase();
    const otherWithSameTitle = allSlides.find(
      (s) => s.id !== slide.id && s.title && s.title.trim().toLowerCase() === cleanTitle,
    );
    if (otherWithSameTitle) {
      const otherIndex = allSlides.findIndex((s) => s.id === otherWithSameTitle.id);
      issues.push({
        id: `dup_title_${slide.id}`,
        slideId: slide.id,
        elementName: slide.title,
        type: 'DUPLICATE_SLIDE_TITLE',
        severity: 'info',
        message: `Judul slide "${slide.title}" sama persis dengan Slide ${otherIndex + 1}.`,
        suggestion: 'Bedakan judul antar slide untuk memperjelas topik dan memudahkan audiens mengikuti alur materi.',
      });
    }
  }

  return issues;
}

/**
 * Scans an entire project across all slides and summarizes issues
 */
export function lintProject(slides: Slide[]): {
  totalIssues: number;
  issuesBySlide: Record<string, LayoutIssue[]>;
} {
  const issuesBySlide: Record<string, LayoutIssue[]> = {};
  let totalIssues = 0;

  slides.forEach((s) => {
    const issues = lintSlide(s, slides);
    if (issues.length > 0) {
      issuesBySlide[s.id] = issues;
      totalIssues += issues.length;
    }
  });

  return { totalIssues, issuesBySlide };
}

/**
 * Automatically repairs layout issues on a single slide:
 * - Clamps out-of-bounds positions
 * - Expands overflowing text heights
 * - Widens narrow badge tags and their companion background pills
 * - Shifts colliding elements downward
 * - Fixes low-contrast text colors
 * - Removes broken prototype slide links
 */
export function autoFixSlide(slide: Slide, validSlideIds?: Set<string>): { fixedSlide: Slide; fixCount: number } {
  let fixCount = 0;
  const slideW = slide.width || 1920;
  const slideH = slide.height || 1080;
  const slideBgLum = getHexLuminance(slide.background || '#0f172a');

  // Clone elements and deduplicate identical stacked ghost elements
  const seenSignatures = new Set<string>();
  const elements: DesignElement[] = [];

  for (const rawEl of slide.elements) {
    const sig = `${rawEl.type}_${Math.round(rawEl.x)}_${Math.round(rawEl.y)}_${Math.round(rawEl.width)}_${Math.round(rawEl.height)}_${rawEl.content || ''}`;
    if (seenSignatures.has(sig)) {
      fixCount++;
      continue; // Drop duplicate stacked element
    }
    seenSignatures.add(sig);
    elements.push({ ...rawEl });
  }

  // Step 1: Fix Out-of-Bounds & Text Overflow & Badges & Broken Links
  elements.forEach((el, index) => {
    // 1. Clamp Out of bounds
    let clamped = false;
    let newX = el.x;
    let newY = el.y;
    if (newX < 10) {
      newX = 10;
      clamped = true;
    }
    if (newY < 10) {
      newY = 10;
      clamped = true;
    }
    if (newX + el.width > slideW - 10) {
      newX = Math.max(10, slideW - el.width - 20);
      clamped = true;
    }
    if (newY + el.height > slideH - 10) {
      newY = Math.max(10, slideH - el.height - 20);
      clamped = true;
    }
    if (clamped) {
      el.x = newX;
      el.y = newY;
      fixCount++;
    }

    // 2. Expand Text Overflow
    if (['heading', 'text', 'quote', 'card', 'speech-bubble'].includes(el.type) && el.content && el.width > 0 && el.height > 0) {
      const fontSize = el.fontSize || (el.type === 'heading' ? 36 : el.type === 'card' ? 18 : 20);
      const padding = el.type === 'card' || el.type === 'speech-bubble' ? 32 : 12;
      const effectiveW = Math.max(20, el.width - padding);
      const estHeight = estimateTextRequiredHeight(
        el.content,
        effectiveW,
        fontSize,
        el.lineHeight || 1.3,
        el.fontFamily || 'Inter, sans-serif'
      ) + padding;
      if (estHeight > el.height * 1.15) {
        const targetHeight = Math.ceil(estHeight + 8);
        const maxAvailableHeight = slideH - el.y - 20;

        if (targetHeight <= maxAvailableHeight) {
          el.height = targetHeight;
        } else {
          el.height = Math.max(el.height, maxAvailableHeight);
          // Scale down fontSize proportionally so text comfortably fits
          const scaleFactor = Math.max(0.65, maxAvailableHeight / targetHeight);
          el.fontSize = Math.max(12, Math.round(fontSize * scaleFactor));
        }
        fixCount++;
      }
    }

    // 3. Widen narrow badge pills and adjust previous/next companion background rect
    if (el.type === 'text' && el.content && (el.content.startsWith('✦') || el.content.startsWith('•'))) {
      const minReqW = Math.ceil((el.content.length + 3) * 9.5);
      if (el.width < minReqW) {
        const diff = minReqW - el.width;
        el.width = minReqW;
        fixCount++;

        // Find companion badge background rect nearby
        const bgIndex = elements.findIndex(
          (other, oIdx) =>
            oIdx !== index &&
            other.type === 'rect' &&
            Math.abs(other.y - (el.y - 6)) < 15 &&
            Math.abs(other.x - (el.x - 18)) < 25
        );
        if (bgIndex !== -1) {
          elements[bgIndex].width = Math.max(elements[bgIndex].width, minReqW + 36);
          fixCount++;
        }
      }
    }

    // 4. Contrast deficit fix
    if (['heading', 'text', 'quote'].includes(el.type) && el.color && (!el.fill || el.fill === 'transparent')) {
      const textLum = getHexLuminance(el.color);
      if (Math.abs(textLum - slideBgLum) < 35) {
        el.color = slideBgLum < 128 ? '#f8fafc' : '#0f172a';
        fixCount++;
      }
    }

    // 5. Broken Slide Link Fix
    if (el.linkToSlideId && validSlideIds && !validSlideIds.has(el.linkToSlideId)) {
      delete (el as any).linkToSlideId;
      fixCount++;
    }

    // 6. Accessibility Deficit Fix
    if (['heading', 'text', 'quote'].includes(el.type) && el.fontSize && el.fontSize < 14) {
      el.fontSize = 14;
      fixCount++;
    }
    if (el.type === 'image' && (!el.name || el.name.trim().toLowerCase() === 'image' || el.name.trim().toLowerCase() === 'gambar')) {
      el.name = 'Ilustrasi Slide';
      fixCount++;
    }

    // 7. Image Text Contrast Fix: add drop shadow
    if (
      ['heading', 'text', 'quote'].includes(el.type) &&
      (!el.fill || el.fill === 'transparent') &&
      (!el.shadow || el.shadow === 'none')
    ) {
      const hasImageUnderneath = elements.some(
        (other) =>
          other.id !== el.id &&
          ['image', 'avatar'].includes(other.type) &&
          Math.min(el.x + el.width, other.x + other.width) - Math.max(el.x, other.x) > 40 &&
          Math.min(el.y + el.height, other.y + other.height) - Math.max(el.y, other.y) > 20,
      );
      if (hasImageUnderneath) {
        el.shadow = 'lg';
        fixCount++;
      }
    }

    // 8. Empty Image Fix: populate default curated stock photo
    if (el.type === 'image' && (!el.imageUrl || !el.imageUrl.trim()) && (!el.content || !el.content.trim())) {
      el.imageUrl = 'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=800&auto=format&fit=crop';
      if (!el.name || el.name === 'image') el.name = 'Foto Latar Abstrak';
      fixCount++;
    }
  });

  // Step 2: Push colliding elements down
  // Sort elements by Y coordinate to apply progressive cascade pushing
  const sortedIndices = elements
    .map((el, idx) => ({ el, idx }))
    .sort((a, b) => a.el.y - b.el.y);

  for (let i = 0; i < sortedIndices.length; i++) {
    for (let j = i + 1; j < sortedIndices.length; j++) {
      const a = sortedIndices[i].el;
      const b = sortedIndices[j].el;

      if (
        ['heading', 'text', 'quote'].includes(a.type) &&
        ['heading', 'text', 'quote', 'rect', 'card'].includes(b.type)
      ) {
        const hOverlap = Math.min(a.x + a.width, b.x + b.width) - Math.max(a.x, b.x);
        if (hOverlap > 80) {
          if (a.y + a.height + 12 > b.y) {
            const shift = a.y + a.height + 20 - b.y;
            b.y += shift;
            fixCount++;
          }
        }
      }
    }
  }

  return {
    fixedSlide: {
      ...slide,
      elements,
    },
    fixCount,
  };
}

/**
 * Automatically repairs layout issues across all slides in a project
 */
export function autoFixAllSlides(slides: Slide[]): { fixedSlides: Slide[]; totalFixed: number } {
  let totalFixed = 0;
  const validSlideIds = new Set(slides.map((s) => s.id));
  const fixedSlides = slides.map((slide) => {
    const { fixedSlide, fixCount } = autoFixSlide(slide, validSlideIds);
    totalFixed += fixCount;
    return fixedSlide;
  });
  return { fixedSlides, totalFixed };
}
