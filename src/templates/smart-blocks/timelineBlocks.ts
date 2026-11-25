import { DesignElement } from '../../types';
import { SmartBlockDefinition } from './types';

export const TIMELINE_BLOCKS: SmartBlockDefinition[] = [
  {
    id: 'timeline-4-steps',
    name: 'Garis Waktu / Timeline (4 Tahap)',
    description: 'Rangkaian 4 fase alur penelitian atau proyek bertahap dengan nomor dan deskripsi.',
    icon: 'GitCommit',
    category: 'all',
    generateElements: (startX = 120, startY = 360) => {
      const now = Date.now();
      const elements: DesignElement[] = [];
      const stepWidth = 360;
      const gap = 40;

      // Connecting line
      elements.push({
        id: `el_${now}_line`,
        type: 'line',
        name: 'Garis Penghubung',
        x: startX + 50,
        y: startY + 40,
        width: (stepWidth + gap) * 3,
        height: 4,
        zIndex: 1,
        stroke: '#4f46e5',
        strokeWidth: 4,
        strokeDash: 'solid',
      });

      const steps = [
        { num: '01', title: 'Fase Analisis', desc: 'Identifikasi masalah & studi literatur' },
        { num: '02', title: 'Fase Desain', desc: 'Pemodelan arsitektur & antarmuka UI' },
        { num: '03', title: 'Fase Bangun', desc: 'Implementasi kode & integrasi sistem' },
        { num: '04', title: 'Fase Uji Coba', desc: 'Evaluasi akurasi & pengujian pengguna' },
      ];

      steps.forEach((s, idx) => {
        const xPos = startX + idx * (stepWidth + gap);

        // Step number badge
        elements.push({
          id: `el_${now}_badge_${idx}`,
          type: 'button',
          name: `Badge ${s.num}`,
          x: xPos + 140,
          y: startY + 16,
          width: 50,
          height: 50,
          zIndex: 3,
          content: s.num,
          fill: '#6366f1',
          borderRadius: 25,
          fontSize: 18,
          fontWeight: 'bold',
        });

        // Step card
        elements.push({
          id: `el_${now}_card_${idx}`,
          type: 'card',
          name: `Kartu ${s.title}`,
          x: xPos,
          y: startY + 80,
          width: stepWidth,
          height: 180,
          zIndex: 2,
          fill: '#131b2e',
          stroke: '#1e293b',
          strokeWidth: 1,
          borderRadius: 18,
          content: `${s.title}\n\n${s.desc}`,
          fontSize: 16,
          color: '#cbd5e1',
          textAlign: 'center',
        });
      });

      return elements;
    },
  },

  {
    id: 'milestone-timeline-vertical',
    name: 'Roadmap Milestone Vertikal (4 Fase)',
    description: 'Rangkaian 4 fase peta jalan proyek vertikal dengan garis kontinu, node status berwarna, dan kartu uraian capaian',
    icon: 'GitBranch',
    category: 'all',
    generateElements: (startX = 160, startY = 160) => {
      const now = Date.now();
      const elements: DesignElement[] = [];

      const phases = [
        {
          phase: 'FASE 01',
          time: 'Kuartal 1',
          title: 'Fondasi Sistem & Desain Arsitektur',
          desc: 'Riset kebutuhan pengguna, penyusunan arsitektur sistem modular, dan pembentukan fondasi komponen inti.',
          status: 'SELESAI',
          accent: '#10b981',
          badgeBg: 'rgba(16, 185, 129, 0.2)',
          badgeText: '#6ee7b7',
        },
        {
          phase: 'FASE 02',
          time: 'Kuartal 2',
          title: 'Pengembangan Inti & Rilis MVP',
          desc: 'Pengembangan modul utama, peluncuran versi pengujian internal, dan validasi kinerja bersama early adopters.',
          status: 'SELESAI',
          accent: '#10b981',
          badgeBg: 'rgba(16, 185, 129, 0.2)',
          badgeText: '#6ee7b7',
        },
        {
          phase: 'FASE 03',
          time: 'Kuartal 3',
          title: 'Penskalaan & Integrasi Multi-Platform',
          desc: 'Peningkatan kapasitas infrastruktur cloud, sinkronisasi waktu-nyata, dan integrasi API pihak ketiga.',
          status: 'SEDANG BERJALAN',
          accent: '#6366f1',
          badgeBg: 'rgba(99, 102, 241, 0.25)',
          badgeText: '#a5b4fc',
        },
        {
          phase: 'FASE 04',
          time: 'Kuartal 4',
          title: 'Ekspansi Ekosistem & Adopsi Global',
          desc: 'Peluncuran fitur otomasi cerdas, perluasan jaringan mitra strategis, dan peluncuran pasar publik.',
          status: 'DIRENCANAKAN',
          accent: '#f59e0b',
          badgeBg: 'rgba(245, 158, 11, 0.2)',
          badgeText: '#fcd34d',
        },
      ];

      const itemGap = 110;
      const totalH = (phases.length - 1) * itemGap;

      // Continuous connecting vertical line
      elements.push({
        id: `el_${now}_vtime_line`,
        type: 'line',
        name: 'Garis Vertikal Penghubung',
        x: startX + 18,
        y: startY + 20,
        width: 4,
        height: totalH,
        zIndex: 1,
        stroke: 'rgba(99, 102, 241, 0.35)',
        strokeWidth: 4,
      });

      phases.forEach((p, idx) => {
        const yPos = startY + (idx * itemGap);

        // Glowing node circle
        elements.push({
          id: `el_${now}_vtime_node_${idx}`,
          type: 'circle',
          name: `Node ${p.phase}`,
          x: startX + 8,
          y: yPos + 10,
          width: 24,
          height: 24,
          zIndex: 3,
          fill: p.accent,
          stroke: '#0f172a',
          strokeWidth: 3,
          shadow: p.status === 'SEDANG BERJALAN' ? 'glow-indigo' : 'md',
        });

        // Stage Card Container
        elements.push({
          id: `el_${now}_vtime_card_${idx}`,
          type: 'card',
          name: `Kartu ${p.phase}`,
          x: startX + 54,
          y: yPos,
          width: 780,
          height: 94,
          zIndex: 2,
          fill: p.status === 'SEDANG BERJALAN' ? 'linear-gradient(135deg, rgba(30, 27, 75, 0.7) 0%, rgba(15, 23, 42, 0.9) 100%)' : 'rgba(15, 23, 42, 0.8)',
          stroke: p.status === 'SEDANG BERJALAN' ? 'rgba(99, 102, 241, 0.5)' : 'rgba(255, 255, 255, 0.08)',
          strokeWidth: p.status === 'SEDANG BERJALAN' ? 1.5 : 1,
          borderRadius: 16,
          shadow: 'md',
        });

        // Phase & Time Badge
        elements.push({
          id: `el_${now}_vtime_badge_${idx}`,
          type: 'badge-shape',
          name: `Status Badge ${p.phase}`,
          x: startX + 74,
          y: yPos + 16,
          width: 140,
          height: 26,
          zIndex: 3,
          content: `${p.phase} • ${p.time}`,
          fill: 'rgba(255, 255, 255, 0.06)',
          stroke: 'rgba(255, 255, 255, 0.15)',
          color: '#cbd5e1',
          fontSize: 10,
          fontWeight: 'bold',
          borderRadius: 6,
        });

        // Status Pill
        elements.push({
          id: `el_${now}_vtime_status_${idx}`,
          type: 'badge-shape',
          name: `Pill Status ${p.phase}`,
          x: startX + 224,
          y: yPos + 16,
          width: 130,
          height: 26,
          zIndex: 3,
          content: p.status,
          fill: p.badgeBg,
          stroke: p.accent,
          color: p.badgeText,
          fontSize: 10,
          fontWeight: 'extrabold',
          borderRadius: 6,
        });

        // Title
        elements.push({
          id: `el_${now}_vtime_title_${idx}`,
          type: 'heading',
          name: `Judul ${p.phase}`,
          x: startX + 74,
          y: yPos + 48,
          width: 320,
          height: 32,
          zIndex: 3,
          content: p.title,
          fontSize: 15,
          fontWeight: 'bold',
          color: '#ffffff',
        });

        // Description
        elements.push({
          id: `el_${now}_vtime_desc_${idx}`,
          type: 'text',
          name: `Deskripsi ${p.phase}`,
          x: startX + 410,
          y: yPos + 22,
          width: 400,
          height: 58,
          zIndex: 3,
          content: p.desc,
          fontSize: 12,
          lineHeight: 1.5,
          color: '#94a3b8',
        });
      });

      return elements;
    },
  },

  {
    id: 'user-journey-5-stages',
    name: 'Peta Pengalaman Pengguna (Customer Journey Map 5 Tahap)',
    description: 'Alur tahapan interaksi pelanggan: Kesadaran, Eksplorasi, Keputusan, Retensi, dan Advokasi.',
    icon: 'Compass',
    category: 'all',
    generateElements: (startX = 120, startY = 200) => {
      const now = Date.now();
      const elements: DesignElement[] = [];

      // Header Tag
      elements.push({
        id: `el_${now}_uj_badge`,
        type: 'badge-shape',
        name: 'Badge Customer Journey',
        x: startX,
        y: startY,
        width: 200,
        height: 32,
        zIndex: 2,
        badgeText: 'EXPERIENCE MAP',
        color: '#a855f7',
        fill: 'rgba(168, 85, 247, 0.12)',
        stroke: 'rgba(168, 85, 247, 0.3)',
      });

      // Header Title
      elements.push({
        id: `el_${now}_uj_title`,
        type: 'heading',
        name: 'Judul Journey',
        x: startX,
        y: startY + 45,
        width: 1200,
        height: 50,
        zIndex: 2,
        content: 'Pemetaan Perjalanan & Kepuasan Pengguna',
        fontSize: 36,
        fontWeight: 'bold',
        color: '#f8fafc',
      });

      const stages = [
        {
          num: '01',
          stage: 'Kesadaran (Discovery)',
          goal: 'Mencari solusi presentasi interaktif di Google & media sosial.',
          emot: '🔍',
          sentiment: 'Penuh Harapan (Neutral-Positive)',
          accent: '#38bdf8',
        },
        {
          num: '02',
          stage: 'Eksplorasi (Evaluation)',
          goal: 'Mencoba template gratis dan menguji ekspor format PDF/PPTX.',
          emot: '💡',
          sentiment: 'Terkesan Kemudahan UI (Positive)',
          accent: '#818cf8',
        },
        {
          num: '03',
          stage: 'Keputusan (Onboarding)',
          goal: 'Membuat akun, mengundang tim, dan memilih paket langganan Pro.',
          emot: '🚀',
          sentiment: 'Sangat Puas & Efisien (High Positive)',
          accent: '#34d399',
        },
        {
          num: '04',
          stage: 'Retensi (Daily Active)',
          goal: 'Menjadikan kanvas alat kerja rutin untuk presentasi sidang & rapat.',
          emot: '⚡',
          sentiment: 'Ketergantungan Alur Kerja Tinggi',
          accent: '#fbbf24',
        },
        {
          num: '05',
          stage: 'Advokasi (Advocacy)',
          goal: 'Merekomendasikan DesignFlow ke rekan kampus dan komunitas kerja.',
          emot: '💖',
          sentiment: 'Net Promoter Score 94/100',
          accent: '#f43f5e',
        },
      ];

      const stageW = 310;
      const gap = 22;
      const startCardY = startY + 120;

      stages.forEach((s, idx) => {
        const sX = startX + idx * (stageW + gap);

        // Card Container
        elements.push({
          id: `el_${now}_uj_card_${idx}`,
          type: 'card',
          name: `Card ${s.num}`,
          x: sX,
          y: startCardY,
          width: stageW,
          height: 480,
          zIndex: 2,
          fill: '#0f172a',
          stroke: '#1e293b',
          strokeWidth: 1.5,
          borderRadius: 16,
        });

        // Top Accent Bar
        elements.push({
          id: `el_${now}_uj_bar_${idx}`,
          type: 'card',
          name: `Accent Bar ${idx}`,
          x: sX,
          y: startCardY,
          width: stageW,
          height: 6,
          zIndex: 3,
          fill: s.accent,
          borderRadius: 4,
        });

        // Emoticon Icon Box
        elements.push({
          id: `el_${now}_uj_emot_${idx}`,
          type: 'heading',
          name: `Emot ${idx}`,
          x: sX + 24,
          y: startCardY + 30,
          width: 50,
          height: 45,
          zIndex: 3,
          content: s.emot,
          fontSize: 32,
        });

        // Number Badge
        elements.push({
          id: `el_${now}_uj_badge_${idx}`,
          type: 'badge-shape',
          name: `Num ${idx}`,
          x: sX + stageW - 74,
          y: startCardY + 30,
          width: 50,
          height: 28,
          zIndex: 3,
          badgeText: s.num,
          color: s.accent,
          fill: 'rgba(255, 255, 255, 0.05)',
        });

        // Stage Title
        elements.push({
          id: `el_${now}_uj_title_${idx}`,
          type: 'heading',
          name: `Title ${idx}`,
          x: sX + 24,
          y: startCardY + 95,
          width: stageW - 48,
          height: 50,
          zIndex: 3,
          content: s.stage,
          fontSize: 18,
          fontWeight: 'bold',
          color: '#ffffff',
        });

        // Goal Text
        elements.push({
          id: `el_${now}_uj_goal_${idx}`,
          type: 'text',
          name: `Goal ${idx}`,
          x: sX + 24,
          y: startCardY + 160,
          width: stageW - 48,
          height: 120,
          zIndex: 3,
          content: `Tujuan Pengguna:\n${s.goal}`,
          fontSize: 13,
          lineHeight: 1.6,
          color: '#94a3b8',
        });

        // Sentiment Pill Box
        elements.push({
          id: `el_${now}_uj_sent_${idx}`,
          type: 'card',
          name: `Sentiment Box ${idx}`,
          x: sX + 20,
          y: startCardY + 380,
          width: stageW - 40,
          height: 70,
          zIndex: 3,
          fill: 'rgba(255, 255, 255, 0.03)',
          stroke: 'rgba(255, 255, 255, 0.1)',
          borderRadius: 12,
        });

        elements.push({
          id: `el_${now}_uj_sent_txt_${idx}`,
          type: 'text',
          name: `Sentiment Text ${idx}`,
          x: sX + 30,
          y: startCardY + 392,
          width: stageW - 60,
          height: 48,
          zIndex: 4,
          content: `Persepsi Emosi:\n${s.sentiment}`,
          fontSize: 11,
          lineHeight: 1.5,
          color: s.accent,
          fontWeight: 'semibold',
        });
      });

      return elements;
    },
  },
];
