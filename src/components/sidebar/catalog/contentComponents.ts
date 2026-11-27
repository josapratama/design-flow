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

export function getContentComponents(add: AddElementFn, base: BaseElementFn): ComponentDef[] {
  return [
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
      desc: "Pertanyaan lipat interaktif",
      icon: ChevronRight,
      color: "text-indigo-400",
      isInteractive: true,
      action: () =>
        add(
          base("accordion-item", "FAQ Item", 460, 90, {
            subTitle: "Bagaimana cara integrasi API?",
            content:
              "Gunakan endpoint REST API kami dengan autentikasi Bearer Token.",
            value: "open",
            fill: "#1e293b",
            stroke: "#334155",
            borderRadius: 14,
          }),
        ),
    },
    {
      id: "rating-stars",
      cat: "data",
      name: "Bintang Rating Ulasan",
      desc: "5 bintang interaktif + skor & ulasan",
      icon: Star,
      color: "text-amber-400",
      isInteractive: true,
      action: () =>
        add(
          base("rating", "Rating Bintang", 260, 52, {
            content: "4.9",
            subTitle: "(2.5k ulasan)",
            fill: "#0f172a",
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
          base("card", "Todo List", 320, 240, {
            content:
              "📋 RENCANA KERJA STRATEGIS\n[Status: SEDANG BERJALAN]\n☑ Analisis kebutuhan sistem\n☑ Desain arsitektur & database\n☐ Implementasi backend & API\n☐ Pengujian integrasi & UAT\n☐ Deployment ke production",
            badgeText: "MILESTONES",
            fill: "linear-gradient(145deg, #0f172a 0%, #1e1b4b 60%, #1e293b 100%)",
            stroke: "#6366f1",
            borderRadius: 16,
            color: "#e2e8f0",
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
          base("card", "Info Box", 480, 110, {
            content:
              "CATATAN METODOLOGI PENELITIAN\n[Status: INFO PENTING • MIXED-METHOD]\n• Pendekatan kombinasi kualitatif dan kuantitatif secara terukur\n• Pengambilan sampel data dilakukan pada 3 lingkungan independen",
            badgeText: "KETERANGAN",
            fill: "linear-gradient(145deg, #091a33 0%, #0c3359 60%, #0f172a 100%)",
            stroke: "#38bdf8",
            strokeWidth: 1.5,
            borderRadius: 16,
            color: "#93c5fd",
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
          base("card", "A vs B", 480, 200, {
            content:
              "BENCHMARK KOMPARATIF METODE A VS B\n[Status: METODE B LEBIH UNGGUL ✅]\n[Progres: 92.3% • Akurasi Metode A (24ms)]\n[Progres: 99.4% • Akurasi Metode B (11ms)]\n[Metrik: Efisiensi Latensi: +54% | Pemakaian RAM: -38%]\n[ Tombol: Lihat Tabel Benchmark Lengkap ]",
            badgeText: "HASIL PERBANDINGAN",
            fill: "linear-gradient(145deg, #0d122b 0%, #1e1b4b 60%, #172554 100%)",
            stroke: "#6366f1",
            borderRadius: 16,
            color: "#e2e8f0",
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
          base("card", "Alur Metodologi", 850, 140, {
            content:
              "TAHAPAN METODOLOGI PENELITIAN\n[Flow: Pengumpulan Data ➜ Pra-Pemrosesan ➜ Pelatihan Model ➜ Pengujian Validasi ➜ Deployment]\n[Status: TAHAP 4 (EVALUASI) SEDANG AKTIF]",
            badgeText: "METODOLOGI",
            fill: "linear-gradient(145deg, #022013 0%, #064e3b 60%, #0f172a 100%)",
            stroke: "#10b981",
            strokeWidth: 1.5,
            borderRadius: 16,
            color: "#6ee7b7",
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
          base("card", "Temuan Riset", 500, 210, {
            content:
              "💡 TEMUAN PENELITIAN UTAMA\n[Status: HASIL OPTIMAL • F1-SCORE 0.994]\n[Progres: 99.4% • F1-Score Model Random Forest]\n• Estimasi 500 decision tree menghasilkan akurasi stabil tanpa overfitting\n[Metrik: Akurasi: 99.4% | Precision: 0.992 | Recall: 0.996]\n[ Tombol: Unduh Laporan Pengujian ]",
            badgeText: "HASIL RISET",
            fill: "linear-gradient(145deg, #1c1505 0%, #2e220a 60%, #1e1b4b 100%)",
            stroke: "#f59e0b",
            strokeWidth: 1.5,
            borderRadius: 16,
            color: "#fef3c7",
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
          base("card", "Agenda", 440, 230, {
            content:
              "📋 AGENDA PRESENTASI\n1. Latar Belakang & Rumusan Masalah\n2. Tinjauan Pustaka & Landasan Teori\n3. Metodologi & Desain Eksperimen\n4. Analisis Hasil & Pembahasan\n5. Kesimpulan & Rekomendasi Masa Depan",
            badgeText: "STRUKTUR SLIDE",
            fill: "linear-gradient(145deg, #0a172e 0%, #0f2c4f 60%, #1e1b4b 100%)",
            stroke: "#38bdf8",
            strokeWidth: 1.5,
            borderRadius: 16,
            color: "#93c5fd",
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
          base("card", "Kesimpulan", 500, 210, {
            content:
              "✅ KESIMPULAN PENELITIAN\n[Status: SIAP DEPLOYMENT KE PRODUKSI]\n1. Model berhasil mencapai akurasi 99.4% (melampaui target SLA)\n2. Latensi inferensi rata-rata 11.8ms memenuhi syarat respon cepat\n3. Arsitektur modular siap diskalakan ke klaster cloud",
            badgeText: "RINGKASAN AKHIR",
            fill: "linear-gradient(145deg, #022013 0%, #064e3b 60%, #022c22 100%)",
            stroke: "#10b981",
            strokeWidth: 1.5,
            borderRadius: 16,
            color: "#6ee7b7",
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
    {
      id: "avatar-stack-team",
      cat: "social",
      name: "Tumpukan Avatar Tim",
      desc: "Overlapping user avatars & counter badge",
      icon: Users,
      color: "text-indigo-400",
      isInteractive: true,
      action: () =>
        add(
          base("avatar-stack", "Tumpukan Avatar", 280, 56, {
            content: "Alex | Maya | Budi | Sarah",
            subTitle: "Tim Desain Produk",
            value: "+5",
            fill: "#0f172a",
            stroke: "#334155",
            borderRadius: 14,
          }),
        ),
    },

  ];
}
