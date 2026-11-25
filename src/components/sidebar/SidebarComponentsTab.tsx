import React, { useState, useMemo } from "react";
import {
  MousePointerClick,
  TextCursorInput,
  BarChart3,
  Smartphone,
  Users,
  Tag,
  ToggleLeft,
  Sparkles,
  Table,
  Sliders,
  ChevronRight,
  AlertCircle,
  Search,
  QrCode,
  Star,
  MessageCircle,
  Code2,
  CreditCard,
  Clock,
  Quote as QuoteIcon,
  TrendingUp,
  Gauge,
  Bell,
  Grid3X3,
  PieChart,
  ArrowUpDown,
  Percent,
  CheckSquare,
  FileText,
  CalendarDays,
  Wifi,
  Trophy,
  Flame,
  Map,
  Share2,
  Download,
  Upload,
  Eye,
  Heart,
  ThumbsUp,
  Bookmark,
  Volume2,
  Play,
  Pause,
  SkipForward,
  Radio,
  ShieldCheck,
  Key,
  Lock,
  Fingerprint,
  Package,
  Box,
  Archive,
  Database,
  Server,
  Cpu,
  HardDrive,
  Globe,
  Languages,
  Moon,
  Sun,
  Zap,
  Coffee,
  UserPlus,
  UserCheck,
  Mail,
  Phone,
  MessageSquare,
  Image as ImageIcon,
  Film,
  Mic,
  Camera,
  Briefcase,
  Building,
  ShoppingCart,
  Receipt,
  BookOpen,
  GraduationCap,
  Lightbulb,
  Target,
  ArrowRight,
  ArrowLeft,
  RefreshCw,
  RotateCw,
  LayoutDashboard,
  PanelLeft,
  Columns,
  Rows,
  StickyNote,
  Clipboard,
  Edit,
  PenTool,
  Navigation,
  Compass,
  Flag,
  Pin,
  Layers,
  Activity,
  Rss,
  Send,
  X,
  Check,
  Plus,
  Minus,
  Info,
  HelpCircle,
  Circle as CircleIcon,
} from "lucide-react";
import { DesignElement } from "../../types";
import { createBaseElement } from "./sidebarUtils";

interface SidebarComponentsTabProps {
  onAddElement: (element: DesignElement) => void;
}

type Category =
  | "all"
  | "form"
  | "data"
  | "chart"
  | "nav"
  | "content"
  | "presentasi"
  | "wireframe"
  | "dashboard"
  | "marketing"
  | "media"
  | "dekorasi"
  | "fintech"
  | "ai"
  | "cloud"
  | "analytics"
  | "ecommerce"
  | "social";

const CATEGORIES: { id: Category; label: string; emoji: string }[] = [
  { id: "all", label: "Semua", emoji: "⬛" },
  { id: "fintech", label: "Fintech & Pay", emoji: "💳" },
  { id: "ai", label: "AI & ML", emoji: "🤖" },
  { id: "cloud", label: "Cloud & Dev", emoji: "☁️" },
  { id: "analytics", label: "Analitik", emoji: "📊" },
  { id: "ecommerce", label: "E-Commerce", emoji: "🛍️" },
  { id: "social", label: "Sosial & Tim", emoji: "👥" },
  { id: "form", label: "Form & Input", emoji: "✏️" },
  { id: "data", label: "Data & Kartu", emoji: "📑" },
  { id: "chart", label: "Grafik", emoji: "📈" },
  { id: "nav", label: "Navigasi", emoji: "🗺️" },
  { id: "content", label: "Konten", emoji: "📝" },
  { id: "presentasi", label: "Presentasi", emoji: "🎤" },
  { id: "wireframe", label: "Wireframe", emoji: "📱" },
  { id: "dashboard", label: "Dashboard", emoji: "🖥️" },
  { id: "marketing", label: "Marketing", emoji: "🚀" },
  { id: "media", label: "Media Player", emoji: "▶️" },
  { id: "dekorasi", label: "Dekorasi", emoji: "✨" },
];

interface ComponentDef {
  id: string;
  cat: Category;
  name: string;
  desc: string;
  icon: React.ElementType;
  color: string;
  action: () => void;
}

