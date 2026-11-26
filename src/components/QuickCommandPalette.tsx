import React, { useState, useEffect, useRef } from "react";
import {
  Search,
  Layers,
  Type,
  MousePointerClick,
  TextCursorInput,
  BarChart3,
  Smartphone,
  Square,
  Circle,
  Triangle,
  Star,
  Hexagon,
  Copy,
  MoveRight,
  Minus,
  Upload,
  GitCommit,
  Users,
  Grid,
  CreditCard,
  Sparkles,
  UserCheck,
  Tag,
  X,
  Play,
  Download,
  LayoutTemplate,
  Table as TableIcon,
  SunMoon,
  ClipboardCopy,
  TrendingUp,
  Split,
  LayoutGrid,
  Quote,
  Code,
  HardDrive,
  Heart,
  Diamond,
  MessageSquare,
  Sliders,
  AlertCircle,
  Terminal,
  Gauge,
  Volume2,
  Bell,
  Globe,
  ListOrdered,
  Percent,
  ChevronRight,
  RotateCcw,
} from "lucide-react";
import { useTranslation } from "../i18n/PolyglotContext";
import { DesignElement, ElementType } from "../types";
import { SMART_BLOCKS } from "../templates/smart-blocks";

interface QuickCommandPaletteProps {
  isOpen: boolean;
  slideWidth: number;
  slideHeight: number;
  onClose: () => void;
  onAddElement: (element: DesignElement) => void;
  onAddElements: (elements: DesignElement[]) => void;
  onOpenPresenter?: () => void;
  onOpenExport?: () => void;
  onOpenTemplates?: () => void;
  onOpenFindReplace?: () => void;
  onDuplicateActiveSlide?: () => void;
  onCopyArtboardImage?: () => void;
  onInvertSlideTheme?: () => void;
  onOpenSlideSorter?: () => void;
  onOpenCodeEditor?: () => void;
  onSaveProject?: () => void;
  onOpenStats?: () => void;
  onAutoFixLayout?: () => void;
  onSetSlideTransition?: (effect: string, applyToAll?: boolean) => void;
  onSetElementAnimation?: (animation: string) => void;
  elements?: DesignElement[];
  onSelectElement?: (elementId: string) => void;
}

interface CommandItem {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  icon: React.ReactNode;
  action: () => void;
}

