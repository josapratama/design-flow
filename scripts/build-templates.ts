import fs from 'fs';
import path from 'path';

interface TemplateDef {
  id: string;
  name: string;
  category: 'slide' | 'uiux' | 'graphic';
  description: string;
  icon: string;
  badge: string;
  author?: string;
  downloads?: number;
  slides: any[];
}

// ── COLOR PALETTES ──────────────────────────────────────────────────────────
const PALETTES = [
  { bg: '#090d16', card: '#131b2e', border: '#1e293b', accent: '#6366f1', text: '#f8fafc', subtext: '#94a3b8' },
  { bg: '#0b132b', card: '#1c2541', border: '#3a506b', accent: '#00b4d8', text: '#ffffff', subtext: '#90e0ef' },
  { bg: '#031926', card: '#0b2545', border: '#134074', accent: '#48cae4', text: '#eef4f8', subtext: '#8da9c4' },
  { bg: '#0f172a', card: '#1e293b', border: '#334155', accent: '#38bdf8', text: '#f1f5f9', subtext: '#94a3b8' },
  { bg: '#051923', card: '#003554', border: '#006494', accent: '#0582ca', text: '#ffffff', subtext: '#bde0fe' },
  { bg: '#0e0b1f', card: '#1d1538', border: '#312361', accent: '#a855f7', text: '#faf5ff', subtext: '#d8b4fe' },
  { bg: '#180512', card: '#2e0a23', border: '#4c0519', accent: '#f43f5e', text: '#fff1f2', subtext: '#fecdd3' },
  { bg: '#021a12', card: '#064e3b', border: '#047857', accent: '#10b981', text: '#ecfdf5', subtext: '#a7f3d0' },
  { bg: '#111827', card: '#1f2937', border: '#374151', accent: '#f59e0b', text: '#f9fafb', subtext: '#d1d5db' },
  { bg: '#0f111a', card: '#1a1d2e', border: '#282c44', accent: '#818cf8', text: '#f8fafc', subtext: '#cbd5e1' },
];

function generateSlideElements(
  slideIdx: number,
  title: string,
  categoryName: string,
  theme: typeof PALETTES[0],
  data: {
    kicker: string;
    headline: string;
    authorOrMeta: string;
    points: { title: string; desc: string; metric?: string }[];
  }
) {
  if (slideIdx === 0) {
    // Cover Slide
    return [
      {
        id: `el_kicker_${Date.now()}_1`,
        type: 'text',
        name: 'Kicker Tag',
        x: 160,
        y: 220,
        width: 800,
        height: 36,
        zIndex: 1,
        content: data.kicker.toUpperCase(),
        fontSize: 18,
        fontWeight: 'bold',
        color: theme.accent,
        letterSpacing: 2,
      },
      {
        id: `el_headline_${Date.now()}_2`,
        type: 'heading',
        name: 'Judul Utama',
        x: 160,
        y: 280,
        width: 1400,
        height: 180,
        zIndex: 2,
        content: data.headline,
        fontSize: 52,
        fontWeight: 'extrabold',
        color: theme.text,
        lineHeight: 1.15,
      },
      {
        id: `el_card_meta_${Date.now()}_3`,
        type: 'card',
        name: 'Informasi Penulis',
        x: 160,
        y: 500,
        width: 580,
        height: 140,
        zIndex: 3,
        fill: theme.card,
        stroke: theme.border,
        strokeWidth: 1,
        borderRadius: 16,
        content: data.authorOrMeta,
        fontSize: 16,
        fontWeight: 'medium',
        color: theme.subtext,
      },
      {
        id: `el_accent_shape_${Date.now()}_4`,
        type: 'circle',
        name: 'Aksen Latar',
        x: 1300,
        y: 200,
        width: 480,
        height: 480,
        zIndex: 0,
        fill: `${theme.accent}15`,
        stroke: `${theme.accent}30`,
        strokeWidth: 2,
      },
      {
        id: `el_status_badge_${Date.now()}_5`,
        type: 'button',
        name: 'Badge Kategori',
        x: 160,
        y: 680,
        width: 220,
        height: 44,
        zIndex: 4,
        fill: `${theme.accent}25`,
        stroke: theme.accent,
        strokeWidth: 1,
        borderRadius: 22,
        content: `✦ ${categoryName}`,
        fontSize: 14,
        fontWeight: 'bold',
        color: theme.text,
        textAlign: 'center',
      }
    ];
  } else if (slideIdx === 1) {
    // Problem & Highlights Slide (3 Cards)
    const cards = data.points.slice(0, 3).map((p, i) => {
      const cardX = 160 + i * 540;
      return [
        {
          id: `el_card_${Date.now()}_${i}`,
          type: 'card',
          name: `Poin ${i + 1}`,
          x: cardX,
          y: 340,
          width: 500,
          height: 440,
          zIndex: 2,
          fill: theme.card,
          stroke: theme.border,
          strokeWidth: 1,
          borderRadius: 20,
          content: `${p.metric ? `[${p.metric}]\n\n` : ''}${p.title}\n\n${p.desc}`,
          fontSize: 16,
          fontWeight: 'normal',
          color: theme.text,
        },
        {
          id: `el_card_bar_${Date.now()}_${i}`,
          type: 'rect',
          name: `Aksen Garis ${i + 1}`,
          x: cardX,
          y: 340,
          width: 500,
          height: 6,
          zIndex: 3,
          fill: i === 1 ? theme.accent : i === 0 ? '#38bdf8' : '#10b981',
          borderRadius: 3,
        }
      ];
    }).flat();

    return [
      {
        id: `el_sec_tag_${Date.now()}`,
        type: 'text',
        name: 'Section Tag',
        x: 160,
        y: 180,
        width: 600,
        height: 30,
        zIndex: 1,
        content: 'URGENSI & ANALISIS INTI',
        fontSize: 16,
        fontWeight: 'bold',
        color: theme.accent,
        letterSpacing: 2,
      },
      {
        id: `el_sec_title_${Date.now()}`,
        type: 'heading',
        name: 'Judul Bagian',
        x: 160,
        y: 220,
        width: 1400,
        height: 80,
        zIndex: 1,
        content: 'Tantangan Utama, Target Kinerja, dan Solusi Terintegrasi',
        fontSize: 38,
        fontWeight: 'bold',
        color: theme.text,
      },
      ...cards,
    ];
  } else {
    // Architecture / Conclusion Slide
    return [
      {
        id: `el_arch_tag_${Date.now()}`,
        type: 'text',
        name: 'Arsitektur Tag',
        x: 160,
        y: 180,
        width: 600,
        height: 30,
        zIndex: 1,
        content: 'ARSITEKTUR & KESIMPULAN',
        fontSize: 16,
        fontWeight: 'bold',
        color: theme.accent,
        letterSpacing: 2,
      },
      {
        id: `el_arch_title_${Date.now()}`,
        type: 'heading',
        name: 'Judul Arsitektur',
        x: 160,
        y: 220,
        width: 1400,
        height: 80,
        zIndex: 1,
        content: 'Kerangka Implementasi, Validasi Hasil, dan Proyeksi',
        fontSize: 38,
        fontWeight: 'bold',
        color: theme.text,
      },
      {
        id: `el_arch_box_1_${Date.now()}`,
        type: 'card',
        name: 'Modul Input',
        x: 160,
        y: 350,
        width: 480,
        height: 380,
        zIndex: 2,
        fill: theme.card,
        stroke: theme.border,
        strokeWidth: 1,
        borderRadius: 18,
        content: '1. Pengumpulan Data & Input\n\n• Integrasi Multi-Sumber Realtime\n• Preprocessing & Normalisasi Data\n• Validasi Otomatis Skema & Integritas',
        fontSize: 16,
        fontWeight: 'normal',
        color: theme.text,
      },
      {
        id: `el_arch_box_2_${Date.now()}`,
        type: 'card',
        name: 'Modul Core Engine',
        x: 680,
        y: 350,
        width: 520,
        height: 380,
        zIndex: 2,
        fill: theme.card,
        stroke: theme.accent,
        strokeWidth: 2,
        borderRadius: 18,
        content: '2. Pemrosesan & Core Intelligence ✨\n\n• Algoritma Machine Learning Terdistribusi\n• Kecepatan Inferensi < 120ms\n• Akurasi Pengenalan Model 98.4%',
        fontSize: 16,
        fontWeight: 'normal',
        color: theme.text,
      },
      {
        id: `el_arch_box_3_${Date.now()}`,
        type: 'card',
        name: 'Modul Output',
        x: 1240,
        y: 350,
        width: 480,
        height: 380,
        zIndex: 2,
        fill: theme.card,
        stroke: theme.border,
        strokeWidth: 1,
        borderRadius: 18,
        content: '3. Dampak & Rekomendasi Akhir\n\n• Peningkatan Efisiensi Operasional 3.5×\n• Penurunan Downtime Sistem 80%\n• Siap Diterapkan ke Skala Produksi Massal',
        fontSize: 16,
        fontWeight: 'normal',
        color: theme.text,
      },
    ];
  }
}

