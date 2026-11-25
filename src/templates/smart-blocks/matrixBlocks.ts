import { DesignElement } from '../../types';
import { SmartBlockDefinition } from './types';

export const MATRIX_BLOCKS: SmartBlockDefinition[] = [
  {
    id: 'swot-matrix',
    name: 'Matriks SWOT (4 Kuadran)',
    description: 'Analisis Strength, Weakness, Opportunity, dan Threat dalam kotak berwarna harmonis.',
    icon: 'Grid',
    category: 'all',
    generateElements: (startX = 240, startY = 240) => {
      const now = Date.now();
      const elements: DesignElement[] = [];
      const boxW = 680;
      const boxH = 240;
      const gap = 20;

      const swot = [
        {
          title: '💪 STRENGTHS (KEKUATAN)',
          color: '#10b981',
          content: '• Akurasi ekstraksi OCR tinggi mencapai 98.4%\n• Waktu latensi pencarian < 0.5 detik\n• Antarmuka web responsif dan ergonomis',
          x: startX,
          y: startY,
        },
        {
          title: '⚠️ WEAKNESSES (KELEMAHAN)',
          color: '#ef4444',
          content: '• Ketergantungan pada resolusi scanner fisik\n• Membutuhkan memori server untuk indexing\n• Format naskah kuno tulisan tangan butuh model khusus',
          x: startX + boxW + gap,
          y: startY,
        },
        {
          title: '🚀 OPPORTUNITIES (PELUANG)',
          color: '#3b82f6',
          content: '• Kebijakan digitalisasi arsip nasional SPBE\n• Integrasi ke LLM AI untuk ringkasan dokumen otomatis\n• Penerapan pada instansi desa & perpustakaan',
          x: startX,
          y: startY + boxH + gap,
        },
        {
          title: '🛡️ THREATS (TANTANGAN)',
          color: '#f59e0b',
          content: '• Resiko kebocoran data jika hak akses tidak dikontrol\n• Resistensi perubahan staf dari sistem manual ke digital\n• Fluktuasi koneksi jaringan pada kantor pelosok',
          x: startX + boxW + gap,
          y: startY + boxH + gap,
        },
      ];

      swot.forEach((item, idx) => {
        elements.push({
          id: `el_${now}_swot_${idx}`,
          type: 'card',
          name: item.title,
          x: item.x,
          y: item.y,
          width: boxW,
          height: boxH,
          zIndex: 1,
          fill: '#131b2e',
          stroke: item.color,
          strokeWidth: 2,
          borderRadius: 20,
          content: `${item.title}\n\n${item.content}`,
          fontSize: 16,
          color: '#f1f5f9',
          textAlign: 'left',
        });
      });

      return elements;
    },
  },

  {
    id: 'swot-analysis-matrix',
    name: 'Matriks Analisis SWOT (4 Kuadran)',
    description: 'Tata letak 4 kartu kuadran strategis: Strengths (Kekuatan), Weaknesses (Kelemahan), Opportunities (Peluang), dan Threats (Ancaman).',
    icon: 'Grid',
    category: 'all',
    generateElements: (startX = 120, startY = 200) => {
      const now = Date.now();
      const elements: DesignElement[] = [];
      const cardW = 480;
      const cardH = 280;
      const gapX = 30;
      const gapY = 24;

      const quadrants = [
        {
          key: 'S',
          title: 'STRENGTHS (KEKUATAN)',
          badgeColor: '#059669',
          badgeBg: '#064e3b',
          badgeText: '#34d399',
          cardBg: '#0b1d19',
          cardBorder: '#059669',
          col: 0,
          row: 0,
          content: '• Keunggulan arsitektur model inferensi ultra cepat (< 12ms)\n• Dataset proprietary berlabel akurasi tinggi (99.4%)\n• Efisiensi biaya infrastruktur 40% lebih rendah dibanding kompetitor',
        },
        {
          key: 'W',
          title: 'WEAKNESSES (KELEMAHAN)',
          badgeColor: '#e11d48',
          badgeBg: '#4c0519',
          badgeText: '#fda4af',
          cardBg: '#1c131a',
          cardBorder: '#e11d48',
          col: 1,
          row: 0,
          content: '• Ketergantungan awal pada konektivitas cloud bandwidth tinggi\n• Edukasi adopsi pengguna baru masih memerlukan panduan onboarding\n• Variasi format input legacy masih dalam tahap standardisasi',
        },
        {
          key: 'O',
          title: 'OPPORTUNITIES (PELUANG)',
          badgeColor: '#0284c7',
          badgeBg: '#082f49',
          badgeText: '#38bdf8',
          cardBg: '#0c1a29',
          cardBorder: '#0284c7',
          col: 0,
          row: 1,
          content: '• Lonjakan adopsi digitalisasi dokumen di sektor enterprise & publik\n• Integrasi API langsung ke ekosistem ERP dan alur kerja analitik tim\n• Ekspansi ke perangkat edge mobile melalui model kuantisasi ringan',
        },
        {
          key: 'T',
          title: 'THREATS (ANCAMAN)',
          badgeColor: '#d97706',
          badgeBg: '#451a03',
          badgeText: '#fcd34d',
          cardBg: '#1f160d',
          cardBorder: '#d97706',
          col: 1,
          row: 1,
          content: '• Regulasi kepatuhan privasi data & residensi regional yang dinamis\n• Akselerasi model open-source alternatif dengan dukungan komunitas luas\n• Potensi fluktuasi biaya penyedia GPU komputasi global',
        },
      ];

      quadrants.forEach((q, idx) => {
        const xPos = startX + q.col * (cardW + gapX);
        const yPos = startY + q.row * (cardH + gapY);

        // Card Container
        elements.push({
          id: `el_${now}_swot_card_${idx}`,
          type: 'card',
          name: `Kuadran ${q.key} - ${q.title}`,
          x: xPos,
          y: yPos,
          width: cardW,
          height: cardH,
          zIndex: 1,
          fill: q.cardBg,
          stroke: q.cardBorder,
          strokeWidth: 1.5,
          borderRadius: 20,
          shadow: 'md',
        });

        // Quadrant Pill Badge
        elements.push({
          id: `el_${now}_swot_badge_${idx}`,
          type: 'button',
          name: `Badge ${q.key}`,
          x: xPos + 24,
          y: yPos + 20,
          width: 240,
          height: 32,
          zIndex: 2,
          content: q.title,
          fill: q.badgeBg,
          stroke: q.cardBorder,
          color: q.badgeText,
          borderRadius: 9999,
          fontSize: 11,
          fontWeight: 'bold',
        });

        // Content Text
        elements.push({
          id: `el_${now}_swot_txt_${idx}`,
          type: 'text',
          name: `Poin ${q.key}`,
          x: xPos + 24,
          y: yPos + 64,
          width: cardW - 48,
          height: cardH - 80,
          zIndex: 2,
          content: q.content,
          fontSize: 14,
          lineHeight: 1.6,
          color: '#e2e8f0',
        });
      });

      return elements;
    },
  },

  {
    id: 'versus-comparison-matrix',
    name: 'Matriks Perbandingan (Versus / Solusi)',
    description: '2 kartu pembanding berdampingan: Cara Konvensional (Silang) vs Solusi DesignFlow (Centang).',
    icon: 'Split',
    category: 'all',
    generateElements: (startX = 240, startY = 280) => {
      const now = Date.now();
      const elements: DesignElement[] = [];
      const cardW = 680;
      const cardH = 460;
      const gap = 40;

      // Card 1: Cara Lama / Konvensional (Red accent)
      elements.push({
        id: `el_${now}_vs_card_old`,
        type: 'card',
        name: 'Kartu Cara Konvensional',
        x: startX,
        y: startY,
        width: cardW,
        height: cardH,
        zIndex: 1,
        fill: '#181119',
        stroke: '#e11d48',
        strokeWidth: 2,
        borderRadius: 22,
        shadow: 'xl',
      });

      elements.push({
        id: `el_${now}_vs_title_old`,
        type: 'heading',
        name: 'Judul Cara Lama',
        x: startX + 30,
        y: startY + 30,
        width: cardW - 60,
        height: 48,
        zIndex: 2,
        content: '✕ Cara Konvensional',
        fontSize: 24,
        color: '#f43f5e',
        fontWeight: 'bold',
      });

      elements.push({
        id: `el_${now}_vs_text_old`,
        type: 'text',
        name: 'Daftar Masalah Lama',
        x: startX + 30,
        y: startY + 95,
        width: cardW - 60,
        height: cardH - 120,
        zIndex: 2,
        content:
          '✕ Desain slide manual memakan waktu berjam-jam\n\n' +
          '✕ Sulit mengubah format slide ke kode web aplikasi yang nyata\n\n' +
          '✕ File presentasi ukuran raksasa dan rentan korup format\n\n' +
          '✕ Bergantung pada koneksi internet cloud pihak ketiga yang tidak aman\n\n' +
          '✕ Tampilan panggung presenter monoton tanpa kendali teleprompter pintar',
        fontSize: 16,
        lineHeight: 1.6,
        color: '#cbd5e1',
      });

      // Card 2: Solusi Modern DesignFlow (Indigo & Emerald accent highlight)
      elements.push({
        id: `el_${now}_vs_card_new`,
        type: 'card',
        name: 'Kartu Solusi DesignFlow',
        x: startX + cardW + gap,
        y: startY,
        width: cardW,
        height: cardH,
        zIndex: 1,
        fill: '#0f172a',
        stroke: '#10b981',
        strokeWidth: 2.5,
        borderRadius: 22,
        shadow: 'glow-emerald',
      });

      elements.push({
        id: `el_${now}_vs_title_new`,
        type: 'heading',
        name: 'Judul Solusi Modern',
        x: startX + cardW + gap + 30,
        y: startY + 30,
        width: cardW - 60,
        height: 48,
        zIndex: 2,
        content: '✓ Dengan DesignFlow Studio',
        fontSize: 24,
        color: '#34d399',
        fontWeight: 'bold',
      });

      elements.push({
        id: `el_${now}_vs_text_new`,
        type: 'text',
        name: 'Daftar Keunggulan Modern',
        x: startX + cardW + gap + 30,
        y: startY + 95,
        width: cardW - 60,
        height: cardH - 120,
        zIndex: 2,
        content:
          '✓ Sinkronisasi visual & kode DSL deklaratif instan dua arah\n\n' +
          '✓ Ekspor langsung ke React 19 + Tailwind CSS produksi siap pakai\n\n' +
          '✓ 100% Penyimpanan lokal offline IndexedDB super cepat & privat\n\n' +
          '✓ Pustaka Smart Blocks & Palet Harmonisasi Warna Terpadu\n\n' +
          '✓ Mode Presenter Canggih dengan Teleprompter, Laser, & Layar Audiens Ganda',
        fontSize: 16,
        lineHeight: 1.6,
        color: '#ffffff',
      });

      return elements;
    },
  },

  {
    id: 'matrix-4-quadrants',
    name: 'Matriks Prioritas 4 Kuadran (Eisenhower / Impact-Effort)',
    description: 'Pembagian 4 kuadran keputusan strategis: Do First, Schedule, Delegate, and Eliminate.',
    icon: 'LayoutGrid',
    category: 'all',
    generateElements: (startX = 160, startY = 160) => {
      const now = Date.now();
      const elements: DesignElement[] = [];

      // Section Title
      elements.push({
        id: `el_${now}_quad_title`,
        type: 'heading',
        name: 'Judul Matriks Prioritas',
        x: startX,
        y: startY,
        width: 1000,
        height: 48,
        zIndex: 2,
        content: 'Matriks Keputusan & Prioritas Fitur',
        fontSize: 34,
        fontWeight: 'bold',
        color: '#f8fafc',
      });

      const cardW = 780;
      const cardH = 340;
      const gap = 24;
      const originY = startY + 70;

      const quadrants = [
        {
          tag: 'KUADRAN I • TINGGI DAMPAK, RENDAH BIAYA',
          title: '🔥 Prioritas Utama (Quick Wins)',
          points: '• Otomasi ekspor dokumen langsung\n• Peningkatan kecepatan query database\n• Perbaikan antarmuka alur onboarding pengguna',
          fill: '#042f1a',
          stroke: '#10b981',
          accent: '#34d399',
        },
        {
          tag: 'KUADRAN II • TINGGI DAMPAK, TINGGI BIAYA',
          title: '⭐ Rencana Strategis (Major Projects)',
          points: '• Integrasi model AI generatif internal\n• Refactoring sistem microservices ke multi-cloud\n• Sertifikasi kepatuhan keamanan ISO 27001',
          fill: '#1e1b4b',
          stroke: '#6366f1',
          accent: '#818cf8',
        },
        {
          tag: 'KUADRAN III • RENDAH DAMPAK, RENDAH BIAYA',
          title: '⚡ Delegasi / Tuntaskan Cepat (Fill-Ins)',
          points: '• Penyesuaian tema warna sekunder\n• Pembaruan dokumentasi changelog versi minor\n• Penghapusan dependensi pustaka yang tidak terpakai',
          fill: '#311405',
          stroke: '#f59e0b',
          accent: '#fbbf24',
        },
        {
          tag: 'KUADRAN IV • RENDAH DAMPAK, TINGGI BIAYA',
          title: '🚫 Abaikan / Eliminasi (Thankless Tasks)',
          points: '• Membangun kembali sistem penagihan dari nol\n• Menambahkan fitur kompleks yang jarang digunakan\n• Migrasi prematur database non-relasional',
          fill: '#2a0b12',
          stroke: '#f43f5e',
          accent: '#fb7185',
        },
      ];

      quadrants.forEach((q, idx) => {
        const col = idx % 2;
        const row = Math.floor(idx / 2);
        const qX = startX + col * (cardW + gap);
        const qY = originY + row * (cardH + gap);

        // Box
        elements.push({
          id: `el_${now}_quad_box_${idx}`,
          type: 'card',
          name: `Box ${q.title}`,
          x: qX,
          y: qY,
          width: cardW,
          height: cardH,
          zIndex: 2,
          fill: q.fill,
          stroke: q.stroke,
          strokeWidth: 1.5,
          borderRadius: 16,
        });

        // Tag
        elements.push({
          id: `el_${now}_quad_tag_${idx}`,
          type: 'badge-shape',
          name: `Tag ${idx}`,
          x: qX + 24,
          y: qY + 24,
          width: 380,
          height: 28,
          zIndex: 3,
          badgeText: q.tag,
          color: q.accent,
          fill: 'rgba(0, 0, 0, 0.4)',
        });

        // Title
        elements.push({
          id: `el_${now}_quad_h_${idx}`,
          type: 'heading',
          name: `Judul ${idx}`,
          x: qX + 24,
          y: qY + 66,
          width: cardW - 48,
          height: 36,
          zIndex: 3,
          content: q.title,
          fontSize: 22,
          fontWeight: 'bold',
          color: '#ffffff',
        });

        // Bullet text
        elements.push({
          id: `el_${now}_quad_txt_${idx}`,
          type: 'text',
          name: `Poin ${idx}`,
          x: qX + 24,
          y: qY + 115,
          width: cardW - 48,
          height: 200,
          zIndex: 3,
          content: q.points,
          fontSize: 16,
          lineHeight: 1.8,
          color: '#e2e8f0',
        });
      });

      return elements;
    },
  },
];
