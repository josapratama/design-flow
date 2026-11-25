import { SlideTransitionIn, SlideTransitionOut, Slide } from '../types';

export function getTransitionInClass(trans?: SlideTransitionIn): string {
  if (!trans || trans === 'none') return '';
  switch (trans) {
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

export function getTransitionOutClass(trans?: SlideTransitionOut): string {
  if (!trans || trans === 'none') return '';
  switch (trans) {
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
];