// ── 50 STUDIO TEMPLATES DEFINITIONS ─────────────────────────────────────────
const STUDIO_RAW = [
  // 1-10: Academic & Research
  { id: 'acad-skripsi-informatika', name: 'Sidang Skripsi S1 Teknik Informatika', cat: 'slide', icon: 'GraduationCap', badge: 'Akademik',
    kicker: 'Sidang Sarjana Komputer (S.Kom)', headline: 'Rancang Bangun Sistem Pengarsipan Cerdas dengan OCR & AI Search',
    author: 'Oleh: Josa Pratama (NIM: 20210801)\nPembimbing: Dr. Eng. Hendra Kurniawan, M.T.',
    points: [
      { metric: '98.4%', title: 'Akurasi Pengenalan OCR', desc: 'Pemindaian dokumen terarsip otomatis dengan kecepatan < 1 detik per berkas.' },
      { metric: '3.8×', title: 'Peningkatan Kecepatan Cari', desc: 'Pencarian semantik berkas arsip fisik tanpa salah penempatan (zero misplaced).' },
      { metric: 'WCAG 2.1', title: 'Standar Aksesibilitas Web', desc: 'Antarmuka teruji memenuhi kepatuhan kontras dan kemudahan navigasi dosen penguji.' }
    ]
  },
  { id: 'acad-tesis-magister-ai', name: 'Sidang Tesis S2 Artificial Intelligence', cat: 'slide', icon: 'Brain', badge: 'Pascasarjana',
    kicker: 'Tesis Magister Ilmu Komputer (M.Kom)', headline: 'Optimasi Large Language Model untuk Analisis Dokumen Hukum Berbahasa Indonesia',
    author: 'Kandidat: Ir. Kevin Sanjaya, S.Kom\nPromotor: Prof. Dr. Ir. Budi Rahardjo, Ph.D.',
    points: [
      { metric: '7B Param', title: 'Fine-Tuned LLM Domain Hukum', desc: 'Penyesuaian LoRA pada naskah perundang-undangan dan putusan mahkamah agung.' },
      { metric: '92.1 F1', title: 'Skor Evaluasi Ekstraksi Entitas', desc: 'Ekstraksi klausul kontrak otomatis dengan presisi tinggi dan latensi rendah.' },
      { metric: '64 Tok/s', title: 'Throughput Pemrosesan Dokumen', desc: 'Dijalankan pada GPU workstation lokal demi menjaga kerahasiaan data naskah.' }
    ]
  },
  { id: 'acad-disertasi-doktoral', name: 'Disertasi Doktoral Ilmu Komputer', cat: 'slide', icon: 'Award', badge: 'Doktoral',
    kicker: 'Sidang Terbuka Promosi Doktor', headline: 'Kerangka Kerja Kriptografi Kuantum untuk Keamanan IoT Terdistribusi',
    author: 'Promovendus: Dr. Arya Pratama\nTim Promotor: Prof. Ahmad Dahlan & Dr. Sri Lestari',
    points: [
      { metric: 'Post-Quantum', title: 'Algoritma Lattice-Based', desc: 'Ketahanan enkripsi terhadap serangan komputasi kuantum masa depan.' },
      { metric: '0.42 ms', title: 'Overhead Enkripsi Paket IoT', desc: 'Sangat efisien untuk mikrokontroler dengan memori dan daya baterai terbatas.' },
      { metric: 'Zero-Leak', title: 'Verifikasi Formal Keamanan', desc: 'Pembuktian matematis terhadap kebocoran kunci sesi dan replay attack.' }
    ]
  },
  { id: 'acad-proposal-riset-kemendikbud', name: 'Proposal Hibah Riset Kemendikbud', cat: 'slide', icon: 'FileText', badge: 'Hibah Riset',
    kicker: 'Program Riset Terapan Inovasi', headline: 'Platform Pemantauan Kualitas Air Waduk Berbasis Satelit & Sensor IoT Nelayan',
    author: 'Ketua Pengusul: Dr. Wahyu Utomo, S.T., M.T.\nInstitusi: Konsorsium Riset Nasional',
    points: [
      { metric: 'Rp 450 Jt', title: 'Target Pendanaan Riset', desc: 'Alokasi pengadaan hardware sensor optik dan pengujian lapangan 24 bulan.' },
      { metric: '15 Waduk', title: 'Cakupan Lokasi Pilot Project', desc: 'Penerapan langsung di waduk vital pulau Jawa dan Sumatera.' },
      { metric: '3 Paten', title: 'Target Luaran & HKI', desc: '2 Publikasi jurnal internasional Q1 Scopus dan 1 Paten terdaftar.' }
    ]
  },
  { id: 'acad-jurnal-scopus-ieee', name: 'Presentasi Konferensi Internasional IEEE', cat: 'slide', icon: 'Globe', badge: 'Konferensi',
    kicker: 'IEEE International Conference 2026', headline: 'Real-Time Edge Computer Vision for Traffic Anomaly Detection in Smart Cities',
    author: 'Authors: S. Prasetyo, M. Fahri, H. Tan\nAffiliation: Center for Intelligent Transportation Systems',
    points: [
      { metric: '60 FPS', title: 'Edge Inference Rate', desc: 'Running on compact Jetson Orin Nano modules with low thermal budget.' },
      { metric: '96.8% mAP', title: 'Anomaly Detection Accuracy', desc: 'Identifies accidents, illegal turns, and stalled vehicles instantly.' },
      { metric: '5G Low-Lag', title: 'Telemetry Telematics', desc: 'Alerts traffic dispatch within 400 milliseconds of incident occurrence.' }
    ]
  },
  { id: 'acad-seminar-hasil-penelitian', name: 'Seminar Hasil Riset & Validasi Data', cat: 'slide', icon: 'CheckCircle2', badge: 'Seminar Hasil',
    kicker: 'Evaluasi Luaran & Uji Eksperimen', headline: 'Pengujian Komparatif Algoritma Prediksi Cuaca Ekstrem Menggunakan Deep Learning',
    author: 'Penyaji: Dina Amanda, S.Si (Magister Sains)\nPembahas: Dr. Rahmat Hidayat, M.Sc',
    points: [
      { metric: '500K Titik', title: 'Dataset Stasiun Meteorologi', desc: 'Data historis 10 tahun dari radar cuaca dan satelit BMKG.' },
      { metric: '-35% RMSE', title: 'Penurunan Tingkat Kesalahan', desc: 'Model hybrid CNN-LSTM mengungguli metode numerik konvensional.' },
      { metric: '72 Jam', title: 'Jangkauan Prediksi Akurat', desc: 'Peringatan dini banjir bandang dapat diproyeksikan 3 hari sebelumnya.' }
    ]
  },
  { id: 'acad-studi-literatur-slr', name: 'Systematic Literature Review (SLR)', cat: 'slide', icon: 'BookOpen', badge: 'Metodologi',
    kicker: 'Metode PRISMA 2020 Protocol', headline: 'Peta Riset Blockchain dalam Tata Kelola Rantai Pasok Pangan Global (2018-2026)',
    author: 'Penyusun: Tim Peneliti Pascasarjana Manajemen Logistik',
    points: [
      { metric: '1,420 Paper', title: 'Total Naskah Terindeks', desc: 'Penyaringan ketat dari basis data Scopus, Web of Science, dan IEEE Xplore.' },
      { metric: '84 Studi', title: 'Kualifikasi Seleksi Akhir', desc: 'Analisis komprehensif terhadap arsitektur konsensus dan skalabilitas.' },
      { metric: '5 Tren', title: 'Arah Riset Terbuka', desc: 'Identifikasi celah riset terkait interoperabilitas lintas chain publik dan privat.' }
    ]
  },
  { id: 'acad-metodologi-kuantitatif', name: 'Metodologi Kuantitatif & Uji Hipotesis', cat: 'slide', icon: 'BarChart2', badge: 'Statistik',
    kicker: 'Analisis Multivariate Structural Equation', headline: 'Pengaruh Adopsi AI dan Kepemimpinan Digital Terhadap Kinerja Perusahaan Rintisan',
    author: 'Peneliti: Raditya Pratama, S.E., M.M.\nAnalisis Statistik SEM-PLS',
    points: [
      { metric: '320 Startup', title: 'Sampel Responden Direksi', desc: 'Pengambilan sampel stratified random sampling pada ekosistem tech hub.' },
      { metric: 'R² = 0.68', title: 'Kekuatan Daya Jelas Model', desc: 'Hubungan antar konstruk variabel terbukti valid dan signifikan (p < 0.01).' },
      { metric: 'Composite > 0.8', title: 'Uji Reliabilitas Cronbach', desc: 'Seluruh instrumen kuesioner terbukti andal tanpa bias pengukuran.' }
    ]
  },
  { id: 'acad-skripsi-manajemen-bisnis', name: 'Sidang Skripsi Manajemen & Bisnis', cat: 'slide', icon: 'Briefcase', badge: 'Bisnis',
    kicker: 'Program Studi Manajemen Pemasaran', headline: 'Strategi Omnichannel Marketing dalam Meningkatkan Customer Retention Generasi Z',
    author: 'Mahasiswa: Amanda Putri (NIM: 20210204)\nFakultas Ekonomi & Bisnis',
    points: [
      { metric: '+42% LTV', title: 'Nilai Seumur Hidup Pelanggan', desc: 'Sinergi aplikasi mobile dengan pengalaman gerai fisik toko offline.' },
      { metric: 'NPS 78', title: 'Tingkat Kepuasan Net Promoter', desc: 'Rekomendasi organik meningkat drastis berkat program loyalty berbasis poin.' },
      { metric: '< 2 Menit', title: 'Waktu Respon Layanan Pelanggan', desc: 'Integrasi live chat AI mereduksi komplain dan pembatalan pesanan.' }
    ]
  },
  { id: 'acad-tugas-akhir-dkv-desain', name: 'Sidang Tugas Akhir Desain Komunikasi Visual', cat: 'slide', icon: 'Palette', badge: 'DKV & Seni',
    kicker: 'Tugas Akhir Karya Seni & Desain', headline: 'Perancangan Identitas Visual dan Buku Ilustrasi Interaktif Budaya Maritim Nusantara',
    author: 'Desainer: Bagus Wicaksono (NIM: 20210920)\nKonsentrasi Grafis & Ilustrasi',
    points: [
      { metric: '120 Halaman', title: 'Buku Ilustrasi Seni Fisik', desc: 'Dilengkapi teknologi Augmented Reality (AR) animasi 3D kapal tradisional.' },
      { metric: '3 Karakter', title: 'Maskot Edukasi Generasi Muda', desc: 'Desain karakter ramah anak dengan filosofi kearifan lokal bahari.' },
      { metric: 'Exhibition Ready', title: 'Kesiapan Galeri Pameran', desc: 'Termasuk paket merchandise, poster promosi, dan instalasi interaktif.' }
    ]
  },

  // 11-20: Startup & Pitch Decks
  { id: 'start-seed-round-deck', name: 'Seed Round Investor Pitch Deck 2026', cat: 'slide', icon: 'Rocket', badge: 'Seed Round',
    kicker: 'Pitch Deck Seri Seed ($1.5M Round)', headline: 'Mendisrupsi Pengadaan B2B Logistik UMKM di Asia Tenggara',
    author: 'Founder & CEO: Ryan Nugraha\nKontak: founder@supplygo.id',
    points: [
      { metric: '$45K MRR', title: 'Pendapatan Berulang Bulanan', desc: 'Pertumbuhan 25% MoM selama 8 bulan berturut-turut dengan retensi kuat.' },
      { metric: '1,200+', title: 'Pabrik & Toko Bergabung', desc: 'Jaringan distributor aktif dengan perputaran transaksi Rp 8 Miliar/bulan.' },
      { metric: '14 Hari', title: 'Siklus Kas Dipercepat', desc: 'Mengurangi keterlambatan pembayaran tempo hingga 70% dengan smart contract.' }
    ]
  },
  { id: 'start-series-a-scaleup', name: 'Series A Growth & Traction Presentation', cat: 'slide', icon: 'TrendingUp', badge: 'Series A',
    kicker: 'Series A Funding ($8.0M Target)', headline: 'Platform Automasi Keuangan & Pajak B2B Tercepat untuk Korporasi Modern',
    author: 'Disusun oleh: Executive Team FintechFlow\nValuasi Pre-Money: $35M',
    points: [
      { metric: '$3.2M ARR', title: 'Tingkat Pendapatan Tahunan', desc: 'Ekspansi ke 3 negara (Indonesia, Singapura, Malaysia) dengan 450 enterprise client.' },
      { metric: '135% NRR', title: 'Net Revenue Retention', desc: 'Pelanggan lama terus melakukan upgrade modul analitik dan integrasi ERP.' },
      { metric: '78% Gross Margin', title: 'Profitabilitas Unit Bisnis', desc: 'Biaya infrastruktur cloud sangat optimal dengan skalabilitas tak terbatas.' }
    ]
  },
  { id: 'start-ai-saas-copilot', name: 'Enterprise AI Copilot Platform Deck', cat: 'slide', icon: 'Cpu', badge: 'AI & SaaS',
    kicker: 'The Future of Knowledge Work', headline: 'AI Enterprise Agent yang Mengotomatisasi 60% Operasional Helpdesk & Legal',
    author: 'Cofounders: Dave Pratama (Ex-Google) & Maya Lin (Ex-Meta)',
    points: [
      { metric: '< 3 Detik', title: 'Waktu Penyelesaian Tiket', desc: 'Jawaban akurat yang merujuk langsung ke dokumen SOP internal perusahaan.' },
      { metric: 'SOC 2 & ISO', title: 'Kepatuhan Keamanan Enterprise', desc: 'Enkripsi data end-to-end tanpa melatih model publik dengan data klien.' },
      { metric: '50,000+', title: 'Pengguna Harian Aktif', desc: 'Diadopsi oleh 18 bank BUMN dan perusahaan telekomunikasi terkemuka.' }
    ]
  },
  { id: 'start-fintech-payment', name: 'Fintech Digital Banking & Payment Gateway', cat: 'slide', icon: 'CreditCard', badge: 'Fintech',
    kicker: 'Next-Gen Financial Infrastructure', headline: 'Payment Gateway Lintas Batas dengan Biaya Transaksi Terendah di Asia',
    author: 'Presentasi Direksi: PayNexus Asia Technologies',
    points: [
      { metric: '0.4% Fee', title: 'Biaya Transaksi Termurah', desc: 'Jauh di bawah rata-rata kartu kredit 2.9% berkat integrasi rel BI-FAST & QRIS.' },
      { metric: '$120M TPV', title: 'Total Volume Pembayaran', desc: 'Memproses jutaan transaksi mikro setiap hari dengan SLA uptime 99.99%.' },
      { metric: 'Instant Settlement', title: 'Pencairan Dana Realtime', desc: 'Merchant menerima dana hasil penjualan detik itu juga tanpa jeda hari kerja.' }
    ]
  },
  { id: 'start-healthtech-telemed', name: 'HealthTech AI Telemedicine Solution', cat: 'slide', icon: 'Activity', badge: 'HealthTech',
    kicker: 'Akses Kesehatan Universal Berkeadilan', headline: 'Diagnostik Medis AI dan Tebus Obat Instan untuk 270 Juta Penduduk',
    author: 'Founder & CMO: dr. Farhan Alamsyah, Sp.A',
    points: [
      { metric: '15 Menit', title: 'Rata-Rata Antar Obat', desc: 'Bekerja sama dengan 4,000 apotek rekanan di 80 kota seluruh Indonesia.' },
      { metric: '1.2 Juta', title: 'Konsultasi Dokter Sukses', desc: 'Tersedia dokter spesialis siaga 24/7 dengan tarif terjangkau BPJS-linked.' },
      { metric: '94% Akurasi', title: 'Screening Triase Cerdas', desc: 'Membantu dokter mendeteksi dini gejala kritis pasien sebelum konsultasi.' }
    ]
  },
  { id: 'start-edtech-gamified', name: 'EdTech Gamified Learning Ecosystem', cat: 'slide', icon: 'Sparkles', badge: 'EdTech',
    kicker: 'Revolusi Belajar Menyenangkan', headline: 'Platform Belajar Matematika & Coding Interaktif untuk Anak Usia 6-15 Tahun',
    author: 'Lead Educator: Sarah Wijaya, M.Ed',
    points: [
      { metric: '85% Tamat', title: 'Tingkat Kelulusan Modul', desc: 'Jauh melampaui kursus video pasif yang rata-rata kelulusannya hanya 12%.' },
      { metric: '450 Ribu', title: 'Siswa Berlangganan', desc: 'Digunakan sebagai kurikulum komplementer di 1,200 sekolah swasta.' },
      { metric: 'Belajar Sambil Main', title: 'Konsep Story RPG Edukasi', desc: 'Anak belajar konsep logika pemecahan masalah dengan petualangan game.' }
    ]
  },
  { id: 'start-cleantech-energy', name: 'CleanTech Renewable Energy & Carbon Grid', cat: 'slide', icon: 'Sun', badge: 'CleanTech',
    kicker: 'Transisi Nol Emisi Karbon 2030', headline: 'Pembangkit Listrik Tenaga Surya Mikro Terdesentralisasi untuk Kawasan Industri',
    author: 'Teknikal Lead: Dr. Ir. Gunawan Wibisono (SuryaGrid ID)',
    points: [
      { metric: '40 MWp', title: 'Kapasitas Terpasang Aktif', desc: 'Menyuplai energi bersih ke 25 kawasan industri manufaktur di Cikarang.' },
      { metric: '-30% Biaya', title: 'Penghematan Tagihan Listrik', desc: 'Skema sewa guna tanpa modal awal (zero upfront capex) bagi pabrik.' },
      { metric: '55 Ribu Ton', title: 'Reduksi Emisi Karbon CO2', desc: 'Setara dengan menanam 2.5 juta pohon dan sertifikat kredit karbon terverifikasi.' }
    ]
  },
  { id: 'start-logistics-ai-route', name: 'Smart Logistics & Route Optimization', cat: 'slide', icon: 'Truck', badge: 'Logistik',
    kicker: 'AI Supply Chain Efficiency', headline: 'Platform Optimasi Rute Armada Pengiriman & Pergudangan Terpadu',
    author: 'COO: Budi Hartono (LogisSmart Solution)',
    points: [
      { metric: '-28% BBM', title: 'Efisiensi Konsumsi Solar', desc: 'Algoritma rute cerdas menghindari kemacetan dan titik banjir Jakarta.' },
      { metric: '99.2%', title: 'Ketepatan Waktu Pengantaran', desc: 'Pelacakan GPS armada realtime dengan notifikasi otomatis ke penerima barang.' },
      { metric: '4,500 Armada', title: 'Truk & Kurir Terkoneksi', desc: 'Melayani rute antar pulau Jawa, Bali, dan Sumatera setiap hari.' }
    ]
  },
  { id: 'start-b2b-cybersecurity', name: 'B2B Zero-Trust Cybersecurity Platform', cat: 'slide', icon: 'ShieldCheck', badge: 'CyberSec',
    kicker: 'Enterprise Data Fortress', headline: 'Pertahanan Otomatis Terhadap Ransomware & Kebocoran Data Nasabah Bank',
    author: 'CTO: Hendra Santoso (DefendX Technologies)',
    points: [
      { metric: '< 5 Detik', title: 'Deteksi & Isolasi Malware', desc: 'Mencegah penyebaran infeksi ransomware ke seluruh jaringan server kantor.' },
      { metric: 'Bank Indonesia', title: 'Standar Regulasi Perbankan', desc: 'Memenuhi spesifikasi regulasi ketahanan siber perbankan dan OJK.' },
      { metric: 'Zero Breach', title: 'Rekam Jejak Keamanan 4 Tahun', desc: 'Melindungi aset nasabah senilai lebih dari Rp 50 Triliun dari peretasan.' }
    ]
  },
  { id: 'start-proptech-marketplace', name: 'PropTech Real Estate Digital Marketplace', cat: 'slide', icon: 'Home', badge: 'PropTech',
    kicker: 'Membeli Rumah Impian Tanpa Ribet', headline: 'Pencarian Properti Cerdas dengan Tur Virtual 3D & Persetujuan KPR 24 Jam',
    author: 'Chief Executive: Michelle Tan (RumahKu Modern)',
    points: [
      { metric: '24 Jam KPR', title: 'Persetujuan Kredit Tercepat', desc: 'Integrasi digital dengan 8 bank nasional untuk penilaian skor kredit instan.' },
      { metric: '45,000 Unit', title: 'Listing Properti Terverifikasi', desc: 'Bebas penipuan dan sengketa tanah dengan audit sertifikat BPN resmi.' },
      { metric: 'VR 360°', title: 'Tur Rumah Virtual Realistis', desc: 'Calon pembeli dapat menjelajahi seluruh sudut ruangan dari smartphone.' }
    ]
  },

  // 21-30: Corporate & Business Strategy
  { id: 'corp-laporan-tahunan-2026', name: 'Laporan Kinerja Tahunan Korporat 2026', cat: 'slide', icon: 'Briefcase', badge: 'Annual Report',
    kicker: 'Rapat Umum Pemegang Saham', headline: 'Laporan Kinerja Tahunan & Pertumbuhan Finansial Berkelanjutan 2026',
    author: 'Dewan Direksi & Komisaris PT Mega Nusantara Tbk',
    points: [
      { metric: 'Rp 4.2 T', title: 'Pendapatan Konsolidasian', desc: 'Meningkat 18.5% dibandingkan tahun fiskal sebelumnya.' },
      { metric: 'Rp 850 M', title: 'Laba Bersih Setelah Pajak', desc: 'Kenaikan marjin laba operasional berkat efisiensi digitalisasi.' },
      { metric: 'Dividen 45%', title: 'Imbal Hasil Pemegang Saham', desc: 'Pembagian dividen tunai tertinggi dalam 5 tahun sejarah perseroan.' }
    ]
  },
  { id: 'corp-q4-executive-review', name: 'Executive QBR Board Meeting Review', cat: 'slide', icon: 'PieChart', badge: 'Board Deck',
    kicker: 'Evaluasi Kuartal IV 2026', headline: 'Tinjauan Eksekutif: Pencapaian Target Kuartalan dan Outlook Tahun Depan',
    author: 'Chief Strategy Officer & VP Finance',
    points: [
      { metric: '104% Target', title: 'Pencapaian Kuartal IV', desc: 'Seluruh divisi melampaui target revisi akhir tahun dengan gemilang.' },
      { metric: '-12% Opex', title: 'Penghematan Biaya Operasional', desc: 'Automasi alur kerja berhasil menekan beban pengeluaran umum.' },
      { metric: '15 Kemitraan', title: 'Kolaborasi Strategis Baru', desc: 'Membuka kanal distribusi ke sektor ritel dan pemerintahan.' }
    ]
  },
  { id: 'corp-kpi-okr-dashboard', name: 'Laporan Pencapaian OKR & KPI Kuartalan', cat: 'slide', icon: 'Target', badge: 'OKR & KPI',
    kicker: 'People & Performance Management', headline: 'Pencapaian Key Results dan Evaluasi Produktivitas Divisi Lintas Sektor',
    author: 'Head of People Operations & Corporate Planning',
    points: [
      { metric: '94% Skor OKR', title: 'Rata-Rata Capaian Perusahaan', desc: 'Dari 4 pilar objektif: Revenue, Product, Customer, dan Culture.' },
      { metric: '4.8 / 5.0', title: 'Tingkat Keterikatan Karyawan', desc: 'Survei eNPS internal mencatatkan retensi talenta terbaik 96%.' },
      { metric: '12 Fitur Baru', title: 'Peluncuran Produk Tepat Waktu', desc: 'Siklus rilis agile 2 mingguan berjalan tanpa hambatan teknikal.' }
    ]
  },
  { id: 'corp-digital-transformation', name: 'Rencana Transformasi Digital Perusahaan', cat: 'slide', icon: 'Layers', badge: 'Transformasi',
    kicker: 'Roadmap Teknologi 2026-2028', headline: 'Modernisasi Core Banking dan Migrasi Arsitektur Microservices Cloud',
    author: 'Chief Information Officer & Digital Committee',
    points: [
      { metric: 'Zero Downtime', title: 'Migrasi Sistem Tanpa Putus', desc: 'Arsitektur aktif-aktif multi-region menjaga transaksi 24 jam nonstop.' },
      { metric: '10× Skalabilitas', title: 'Daya Tampung Beban Transaksi', desc: 'Mampu menangani lonjakan belanja saat promosi diskon tanggal kembar.' },
      { metric: 'Paperless 100%', title: 'Eliminasi Formulir Kertas', desc: 'Tanda tangan digital tersertifikasi Kominfo di seluruh kantor cabang.' }
    ]
  },
  { id: 'corp-strategic-5years', name: 'Rencana Strategis Korporasi 2026-2030', cat: 'slide', icon: 'Compass', badge: 'Renstra',
    kicker: 'Visi Indonesia Emas 2045', headline: 'Peta Jalan Strategis 5 Tahun: Menjadi Pemimpin Pasar Regional Asia Tenggara',
    author: 'Tim Perencanaan Strategis Korporat (Corporate Planning)',
    points: [
      { metric: '3 Negara Baru', title: 'Ekspansi Geografis Pasar', desc: 'Pembukaan hub operasional di Vietnam, Filipina, dan Thailand.' },
      { metric: 'Net Zero 2030', title: 'Komitmen Hijau Berkelanjutan', desc: '100% fasilitas operasional menggunakan energi terbarukan.' },
      { metric: 'Market Leader', title: 'Target Pangsa Pasar 35%', desc: 'Mengukuhkan posisi terdepan melalui merger dan akuisisi terarah.' }
    ]
  },
  { id: 'corp-company-profile', name: 'Company Profile & Portfolio Bisnis Modern', cat: 'slide', icon: 'Building2', badge: 'Company Profile',
    kicker: 'Membangun Bangsa Sejak 1998', headline: 'Solusi Rekayasa Infrastruktur, Energi, dan Konstruksi Berkelanjutan',
    author: 'Corporate Communications & Public Relations',
    points: [
      { metric: '25+ Tahun', title: 'Pengalaman Teruji dan Andal', desc: 'Telah merampungkan lebih dari 500 proyek strategis nasional.' },
      { metric: '15,000 Staf', title: 'Insinyur & Ahli Profesional', desc: 'Didukung tenaga kerja kompeten dengan sertifikasi internasional.' },
      { metric: 'Zero Accident', title: 'K3 & Keselamatan Kerja Emas', desc: 'Mencapai 10 juta jam kerja aman tanpa kecelakaan fatal.' }
    ]
  },
  { id: 'corp-swot-market-analysis', name: 'Analisis Pasar & Strategi Kompetitif (SWOT)', cat: 'slide', icon: 'Crosshair', badge: 'Analisis Bisnis',
    kicker: 'Competitive Intelligence Briefing', headline: 'Pemetaan Kekuatan, Peluang Pasar, dan Diferensiasi Produk Terhadap Pesaing',
    author: 'Market Research & Business Development',
    points: [
      { metric: 'Kekuatan Inti', title: 'Teknologi Paten & Basis Data', desc: 'Keunggulan biaya produksi 15% lebih murah berkat otomatisasi pabrik.' },
      { metric: 'Peluang Pasar', title: 'Pertumbuhan Segmen Menengah', desc: 'Meningkatnya kesadaran konsumen terhadap produk ramah lingkungan.' },
      { metric: 'Diferensiasi', title: 'Layanan Purna Jual Tercepat', desc: 'Jaminan penggantian unit rusak dalam waktu 24 jam di seluruh kota.' }
    ]
  },
  { id: 'corp-risk-management-audit', name: 'Audit Manajemen Risiko & Kepatuhan ISO', cat: 'slide', icon: 'ShieldAlert', badge: 'Risk & Audit',
    kicker: 'Tata Kelola Perusahaan (GCG)', headline: 'Laporan Audit Kepatuhan Regulasi, Mitigasi Risiko Finansial & Operasional',
    author: 'Komite Audit & Manajemen Risiko Independen',
    points: [
      { metric: 'Kepatuhan 100%', title: 'ISO 27001 & ISO 9001', desc: 'Sertifikasi sistem manajemen mutu dan keamanan informasi terbaru.' },
      { metric: 'Low Risk', title: 'Profil Risiko Komposit', desc: 'Seluruh risiko kritikal termitigasi dengan rencana kontinjensi matang.' },
      { metric: 'Whistleblowing', title: 'Kanal Aduan Pelanggaran Etika', desc: 'Sistem pengaduan anonim independen demi menjaga integritas perusahaan.' }
    ]
  },
  { id: 'corp-org-restructure', name: 'Restrukturisasi & Rencana Efisiensi Organisasi', cat: 'slide', icon: 'Users', badge: 'HR & Org',
    kicker: 'Optimalisasi Struktur Kerja', headline: 'Penyelarasan Struktur Organisasi Menuju Hierarki Tangkas (Agile Squads)',
    author: 'Director of Human Capital Management',
    points: [
      { metric: '-3 Layer', title: 'Pemangkasan Birokrasi Hirarki', desc: 'Keputusan bisnis kini 4× lebih cepat diambil tanpa persetujuan berbelit.' },
      { metric: 'Cross-Squad', title: 'Tim Multidisiplin Mandiri', desc: 'Penyatuan divisi produk, desain, dan teknik dalam satu kelompok kerja.' },
      { metric: 'Upskilling', title: 'Pelatihan Kompetensi AI & Data', desc: 'Alokasi 40 jam belajar per karyawan setiap tahun dengan sertifikasi.' }
    ]
  },
  { id: 'corp-rups-investor-meeting', name: 'Materi RUPS Tahunan Pemegang Saham', cat: 'slide', icon: 'Users2', badge: 'RUPS Tahunan',
    kicker: 'Agenda RUPS Tahunan 2026', headline: 'Pengesahan Neraca Keuangan, Penunjukan Auditor, dan Rencana Aksi Korporasi',
    author: 'Corporate Secretary & Hubungan Investor',
    points: [
      { metric: 'Korum 88.5%', title: 'Tingkat Kehadiran Saham', desc: 'Memenuhi syarat sah pengambilan keputusan sesuai undang-undang PT.' },
      { metric: 'Aproval 99%', title: 'Persetujuan Agenda RUPS', desc: 'Pemegang saham menyetujui seluruh laporan pertanggungjawaban direksi.' },
      { metric: 'Saham Bonus', title: 'Peningkatan Likuiditas Pasar', desc: 'Rencana pemecahan nilai saham (stock split) untuk menarik ritel muda.' }
    ]
  },

  // 31-40: Product & UI/UX Design System
  { id: 'uiux-banking-casestudy', name: 'Studi Kasus UI/UX Mobile Banking', cat: 'uiux', icon: 'Smartphone', badge: 'Case Study',
    kicker: 'UX Research & Redesign', headline: 'Mendesain Ulang Pengalaman Transfer Antarbank dan Pembayaran QRIS Cepat',
    author: 'Lead UX Researcher & Product Designer',
    points: [
      { metric: '4 Langkah', title: 'Alur Transfer Dipangkas', desc: 'Dari sebelumnya 9 tahapan rumit menjadi hanya 4 ketukan jari.' },
      { metric: '98% Sukses', title: 'Tingkat Keberhasilan Tugas', desc: 'Uji coba pada pengguna lansia menunjukkan penurunan kebingungan signifikan.' },
      { metric: 'SUS Skor 86', title: 'System Usability Scale', desc: 'Melonjak dari skor awal 54 (kategori buruk) menjadi sangat baik.' }
    ]
  },
  { id: 'uiux-saas-dashboard-kit', name: 'Wireframe & Prototipe Dashboard SaaS', cat: 'uiux', icon: 'Layout', badge: 'Wireframe',
    kicker: 'B2B Analytics Interface', headline: 'Kerangka Wireframe Dashboard Penjualan, Metrik Konversi, dan Data Pipeline',
    author: 'Senior UI/UX Architect',
    points: [
      { metric: '12 Kolom Grid', title: 'Sistem Layout Responsif', desc: 'Beradaptasi sempurna dari layar laptop hingga monitor ultra-wide 4K.' },
      { metric: 'Dark & Light', title: 'Dukungan Dua Tema Penuh', desc: 'Kontras teks disesuaikan untuk kenyamanan mata analis keuangan.' },
      { metric: 'Komponen Siap', title: '40+ Widget Grafik & Tabel', desc: 'Termasuk donut chart, bar comparison, dan live status badge.' }
    ]
  },
  { id: 'uiux-design-system-2', name: 'Dokumentasi Design System & UI Kit 2.0', cat: 'uiux', icon: 'Component', badge: 'Design System',
    kicker: 'Design Tokens & Components', headline: 'Design System Terpadu: Tipografi, Skema Warna, dan Komponen Atomik React',
    author: 'Design System Guild & Front-End Team',
    points: [
      { metric: '150+ Simbol', title: 'Komponen Master Varian', desc: 'Mendukung auto-layout, props fleksibel, dan dokumentasi interaktif.' },
      { metric: 'WCAG AAA', title: 'Aksesibilitas Standar Tertinggi', desc: 'Seluruh paduan warna teks dan latar lolos rasio kontras 7:1.' },
      { metric: 'Token Terpadu', title: 'Sinkronisasi Figma ke Kode', desc: 'Perubahan warna langsung terkompilasi ke CSS Tailwind otomatis.' }
    ]
  },
  { id: 'uiux-ecommerce-checkout', name: 'Optimasi UX Alur Checkout E-Commerce', cat: 'uiux', icon: 'ShoppingBag', badge: 'Conversion UX',
    kicker: 'Checkout Funnel Optimization', headline: 'Redesain Alur Pembayaran Belanja: Mereduksi Keranjang Belanja Terbengkalai',
    author: 'Conversion Rate Optimization (CRO) Specialist',
    points: [
      { metric: '-35% Drop', title: 'Penurunan Cart Abandonment', desc: 'Pengguna menyelesaikan belanja lebih cepat dengan fitur 1-Click Pay.' },
      { metric: '+22% Sales', title: 'Peningkatan Omzet Penjualan', desc: 'Opsi pembayaran paylater dan e-wallet ditampilkan lebih menonjol.' },
      { metric: 'Guest Checkout', title: 'Beli Tanpa Wajib Daftar Akun', desc: 'Menghilangkan hambatan psikologis pembeli baru di toko online.' }
    ]
  },
  { id: 'uiux-telemedicine-journey', name: 'User Journey & Persona Pasien Telehealth', cat: 'uiux', icon: 'HeartPulse', badge: 'User Journey',
    kicker: 'Human-Centered Design', headline: 'Pemetaan Emosi & Titik Temu Pasien dari Konsultasi hingga Obat Tiba di Rumah',
    author: 'Healthcare Experience Lead',
    points: [
      { metric: '5 Fase Utama', title: 'Tahapan Perjalanan Pasien', desc: 'Pencarian dokter, konsultasi video, resep digital, pembayaran, dan follow-up.' },
      { metric: '3 Titik Nyeri', title: 'Pain Points yang Diatasi', desc: 'Ketidakpastian jadwal dokter dan kebingungan dosis obat berhasil diselesaikan.' },
      { metric: 'Empati Desain', title: 'Pendekatan Ramah Pasien', desc: 'Warna lembut menenangkan dan tombol darurat yang selalu mudah dijangkau.' }
    ]
  },
  { id: 'uiux-discovery-sprint', name: 'Hasil Discovery Sprint & Validasi Ide', cat: 'uiux', icon: 'Zap', badge: 'Sprint',
    kicker: 'Design Sprint 5-Hari', headline: 'Eksplorasi Konsep Aplikasi Tabungan Masa Depan: Dari Riset Cepat ke Prototipe',
    author: 'Sprint Facilitator & Product Owner',
    points: [
      { metric: '5 Hari Kerja', title: 'Siklus Validasi Konsep Cepat', desc: 'Memetakan masalah hari Senin, menguji prototipe ke pengguna hari Jumat.' },
      { metric: '10 Pengguna', title: 'Sesi Wawancara Mendalam', desc: '8 dari 10 responden langsung ingin mendaftar saat produk diluncurkan.' },
      { metric: 'Go to Market', title: 'Keputusan Melanjutkan Build', desc: 'Konsep terbukti diminati pasar tanpa membuang waktu coding berbulan-bulan.' }
    ]
  },
  { id: 'uiux-usability-testing', name: 'Laporan Pengujian Usability & Heatmap', cat: 'uiux', icon: 'Eye', badge: 'Usability Test',
    kicker: 'Empirical UX Research Findings', headline: 'Temuan Uji Keterpakaian Aplikasi Mobile: Analisis Klik, Heatmap, dan Rekaman Sesi',
    author: 'User Research Specialist',
    points: [
      { metric: '25 Responden', title: 'Uji Laboratorium & Daring', desc: 'Melibatkan variasi rentang usia 20-55 tahun dan tingkat keakraban gawai.' },
      { metric: '100% Selesai', title: 'Keberhasilan Skenario Utama', desc: 'Semua partisipan berhasil menemukan promo voucher tanpa bantuan fasilitator.' },
      { metric: '4 Rekomendasi', title: 'Perbaikan Desain Prioritas', desc: 'Peningkatan ukuran font navigasi bawah dan perbaikan teks bantuan.' }
    ]
  },
  { id: 'uiux-navigation-audit', name: 'Audit Navigasi & Information Architecture', cat: 'uiux', icon: 'Compass', badge: 'Arsitektur Info',
    kicker: 'IA Structuring & Tree Testing', headline: 'Penyederhanaan Menu SuperApp: Menata 80 Layanan dalam Struktur Hirarki Rapi',
    author: 'Information Architect & UX Strategist',
    points: [
      { metric: 'Card Sorting', title: 'Uji Pengelompokan Kategori', desc: 'Pengguna mengelompokkan menu berdasarkan kebiasaan sehari-hari.' },
      { metric: '-50% Kedalaman', title: 'Menu Tidak Bertingkat-tingkat', desc: 'Layanan terpenting dapat diakses dalam maksimal 2 kali sentuhan.' },
      { metric: 'Pencarian Cerdas', title: 'Smart Search Omnibox', desc: 'Ketik kata kunci apa saja langsung diarahkan ke fitur yang tepat.' }
    ]
  },
  { id: 'uiux-design-handoff-spec', name: 'Spesifikasi Handoff Komponen UI ke Dev', cat: 'uiux', icon: 'Code', badge: 'Dev Handoff',
    kicker: 'Pixel-Perfect Specifications', headline: 'Panduan Handoff Desain: Padding, Spacing, State Komponen, dan Ekspor Aset',
    author: 'Design Technologist & Engineering Lead',
    points: [
      { metric: '8pt Spacing', title: 'Sistem Grid Spasi Konsisten', desc: 'Menghilangkan tebak-tebakan ukuran margin bagi software engineer.' },
      { metric: 'Semua State', title: 'Default, Hover, Active, Disabled', desc: 'Mencegah bug antarmuka saat elemen diklik atau dalam kondisi memuat.' },
      { metric: 'SVG & WebP', title: 'Aset Gambar Terkompresi', desc: 'Ikon vektor tajam dengan ukuran berkas sangat ringan di bawah 5 KB.' }
    ]
  },
  { id: 'uiux-micro-interaction-spec', name: 'Panduan Animasi & Interaksi Mikro UI', cat: 'uiux', icon: 'PlayCircle', badge: 'Animasi UI',
    kicker: 'Delightful Motion Design', headline: 'Spesifikasi Durasi, Kurva Easing, dan Transisi Animasi untuk Aplikasi Halus',
    author: 'Motion Designer & Interaction Specialist',
    points: [
      { metric: '200-300ms', title: 'Durasi Transisi Ideal', desc: 'Memberikan umpan balik instan yang terasa tanggap dan tidak memperlambat alur.' },
      { metric: 'Spring Easing', title: 'Fisika Animasi Organik', desc: 'Gerakan membal halus saat tombol ditekan atau modal dimunculkan.' },
      { metric: 'Haptic Feedback', title: 'Getaran Halus Sentuhan', desc: 'Sinkronisasi animasi visual dengan getaran ponsel saat aksi berhasil.' }
    ]
  },

  // 41-50: Creative, Marketing & Workshops
  { id: 'mkt-brand-guidelines', name: 'Buku Panduan Brand & Identitas Visual', cat: 'graphic', icon: 'Feather', badge: 'Brand Identity',
    kicker: 'Corporate Identity Manual', headline: 'Pedoman Resmi Penggunaan Logo, Warna, Tipografi, dan Tone of Voice Merek',
    author: 'Creative Director & Brand Strategist',
    points: [
      { metric: 'Clear Space', title: 'Zona Aman Penempatan Logo', desc: 'Aturan batas kosong di sekitar logo agar tetap terlihat menonjol dan elegan.' },
      { metric: 'Hex & CMYK', title: 'Standar Warna Digital & Cetak', desc: 'Warna konsisten di layar smartphone, baliho jalanan, maupun kemasan produk.' },
      { metric: 'Do and Dont', title: 'Larangan Modifikasi Logo', desc: 'Mencegah perubahan proporsi, distorsi warna, atau bayangan yang merusak citra.' }
    ]
  },
  { id: 'mkt-digital-strategy-2026', name: 'Strategi Pemasaran Digital Omnichannel', cat: 'slide', icon: 'Megaphone', badge: 'Marketing',
    kicker: 'Growth Marketing Playbook', headline: 'Rencana Akusisi Pelanggan Melalui Iklan Digital, SEO, dan Pemasaran Konten',
    author: 'Head of Growth Marketing',
    points: [
      { metric: '3.8× ROAS', title: 'Imbal Hasil Belanja Iklan', desc: 'Target efisiensi iklan Meta, TikTok, dan Google Ads yang menguntungkan.' },
      { metric: '100K Visitor', title: 'Trafik Organik Web Bulanan', desc: 'Artikel edukasi SEO menduduki halaman pertama pencarian Google.' },
      { metric: 'Viral Loop', title: 'Program Referral Pengguna', desc: 'Hadiah menarik bagi pengguna yang sukses mengajak teman bertransaksi.' }
    ]
  },
  { id: 'mkt-social-media-campaign', name: 'Paket Desain Kampanye Media Sosial', cat: 'graphic', icon: 'Instagram', badge: 'Social Media',
    kicker: 'Social Media Marketing Kit', headline: 'Template Konten Instagram Carousel, TikTok Story, dan LinkedIn Infografis',
    author: 'Social Media Specialist & Content Creator',
    points: [
      { metric: '10 Slide', title: 'Carousel Edukasi Interaktif', desc: 'Format postingan yang terbukti memicu simpanan (saves) dan bagikan (shares).' },
      { metric: '9:16 Video', title: 'Format Reels & Shorts Vertikal', desc: 'Desain teks pembuka yang mencuri perhatian dalam 3 detik pertama.' },
      { metric: 'Konsisten', title: 'Estetika Visual Feed Terpadu', desc: 'Membangun identitas visual yang mudah dikenali saat lewat di beranda audiens.' }
    ]
  },
  { id: 'mkt-influencer-media-kit', name: 'Media Kit & Rate Card Kreator Konten', cat: 'slide', icon: 'Camera', badge: 'Media Kit',
    kicker: 'Creator Partnership Portfolio', headline: 'Showcase Statistik Audiens, Demografi, dan Paket Kerjasama Brand Sponsor',
    author: 'Digital Content Creator & Influencer Management',
    points: [
      { metric: '850K Followers', title: 'Total Pengikut Lintas Platform', desc: 'Komunitas setia di YouTube, Instagram, dan platform video pendek.' },
      { metric: '6.8% ER', title: 'Tingkat Keterikatan (Engagement)', desc: 'Jauh di atas rata-rata industri berkat interaksi aktif di kolom komentar.' },
      { metric: '18-34 Tahun', title: 'Demografi Usia Produktif', desc: 'Audiens dengan daya beli tinggi yang cocok untuk promosi produk gaya hidup.' }
    ]
  },
  { id: 'mkt-agency-portfolio', name: 'Showcase Portofolio Agensi Periklanan', cat: 'slide', icon: 'Sparkles', badge: 'Portofolio',
    kicker: 'Creative Advertising Agency', headline: 'Koleksi Karya Kampanye Terbaik: Dari Strategi Kreatif ke Dampak Penjualan Nyata',
    author: 'Managing Partner (Studio Kreatif Indonesia)',
    points: [
      { metric: '40+ Penghargaan', title: 'Piala Kreatif Internasional', desc: 'Pengakuan atas ide out-of-the-box yang memikat hati jutaan konsumen.' },
      { metric: '50+ Klien', title: 'Brand Multinasional Terpercaya', desc: 'Menangani kampanye merek ternama sektor FMCG, perbankan, dan otomotif.' },
      { metric: 'End-to-End', title: 'Layanan Produksi Penuh', desc: 'Dari penulisan naskah, syuting iklan video, hingga manajemen media berbayar.' }
    ]
  },
  { id: 'mkt-dev-keynote-conference', name: 'Presentasi Utama Konferensi Teknologi', cat: 'slide', icon: 'Terminal', badge: 'Tech Keynote',
    kicker: 'Developer Summit 2026', headline: 'Membangun Sistem Terdistribusi Skala Global dengan WebAssembly dan Rust',
    author: 'Keynote Speaker: Senior Staff Engineer',
    points: [
      { metric: '10× Faster', title: 'Kecepatan Komputasi Browser', desc: 'Eksekusi logika berat setara performa software desktop bawaan.' },
      { metric: 'Memory Safe', title: 'Bebas Memory Leak & Crash', desc: 'Keamanan memori tingkat sistem operasi tanpa garbage collection lambat.' },
      { metric: 'Open Source', title: 'Ekosistem Terbuka Komunitas', desc: 'Didukung ribuan kontributor global dengan standar web W3C resmi.' }
    ]
  },
  { id: 'mkt-webinar-masterclass', name: 'Slide Presentasi Masterclass & Pelatihan', cat: 'slide', icon: 'Video', badge: 'Masterclass',
    kicker: 'Live Interactive Masterclass', headline: 'Kuasai Finansial Pribadi: Rencana Bebas Hutang dan Investasi Cerdas Pemula',
    author: 'Certified Financial Planner (CFP)',
    points: [
      { metric: '50/30/20', title: 'Metode Alokasi Pendapatan', desc: 'Kebutuhan pokok, tabungan investasi, dan pengeluaran gaya hidup seimbang.' },
      { metric: 'Dana Darurat', title: 'Fondasi Keuangan Kokoh', desc: 'Menyiapkan cadangan kas 6 bulan pengeluaran untuk situasi tak terduga.' },
      { metric: 'Bunga Majemuk', title: 'Keajaiban Compound Interest', desc: 'Memulai investasi sedini mungkin agar uang bekerja untuk masa depan.' }
    ]
  },
  { id: 'mkt-employee-onboarding', name: 'Panduan Induksi & Onboarding Karyawan', cat: 'slide', icon: 'UserCheck', badge: 'Onboarding',
    kicker: 'Selamat Datang di Keluarga Besar!', headline: 'Buku Panduan Karyawan Baru: Budaya Perusahaan, Fasilitas, dan SOP Kerja',
    author: 'People Experience & Culture Department',
    points: [
      { metric: 'Hari Pertama', title: 'Penyambutan & Setup Kerja', desc: 'Penyerahan laptop kerja, akses email kantor, dan perkenalan dengan rekan tim.' },
      { metric: 'Buddy System', title: 'Pendampingan Mentor Senior', desc: 'Setiap karyawan baru didampingi rekan kerja ramah selama 30 hari pertama.' },
      { metric: 'Tunjangan Penuh', title: 'Kesehatan & Kesejahteraan', desc: 'Asuransi kesehatan rawat inap dan jalan untuk karyawan serta keluarga.' }
    ]
  },
  { id: 'mkt-sales-pitch-b2b', name: 'Proposal Penawaran Penjualan Solusi B2B', cat: 'slide', icon: 'CheckSquare', badge: 'Sales Pitch',
    kicker: 'Solusi Software Enterprise ERP', headline: 'Tingkatkan Efisiensi Rantai Pasok Pabrik Anda Hingga 40% dalam 90 Hari',
    author: 'Enterprise Solution Consultant (ERP Pro)',
    points: [
      { metric: '90 Hari', title: 'Jaminan Waktu Implementasi', desc: 'Tim spesialis mendampingi migrasi data dan pelatihan staf pabrik Anda.' },
      { metric: 'ROI 300%', title: 'Pengembalian Modal Investasi', desc: 'Biaya langganan tertutup oleh penghematan lembur dan pemborosan bahan baku.' },
      { metric: '24/7 Support', title: 'Layanan Bantuan Teknis Prioritas', desc: 'Manajer akun khusus yang siap membantu kapan pun dibutuhkan.' }
    ]
  },
  { id: 'mkt-event-sponsorship', name: 'Proposal Sponsorship Festival & Konvensi', cat: 'slide', icon: 'Trophy', badge: 'Sponsorship',
    kicker: 'Festival Musik & Kreatif 2026', headline: 'Peluang Kemitraan Merek: Jangkau 50,000 Generasi Muda Bersemangat',
    author: 'Panitia Pelaksana Festival Nusantara Gemilang',
    points: [
      { metric: '50,000 Tiket', title: 'Target Pengunjung Terjual', desc: 'Dua hari perayaan musik, seni instalasi, dan bazar kuliner populer.' },
      { metric: '30 Juta Impr', title: 'Jangkauan Promosi Media', desc: 'Iklan digital masif, baliho jalan protokol, dan liputan media nasional.' },
      { metric: 'Booth Eksklusif', title: 'Hak Aktivasi Merek Sponsor', desc: 'Lokasi strategis di samping panggung utama untuk promosi langsung ke pengunjung.' }
    ]
  }
];

