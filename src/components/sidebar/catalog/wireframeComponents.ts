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
import { AddElementFn, BaseElementFn, ComponentDef } from './types';

export function getWireframeComponents(add: AddElementFn, base: BaseElementFn): ComponentDef[] {
  return [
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
    {
      id: "browser-mockup-frame",
      cat: "wireframe",
      name: "Mockup Jendela Browser",
      desc: "Header chrome + URL + traffic lights",
      icon: Globe,
      color: "text-blue-400",
      isInteractive: true,
      action: () =>
        add(
          base("browser-mockup", "Jendela Browser", 520, 320, {
            content: "https://designflow.app/dashboard",
            subTitle: "Pratinjau Dashboard SaaS",
            fill: "#0f172a",
            stroke: "#334155",
            borderRadius: 14,
          }),
        ),
    },

  ];
}
