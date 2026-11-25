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

export function getTechComponents(add: AddElementFn, base: BaseElementFn): ComponentDef[] {
  return [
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
    {
      id: "code-tabs-snippet",
      cat: "cloud",
      name: "Snippet Kode Multi-Bahasa",
      desc: "Tab TypeScript, Python, cURL dengan tombol salin",
      icon: Code2,
      color: "text-emerald-400",
      isInteractive: true,
      action: () =>
        add(
          base("code-tabs", "Kode Multi-Bahasa", 420, 180, {
            subTitle: "TypeScript | Python | cURL",
            value: "TypeScript",
            content: "const client = new DesignFlowClient({\n  apiKey: process.env.API_KEY,\n  environment: 'production'\n});\nconst res = await client.slides.generate();",
            fill: "#0f172a",
            stroke: "#334155",
            borderRadius: 16,
          })
        ),
    },
  ];
}