export const QuickCommandPalette: React.FC<QuickCommandPaletteProps> = ({
  isOpen,
  slideWidth,
  slideHeight,
  onClose,
  onAddElement,
  onAddElements,
  onOpenPresenter,
  onOpenExport,
  onOpenTemplates,
  onOpenFindReplace,
  onDuplicateActiveSlide,
  onCopyArtboardImage,
  onInvertSlideTheme,
  onOpenSlideSorter,
  onOpenCodeEditor,
  onSaveProject,
  onOpenStats,
  onAutoFixLayout,
  onSetSlideTransition,
  onSetElementAnimation,
  elements,
  onSelectElement,
}) => {
  const { t } = useTranslation();
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const elementResults = React.useMemo(() => {
    if (!query.trim() || !elements) return [];
    const q = query.toLowerCase();
    return elements
      .filter(
        (el) =>
          !el.hidden &&
          (el.name?.toLowerCase().includes(q) ||
            el.content?.toLowerCase().includes(q) ||
            el.type.toLowerCase().includes(q)),
      )
      .slice(0, 6);
  }, [query, elements]);

  const centerX = Math.round(slideWidth / 2);
  const centerY = Math.round(slideHeight / 2);

  const createBaseElement = (
    type: ElementType,
    name: string,
    width: number,
    height: number,
    overrides: Partial<DesignElement> = {},
  ): DesignElement => ({
    id: `el_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
    type,
    name,
    x: Math.max(20, centerX - Math.round(width / 2)),
    y: Math.max(20, centerY - Math.round(height / 2)),
    width,
    height,
    zIndex: 10,
    ...overrides,
  });

  const commands: CommandItem[] = [
    // Aksi Studio
    ...(onOpenPresenter
      ? [
          {
            id: "action-presenter",
            title: "Mulai Presentasi Slideshow (F5)",
            subtitle:
              "Buka mode layar penuh dengan laser pointer & catatan presenter",
            category: "Aksi Studio",
            icon: <Play className="w-4 h-4 text-emerald-400" />,
            action: () => onOpenPresenter(),
          },
        ]
      : []),
    ...(onOpenExport
      ? [
          {
            id: "action-export",
            title: "Buka Dialog Ekspor (Ctrl+E)",
            subtitle: "Simpan ke PNG HD, WebP, PDF atau Kode React Tailwind",
            category: "Aksi Studio",
            icon: <Download className="w-4 h-4 text-cyan-400" />,
            action: () => onOpenExport(),
          },
        ]
      : []),
    ...(onOpenTemplates
      ? [
          {
            id: "action-templates",
            title: "Buka Galeri Template Desain",
            subtitle:
              "Pilih template siap pakai (Pitch deck, Portofolio, UI Wireframe)",
            category: "Aksi Studio",
            icon: <LayoutTemplate className="w-4 h-4 text-indigo-400" />,
            action: () => onOpenTemplates(),
          },
        ]
      : []),
    ...(onOpenFindReplace
      ? [
          {
            id: "action-find-replace",
            title: "Cari & Ganti Teks (Ctrl+H)",
            subtitle:
              "Temukan dan ganti kata di slide aktif atau seluruh presentasi",
            category: "Aksi Studio",
            icon: <Search className="w-4 h-4 text-amber-400" />,
            action: () => onOpenFindReplace(),
          },
        ]
      : []),
    ...(onDuplicateActiveSlide
      ? [
          {
            id: "action-dup-slide",
            title: "Duplikat Slide Aktif (Ctrl+Shift+D)",
            subtitle:
              "Gandakan slide saat ini beserta seluruh elemen dan posisinya",
            category: "Aksi Studio",
            icon: <Copy className="w-4 h-4 text-purple-400" />,
            action: () => onDuplicateActiveSlide(),
          },
        ]
      : []),
    ...(onCopyArtboardImage
      ? [
          {
            id: "action-copy-artboard",
            title: "Salin Gambar Slide ke Clipboard (Ctrl+Shift+C)",
            subtitle:
              "Render slide saat ini sebagai PNG dan salin langsung ke clipboard",
            category: "Aksi Studio",
            icon: <ClipboardCopy className="w-4 h-4 text-emerald-400" />,
            action: () => onCopyArtboardImage(),
          },
        ]
      : []),
    ...(onAutoFixLayout
      ? [
          {
            id: "action-autofix-layout",
            title: "Rapikan Tata Letak & Perbaiki Teks Terpotong",
            subtitle:
              "Deteksi otomatis dan perbaiki teks meluap, elemen tumpang-tindih, dan posisi di luar kanvas",
            category: "Aksi Studio",
            icon: <Sparkles className="w-4 h-4 text-amber-400" />,
            action: () => onAutoFixLayout(),
          },
        ]
      : []),
    ...(onInvertSlideTheme
      ? [
          {
            id: "action-invert-theme",
            title: "Invert Tema Slide (Gelap ⇄ Terang)",
            subtitle:
              "Tukar palet warna latar & teks slide antara mode gelap dan terang",
            category: "Aksi Studio",
            icon: <SunMoon className="w-4 h-4 text-amber-400" />,
            action: () => onInvertSlideTheme(),
          },
        ]
      : []),
    ...(onOpenSlideSorter
      ? [
          {
            id: "action-slide-sorter",
            title: "Buka Pengatur Kisi Slide / Light Table (Alt+S)",
            subtitle:
              "Tinjauan makro seluruh slide untuk menata urutan dan alur cerita",
            category: "Aksi Studio",
            icon: <LayoutGrid className="w-4 h-4 text-indigo-400" />,
            action: () => onOpenSlideSorter(),
          },
        ]
      : []),
    ...(onOpenCodeEditor
      ? [
          {
            id: "action-code-editor",
            title: "Buka Editor Kode DSL (Alt+C)",
            subtitle:
              "Sinkronisasi dua arah struktur visual dan sintaks deklaratif kode",
            category: "Aksi Studio",
            icon: <Code className="w-4 h-4 text-cyan-400" />,
            action: () => onOpenCodeEditor(),
          },
        ]
      : []),
    ...(onSaveProject
      ? [
          {
            id: "action-save-project",
            title: "Simpan & Cadangkan Berkas Proyek (.json)",
            subtitle:
              "Unduh seluruh slide dan elemen dalam format berkas .designflow.json",
            category: "Aksi Studio",
            icon: <HardDrive className="w-4 h-4 text-emerald-400" />,
            action: () => onSaveProject(),
          },
        ]
      : []),
    ...(onOpenStats
      ? [
          {
            id: "action-stats",
            title: "Statistik & Kesiapan Dek Presentasi",
            subtitle:
              "Lihat estimasi durasi bicara, kepadatan elemen, dan checklist naskah",
            category: "Aksi Studio",
            icon: <BarChart3 className="w-4 h-4 text-indigo-400" />,
            action: () => onOpenStats(),
          },
        ]
      : []),
    // Slide Transitions & Element Entrance Animations
    ...(onSetSlideTransition
      ? [
          {
            id: "trans-fade",
            title: `${t("slideStrip.slideTransition")}: ${t("presenter.transFade")}`,
            subtitle: t("quickCommand.transFadeDesc"),
            category: t("quickCommand.transitionsAndAnimations"),
            icon: <Sparkles className="w-4 h-4 text-indigo-400" />,
            action: () => onSetSlideTransition("fade"),
          },
          {
            id: "trans-slide",
            title: `${t("slideStrip.slideTransition")}: ${t("presenter.transSlide")}`,
            subtitle: t("quickCommand.transSlideDesc"),
            category: t("quickCommand.transitionsAndAnimations"),
            icon: <MoveRight className="w-4 h-4 text-indigo-400" />,
            action: () => onSetSlideTransition("slide"),
          },
          {
            id: "trans-slide-vertical",
            title: `${t("slideStrip.slideTransition")}: ${t("presenter.transSlideV")}`,
            subtitle: t("quickCommand.transSlideVDesc"),
            category: t("quickCommand.transitionsAndAnimations"),
            icon: <ChevronRight className="w-4 h-4 text-indigo-400 -rotate-90" />,
            action: () => onSetSlideTransition("slide-vertical"),
          },
          {
            id: "trans-zoom",
            title: `${t("slideStrip.slideTransition")}: ${t("presenter.transZoom")}`,
            subtitle: t("quickCommand.transZoomDesc"),
            category: t("quickCommand.transitionsAndAnimations"),
            icon: <Search className="w-4 h-4 text-indigo-400" />,
            action: () => onSetSlideTransition("zoom"),
          },
          {
            id: "trans-flip-cube",
            title: `${t("slideStrip.slideTransition")}: ${t("presenter.transFlip")}`,
            subtitle: t("quickCommand.transFlipDesc"),
            category: t("quickCommand.transitionsAndAnimations"),
            icon: <LayoutGrid className="w-4 h-4 text-indigo-400" />,
            action: () => onSetSlideTransition("flip-cube"),
          },
          {
            id: "trans-blur-fade",
            title: `${t("slideStrip.slideTransition")}: ${t("presenter.transBlur")}`,
            subtitle: t("quickCommand.transBlurDesc"),
            category: t("quickCommand.transitionsAndAnimations"),
            icon: <Sparkles className="w-4 h-4 text-indigo-400" />,
            action: () => onSetSlideTransition("blur-fade"),
          },
          {
            id: "trans-apply-all",
            title: t("quickCommand.applyTransitionAll"),
            subtitle: t("quickCommand.applyTransitionAllDesc"),
            category: t("quickCommand.transitionsAndAnimations"),
            icon: <Copy className="w-4 h-4 text-indigo-400" />,
            action: () => onSetSlideTransition("current", true),
          },
        ]
      : []),
    ...(onSetElementAnimation
      ? [
          {
            id: "anim-fade-in",
            title: `${t("quickCommand.elementAnimation")}: Fade In`,
            subtitle: t("quickCommand.animFadeInDesc"),
            category: t("quickCommand.transitionsAndAnimations"),
            icon: <Sparkles className="w-4 h-4 text-purple-400" />,
            action: () => onSetElementAnimation("fade-in"),
          },
          {
            id: "anim-slide-up",
            title: `${t("quickCommand.elementAnimation")}: Slide Up`,
            subtitle: t("quickCommand.animSlideUpDesc"),
            category: t("quickCommand.transitionsAndAnimations"),
            icon: <MoveRight className="w-4 h-4 text-purple-400 -rotate-90" />,
            action: () => onSetElementAnimation("slide-up"),
          },
          {
            id: "anim-zoom-in",
            title: `${t("quickCommand.elementAnimation")}: Zoom In`,
            subtitle: t("quickCommand.animZoomInDesc"),
            category: t("quickCommand.transitionsAndAnimations"),
            icon: <Search className="w-4 h-4 text-purple-400" />,
            action: () => onSetElementAnimation("zoom-in"),
          },
          {
            id: "anim-bounce-in",
            title: `${t("quickCommand.elementAnimation")}: Bounce In`,
            subtitle: t("quickCommand.animBounceInDesc"),
            category: t("quickCommand.transitionsAndAnimations"),
            icon: <TrendingUp className="w-4 h-4 text-purple-400" />,
            action: () => onSetElementAnimation("bounce-in"),
          },
          {
            id: "anim-rotate-in",
            title: `${t("quickCommand.elementAnimation")}: Rotate In`,
            subtitle: t("quickCommand.animRotateInDesc"),
            category: t("quickCommand.transitionsAndAnimations"),
            icon: <RotateCcw className="w-4 h-4 text-purple-400" />,
            action: () => onSetElementAnimation("rotate-in"),
          },
          {
            id: "anim-float-levitate",
            title: `${t("quickCommand.elementAnimation")}: Float & Levitate`,
            subtitle: t("quickCommand.animFloatDesc"),
            category: t("quickCommand.transitionsAndAnimations"),
            icon: <Heart className="w-4 h-4 text-purple-400" />,
            action: () => onSetElementAnimation("float-levitate"),
          },
          {
            id: "anim-shimmer",
            title: `${t("quickCommand.elementAnimation")}: Shimmer Glow`,
            subtitle: t("quickCommand.animShimmerDesc"),
            category: t("quickCommand.transitionsAndAnimations"),
            icon: <Sparkles className="w-4 h-4 text-purple-400" />,
            action: () => onSetElementAnimation("shimmer"),
          },
          {
            id: "anim-none",
            title: `${t("quickCommand.elementAnimation")}: ${t("quickCommand.animNone")}`,
            subtitle: t("quickCommand.animNoneDesc"),
            category: t("quickCommand.transitionsAndAnimations"),
            icon: <Minus className="w-4 h-4 text-slate-400" />,
            action: () => onSetElementAnimation("none"),
          },
        ]
      : []),
    ...(elements && onSelectElement
      ? elements
          .filter((el) => !el.hidden)
          .map((el) => {
            const label =
              el.content?.trim() ||
              el.subTitle?.trim() ||
              el.badgeText?.trim() ||
              el.name ||
              el.type;
            const snippet =
              label.length > 40 ? label.slice(0, 40) + "..." : label;
            return {
              id: `element-${el.id}`,
              title: `${el.name || el.type}: "${snippet}"`,
              subtitle: `Pilih layer pada kanvas (${el.type} • x: ${el.x}, y: ${el.y} • ${el.width}×${el.height})`,
              category: "Layer Slide Aktif",
              icon: <Layers className="w-4 h-4 text-cyan-400" />,
              action: () => onSelectElement(el.id),
            };
          })
      : []),
    // Tipografi
    {
      id: "h1",
      title: "Judul Utama (H1)",
      subtitle: "Teks tebal 48px untuk judul slide",
      category: "Tipografi",
      icon: <Type className="w-4 h-4 text-indigo-400" />,
      action: () =>
        onAddElement(
          createBaseElement("heading", "Judul Utama", 600, 70, {
            content: "Judul Presentasi Utama",
            fontSize: 48,
            fontWeight: "bold",
            color: "#ffffff",
          }),
        ),
    },
    {
      id: "h2",
      title: "Sub-Judul (H2)",
      subtitle: "Teks 32px untuk poin pembahasan",
      category: "Tipografi",
      icon: <Type className="w-4 h-4 text-indigo-400" />,
      action: () =>
        onAddElement(
          createBaseElement("heading", "Sub-Judul", 500, 50, {
            content: "Sub-Judul / Topik Bahasan",
            fontSize: 32,
            fontWeight: "semibold",
            color: "#94a3b8",
          }),
        ),
    },
    {
      id: "p",
      title: "Paragraf Standar",
      subtitle: "Teks naskah 18px isi konten",
      category: "Tipografi",
      icon: <Type className="w-4 h-4 text-indigo-400" />,
      action: () =>
        onAddElement(
          createBaseElement("text", "Paragraf Teks", 500, 90, {
            content:
              "Deskripsi konten yang jelas dan informatif untuk audiens.",
            fontSize: 18,
            color: "#cbd5e1",
          }),
        ),
    },
    {
      id: "quote",
      title: "Kutipan / Blockquote",
      subtitle: "Teks kutipan dengan garis aksen dan tokoh/sumber",
      category: "Tipografi",
      icon: <Quote className="w-4 h-4 text-purple-400" />,
      action: () =>
        onAddElement(
          createBaseElement("quote", "Kutipan Inspiratif", 520, 110, {
            content: "Inovasi membedakan antara seorang pemimpin dan pengikut.",
            subTitle: "Steve Jobs — Pendiri Apple",
            fontSize: 22,
            color: "#e2e8f0",
          }),
        ),
    },
    // UI Kit
    {
      id: "btn",
      title: "Tombol Aksi (Button)",
      subtitle: "Tombol interaktif dengan sudut lengkung dan bayangan",
      category: "UI Kit",
      icon: <MousePointerClick className="w-4 h-4 text-amber-400" />,
      action: () =>
        onAddElement(
          createBaseElement("button", "Tombol Aksi", 180, 48, {
            content: "Mulai Sekarang",
            fill: "#4f46e5",
            color: "#ffffff",
            borderRadius: 10,
            shadow: "md",
          }),
        ),
    },
    {
      id: "input",
      title: "Kolom Input (Text Field)",
      subtitle: "Komponen input placeholder form wireframe",
      category: "UI Kit",
      icon: <TextCursorInput className="w-4 h-4 text-teal-400" />,
      action: () =>
        onAddElement(
          createBaseElement("input", "Kolom Input", 260, 48, {
            placeholder: "Masukkan teks di sini...",
            fill: "#0f172a",
            stroke: "#334155",
            color: "#94a3b8",
            borderRadius: 10,
          }),
        ),
    },
    {
      id: "metric",
      title: "Kartu Metrik & Statistik",
      subtitle: "Stat display dengan angka besar dan label",
      category: "UI Kit",
      icon: <BarChart3 className="w-4 h-4 text-cyan-400" />,
      action: () =>
        onAddElement(
          createBaseElement("metric-card", "Stat Card", 220, 110, {
            content: "98.4%",
            subTitle: "Tingkat Akurasi Model",
            fill: "#1e293b",
            color: "#38bdf8",
            borderRadius: 14,
            shadow: "lg",
          }),
        ),
    },
    {
      id: "chart",
      title: "Grafik Analisis (Chart)",
      subtitle: "Visualisasi data batang, garis, atau donat interaktif",
      category: "UI Kit",
      icon: <BarChart3 className="w-4 h-4 text-indigo-400" />,
      action: () =>
        onAddElement(
          createBaseElement("chart", "Grafik Analisis", 360, 220, {
            content: "Kinerja Kuartalan",
            subTitle: "Metrik evaluasi Q1-Q4",
            chartType: "bar",
            fill: "#6366f1",
            color: "#38bdf8",
            borderRadius: 16,
            shadow: "lg",
          }),
        ),
    },
    {
      id: "table",
      title: "Tabel Data & Matriks",
      subtitle: "Tabel komparasi terstruktur dengan header dan zebra striping",
      category: "UI Kit",
      icon: <TableIcon className="w-4 h-4 text-emerald-400" />,
      action: () =>
        onAddElement(
          createBaseElement("table", "Tabel Data", 520, 240, {
            content:
              "Fitur | Standar | Enterprise\nKapasitas | 10 GB | Unlimited\nIntegrasi API | Terbatas | Full Access\nDukungan 24/7 | Email | Dedicated SLA",
            fill: "#0f172a",
            stroke: "#334155",
            color: "#e2e8f0",
            borderRadius: 12,
            shadow: "md",
          }),
        ),
    },
    // Komponen Interaktif Modern
    {
      id: "slider-interactive",
      title: "Slider Range Nilai",
      subtitle: "Slider pengatur persentase parameter interaktif",
      category: "Komponen Interaktif",
      icon: <Sliders className="w-4 h-4 text-indigo-400" />,
      action: () =>
        onAddElement(
          createBaseElement("slider", "Slider Range", 280, 78, {
            content: "75",
            subTitle: "Kapasitas Server",
            value: "0% - 100%",
            fill: "#0f172a",
            stroke: "#334155",
            borderRadius: 14,
          }),
        ),
    },
    {
      id: "segmented-control",
      title: "Segmented Control (Pill Tabs)",
      subtitle: "Selector tab opsi bergaya iOS / SaaS dashboard",
      category: "Komponen Interaktif",
      icon: <Sliders className="w-4 h-4 text-cyan-400" />,
      action: () =>
        onAddElement(
          createBaseElement("segmented-control", "Segmented Tabs", 340, 52, {
            content: "Bulanan | Tahunan (-20%) | Seumur Hidup",
            value: "Tahunan (-20%)",
            fill: "#0f172a",
            stroke: "#334155",
            borderRadius: 14,
          }),
        ),
    },
    {
      id: "credit-card",
      title: "Kartu Bank / ATM Realistis",
      subtitle: "Desain kartu debit/kredit dengan chip emas & nomor timbul",
      category: "Komponen Interaktif",
      icon: <CreditCard className="w-4 h-4 text-amber-400" />,
      action: () =>
        onAddElement(
          createBaseElement("credit-card", "Kartu Kredit Bank", 320, 195, {
            content: "•••• •••• •••• 5892",
            subTitle: "ALEXANDER PRATAMA",
            value: "09/29",
            fill: "linear-gradient(135deg, #1e1b4b 0%, #312e81 50%, #4338ca 100%)",
            borderRadius: 18,
          }),
        ),
    },
    {
      id: "kpi-gauge",
      title: "Speedometer / KPI Gauge",
      subtitle: "Busur radial indikator persentase skor performa",
      category: "Komponen Interaktif",
      icon: <Gauge className="w-4 h-4 text-emerald-400" />,
      action: () =>
        onAddElement(
          createBaseElement("kpi-gauge", "Speedometer KPI", 220, 160, {
            content: "94",
            subTitle: "Skor Performa Sistem",
            value: "Sangat Prima",
            fill: "#0f172a",
            stroke: "#334155",
            borderRadius: 16,
          }),
        ),
    },
    {
      id: "poll-card",
      title: "Polling / Voting Interaktif",
      subtitle: "Kartu survei dengan opsi persentase suara live",
      category: "Komponen Interaktif",
      icon: <BarChart3 className="w-4 h-4 text-indigo-400" />,
      action: () =>
        onAddElement(
          createBaseElement("poll-card", "Kartu Polling", 320, 180, {
            subTitle: "Metode pembayaran utama?",
            content: "QRIS & E-Wallet (68%) | Transfer Bank (22%) | Kartu Kredit (10%)",
            value: "1.248 responden",
            fill: "#0f172a",
            stroke: "#334155",
            borderRadius: 16,
          }),
        ),
    },
    {
      id: "audio-player",
      title: "Pemutar Audio / Podcast",
      subtitle: "Widget player dengan tombol play, waveform, dan durasi",
      category: "Komponen Interaktif",
      icon: <Volume2 className="w-4 h-4 text-rose-400" />,
      action: () =>
        onAddElement(
          createBaseElement("audio-player", "Audio Player", 340, 72, {
            subTitle: "DesignFlow Podcast #12",
            content: "Diskusi Desain Produk",
            value: "02:18 / 05:40",
            fill: "#0f172a",
            stroke: "#334155",
            borderRadius: 16,
          }),
        ),
    },
    {
      id: "browser-mockup",
      title: "Mockup Jendela Browser",
      subtitle: "Bingkai jendela browser dengan traffic lights & address bar",
      category: "Komponen Interaktif",
      icon: <Globe className="w-4 h-4 text-blue-400" />,
      action: () =>
        onAddElement(
          createBaseElement("browser-mockup", "Jendela Browser", 520, 320, {
            content: "https://designflow.app/dashboard",
            subTitle: "Pratinjau Dashboard SaaS",
            fill: "#0f172a",
            stroke: "#334155",
            borderRadius: 14,
          }),
        ),
    },
    {
      id: "stepper",
      title: "Stepper Alur Langkah",
      subtitle: "Wizard tahapan proses dengan indikator centang selesai",
      category: "Komponen Interaktif",
      icon: <ListOrdered className="w-4 h-4 text-teal-400" />,
      action: () =>
        onAddElement(
          createBaseElement("stepper", "Alur Multi-Step", 420, 60, {
            content: "1. Akun | 2. Verifikasi | 3. Pembayaran | 4. Selesai",
            value: "2",
            fill: "#0f172a",
            stroke: "#334155",
            borderRadius: 14,
          }),
        ),
    },
    {
      id: "toast-notification",
      title: "Toast Notifikasi Floating",
      subtitle: "Notifikasi popup status sistem dengan timestamp",
      category: "Komponen Interaktif",
      icon: <Bell className="w-4 h-4 text-amber-400" />,
      action: () =>
        onAddElement(
          createBaseElement("toast-notification", "Toast Notifikasi", 320, 64, {
            content: "Semua perubahan otomatis tersimpan.",
            subTitle: "Sinkronisasi Berhasil",
            value: "Baru saja",
            fill: "#0f172a",
            stroke: "#334155",
            borderRadius: 14,
          }),
        ),
    },
    {
      id: "code-tabs",
      title: "Blok Kode Multi-Bahasa",
      subtitle: "Tab bahasa pemrograman dengan tombol salin dan syntax lines",
      category: "Komponen Interaktif",
      icon: <Code className="w-4 h-4 text-emerald-400" />,
      action: () =>
        onAddElement(
          createBaseElement("code-tabs", "Kode Multi-Bahasa", 420, 180, {
            subTitle: "TypeScript | Python | cURL",
            value: "TypeScript",
            content: "const client = new DesignFlowClient({\n  apiKey: process.env.API_KEY,\n  environment: 'production'\n});\nconst res = await client.slides.generate();",
            fill: "#0f172a",
            stroke: "#334155",
            borderRadius: 16,
          }),
        ),
    },
    {
      id: "radial-progress",
      title: "Cincin Progres Melingkar (Radial KPI)",
      subtitle: "Circular percentage ring indikator pencapaian target",
      category: "Komponen Interaktif",
      icon: <Percent className="w-4 h-4 text-indigo-400" />,
      action: () =>
        onAddElement(
          createBaseElement("radial-progress", "Cincin Progres", 180, 180, {
            content: "78",
            subTitle: "Target Kuartal Q4",
            color: "#6366f1",
            fill: "#0f172a",
            stroke: "#334155",
            strokeWidth: 8,
            borderRadius: 16,
          }),
        ),
    },
    {
      id: "avatar-stack",
      title: "Tumpukan Avatar Tim (Avatar Stack)",
      subtitle: "Profil pengguna lingkaran overlapping dengan badge counter",
      category: "Komponen Interaktif",
      icon: <Users className="w-4 h-4 text-cyan-400" />,
      action: () =>
        onAddElement(
          createBaseElement("avatar-stack", "Tumpukan Avatar", 280, 56, {
            content: "Alex | Maya | Budi | Sarah",
            subTitle: "Tim Desain Produk",
            value: "+5",
            fill: "#0f172a",
            stroke: "#334155",
            borderRadius: 14,
          }),
        ),
    },
    {
      id: "rating-interactive",
      title: "Bintang Rating Ulasan (Rating Stars)",
      subtitle: "5 bintang interaktif + nilai skor & jumlah ulasan",
      category: "Komponen Interaktif",
      icon: <Star className="w-4 h-4 text-amber-400" />,
      action: () =>
        onAddElement(
          createBaseElement("rating", "Rating Bintang", 260, 52, {
            content: "4.9",
            subTitle: "(2.5k ulasan)",
            fill: "#0f172a",
            stroke: "#334155",
            borderRadius: 14,
          }),
        ),
    },
    {
      id: "accordion-faq",
      title: "Accordion FAQ Interaktif",
      subtitle: "Kartu tanya-jawab lipat buka/tutup dengan chevron",
      category: "Komponen Interaktif",
      icon: <ChevronRight className="w-4 h-4 text-indigo-400" />,
      action: () =>
        onAddElement(
          createBaseElement("accordion-item", "FAQ Item", 460, 90, {
            subTitle: "Bagaimana cara integrasi API?",
            content: "Gunakan endpoint REST API kami dengan autentikasi Bearer Token.",
            value: "open",
            fill: "#1e293b",
            stroke: "#334155",
            borderRadius: 14,
          }),
        ),
    },
    // Bentuk
    {
      id: "rect",
      title: "Kotak / Kartu Dasar",
      subtitle: "Wadah background rounded rect",
      category: "Bentuk",
      icon: <Square className="w-4 h-4 text-blue-400" />,
      action: () =>
        onAddElement(
          createBaseElement("rect", "Persegi Panjang", 280, 180, {
            fill: "#1e293b",
            borderRadius: 12,
            shadow: "sm",
          }),
        ),
    },
    {
      id: "circle",
      title: "Lingkaran Vektor",
      subtitle: "Shape lingkaran bulat sempurna",
      category: "Bentuk",
      icon: <Circle className="w-4 h-4 text-pink-400" />,
      action: () =>
        onAddElement(
          createBaseElement("circle", "Lingkaran", 160, 160, {
            fill: "#312e81",
            borderRadius: 9999,
          }),
        ),
    },
    {
      id: "triangle",
      title: "Segitiga Vektor",
      subtitle: "Bentuk segitiga geometris poligon",
      category: "Bentuk",
      icon: <Triangle className="w-4 h-4 text-indigo-400" />,
      action: () =>
        onAddElement(
          createBaseElement("triangle", "Segitiga", 140, 140, {
            fill: "#6366f1",
          }),
        ),
    },
    {
      id: "star",
      title: "Bintang Vektor",
      subtitle: "Bentuk bintang 5-sudut untuk rating/penghargaan",
      category: "Bentuk",
      icon: <Star className="w-4 h-4 text-amber-400" />,
      action: () =>
        onAddElement(
          createBaseElement("star", "Bintang", 140, 140, {
            fill: "#f59e0b",
          }),
        ),
    },
    {
      id: "arrow",
      title: "Panah Arah Vektor",
      subtitle: "Bentuk panah penunjuk alur diagram",
      category: "Bentuk",
      icon: <MoveRight className="w-4 h-4 text-cyan-400" />,
      action: () =>
        onAddElement(
          createBaseElement("arrow", "Panah", 160, 60, {
            fill: "#06b6d4",
          }),
        ),
    },
    {
      id: "hexagon",
      title: "Segi Enam / Hexagon Vektor",
      subtitle: "Bentuk sarang lebah geometris poligon 6-sisi",
      category: "Bentuk",
      icon: <Hexagon className="w-4 h-4 text-emerald-400" />,
      action: () =>
        onAddElement(
          createBaseElement("hexagon", "Segi Enam", 160, 160, {
            fill: "#10b981",
          }),
        ),
    },
    {
      id: "heart",
      title: "Hati Vektor (Heart)",
      subtitle: "Bentuk hati romantis & selebrasi",
      category: "Bentuk",
      icon: <Heart className="w-4 h-4 text-rose-400" />,
      action: () =>
        onAddElement(
          createBaseElement("heart", "Hati", 140, 130, {
            fill: "#f43f5e",
          }),
        ),
    },
    {
      id: "diamond",
      title: "Berlian Vektor (Diamond)",
      subtitle: "Bentuk belah ketupat modern",
      category: "Bentuk",
      icon: <Diamond className="w-4 h-4 text-indigo-400" />,
      action: () =>
        onAddElement(
          createBaseElement("diamond", "Berlian", 140, 140, {
            fill: "#6366f1",
          }),
        ),
    },
    {
      id: "speech-bubble",
      title: "Balon Ucapan (Speech Bubble)",
      subtitle: "Bentuk balon dialog pesan",
      category: "Bentuk",
      icon: <MessageSquare className="w-4 h-4 text-amber-400" />,
      action: () =>
        onAddElement(
          createBaseElement("speech-bubble", "Balon Ucapan", 200, 120, {
            fill: "#1e293b",
            stroke: "#6366f1",
            strokeWidth: 2,
            content: "Halo!",
            color: "#f8fafc",
          }),
        ),
    },
    {
      id: "progress-bar",
      title: "Progress Bar Interaktif",
      subtitle: "Bilah kemajuan persentase tugas atau metrik target",
      category: "UI Kit",
      icon: <Sliders className="w-4 h-4 text-cyan-400" />,
      action: () =>
        onAddElement(
          createBaseElement("progress-bar", "Progress Bar", 280, 50, {
            content: "75",
            subTitle: "Progres Pekerjaan",
            color: "#e2e8f0",
          }),
        ),
    },
    {
      id: "rating-stars",
      title: "Rating Bintang 5",
      subtitle: "Skor kepuasan ulasan bintang interaktif",
      category: "UI Kit",
      icon: <Star className="w-4 h-4 text-amber-400" />,
      action: () =>
        onAddElement(
          createBaseElement("rating", "Rating Bintang", 220, 48, {
            content: "5",
            subTitle: "4.9/5 (1.2k ulasan)",
            color: "#f8fafc",
          }),
        ),
    },
    {
      id: "alert-box",
      title: "Kotak Alert / Pemberitahuan",
      subtitle: "Notifikasi tips, peringatan, atau pengumuman penting",
      category: "UI Kit",
      icon: <AlertCircle className="w-4 h-4 text-indigo-400" />,
      action: () =>
        onAddElement(
          createBaseElement("alert-box", "Alert Box", 320, 70, {
            content: "Tips: Tekan tombol F5 untuk memulai slideshow langsung.",
            color: "#e2e8f0",
            fill: "rgba(99, 102, 241, 0.1)",
            stroke: "#6366f1",
            borderRadius: 12,
          }),
        ),
    },
    {
      id: "chat-bubble-ui",
      title: "Balon Chat Pengguna",
      subtitle: "Tampilan pesan chat pengguna interaktif",
      category: "UI Kit",
      icon: <MessageSquare className="w-4 h-4 text-emerald-400" />,
      action: () =>
        onAddElement(
          createBaseElement("chat-bubble", "Chat Bubble", 260, 75, {
            content: "Desain berhasil diterapkan dengan sangat rapi!",
            subTitle: "Andi Pratama",
            color: "#f8fafc",
            fill: "#1e293b",
            borderRadius: 16,
          }),
        ),
    },
    {
      id: "code-snippet-ui",
      title: "Cuplikan Kode (Code Snippet)",
      subtitle: "Blok kode monospace dengan latar syntax gelap",
      category: "UI Kit",
      icon: <Terminal className="w-4 h-4 text-cyan-400" />,
      action: () =>
        onAddElement(
          createBaseElement("code-snippet", "Code Snippet", 340, 80, {
            content: "const designFlow = new PresentationEngine();",
            color: "#38bdf8",
            fill: "#0f172a",
            borderRadius: 12,
          }),
        ),
    },
    {
      id: "avatar",
      title: "Avatar Profil Pengguna",
      subtitle: "Foto profil bulat dengan status badge",
      category: "UI Kit",
      icon: <UserCheck className="w-4 h-4 text-indigo-400" />,
      action: () =>
        onAddElement(
          createBaseElement("avatar", "Avatar", 64, 64, {
            content: "DF",
            fill: "#1e1b4b",
            stroke: "#6366f1",
            color: "#c7d2fe",
            shadow: "md",
          }),
        ),
    },
    {
      id: "badge",
      title: "Badge Pill Status",
      subtitle: "Label pill dengan teks status atau verifikasi",
      category: "UI Kit",
      icon: <Tag className="w-4 h-4 text-pink-400" />,
      action: () =>
        onAddElement(
          createBaseElement("badge-shape", "Badge Pill", 130, 36, {
            content: "NEW FEATURE",
            fill: "rgba(99, 102, 241, 0.2)",
            color: "#818cf8",
            borderRadius: 9999,
          }),
        ),
    },
    {
      id: "line",
      title: "Garis Pembatas (Divider)",
      subtitle: "Garis tipis pemisah antar seksi",
      category: "Bentuk",
      icon: <Minus className="w-4 h-4 text-slate-400" />,
      action: () =>
        onAddElement(
          createBaseElement("line", "Garis Pembatas", 400, 4, {
            fill: "#475569",
          }),
        ),
    },
    // Smart Blocks
    {
      id: "block-timeline",
      title: "Blok: Timeline 4 Tahap",
      subtitle: "Rangkaian 4 fase alur penelitian berurutan",
      category: "Blok AI",
      icon: <GitCommit className="w-4 h-4 text-emerald-400" />,
      action: () => {
        const block = SMART_BLOCKS.find((b) => b.id === "timeline-4-steps");
        if (block) onAddElements(block.generateElements(120, 360));
      },
    },
    {
      id: "block-team",
      title: "Blok: Profil Tim (3 Kolom)",
      subtitle: "Tiga kartu tim dengan avatar dan jabatan",
      category: "Blok AI",
      icon: <Users className="w-4 h-4 text-cyan-400" />,
      action: () => {
        const block = SMART_BLOCKS.find((b) => b.id === "team-3-cards");
        if (block) onAddElements(block.generateElements(160, 320));
      },
    },
    {
      id: "block-swot",
      title: "Blok: Matriks SWOT (4 Kuadran)",
      subtitle: "Analisis Strengths, Weaknesses, Opportunities, Threats",
      category: "Blok AI",
      icon: <Grid className="w-4 h-4 text-amber-400" />,
      action: () => {
        const block = SMART_BLOCKS.find(
          (b) => b.id === "swot-matrix" || b.id === "swot-analysis",
        );
        if (block) onAddElements(block.generateElements(240, 260));
      },
    },
    {
      id: "block-pricing",
      title: "Blok: Paket Harga (3 Tier)",
      subtitle: "Komparasi harga Starter, Pro, dan Enterprise",
      category: "Blok AI",
      icon: <CreditCard className="w-4 h-4 text-pink-400" />,
      action: () => {
        const block = SMART_BLOCKS.find((b) => b.id === "pricing-3-tiers");
        if (block) onAddElements(block.generateElements(180, 280));
      },
    },
    {
      id: "block-kpi",
      title: "Blok: Dashboard 4 KPI & Metrik",
      subtitle: "Empat kartu metrik statistik dan pertumbuhan persentase",
      category: "Blok AI",
      icon: <TrendingUp className="w-4 h-4 text-sky-400" />,
      action: () => {
        const block = SMART_BLOCKS.find(
          (b) => b.id === "kpi-dashboard-4-metrics",
        );
        if (block) onAddElements(block.generateElements(80, 320));
      },
    },
    {
      id: "block-problem-solution",
      title: "Blok: Komparasi Masalah vs Solusi",
      subtitle: "Dua kartu berdampingan untuk pitch deck masalah dan solusi",
      category: "Blok AI",
      icon: <Split className="w-4 h-4 text-rose-400" />,
      action: () => {
        const block = SMART_BLOCKS.find(
          (b) => b.id === "problem-solution-comparison",
        );
        if (block) onAddElements(block.generateElements(120, 240));
      },
    },
    {
      id: "block-testimonial",
      title: "Blok: Kutipan & Testimonial Tokoh",
      subtitle:
        "Kartu testimonial berwibawa dengan rating bintang 5 dan avatar",
      category: "Blok AI",
      icon: <Quote className="w-4 h-4 text-purple-400" />,
      action: () => {
        const block = SMART_BLOCKS.find(
          (b) => b.id === "testimonial-quote-card",
        );
        if (block) onAddElements(block.generateElements(360, 260));
      },
    },
  ];

  const filtered = commands.filter(
    (c) =>
      c.title.toLowerCase().includes(query.toLowerCase()) ||
      c.subtitle.toLowerCase().includes(query.toLowerCase()) ||
      c.category.toLowerCase().includes(query.toLowerCase()),
  );

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % (filtered.length || 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex(
        (prev) => (prev - 1 + (filtered.length || 1)) % (filtered.length || 1),
      );
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (filtered[selectedIndex]) {
        filtered[selectedIndex].action();
        onClose();
      }
    } else if (e.key === "Escape") {
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-start justify-center pt-24 select-none"
      onClick={onClose}
    >
      <div
        className="w-[520px] bg-slate-900 border border-slate-700/80 rounded-2xl shadow-2xl overflow-hidden flex flex-col animate-in fade-in zoom-in-95 duration-150"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={handleKeyDown}
      >
        {/* Top Search Input */}
        <div className="p-4 border-b border-slate-800 flex items-center gap-3 bg-slate-950/60">
          <Search className="w-5 h-5 text-indigo-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            placeholder="Ketik nama komponen (misal: tombol, judul, tim, swot)..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-transparent text-sm text-slate-100 placeholder:text-slate-500 outline-none"
          />
          <kbd className="px-1.5 py-0.5 text-[10px] bg-slate-800 text-slate-400 border border-slate-700 rounded font-mono">
            ESC
          </kbd>
        </div>

        {/* Command List */}
        <div className="max-h-80 overflow-y-auto p-2 space-y-1">
          {filtered.length === 0 ? (
            <div className="p-8 text-center text-slate-500 text-xs">
              Tidak ada komponen yang cocok dengan "{query}"
            </div>
          ) : (
            filtered.map((item, idx) => {
              const isSelected = idx === selectedIndex;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    item.action();
                    onClose();
                  }}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  className={`w-full text-left p-2.5 rounded-xl flex items-center justify-between transition-colors ${
                    isSelected
                      ? "bg-indigo-600 text-white"
                      : "hover:bg-slate-800/60 text-slate-200"
                  }`}
                >
                  <div className="flex items-center gap-3 truncate">
                    <div
                      className={`p-2 rounded-lg ${
                        isSelected
                          ? "bg-white/20"
                          : "bg-slate-800 text-slate-400"
                      }`}
                    >
                      {item.icon}
                    </div>
                    <div className="truncate">
                      <div className="font-semibold text-xs truncate">
                        {item.title}
                      </div>
                      <div
                        className={`text-[10px] truncate ${
                          isSelected ? "text-indigo-100" : "text-slate-400"
                        }`}
                      >
                        {item.subtitle}
                      </div>
                    </div>
                  </div>
                  <span
                    className={`text-[10px] font-mono px-2 py-0.5 rounded border ${
                      isSelected
                        ? "border-white/30 text-white"
                        : "border-slate-800 bg-slate-950 text-slate-500"
                    }`}
                  >
                    {item.category}
                  </span>
                </button>
              );
            })
          )}
        </div>

        {/* Jump to Element section */}
        {elementResults.length > 0 && (
          <div className="border-t border-slate-800 p-2 space-y-1">
            <div className="px-2 pb-1 text-[10px] font-semibold text-slate-500 uppercase tracking-wider">
              Lompat ke Elemen
            </div>
            {elementResults.map((el) => (
              <button
                key={el.id}
                onClick={() => {
                  onSelectElement?.(el.id);
                  onClose();
                }}
                className="w-full text-left p-2.5 rounded-xl flex items-center gap-3 hover:bg-slate-800/60 text-slate-200 transition-colors"
              >
                <div className="p-2 rounded-lg bg-slate-800 text-slate-400 shrink-0">
                  <Search className="w-3.5 h-3.5" />
                </div>
                <div className="truncate">
                  <div className="font-semibold text-xs truncate">
                    {el.name || el.type}
                  </div>
                  {el.content && (
                    <div className="text-[10px] text-slate-400 truncate">
                      {el.content}
                    </div>
                  )}
                </div>
                <span className="ml-auto text-[10px] font-mono px-2 py-0.5 rounded border border-slate-800 bg-slate-950 text-slate-500 shrink-0">
                  {el.type}
                </span>
              </button>
            ))}
          </div>
        )}

        {/* Footer shortcuts helper */}
        <div className="p-2.5 border-t border-slate-800 bg-slate-950 flex items-center justify-between text-[11px] text-slate-500 px-4">
          <span>
            Gunakan <kbd className="text-slate-400 font-mono">↑</kbd>{" "}
            <kbd className="text-slate-400 font-mono">↓</kbd> untuk memilih
          </span>
          <span>
            Tekan <kbd className="text-slate-400 font-mono">Enter ↵</kbd> untuk
            menyisipkan ke kanvas
          </span>
        </div>
      </div>
    </div>
  );
};
