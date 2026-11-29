export type DesignMode = "slide" | "uiux" | "graphic";

export interface PresetSize {
  name: string;
  width: number;
  height: number;
  mode: DesignMode;
  icon?: string;
  description?: string;
}

export const PRESET_SIZES: PresetSize[] = [
  // Presentation (Slides)
  {
    name: "Slide 16:9 (FHD)",
    width: 1920,
    height: 1080,
    mode: "slide",
    description: "Standar presentasi widescreen modern",
  },
  {
    name: "Slide 4:3 (Klasik)",
    width: 1024,
    height: 768,
    mode: "slide",
    description: "Format proyektor sekolah/kampus klasik",
  },

  // UI / UX Wireframing
  {
    name: "Mobile (iPhone 15)",
    width: 393,
    height: 852,
    mode: "uiux",
    description: "Artboard antarmuka iOS",
  },
  {
    name: "Mobile (Android)",
    width: 360,
    height: 800,
    mode: "uiux",
    description: "Artboard antarmuka Android",
  },
  {
    name: "Tablet (iPad Air)",
    width: 820,
    height: 1180,
    mode: "uiux",
    description: "Artboard tablet 11 inci",
  },
  {
    name: "Desktop (1440p)",
    width: 1440,
    height: 900,
    mode: "uiux",
    description: "Artboard dashboard web desktop",
  },

  // Graphic Design & Social Media
  {
    name: "Instagram Post (1:1)",
    width: 1080,
    height: 1080,
    mode: "graphic",
    description: "Feed Instagram persegi",
  },
  {
    name: "Instagram Story (9:16)",
    width: 1080,
    height: 1920,
    mode: "graphic",
    description: "Story IG / TikTok vertical",
  },
  {
    name: "Dokumen A4",
    width: 794,
    height: 1123,
    mode: "graphic",
    description: "Format cetak laporan A4 (96 DPI)",
  },
  {
    name: "YouTube Thumbnail",
    width: 1280,
    height: 720,
    mode: "graphic",
    description: "Sampul video YouTube",
  },
];

export type ElementType =
  // Basic Shapes
  | "rect"
  | "circle"
  | "triangle"
  | "star"
  | "hexagon"
  | "heart"
  | "diamond"
  | "speech-bubble"
  | "arrow"
  | "line"
  | "card"
  | "badge-shape"
  // Typography
  | "heading"
  | "text"
  | "quote"
  // UI Components
  | "button"
  | "input"
  | "navbar"
  | "bottom-nav"
  | "avatar"
  | "metric-card"
  | "toggle"
  | "table"
  | "chart"
  | "rating"
  | "breadcrumb"
  | "alert-box"
  | "accordion-item"
  | "progress-bar"
  | "pricing-card"
  | "timeline-item"
  | "chat-bubble"
  | "code-snippet"
  | "testimonial-card"
  // Media & Icons
  | "icon"
  | "image"
  | "qr-code"
  // Interactive UI Components
  | "slider"
  | "segmented-control"
  | "poll-card"
  | "kpi-gauge"
  | "credit-card"
  | "audio-player"
  | "toast-notification"
  | "browser-mockup"
  | "stepper"
  | "code-tabs"
  | "radial-progress"
  | "avatar-stack"
  | "countdown-timer"
  | "cart-preview"
  | "newsletter-box"
  | "trust-badges"
  | "feature-checklist"
  | "crypto-card"
  | "kanban-card";

export interface DesignElement {
  id: string;
  type: ElementType;
  name: string;
  x: number;
  y: number;
  width: number;
  height: number;
  rotation?: number;
  zIndex: number;
  locked?: boolean;
  hidden?: boolean;
  opacity?: number;

  // Animation & Entrance Effects
  animation?:
  | "none"
  | "fade-in"
  | "slide-up"
  | "slide-down"
  | "slide-left"
  | "slide-right"
  | "zoom-in"
  | "bounce-in"
  | "pulse-glow"
  | "flip-in"
  | "rotate-in"
  | "float-levitate"
  | "shimmer";
  animationDuration?: number; // e.g. 0.3, 0.6, 1.0 in seconds
  animationDelay?: number; // e.g. 0, 0.2, 0.5 in seconds

