import { SlideTransitionIn, SlideTransitionOut, Slide, DesignElement } from '../types';

export function getTransitionInClass(trans?: SlideTransitionIn, direction: 'forward' | 'backward' = 'forward'): string {
  const resolvedTrans = getDirectionAwareTransitionIn(trans, direction);
  if (!resolvedTrans || resolvedTrans === 'none') return '';
  switch (resolvedTrans) {
    case 'slide':
    case 'slide-right':
      return 'df-trans-slide-right-in';
    case 'slide-left':
      return 'df-trans-slide-left-in';
    case 'slide-vertical':
    case 'slide-up':
      return 'df-trans-slide-up-in';
    case 'slide-down':
      return 'df-trans-slide-down-in';
    case 'zoom':
      return 'df-trans-zoom-in';
    case 'flip-cube':
      return 'df-trans-flip-cube-in';
    case 'blur-fade':
      return 'df-trans-blur-fade-in';
    case 'fade':
    default:
      return 'df-trans-fade-in';
  }
}

export function getTransitionOutClass(trans?: SlideTransitionOut, direction: 'forward' | 'backward' = 'forward'): string {
  const resolvedTrans = getDirectionAwareTransitionOut(trans, direction);
  if (!resolvedTrans || resolvedTrans === 'none') return '';
  switch (resolvedTrans) {
    case 'slide-left-out':
      return 'df-trans-slide-left-out';
    case 'slide-right-out':
      return 'df-trans-slide-right-out';
    case 'slide-up-out':
      return 'df-trans-slide-up-out';
    case 'slide-down-out':
      return 'df-trans-slide-down-out';
    case 'zoom-out':
      return 'df-trans-zoom-out';
    case 'flip-cube-out':
      return 'df-trans-flip-cube-out';
    case 'blur-fade-out':
      return 'df-trans-blur-fade-out';
    case 'fade-out':
    default:
      return 'df-trans-fade-out';
  }
}

/**
 * Automatically mirrors slide direction when navigating backward
 */
export function getDirectionAwareTransitionIn(
  trans?: SlideTransitionIn,
  direction: 'forward' | 'backward' = 'forward'
): SlideTransitionIn {
  if (!trans || trans === 'none' || direction === 'forward') return trans || 'none';
  switch (trans) {
    case 'slide':
    case 'slide-right':
      return 'slide-left';
    case 'slide-left':
      return 'slide-right';
    case 'slide-vertical':
    case 'slide-up':
      return 'slide-down';
    case 'slide-down':
      return 'slide-up';
    default:
      return trans;
  }
}

/**
 * Automatically mirrors slide exit direction when navigating backward
 */
export function getDirectionAwareTransitionOut(
  trans?: SlideTransitionOut,
  direction: 'forward' | 'backward' = 'forward'
): SlideTransitionOut {
  if (!trans || trans === 'none' || direction === 'forward') return trans || 'none';
  switch (trans) {
    case 'slide-left-out':
      return 'slide-right-out';
    case 'slide-right-out':
      return 'slide-left-out';
    case 'slide-up-out':
      return 'slide-down-out';
    case 'slide-down-out':
      return 'slide-up-out';
    default:
      return trans;
  }
}

export function resolveSlideTransitions(slide: Partial<Slide>): {
  effectiveIn: SlideTransitionIn;
  effectiveOut: SlideTransitionOut;
  inDuration: number;
  outDuration: number;
} {
  const effectiveIn: SlideTransitionIn =
    slide.transitionIn !== undefined
      ? slide.transitionIn
      : slide.transition !== undefined
      ? slide.transition
      : 'fade';

  const effectiveOut: SlideTransitionOut =
    slide.transitionOut !== undefined
      ? slide.transitionOut
      : 'none';

  const inDuration =
    typeof slide.transitionInDuration === 'number'
      ? slide.transitionInDuration
      : typeof slide.transitionDuration === 'number'
      ? slide.transitionDuration
      : 0.35;

  const outDuration =
    typeof slide.transitionOutDuration === 'number'
      ? slide.transitionOutDuration
      : 0.3;

  return { effectiveIn, effectiveOut, inDuration, outDuration };
}

export interface TransitionOption<T> {
  value: T;
  label: string;
  description: string;
  iconName?: string;
}

export const TRANSITION_IN_OPTIONS: TransitionOption<SlideTransitionIn>[] = [
  { value: 'none', label: 'Tanpa Efek (Instan)', description: 'Langsung tampil tanpa jeda animasi' },
  { value: 'fade', label: 'Fade Lembut (Elegan)', description: 'Muncul perlahan dengan opasitas halus' },
  { value: 'slide-right', label: 'Geser dari Kanan ➜', description: 'Meluncur masuk secara horizontal dari sisi kanan' },
  { value: 'slide-left', label: 'Geser dari Kiri ⬅', description: 'Meluncur masuk secara horizontal dari sisi kiri' },
  { value: 'slide-up', label: 'Meluncur Naik ⬆', description: 'Meluncur naik dari arah bawah slide' },
  { value: 'slide-down', label: 'Meluncur Turun ⬇', description: 'Meluncur turun dari arah atas slide' },
  { value: 'zoom', label: 'Zoom Membesar 🔍', description: 'Membesar dari skala 90% ke 100%' },
  { value: 'flip-cube', label: '3D Flip Masuk 🧊', description: 'Berputar 3D masuk seperti kubus berputar' },
  { value: 'blur-fade', label: 'Focus Blur Sinematik 🎬', description: 'Dari buram menjadi tajam dan jernih' },
];

