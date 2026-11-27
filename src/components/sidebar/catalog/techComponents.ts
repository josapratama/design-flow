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
          base("crypto-card", "Dompet Kripto", 340, 180, {
            subTitle: "Ethereum (ETH / IDR)",
            content: "Rp 124.250.000",
            value: "+12.4% (24j)",
            borderRadius: 16,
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
          base("metric-card", "Ticker Saham", 300, 140, {
            subTitle: "BBCA • Bank Central Asia",
            content: "Rp 10.150",
            value: "up",
            badgeText: "+1.25% hari ini",
            fill: "#064e3b",
            color: "#6ee7b7",
            borderRadius: 14,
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
          base("credit-card", "Kartu Kredit Platinum", 340, 210, {
            content: "•••• •••• •••• 8842",
            subTitle: "ALEXANDER PRATAMA",
            value: "09/29",
            fill: "linear-gradient(135deg, #1e1b4b 0%, #312e81 50%, #4338ca 100%)",
            borderRadius: 18,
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
          base("toast-notification", "Mutasi Rekening", 360, 76, {
            subTitle: "Transfer Masuk • PT Cloud",
            content: "+Rp 15.000.000 • Berhasil Diverifikasi",
            value: "09:15 WIB",
            fill: "#064e3b",
            stroke: "#10b981",
            strokeWidth: 1.5,
            borderRadius: 14,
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
          base("feature-checklist", "Alokasi Budget", 340, 160, {
            subTitle: "ALOKASI BELANJA BULANAN",
            content: "Operasional & Server: 45% | Riset & AI Model: 35% | Pemasaran & Outreach: 20%",
            fill: "#1e293b",
            stroke: "#f59e0b",
            strokeWidth: 1.5,
            borderRadius: 16,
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
          base("card", "Faktur Invoice", 320, 200, {
            content: "FAKTUR PEMBAYARAN #INV-2026-089\nStatus: LUNAS [TERVERIFIKASI]\nRp 4.500.000\nMetode: QRIS Dinamis Instan\nTanggal: 25 Nov 2026\n[ Tombol: Unduh Kuitansi PDF ]",
            fill: "#0f172a",
            stroke: "#10b981",
            strokeWidth: 2,
            borderRadius: 16,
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
          base("metric-card", "Kurs Valas BI", 300, 130, {
            subTitle: "1 USD ke IDR",
            content: "Rp 16.240",
            value: "+0.15%",
            badgeText: "1 EUR = Rp 17.650",
            fill: "#0f172a",
            stroke: "#8b5cf6",
            strokeWidth: 1.5,
            borderRadius: 14,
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
          base("radial-progress", "Target Dana", 260, 220, {
            subTitle: "Dana Riset: Rp 75jt / Rp 100jt",
            content: "75",
            color: "#6366f1",
            borderRadius: 16,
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
          base("chat-bubble", "Pesan Balasan AI", 420, 150, {
            subTitle: "10:42 • DeepSeek-R1",
            content: "Berdasarkan analisis arsitektur, integrasi WebRTC data-channel menghasilkan sinkronisasi sub-50ms tanpa beban polling server.",
            fill: "linear-gradient(135deg, #1e1b4b 0%, #312e81 100%)",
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
          base("code-snippet", "Prompt Playground", 380, 180, {
            subTitle: "system_prompt_v2.py",
            content: "# Konfigurasi Model AI\nmodel = gemini.GenerativeModel('gemini-2.0-flash')\nresponse = model.generate_content(\n    'Analisis arsitektur sistem.',\n    generation_config={'temperature': 0.2}\n)",
            fill: "#0f172a",
            stroke: "#f59e0b",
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
          base("kpi-gauge", "Benchmarking AI", 300, 190, {
            subTitle: "Kecepatan Inferensi Gemini",
            content: "94",
            value: "124 tokens/s (Optimal)",
            fill: "#0f172a",
            stroke: "#06b6d4",
            borderRadius: 16,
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
          base("metric-card", "Kemiripan Vektor", 320, 130, {
            subTitle: "Cosine Similarity (RAG)",
            content: "0.942",
            value: "Sangat Relevan",
            badgeText: "ChromaDB Index",
            fill: "#064e3b",
            stroke: "#10b981",
            strokeWidth: 1.5,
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
          base("card", "Lapisan Jaringan", 350, 220, {
            content: "LAYER 03: DENSE CONVOLUTIONAL\n[Status: ACTIVE FORWARD PASS]\n[KeyVal: Dimensi Tensor | [512 x 512 x 64]]\n[KeyVal: Fungsi Aktivasi | LeakyReLU (α=0.01)]\n[Progres: 20% • Dropout Rate (0.20)]\n[Metrik: Bobot: 2.4M | FLOPs: 48M | Latensi: 1.8ms]\n[ Tombol: Inspeksi Struktur Layer ]",
            badgeText: "DEEP LEARNING",
            fill: "linear-gradient(145deg, #0e1329 0%, #1e1b4b 60%, #312e81 100%)",
            borderRadius: 16,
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
          base("audio-player", "Spektrum Audio", 340, 85, {
            subTitle: "Voice Synthesis Stream (48kHz)",
            value: "01:24 / 03:00",
            fill: "#0f172a",
            stroke: "#f43f5e",
            strokeWidth: 1.5,
            borderRadius: 16,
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
          base("progress-bar", "Generasi Gambar", 340, 100, {
            subTitle: "Image Diffusion (Langkah 28/30)",
            content: "93",
            fill: "linear-gradient(90deg, #ec4899 0%, #8b5cf6 100%)",
            borderRadius: 14,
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
          base("kpi-gauge", "Fakta & Grounding", 300, 190, {
            subTitle: "Validitas Faktail & Grounding",
            content: "98",
            value: "1.5% Halusinasi (Aman)",
            fill: "#0f172a",
            stroke: "#10b981",
            borderRadius: 16,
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
          base("card", "Klaster Server", 380, 240, {
            content: "KUBERNETES PRODUCTION CLUSTER\n[Status: CLUSTER ONLINE • 18/18 PODS]\n[Progres: 32% • worker-node-01 CPU]\n[Progres: 41% • worker-node-02 CPU]\n[Metrik: Nodes: 3 Active | Pods: 18/18 | Latensi: 1.2ms]\n[ Tombol: Skalakan Klaster (Auto-Scale) ]",
            badgeText: "K8S PROD v1.30",
            fill: "linear-gradient(145deg, #090d16 0%, #0f172a 60%, #1e1b4b 100%)",
            borderRadius: 16,
            stroke: "#6366f1",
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
          base("code-snippet", "Endpoint REST API", 380, 110, {
            subTitle: "GET /api/v1/sessions/1/milestones",
            content: "{\n  \"status\": 200,\n  \"duration\": \"42ms\",\n  \"size\": \"12.4 KB\",\n  \"cached\": true\n}",
            fill: "#064e3b",
            stroke: "#10b981",
            strokeWidth: 1.5,
            borderRadius: 12,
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
          base("card", "Replikasi Database", 360, 230, {
            content: "POSTGRESQL REPLICATION CLUSTER\n[Status: MASTER-REPLICA SYNC (0ms Lag)]\n[KeyVal: Master Primary (RW) | pg-node-01 (Active)]\n[KeyVal: Replica Read-Only (RO) | pg-node-02 (Standby)]\n[Progres: 99.4% • Cache Hit Ratio]\n[Metrik: Active Conn: 24/100 | QPS: 1,420 | Disk: 142 GB]\n[ Tombol: Buka Konsol SQL Query ]",
            badgeText: "POSTGRES 16.2",
            fill: "linear-gradient(145deg, #08202e 0%, #0f2d3e 60%, #083344 100%)",
            borderRadius: 16,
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
          base("card", "Estimasi Biaya Cloud", 340, 220, {
            content: "ESTIMASI BIAYA AWS / BULAN\nRp $128.50 / bln\n[Status: SESUAI BUDGET • HEMAT 36%]\n[Progres: 64% • $128.50 dari $200.00 Budget]\n[Metrik: EC2: $64.00 | RDS: $42.00 | S3: $22.50]\n[ Tombol: Unduh Ringkasan Billing PDF ]",
            badgeText: "BUDGET $200",
            fill: "linear-gradient(145deg, #1c1505 0%, #2e220a 60%, #1e1b4b 100%)",
            borderRadius: 16,
            stroke: "#f59e0b",
            strokeWidth: 1.5,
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
          base("card", "Kontainer Docker", 340, 220, {
            content: "DOCKER CONTAINER: web-frontend\n[Status: RUNNING • PORT 80:80]\n[KeyVal: Image | guidepath/web:v2.4]\n[Progres: 42% • RAM 430MB / 1024MB]\n[Metrik: Uptime: 14h 20m | Net I/O: 12.4 MB | Restarts: 0]\n[ Tombol: Lihat Log & Restart Kontainer ]",
            badgeText: "CONTAINER ID #9f2a7b",
            fill: "linear-gradient(145deg, #021f36 0%, #0c4a6e 60%, #0369a1 100%)",
            color: "#e0f2fe",
            borderRadius: 16,
            stroke: "#38bdf8",
            strokeWidth: 1.5,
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
          base("card", "SLA Uptime", 340, 220, {
            content: "KETERSEDIAAN SISTEM (SLA)\nRp 99.99% / Uptime\n[Status: HIGH AVAILABILITY • 0 DOWNTIME]\n[Progres: 99.99% • SLA Guarantee 90 Hari]\n[Metrik: MTTR: 2.1m | MTBF: 840h | P99: 38ms]\n[ Tombol: Lihat Status Page Publik ]",
            badgeText: "STABIL TINGGI",
            fill: "linear-gradient(145deg, #022013 0%, #064e3b 60%, #065f46 100%)",
            color: "#6ee7b7",
            borderRadius: 16,
            stroke: "#10b981",
            strokeWidth: 1.5,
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
          base("card", "Arsitektur Microservices", 380, 210, {
            content: "ARSITEKTUR MICROSERVICES\n[Flow: API Gateway ➜ Kafka Event Bus ➜ Worker Service ➜ DB]\n[Status: 4/4 LAYANAN TERHUBUNG]\n[Metrik: Throughput: 4.8k/s | Consumers: 12 | Retries: 0]\n[KeyVal: Protokol | gRPC & JSON over HTTPS]\n[ Tombol: Inspect Traces & Telemetry ]",
            badgeText: "EVENT-DRIVEN",
            fill: "linear-gradient(145deg, #180d2e 0%, #2e1065 60%, #1e1b4b 100%)",
            borderRadius: 16,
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
          base("stepper", "Pipeline CI/CD", 380, 90, {
            content: "1. Lint & Format | 2. Unit & E2E | 3. Deploy Prod",
            value: "2",
            subTitle: "Workflow #412: Berjalan Lancar",
            fill: "#0f172a",
            stroke: "#10b981",
            strokeWidth: 1.5,
            borderRadius: 14,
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
          base("table", "Cohort Retention", 380, 160, {
            content: "Cohort | M1 | M2 | M3\nAgustus | 100% | 84% | 72%\nSeptember | 100% | 88% | -\nOktober | 100% | - | -",
            fill: "#0f172a",
            stroke: "#6366f1",
            strokeWidth: 1.5,
            borderRadius: 14,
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
          base("feature-checklist", "Corong Konversi", 360, 160, {
            subTitle: "SALES CONVERSION FUNNEL",
            content: "1. Kunjungan Web: 24.500 (100%) | 2. Pendaftaran Demo: 3.200 (13%) | 3. Berlangganan: 820 (3.3%)",
            fill: "#1e293b",
            stroke: "#f59e0b",
            strokeWidth: 1.5,
            borderRadius: 14,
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
          base("metric-card", "Metrik Delta KPI", 320, 140, {
            subTitle: "Total Ekspor Slide",
            content: "18.420 Berkas",
            value: "+34.2%",
            badgeText: "+4.200 bln ini",
            fill: "linear-gradient(135deg, #064e3b 0%, #022c22 100%)",
            stroke: "#10b981",
            strokeWidth: 1.5,
            borderRadius: 16,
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
          base("kpi-gauge", "NPS Kepuasan", 300, 180, {
            subTitle: "Net Promoter Score (NPS)",
            content: "78",
            value: "+78 (Sangat Unggul)",
            badgeText: "92% Promoters",
            fill: "#0f172a",
            stroke: "#10b981",
            strokeWidth: 1.5,
            borderRadius: 16,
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
          base("poll-card", "Target vs Realisasi", 360, 160, {
            subTitle: "Realisasi Target Q3 2026",
            content: "Juli (85%) | Agustus (102%) | September (115%)",
            value: "Target Terlampaui 107%",
            fill: "#0f172a",
            stroke: "#06b6d4",
            strokeWidth: 1.5,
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
          base("timeline-item", "Milestone Target", 320, 120, {
            subTitle: "15 Des 2026 • Selesai Tepat Waktu",
            name: "Tahap Pengujian & Audit",
            content: "Audit keamanan sistem dan pengujian stres beban tinggi.",
            fill: "#1e293b",
            stroke: "#a855f7",
            strokeWidth: 1.5,
            borderRadius: 14,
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
          base("metric-card", "Monitor Latensi", 280, 130, {
            subTitle: "Respons Server (P99)",
            content: "42ms",
            value: "Sangat Cepat",
            badgeText: "P50: 18ms",
            fill: "#0f172a",
            stroke: "#2dd4bf",
            strokeWidth: 1.5,
            borderRadius: 14,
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
          base("card", "Demografi Audiens", 340, 210, {
            content: "DISTRIBUSI AUDIENS GLOBAL\n[Progres: 64% • Pengguna Indonesia]\n[Progres: 22% • Malaysia & Singapura]\n[Progres: 14% • Wilayah Internasional]\n[Metrik: Total User: 1.2M | Pertumbuhan: +18.4%]\n[ Tombol: Buka Analitik Geografis ]",
            badgeText: "AUDIENS METRICS",
            fill: "linear-gradient(145deg, #081a2e 0%, #0c3559 60%, #1e1b4b 100%)",
            borderRadius: 16,
            stroke: "#38bdf8",
            strokeWidth: 1.5,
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
          base("pricing-card", "Kartu Produk", 320, 360, {
            subTitle: "Paket Pro Enterprise",
            content: "Rp 1.499.000",
            value: "/ tahun",
            badgeText: "POPULER",
            fill: "linear-gradient(135deg, #0f172a 0%, #1e1b4b 100%)",
            stroke: "#6366f1",
            strokeWidth: 2,
            borderRadius: 18,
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
          base("testimonial-card", "Ulasan Pelanggan", 360, 180, {
            content: "Aplikasi ini menghemat waktu pembuatan slide sidang skripsi saya hingga 70%. Alurnya sangat intuitif!",
            name: "Rian Pratama",
            subTitle: "Mahasiswa Teknik Komputer",
            fill: "#1e293b",
            stroke: "#f59e0b",
            strokeWidth: 1.5,
            borderRadius: 16,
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
          base("countdown-timer", "Hitung Mundur Promo", 340, 140, {
            subTitle: "FLASH SALE BERAKHIR DALAM",
            content: "04:25:18",
            value: "DISKONKILAT",
            fill: "linear-gradient(135deg, #1f1224 0%, #3f1025 100%)",
            stroke: "#f43f5e",
            strokeWidth: 2,
            borderRadius: 16,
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
          base("cart-preview", "Keranjang Mini", 340, 160, {
            subTitle: "Keranjang Belanja (2 Item)",
            content: "1x Lisensi Studio Pro: Rp 149.000 | 1x Paket Template AI: Rp 49.000",
            value: "Rp 198.000",
            fill: "#0f172a",
            stroke: "#3b82f6",
            strokeWidth: 1.5,
            borderRadius: 16,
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
          base("table", "Matriks Fitur", 380, 190, {
            content: "Fitur | Free | Pro\nEkspor PPTX Asli | ✓ | ✓\nVideo WebM 4K | ✕ | ✓\nKolaborasi Realtime | ✕ | ✓\nAI Smart Blocks | 2x | Unlimited",
            fill: "#0f172a",
            stroke: "#8b5cf6",
            strokeWidth: 1.5,
            borderRadius: 16,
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
          base("trust-badges", "Trust Badges", 380, 76, {
            fill: "#0f172a",
            stroke: "#10b981",
            strokeWidth: 1.5,
            borderRadius: 16,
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
          base("feature-checklist", "Keunggulan Layanan", 340, 170, {
            subTitle: "KENAPA MEMILIH KAMI",
            content: "Kecepatan rendering sub-milidetik | Ekspor multi-format tanpa watermark | Dukungan pelanggan prioritas 24/7",
            fill: "#0f172a",
            stroke: "#06b6d4",
            strokeWidth: 1.5,
            borderRadius: 16,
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
          base("newsletter-box", "Langganan Buletin", 360, 140, {
            subTitle: "Dapatkan Tips Desain Presentasi",
            content: "Update mingguan teknik visual slide & template gratis.",
            value: "Masukkan email bisnis Anda...",
            fill: "linear-gradient(135deg, #1e1b4b 0%, #0f172a 100%)",
            stroke: "#6366f1",
            strokeWidth: 1.5,
            borderRadius: 16,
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
          base("chat-bubble", "Utas Diskusi", 340, 130, {
            subTitle: "Tiwi Pratio • Lead Designer",
            content: "Grafik di slide 3 sudah diperbarui dengan palet kontras tinggi!",
            value: "14:20",
            fill: "#1e1b4b",
            stroke: "#6366f1",
            strokeWidth: 1.5,
            borderRadius: 16,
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
          base("avatar-stack", "Bukti Sosial", 280, 56, {
            subTitle: "Dipercaya 50.000+ Tim Riset",
            content: "Rian, Tiwi, Josa, Sarah, Budi",
            fill: "#064e3b",
            stroke: "#10b981",
            strokeWidth: 1.5,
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
          base("testimonial-card", "Speaker Panggung", 340, 150, {
            name: "Dr. Hendra Wijaya, M.Kom.",
            subTitle: "Keynote Speaker • AI Research",
            content: "Topik Pembahasan: Kecerdasan Artifisial Generatif dalam Edukasi Modern.",
            fill: "#1e1b4b",
            stroke: "#a855f7",
            strokeWidth: 1.5,
            borderRadius: 16,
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
          base("poll-card", "Hasil Polling", 340, 160, {
            subTitle: "Apakah alur slide sudah jelas?",
            content: "Sangat Jelas (74%) | Perlu Ringkasan (26%)",
            value: "182 suara audiens",
            fill: "#0f172a",
            stroke: "#38bdf8",
            strokeWidth: 1.5,
            borderRadius: 16,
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
          base("testimonial-card", "Profil Penulis", 340, 160, {
            name: "Tiwi Pratio",
            subTitle: "Teknik Informatika • Peneliti Utama",
            content: "Fokus penelitian: Deep Learning, Computer Vision, dan Visual Computing.",
            fill: "#0c4a6e",
            stroke: "#38bdf8",
            strokeWidth: 1.5,
            borderRadius: 16,
          })
        ),
    },
    {
      id: "tech-toast-notification",
      cat: "social",
      name: "Pop-up Notifikasi",
      desc: "Notifikasi sistem interaktif",
      icon: Bell,
      color: "text-amber-400",
      action: () =>
        add(
          base("toast-notification", "Notifikasi Sistem", 340, 76, {
            subTitle: "Sinkronisasi Berhasil",
            content: "Dokumen presentasi telah dicadangkan ke cloud.",
            value: "2 mnt lalu",
            fill: "#1e293b",
            stroke: "#f59e0b",
            strokeWidth: 1.5,
            borderRadius: 14,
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
          base("kanban-card", "Tugas Kanban", 320, 140, {
            subTitle: "FRONTEND CORE",
            content: "Refactor Renderer Engine & Smooth Zoom",
            value: "3 / 4 Subtask",
            badgeText: "HIGH P1",
            fill: "#1e293b",
            stroke: "#6366f1",
            strokeWidth: 1.5,
            borderRadius: 14,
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
          base("card", "Pemutar Video", 360, 220, {
            content: "▶ VIDEO DEMO SISTEM\n[Status: SIAP DIPUTAR • 1080P 60FPS]\n[Progres: 28% • Durasi: 01:24 / 05:00]\n[Metrik: Bitrate: 8.5 Mbps | Codec: H.265 | Audio: Stereo]\n[KeyVal: Sumber | https://cdn.designflow.id/demo.mp4]\n[ Tombol: Putar Video Presentasi ]",
            badgeText: "PREVIEW VIDEO",
            fill: "linear-gradient(145deg, #1f0814 0%, #3b071e 60%, #0f172a 100%)",
            color: "#fecdd3",
            borderRadius: 16,
            stroke: "#f43f5e",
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
          base("card", "Unggah Berkas", 350, 180, {
            content: "TARIK & LEPAS BERKAS DI SINI\n[Status: AREA UPLOAD SIAP]\n• Format didukung: PDF, PPTX, PNG, MP4\n• Maksimal ukuran berkas per sesi: 25 MB\n[ Tombol: Pilih Berkas dari Komputer ]",
            badgeText: "CLOUD UPLOAD",
            fill: "linear-gradient(145deg, #091a30 0%, #0c3359 60%, #1e1b4b 100%)",
            stroke: "#38bdf8",
            strokeWidth: 1.5,
            borderRadius: 16,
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
          base("segmented-control", "Mode Tampilan", 280, 52, {
            content: "🌙 Gelap | ☀️ Terang",
            value: "🌙 Gelap",
            fill: "#0f172a",
            stroke: "#f59e0b",
            strokeWidth: 1.5,
            borderRadius: 12,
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
    {
      id: "bento-feature-showcase",
      cat: "ecommerce",
      name: "Bento Fitur Unggulan (Glow)",
      desc: "Kartu bento grid modern bergradasi dengan icon & tag",
      icon: Sparkles,
      color: "text-indigo-400",
      action: () =>
        add(
          base("pricing-card", "Bento Fitur AI", 360, 240, {
            subTitle: "GENERATIF & REALTIME",
            content: "Model AI Multimodal",
            value: "v2.4",
            badgeText: "BARU",
            fill: "linear-gradient(135deg, #0f172a 0%, #1e1b4b 60%, #311042 100%)",
            stroke: "#a855f7",
            strokeWidth: 2,
            borderRadius: 20,
          })
        ),
    },
    {
      id: "speaker-keynote-badge",
      cat: "social",
      name: "Profil Pembicara Utama",
      desc: "Bio speaker dengan avatar, gelar & kontak",
      icon: Users,
      color: "text-cyan-400",
      action: () =>
        add(
          base("testimonial-card", "Profil Pembicara", 360, 190, {
            name: "Dr. Tiwi Pratama, M.Cs.",
            subTitle: "Dosen Pembimbing & Peneliti AI",
            content: "Fokus riset: Optimasi model pembelajaran mesin terdistribusi untuk pengolahan citra medis dan multimodal.",
            fill: "linear-gradient(145deg, #090d16 0%, #1e293b 100%)",
            stroke: "#06b6d4",
            strokeWidth: 2,
            borderRadius: 18,
          })
        ),
    },
    {
      id: "stat-metric-ring",
      cat: "analytics",
      name: "Capaian KPI & Skor Akurasi",
      desc: "Kartu metrik performa tinggi dengan tren positif",
      icon: TrendingUp,
      color: "text-emerald-400",
      action: () =>
        add(
          base("metric-card", "Capaian KPI", 320, 180, {
            name: "Akurasi Model Final",
            content: "98.8%",
            subTitle: "Evaluasi pada 120.000 sampel data uji",
            badgeText: "+14.2% YoY",
            fill: "linear-gradient(135deg, #064e3b 0%, #022c22 100%)",
            stroke: "#10b981",
            strokeWidth: 2,
            borderRadius: 18,
          })
        ),
    },
  ];
}