// Generate 50 Studio Templates
const studioTemplates: TemplateDef[] = STUDIO_RAW.map((item, idx) => {
  const pal = PALETTES[idx % PALETTES.length];
  const slides = [
    {
      id: `${item.id}_s1`,
      title: 'Halaman Judul & Pembuka',
      background: pal.bg,
      width: 1920,
      height: 1080,
      presetName: 'Slide 16:9 (FHD)',
      transition: 'fade',
      notes: `Sampaikan salam pembuka, perkenalkan diri, dan jelaskan tajuk "${item.name}".`,
      elements: generateSlideElements(0, item.name, item.badge, pal, {
        kicker: item.kicker,
        headline: item.headline,
        authorOrMeta: item.author,
        points: item.points,
      })
    },
    {
      id: `${item.id}_s2`,
      title: 'Urgensi & Poin Utama',
      background: pal.bg,
      width: 1920,
      height: 1080,
      presetName: 'Slide 16:9 (FHD)',
      transition: 'slide',
      notes: 'Jelaskan data metrik pendukung dan solusi yang ditawarkan secara terstruktur.',
      elements: generateSlideElements(1, item.name, item.badge, pal, {
        kicker: item.kicker,
        headline: item.headline,
        authorOrMeta: item.author,
        points: item.points,
      })
    },
    {
      id: `${item.id}_s3`,
      title: 'Arsitektur & Kesimpulan',
      background: pal.bg,
      width: 1920,
      height: 1080,
      presetName: 'Slide 16:9 (FHD)',
      transition: 'fade',
      notes: 'Tutup dengan ringkasan dampak dan ajakan bertindak (Call to Action).',
      elements: generateSlideElements(2, item.name, item.badge, pal, {
        kicker: item.kicker,
        headline: item.headline,
        authorOrMeta: item.author,
        points: item.points,
      })
    }
  ];

  return {
    id: item.id,
    name: item.name,
    category: item.cat as any,
    description: `Template ${item.name} dengan 3 slide FHD siap pakai, layout profesional, dan skema warna modern.`,
    icon: item.icon,
    badge: item.badge,
    slides,
  };
});