export const SidebarComponentsTab: React.FC<SidebarComponentsTabProps> = ({
  onAddElement,
}) => {
  const [cat, setCat] = useState<Category>("all");
  const [q, setQ] = useState("");
  const add = (el: DesignElement) => onAddElement(el);
  const base = createBaseElement;

  const components: ComponentDef[] = [
    // ════════════════════ FORM & INPUT ════════════════════════════════════
    {
      id: "btn-primary",
      cat: "form",
      name: "Tombol Primer",
      desc: "CTA utama warna aksen",
      icon: MousePointerClick,
      color: "text-indigo-400",
      action: () =>
        add(
          base("button", "Tombol Primer", 200, 50, {
            content: "Mulai Sekarang →",
            fill: "#4f46e5",
            color: "#fff",
            borderRadius: 12,
            shadow: "md",
          }),
        ),
    },
    {
      id: "btn-outline",
      cat: "form",
      name: "Tombol Outline",
      desc: "Border transparan / ghost",
      icon: MousePointerClick,
      color: "text-slate-400",
      action: () =>
        add(
          base("button", "Tombol Outline", 200, 50, {
            content: "Pelajari Lebih",
            fill: "transparent",
            color: "#6366f1",
            stroke: "#6366f1",
            strokeWidth: 1.5,
            borderRadius: 12,
          }),
        ),
    },
    {
      id: "btn-gradient",
      cat: "form",
      name: "Tombol Gradasi",
      desc: "CTA gradien indigo-cyan",
      icon: MousePointerClick,
      color: "text-cyan-400",
      action: () =>
        add(
          base("button", "Tombol Gradasi", 220, 52, {
            content: "⚡ Mulai Gratis",
            fill: "linear-gradient(90deg,#4f46e5,#06b6d4)",
            color: "#fff",
            borderRadius: 14,
            shadow: "glow-indigo",
          }),
        ),
    },
    {
      id: "btn-danger",
      cat: "form",
      name: "Tombol Hapus",
      desc: "Konfirmasi aksi destruktif",
      icon: X,
      color: "text-rose-400",
      action: () =>
        add(
          base("button", "Tombol Hapus", 200, 50, {
            content: "🗑 Hapus Data",
            fill: "#be123c",
            color: "#fff",
            borderRadius: 12,
          }),
        ),
    },
    {
      id: "btn-success",
      cat: "form",
      name: "Tombol Sukses",
      desc: "Konfirmasi aksi positif",
      icon: Check,
      color: "text-emerald-400",
      action: () =>
        add(
          base("button", "Tombol Konfirmasi", 200, 50, {
            content: "✓ Simpan Perubahan",
            fill: "#059669",
            color: "#fff",
            borderRadius: 12,
          }),
        ),
    },
    {
      id: "btn-icon",
      cat: "form",
      name: "Tombol + Ikon",
      desc: "Tombol dengan ikon prefix",
      icon: Plus,
      color: "text-violet-400",
      action: () =>
        add(
          base("button", "Tombol Tambah", 180, 48, {
            content: "+ Tambah Item",
            fill: "#7c3aed",
            color: "#fff",
            borderRadius: 10,
          }),
        ),
    },
    {
      id: "input-text",
      cat: "form",
      name: "Input Teks",
      desc: "Kotak teks + placeholder",
      icon: TextCursorInput,
      color: "text-cyan-400",
      action: () =>
        add(
          base("input", "Field Teks", 320, 52, {
            content: "Ketik pesan...",
            fill: "#0f172a",
            stroke: "#334155",
            strokeWidth: 1.5,
            borderRadius: 12,
          }),
        ),
    },
    {
      id: "input-search",
      cat: "form",
      name: "Input Pencarian",
      desc: "Search bar dengan ikon",
      icon: Search,
      color: "text-slate-400",
      action: () =>
        add(
          base("input", "Search Bar", 360, 50, {
            content: "🔍  Cari produk, artikel...",
            fill: "#1e293b",
            stroke: "#334155",
            borderRadius: 9999,
          }),
        ),
    },
    {
      id: "input-password",
      cat: "form",
      name: "Input Password",
      desc: "Field kata sandi",
      icon: Lock,
      color: "text-amber-400",
      action: () =>
        add(
          base("input", "Password Field", 320, 52, {
            content: "🔒  ••••••••••••",
            fill: "#0f172a",
            stroke: "#334155",
            borderRadius: 12,
          }),
        ),
    },
    {
      id: "toggle-on",
      cat: "form",
      name: "Toggle Aktif",
      desc: "Switch aktif/hijau",
      icon: ToggleLeft,
      color: "text-emerald-400",
      action: () =>
        add(
          base("toggle", "Toggle Aktif", 96, 44, {
            content: "on",
            fill: "#059669",
            borderRadius: 9999,
          }),
        ),
    },
    {
      id: "toggle-off",
      cat: "form",
      name: "Toggle Nonaktif",
      desc: "Switch nonaktif/abu",
      icon: ToggleLeft,
      color: "text-slate-500",
      action: () =>
        add(
          base("toggle", "Toggle Off", 96, 44, {
            content: "off",
            fill: "#475569",
            borderRadius: 9999,
          }),
        ),
    },
    {
      id: "checkbox",
      cat: "form",
      name: "Checklist Item",
      desc: "3 opsi pilihan",
      icon: CheckSquare,
      color: "text-indigo-300",
      action: () =>
        add(
          base("text", "Checklist", 300, 90, {
            content:
              "☑ Opsi pertama dipilih\n☑ Opsi kedua dipilih\n☐ Opsi ketiga belum",
            fontSize: 16,
            color: "#e2e8f0",
            lineHeight: 1.8,
          }),
        ),
    },
    {
      id: "progress-bar",
      cat: "form",
      name: "Progress Bar",
      desc: "Bilah kemajuan capaian %",
      icon: Sliders,
      color: "text-teal-400",
      action: () =>
        add(
          base("progress-bar", "Progress Capaian", 360, 72, {
            content: "78",
            subTitle: "Target Penelitian Tercapai",
            fill: "linear-gradient(90deg,#4f46e5,#06b6d4)",
            borderRadius: 14,
          }),
        ),
    },
    {
      id: "rating",
      cat: "form",
      name: "Rating Bintang",
      desc: "Skor bintang + label",
      icon: Star,
      color: "text-amber-400",
      action: () =>
        add(
          base("rating", "Rating Pengguna", 260, 52, {
            content: "4.9",
            subTitle: "(2.5k ulasan)",
            borderRadius: 14,
          }),
        ),
    },
    {
      id: "dropdown",
      cat: "form",
      name: "Dropdown Menu",
      desc: "Pilih dari daftar",
      icon: ChevronRight,
      color: "text-slate-400",
      action: () =>
        add(
          base("input", "Dropdown", 280, 48, {
            content: "Pilih kategori ▾",
            fill: "#1e293b",
            stroke: "#334155",
            borderRadius: 10,
          }),
        ),
    },

    // ════════════════════ DATA & KARTU ════════════════════════════════════
    {
      id: "metric-up",
      cat: "data",
      name: "Metrik Naik",
      desc: "KPI angka + tren hijau",
      icon: TrendingUp,
      color: "text-cyan-400",
      action: () =>
        add(
          base("metric-card", "Metrik KPI", 240, 130, {
            content: "99.4%",
            subTitle: "Akurasi Model AI",
            fill: "#1e1b4b",
            stroke: "#6366f1",
            strokeWidth: 1.5,
            borderRadius: 16,
            color: "#a5b4fc",
            badgeText: "↑ 4.4% bulan ini",
            value: "up",
            shadow: "lg",
          }),
        ),
    },
    {
      id: "metric-down",
      cat: "data",
      name: "Metrik Turun",
      desc: "KPI angka + tren merah",
      icon: Gauge,
      color: "text-rose-400",
      action: () =>
        add(
          base("metric-card", "Metrik Risiko", 240, 130, {
            content: "14.2%",
            subTitle: "Error Rate",
            fill: "#1a0a0a",
            stroke: "#be123c",
            strokeWidth: 1.5,
            borderRadius: 16,
            color: "#fca5a5",
            badgeText: "↑ 2.1% (warning)",
            value: "down",
            shadow: "lg",
          }),
        ),
    },
    {
      id: "metric-neutral",
      cat: "data",
      name: "Metrik Stabil",
      desc: "KPI angka netral/abu",
      icon: Activity,
      color: "text-slate-400",
      action: () =>
        add(
          base("metric-card", "Metrik Stabil", 240, 130, {
            content: "1,248",
            subTitle: "Total Pengguna Aktif",
            fill: "#0f172a",
            stroke: "#334155",
            strokeWidth: 1.5,
            borderRadius: 16,
            color: "#94a3b8",
            badgeText: "→ Stabil",
            value: "neutral",
            shadow: "md",
          }),
        ),
    },
    {
      id: "table",
      cat: "data",
      name: "Tabel Data",
      desc: "Header + 3 baris hasil",
      icon: Table,
      color: "text-slate-300",
      action: () =>
        add(
          base("table", "Tabel Evaluasi", 580, 200, {
            content:
              "Indikator | Target | Realisasi | Status\nAkurasi Model | 95.0% | 99.4% | ✅ Tercapai\nLatensi Inferensi | <20ms | 11.8ms | ✅ Optimal\nThroughput | 2.0x | 3.4x | ✅ Melampaui",
            fill: "#0f172a",
            stroke: "#1e293b",
            borderRadius: 14,
            fontSize: 14,
          }),
        ),
    },
    {
      id: "pricing",
      cat: "data",
      name: "Pricing Card",
      desc: "Harga paket langganan",
      icon: CreditCard,
      color: "text-violet-400",
      action: () =>
        add(
          base("pricing-card", "Paket Pro", 260, 280, {
            content: "Rp 99.000",
            subTitle: "Paket Profesional",
            fill: "linear-gradient(135deg,#0f172a 0%,#1e1b4b 100%)",
            stroke: "#4f46e5",
            borderRadius: 18,
            shadow: "xl",
          }),
        ),
    },
    {
      id: "testimonial",
      cat: "data",
      name: "Kartu Testimoni",
      desc: "Kutipan + reviewer",
      icon: QuoteIcon,
      color: "text-amber-400",
      action: () =>
        add(
          base("testimonial-card", "Testimoni", 320, 160, {
            content:
              "Platform ini 5× lebih efisien untuk presentasi riset akademik kami.",
            name: "Dr. Andi Surya, M.T.",
            subTitle: "Dosen Teknik Informatika",
            fill: "#1e293b",
            stroke: "#334155",
            borderRadius: 16,
          }),
        ),
    },
    {
      id: "timeline",
      cat: "data",
      name: "Item Timeline",
      desc: "Fase/milestone proyek",
      icon: Clock,
      color: "text-cyan-400",
      action: () =>
        add(
          base("timeline-item", "Fase Penelitian", 400, 100, {
            name: "Fase 01 — Pengumpulan Data",
            subTitle: "Q1 2025 • 3 Bulan",
            content:
              "Survey primer 450 responden, wawancara mendalam 12 narasumber.",
            fill: "#0f172a",
            stroke: "#1e293b",
            borderRadius: 14,
          }),
        ),
    },
    {
      id: "avatar",
      cat: "data",
      name: "Avatar Profil",
      desc: "Foto pengguna + status",
      icon: Users,
      color: "text-indigo-300",
      action: () =>
        add(
          base("avatar", "Avatar Anggota", 72, 72, {
            content: "JP",
            fill: "#4f46e5",
            color: "#fff",
            borderRadius: 9999,
            shadow: "md",
          }),
        ),
    },
    {
      id: "badge-success",
      cat: "data",
      name: "Badge Sukses",
      desc: "Tag hijau terverifikasi",
      icon: Tag,
      color: "text-emerald-400",
      action: () =>
        add(
          base("badge-shape", "Badge Sukses", 150, 32, {
            content: "● TERVERIFIKASI",
            fill: "#064e3b",
            color: "#34d399",
            borderRadius: 9999,
          }),
        ),
    },
    {
      id: "badge-warning",
      cat: "data",
      name: "Badge Peringatan",
      desc: "Tag kuning hati-hati",
      icon: Tag,
      color: "text-amber-400",
      action: () =>
        add(
          base("badge-shape", "Badge Warning", 150, 32, {
            content: "⚠ PERLU REVIEW",
            fill: "#78350f",
            color: "#fcd34d",
            borderRadius: 9999,
          }),
        ),
    },
    {
      id: "badge-new",
      cat: "data",
      name: "Badge Baru",
      desc: "Tag ungu fitur baru",
      icon: Sparkles,
      color: "text-violet-400",
      action: () =>
        add(
          base("badge-shape", "Badge Baru", 110, 28, {
            content: "NEW",
            fill: "#4c1d95",
            color: "#c4b5fd",
            borderRadius: 9999,
            fontSize: 11,
            fontWeight: "bold",
          }),
        ),
    },
    {
      id: "user-card",
      cat: "data",
      name: "Kartu Pengguna",
      desc: "Profil nama + jabatan",
      icon: UserCheck,
      color: "text-cyan-400",
      action: () =>
        add(
          base("card", "Kartu Profil", 280, 100, {
            content:
              "Dr. Budi Santoso\nDosen Pembimbing Skripsi\n📧 budi@university.ac.id",
            fill: "#1e293b",
            stroke: "#334155",
            borderRadius: 14,
            color: "#e2e8f0",
            fontSize: 14,
          }),
        ),
    },

    // ════════════════════ GRAFIK ═════════════════════════════════════════
    {
      id: "chart-bar",
      cat: "chart",
      name: "Grafik Batang",
      desc: "Bar chart 4 kolom",
      icon: BarChart3,
      color: "text-indigo-400",
      action: () =>
        add(
          base("chart", "Grafik Performa", 480, 280, {
            content: "Analisis Kinerja",
            subTitle: "Perbandingan 4 Kuartal 2025",
            chartType: "bar",
            fill: "#6366f1",
            color: "#38bdf8",
            borderRadius: 16,
            chartData: [
              { label: "Q1", value: 65 },
              { label: "Q2", value: 82 },
              { label: "Q3", value: 74 },
              { label: "Q4", value: 95 },
            ],
          }),
        ),
    },
    {
      id: "chart-line",
      cat: "chart",
      name: "Grafik Garis",
      desc: "Line chart tren waktu",
      icon: TrendingUp,
      color: "text-cyan-400",
      action: () =>
        add(
          base("chart", "Tren Pertumbuhan", 480, 280, {
            content: "Pertumbuhan Pengguna",
            subTitle: "YoY Growth 2024–2025",
            chartType: "line",
            fill: "#06b6d4",
            color: "#a5f3fc",
            borderRadius: 16,
            chartData: [
              { label: "Jan", value: 42 },
              { label: "Mar", value: 58 },
              { label: "Jun", value: 71 },
              { label: "Sep", value: 86 },
              { label: "Des", value: 99 },
            ],
          }),
        ),
    },
    {
      id: "chart-donut",
      cat: "chart",
      name: "Grafik Donat",
      desc: "Donut chart distribusi",
      icon: PieChart,
      color: "text-violet-400",
      action: () =>
        add(
          base("chart", "Distribusi Risiko", 360, 300, {
            content: "Distribusi Kategori",
            subTitle: "Komposisi data",
            chartType: "donut",
            fill: "#8b5cf6",
            color: "#c4b5fd",
            borderRadius: 16,
            chartData: [
              { label: "Teknis", value: 38 },
              { label: "SDM", value: 27 },
              { label: "Proses", value: 21 },
              { label: "Lainnya", value: 14 },
            ],
          }),
        ),
    },
    {
      id: "chart-comparison",
      cat: "chart",
      name: "Perbandingan A vs B",
      desc: "Side-by-side 2 metode",
      icon: ArrowUpDown,
      color: "text-rose-400",
      action: () =>
        add(
          base("chart", "Komparasi Metode", 500, 280, {
            content: "Metode A vs Metode B",
            subTitle: "Evaluasi performa sistem",
            chartType: "bar",
            fill: "#f43f5e",
            color: "#6366f1",
            borderRadius: 16,
            chartData: [
              { label: "Metode A", value: 72 },
              { label: "Metode B", value: 99 },
              { label: "Baseline", value: 61 },
            ],
          }),
        ),
    },
    {
      id: "chart-revenue",
      cat: "chart",
      name: "Grafik Pendapatan",
      desc: "Revenue bulanan 6 bulan",
      icon: TrendingUp,
      color: "text-emerald-400",
      action: () =>
        add(
          base("chart", "Revenue Bulanan", 500, 260, {
            content: "Total Pendapatan 2025",
            subTitle: "Dalam juta Rupiah",
            chartType: "bar",
            fill: "#10b981",
            color: "#6ee7b7",
            borderRadius: 16,
            chartData: [
              { label: "Jan", value: 42 },
              { label: "Feb", value: 68 },
              { label: "Mar", value: 55 },
              { label: "Apr", value: 88 },
              { label: "Mei", value: 73 },
              { label: "Jun", value: 95 },
            ],
          }),
        ),
    },

    // ════════════════════ NAVIGASI ═══════════════════════════════════════
    {
      id: "navbar",
      cat: "nav",
      name: "Navbar Desktop",
      desc: "Header navigasi web",
      icon: Smartphone,
      color: "text-slate-300",
      action: () =>
        add(
          base("navbar", "Bilah Navigasi", 860, 60, {
            subTitle: "DesignFlow Studio",
            content: "Beranda, Fitur, Harga, Blog",
            value: "Coba Gratis",
            fill: "#0f172a",
            stroke: "#1e293b",
            borderRadius: 0,
            color: "#818cf8",
          }),
        ),
    },
    {
      id: "bottom-nav",
      cat: "nav",
      name: "Bottom Nav Mobile",
      desc: "Tab bar 4 menu",
      icon: Grid3X3,
      color: "text-indigo-300",
      action: () =>
        add(
          base("bottom-nav", "Tab Navigasi", 393, 64, {
            content: "Beranda, Eksplor, Dompet, Profil",
            fill: "#0f172a",
            stroke: "#1e293b",
            borderRadius: 0,
          }),
        ),
    },
    {
      id: "breadcrumb",
      cat: "nav",
      name: "Breadcrumb",
      desc: "Rute halaman hirarkis",
      icon: ChevronRight,
      color: "text-slate-400",
      action: () =>
        add(
          base("breadcrumb", "Breadcrumb", 420, 44, {
            content: "Beranda / Dashboard / Analisis",
            fill: "#0f172a",
            stroke: "#1e293b",
            borderRadius: 10,
          }),
        ),
    },
    {
      id: "icon",
      cat: "nav",
      name: "Ikon Vektor",
      desc: "Lucide SVG icon",
      icon: Sparkles,
      color: "text-amber-400",
      action: () =>
        add(
          base("icon", "Ikon Feature", 56, 56, {
            content: "Sparkles",
            iconName: "Sparkles",
            color: "#818cf8",
            fill: "#1e1b4b",
            borderRadius: 12,
          }),
        ),
    },
    {
      id: "qr-code",
      cat: "nav",
      name: "QR Code",
      desc: "QR vektor offline",
      icon: QrCode,
      color: "text-emerald-400",
      action: () =>
        add(
          base("qr-code", "QR Tautan", 180, 180, {
            content: "https://designflow.app",
            subTitle: "Pindai Tautan",
            fill: "#ffffff",
            color: "#0f172a",
            borderRadius: 16,
            shadow: "md",
          }),
        ),
    },
    {
      id: "pagination",
      cat: "nav",
      name: "Paginasi",
      desc: "Halaman 1 2 3 … next",
      icon: ArrowRight,
      color: "text-slate-400",
      action: () =>
        add(
          base("text", "Pagination", 320, 36, {
            content: "← Prev  |  1  2  [3]  4  5  |  Next →",
            fontSize: 14,
            color: "#94a3b8",
            textAlign: "center",
          }),
        ),
    },
    {
      id: "tab-bar",
      cat: "nav",
      name: "Tab Switcher",
      desc: "Tombol tab aktif/nonaktif",
      icon: Columns,
      color: "text-indigo-400",
      action: () =>
        add(
          base("card", "Tab Switcher", 400, 44, {
            content: "[Detail]  Spesifikasi  Ulasan  Harga",
            fill: "#0f172a",
            stroke: "#1e293b",
            borderRadius: 10,
            fontSize: 14,
            color: "#94a3b8",
          }),
        ),
    },

    // ════════════════════ KONTEN ══════════════════════════════════════════
    {
      id: "alert-info",
      cat: "content",
      name: "Alert Info",
      desc: "Callout biru informasi",
      icon: Bell,
      color: "text-blue-400",
      action: () =>
        add(
          base("alert-box", "Alert Info", 460, 80, {
            subTitle: "Pemberitahuan Sistem",
            content:
              "Pembaruan otomatis akan diterapkan pada versi berikutnya.",
            variant: "primary",
            fill: "#0f172a",
            stroke: "#3b82f6",
            borderRadius: 14,
          }),
        ),
    },
    {
      id: "alert-success",
      cat: "content",
      name: "Alert Sukses",
      desc: "Callout hijau berhasil",
      icon: Bell,
      color: "text-emerald-400",
      action: () =>
        add(
          base("alert-box", "Alert Sukses", 460, 80, {
            subTitle: "Berhasil Disimpan",
            content: "Data Anda telah tersimpan dan terverifikasi.",
            variant: "success",
            fill: "#0f172a",
            stroke: "#10b981",
            borderRadius: 14,
          }),
        ),
    },
    {
      id: "alert-warning",
      cat: "content",
      name: "Alert Peringatan",
      desc: "Callout kuning hati-hati",
      icon: AlertCircle,
      color: "text-amber-400",
      action: () =>
        add(
          base("alert-box", "Alert Warning", 460, 80, {
            subTitle: "Perhatian Diperlukan",
            content: "Pastikan semua data valid sebelum melanjutkan.",
            variant: "warning",
            fill: "#0f172a",
            stroke: "#f59e0b",
            borderRadius: 14,
          }),
        ),
    },
    {
      id: "alert-danger",
      cat: "content",
      name: "Alert Error",
      desc: "Callout merah bahaya",
      icon: AlertCircle,
      color: "text-rose-400",
      action: () =>
        add(
          base("alert-box", "Alert Error", 460, 80, {
            subTitle: "Kesalahan Ditemukan",
            content: "Koneksi database gagal. Hubungi administrator.",
            variant: "danger",
            fill: "#0f172a",
            stroke: "#f43f5e",
            borderRadius: 14,
          }),
        ),
    },
    {
      id: "chat-user",
      cat: "content",
      name: "Chat Pengguna",
      desc: "Balon pesan kanan",
      icon: MessageCircle,
      color: "text-indigo-400",
      action: () =>
        add(
          base("chat-bubble", "Pesan User", 340, 90, {
            content: "Halo! Bagaimana cara mengekspor ke PowerPoint?",
            subTitle: "10:42",
            textAlign: "right",
            variant: "secondary",
            fill: "#4f46e5",
            stroke: "#6366f1",
            borderRadius: 20,
          }),
        ),
    },
    {
      id: "chat-ai",
      cat: "content",
      name: "Chat AI/Bot",
      desc: "Balon balasan kiri",
      icon: MessageCircle,
      color: "text-cyan-400",
      action: () =>
        add(
          base("chat-bubble", "Pesan AI", 340, 100, {
            content: "Klik tab Ekspor → pilih PowerPoint (.pptx) → klik Unduh!",
            subTitle: "10:42",
            variant: "primary",
            fill: "#1e293b",
            stroke: "#334155",
            borderRadius: 20,
          }),
        ),
    },
    {
      id: "code-snippet",
      cat: "content",
      name: "Code Snippet",
      desc: "Blok kode monospace",
      icon: Code2,
      color: "text-cyan-300",
      action: () =>
        add(
          base("code-snippet", "Kode Python", 480, 160, {
            content: `# Pipeline inferensi model AI\ndef predict(input_data: np.ndarray) -> float:\n    tensor = torch.from_numpy(input_data)\n    with torch.no_grad():\n        return model(tensor).item()`,
            subTitle: "inference.py",
            fill: "#0a0f1d",
            stroke: "#1e293b",
            borderRadius: 14,
          }),
        ),
    },
    {
      id: "accordion",
      cat: "content",
      name: "Accordion FAQ",
      desc: "Pertanyaan lipat",
      icon: ChevronRight,
      color: "text-slate-400",
      action: () =>
        add(
          base("accordion-item", "FAQ Item", 460, 90, {
            subTitle: "Bagaimana cara integrasi API?",
            content:
              "Gunakan endpoint REST API kami dengan autentikasi Bearer Token.",
            fill: "#1e293b",
            stroke: "#334155",
            borderRadius: 14,
          }),
        ),
    },
    {
      id: "sticky-note",
      cat: "content",
      name: "Sticky Note",
      desc: "Catatan warna kuning",
      icon: StickyNote,
      color: "text-amber-400",
      action: () =>
        add(
          base("card", "Catatan Penting", 240, 200, {
            content:
              "📌 Poin kunci yang perlu diingat selama presentasi berlangsung",
            fill: "#422006",
            stroke: "#78350f",
            borderRadius: 4,
            color: "#fef3c7",
            fontSize: 15,
          }),
        ),
    },
    {
      id: "notes-clipboard",
      cat: "content",
      name: "Papan Clipboard",
      desc: "Daftar tugas/todo",
      icon: Clipboard,
      color: "text-slate-300",
      action: () =>
        add(
          base("card", "Todo List", 300, 240, {
            content:
              "📋 RENCANA KERJA\n\n☑ Analisis kebutuhan\n☑ Desain sistem\n☐ Implementasi\n☐ Pengujian\n☐ Deployment",
            fill: "#1e293b",
            stroke: "#475569",
            borderRadius: 12,
            color: "#e2e8f0",
            fontSize: 14,
            lineHeight: 1.8,
          }),
        ),
    },
    {
      id: "info-box",
      cat: "content",
      name: "Info Box",
      desc: "Kotak info dengan ikon",
      icon: Info,
      color: "text-blue-400",
      action: () =>
        add(
          base("card", "Info Box", 440, 80, {
            content:
              "ℹ️  Keterangan tambahan: Penelitian ini menggunakan pendekatan mixed-method kualitatif-kuantitatif",
            fill: "#0c1a3a",
            stroke: "#3b82f6",
            strokeWidth: 1.5,
            borderRadius: 12,
            color: "#93c5fd",
            fontSize: 14,
          }),
        ),
    },
    {
      id: "help-tooltip",
      cat: "content",
      name: "Tooltip Bantuan",
      desc: "Popup penjelasan singkat",
      icon: HelpCircle,
      color: "text-indigo-400",
      action: () =>
        add(
          base("speech-bubble", "Tooltip", 240, 90, {
            content: "Klik ikon ini untuk melihat opsi lanjutan",
            fill: "#1e1b4b",
            stroke: "#6366f1",
            strokeWidth: 1.5,
          }),
        ),
    },
    {
      id: "divider-label",
      cat: "content",
      name: "Pemisah Berlabel",
      desc: "Garis + teks tengah",
      icon: Minus,
      color: "text-slate-500",
      action: () =>
        add(
          base("text", "Pemisah Bagian", 500, 28, {
            content: "──────  BAGIAN PEMBAHASAN  ──────",
            fontSize: 13,
            color: "#475569",
            textAlign: "center",
          }),
        ),
    },
    {
      id: "ab-compare",
      cat: "content",
      name: "Perbandingan A/B",
      desc: "2 metode side-by-side",
      icon: ArrowUpDown,
      color: "text-violet-400",
      action: () =>
        add(
          base("card", "A vs B", 440, 100, {
            content:
              "METODE A: Akurasi 92.3% — Latensi 24ms\n───────────────────────────────\nMETODE B: Akurasi 99.4% — Latensi 11ms ✅",
            fill: "#1e293b",
            stroke: "#6366f1",
            borderRadius: 14,
            color: "#e2e8f0",
            fontSize: 14,
          }),
        ),
    },
    {
      id: "percent-big",
      cat: "content",
      name: "Angka Persen Besar",
      desc: "72px extrabold highlight",
      icon: Percent,
      color: "text-cyan-400",
      action: () =>
        add(
          base("heading", "Statistik Persen", 300, 100, {
            content: "99.4%",
            fontSize: 72,
            fontWeight: "extrabold",
            color: "#38bdf8",
          }),
        ),
    },
    {
      id: "trophy-badge",
      cat: "content",
      name: "Achievement",
      desc: "Badge pencapaian emas",
      icon: Trophy,
      color: "text-amber-400",
      action: () =>
        add(
          base("badge-shape", "Achievement", 200, 48, {
            content: "🏆 TERBAIK 2025",
            fill: "linear-gradient(90deg,#78350f,#d97706)",
            color: "#fef3c7",
            borderRadius: 9999,
            fontSize: 14,
            shadow: "glow-indigo",
          }),
        ),
    },
    {
      id: "wifi-status",
      cat: "content",
      name: "Status Online",
      desc: "Indikator live/online",
      icon: Wifi,
      color: "text-emerald-400",
      action: () =>
        add(
          base("badge-shape", "Status LIVE", 160, 36, {
            content: "● LIVE",
            fill: "rgba(5,150,105,0.2)",
            color: "#10b981",
            stroke: "#059669",
            borderRadius: 9999,
          }),
        ),
    },
    {
      id: "flame-trend",
      cat: "content",
      name: "Trending Tag",
      desc: "Tag viral/panas merah",
      icon: Flame,
      color: "text-orange-400",
      action: () =>
        add(
          base("badge-shape", "Trending", 140, 36, {
            content: "🔥 TRENDING",
            fill: "rgba(234,88,12,0.2)",
            color: "#fb923c",
            stroke: "#ea580c",
            borderRadius: 9999,
          }),
        ),
    },
    {
      id: "countdown",
      cat: "content",
      name: "Countdown",
      desc: "Hitung mundur hari sidang",
      icon: CalendarDays,
      color: "text-rose-400",
      action: () =>
        add(
          base("metric-card", "Countdown", 220, 120, {
            content: "14 Hari",
            subTitle: "Menuju Sidang Akhir",
            fill: "#1a0a0a",
            stroke: "#be123c",
            borderRadius: 16,
            color: "#fca5a5",
            badgeText: "→ Tetap semangat!",
            value: "neutral",
          }),
        ),
    },

    // ════════════════════ PRESENTASI ══════════════════════════════════════
    {
      id: "slide-title",
      cat: "presentasi",
      name: "Judul Slide Utama",
      desc: "Layout judul presentasi",
      icon: FileText,
      color: "text-indigo-400",
      action: () =>
        add(
          base("heading", "Judul Slide", 1200, 80, {
            content: "Judul Presentasi Naskah Sidang",
            fontSize: 52,
            fontWeight: "extrabold",
            color: "#ffffff",
          }),
        ),
    },
    {
      id: "section-divider",
      cat: "presentasi",
      name: "Pemisah Bab",
      desc: "Header bab/bagian baru",
      icon: Flag,
      color: "text-cyan-400",
      action: () =>
        add(
          base("card", "Pemisah Bab", 400, 100, {
            content: "BAB III\nMETODOLOGI PENELITIAN",
            fill: "linear-gradient(135deg,#1e1b4b,#0f172a)",
            stroke: "#6366f1",
            borderRadius: 16,
            color: "#a5b4fc",
            fontSize: 18,
            shadow: "glow-indigo",
          }),
        ),
    },
    {
      id: "presenter-notes",
      cat: "presentasi",
      name: "Catatan Pembicara",
      desc: "Reminder poin bicara",
      icon: Mic,
      color: "text-amber-400",
      action: () =>
        add(
          base("card", "Catatan Bicara", 480, 110, {
            content:
              "🎤 POIN BICARA:\n• Tekankan hasil perbandingan akurasi\n• Tunjuk diagram pada layar saat ini",
            fill: "#1a1500",
            stroke: "#d97706",
            strokeWidth: 1.5,
            borderRadius: 12,
            color: "#fef3c7",
            fontSize: 14,
          }),
        ),
    },
    {
      id: "callout-poin",
      cat: "presentasi",
      name: "Callout Poin Kunci",
      desc: "Highlight temuan utama",
      icon: Zap,
      color: "text-yellow-400",
      action: () =>
        add(
          base("card", "Poin Kunci", 400, 90, {
            content:
              "⚡ TEMUAN UTAMA: Model XGBoost mencapai akurasi 99.4% — melampaui target 95% sebesar 4.4 poin.",
            fill: "rgba(99,102,241,0.15)",
            stroke: "#6366f1",
            strokeWidth: 2,
            borderRadius: 14,
            color: "#a5b4fc",
            fontSize: 15,
            shadow: "glow-indigo",
          }),
        ),
    },
    {
      id: "methodology-step",
      cat: "presentasi",
      name: "Langkah Metodologi",
      desc: "Diagram alur proses",
      icon: ArrowRight,
      color: "text-emerald-400",
      action: () =>
        add(
          base("card", "Alur Metodologi", 1100, 80, {
            content:
              "1. Pengumpulan Data  →  2. Pra-Pemrosesan  →  3. Pelatihan Model  →  4. Evaluasi  →  5. Deployment",
            fill: "#0f172a",
            stroke: "#10b981",
            strokeWidth: 1.5,
            borderRadius: 12,
            color: "#6ee7b7",
            fontSize: 15,
          }),
        ),
    },
    {
      id: "research-finding",
      cat: "presentasi",
      name: "Temuan Penelitian",
      desc: "Box hasil riset highlight",
      icon: Lightbulb,
      color: "text-amber-400",
      action: () =>
        add(
          base("card", "Temuan Riset", 500, 160, {
            content:
              "💡 TEMUAN PENELITIAN\n\nImplementasi algoritma Random Forest dengan 500 estimator menghasilkan F1-Score 0.994 — kategori Sangat Baik.",
            fill: "#1a1200",
            stroke: "#d97706",
            strokeWidth: 2,
            borderRadius: 16,
            color: "#fef3c7",
            fontSize: 15,
            shadow: "lg",
          }),
        ),
    },
    {
      id: "slide-agenda",
      cat: "presentasi",
      name: "Agenda Presentasi",
      desc: "Daftar topik yang dibahas",
      icon: BookOpen,
      color: "text-blue-400",
      action: () =>
        add(
          base("card", "Agenda", 440, 220, {
            content:
              "📋 AGENDA PRESENTASI\n\n01  Latar Belakang & Masalah\n02  Tinjauan Pustaka\n03  Metodologi Penelitian\n04  Hasil & Pembahasan\n05  Kesimpulan & Saran",
            fill: "#0f172a",
            stroke: "#3b82f6",
            strokeWidth: 1.5,
            borderRadius: 16,
            color: "#93c5fd",
            fontSize: 15,
            lineHeight: 1.9,
          }),
        ),
    },
    {
      id: "conclusion-box",
      cat: "presentasi",
      name: "Kotak Kesimpulan",
      desc: "Summary akhir slide",
      icon: GraduationCap,
      color: "text-emerald-400",
      action: () =>
        add(
          base("card", "Kesimpulan", 500, 180, {
            content:
              "✅ KESIMPULAN\n\n1. Model berhasil mencapai akurasi 99.4% (melebihi target)\n2. Latensi inferensi 11.8ms memenuhi SLA <20ms\n3. Sistem siap diimplementasikan di lingkungan produksi",
            fill: "#042f1a",
            stroke: "#10b981",
            strokeWidth: 2,
            borderRadius: 16,
            color: "#6ee7b7",
            fontSize: 14,
            lineHeight: 1.75,
            shadow: "glow-emerald",
          }),
        ),
    },
    {
      id: "thankyou-card",
      cat: "presentasi",
      name: "Terima Kasih",
      desc: "Slide penutup presentasi",
      icon: Heart,
      color: "text-rose-400",
      action: () =>
        add(
          base("heading", "Terima Kasih", 800, 120, {
            content: "Terima Kasih 🙏",
            fontSize: 64,
            fontWeight: "extrabold",
            color: "#ffffff",
            textAlign: "center",
          }),
        ),
    },

    // ════════════════════ WIREFRAME MOBILE ════════════════════════════════
    {
      id: "mobile-status-bar",
      cat: "wireframe",
      name: "Status Bar Mobile",
      desc: "Jam, sinyal, baterai",
      icon: Smartphone,
      color: "text-slate-400",
      action: () =>
        add(
          base("card", "Status Bar", 393, 44, {
            content: "9:41    ▲◉  📶  🔋",
            fill: "#000",
            stroke: "transparent",
            borderRadius: 0,
            color: "#fff",
            fontSize: 14,
            textAlign: "center",
          }),
        ),
    },
    {
      id: "mobile-header",
      cat: "wireframe",
      name: "Header Halaman",
      desc: "Judul + tombol kembali",
      icon: ArrowLeft,
      color: "text-indigo-400",
      action: () =>
        add(
          base("navbar", "Header Halaman", 393, 56, {
            subTitle: "← Detail Produk",
            content: "",
            value: "",
            fill: "#0f172a",
            stroke: "#1e293b",
            color: "#e2e8f0",
          }),
        ),
    },
    {
      id: "product-card",
      cat: "wireframe",
      name: "Kartu Produk",
      desc: "Gambar + nama + harga",
      icon: ShoppingCart,
      color: "text-emerald-400",
      action: () =>
        add(
          base("card", "Kartu Produk", 170, 220, {
            content: "🖼\n\nSepatu Running\nRp 349.000\n⭐ 4.8 (2.1k)",
            fill: "#1e293b",
            stroke: "#334155",
            borderRadius: 16,
            color: "#e2e8f0",
            fontSize: 13,
            textAlign: "center",
          }),
        ),
    },
    {
      id: "list-item",
      cat: "wireframe",
      name: "Item List Row",
      desc: "Baris item dengan ikon",
      icon: Rows,
      color: "text-slate-400",
      action: () =>
        add(
          base("card", "List Item", 360, 60, {
            content: "📄  Laporan Keuangan Q4 2025  →",
            fill: "#1e293b",
            stroke: "#334155",
            borderRadius: 12,
            color: "#e2e8f0",
            fontSize: 14,
          }),
        ),
    },
    {
      id: "notification-item",
      cat: "wireframe",
      name: "Notifikasi",
      desc: "Push notification item",
      icon: Bell,
      color: "text-amber-400",
      action: () =>
        add(
          base("card", "Notifikasi", 360, 70, {
            content:
              "🔔  Pembayaran Berhasil!\n2 menit yang lalu • Transaksi #TRX-20240115",
            fill: "#1a1300",
            stroke: "#d97706",
            strokeWidth: 1,
            borderRadius: 14,
            color: "#fef3c7",
            fontSize: 13,
          }),
        ),
    },
    {
      id: "modal-overlay",
      cat: "wireframe",
      name: "Modal Dialog",
      desc: "Pop-up konfirmasi",
      icon: Layers,
      color: "text-violet-400",
      action: () =>
        add(
          base("card", "Modal Dialog", 320, 180, {
            content:
              "Konfirmasi Pembayaran\n\nApakah Anda yakin ingin melanjutkan transaksi sebesar Rp 349.000?\n\n[Batal]   [Konfirmasi]",
            fill: "#1e293b",
            stroke: "#8b5cf6",
            strokeWidth: 2,
            borderRadius: 20,
            color: "#e2e8f0",
            fontSize: 14,
            shadow: "xl",
          }),
        ),
    },
    {
      id: "empty-state",
      cat: "wireframe",
      name: "Empty State",
      desc: "Tampilan data kosong",
      icon: Box,
      color: "text-slate-500",
      action: () =>
        add(
          base("card", "Empty State", 360, 200, {
            content:
              "📭\n\nBelum ada data\n\nMulai tambahkan item pertama Anda",
            fill: "#0f172a",
            stroke: "#1e293b",
            borderRadius: 16,
            color: "#475569",
            fontSize: 15,
            textAlign: "center",
          }),
        ),
    },
    {
      id: "loading-skeleton",
      cat: "wireframe",
      name: "Loading Skeleton",
      desc: "Placeholder konten",
      icon: RefreshCw,
      color: "text-slate-600",
      action: () =>
        add(
          base("card", "Skeleton Loader", 360, 90, {
            content:
              "░░░░░░░░░░░░░░░░░░░░░░░\n░░░░░░░░░░░░\n░░░░░░░░░░░░░░░░░░",
            fill: "#1e293b",
            stroke: "#334155",
            borderRadius: 12,
            color: "#475569",
            fontSize: 11,
          }),
        ),
    },
    {
      id: "onboarding-card",
      cat: "wireframe",
      name: "Onboarding Step",
      desc: "Langkah perkenalan app",
      icon: Navigation,
      color: "text-cyan-400",
      action: () =>
        add(
          base("card", "Onboarding", 340, 400, {
            content:
              "🚀\n\nSelamat Datang!\n\nDesain lebih cepat, lebih cerdas dengan DesignFlow. Mari mulai perjalanan Anda.\n\n[ Mulai Sekarang ]",
            fill: "linear-gradient(135deg,#1e1b4b,#0f172a)",
            stroke: "#6366f1",
            borderRadius: 24,
            color: "#e2e8f0",
            fontSize: 16,
            textAlign: "center",
            shadow: "glow-indigo",
          }),
        ),
    },

    // ════════════════════ DASHBOARD ═══════════════════════════════════════
    {
      id: "dashboard-header",
      cat: "dashboard",
      name: "Header Dashboard",
      desc: "Judul + tanggal + user",
      icon: LayoutDashboard,
      color: "text-indigo-400",
      action: () =>
        add(
          base("card", "Header Dashboard", 1200, 70, {
            content:
              "Dashboard Analitik  |  Senin, 15 Januari 2025  |  👤 Admin",
            fill: "#0f172a",
            stroke: "#1e293b",
            borderRadius: 0,
            color: "#94a3b8",
            fontSize: 15,
          }),
        ),
    },
    {
      id: "kpi-row",
      cat: "dashboard",
      name: "Row 3 KPI Cards",
      desc: "3 kartu metrik sejajar",
      icon: Activity,
      color: "text-cyan-400",
      action: () => {
        [0, 1, 2].forEach((i) =>
          add(
            base("metric-card", `KPI ${i + 1}`, 220, 120, {
              x: 120 + i * 250,
              y: 180,
              content: ["Rp 4.2M", "2,841", "99.4%"][i],
              subTitle: ["Total Revenue", "Pengguna Aktif", "Uptime System"][i],
              fill: ["#1e1b4b", "#042f1a", "#1a0a0a"][i],
              stroke: ["#6366f1", "#10b981", "#f43f5e"][i],
              strokeWidth: 1.5,
              borderRadius: 16,
              color: ["#a5b4fc", "#6ee7b7", "#fca5a5"][i],
              badgeText: ["↑ 28%", "↑ 12%", "↓ 0.6%"][i],
              value: ["up", "up", "down"][i] as any,
            }),
          ),
        );
      },
    },
    {
      id: "sidebar-menu",
      cat: "dashboard",
      name: "Sidebar Menu",
      desc: "Panel navigasi kiri",
      icon: PanelLeft,
      color: "text-slate-400",
      action: () =>
        add(
          base("card", "Sidebar Menu", 220, 500, {
            content:
              "⚡ DesignFlow\n\n──────────\n🏠 Dashboard\n📊 Analitik\n👥 Pengguna\n🛒 Transaksi\n⚙️ Pengaturan\n\n──────────\n👤 Admin User",
            fill: "#0f172a",
            stroke: "#1e293b",
            borderRadius: 0,
            color: "#94a3b8",
            fontSize: 14,
            lineHeight: 2,
          }),
        ),
    },
    {
      id: "data-table-full",
      cat: "dashboard",
      name: "Tabel Lengkap",
      desc: "5 baris data transaksi",
      icon: Table,
      color: "text-slate-300",
      action: () =>
        add(
          base("table", "Tabel Transaksi", 760, 220, {
            content:
              "ID | Nama | Status | Nominal | Tanggal\nTRX-001 | Budi Santoso | ✅ Lunas | Rp 450.000 | 15 Jan 2025\nTRX-002 | Ani Rahayu | ⏳ Proses | Rp 230.000 | 15 Jan 2025\nTRX-003 | Candra Wijaya | ❌ Gagal | Rp 780.000 | 14 Jan 2025\nTRX-004 | Dewi Lestari | ✅ Lunas | Rp 155.000 | 14 Jan 2025",
            fill: "#0f172a",
            stroke: "#1e293b",
            borderRadius: 14,
            fontSize: 13,
          }),
        ),
    },
    {
      id: "activity-feed",
      cat: "dashboard",
      name: "Activity Feed",
      desc: "Log aktivitas terkini",
      icon: Rss,
      color: "text-cyan-400",
      action: () =>
        add(
          base("card", "Activity Feed", 360, 240, {
            content:
              "📋 AKTIVITAS TERKINI\n\n🟢 Budi mengunggah laporan   2m lalu\n🔵 Ani mengubah profil          5m lalu\n🟡 Candra login baru              12m lalu\n🔴 Sistem backup selesai     1j lalu",
            fill: "#0f172a",
            stroke: "#1e293b",
            borderRadius: 14,
            color: "#94a3b8",
            fontSize: 13,
            lineHeight: 1.9,
          }),
        ),
    },
    {
      id: "quick-actions",
      cat: "dashboard",
      name: "Quick Actions",
      desc: "Tombol aksi cepat grid",
      icon: Grid3X3,
      color: "text-indigo-400",
      action: () =>
        add(
          base("card", "Quick Actions", 400, 100, {
            content: "[+ Tambah]   [📤 Ekspor]   [🔄 Sync]   [⚙ Pengaturan]",
            fill: "#1e293b",
            stroke: "#334155",
            borderRadius: 14,
            color: "#94a3b8",
            fontSize: 14,
          }),
        ),
    },

    // ════════════════════ MARKETING ═══════════════════════════════════════
    {
      id: "hero-banner",
      cat: "marketing",
      name: "Hero Banner",
      desc: "Banner utama landing page",
      icon: Globe,
      color: "text-indigo-400",
      action: () =>
        add(
          base("card", "Hero Banner", 1200, 300, {
            content:
              "🚀 REVOLUSI DESAIN\n\nBuat presentasi & wireframe\nprofesional dalam hitungan menit\n\n[ Coba Gratis Sekarang ]  [ Lihat Demo ]",
            fill: "linear-gradient(135deg,#090d16 0%,#1e1b4b 100%)",
            stroke: "#6366f1",
            strokeWidth: 2,
            borderRadius: 24,
            color: "#e2e8f0",
            fontSize: 20,
            textAlign: "center",
            shadow: "glow-indigo",
          }),
        ),
    },
    {
      id: "feature-card",
      cat: "marketing",
      name: "Kartu Fitur",
      desc: "Ikon + judul + deskripsi",
      icon: Zap,
      color: "text-amber-400",
      action: () =>
        add(
          base("card", "Kartu Fitur", 280, 200, {
            content:
              "⚡ Ekspor Super Cepat\n\nEkspor ke PPTX, PDF, PNG, WebM & React dalam satu klik tanpa batasan.",
            fill: "rgba(30,27,75,0.8)",
            stroke: "#4f46e5",
            strokeWidth: 1,
            borderRadius: 20,
            color: "#c7d2fe",
            fontSize: 15,
            shadow: "glow-indigo",
          }),
        ),
    },
    {
      id: "social-proof",
      cat: "marketing",
      name: "Social Proof",
      desc: "5 bintang + jumlah user",
      icon: Users,
      color: "text-amber-400",
      action: () =>
        add(
          base("card", "Social Proof", 360, 80, {
            content: "⭐⭐⭐⭐⭐  Dipercaya 10.000+ pengguna  |  4.9/5 rating",
            fill: "#1e1b4b",
            stroke: "#d97706",
            borderRadius: 12,
            color: "#fcd34d",
            fontSize: 14,
            textAlign: "center",
          }),
        ),
    },
    {
      id: "cta-block",
      cat: "marketing",
      name: "Blok CTA",
      desc: "Ajakan bertindak besar",
      icon: Target,
      color: "text-rose-400",
      action: () =>
        add(
          base("card", "CTA Block", 600, 160, {
            content:
              "🎯 SIAP MEMULAI?\n\nDapatkan akses penuh GRATIS selama 30 hari.\nTidak perlu kartu kredit.\n\n[ Buat Akun Gratis ]",
            fill: "linear-gradient(90deg,#4f46e5,#7c3aed)",
            stroke: "transparent",
            borderRadius: 20,
            color: "#fff",
            fontSize: 16,
            textAlign: "center",
            shadow: "xl",
          }),
        ),
    },
    {
      id: "pricing-compare",
      cat: "marketing",
      name: "Tabel Harga",
      desc: "Free vs Pro vs Enterprise",
      icon: CreditCard,
      color: "text-violet-400",
      action: () =>
        add(
          base("table", "Perbandingan Harga", 700, 200, {
            content:
              "Fitur | Free | Pro | Enterprise\nArtboard | 3 | Unlimited | Unlimited\nEkspor PPTX | ❌ | ✅ | ✅\nCloud Sync | ❌ | ✅ | ✅\nKolaborasi Tim | ❌ | ❌ | ✅\nHarga/bulan | Gratis | Rp 99.000 | Custom",
            fill: "#0f172a",
            stroke: "#4f46e5",
            borderRadius: 14,
            fontSize: 13,
          }),
        ),
    },
    {
      id: "announcement",
      cat: "marketing",
      name: "Pengumuman",
      desc: "Banner update terbaru",
      icon: Sparkles,
      color: "text-yellow-400",
      action: () =>
        add(
          base("badge-shape", "Pengumuman", 500, 40, {
            content:
              "🎉 BARU! Export WebM Video kini tersedia — Coba Sekarang!",
            fill: "linear-gradient(90deg,#78350f,#d97706)",
            color: "#fff",
            borderRadius: 9999,
            fontSize: 13,
          }),
        ),
    },
    {
      id: "newsletter",
      cat: "marketing",
      name: "Subscribe Box",
      desc: "Email subscribe form",
      icon: Mail,
      color: "text-cyan-400",
      action: () =>
        add(
          base("card", "Newsletter Box", 500, 120, {
            content:
              "📧 Dapatkan Update Terbaru\n\nMasukkan email Anda untuk tips desain eksklusif\n\n[ email@contoh.com ]  [ Daftar Sekarang ]",
            fill: "#0f172a",
            stroke: "#06b6d4",
            borderRadius: 16,
            color: "#e2e8f0",
            fontSize: 14,
          }),
        ),
    },
    {
      id: "review-card",
      cat: "marketing",
      name: "Review Pengguna",
      desc: "Review dengan bintang",
      icon: ThumbsUp,
      color: "text-emerald-400",
      action: () =>
        add(
          base("testimonial-card", "Review Pengguna", 320, 160, {
            content:
              '"Sangat mudah digunakan! Bisa ekspor langsung ke React dan presentasi dalam 10 menit."',
            name: "Sarah K. — UX Designer",
            subTitle: "⭐⭐⭐⭐⭐  5/5 Bintang",
            fill: "#1e293b",
            stroke: "#10b981",
            borderRadius: 16,
          }),
        ),
    },
    {
      id: "sponsor-logo",
      cat: "marketing",
      name: "Logo Sponsor",
      desc: "Placeholder logo mitra",
      icon: Building,
      color: "text-slate-400",
      action: () =>
        add(
          base("card", "Logo Sponsor", 160, 70, {
            content: "[ LOGO MITRA ]",
            fill: "#1e293b",
            stroke: "#334155",
            borderRadius: 12,
            color: "#475569",
            fontSize: 12,
            textAlign: "center",
          }),
        ),
    },

    // ════════════════════ MEDIA PLAYER ════════════════════════════════════
    {
      id: "video-player",
      cat: "media",
      name: "Video Player",
      desc: "Kontrol play/pause video",
      icon: Play,
      color: "text-rose-400",
      action: () =>
        add(
          base("card", "Video Player", 480, 300, {
            content: "▶  [━━━━━━━●─────] 02:34 / 05:21\n\n◀◀  ⏸  ▶▶   🔊  ⛶",
            fill: "#000",
            stroke: "#1e293b",
            borderRadius: 16,
            color: "#fff",
            fontSize: 14,
            shadow: "xl",
          }),
        ),
    },
    {
      id: "audio-player",
      cat: "media",
      name: "Audio Player",
      desc: "Kontrol play musik",
      icon: Volume2,
      color: "text-violet-400",
      action: () =>
        add(
          base("card", "Audio Player", 380, 90, {
            content: "♪  Judul Lagu — Artis  |  ◀◀  ⏸  ▶▶  🔊 ━━━●──  🔁",
            fill: "#1e1b4b",
            stroke: "#8b5cf6",
            borderRadius: 12,
            color: "#c4b5fd",
            fontSize: 13,
          }),
        ),
    },
    {
      id: "podcast-episode",
      cat: "media",
      name: "Episode Podcast",
      desc: "Kartu podcast + tombol",
      icon: Radio,
      color: "text-cyan-400",
      action: () =>
        add(
          base("card", "Podcast Episode", 380, 100, {
            content:
              '🎙 Ep.42 — "Masa Depan AI Indonesia"\n42 menit  |  ▶ Putar  |  🔖 Simpan',
            fill: "#0f172a",
            stroke: "#06b6d4",
            borderRadius: 14,
            color: "#a5f3fc",
            fontSize: 14,
          }),
        ),
    },
    {
      id: "gallery-grid",
      cat: "media",
      name: "Grid Galeri 2×2",
      desc: "4 slot gambar grid",
      icon: ImageIcon,
      color: "text-indigo-400",
      action: () =>
        add(
          base("card", "Galeri 2×2", 400, 300, {
            content: "🖼  🖼\n\n🖼  🖼\n\n[ Lihat Semua Foto ]",
            fill: "#1e293b",
            stroke: "#334155",
            borderRadius: 16,
            color: "#475569",
            fontSize: 24,
            textAlign: "center",
          }),
        ),
    },
    {
      id: "camera-frame",
      cat: "media",
      name: "Frame Kamera",
      desc: "Viewfinder / kamera mockup",
      icon: Camera,
      color: "text-slate-300",
      action: () =>
        add(
          base("card", "Frame Kamera", 320, 240, {
            content: "📷\n\n[ ━━━━━━━━━ ]\n\n◉ Bidik   |   🔄 Putar",
            fill: "#000",
            stroke: "#334155",
            borderRadius: 20,
            color: "#94a3b8",
            fontSize: 14,
            textAlign: "center",
          }),
        ),
    },
    {
      id: "story-player",
      cat: "media",
      name: "Story Player",
      desc: "Progress story Instagram",
      icon: Film,
      color: "text-pink-400",
      action: () =>
        add(
          base("card", "Story Progress", 393, 8, {
            content: "■■■■■■■■■■□□□□□□□□□□",
            fill: "rgba(255,255,255,0.3)",
            stroke: "transparent",
            borderRadius: 9999,
            color: "transparent",
            fontSize: 10,
          }),
        ),
    },

    // ════════════════════ DEKORASI ════════════════════════════════════════
    {
      id: "gradient-orb",
      cat: "dekorasi",
      name: "Orb Gradasi",
      desc: "Lingkaran blur dekoratif",
      icon: Sparkles,
      color: "text-violet-400",
      action: () =>
        add(
          base("circle", "Orb Dekorasi", 300, 300, {
            fill: "radial-gradient(circle, #6366f1 0%, rgba(99,102,241,0) 70%)",
            opacity: 0.6,
          }),
        ),
    },
    {
      id: "gradient-rect",
      cat: "dekorasi",
      name: "Blok Gradasi",
      desc: "Rectangle gradien aksen",
      icon: Sparkles,
      color: "text-cyan-400",
      action: () =>
        add(
          base("rect", "Blok Gradasi", 400, 8, {
            fill: "linear-gradient(90deg,#6366f1,#06b6d4,transparent)",
            borderRadius: 9999,
          }),
        ),
    },
    {
      id: "decorative-line",
      cat: "dekorasi",
      name: "Garis Dekoratif",
      desc: "Garis pembatas stylish",
      icon: Minus,
      color: "text-slate-500",
      action: () =>
        add(
          base("line", "Garis Dekoratif", 600, 2, {
            fill: "#334155",
            stroke: "#6366f1",
            strokeDash: "dashed",
          }),
        ),
    },
    {
      id: "corner-accent",
      cat: "dekorasi",
      name: "Aksen Sudut",
      desc: "Dekorasi pojok slide",
      icon: PenTool,
      color: "text-indigo-400",
      action: () =>
        add(
          base("rect", "Aksen Sudut", 80, 80, {
            fill: "transparent",
            stroke: "#6366f1",
            strokeWidth: 3,
            borderRadius: 0,
            opacity: 0.6,
          }),
        ),
    },
    {
      id: "dot-grid-deco",
      cat: "dekorasi",
      name: "Grid Titik",
      desc: "Pola titik dekoratif",
      icon: Grid3X3,
      color: "text-slate-600",
      action: () =>
        add(
          base("rect", "Dot Grid Deco", 200, 200, {
            fill: "transparent",
            stroke: "#1e293b",
            strokeWidth: 1,
            borderRadius: 0,
          }),
        ),
    },
    {
      id: "glow-badge",
      cat: "dekorasi",
      name: "Badge Glow",
      desc: "Tag bercahaya animasi",
      icon: Zap,
      color: "text-indigo-400",
      action: () =>
        add(
          base("badge-shape", "Glow Badge", 180, 40, {
            content: "✦ PREMIUM FEATURE",
            fill: "rgba(99,102,241,0.15)",
            color: "#a5b4fc",
            stroke: "#6366f1",
            borderRadius: 9999,
            shadow: "glow-indigo",
          }),
        ),
    },
    {
      id: "watermark",
      cat: "dekorasi",
      name: "Watermark Teks",
      desc: "Tanda air semi-transparan",
      icon: Edit,
      color: "text-slate-700",
      action: () =>
        add(
          base("text", "Watermark", 600, 80, {
            content: "DRAFT — TIDAK UNTUK DISTRIBUSI",
            fontSize: 28,
            fontWeight: "bold",
            color: "#334155",
            opacity: 0.3,
            rotation: 345,
            textAlign: "center",
          }),
        ),
    },
    {
      id: "sparkle-deco",
      cat: "dekorasi",
      name: "Sparkle Ikon",
      desc: "Ikon bintang dekoratif",
      icon: Sparkles,
      color: "text-amber-400",
      action: () =>
        add(
          base("icon", "Sparkle Dekorasi", 48, 48, {
            iconName: "Sparkles",
            color: "#d97706",
            fill: "transparent",
          }),
        ),
    },
    {
      id: "number-circle",
      cat: "dekorasi",
      name: "Nomor Langkah",
      desc: "Lingkaran nomor urutan",
      icon: CircleIcon,
      color: "text-indigo-400",
      action: () =>
        add(base("circle", "Nomor Langkah", 56, 56, { fill: "#4f46e5" })),
    },

    // ══════════════════════════════════════════════════════════════════════════
    // FINTECH & PAYMENTS (8 Components)
    // ══════════════════════════════════════════════════════════════════════════
    {
      id: "crypto-wallet",
      cat: "fintech",
      name: "Dompet Kripto",
      desc: "Saldo aset Web3 & Ethereum",
      icon: CreditCard,
      color: "text-indigo-400",
      action: () =>
        add(
          base("card", "Dompet Kripto", 320, 180, {
            content: "ETHEREUM WALLET\n\n2.485 ETH\n≈ Rp 124.250.000\n\n0x71C...39aB  •  Mainnet Aktif",
            fill: "#0f172a",
            stroke: "#6366f1",
            strokeWidth: 2,
            borderRadius: 16,
            shadow: "xl",
          })
        ),
    },
    {
      id: "stock-ticker",
      cat: "fintech",
      name: "Ticker Saham",
      desc: "Pergerakan harga pasar modal",
      icon: TrendingUp,
      color: "text-emerald-400",
      action: () =>
        add(
          base("card", "Ticker Saham", 340, 70, {
            content: "NVDA  $138.25 (+4.82%) ▲  •  BBCA  Rp 10.150 (+1.25%) ▲",
            fontSize: 13,
            fontWeight: "bold",
            fill: "#064e3b",
            color: "#6ee7b7",
            borderRadius: 10,
          })
        ),
    },
    {
      id: "credit-card-glass",
      cat: "fintech",
      name: "Kartu Kredit Glass",
      desc: "Kartu VISA Platinum transparan",
      icon: CreditCard,
      color: "text-sky-400",
      action: () =>
        add(
          base("card", "Kartu Kredit Platinum", 340, 210, {
            content: "PLATINUM BUSINESS\n\n•••• •••• •••• 8842\n\nVAL: 09/29        CHIP NFC",
            fill: "rgba(15, 23, 42, 0.75)",
            stroke: "rgba(56, 189, 248, 0.4)",
            strokeWidth: 1.5,
            borderRadius: 20,
            shadow: "2xl",
          })
        ),
    },
    {
      id: "tx-history-row",
      cat: "fintech",
      name: "Riwayat Transaksi",
      desc: "Baris mutasi rekening bank",
      icon: ArrowUpDown,
      color: "text-emerald-400",
      action: () =>
        add(
          base("card", "Riwayat Mutasi", 360, 80, {
            content: "Transfer Masuk — PT Cloud Hosting\n+Rp 15.000.000  •  25 Nov 2026, 09:15 WIB (Berhasil)",
            fill: "#1e293b",
            borderRadius: 12,
            stroke: "#334155",
            strokeWidth: 1,
          })
        ),
    },
    {
      id: "balance-breakdown",
      cat: "fintech",
      name: "Alokasi Keuangan",
      desc: "Rincian pos budget & spending",
      icon: PieChart,
      color: "text-amber-400",
      action: () =>
        add(
          base("card", "Alokasi Budget", 340, 160, {
            content: "ALOKASI BELANJA BULANAN\n\n• Operasional & Server: 45%\n• Riset & AI Model: 35%\n• Pemasaran: 20%",
            fill: "#1e293b",
            borderRadius: 16,
            stroke: "#f59e0b",
            strokeWidth: 1.5,
          })
        ),
    },
    {
      id: "invoice-slip",
      cat: "fintech",
      name: "Slip Faktur Invoice",
      desc: "Kuitansi digital berstatus LUNAS",
      icon: Receipt,
      color: "text-emerald-400",
      action: () =>
        add(
          base("card", "Faktur Invoice", 320, 220, {
            content: "FAKTUR #INV-2026-089\nStatus: LUNAS [PAID]\n\nTotal: Rp 4.500.000\nMetode: QRIS Dinamis\nTanggal: 25 Nov 2026",
            fill: "#0f172a",
            stroke: "#10b981",
            strokeWidth: 2,
            borderRadius: 14,
          })
        ),
    },
    {
      id: "currency-exchange",
      cat: "fintech",
      name: "Kurs Valas Realtime",
      desc: "Konverter nilai tukar mata uang",
      icon: ArrowUpDown,
      color: "text-violet-400",
      action: () =>
        add(
          base("card", "Kurs Mata Uang", 300, 120, {
            content: "KURS VALAS BI\n1 USD = Rp 16.240 (+0.15%)\n1 EUR = Rp 17.650 (-0.08%)",
            fill: "#1e293b",
            borderRadius: 12,
          })
        ),
    },
    {
      id: "savings-goal-ring",
      cat: "fintech",
      name: "Target Tabungan",
      desc: "Pencapaian dana darurat / goal",
      icon: Target,
      color: "text-indigo-400",
      action: () =>
        add(
          base("card", "Target Dana", 300, 140, {
            content: "TARGET DANA RISET 2026\n\nRp 75.000.000 / Rp 100.000.000\n[████████████░░░░] 75% Tercapai",
            fill: "#1e293b",
            borderRadius: 16,
            stroke: "#6366f1",
            strokeWidth: 1.5,
          })
        ),
    },

    // ══════════════════════════════════════════════════════════════════════════
    // AI & MACHINE LEARNING (8 Components)
    // ══════════════════════════════════════════════════════════════════════════
    {
      id: "llm-chat-message",
      cat: "ai",
      name: "Obrolan Chat AI",
      desc: "Balasan AI dengan token & latensi",
      icon: MessageSquare,
      color: "text-purple-400",
      action: () =>
        add(
          base("card", "Pesan Balasan AI", 420, 160, {
            content: "🤖 DeepSeek-R1 Response:\n\n“Berdasarkan analisis arsitektur, integrasi WebRTC data-channel menghasilkan sinkronisasi sub-50ms tanpa beban polling server.”\n\n⚡ 248 tokens  •  142ms",
            fill: "#1e1b4b",
            stroke: "#818cf8",
            strokeWidth: 1.5,
            borderRadius: 16,
          })
        ),
    },
    {
      id: "prompt-playground",
      cat: "ai",
      name: "Editor Prompt AI",
      desc: "Pengaturan prompt & parameter",
      icon: Code2,
      color: "text-amber-400",
      action: () =>
        add(
          base("card", "Prompt Playground", 380, 170, {
            content: "PROMPT CONFIGURATION\nSystem: “Anda adalah Asisten Peneliti Ilmiah.”\n\nTemperature: 0.2  |  Top_P: 0.95\nMax Tokens: 4096  |  Model: Gemini 2.0 Flash",
            fill: "#0f172a",
            stroke: "#f59e0b",
            strokeWidth: 1.5,
            borderRadius: 14,
          })
        ),
    },
    {
      id: "inference-benchmark",
      cat: "ai",
      name: "Tolok Ukur Inferensi",
      desc: "Perbandingan kecepatan inferensi",
      icon: Gauge,
      color: "text-cyan-400",
      action: () =>
        add(
          base("card", "Benchmarking AI", 360, 140, {
            content: "BENCHMARK KECEPATAN INFERENSI\n\n• Gemini 2.0: 124 tokens/sec (Paling Cepat)\n• Llama-3.3-70B: 48 tokens/sec\n• DeepSeek-V3: 65 tokens/sec",
            fill: "#1e293b",
            borderRadius: 14,
            stroke: "#06b6d4",
            strokeWidth: 1.5,
          })
        ),
    },
    {
      id: "vector-similarity",
      cat: "ai",
      name: "Kemiripan Vektor",
      desc: "Cosine similarity pencarian RAG",
      icon: Search,
      color: "text-emerald-400",
      action: () =>
        add(
          base("card", "Vector RAG Similarity", 340, 130, {
            content: "VECTOR EMBEDDING MATCH\n\nQuery: “Metode pengujian White Box”\nSkor Kemiripan: 0.942 [Sangat Relevan]\nDatabase: ChromaDB Vector Index",
            fill: "#064e3b",
            color: "#6ee7b7",
            borderRadius: 14,
          })
        ),
    },
    {
      id: "neural-net-node",
      cat: "ai",
      name: "Lapisan Neural Net",
      desc: "Node layer jaringan syaraf tiruan",
      icon: Grid3X3,
      color: "text-indigo-400",
      action: () =>
        add(
          base("card", "Lapisan Jaringan", 320, 120, {
            content: "LAYER 03: DENSE CONVOLUTIONAL\nDimensi: [512 x 512]\nAktivasi: ReLU  •  Dropout: 0.2",
            fill: "#1e293b",
            borderRadius: 12,
            stroke: "#6366f1",
            strokeWidth: 1.5,
          })
        ),
    },
    {
      id: "voice-waveform",
      cat: "ai",
      name: "Spektrum Suara AI",
      desc: "Visualizer gelombang audio",
      icon: Volume2,
      color: "text-rose-400",
      action: () =>
        add(
          base("card", "Spektrum Audio", 340, 100, {
            content: "VOICE SYNTHESIS STREAM\n ▂▃▅▆▇██▇▆▅▃▂ ▂▃▅▆▇██▇▆▅▃ \nFrekuensi: 48kHz  •  Stereo HD",
            fontSize: 13,
            fill: "#1e293b",
            color: "#f43f5e",
            borderRadius: 12,
          })
        ),
    },
    {
      id: "image-gen-box",
      cat: "ai",
      name: "Generasi Gambar AI",
      desc: "Progres difusi generative image",
      icon: ImageIcon,
      color: "text-pink-400",
      action: () =>
        add(
          base("card", "Generasi Gambar", 320, 130, {
            content: "IMAGE DIFFUSION IN PROGRESS\n\nPrompt: “Diagram arsitektur cloud 3D”\nLangkah: 28 / 30 (93% Selesai)",
            fill: "#1e293b",
            borderRadius: 14,
            stroke: "#ec4899",
            strokeWidth: 1.5,
          })
        ),
    },
    {
      id: "hallucination-gauge",
      cat: "ai",
      name: "Risiko Halusinasi",
      desc: "Tingkat fakta dan grounding AI",
      icon: AlertCircle,
      color: "text-emerald-400",
      action: () =>
        add(
          base("card", "Fakta & Grounding", 340, 120, {
            content: "METRIK VALIDITAS FAKTAIL\n\nSkor Grounding: 98.5% (Tinggi)\nRisiko Halusinasi: 1.5% (Aman / Lolos Verifikasi)",
            fill: "#0f172a",
            color: "#34d399",
            borderRadius: 12,
            stroke: "#10b981",
            strokeWidth: 1.5,
          })
        ),
    },

    // ══════════════════════════════════════════════════════════════════════════
    // CLOUD & DEVOPS INFRASTRUCTURE (8 Components)
    // ══════════════════════════════════════════════════════════════════════════
    {
      id: "server-cluster-grid",
      cat: "cloud",
      name: "Klaster Server K8s",
      desc: "Node cluster kubernetes sehat",
      icon: Server,
      color: "text-blue-400",
      action: () =>
        add(
          base("card", "Klaster Server", 360, 160, {
            content: "KUBERNETES PRODUCTION CLUSTER\n\n• worker-node-01: Sehat (CPU 32%)\n• worker-node-02: Sehat (CPU 41%)\n• worker-node-03: Sehat (CPU 28%)\nStatus Pod: 18/18 Running",
            fill: "#0f172a",
            borderRadius: 14,
            stroke: "#3b82f6",
            strokeWidth: 1.5,
          })
        ),
    },
    {
      id: "api-endpoint-box",
      cat: "cloud",
      name: "Endpoint REST API",
      desc: "Spesifikasi rute & status respon",
      icon: Globe,
      color: "text-emerald-400",
      action: () =>
        add(
          base("card", "API Endpoint", 380, 100, {
            content: "GET /api/v1/sessions/1/milestones\nStatus: 200 OK  •  Durasi: 42ms  •  Ukuran: 12.4 KB",
            fill: "#064e3b",
            color: "#6ee7b7",
            borderRadius: 10,
          })
        ),
    },
    {
      id: "db-cluster-node",
      cat: "cloud",
      name: "Basis Data Replikasi",
      desc: "PostgreSQL Master & Read Replica",
      icon: Database,
      color: "text-cyan-400",
      action: () =>
        add(
          base("card", "Replikasi Database", 340, 140, {
            content: "POSTGRESQL REPLICATION CLUSTER\n\n[Primary RW] pg-master-01 (Active)\n ↳ [Replica RO] pg-slave-01 (Lag: 0ms)\nKoneksi: 24/100  •  Cache Hit: 99.4%",
            fill: "#1e293b",
            borderRadius: 12,
            stroke: "#06b6d4",
            strokeWidth: 1.5,
          })
        ),
    },
    {
      id: "cloud-cost-bar",
      cat: "cloud",
      name: "Estimasi Biaya Cloud",
      desc: "Pengeluaran komputasi & storage",
      icon: CreditCard,
      color: "text-amber-400",
      action: () =>
        add(
          base("card", "Estimasi Biaya Cloud", 320, 120, {
            content: "ESTIMASI BIAYA AWS / BULAN\nTotal: $128.50 / $200 Budget\nEC2: $64  •  RDS: $42  •  S3: $22.50",
            fill: "#1e293b",
            borderRadius: 12,
          })
        ),
    },
    {
      id: "docker-container",
      cat: "cloud",
      name: "Kontainer Docker",
      desc: "Status container microservice",
      icon: Package,
      color: "text-sky-400",
      action: () =>
        add(
          base("card", "Kontainer Docker", 300, 110, {
            content: "DOCKER CONTAINER: web-frontend\nImage: guidepath/web:v2.4\nStatus: Up 14 days (Port 80:80)",
            fill: "#0c4a6e",
            color: "#7dd3fc",
            borderRadius: 10,
          })
        ),
    },
    {
      id: "uptime-meter",
      cat: "cloud",
      name: "SLA Uptime 99.99%",
      desc: "Tingkat ketersediaan layanan",
      icon: ShieldCheck,
      color: "text-emerald-400",
      action: () =>
        add(
          base("card", "SLA Uptime", 300, 110, {
            content: "KETERSEDIAAN SISTEM (SLA)\n99.99% Uptime Berjalan\n0 Menit Downtime dalam 90 Hari",
            fill: "#052e16",
            color: "#4ade80",
            borderRadius: 12,
          })
        ),
    },
    {
      id: "microservice-pipe",
      cat: "cloud",
      name: "Pipa Layanan Mikro",
      desc: "Arsitektur gateway & bus event",
      icon: ArrowUpDown,
      color: "text-violet-400",
      action: () =>
        add(
          base("card", "Arsitektur Microservices", 380, 110, {
            content: "API Gateway ➜ Event Bus (Kafka) ➜ Worker Service\nProtokol: gRPC & JSON over HTTPS",
            fill: "#1e293b",
            borderRadius: 12,
            stroke: "#8b5cf6",
            strokeWidth: 1.5,
          })
        ),
    },
    {
      id: "cicd-pipeline-step",
      cat: "cloud",
      name: "Pipeline CI/CD",
      desc: "Tahap Build, Test & Deploy",
      icon: Play,
      color: "text-emerald-400",
      action: () =>
        add(
          base("card", "Pipeline CI/CD", 360, 120, {
            content: "GITHUB ACTIONS WORKFLOW #412\n✓ Lint & Format: Lolos (12s)\n✓ Unit & E2E Test: Lolos (45s)\n✓ Production Deploy: Berhasil (22s)",
            fill: "#0f172a",
            color: "#6ee7b7",
            borderRadius: 12,
            stroke: "#10b981",
            strokeWidth: 1.5,
          })
        ),
    },

    // ══════════════════════════════════════════════════════════════════════════
    // ANALYTICS & DATA VIZ (8 Components)
    // ══════════════════════════════════════════════════════════════════════════
    {
      id: "cohort-retention",
      cat: "analytics",
      name: "Heatmap Retensi",
      desc: "Tabel analisis retensi cohort",
      icon: Table,
      color: "text-indigo-400",
      action: () =>
        add(
          base("card", "Cohort Retention", 380, 150, {
            content: "COHORT RETENTION HEATMAP\n\nW1: 100%  •  W2: 84%  •  W3: 72%  •  W4: 68%\nPengguna aktif bulanan terus meningkat stabil.",
            fill: "#1e293b",
            borderRadius: 14,
            stroke: "#6366f1",
            strokeWidth: 1.5,
          })
        ),
    },
    {
      id: "sales-funnel-bar",
      cat: "analytics",
      name: "Corong Konversi",
      desc: "Funnel dari prospek hingga deal",
      icon: BarChart3,
      color: "text-amber-400",
      action: () =>
        add(
          base("card", "Corong Konversi", 360, 140, {
            content: "SALES CONVERSION FUNNEL\n\n1. Kunjungan Web: 24.500 (100%)\n2. Pendaftaran Uji Coba: 3.200 (13%)\n3. Berlangganan Berbayar: 820 (3.3%)",
            fill: "#1e293b",
            borderRadius: 12,
          })
        ),
    },
    {
      id: "kpi-delta-card",
      cat: "analytics",
      name: "Metrik Delta (+34%)",
      desc: "Pertumbuhan perbandingan waktu",
      icon: TrendingUp,
      color: "text-emerald-400",
      action: () =>
        add(
          base("card", "Metrik Delta KPI", 320, 130, {
            content: "+34.2% PERTUMBUHAN\n\nTotal Ekspor Slide: 18.420 Berkas\nBulan Ini vs Bulan Lalu (+4.200)",
            fill: "#064e3b",
            color: "#6ee7b7",
            borderRadius: 14,
          })
        ),
    },
    {
      id: "nps-gauge-card",
      cat: "analytics",
      name: "Skor NPS Pelanggan",
      desc: "Net Promoter Score kepuasan",
      icon: Gauge,
      color: "text-emerald-400",
      action: () =>
        add(
          base("card", "NPS Kepuasan", 300, 120, {
            content: "NET PROMOTER SCORE (NPS)\nSkor: +78 [Kategori Sangat Unggul]\n92% Promoters  •  8% Passives",
            fill: "#0f172a",
            color: "#34d399",
            borderRadius: 14,
            stroke: "#10b981",
            strokeWidth: 1.5,
          })
        ),
    },
    {
      id: "multi-bar-chart",
      cat: "analytics",
      name: "Grafik Batang Ganda",
      desc: "Komparasi target vs realisasi",
      icon: BarChart3,
      color: "text-cyan-400",
      action: () =>
        add(
          base("card", "Grafik Batang Komparatif", 360, 150, {
            content: "REALISASI VS TARGET (Q3)\n\nJuli:    [████████░] 85%\nAgustus: [██████████] 102%\nSept:    [███████████] 115%",
            fontSize: 13,
            fill: "#1e293b",
            color: "#38bdf8",
            borderRadius: 14,
          })
        ),
    },
    {
      id: "milestone-node",
      cat: "analytics",
      name: "Node Milestone",
      desc: "Titik pencapaian target proyek",
      icon: Target,
      color: "text-purple-400",
      action: () =>
        add(
          base("card", "Milestone Target", 320, 110, {
            content: "MILESTONE: TAHAP PENGUJIAN\nBatas Waktu: 15 Desember 2026\nStatus: Selesai Tepat Waktu ✓",
            fill: "#1e293b",
            borderRadius: 12,
            stroke: "#a855f7",
            strokeWidth: 1.5,
          })
        ),
    },
    {
      id: "latency-p99",
      cat: "analytics",
      name: "Latensi P99 Monitor",
      desc: "Kecepatan respon persentil 99",
      icon: Clock,
      color: "text-teal-400",
      action: () =>
        add(
          base("card", "Monitor Latensi", 280, 110, {
            content: "RESPONS SERVER (P99)\n42ms [Sangat Cepat]\nP50: 18ms  •  P95: 35ms",
            fill: "#0f172a",
            color: "#2dd4bf",
            borderRadius: 12,
          })
        ),
    },
    {
      id: "geo-visitor-card",
      cat: "analytics",
      name: "Demografi Pengunjung",
      desc: "Distribusi geografis audiens",
      icon: Globe,
      color: "text-sky-400",
      action: () =>
        add(
          base("card", "Demografi Audiens", 320, 130, {
            content: "DISTRIBUSI AUDIENS GLOBAL\n\n1. Indonesia (64%)\n2. Malaysia & Singapura (22%)\n3. Lainnya (14%)",
            fill: "#1e293b",
            borderRadius: 12,
          })
        ),
    },

    // ══════════════════════════════════════════════════════════════════════════
    // E-COMMERCE & MARKETING (8 Components)
    // ══════════════════════════════════════════════════════════════════════════
    {
      id: "product-showcase",
      cat: "ecommerce",
      name: "Kartu Produk Etalase",
      desc: "Tampilan produk dengan harga & CTA",
      icon: ShoppingCart,
      color: "text-indigo-400",
      action: () =>
        add(
          base("card", "Kartu Produk", 340, 240, {
            content: "PAKET PRO ENTERPRISE\n\nRp 1.499.000 / lisensi tahunan\n\n• Kanvas tanpa batas\n• Ekspor PPTX Asli & Video 4K\n• Kolaborasi Realtime Tim\n\n[ Tombol: Beli Sekarang ]",
            fill: "#0f172a",
            stroke: "#6366f1",
            strokeWidth: 2,
            borderRadius: 16,
          })
        ),
    },
    {
      id: "testimonial-carousel",
      cat: "ecommerce",
      name: "Ulasan Bintang 5",
      desc: "Testimoni pengguna puas",
      icon: Star,
      color: "text-amber-400",
      action: () =>
        add(
          base("card", "Ulasan Pelanggan", 360, 160, {
            content: "★★★★★ 5.0 RATING\n\n“Aplikasi ini menghemat waktu pembuatan slide sidang skripsi saya hingga 70%. Alurnya sangat intuitif!”\n\n— Rian Pratama, Mahasiswa Teknik",
            fill: "#1e293b",
            borderRadius: 16,
            stroke: "#f59e0b",
            strokeWidth: 1.5,
          })
        ),
    },
    {
      id: "flash-sale-timer",
      cat: "ecommerce",
      name: "Hitung Mundur Promo",
      desc: "Flash sale countdown timer box",
      icon: Clock,
      color: "text-rose-400",
      action: () =>
        add(
          base("card", "Hitung Mundur Promo", 320, 110, {
            content: "FLASH SALE BERAKHIR DALAM\n04 Jam : 25 Menit : 18 Detik\nGunakan kupon: DISKONKILAT",
            fill: "#881337",
            color: "#fecdd3",
            borderRadius: 12,
            stroke: "#f43f5e",
            strokeWidth: 2,
          })
        ),
    },
    {
      id: "mini-cart-drawer",
      cat: "ecommerce",
      name: "Keranjang Belanja",
      desc: "Cuplikan 2 item dalam keranjang",
      icon: ShoppingCart,
      color: "text-blue-400",
      action: () =>
        add(
          base("card", "Keranjang Mini", 320, 140, {
            content: "KERANJANG (2 ITEM)\n\n• 1x Lisensi Studio Pro: Rp 149.000\n• 1x Paket Template AI: Rp 49.000\nTotal: Rp 198.000",
            fill: "#1e293b",
            borderRadius: 12,
          })
        ),
    },
    {
      id: "pricing-matrix",
      cat: "ecommerce",
      name: "Matriks Perbandingan",
      desc: "Komparasi fitur antar-tier",
      icon: Table,
      color: "text-violet-400",
      action: () =>
        add(
          base("card", "Matriks Fitur", 380, 160, {
            content: "FITUR                 FREE    PRO\nEkspor PPTX Asli       ✓       ✓\nVideo WebM 4K          ✕       ✓\nKolaborasi Realtime    ✕       ✓\nAI Smart Blocks        2x      Unlimited",
            fontSize: 12,
            fontFamily: "mono",
            fill: "#1e293b",
            borderRadius: 14,
          })
        ),
    },
    {
      id: "trust-badges-grid",
      cat: "ecommerce",
      name: "Jaminan & Keamanan",
      desc: "Kisi trust badges SSL & Garansi",
      icon: ShieldCheck,
      color: "text-emerald-400",
      action: () =>
        add(
          base("card", "Trust Badges", 360, 90, {
            content: "🔒 SSL 256-Bit  •  🛡️ Garansi 30 Hari  •  💳 QRIS & Visa",
            fontSize: 14,
            fontWeight: "bold",
            fill: "#0f172a",
            color: "#6ee7b7",
            borderRadius: 12,
            stroke: "#10b981",
            strokeWidth: 1.5,
          })
        ),
    },
    {
      id: "feature-checklist-card",
      cat: "ecommerce",
      name: "Keunggulan Layanan",
      desc: "Daftar centang kelebihan produk",
      icon: CheckSquare,
      color: "text-cyan-400",
      action: () =>
        add(
          base("card", "Keunggulan Layanan", 340, 150, {
            content: "KENAPA MEMILIH KAMI:\n\n✓ Kecepatan rendering sub-milidetik\n✓ Ekspor multi-format tanpa watermark\n✓ Dukungan pelanggan prioritas 24/7",
            fill: "#1e293b",
            borderRadius: 14,
            stroke: "#06b6d4",
            strokeWidth: 1.5,
          })
        ),
    },
    {
      id: "newsletter-box",
      cat: "ecommerce",
      name: "Form Buletin Email",
      desc: "Kotak pendaftaran newsletter",
      icon: Mail,
      color: "text-indigo-400",
      action: () =>
        add(
          base("card", "Langganan Buletin", 340, 130, {
            content: "DAPATKAN TIPS DESAIN PRESENTASI\n\n[ Masukkan Email Anda... ]\n[ Tombol: Berlangganan Gratis ]",
            fill: "#1e1b4b",
            borderRadius: 14,
            stroke: "#6366f1",
            strokeWidth: 1.5,
          })
        ),
    },

    // ══════════════════════════════════════════════════════════════════════════
    // SOCIAL, COLLABORATION & TEAM (10 Components)
    // ══════════════════════════════════════════════════════════════════════════
    {
      id: "collab-thread",
      cat: "social",
      name: "Utas Komentar Tim",
      desc: "Diskusi revisi slide dengan avatar",
      icon: MessageCircle,
      color: "text-indigo-400",
      action: () =>
        add(
          base("card", "Utas Komentar", 360, 150, {
            content: "💬 DISKUSI TIM PENGEMBANG\n\nJosa: “Grafik perbandingan di slide 3 perlu diperjelas warnanya.”\nTiwi: “Sudah diperbarui dengan palet kontras tinggi! ✓”",
            fill: "#1e293b",
            borderRadius: 14,
            stroke: "#6366f1",
            strokeWidth: 1.5,
          })
        ),
    },
    {
      id: "social-proof-pill",
      cat: "social",
      name: "Bukti Sosial 50k+",
      desc: "Pill jumlah pengguna aktif",
      icon: Users,
      color: "text-emerald-400",
      action: () =>
        add(
          base("badge-shape", "Bukti Sosial", 280, 38, {
            content: "👥 Dipercaya 50.000+ Tim Riset",
            fill: "#064e3b",
            color: "#6ee7b7",
            borderRadius: 9999,
          })
        ),
    },
    {
      id: "audio-room-speaker",
      cat: "social",
      name: "Pembicara Live Stage",
      desc: "Kartu speaker audio stage",
      icon: Mic,
      color: "text-purple-400",
      action: () =>
        add(
          base("card", "Speaker Panggung", 300, 120, {
            content: "🎙️ PEMBICARA UTAMA\nDr. Hendra Wijaya, M.Kom.\nTopik: Kecerdasan Artifisial Modern",
            fill: "#1e293b",
            borderRadius: 14,
            stroke: "#a855f7",
            strokeWidth: 1.5,
          })
        ),
    },
    {
      id: "poll-vote-bar",
      cat: "social",
      name: "Hasil Polling / Vote",
      desc: "Persentase suara audiens",
      icon: BarChart3,
      color: "text-cyan-400",
      action: () =>
        add(
          base("card", "Hasil Polling", 340, 130, {
            content: "HASIL LIVE POLLING AUDIENS\n\nPilihan A (Setuju):   [████████░░] 74%\nPilihan B (Tidak):    [███░░░░░░░] 26%\nTotal 182 Suara Masuk",
            fill: "#0f172a",
            color: "#38bdf8",
            borderRadius: 12,
          })
        ),
    },
    {
      id: "profile-bio-card",
      cat: "social",
      name: "Kartu Bio Penulis",
      desc: "Profil penulis karya ilmiah",
      icon: UserCheck,
      color: "text-sky-400",
      action: () =>
        add(
          base("card", "Profil Penulis", 340, 160, {
            content: "BIODATA PENELITI\n\nNama: Tiwi Pratio\nInstitusi: Program Studi Teknik Informatika\nBidang Minat: Machine Learning & OCR",
            fill: "#1e293b",
            borderRadius: 16,
            stroke: "#38bdf8",
            strokeWidth: 1.5,
          })
        ),
    },
    {
      id: "notification-item",
      cat: "social",
      name: "Pop-up Notifikasi",
      desc: "Notifikasi sistem interaktif",
      icon: Bell,
      color: "text-amber-400",
      action: () =>
        add(
          base("card", "Notifikasi Sistem", 340, 80, {
            content: "🔔 Dokumen presentasi berhasil disinkronkan ke cloud!\n2 menit yang lalu",
            fill: "#1e293b",
            borderRadius: 12,
            stroke: "#f59e0b",
            strokeWidth: 1.5,
          })
        ),
    },
    {
      id: "kanban-task-card",
      cat: "social",
      name: "Kartu Tugas Kanban",
      desc: "Item tugas dengan status prioritas",
      icon: CheckSquare,
      color: "text-indigo-400",
      action: () =>
        add(
          base("card", "Tugas Kanban", 300, 130, {
            content: "TUGAS: Refactor Renderer Engine\nPrioritas: TINGGI [P1]\nDitugaskan ke: @josa\nStatus: Sedang Dikerjakan ⚡",
            fill: "#1e293b",
            borderRadius: 12,
            stroke: "#6366f1",
            strokeWidth: 1.5,
          })
        ),
    },
    {
      id: "video-player-card",
      cat: "social",
      name: "Pemutar Video Demo",
      desc: "Frame video dengan timeline & play",
      icon: Play,
      color: "text-rose-400",
      action: () =>
        add(
          base("card", "Pemutar Video", 360, 200, {
            content: "▶ VIDEO DEMO SISTEM\n\n[ Layar Video Demo Berbasis Web ]\n\n01:24 / 05:00  •  1080p 60fps HD",
            fill: "#0f172a",
            color: "#f43f5e",
            borderRadius: 16,
            stroke: "#e11d48",
            strokeWidth: 1.5,
          })
        ),
    },
    {
      id: "file-dropzone-card",
      cat: "social",
      name: "Area Unggah Berkas",
      desc: "Dropzone seret & lepas berkas",
      icon: Upload,
      color: "text-blue-400",
      action: () =>
        add(
          base("card", "Unggah Berkas", 340, 140, {
            content: "TARIK & LEPAS BERKAS DI SINI\nAtau klik untuk memilih berkas (.pdf, .pptx, .png)\nMaksimal ukuran berkas: 25 MB",
            fill: "rgba(30, 41, 59, 0.5)",
            stroke: "#3b82f6",
            strokeWidth: 2,
            borderRadius: 14,
          })
        ),
    },
    {
      id: "dark-theme-toggle",
      cat: "social",
      name: "Kartu Pengalih Tema",
      desc: "Pilihan mode tampilan gelap/terang",
      icon: Moon,
      color: "text-amber-400",
      action: () =>
        add(
          base("card", "Mode Tampilan", 280, 80, {
            content: "TEMA: [🌙 Mode Gelap Aktif] / [☀️ Terang]",
            fontSize: 13,
            fill: "#0f172a",
            color: "#fcd34d",
            borderRadius: 10,
          })
        ),
    },
  ];

  const filtered = useMemo(() => {
    return components.filter((c) => {
      if (cat !== "all" && c.cat !== cat) return false;
      if (!q.trim()) return true;
      const lq = q.toLowerCase();
      return (
        c.name.toLowerCase().includes(lq) ||
        c.desc.toLowerCase().includes(lq) ||
        c.cat.toLowerCase().includes(lq)
      );
    });
  }, [cat, q]);

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
          Komponen &amp; Blok
        </span>
        <span className="text-[9px] text-indigo-400 font-mono font-bold">
          {filtered.length} komponen
        </span>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
        <input
          type="text"
          placeholder="Cari komponen, kategori..."
          value={q}
          onChange={(e) => setQ(e.target.value)}
          className="w-full bg-slate-950 border border-slate-800 rounded-lg pl-8 pr-7 py-1.5 text-xs text-slate-200 outline-none focus:border-indigo-500"
        />
        {q && (
          <button
            onClick={() => setQ("")}
            className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white text-sm"
          >
            ×
          </button>
        )}
      </div>

      {/* Category scroll pills */}
      <div className="flex items-center gap-1 overflow-x-auto pb-1 no-scrollbar">
        {CATEGORIES.map((c) => (
          <button
            key={c.id}
            onClick={() => setCat(c.id)}
            className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-semibold transition-all shrink-0 ${
              cat === c.id
                ? "bg-indigo-600 text-white"
                : "bg-slate-800/80 text-slate-400 hover:text-white hover:bg-slate-700/80"
            }`}
          >
            <span className="text-[9px]">{c.emoji}</span>
            <span>{c.label}</span>
          </button>
        ))}
      </div>

      {/* Grid 3-column */}
      <div className="grid grid-cols-3 gap-1.5 pb-2">
        {filtered.map((comp) => (
          <button
            key={comp.id}
            onClick={comp.action}
            title={comp.desc}
            className="p-2 bg-slate-900/60 hover:bg-slate-800 border border-slate-800 hover:border-indigo-500/60 rounded-xl flex flex-col items-center gap-1.5 transition-all text-center group active:scale-95"
          >
            <div
              className={`p-1.5 rounded-lg bg-slate-800/80 border border-slate-700/60 group-hover:border-indigo-500/40 group-hover:bg-indigo-950/30 transition-colors ${comp.color}`}
            >
              <comp.icon className="w-3.5 h-3.5" />
            </div>
            <div className="font-semibold text-slate-200 text-[10px] leading-tight truncate w-full">
              {comp.name}
            </div>
          </button>
        ))}
        {filtered.length === 0 && (
          <div className="col-span-3 py-8 text-center text-slate-500 text-xs">
            Tidak ada hasil untuk "<span className="text-slate-300">{q}</span>"
          </div>
        )}
      </div>
    </div>
  );
};