export const TRANSITION_OUT_OPTIONS: TransitionOption<SlideTransitionOut>[] = [
  { value: 'none', label: 'Tanpa Efek (Instan)', description: 'Langsung berganti ke slide berikutnya tanpa jeda keluar' },
  { value: 'fade-out', label: 'Fade Memudar Keluar', description: 'Memudar perlahan ke latar belakang' },
  { value: 'slide-left-out', label: 'Geser Keluar ke Kiri ⬅', description: 'Meluncur keluar ke sisi kiri layar' },
  { value: 'slide-right-out', label: 'Geser Keluar ke Kanan ➜', description: 'Meluncur keluar ke sisi kanan layar' },
  { value: 'slide-up-out', label: 'Meluncur Keluar ke Atas ⬆', description: 'Meluncur keluar menghilang ke atas' },
  { value: 'slide-down-out', label: 'Meluncur Keluar ke Bawah ⬇', description: 'Meluncur keluar menghilang ke bawah' },
  { value: 'zoom-out', label: 'Zoom Mengecil 🔍', description: 'Mengecil dan memudar menjauhi layar' },
  { value: 'flip-cube-out', label: '3D Flip Keluar 🧊', description: 'Berputar 3D keluar meninggalkan layar' },
  { value: 'blur-fade-out', label: 'Blur Memudar 🎬', description: 'Menjadi buram sinematik lalu menghilang' },
];

export interface ScenarioPreset {
  id: string;
  name: string;
  badge: string;
  transitionIn: SlideTransitionIn;
  transitionOut: SlideTransitionOut;
  inDuration: number;
  outDuration: number;
  description: string;
}

export const SCENARIO_PRESETS: ScenarioPreset[] = [
  {
    id: 'smooth-carousel',
    name: 'Geser Mulus (Carousel)',
    badge: 'Populer',
    transitionIn: 'slide-right',
    transitionOut: 'slide-left-out',
    inDuration: 0.35,
    outDuration: 0.28,
    description: 'Slide masuk dari kanan dan keluar ke kiri secara terus-menerus',
  },
  {
    id: 'cinematic-dissolve',
    name: 'Sinematik Focus & Fade',
    badge: 'Elegan',
    transitionIn: 'blur-fade',
    transitionOut: 'fade-out',
    inDuration: 0.4,
    outDuration: 0.3,
    description: 'Slide lama memudar lembut saat slide baru fokus tajam',
  },
  {
    id: 'dynamic-zoom',
    name: 'Zoom 3D Dinamis',
    badge: 'Modern',
    transitionIn: 'zoom',
    transitionOut: 'zoom-out',
    inDuration: 0.3,
    outDuration: 0.25,
    description: 'Slide baru membesar dramatis saat slide lama mengecil menjauh',
  },
  {
    id: 'entrance-only',
    name: 'Hanya Masuk (Fade)',
    badge: 'Minimalis',
    transitionIn: 'fade',
    transitionOut: 'none',
    inDuration: 0.3,
    outDuration: 0,
    description: 'Hanya ada animasi saat slide masuk, tanpa delay keluar',
  },
  {
    id: 'exit-only',
    name: 'Hanya Keluar (Slide Left)',
    badge: 'Cepat',
    transitionIn: 'none',
    transitionOut: 'slide-left-out',
    inDuration: 0,
    outDuration: 0.3,
    description: 'Slide lama keluar meluncur, slide baru langsung tampil instan',
  },
  {
    id: 'vertical-flow',
    name: 'Aliran Vertikal (Scroll Flow)',
    badge: 'Dinamis',
    transitionIn: 'slide-up',
    transitionOut: 'slide-up-out',
    inDuration: 0.35,
    outDuration: 0.28,
    description: 'Slide meluncur naik ke atas secara berkesinambungan seperti lembar halaman modern',
  },
];

/**
 * Computes staggered entrance delays for slide elements.
 * Elements can be sorted top-down, left-to-right, or by layer order.
 */
export function getStaggeredElements(
  elements: DesignElement[],
  staggerOrder: 'top-down' | 'layer' | 'left-right' = 'top-down',
  staggerDelay: number = 0.15,
  defaultAnimation: string = 'fade-in'
): DesignElement[] {
  const visible = elements.filter((el) => !el.hidden);

  const sorted = [...visible].sort((a, b) => {
    if (staggerOrder === 'top-down') {
      const diffY = a.y - b.y;
      return Math.abs(diffY) > 20 ? diffY : a.x - b.x;
    }
    if (staggerOrder === 'left-right') {
      const diffX = a.x - b.x;
      return Math.abs(diffX) > 20 ? diffX : a.y - b.y;
    }
    return (a.zIndex || 0) - (b.zIndex || 0);
  });

  const idToDelay = new Map<string, number>();
  sorted.forEach((el, index) => {
    idToDelay.set(el.id, parseFloat((index * staggerDelay).toFixed(2)));
  });

  return elements.map((el) => {
    if (!idToDelay.has(el.id)) return el;
    const computedDelay = idToDelay.get(el.id)!;
    return {
      ...el,
      animation: el.animation && el.animation !== 'none' ? el.animation : (defaultAnimation as any),
      animationDelay: computedDelay,
    };
  });
}