// ── 50 MARKETPLACE TEMPLATES DEFINITIONS ─────────────────────────────────────
const MARKETPLACE_RAW = [
  { name: 'Neomorphic Glassmorphism Pitch', badge: 'Glass UI', cat: 'slide', author: 'Alex Chen', downloads: 1420, headline: 'Desain Glassmorphism Modern untuk Presentasi Teknologi Futuristik' },
  { name: 'Cyberpunk Neon Dark Roadmap', badge: 'Cyberpunk', cat: 'slide', author: 'VektorStudio', downloads: 980, headline: 'Peta Jalan Proyek Web3 & Gaming dengan Aksen Cahaya Neon Ungu' },
  { name: 'Biotech & Clinical Trial Report', badge: 'Biotech', cat: 'slide', author: 'Dr. Sarah Smith', downloads: 750, headline: 'Laporan Uji Klinis Obat dan Bioteknologi Medis Berstandar FDA' },
  { name: 'Minimalist Monolith Architecture', badge: 'Architecture', cat: 'slide', author: 'Kengo Studio', downloads: 1890, headline: 'Portofolio Desain Arsitektur Bangunan & Interior Kontemporer' },
  { name: 'Real Estate Investment Teaser', badge: 'Real Estate', cat: 'slide', author: 'Paramount Capital', downloads: 1120, headline: 'Ringkasan Peluang Investasi Properti Residensial & Komersial' },
  { name: 'ESG Carbon Neutral Strategy', badge: 'ESG & Green', cat: 'slide', author: 'GreenVenture ID', downloads: 640, headline: 'Strategi Lingkungan, Sosial, dan Tata Kelola (ESG) Korporasi 2030' },
  { name: 'Venture Capital Thesis 2026', badge: 'VC Fund', cat: 'slide', author: 'Sequoia Partner', downloads: 2450, headline: 'Tesis Investasi Pendanaan Modal Ventura Sektor AI & Deep Tech' },
  { name: 'AI Model Benchmark Evaluation', badge: 'LLM Eval', cat: 'slide', author: 'OpenTech Labs', downloads: 3100, headline: 'Evaluasi Komparasi Model LLM dan Metrik Latensi Inferensi' },
  { name: 'DevOps Kubernetes GitOps Infra', badge: 'DevOps', cat: 'slide', author: 'CloudNative Guild', downloads: 1540, headline: 'Arsitektur Orkestrasi Container Kubernetes dan Otomasi CI/CD' },
  { name: 'Cyber Incident Response Playbook', badge: 'SecOps', cat: 'slide', author: 'RedTeam Security', downloads: 890, headline: 'SOP Penanganan Insiden Keamanan Siber & Pemulihan Sistem Krisis' },
  { name: 'Black Friday E-Commerce Strategy', badge: 'Retail & Sale', cat: 'slide', author: 'RetailGenius', downloads: 2150, headline: 'Strategi Promosi Kampanye Diskon Akhir Tahun & Optimasi Server' },
  { name: 'D2C Sustainable Fashion Lookbook', badge: 'Fashion D2C', cat: 'graphic', author: 'Lumina Brand', downloads: 1340, headline: 'Lookbook Merek Pakaian Berkelanjutan dengan Bahan Organik' },
  { name: 'Global Impact NGO Annual Report', badge: 'Non-Profit', cat: 'slide', author: 'Yayasan Nusantara', downloads: 620, headline: 'Laporan Dampak Bantuan Kemanusiaan dan Distribusi Makanan' },
  { name: 'EDM Music Festival Sponsorship', badge: 'Festival', cat: 'slide', author: 'SoundWave Event', downloads: 1780, headline: 'Proposal Kerjasama Sponsor Panggung Festival Musik Terbesar' },
  { name: 'Indie Game Design Document (GDD)', badge: 'Gamedev', cat: 'slide', author: 'PixelForge Game', downloads: 2890, headline: 'Dokumen Desain Game: Mekanik Gameplay, Cerita, dan Seni Visual' },
  { name: 'Coffee Shop Franchise Pitch Deck', badge: 'F&B Franchise', cat: 'slide', author: 'KopiKita Group', downloads: 3400, headline: 'Peluang Waralaba Gerai Kopi Kekinian dengan ROI Terukur' },
  { name: 'Luxury Tourism & Resort Promo', badge: 'Hospitality', cat: 'slide', author: 'Bali Paradise Resort', downloads: 1220, headline: 'Promosi Paket Wisata Mewah & Penginapan Resor Tepi Pantai' },
  { name: 'Podcast Sponsorship & Media Kit', badge: 'Audio Podcast', cat: 'slide', author: 'SuaraIndonesia', downloads: 950, headline: 'Media Kit Podcast Edukasi Bisnis dengan 500K Pendengar' },
  { name: 'Electric Vehicle (EV) Mobility Future', badge: 'EV & Mobility', cat: 'slide', author: 'VoltMotors ID', downloads: 1670, headline: 'Peta Jalan Ekosistem Baterai dan Sepeda Motor Listrik Nasional' },
  { name: 'Fintech Microfinance Peer-to-Peer', badge: 'P2P Lending', cat: 'slide', author: 'DanaTani Finansial', downloads: 830, headline: 'Penyaluran Pembiayaan Modal Usaha Petani & Peternak Desa' },
  { name: 'Dark Mode SaaS Landing Presentation', badge: 'Dark SaaS', cat: 'slide', author: 'DevStack UI', downloads: 4120, headline: 'Presentasi Peluncuran Software SaaS Analisis Data Cloud' },
  { name: 'Product Marketing Launch Keynote', badge: 'GTM Strategy', cat: 'slide', author: 'MarketPulse', downloads: 1980, headline: 'Strategi Go-To-Market Peluncuran Produk Baru ke Konsumen' },
  { name: 'Crowdfunding Kickstarter Video Deck', badge: 'Crowdfund', cat: 'slide', author: 'GadgetLab', downloads: 1450, headline: 'Naskah Presentasi Kampanye Penggalangan Dana Produk Inovatif' },
  { name: 'Culinary Restaurant Business Plan', badge: 'Kuliner', cat: 'slide', author: 'Chef Danang', downloads: 2200, headline: 'Rencana Bisnis Restoran Fine Dining dengan Menu Nusantara' },
  { name: 'Design Agency Capability Deck', badge: 'Agency Pitch', cat: 'slide', author: 'Kreasi studio', downloads: 3050, headline: 'Presentasi Kemampuan Agensi Desain & Pembuatan Website' },
  { name: 'Crypto Web3 DAO Governance Proposal', badge: 'Web3 & DAO', cat: 'slide', author: 'NusantaraDAO', downloads: 1140, headline: 'Proposal Tata Kelola Dana Kas Komunitas dan Voting Token' },
  { name: 'Legal Tech Contract Automation', badge: 'LegalTech', cat: 'slide', author: 'HukumDigital', downloads: 780, headline: 'Automasi Pembuatan Surat Perjanjian Bisnis dengan AI' },
  { name: 'HR Tech Employee Engagement Platform', badge: 'HRTech', cat: 'slide', author: 'KarierKini', downloads: 1320, headline: 'Sistem Manajemen Kinerja dan Apresiasi Karyawan Perusahaan' },
  { name: 'Smart Home IoT Ecosystem Pitch', badge: 'Smart Home', cat: 'slide', author: 'RumahPintar ID', downloads: 1790, headline: 'Integrasi Perangkat Rumah Otomatis Hemat Energi dan Aman' },
  { name: 'Mobile App Wireframe Prototype', badge: 'Mobile UX', cat: 'uiux', author: 'WireframeKit', downloads: 5200, headline: 'Koleksi Kerangka Wireframe 20 Layar Aplikasi Smartphone' },
  { name: 'SaaS Design System Dark Theme', badge: 'Design System', cat: 'uiux', author: 'DesignOps Lab', downloads: 4890, headline: 'Komponen Antarmuka Web Gelap Lengkap dengan Kode CSS' },
  { name: 'B2B CRM Pipeline Management Flow', badge: 'B2B Flow', cat: 'uiux', author: 'SalesFlow', downloads: 1650, headline: 'Alur Manajemen Prospek Penjualan dari Kontak ke Closing' },
  { name: 'Fintech Mobile Wallet UI Screens', badge: 'E-Wallet', cat: 'uiux', author: 'FinDesign', downloads: 3890, headline: 'Desain Antarmuka Dompet Digital: Transfer, Topup, dan Mutasi' },
  { name: 'E-Learning Student Portal Interface', badge: 'LMS Portal', cat: 'uiux', author: 'BelajarPintar', downloads: 2100, headline: 'Portal Mahasiswa: Jadwal Kuliah, Tugas, dan Nilai Ujian' },
  { name: 'Health & Fitness Tracker Dashboard', badge: 'Fitness App', cat: 'uiux', author: 'FitLife Tech', downloads: 1750, headline: 'Pelacak Detak Jantung, Kalori, dan Rencana Latihan Harian' },
  { name: 'Social Network Feed & Chat UI', badge: 'Social UI', cat: 'uiux', author: 'ConnectApp', downloads: 2600, headline: 'Antarmuka Beranda Sosial Media dengan Fitur Obrolan Instan' },
  { name: 'Crypto Exchange Trading Interface', badge: 'Crypto Trading', cat: 'uiux', author: 'TradeBit ID', downloads: 3450, headline: 'Layar Trading Kripto dengan Grafik Candlestick dan Order Book' },
  { name: 'Travel Booking Flight & Hotel UX', badge: 'Travel App', cat: 'uiux', author: 'JelajahDunia', downloads: 2900, headline: 'Alur Pemesanan Tiket Pesawat dan Hotel dengan Filter Cepat' },
  { name: 'Food Delivery Driver & Merchant App', badge: 'Food Delivery', cat: 'uiux', author: 'KirimMakan', downloads: 3100, headline: 'Layar Khusus Mitra Pengemudi dan Restoran untuk Kelola Order' },
  { name: 'Modern Instagram Feed Grid Pack', badge: 'Insta Grid', cat: 'graphic', author: 'ContentStudio', downloads: 6100, headline: 'Paket Template Gambar Instagram 12 Kotak Bertema Elegan' },
  { name: 'YouTube Thumbnail Click Booster', badge: 'Thumbnail', cat: 'graphic', author: 'GamerVisual', downloads: 4950, headline: 'Template Gambar Miniatur Video YouTube yang Mengundang Klik' },
  { name: 'Infographic Poster Visual Data', badge: 'Infografis', cat: 'graphic', author: 'DataGrafika', downloads: 3300, headline: 'Poster Infografis Vertikal untuk Penyajian Data Menarik' },
  { name: 'LinkedIn Professional Carousel Deck', badge: 'LinkedIn Kit', cat: 'graphic', author: 'CareerPro ID', downloads: 5400, headline: 'Carousel Dokumen PDF LinkedIn untuk Membangun Personal Brand' },
  { name: 'Event Banner & Billboard Design', badge: 'Outdoor Banner', cat: 'graphic', author: 'CetakPromosi', downloads: 1850, headline: 'Desain Spanduk Acara dan Baliho Jalanan Beresolusi Tinggi' },
  { name: 'Brand Certificate & Award Plaque', badge: 'Sertifikat', cat: 'graphic', author: 'HonorGraphics', downloads: 2750, headline: 'Desain Sertifikat Penghargaan Resmi dengan Ornamen Emas' },
  { name: 'Restaurant Digital Menu Board', badge: 'Menu Board', cat: 'graphic', author: 'MenuArtisan', downloads: 2400, headline: 'Papan Menu Digital Restoran untuk Layar TV Kasir' },
  { name: 'Merchandise T-Shirt Vector Art', badge: 'Merch Art', cat: 'graphic', author: 'ApparelLab', downloads: 3600, headline: 'Desain Grafis Sablon Kaos Streetwear Modern Vektor' },
  { name: 'Podcast Cover Art Minimalist', badge: 'Cover Art', cat: 'graphic', author: 'AudioArt ID', downloads: 1980, headline: 'Sampul Podcast Resolusi 3000x3000px Sesuai Syarat Spotify' },
  { name: 'Corporate Business Card & Letterhead', badge: 'Stationery', cat: 'graphic', author: 'BrandOffice', downloads: 2850, headline: 'Kartu Nama Eksklusif dan Kop Surat Resmi Korporasi' },
  { name: 'Pitch Competition Winning Deck', badge: 'Pitch Champ', cat: 'slide', author: 'ChampionPitch', downloads: 3750, headline: 'Template Presentasi Juara Kompetisi Bisnis Mahasiswa & Startup' }
];