  // Visual Styling
  fill?: string;
  stroke?: string;
  strokeWidth?: number;
  strokeDash?: "solid" | "dashed" | "dotted";
  borderRadius?: number;
  shadow?:
  | "none"
  | "sm"
  | "md"
  | "lg"
  | "xl"
  | "2xl"
  | "glow-indigo"
  | "glow-cyan"
  | "glow-emerald"
  | "glow-rose";

  // Typography
  content?: string;
  fontSize?: number;
  fontWeight?: "normal" | "medium" | "semibold" | "bold" | "extrabold";
  fontStyle?: "normal" | "italic";
  textDecoration?: "none" | "underline" | "line-through";
  textTransform?: "none" | "uppercase" | "lowercase" | "capitalize";
  fontFamily?: "sans" | "serif" | "mono" | string;
  textAlign?: "left" | "center" | "right" | "justify";
  color?: string;
  letterSpacing?: number;
  lineHeight?: number;
  autoFitText?: boolean; // automatically shrink font size to fit container bounds without clipping

  // Component specifics
  variant?:
  | "primary"
  | "secondary"
  | "outline"
  | "ghost"
  | "danger"
  | "success"
  | "warning"
  | "info";
  placeholder?: string;
  value?: string;
  iconName?: string;
  imageUrl?: string;
  subTitle?: string;
  badgeText?: string;
  groupId?: string;
  flipX?: boolean;
  flipY?: boolean;

  // Symbol / Master Component — elements sharing the same symbolId are linked.
  // The master (isMaster: true) propagates visual property changes to all instances.
  symbolId?: string;
  isMaster?: boolean;
  /** Propagated props this instance overrides locally (not overwritten by the master). */
  symbolOverrides?: string[];

  // Interactive Prototyping Link
  linkToSlideId?: string; // Links to another slide on click during presentation
  linkUrl?: string; // Links to an external URL (web link) on click

  // Chart specifics
  chartType?: "bar" | "line" | "donut";
  chartData?: { label: string; value: number }[];

  // Custom user meta
  meta?: Record<string, any>;
}

export type SlideTransitionIn =
  | "fade"
  | "slide"
  | "slide-right"
  | "slide-left"
  | "slide-vertical"
  | "slide-up"
  | "slide-down"
  | "zoom"
  | "flip-cube"
  | "blur-fade"
  | "none";

export type SlideTransitionOut =
  | "fade-out"
  | "slide-left-out"
  | "slide-right-out"
  | "slide-up-out"
  | "slide-down-out"
  | "zoom-out"
  | "flip-cube-out"
  | "blur-fade-out"
  | "none";

export interface Slide {
  id: string;
  title: string;
  notes?: string;
  background: string;
  wallpaper?: string;
  wallpaperOverlay?: number; // 0 to 0.9 (darkness dimming overlay)
  wallpaperBlur?: number; // 0 to 24 (blur in pixels for glassmorphic effect)
  transition?: SlideTransitionIn;
  transitionDuration?: number; // seconds
  transitionIn?: SlideTransitionIn;
  transitionOut?: SlideTransitionOut;
  transitionInDuration?: number; // seconds (default 0.3s)
  transitionOutDuration?: number; // seconds (default 0.3s)
  staggerAnimation?: boolean; // animate elements sequentially / bertahap
  staggerDelay?: number; // delay between elements in seconds (e.g. 0.15)
  staggerOrder?: 'top-down' | 'layer' | 'left-right';
  elements: DesignElement[];
  width: number;
  height: number;
  presetName: string;
}

export interface DesignProject {
  id: string;
  title: string;
  mode: DesignMode;
  slides: Slide[];
  activeSlideId: string;
  selectedElementIds: string[];
  scale: number;
  panX: number;
  panY: number;
  showGrid: boolean;
  snapToGrid: boolean;
  gridSize: number;
  showRulers?: boolean;
  // Dynamic Auto Slide Numbers
  showSlideNumbers?: boolean;
  slideNumberFormat?: "current_total" | "current"; // "3 / 13" vs "3"
  slideNumberPosition?: "bottom-right" | "bottom-left" | "top-right" | "bottom-center";
  skipCoverSlideNumber?: boolean;
}
