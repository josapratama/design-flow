import { DesignElement } from '../../types';
import { SmartBlockDefinition } from './types';

export const DASHBOARD_BLOCKS: SmartBlockDefinition[] = [
  {
    id: 'kpi-dashboard-4-metrics',
    name: 'Dashboard 4 KPI & Metrik',
    description: '4 kartu ringkasan metrik statistik kinerja dengan indikator pertumbuhan persentase.',
    icon: 'TrendingUp',
    category: 'all',
    generateElements: (startX = 80, startY = 320) => {
      const now = Date.now();
      const elements: DesignElement[] = [];
      const w = 340;
      const h = 200;
      const gap = 30;

      const metrics = [
        { label: 'Total Pengguna Aktif', value: '124,500+', growth: '+24.8%', color: '#38bdf8' },
        { label: 'Pendapatan Bulanan (MRR)', value: 'Rp 485 Juta', growth: '+18.2%', color: '#34d399' },
        { label: 'Tingkat Konversi Pitch', value: '42.6%', growth: '+8.4%', color: '#a78bfa' },
        { label: 'Uptime Sistem & Server', value: '99.98%', growth: 'Stabil', color: '#fbbf24' },
      ];

      metrics.forEach((m, idx) => {
        const xPos = startX + idx * (w + gap);

        elements.push({
          id: `el_${now}_kpicard_${idx}`,
          type: 'card',
          name: `Kartu KPI ${m.label}`,
          x: xPos,
          y: startY,
          width: w,
          height: h,
          zIndex: 1,
          fill: '#131b2e',
          stroke: '#1e293b',
          strokeWidth: 1.5,
          borderRadius: 20,
          shadow: 'md',
        });

        elements.push({
          id: `el_${now}_kpilbl_${idx}`,
          type: 'text',
          name: `Label ${m.label}`,
          x: xPos + 24,
          y: startY + 24,
          width: w - 48,
          height: 28,
          zIndex: 2,
          content: m.label,
          fontSize: 14,
          color: '#94a3b8',
        });

        elements.push({
          id: `el_${now}_kpival_${idx}`,
          type: 'heading',
          name: `Nilai ${m.label}`,
          x: xPos + 24,
          y: startY + 60,
          width: w - 48,
          height: 52,
          zIndex: 2,
          content: m.value,
          fontSize: 34,
          fontWeight: 'bold',
          color: '#ffffff',
        });

        // Badge growth
        elements.push({
          id: `el_${now}_kpibadge_${idx}`,
          type: 'button',
          name: `Growth ${m.label}`,
          x: xPos + 24,
          y: startY + 128,
          width: 110,
          height: 32,
          zIndex: 2,
          content: m.growth,
          fill: '#064e3b',
          stroke: '#059669',
          color: '#34d399',
          borderRadius: 9999,
          fontSize: 13,
        });
      });

      return elements;
    },
  },

  {
    id: 'architecture-layers-stack',
    name: 'Diagram Arsitektur Sistem 4 Lapisan (Tier Stack)',
    description: 'Visualisasi lapis arsitektur perangkat lunak: Klien, API Gateway, Microservices, dan Database.',
    icon: 'Layers',
    category: 'all',
    generateElements: (startX = 160, startY = 180) => {
      const now = Date.now();
      const elements: DesignElement[] = [];
      const totalW = 1600;

      // Header Tag
      elements.push({
        id: `el_${now}_arch_badge`,
        type: 'badge-shape',
        name: 'Badge Arsitektur',
        x: startX,
        y: startY,
        width: 220,
        height: 32,
        zIndex: 2,
        badgeText: 'SYSTEM ARCHITECTURE',
        color: '#38bdf8',
        fill: 'rgba(56, 189, 248, 0.1)',
        stroke: 'rgba(56, 189, 248, 0.3)',
      });

      // Header Title
      elements.push({
        id: `el_${now}_arch_title`,
        type: 'heading',
        name: 'Judul Arsitektur',
        x: startX,
        y: startY + 45,
        width: 1200,
        height: 50,
        zIndex: 2,
        content: 'Arsitektur Sistem Terdistribusi & Alur Data',
        fontSize: 36,
        fontWeight: 'bold',
        color: '#f8fafc',
      });

      const layers = [
        {
          num: 'LAYER 1',
          name: 'Presentation & Client Layer',
          desc: 'Aplikasi Web React 19, Mobile App Flutter, Progressive Web App (PWA)',
          fill: 'rgba(99, 102, 241, 0.12)',
          stroke: 'rgba(99, 102, 241, 0.4)',
          accent: '#818cf8',
        },
        {
          num: 'LAYER 2',
          name: 'API Gateway & Security Proxy',
          desc: 'Kong Gateway, OAuth2 Authentication, SSL Termination, Redis Rate Limiter',
          fill: 'rgba(14, 165, 233, 0.12)',
          stroke: 'rgba(14, 165, 233, 0.4)',
          accent: '#38bdf8',
        },
        {
          num: 'LAYER 3',
          name: 'Core Microservices & Domain Logic',
          desc: 'Auth Service, Presentation Engine, Realtime Collab (WebSocket), AI Inference Workers',
          fill: 'rgba(16, 185, 129, 0.12)',
          stroke: 'rgba(16, 185, 129, 0.4)',
          accent: '#34d399',
        },
        {
          num: 'LAYER 4',
          name: 'Persistence & Cloud Storage Layer',
          desc: 'PostgreSQL (Multi-AZ Cluster), Redis Cluster (Caching), S3 Object Storage',
          fill: 'rgba(245, 158, 11, 0.12)',
          stroke: 'rgba(245, 158, 11, 0.4)',
          accent: '#fbbf24',
        },
      ];

      const layerH = 110;
      const gap = 18;
      const startLayerY = startY + 120;

      layers.forEach((l, idx) => {
        const lY = startLayerY + idx * (layerH + gap);

        // Layer Container
        elements.push({
          id: `el_${now}_layer_card_${idx}`,
          type: 'card',
          name: `Card ${l.num}`,
          x: startX,
          y: lY,
          width: totalW,
          height: layerH,
          zIndex: 2,
          fill: l.fill,
          stroke: l.stroke,
          strokeWidth: 1.5,
          borderRadius: 16,
        });

        // Layer Num Badge
        elements.push({
          id: `el_${now}_layer_badge_${idx}`,
          type: 'badge-shape',
          name: `Badge ${l.num}`,
          x: startX + 24,
          y: lY + 20,
          width: 110,
          height: 28,
          zIndex: 3,
          badgeText: l.num,
          color: l.accent,
          fill: 'rgba(0, 0, 0, 0.4)',
        });

        // Layer Name
        elements.push({
          id: `el_${now}_layer_name_${idx}`,
          type: 'heading',
          name: `Nama ${l.num}`,
          x: startX + 150,
          y: lY + 18,
          width: 600,
          height: 32,
          zIndex: 3,
          content: l.name,
          fontSize: 20,
          fontWeight: 'bold',
          color: '#ffffff',
        });

        // Layer Description
        elements.push({
          id: `el_${now}_layer_desc_${idx}`,
          type: 'text',
          name: `Deskripsi ${l.num}`,
          x: startX + 150,
          y: lY + 56,
          width: totalW - 200,
          height: 36,
          zIndex: 3,
          content: l.desc,
          fontSize: 14,
          color: '#cbd5e1',
        });
      });

      return elements;
    },
  },

  {
    id: 'statistics-infographic-growth',
    name: 'Infografis Statistik Kunci & Metrik Pertumbuhan (3 Kolom)',
    description: 'Sorotan 3 angka pencapaian besar dengan persentase pertumbuhan, label dampak, dan progress bar visual.',
    icon: 'TrendingUp',
    category: 'all',
    generateElements: (startX = 160, startY = 200) => {
      const now = Date.now();
      const elements: DesignElement[] = [];

      // Section Title
      elements.push({
        id: `el_${now}_stat_title`,
        type: 'heading',
        name: 'Judul Statistik',
        x: startX,
        y: startY,
        width: 1000,
        height: 48,
        zIndex: 2,
        content: 'Dampak Terukur & Pertumbuhan Kinerja',
        fontSize: 36,
        fontWeight: 'bold',
        color: '#f8fafc',
      });

      const metrics = [
        {
          num: '99.4%',
          badge: '+4.8% YoY',
          title: 'Akurasi Model Prediksi',
          desc: 'Tingkat presisi pengenalan data pada dataset validasi dengan 120.000 sampel pengujian.',
          accent: '#10b981',
          fill: '#042f1a',
        },
        {
          num: '11.8ms',
          badge: '2.5x Lebih Cepat',
          title: 'Latensi Respon API',
          desc: 'Rata-rata waktu eksekusi inferensi end-to-end dengan optimasi caching memori terdistribusi.',
          accent: '#06b6d4',
          fill: '#083344',
        },
        {
          num: '4.9 / 5',
          badge: 'Dari 1.250 Responden',
          title: 'Skor Kepuasan Pengguna',
          desc: 'Indeks kepuasan hasil kuesioner System Usability Scale (SUS) pada pengujian penerimaan pengguna.',
          accent: '#8b5cf6',
          fill: '#2e1065',
        },
      ];

      const colW = 510;
      const gap = 35;
      const originY = startY + 80;

      metrics.forEach((m, idx) => {
        const cX = startX + idx * (colW + gap);

        // Container Card
        elements.push({
          id: `el_${now}_stat_card_${idx}`,
          type: 'card',
          name: `Card ${m.title}`,
          x: cX,
          y: originY,
          width: colW,
          height: 420,
          zIndex: 2,
          fill: m.fill,
          stroke: m.accent,
          strokeWidth: 1.5,
          borderRadius: 20,
        });

        // Top Growth Badge
        elements.push({
          id: `el_${now}_stat_badge_${idx}`,
          type: 'badge-shape',
          name: `Growth Badge ${idx}`,
          x: cX + 32,
          y: originY + 36,
          width: 180,
          height: 32,
          zIndex: 3,
          badgeText: m.badge,
          color: m.accent,
          fill: 'rgba(0, 0, 0, 0.4)',
        });

        // Giant Stat Number
        elements.push({
          id: `el_${now}_stat_num_${idx}`,
          type: 'heading',
          name: `Stat Number ${idx}`,
          x: cX + 32,
          y: originY + 85,
          width: colW - 64,
          height: 80,
          zIndex: 3,
          content: m.num,
          fontSize: 64,
          fontWeight: 'extrabold',
          color: '#ffffff',
        });

        // Stat Label
        elements.push({
          id: `el_${now}_stat_lbl_${idx}`,
          type: 'heading',
          name: `Stat Label ${idx}`,
          x: cX + 32,
          y: originY + 180,
          width: colW - 64,
          height: 36,
          zIndex: 3,
          content: m.title,
          fontSize: 22,
          fontWeight: 'bold',
          color: '#ffffff',
        });

        // Stat Description
        elements.push({
          id: `el_${now}_stat_desc_${idx}`,
          type: 'text',
          name: `Stat Desc ${idx}`,
          x: cX + 32,
          y: originY + 230,
          width: colW - 64,
          height: 140,
          zIndex: 3,
          content: m.desc,
          fontSize: 15,
          lineHeight: 1.7,
          color: '#cbd5e1',
        });
      });

      return elements;
    },
  },
  {
    id: 'interactive-showcase-dashboard',
    name: 'Showcase Dashboard Interaktif (SaaS & Fintech)',
    description: 'Komposisi modern menggabungkan Segmented Tabs, Kartu Kredit ATM, KPI Speedometer Gauge, dan Slider Nilai.',
    icon: 'Sliders',
    category: 'all',
    generateElements: (startX = 80, startY = 260) => {
      const now = Date.now();
      return [
        // 1. Segmented Control Switcher at top
        {
          id: `el_${now}_showcase_tabs`,
          type: 'segmented-control',
          name: 'Filter Tab Dashboard',
          x: startX,
          y: startY,
          width: 520,
          height: 52,
          zIndex: 2,
          content: 'Ikhtisar Bisnis | Transaksi & Kartu | Performa Cloud',
          value: 'Ikhtisar Bisnis',
          fill: '#0f172a',
          stroke: '#334155',
          borderRadius: 14,
        },
        // 2. Realistic Credit Card
        {
          id: `el_${now}_showcase_card`,
          type: 'credit-card',
          name: 'Kartu Bank Utama',
          x: startX,
          y: startY + 80,
          width: 420,
          height: 250,
          zIndex: 2,
          content: '•••• •••• •••• 8824',
          subTitle: 'FOUNDER & CEO',
          value: '12/30',
          fill: 'linear-gradient(135deg, #1e1b4b 0%, #312e81 50%, #4338ca 100%)',
          borderRadius: 18,
        },
        // 3. KPI Gauge Speedometer
        {
          id: `el_${now}_showcase_gauge`,
          type: 'kpi-gauge',
          name: 'Speedometer Performa',
          x: startX + 450,
          y: startY + 80,
          width: 290,
          height: 250,
          zIndex: 2,
          content: '96',
          subTitle: 'Kesehatan Sistem Cloud',
          value: 'Optimal 99.9%',
          fill: '#0f172a',
          stroke: '#334155',
          borderRadius: 18,
        },
        // 4. Slider Control
        {
          id: `el_${now}_showcase_slider`,
          type: 'slider',
          name: 'Slider Kapasitas',
          x: startX + 770,
          y: startY + 80,
          width: 380,
          height: 115,
          zIndex: 2,
          content: '82',
          subTitle: 'Alokasi RAM & CPU Cluster',
          value: '0 GB - 512 GB',
          fill: '#0f172a',
          stroke: '#334155',
          borderRadius: 16,
        },
        // 5. Polling Card
        {
          id: `el_${now}_showcase_poll`,
          type: 'poll-card',
          name: 'Polling Interaktif',
          x: startX + 770,
          y: startY + 215,
          width: 380,
          height: 215,
          zIndex: 2,
          subTitle: 'Metode Pembayaran Terfavorit',
          content: 'QRIS & E-Wallet (74%) | Transfer Virtual Account (26%)',
          value: '2.450 pengguna aktif',
          fill: '#0f172a',
          stroke: '#334155',
          borderRadius: 16,
        },
      ];
    },
  },
];