const marketplaceTemplates: TemplateDef[] = MARKETPLACE_RAW.map((item, idx) => {
  const pal = PALETTES[(idx + 3) % PALETTES.length];
  const templateId = `mkt_${item.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
  const slides = [
    {
      id: `${templateId}_s1`,
      title: 'Cover Slide',
      background: pal.bg,
      width: 1920,
      height: 1080,
      presetName: 'Slide 16:9 (FHD)',
      transition: 'fade',
      notes: `Slide pembuka template "${item.name}" oleh ${item.author}.`,
      elements: generateSlideElements(0, item.name, item.badge, pal, {
        kicker: item.badge,
        headline: item.headline,
        authorOrMeta: `Karya: ${item.author} • Komunitas DesignFlow\nUnduhan: ${item.downloads.toLocaleString()} pengguna`,
        points: [
          { metric: 'Top Rated', title: 'Pilihan Komunitas', desc: 'Desain teruji dengan tingkat kepuasan tinggi dari pengguna studio.' },
          { metric: 'Full Vector', title: 'Elemen Vektor Tajam', desc: 'Mudah diedit warna, teks, ukuran, dan posisi tanpa pecah.' },
          { metric: 'FHD 1080p', title: 'Resolusi Siap Pakai', desc: 'Proporsi standar 16:9 yang pas di proyektor maupun ekspor PDF/PPTX.' }
        ]
      })
    },
    {
      id: `${templateId}_s2`,
      title: 'Poin & Metrik Utama',
      background: pal.bg,
      width: 1920,
      height: 1080,
      presetName: 'Slide 16:9 (FHD)',
      transition: 'slide',
      notes: 'Slide rincian metrik, data pendukung, dan kartu fitur.',
      elements: generateSlideElements(1, item.name, item.badge, pal, {
        kicker: 'ANALISIS UTAMA',
        headline: 'Sorotan Kinerja, Data Pembuktian, dan Manfaat',
        authorOrMeta: item.author,
        points: [
          { metric: '+85%', title: 'Efisiensi Waktu Kerja', desc: 'Mempercepat pembuatan materi presentasi dari berjam-jam menjadi beberapa menit.' },
          { metric: '100% Flex', title: 'Kustomisasi Penuh', desc: 'Ubah tema warna global seketika menggunakan fitur Magic Contrast Harmonizer.' },
          { metric: 'Siap Ekspor', title: 'Format PowerPoint & PDF', desc: 'Hasil desain dapat langsung diunduh dalam file asli PPTX yang dapat diedit.' }
        ]
      })
    },
    {
      id: `${templateId}_s3`,
      title: 'Arsitektur & Penutup',
      background: pal.bg,
      width: 1920,
      height: 1080,
      presetName: 'Slide 16:9 (FHD)',
      transition: 'fade',
      notes: 'Slide penutup kesimpulan dan aksi selanjutnya.',
      elements: generateSlideElements(2, item.name, item.badge, pal, {
        kicker: 'KESIMPULAN',
        headline: 'Langkah Nyata Implementasi dan Kolaborasi',
        authorOrMeta: item.author,
        points: []
      })
    }
  ];

  return {
    id: templateId,
    name: item.name,
    category: item.cat as any,
    description: `${item.headline}. Dibuat oleh ${item.author} (${item.downloads.toLocaleString()} unduhan).`,
    icon: 'Sparkles',
    badge: item.badge,
    author: item.author,
    downloads: item.downloads,
    slides,
  };
});

// Output studioTemplates50.ts
const studioFileContent = `import { TemplateDefinition } from './decks/types';

export const STUDIO_TEMPLATES_50: TemplateDefinition[] = ${JSON.stringify(studioTemplates, null, 2)};
`;

fs.writeFileSync('src/templates/studioTemplates50.ts', studioFileContent, 'utf8');
console.log(`Generated 50 Studio Templates (Total: ${studioTemplates.length}) -> src/templates/studioTemplates50.ts`);

// Output marketplaceTemplates50.ts
const marketplaceFileContent = `import { TemplateDefinition } from './decks/types';

export interface MarketplaceItem extends TemplateDefinition {
  author?: string;
  downloads?: number;
}

export const MARKETPLACE_TEMPLATES_50: MarketplaceItem[] = ${JSON.stringify(marketplaceTemplates, null, 2)};
`;

fs.writeFileSync('src/templates/marketplaceTemplates50.ts', marketplaceFileContent, 'utf8');
console.log(`Generated 50 Marketplace Templates (Total: ${marketplaceTemplates.length}) -> src/templates/marketplaceTemplates50.ts`);
