import { TemplateDefinition, MarketplaceItem } from '../decks/types';
import {
  PALETTES,
  createCoverSlide,
  createAgendaSlide,
  createProblemSlide,
  createSolutionSlide,
  createPipelineSlide,
  createMetricsSlide,
  createComparisonSlide,
  createTimelineSlide,
  createTeamSlide,
  createQuoteSlide,
  createFinancialSlide,
  createWireframeSlide,
  createClosingSlide,
} from '../templateBuilder';

export const DESIGN_CREATIVE_TEMPLATES: MarketplaceItem[] = [
  {
    id: "mkt_creat_keynote_spatial_vision",
    name: "Spatial Vision Keynote Summit",
    category: 'slide',
    description: "Presentasi panggung visual spektakuler: komputasi spasial, tipografi monumental, dan pesan pembuka inspiratif.",
    icon: "Sparkles",
    badge: "18 Slide • Keynote Panggung",
    author: "Studio Neo Tokyo",
    downloads: 3410,
    slides: [
      createCoverSlide('mkt_creat__s1', PALETTES.cyberDark, {
        kicker: "Global Tech Opening Keynote",
        title: "Beyond the Screen: The Spatial Era",
        subtitle: "Transformasi antarmuka digital dari layar kaca datar menuju peleburan dengan realitas manusia",
        author: "Studio Neo Tokyo",
        institutionOrRole: "Kontributor Komunitas DesignFlow",
        badgeText: "18 Slide • Keynote Panggung",
      }),
      createAgendaSlide('mkt_creat__s2', PALETTES.cyberDark, {
        title: 'Ikhtisar & Struktur Presentasi',
        items: [
          { number: '01', title: 'Tantangan & Peluang', desc: 'Analisis kondisi lapangan dan kebutuhan esensial.' },
          { number: '02', title: 'Solusi & Fitur Inti', desc: 'Pendekatan terpadu yang memecahkan masalah pengguna.' },
          { number: '03', title: 'Bukti Kinerja & Metrik', desc: 'Pencapaian terukur dan hasil pengujian lapangan.' },
          { number: '04', title: 'Rencana Kerja & Tanya Jawab', desc: 'Jadwal rilis, langkah selanjutnya, dan kontak tindak lanjut.' },
        ],
      }),
      createProblemSlide('mkt_creat__s3', PALETTES.cyberDark, {
        title: 'Tantangan Utama & Masalah Pengguna',
        leadText: 'Kebutuhan mendesak yang belum terlayani dengan solusi konvensional',
        cards: [
          { tag: 'Kendala 1', title: 'Inefisiensi Operasional', desc: 'Banyak waktu terbuang akibat alur kerja manual yang belum terintegrasi.', metric: 'Inefisiensi 65%' },
          { tag: 'Kendala 2', title: 'Biaya Pengeluaran Tinggi', desc: 'Sistem lama memerlukan biaya pemeliharaan besar tanpa hasil optimal.', metric: 'Biaya Tinggi' },
          { tag: 'Kendala 3', title: 'Pengalaman Pengguna Kaku', desc: 'Pengguna mengeluhkan antarmuka yang membingungkan dan lambat.', metric: 'Drop-off 42%' },
        ],
      }),
      createSolutionSlide('mkt_creat__s4', PALETTES.cyberDark, {
      title: 'Pilar Solusi & Keunggulan Inovasi',
      leadText: 'Arsitektur modern yang menghadirkan kepraktisan dan kecepatan',
      pillars: [
        { tag: 'Pilar 1', title: 'Otomasi Terintegrasi', desc: 'Menghilangkan tugas repetitif dengan otomatisasi alur kerja cerdas.', highlight: '100% Cepat' },
        { tag: 'Pilar 2', title: 'Antarmuka Intuitif', desc: 'Desain bersih dan modern yang nyaman digunakan oleh siapa saja.', highlight: 'Mudah Dipakai' },
        { tag: 'Pilar 3', title: 'Keandalan Skalabilitas', desc: 'Sistem siap berkembang mengikuti lonjakan kebutuhan pengguna.', highlight: 'Skalabilitas Tinggi' },
      ],
    }),
      createPipelineSlide('mkt_creat__s5', PALETTES.cyberDark, {
      title: 'Alur Proses & Arsitektur Kerja',
      steps: [
        { step: '1', title: 'Inisiasi & Masukan', desc: 'Pengumpulan data awal dari pengguna secara terstruktur.', techBadge: 'Input Layer' },
        { step: '2', title: 'Pemrosesan Cerdas', desc: 'Eksekusi alur kerja menggunakan logika algoritma mutakhir.', techBadge: 'Core Engine' },
        { step: '3', title: 'Validasi & Verifikasi', desc: 'Pengecekan kualitas untuk memastikan hasil akurat tanpa cacat.', techBadge: 'Quality Check' },
        { step: '4', title: 'Penyampaian Nilai', desc: 'Menghasilkan luaran nyata yang langsung dirasakan manfaatnya.', techBadge: 'Delivery' },
      ],
    }),
      createMetricsSlide('mkt_creat__s6', PALETTES.cyberDark, {
      title: 'Pencapaian Kunci & Metrik Kinerja',
      metrics: [
        { value: '3.8x', label: 'Peningkatan Kecepatan', trend: '+280% Efisiensi', desc: 'Mempersingkat waktu tunggu proses dari hari ke menit.' },
        { value: '99.2%', label: 'Tingkat Kepuasan Pengguna', trend: 'Sangat Puas', desc: 'Berdasarkan umpan balik langsung dari ratusan pengguna aktif.' },
        { value: '-45%', label: 'Penghematan Biaya', trend: 'Investasi Efisien', desc: 'Menekan pemborosan modal operasional secara konsisten.' },
      ],
    }),
      createComparisonSlide('mkt_creat__s7', PALETTES.cyberDark, {
        title: 'Perbandingan: Metode Lama vs Pendekatan Baru',
        leftTitle: 'Pendekatan Tradisional',
        leftPoints: ['Proses lambat dan memakan banyak waktu tenaga kerja.', 'Rentan terhadap kesalahan manusia (human error).', 'Biaya pemeliharaan yang terus meningkat dari waktu ke waktu.'],
        rightTitle: 'Solusi Modern Komunitas',
        rightPoints: ['Proses instan otomatis dengan akurasi terjamin tinggi.', 'Tampilan ramah pengguna yang mudah dipelajari seketika.', 'Penghematan biaya signifikan dengan fleksibilitas jangka panjang.'],
      }),
      createTimelineSlide('mkt_creat__s8', PALETTES.cyberDark, {
        title: 'Peta Jalan Pelaksanaan & Milestone',
        phases: [
          { phase: 'Tahap 1', period: 'Bulan 1', title: 'Persiapan & Pengujian Awal', deliverables: 'Uji purwarupa dan verifikasi spesifikasi kebutuhan.', status: 'Selesai' },
          { phase: 'Tahap 2', period: 'Bulan 2', title: 'Peluncuran Terbatas (Pilot)', deliverables: 'Penerapan pada kelompok pengguna pertama dengan pendampingan.', status: 'Berjalan' },
          { phase: 'Tahap 3', period: 'Bulan 3', title: 'Ekspansi Skala Penuh', deliverables: 'Peluncuran resmi ke seluruh ekosistem komunitas.', status: 'Direncanakan' },
        ],
      }),
      createTeamSlide('mkt_creat__s9', PALETTES.cyberDark, {
        title: 'Tim Kreator & Kontributor',
        members: [
          { name: "Studio Neo Tokyo", role: 'Lead Template Designer', background: 'Desainer berpengalaman dengan ribuan karya di marketplace.', tag: 'Kreator Utama' },
          { name: 'Riko Santoso', role: 'Technical Contributor', background: 'Spesialis optimalisasi tata letak kanvas dan tipografi.', tag: 'Kontributor' },
          { name: 'Sarah Jessica', role: 'UX Consultant', background: 'Konsultan kegunaan antarmuka pengguna bersertifikasi.', tag: 'Konsultan UX' },
        ],
      }),
      createQuoteSlide('mkt_creat__s10', PALETTES.cyberDark, {
        quote: 'Template ini dirancang untuk kemudahan adaptasi penuh. Pengguna cukup mengganti teks dan warna untuk mendapatkan presentasi kelas dunia.',
        author: "Studio Neo Tokyo",
        role: 'Desainer Komunitas',
        company: 'DesignFlow Community Marketplace',
        metricHighlight: 'Rating 4.9 ★ Terverifikasi',
      }),
      createWireframeSlide('mkt_creat__s11', PALETTES.cyberDark, {
        title: 'Demonstrasi Desain Antarmuka',
        screenTitle: 'App Dashboard',
        sidebarItems: ['Beranda', 'Analisis Data', 'Pengaturan Akun'],
        contentCards: [
          { title: 'Ringkasan Aktivitas Harian', subtitle: 'Statistik transaksi dan pertumbuhan pengguna real-time.', metric: '+34%' },
          { title: 'Status Integrasi Sistem', subtitle: 'Seluruh layanan terhubung aman dengan enkripsi data penuh.' },
        ],
      }),
      createFinancialSlide('mkt_creat__s12', PALETTES.cyberDark, {
        title: 'Proyeksi Pertumbuhan & Anggaran',
        cards: [
          { title: 'Estimasi Nilai Manfaat', mainStat: '$120k', subStat: 'Penghematan Tahunan', desc: 'Optimalisasi alur kerja memangkas biaya tidak perlu.' },
          { title: 'Tingkat Imbal Hasil', mainStat: '3.4x', subStat: 'ROI Positif', desc: 'Investasi kembali dalam waktu kurang dari 6 bulan pemakaian.' },
          { title: 'Efisiensi Waktu Kerja', mainStat: '14 Jam', subStat: 'Hemat per Karyawan/Minggu', desc: 'Memberi ruang bagi staf untuk fokus pada inovasi bernilai tinggi.' },
        ],
      }),
      createProblemSlide('mkt_creat__s13', PALETTES.cyberDark, {
        title: 'Manajemen Risiko & Keamanan',
        leadText: 'Langkah preventif untuk menjaga keandalan operasional setiap saat',
        cards: [
          { tag: 'Keamanan', title: 'Perlindungan Enkripsi Teruji', desc: 'Data terlindungi dengan standar enkripsi militer AES-256.', metric: 'AES-256' },
          { tag: 'Cadangan', title: 'Pencadangan Otomatis Cloud', desc: 'Pemulihan data instan jika terjadi gangguan tak terduga.', metric: 'Backup 100%' },
          { tag: 'Dukungan', title: 'Dukungan Komunitas 24/7', desc: 'Panduan lengkap dan forum bantuan pengguna yang aktif.', metric: 'Bantuan 24/7' },
        ],
      }),
      createSolutionSlide('mkt_creat__s14', PALETTES.cyberDark, {
        title: 'Rencana Pengembangan Versi Selanjutnya',
        leadText: 'Inovasi berkelanjutan yang akan dihadirkan dalam pembaruan berikutnya',
        pillars: [
          { tag: 'Fitur Baru', title: 'Modul Integrasi AI Cerdas', desc: 'Otomatisasi pengisian konten cerdas langsung di dalam slide.', highlight: 'AI-Powered' },
          { tag: 'Kolaborasi', title: 'Penyuntingan Bersama Real-Time', desc: 'Bekerja bersama rekan tim secara langsung di satu kanvas.', highlight: 'Live Collab' },
          { tag: 'Tema Luas', title: 'Koleksi 20 Palet Warna Baru', desc: 'Menyesuaikan tampilan dengan identitas merek dalam satu klik.', highlight: '20 Tema Siap Pakai' },
        ],
      }),
      createMetricsSlide('mkt_creat__s15', PALETTES.cyberDark, {
        title: 'Evaluasi Dampak Menyeluruh',
        metrics: [
          { value: '100%', label: 'Kesesuaian Standar Desain', trend: 'Presisi', desc: 'Seluruh komponen proporsional dan responsif di semua resolusi layar.' },
          { value: '4.9/5', label: 'Skor Penilaian Komunitas', trend: 'Rekomendasi Utama', desc: 'Berdasarkan ulasan ratusan pengguna yang telah mengunduh.' },
          { value: '0 Error', label: 'Bebas Kendala Teknis', trend: 'Kualitas Teruji', desc: 'Telah melalui proses kurasi ketat sebelum dipublikasikan.' },
        ],
      }),
      createPipelineSlide('mkt_creat__s16', PALETTES.cyberDark, {
        title: 'Standar Prosedur Pemeliharaan',
        steps: [
          { step: 'A', title: 'Pemeriksaan Rutin', desc: 'Audit berkala untuk memastikan seluruh link aset tetap aktif.', techBadge: 'Audit Bulanan' },
          { step: 'B', title: 'Pembaruan Komponen', desc: 'Penyempurnaan elemen grafis mengikuti tren desain terkini.', techBadge: 'Update Rutin' },
          { step: 'C', title: 'Respons Komunitas', desc: 'Menampung saran perbaikan dari para pengguna setia.', techBadge: 'User Feedback' },
          { step: 'D', title: 'Rilis Pembaruan', desc: 'Penerbitan versi baru secara otomatis ke seluruh pengunduh.', techBadge: 'Auto-Update' },
        ],
      }),
      createClosingSlide('mkt_creat__s18', PALETTES.cyberDark, {
        title: 'Terima Kasih Telah Menggunakan Template Ini',
        message: 'Dibuat dengan penuh dedikasi oleh kreator komunitas. Beri ulasan bintang lima dan bagikan kepada rekan Anda jika template ini bermanfaat.',
        contact: {
          email: 'creator@designflow-community.io',
          website: 'https://designflow.io/templates/' + "mkt_creat_keynote_spatial_vision",
        },
      })
    ],
  },
  {
    id: "mkt_creat_brand_guidelines_manual",
    name: "Brand Style Guide & Standards Manual",
    category: 'slide',
    description: "Panduan identitas visual lengkap: aturan logo safe zone, sistem warna Pantone/CMYK, dan tata letak modular.",
    icon: "Sparkles",
    badge: "14 Slide • Brand Manual",
    author: "Yuki Takahashi",
    downloads: 2650,
    slides: [
      createCoverSlide('mkt_creat__s21', PALETTES.neoBrutalist, {
        kicker: "Official Brand Identity Guidelines",
        title: "Kinetix Studio: Identitas Visual Resmi",
        subtitle: "Standarisasi penerapan logo, sistem warna kontras tinggi, dan suara kepribadian merek",
        author: "Yuki Takahashi",
        institutionOrRole: "Kontributor Komunitas DesignFlow",
        badgeText: "14 Slide • Brand Manual",
      }),
      createAgendaSlide('mkt_creat__s22', PALETTES.neoBrutalist, {
        title: 'Ikhtisar & Struktur Presentasi',
        items: [
          { number: '01', title: 'Tantangan & Peluang', desc: 'Analisis kondisi lapangan dan kebutuhan esensial.' },
          { number: '02', title: 'Solusi & Fitur Inti', desc: 'Pendekatan terpadu yang memecahkan masalah pengguna.' },
          { number: '03', title: 'Bukti Kinerja & Metrik', desc: 'Pencapaian terukur dan hasil pengujian lapangan.' },
          { number: '04', title: 'Rencana Kerja & Tanya Jawab', desc: 'Jadwal rilis, langkah selanjutnya, dan kontak tindak lanjut.' },
        ],
      }),
      createProblemSlide('mkt_creat__s23', PALETTES.neoBrutalist, {
        title: 'Tantangan Utama & Masalah Pengguna',
        leadText: 'Kebutuhan mendesak yang belum terlayani dengan solusi konvensional',
        cards: [
          { tag: 'Kendala 1', title: 'Inefisiensi Operasional', desc: 'Banyak waktu terbuang akibat alur kerja manual yang belum terintegrasi.', metric: 'Inefisiensi 65%' },
          { tag: 'Kendala 2', title: 'Biaya Pengeluaran Tinggi', desc: 'Sistem lama memerlukan biaya pemeliharaan besar tanpa hasil optimal.', metric: 'Biaya Tinggi' },
          { tag: 'Kendala 3', title: 'Pengalaman Pengguna Kaku', desc: 'Pengguna mengeluhkan antarmuka yang membingungkan dan lambat.', metric: 'Drop-off 42%' },
        ],
      }),
      createSolutionSlide('mkt_creat__s24', PALETTES.neoBrutalist, {
      title: 'Pilar Solusi & Keunggulan Inovasi',
      leadText: 'Arsitektur modern yang menghadirkan kepraktisan dan kecepatan',
      pillars: [
        { tag: 'Pilar 1', title: 'Otomasi Terintegrasi', desc: 'Menghilangkan tugas repetitif dengan otomatisasi alur kerja cerdas.', highlight: '100% Cepat' },
        { tag: 'Pilar 2', title: 'Antarmuka Intuitif', desc: 'Desain bersih dan modern yang nyaman digunakan oleh siapa saja.', highlight: 'Mudah Dipakai' },
        { tag: 'Pilar 3', title: 'Keandalan Skalabilitas', desc: 'Sistem siap berkembang mengikuti lonjakan kebutuhan pengguna.', highlight: 'Skalabilitas Tinggi' },
      ],
    }),
      createPipelineSlide('mkt_creat__s25', PALETTES.neoBrutalist, {
      title: 'Alur Proses & Arsitektur Kerja',
      steps: [
        { step: '1', title: 'Inisiasi & Masukan', desc: 'Pengumpulan data awal dari pengguna secara terstruktur.', techBadge: 'Input Layer' },
        { step: '2', title: 'Pemrosesan Cerdas', desc: 'Eksekusi alur kerja menggunakan logika algoritma mutakhir.', techBadge: 'Core Engine' },
        { step: '3', title: 'Validasi & Verifikasi', desc: 'Pengecekan kualitas untuk memastikan hasil akurat tanpa cacat.', techBadge: 'Quality Check' },
        { step: '4', title: 'Penyampaian Nilai', desc: 'Menghasilkan luaran nyata yang langsung dirasakan manfaatnya.', techBadge: 'Delivery' },
      ],
    }),
      createMetricsSlide('mkt_creat__s26', PALETTES.neoBrutalist, {
      title: 'Pencapaian Kunci & Metrik Kinerja',
      metrics: [
        { value: '3.8x', label: 'Peningkatan Kecepatan', trend: '+280% Efisiensi', desc: 'Mempersingkat waktu tunggu proses dari hari ke menit.' },
        { value: '99.2%', label: 'Tingkat Kepuasan Pengguna', trend: 'Sangat Puas', desc: 'Berdasarkan umpan balik langsung dari ratusan pengguna aktif.' },
        { value: '-45%', label: 'Penghematan Biaya', trend: 'Investasi Efisien', desc: 'Menekan pemborosan modal operasional secara konsisten.' },
      ],
    }),
      createComparisonSlide('mkt_creat__s27', PALETTES.neoBrutalist, {
        title: 'Perbandingan: Metode Lama vs Pendekatan Baru',
        leftTitle: 'Pendekatan Tradisional',
        leftPoints: ['Proses lambat dan memakan banyak waktu tenaga kerja.', 'Rentan terhadap kesalahan manusia (human error).', 'Biaya pemeliharaan yang terus meningkat dari waktu ke waktu.'],
        rightTitle: 'Solusi Modern Komunitas',
        rightPoints: ['Proses instan otomatis dengan akurasi terjamin tinggi.', 'Tampilan ramah pengguna yang mudah dipelajari seketika.', 'Penghematan biaya signifikan dengan fleksibilitas jangka panjang.'],
      }),
      createTimelineSlide('mkt_creat__s28', PALETTES.neoBrutalist, {
        title: 'Peta Jalan Pelaksanaan & Milestone',
        phases: [
          { phase: 'Tahap 1', period: 'Bulan 1', title: 'Persiapan & Pengujian Awal', deliverables: 'Uji purwarupa dan verifikasi spesifikasi kebutuhan.', status: 'Selesai' },
          { phase: 'Tahap 2', period: 'Bulan 2', title: 'Peluncuran Terbatas (Pilot)', deliverables: 'Penerapan pada kelompok pengguna pertama dengan pendampingan.', status: 'Berjalan' },
          { phase: 'Tahap 3', period: 'Bulan 3', title: 'Ekspansi Skala Penuh', deliverables: 'Peluncuran resmi ke seluruh ekosistem komunitas.', status: 'Direncanakan' },
        ],
      }),
      createTeamSlide('mkt_creat__s29', PALETTES.neoBrutalist, {
        title: 'Tim Kreator & Kontributor',
        members: [
          { name: "Yuki Takahashi", role: 'Lead Template Designer', background: 'Desainer berpengalaman dengan ribuan karya di marketplace.', tag: 'Kreator Utama' },
          { name: 'Riko Santoso', role: 'Technical Contributor', background: 'Spesialis optimalisasi tata letak kanvas dan tipografi.', tag: 'Kontributor' },
          { name: 'Sarah Jessica', role: 'UX Consultant', background: 'Konsultan kegunaan antarmuka pengguna bersertifikasi.', tag: 'Konsultan UX' },
        ],
      }),
      createQuoteSlide('mkt_creat__s30', PALETTES.neoBrutalist, {
        quote: 'Template ini dirancang untuk kemudahan adaptasi penuh. Pengguna cukup mengganti teks dan warna untuk mendapatkan presentasi kelas dunia.',
        author: "Yuki Takahashi",
        role: 'Desainer Komunitas',
        company: 'DesignFlow Community Marketplace',
        metricHighlight: 'Rating 4.9 ★ Terverifikasi',
      }),
      createWireframeSlide('mkt_creat__s31', PALETTES.neoBrutalist, {
        title: 'Demonstrasi Desain Antarmuka',
        screenTitle: 'App Dashboard',
        sidebarItems: ['Beranda', 'Analisis Data', 'Pengaturan Akun'],
        contentCards: [
          { title: 'Ringkasan Aktivitas Harian', subtitle: 'Statistik transaksi dan pertumbuhan pengguna real-time.', metric: '+34%' },
          { title: 'Status Integrasi Sistem', subtitle: 'Seluruh layanan terhubung aman dengan enkripsi data penuh.' },
        ],
      }),
      createFinancialSlide('mkt_creat__s32', PALETTES.neoBrutalist, {
        title: 'Proyeksi Pertumbuhan & Anggaran',
        cards: [
          { title: 'Estimasi Nilai Manfaat', mainStat: '$120k', subStat: 'Penghematan Tahunan', desc: 'Optimalisasi alur kerja memangkas biaya tidak perlu.' },
          { title: 'Tingkat Imbal Hasil', mainStat: '3.4x', subStat: 'ROI Positif', desc: 'Investasi kembali dalam waktu kurang dari 6 bulan pemakaian.' },
          { title: 'Efisiensi Waktu Kerja', mainStat: '14 Jam', subStat: 'Hemat per Karyawan/Minggu', desc: 'Memberi ruang bagi staf untuk fokus pada inovasi bernilai tinggi.' },
        ],
      }),
      createProblemSlide('mkt_creat__s33', PALETTES.neoBrutalist, {
        title: 'Manajemen Risiko & Keamanan',
        leadText: 'Langkah preventif untuk menjaga keandalan operasional setiap saat',
        cards: [
          { tag: 'Keamanan', title: 'Perlindungan Enkripsi Teruji', desc: 'Data terlindungi dengan standar enkripsi militer AES-256.', metric: 'AES-256' },
          { tag: 'Cadangan', title: 'Pencadangan Otomatis Cloud', desc: 'Pemulihan data instan jika terjadi gangguan tak terduga.', metric: 'Backup 100%' },
          { tag: 'Dukungan', title: 'Dukungan Komunitas 24/7', desc: 'Panduan lengkap dan forum bantuan pengguna yang aktif.', metric: 'Bantuan 24/7' },
        ],
      }),
      createSolutionSlide('mkt_creat__s34', PALETTES.neoBrutalist, {
        title: 'Rencana Pengembangan Versi Selanjutnya',
        leadText: 'Inovasi berkelanjutan yang akan dihadirkan dalam pembaruan berikutnya',
        pillars: [
          { tag: 'Fitur Baru', title: 'Modul Integrasi AI Cerdas', desc: 'Otomatisasi pengisian konten cerdas langsung di dalam slide.', highlight: 'AI-Powered' },
          { tag: 'Kolaborasi', title: 'Penyuntingan Bersama Real-Time', desc: 'Bekerja bersama rekan tim secara langsung di satu kanvas.', highlight: 'Live Collab' },
          { tag: 'Tema Luas', title: 'Koleksi 20 Palet Warna Baru', desc: 'Menyesuaikan tampilan dengan identitas merek dalam satu klik.', highlight: '20 Tema Siap Pakai' },
        ],
      }),
      createClosingSlide('mkt_creat__s35', PALETTES.neoBrutalist, {
        title: 'Terima Kasih Telah Menggunakan Template Ini',
        message: 'Dibuat dengan penuh dedikasi oleh kreator komunitas. Beri ulasan bintang lima dan bagikan kepada rekan Anda jika template ini bermanfaat.',
        contact: {
          email: 'creator@designflow-community.io',
          website: 'https://designflow.io/templates/' + "mkt_creat_brand_guidelines_manual",
        },
      })
    ],
  },
  {
    id: "mkt_creat_creative_agency_pitch",
    name: "Creative Agency Campaign Showcase",
    category: 'slide',
    description: "Showcase kredensial agensi kreatif: studi kasus kampanye viral, wawasan budaya, dan penghargaan nasional.",
    icon: "Briefcase",
    badge: "12 Slide • Portofolio Agensi",
    author: "Mateo Silva",
    downloads: 1980,
    slides: [
      createCoverSlide('mkt_creat__s36', PALETTES.cyberDark, {
        kicker: "Agency Credentials Presentation",
        title: "Nexus Creative: Crafting Cultural Moments",
        subtitle: "Agensi kreatif pencipta fenomena budaya pop yang menggerakkan keterlibatan dan penjualan",
        author: "Mateo Silva",
        institutionOrRole: "Kontributor Komunitas DesignFlow",
        badgeText: "12 Slide • Portofolio Agensi",
      }),
      createAgendaSlide('mkt_creat__s37', PALETTES.cyberDark, {
        title: 'Ikhtisar & Struktur Presentasi',
        items: [
          { number: '01', title: 'Tantangan & Peluang', desc: 'Analisis kondisi lapangan dan kebutuhan esensial.' },
          { number: '02', title: 'Solusi & Fitur Inti', desc: 'Pendekatan terpadu yang memecahkan masalah pengguna.' },
          { number: '03', title: 'Bukti Kinerja & Metrik', desc: 'Pencapaian terukur dan hasil pengujian lapangan.' },
          { number: '04', title: 'Rencana Kerja & Tanya Jawab', desc: 'Jadwal rilis, langkah selanjutnya, dan kontak tindak lanjut.' },
        ],
      }),
      createProblemSlide('mkt_creat__s38', PALETTES.cyberDark, {
        title: 'Tantangan Utama & Masalah Pengguna',
        leadText: 'Kebutuhan mendesak yang belum terlayani dengan solusi konvensional',
        cards: [
          { tag: 'Kendala 1', title: 'Inefisiensi Operasional', desc: 'Banyak waktu terbuang akibat alur kerja manual yang belum terintegrasi.', metric: 'Inefisiensi 65%' },
          { tag: 'Kendala 2', title: 'Biaya Pengeluaran Tinggi', desc: 'Sistem lama memerlukan biaya pemeliharaan besar tanpa hasil optimal.', metric: 'Biaya Tinggi' },
          { tag: 'Kendala 3', title: 'Pengalaman Pengguna Kaku', desc: 'Pengguna mengeluhkan antarmuka yang membingungkan dan lambat.', metric: 'Drop-off 42%' },
        ],
      }),
      createSolutionSlide('mkt_creat__s39', PALETTES.cyberDark, {
      title: 'Pilar Solusi & Keunggulan Inovasi',
      leadText: 'Arsitektur modern yang menghadirkan kepraktisan dan kecepatan',
      pillars: [
        { tag: 'Pilar 1', title: 'Otomasi Terintegrasi', desc: 'Menghilangkan tugas repetitif dengan otomatisasi alur kerja cerdas.', highlight: '100% Cepat' },
        { tag: 'Pilar 2', title: 'Antarmuka Intuitif', desc: 'Desain bersih dan modern yang nyaman digunakan oleh siapa saja.', highlight: 'Mudah Dipakai' },
        { tag: 'Pilar 3', title: 'Keandalan Skalabilitas', desc: 'Sistem siap berkembang mengikuti lonjakan kebutuhan pengguna.', highlight: 'Skalabilitas Tinggi' },
      ],
    }),
      createPipelineSlide('mkt_creat__s40', PALETTES.cyberDark, {
      title: 'Alur Proses & Arsitektur Kerja',
      steps: [
        { step: '1', title: 'Inisiasi & Masukan', desc: 'Pengumpulan data awal dari pengguna secara terstruktur.', techBadge: 'Input Layer' },
        { step: '2', title: 'Pemrosesan Cerdas', desc: 'Eksekusi alur kerja menggunakan logika algoritma mutakhir.', techBadge: 'Core Engine' },
        { step: '3', title: 'Validasi & Verifikasi', desc: 'Pengecekan kualitas untuk memastikan hasil akurat tanpa cacat.', techBadge: 'Quality Check' },
        { step: '4', title: 'Penyampaian Nilai', desc: 'Menghasilkan luaran nyata yang langsung dirasakan manfaatnya.', techBadge: 'Delivery' },
      ],
    }),
      createMetricsSlide('mkt_creat__s41', PALETTES.cyberDark, {
      title: 'Pencapaian Kunci & Metrik Kinerja',
      metrics: [
        { value: '3.8x', label: 'Peningkatan Kecepatan', trend: '+280% Efisiensi', desc: 'Mempersingkat waktu tunggu proses dari hari ke menit.' },
        { value: '99.2%', label: 'Tingkat Kepuasan Pengguna', trend: 'Sangat Puas', desc: 'Berdasarkan umpan balik langsung dari ratusan pengguna aktif.' },
        { value: '-45%', label: 'Penghematan Biaya', trend: 'Investasi Efisien', desc: 'Menekan pemborosan modal operasional secara konsisten.' },
      ],
    }),
      createComparisonSlide('mkt_creat__s42', PALETTES.cyberDark, {
        title: 'Perbandingan: Metode Lama vs Pendekatan Baru',
        leftTitle: 'Pendekatan Tradisional',
        leftPoints: ['Proses lambat dan memakan banyak waktu tenaga kerja.', 'Rentan terhadap kesalahan manusia (human error).', 'Biaya pemeliharaan yang terus meningkat dari waktu ke waktu.'],
        rightTitle: 'Solusi Modern Komunitas',
        rightPoints: ['Proses instan otomatis dengan akurasi terjamin tinggi.', 'Tampilan ramah pengguna yang mudah dipelajari seketika.', 'Penghematan biaya signifikan dengan fleksibilitas jangka panjang.'],
      }),
      createTimelineSlide('mkt_creat__s43', PALETTES.cyberDark, {
        title: 'Peta Jalan Pelaksanaan & Milestone',
        phases: [
          { phase: 'Tahap 1', period: 'Bulan 1', title: 'Persiapan & Pengujian Awal', deliverables: 'Uji purwarupa dan verifikasi spesifikasi kebutuhan.', status: 'Selesai' },
          { phase: 'Tahap 2', period: 'Bulan 2', title: 'Peluncuran Terbatas (Pilot)', deliverables: 'Penerapan pada kelompok pengguna pertama dengan pendampingan.', status: 'Berjalan' },
          { phase: 'Tahap 3', period: 'Bulan 3', title: 'Ekspansi Skala Penuh', deliverables: 'Peluncuran resmi ke seluruh ekosistem komunitas.', status: 'Direncanakan' },
        ],
      }),
      createTeamSlide('mkt_creat__s44', PALETTES.cyberDark, {
        title: 'Tim Kreator & Kontributor',
        members: [
          { name: "Mateo Silva", role: 'Lead Template Designer', background: 'Desainer berpengalaman dengan ribuan karya di marketplace.', tag: 'Kreator Utama' },
          { name: 'Riko Santoso', role: 'Technical Contributor', background: 'Spesialis optimalisasi tata letak kanvas dan tipografi.', tag: 'Kontributor' },
          { name: 'Sarah Jessica', role: 'UX Consultant', background: 'Konsultan kegunaan antarmuka pengguna bersertifikasi.', tag: 'Konsultan UX' },
        ],
      }),
      createQuoteSlide('mkt_creat__s45', PALETTES.cyberDark, {
        quote: 'Template ini dirancang untuk kemudahan adaptasi penuh. Pengguna cukup mengganti teks dan warna untuk mendapatkan presentasi kelas dunia.',
        author: "Mateo Silva",
        role: 'Desainer Komunitas',
        company: 'DesignFlow Community Marketplace',
        metricHighlight: 'Rating 4.9 ★ Terverifikasi',
      }),
      createWireframeSlide('mkt_creat__s46', PALETTES.cyberDark, {
        title: 'Demonstrasi Desain Antarmuka',
        screenTitle: 'App Dashboard',
        sidebarItems: ['Beranda', 'Analisis Data', 'Pengaturan Akun'],
        contentCards: [
          { title: 'Ringkasan Aktivitas Harian', subtitle: 'Statistik transaksi dan pertumbuhan pengguna real-time.', metric: '+34%' },
          { title: 'Status Integrasi Sistem', subtitle: 'Seluruh layanan terhubung aman dengan enkripsi data penuh.' },
        ],
      }),
      createFinancialSlide('mkt_creat__s47', PALETTES.cyberDark, {
        title: 'Proyeksi Pertumbuhan & Anggaran',
        cards: [
          { title: 'Estimasi Nilai Manfaat', mainStat: '$120k', subStat: 'Penghematan Tahunan', desc: 'Optimalisasi alur kerja memangkas biaya tidak perlu.' },
          { title: 'Tingkat Imbal Hasil', mainStat: '3.4x', subStat: 'ROI Positif', desc: 'Investasi kembali dalam waktu kurang dari 6 bulan pemakaian.' },
          { title: 'Efisiensi Waktu Kerja', mainStat: '14 Jam', subStat: 'Hemat per Karyawan/Minggu', desc: 'Memberi ruang bagi staf untuk fokus pada inovasi bernilai tinggi.' },
        ],
      }),
      createClosingSlide('mkt_creat__s48', PALETTES.cyberDark, {
        title: 'Terima Kasih Telah Menggunakan Template Ini',
        message: 'Dibuat dengan penuh dedikasi oleh kreator komunitas. Beri ulasan bintang lima dan bagikan kepada rekan Anda jika template ini bermanfaat.',
        contact: {
          email: 'creator@designflow-community.io',
          website: 'https://designflow.io/templates/' + "mkt_creat_creative_agency_pitch",
        },
      })
    ],
  },
  {
    id: "mkt_creat_masterclass_visual_story",
    name: "Visual Storytelling Masterclass",
    category: 'slide',
    description: "Materi workshop 20 slide teknik visual storytelling: busur dramatis 3 babak, hierarki slide, dan olah panggung.",
    icon: "BookOpen",
    badge: "20 Slide • Masterclass",
    author: "Camille Laurent",
    downloads: 2420,
    slides: [
      createCoverSlide('mkt_creat__s49', PALETTES.amberWarmth, {
        kicker: "Masterclass Workshop Series",
        title: "The Art of Visual Storytelling",
        subtitle: "Workshop intensif merancang presentasi yang memikat hati audiens dan memenangkan pendanaan",
        author: "Camille Laurent",
        institutionOrRole: "Kontributor Komunitas DesignFlow",
        badgeText: "20 Slide • Masterclass",
      }),
      createAgendaSlide('mkt_creat__s50', PALETTES.amberWarmth, {
        title: 'Ikhtisar & Struktur Presentasi',
        items: [
          { number: '01', title: 'Tantangan & Peluang', desc: 'Analisis kondisi lapangan dan kebutuhan esensial.' },
          { number: '02', title: 'Solusi & Fitur Inti', desc: 'Pendekatan terpadu yang memecahkan masalah pengguna.' },
          { number: '03', title: 'Bukti Kinerja & Metrik', desc: 'Pencapaian terukur dan hasil pengujian lapangan.' },
          { number: '04', title: 'Rencana Kerja & Tanya Jawab', desc: 'Jadwal rilis, langkah selanjutnya, dan kontak tindak lanjut.' },
        ],
      }),
      createProblemSlide('mkt_creat__s51', PALETTES.amberWarmth, {
        title: 'Tantangan Utama & Masalah Pengguna',
        leadText: 'Kebutuhan mendesak yang belum terlayani dengan solusi konvensional',
        cards: [
          { tag: 'Kendala 1', title: 'Inefisiensi Operasional', desc: 'Banyak waktu terbuang akibat alur kerja manual yang belum terintegrasi.', metric: 'Inefisiensi 65%' },
          { tag: 'Kendala 2', title: 'Biaya Pengeluaran Tinggi', desc: 'Sistem lama memerlukan biaya pemeliharaan besar tanpa hasil optimal.', metric: 'Biaya Tinggi' },
          { tag: 'Kendala 3', title: 'Pengalaman Pengguna Kaku', desc: 'Pengguna mengeluhkan antarmuka yang membingungkan dan lambat.', metric: 'Drop-off 42%' },
        ],
      }),
      createSolutionSlide('mkt_creat__s52', PALETTES.amberWarmth, {
      title: 'Pilar Solusi & Keunggulan Inovasi',
      leadText: 'Arsitektur modern yang menghadirkan kepraktisan dan kecepatan',
      pillars: [
        { tag: 'Pilar 1', title: 'Otomasi Terintegrasi', desc: 'Menghilangkan tugas repetitif dengan otomatisasi alur kerja cerdas.', highlight: '100% Cepat' },
        { tag: 'Pilar 2', title: 'Antarmuka Intuitif', desc: 'Desain bersih dan modern yang nyaman digunakan oleh siapa saja.', highlight: 'Mudah Dipakai' },
        { tag: 'Pilar 3', title: 'Keandalan Skalabilitas', desc: 'Sistem siap berkembang mengikuti lonjakan kebutuhan pengguna.', highlight: 'Skalabilitas Tinggi' },
      ],
    }),
      createPipelineSlide('mkt_creat__s53', PALETTES.amberWarmth, {
      title: 'Alur Proses & Arsitektur Kerja',
      steps: [
        { step: '1', title: 'Inisiasi & Masukan', desc: 'Pengumpulan data awal dari pengguna secara terstruktur.', techBadge: 'Input Layer' },
        { step: '2', title: 'Pemrosesan Cerdas', desc: 'Eksekusi alur kerja menggunakan logika algoritma mutakhir.', techBadge: 'Core Engine' },
        { step: '3', title: 'Validasi & Verifikasi', desc: 'Pengecekan kualitas untuk memastikan hasil akurat tanpa cacat.', techBadge: 'Quality Check' },
        { step: '4', title: 'Penyampaian Nilai', desc: 'Menghasilkan luaran nyata yang langsung dirasakan manfaatnya.', techBadge: 'Delivery' },
      ],
    }),
      createMetricsSlide('mkt_creat__s54', PALETTES.amberWarmth, {
      title: 'Pencapaian Kunci & Metrik Kinerja',
      metrics: [
        { value: '3.8x', label: 'Peningkatan Kecepatan', trend: '+280% Efisiensi', desc: 'Mempersingkat waktu tunggu proses dari hari ke menit.' },
        { value: '99.2%', label: 'Tingkat Kepuasan Pengguna', trend: 'Sangat Puas', desc: 'Berdasarkan umpan balik langsung dari ratusan pengguna aktif.' },
        { value: '-45%', label: 'Penghematan Biaya', trend: 'Investasi Efisien', desc: 'Menekan pemborosan modal operasional secara konsisten.' },
      ],
    }),
      createComparisonSlide('mkt_creat__s55', PALETTES.amberWarmth, {
        title: 'Perbandingan: Metode Lama vs Pendekatan Baru',
        leftTitle: 'Pendekatan Tradisional',
        leftPoints: ['Proses lambat dan memakan banyak waktu tenaga kerja.', 'Rentan terhadap kesalahan manusia (human error).', 'Biaya pemeliharaan yang terus meningkat dari waktu ke waktu.'],
        rightTitle: 'Solusi Modern Komunitas',
        rightPoints: ['Proses instan otomatis dengan akurasi terjamin tinggi.', 'Tampilan ramah pengguna yang mudah dipelajari seketika.', 'Penghematan biaya signifikan dengan fleksibilitas jangka panjang.'],
      }),
      createTimelineSlide('mkt_creat__s56', PALETTES.amberWarmth, {
        title: 'Peta Jalan Pelaksanaan & Milestone',
        phases: [
          { phase: 'Tahap 1', period: 'Bulan 1', title: 'Persiapan & Pengujian Awal', deliverables: 'Uji purwarupa dan verifikasi spesifikasi kebutuhan.', status: 'Selesai' },
          { phase: 'Tahap 2', period: 'Bulan 2', title: 'Peluncuran Terbatas (Pilot)', deliverables: 'Penerapan pada kelompok pengguna pertama dengan pendampingan.', status: 'Berjalan' },
          { phase: 'Tahap 3', period: 'Bulan 3', title: 'Ekspansi Skala Penuh', deliverables: 'Peluncuran resmi ke seluruh ekosistem komunitas.', status: 'Direncanakan' },
        ],
      }),
      createTeamSlide('mkt_creat__s57', PALETTES.amberWarmth, {
        title: 'Tim Kreator & Kontributor',
        members: [
          { name: "Camille Laurent", role: 'Lead Template Designer', background: 'Desainer berpengalaman dengan ribuan karya di marketplace.', tag: 'Kreator Utama' },
          { name: 'Riko Santoso', role: 'Technical Contributor', background: 'Spesialis optimalisasi tata letak kanvas dan tipografi.', tag: 'Kontributor' },
          { name: 'Sarah Jessica', role: 'UX Consultant', background: 'Konsultan kegunaan antarmuka pengguna bersertifikasi.', tag: 'Konsultan UX' },
        ],
      }),
      createQuoteSlide('mkt_creat__s58', PALETTES.amberWarmth, {
        quote: 'Template ini dirancang untuk kemudahan adaptasi penuh. Pengguna cukup mengganti teks dan warna untuk mendapatkan presentasi kelas dunia.',
        author: "Camille Laurent",
        role: 'Desainer Komunitas',
        company: 'DesignFlow Community Marketplace',
        metricHighlight: 'Rating 4.9 ★ Terverifikasi',
      }),
      createWireframeSlide('mkt_creat__s59', PALETTES.amberWarmth, {
        title: 'Demonstrasi Desain Antarmuka',
        screenTitle: 'App Dashboard',
        sidebarItems: ['Beranda', 'Analisis Data', 'Pengaturan Akun'],
        contentCards: [
          { title: 'Ringkasan Aktivitas Harian', subtitle: 'Statistik transaksi dan pertumbuhan pengguna real-time.', metric: '+34%' },
          { title: 'Status Integrasi Sistem', subtitle: 'Seluruh layanan terhubung aman dengan enkripsi data penuh.' },
        ],
      }),
      createFinancialSlide('mkt_creat__s60', PALETTES.amberWarmth, {
        title: 'Proyeksi Pertumbuhan & Anggaran',
        cards: [
          { title: 'Estimasi Nilai Manfaat', mainStat: '$120k', subStat: 'Penghematan Tahunan', desc: 'Optimalisasi alur kerja memangkas biaya tidak perlu.' },
          { title: 'Tingkat Imbal Hasil', mainStat: '3.4x', subStat: 'ROI Positif', desc: 'Investasi kembali dalam waktu kurang dari 6 bulan pemakaian.' },
          { title: 'Efisiensi Waktu Kerja', mainStat: '14 Jam', subStat: 'Hemat per Karyawan/Minggu', desc: 'Memberi ruang bagi staf untuk fokus pada inovasi bernilai tinggi.' },
        ],
      }),
      createProblemSlide('mkt_creat__s61', PALETTES.amberWarmth, {
        title: 'Manajemen Risiko & Keamanan',
        leadText: 'Langkah preventif untuk menjaga keandalan operasional setiap saat',
        cards: [
          { tag: 'Keamanan', title: 'Perlindungan Enkripsi Teruji', desc: 'Data terlindungi dengan standar enkripsi militer AES-256.', metric: 'AES-256' },
          { tag: 'Cadangan', title: 'Pencadangan Otomatis Cloud', desc: 'Pemulihan data instan jika terjadi gangguan tak terduga.', metric: 'Backup 100%' },
          { tag: 'Dukungan', title: 'Dukungan Komunitas 24/7', desc: 'Panduan lengkap dan forum bantuan pengguna yang aktif.', metric: 'Bantuan 24/7' },
        ],
      }),
      createSolutionSlide('mkt_creat__s62', PALETTES.amberWarmth, {
        title: 'Rencana Pengembangan Versi Selanjutnya',
        leadText: 'Inovasi berkelanjutan yang akan dihadirkan dalam pembaruan berikutnya',
        pillars: [
          { tag: 'Fitur Baru', title: 'Modul Integrasi AI Cerdas', desc: 'Otomatisasi pengisian konten cerdas langsung di dalam slide.', highlight: 'AI-Powered' },
          { tag: 'Kolaborasi', title: 'Penyuntingan Bersama Real-Time', desc: 'Bekerja bersama rekan tim secara langsung di satu kanvas.', highlight: 'Live Collab' },
          { tag: 'Tema Luas', title: 'Koleksi 20 Palet Warna Baru', desc: 'Menyesuaikan tampilan dengan identitas merek dalam satu klik.', highlight: '20 Tema Siap Pakai' },
        ],
      }),
      createMetricsSlide('mkt_creat__s63', PALETTES.amberWarmth, {
        title: 'Evaluasi Dampak Menyeluruh',
        metrics: [
          { value: '100%', label: 'Kesesuaian Standar Desain', trend: 'Presisi', desc: 'Seluruh komponen proporsional dan responsif di semua resolusi layar.' },
          { value: '4.9/5', label: 'Skor Penilaian Komunitas', trend: 'Rekomendasi Utama', desc: 'Berdasarkan ulasan ratusan pengguna yang telah mengunduh.' },
          { value: '0 Error', label: 'Bebas Kendala Teknis', trend: 'Kualitas Teruji', desc: 'Telah melalui proses kurasi ketat sebelum dipublikasikan.' },
        ],
      }),
      createPipelineSlide('mkt_creat__s64', PALETTES.amberWarmth, {
        title: 'Standar Prosedur Pemeliharaan',
        steps: [
          { step: 'A', title: 'Pemeriksaan Rutin', desc: 'Audit berkala untuk memastikan seluruh link aset tetap aktif.', techBadge: 'Audit Bulanan' },
          { step: 'B', title: 'Pembaruan Komponen', desc: 'Penyempurnaan elemen grafis mengikuti tren desain terkini.', techBadge: 'Update Rutin' },
          { step: 'C', title: 'Respons Komunitas', desc: 'Menampung saran perbaikan dari para pengguna setia.', techBadge: 'User Feedback' },
          { step: 'D', title: 'Rilis Pembaruan', desc: 'Penerbitan versi baru secara otomatis ke seluruh pengunduh.', techBadge: 'Auto-Update' },
        ],
      }),
      createTimelineSlide('mkt_creat__s17', PALETTES.amberWarmth, {
        title: 'Peta Jalan Multi-Tahun',
        phases: [
          { phase: 'Tahun 1', period: 'Dasar', title: 'Rilis Versi Inti & Stabilitas', deliverables: 'Peluncuran modul dasar dan pembentukan basis pengguna.', status: 'Selesai' },
          { phase: 'Tahun 2', period: 'Pengembangan', title: 'Ekspansi Fitur Komprehensif', deliverables: 'Penambahan pustaka komponen lanjutan dan integrasi cloud.', status: 'Berjalan' },
          { phase: 'Tahun 3', period: 'Ekosistem', title: 'Ekosistem Plugin & API', deliverables: 'Membuka akses bagi developer pihak ketiga untuk berkontribusi.', status: 'Direncanakan' },
        ],
      }),
      createComparisonSlide('mkt_creat__s65', PALETTES.amberWarmth, {
        title: 'Evolusi Produk Lintas Waktu',
        leftTitle: 'Versi Awal (v1.0)',
        leftPoints: ['Hanya memiliki template dasar 3 slide sederhana.', 'Kustomisasi warna terbatas pada 2 pilihan tema saja.', 'Belum mendukung komponen interaktif modern.'],
        rightTitle: 'Versi Mutakhir (v3.0)',
        rightPoints: ['Memiliki 20 slide lengkap dengan visual kelas dunia.', 'Mendukung puluhan palet warna profesional dan tipografi indah.', 'Dilengkapi komponen diagram, tabel, dan grafik terintegrasi.'],
      }),
      createFinancialSlide('mkt_creat__s19', PALETTES.amberWarmth, {
        title: 'Analisis Efisiensi Nilai',
        cards: [
          { title: 'Waktu Mendesain', mainStat: '90%', subStat: 'Lebih Cepat', desc: 'User tinggal mengganti teks tanpa perlu menyusun desain dari nol.' },
          { title: 'Kualitas Visual', mainStat: '10x', subStat: 'Lebih Profesional', desc: 'Menghadirkan standar visual agensi papan atas dalam genggaman Anda.' },
          { title: 'Tingkat Konversi', mainStat: '3.5x', subStat: 'Keberhasilan Pitch', desc: 'Meningkatkan peluang memenangkan proyek dan pendanaan bisnis.' },
        ],
      }),
      createClosingSlide('mkt_creat__s20', PALETTES.amberWarmth, {
        title: 'Terima Kasih Telah Menggunakan Template Ini',
        message: 'Dibuat dengan penuh dedikasi oleh kreator komunitas. Beri ulasan bintang lima dan bagikan kepada rekan Anda jika template ini bermanfaat.',
        contact: {
          email: 'creator@designflow-community.io',
          website: 'https://designflow.io/templates/' + "mkt_creat_masterclass_visual_story",
        },
      })
    ],
  },
  {
    id: "mkt_creat_fashion_slow_couture",
    name: "Sustainable Fashion Editorial Lookbook",
    category: 'slide',
    description: "Editorial lookbook mode mewah ramah lingkungan: kain tenun sutra alami, pewarna nabati, dan siluet abadi.",
    icon: "Package",
    badge: "8 Slide • Fashion Editorial",
    author: "Oliver Strand",
    downloads: 1190,
    slides: [
      createCoverSlide('mkt_creat__s66', PALETTES.editorialLight, {
        kicker: "Autumn / Winter Editorial Lookbook",
        title: "Tenun Hening: Busana Lestari Nusantara",
        subtitle: "Koleksi busana serat alami sutra liar Flores dengan pewarna nabati ramah lingkungan",
        author: "Oliver Strand",
        institutionOrRole: "Kontributor Komunitas DesignFlow",
        badgeText: "8 Slide • Fashion Editorial",
      }),
      createAgendaSlide('mkt_creat__s67', PALETTES.editorialLight, {
        title: 'Ikhtisar & Struktur Presentasi',
        items: [
          { number: '01', title: 'Tantangan & Peluang', desc: 'Analisis kondisi lapangan dan kebutuhan esensial.' },
          { number: '02', title: 'Solusi & Fitur Inti', desc: 'Pendekatan terpadu yang memecahkan masalah pengguna.' },
          { number: '03', title: 'Bukti Kinerja & Metrik', desc: 'Pencapaian terukur dan hasil pengujian lapangan.' },
          { number: '04', title: 'Rencana Kerja & Tanya Jawab', desc: 'Jadwal rilis, langkah selanjutnya, dan kontak tindak lanjut.' },
        ],
      }),
      createProblemSlide('mkt_creat__s68', PALETTES.editorialLight, {
        title: 'Tantangan Utama & Masalah Pengguna',
        leadText: 'Kebutuhan mendesak yang belum terlayani dengan solusi konvensional',
        cards: [
          { tag: 'Kendala 1', title: 'Inefisiensi Operasional', desc: 'Banyak waktu terbuang akibat alur kerja manual yang belum terintegrasi.', metric: 'Inefisiensi 65%' },
          { tag: 'Kendala 2', title: 'Biaya Pengeluaran Tinggi', desc: 'Sistem lama memerlukan biaya pemeliharaan besar tanpa hasil optimal.', metric: 'Biaya Tinggi' },
          { tag: 'Kendala 3', title: 'Pengalaman Pengguna Kaku', desc: 'Pengguna mengeluhkan antarmuka yang membingungkan dan lambat.', metric: 'Drop-off 42%' },
        ],
      }),
      createSolutionSlide('mkt_creat__s69', PALETTES.editorialLight, {
      title: 'Pilar Solusi & Keunggulan Inovasi',
      leadText: 'Arsitektur modern yang menghadirkan kepraktisan dan kecepatan',
      pillars: [
        { tag: 'Pilar 1', title: 'Otomasi Terintegrasi', desc: 'Menghilangkan tugas repetitif dengan otomatisasi alur kerja cerdas.', highlight: '100% Cepat' },
        { tag: 'Pilar 2', title: 'Antarmuka Intuitif', desc: 'Desain bersih dan modern yang nyaman digunakan oleh siapa saja.', highlight: 'Mudah Dipakai' },
        { tag: 'Pilar 3', title: 'Keandalan Skalabilitas', desc: 'Sistem siap berkembang mengikuti lonjakan kebutuhan pengguna.', highlight: 'Skalabilitas Tinggi' },
      ],
    }),
      createPipelineSlide('mkt_creat__s70', PALETTES.editorialLight, {
      title: 'Alur Proses & Arsitektur Kerja',
      steps: [
        { step: '1', title: 'Inisiasi & Masukan', desc: 'Pengumpulan data awal dari pengguna secara terstruktur.', techBadge: 'Input Layer' },
        { step: '2', title: 'Pemrosesan Cerdas', desc: 'Eksekusi alur kerja menggunakan logika algoritma mutakhir.', techBadge: 'Core Engine' },
        { step: '3', title: 'Validasi & Verifikasi', desc: 'Pengecekan kualitas untuk memastikan hasil akurat tanpa cacat.', techBadge: 'Quality Check' },
        { step: '4', title: 'Penyampaian Nilai', desc: 'Menghasilkan luaran nyata yang langsung dirasakan manfaatnya.', techBadge: 'Delivery' },
      ],
    }),
      createMetricsSlide('mkt_creat__s71', PALETTES.editorialLight, {
      title: 'Pencapaian Kunci & Metrik Kinerja',
      metrics: [
        { value: '3.8x', label: 'Peningkatan Kecepatan', trend: '+280% Efisiensi', desc: 'Mempersingkat waktu tunggu proses dari hari ke menit.' },
        { value: '99.2%', label: 'Tingkat Kepuasan Pengguna', trend: 'Sangat Puas', desc: 'Berdasarkan umpan balik langsung dari ratusan pengguna aktif.' },
        { value: '-45%', label: 'Penghematan Biaya', trend: 'Investasi Efisien', desc: 'Menekan pemborosan modal operasional secara konsisten.' },
      ],
    }),
      createComparisonSlide('mkt_creat__s72', PALETTES.editorialLight, {
        title: 'Perbandingan: Metode Lama vs Pendekatan Baru',
        leftTitle: 'Pendekatan Tradisional',
        leftPoints: ['Proses lambat dan memakan banyak waktu tenaga kerja.', 'Rentan terhadap kesalahan manusia (human error).', 'Biaya pemeliharaan yang terus meningkat dari waktu ke waktu.'],
        rightTitle: 'Solusi Modern Komunitas',
        rightPoints: ['Proses instan otomatis dengan akurasi terjamin tinggi.', 'Tampilan ramah pengguna yang mudah dipelajari seketika.', 'Penghematan biaya signifikan dengan fleksibilitas jangka panjang.'],
      }),
      createTimelineSlide('mkt_creat__s73', PALETTES.editorialLight, {
        title: 'Peta Jalan Pelaksanaan & Milestone',
        phases: [
          { phase: 'Tahap 1', period: 'Bulan 1', title: 'Persiapan & Pengujian Awal', deliverables: 'Uji purwarupa dan verifikasi spesifikasi kebutuhan.', status: 'Selesai' },
          { phase: 'Tahap 2', period: 'Bulan 2', title: 'Peluncuran Terbatas (Pilot)', deliverables: 'Penerapan pada kelompok pengguna pertama dengan pendampingan.', status: 'Berjalan' },
          { phase: 'Tahap 3', period: 'Bulan 3', title: 'Ekspansi Skala Penuh', deliverables: 'Peluncuran resmi ke seluruh ekosistem komunitas.', status: 'Direncanakan' },
        ],
      }),
      createClosingSlide('mkt_creat__s74', PALETTES.editorialLight, {
        title: 'Terima Kasih Telah Menggunakan Template Ini',
        message: 'Dibuat dengan penuh dedikasi oleh kreator komunitas. Beri ulasan bintang lima dan bagikan kepada rekan Anda jika template ini bermanfaat.',
        contact: {
          email: 'creator@designflow-community.io',
          website: 'https://designflow.io/templates/' + "mkt_creat_fashion_slow_couture",
        },
      })
    ],
  },
  {
    id: "mkt_creat_cinematic_film_deck",
    name: "Cinematic Feature Film Pitch Deck",
    category: 'slide',
    description: "Pitch deck perfilman sinematik: logline, sinopsis, moodboard pencahayaan, profil pemeran, dan proyeksi festival.",
    icon: "Film",
    badge: "15 Slide • Pitch Deck Film",
    author: "Amara Okafor",
    downloads: 1350,
    slides: [
      createCoverSlide('mkt_creat__s75', PALETTES.cyberDark, {
        kicker: "Feature Film Production Pitch",
        title: "Kabut Lembah Sunyi: Thriller Neo-Noir",
        subtitle: "Kisah penyelidikan detektif mengungkap misteri hilangnya penjaga danau di puncak kawah",
        author: "Amara Okafor",
        institutionOrRole: "Kontributor Komunitas DesignFlow",
        badgeText: "15 Slide • Pitch Deck Film",
      }),
      createAgendaSlide('mkt_creat__s76', PALETTES.cyberDark, {
        title: 'Ikhtisar & Struktur Presentasi',
        items: [
          { number: '01', title: 'Tantangan & Peluang', desc: 'Analisis kondisi lapangan dan kebutuhan esensial.' },
          { number: '02', title: 'Solusi & Fitur Inti', desc: 'Pendekatan terpadu yang memecahkan masalah pengguna.' },
          { number: '03', title: 'Bukti Kinerja & Metrik', desc: 'Pencapaian terukur dan hasil pengujian lapangan.' },
          { number: '04', title: 'Rencana Kerja & Tanya Jawab', desc: 'Jadwal rilis, langkah selanjutnya, dan kontak tindak lanjut.' },
        ],
      }),
      createProblemSlide('mkt_creat__s77', PALETTES.cyberDark, {
        title: 'Tantangan Utama & Masalah Pengguna',
        leadText: 'Kebutuhan mendesak yang belum terlayani dengan solusi konvensional',
        cards: [
          { tag: 'Kendala 1', title: 'Inefisiensi Operasional', desc: 'Banyak waktu terbuang akibat alur kerja manual yang belum terintegrasi.', metric: 'Inefisiensi 65%' },
          { tag: 'Kendala 2', title: 'Biaya Pengeluaran Tinggi', desc: 'Sistem lama memerlukan biaya pemeliharaan besar tanpa hasil optimal.', metric: 'Biaya Tinggi' },
          { tag: 'Kendala 3', title: 'Pengalaman Pengguna Kaku', desc: 'Pengguna mengeluhkan antarmuka yang membingungkan dan lambat.', metric: 'Drop-off 42%' },
        ],
      }),
      createSolutionSlide('mkt_creat__s78', PALETTES.cyberDark, {
      title: 'Pilar Solusi & Keunggulan Inovasi',
      leadText: 'Arsitektur modern yang menghadirkan kepraktisan dan kecepatan',
      pillars: [
        { tag: 'Pilar 1', title: 'Otomasi Terintegrasi', desc: 'Menghilangkan tugas repetitif dengan otomatisasi alur kerja cerdas.', highlight: '100% Cepat' },
        { tag: 'Pilar 2', title: 'Antarmuka Intuitif', desc: 'Desain bersih dan modern yang nyaman digunakan oleh siapa saja.', highlight: 'Mudah Dipakai' },
        { tag: 'Pilar 3', title: 'Keandalan Skalabilitas', desc: 'Sistem siap berkembang mengikuti lonjakan kebutuhan pengguna.', highlight: 'Skalabilitas Tinggi' },
      ],
    }),
      createPipelineSlide('mkt_creat__s79', PALETTES.cyberDark, {
      title: 'Alur Proses & Arsitektur Kerja',
      steps: [
        { step: '1', title: 'Inisiasi & Masukan', desc: 'Pengumpulan data awal dari pengguna secara terstruktur.', techBadge: 'Input Layer' },
        { step: '2', title: 'Pemrosesan Cerdas', desc: 'Eksekusi alur kerja menggunakan logika algoritma mutakhir.', techBadge: 'Core Engine' },
        { step: '3', title: 'Validasi & Verifikasi', desc: 'Pengecekan kualitas untuk memastikan hasil akurat tanpa cacat.', techBadge: 'Quality Check' },
        { step: '4', title: 'Penyampaian Nilai', desc: 'Menghasilkan luaran nyata yang langsung dirasakan manfaatnya.', techBadge: 'Delivery' },
      ],
    }),
      createMetricsSlide('mkt_creat__s80', PALETTES.cyberDark, {
      title: 'Pencapaian Kunci & Metrik Kinerja',
      metrics: [
        { value: '3.8x', label: 'Peningkatan Kecepatan', trend: '+280% Efisiensi', desc: 'Mempersingkat waktu tunggu proses dari hari ke menit.' },
        { value: '99.2%', label: 'Tingkat Kepuasan Pengguna', trend: 'Sangat Puas', desc: 'Berdasarkan umpan balik langsung dari ratusan pengguna aktif.' },
        { value: '-45%', label: 'Penghematan Biaya', trend: 'Investasi Efisien', desc: 'Menekan pemborosan modal operasional secara konsisten.' },
      ],
    }),
      createComparisonSlide('mkt_creat__s81', PALETTES.cyberDark, {
        title: 'Perbandingan: Metode Lama vs Pendekatan Baru',
        leftTitle: 'Pendekatan Tradisional',
        leftPoints: ['Proses lambat dan memakan banyak waktu tenaga kerja.', 'Rentan terhadap kesalahan manusia (human error).', 'Biaya pemeliharaan yang terus meningkat dari waktu ke waktu.'],
        rightTitle: 'Solusi Modern Komunitas',
        rightPoints: ['Proses instan otomatis dengan akurasi terjamin tinggi.', 'Tampilan ramah pengguna yang mudah dipelajari seketika.', 'Penghematan biaya signifikan dengan fleksibilitas jangka panjang.'],
      }),
      createTimelineSlide('mkt_creat__s82', PALETTES.cyberDark, {
        title: 'Peta Jalan Pelaksanaan & Milestone',
        phases: [
          { phase: 'Tahap 1', period: 'Bulan 1', title: 'Persiapan & Pengujian Awal', deliverables: 'Uji purwarupa dan verifikasi spesifikasi kebutuhan.', status: 'Selesai' },
          { phase: 'Tahap 2', period: 'Bulan 2', title: 'Peluncuran Terbatas (Pilot)', deliverables: 'Penerapan pada kelompok pengguna pertama dengan pendampingan.', status: 'Berjalan' },
          { phase: 'Tahap 3', period: 'Bulan 3', title: 'Ekspansi Skala Penuh', deliverables: 'Peluncuran resmi ke seluruh ekosistem komunitas.', status: 'Direncanakan' },
        ],
      }),
      createTeamSlide('mkt_creat__s83', PALETTES.cyberDark, {
        title: 'Tim Kreator & Kontributor',
        members: [
          { name: "Amara Okafor", role: 'Lead Template Designer', background: 'Desainer berpengalaman dengan ribuan karya di marketplace.', tag: 'Kreator Utama' },
          { name: 'Riko Santoso', role: 'Technical Contributor', background: 'Spesialis optimalisasi tata letak kanvas dan tipografi.', tag: 'Kontributor' },
          { name: 'Sarah Jessica', role: 'UX Consultant', background: 'Konsultan kegunaan antarmuka pengguna bersertifikasi.', tag: 'Konsultan UX' },
        ],
      }),
      createQuoteSlide('mkt_creat__s84', PALETTES.cyberDark, {
        quote: 'Template ini dirancang untuk kemudahan adaptasi penuh. Pengguna cukup mengganti teks dan warna untuk mendapatkan presentasi kelas dunia.',
        author: "Amara Okafor",
        role: 'Desainer Komunitas',
        company: 'DesignFlow Community Marketplace',
        metricHighlight: 'Rating 4.9 ★ Terverifikasi',
      }),
      createWireframeSlide('mkt_creat__s85', PALETTES.cyberDark, {
        title: 'Demonstrasi Desain Antarmuka',
        screenTitle: 'App Dashboard',
        sidebarItems: ['Beranda', 'Analisis Data', 'Pengaturan Akun'],
        contentCards: [
          { title: 'Ringkasan Aktivitas Harian', subtitle: 'Statistik transaksi dan pertumbuhan pengguna real-time.', metric: '+34%' },
          { title: 'Status Integrasi Sistem', subtitle: 'Seluruh layanan terhubung aman dengan enkripsi data penuh.' },
        ],
      }),
      createFinancialSlide('mkt_creat__s86', PALETTES.cyberDark, {
        title: 'Proyeksi Pertumbuhan & Anggaran',
        cards: [
          { title: 'Estimasi Nilai Manfaat', mainStat: '$120k', subStat: 'Penghematan Tahunan', desc: 'Optimalisasi alur kerja memangkas biaya tidak perlu.' },
          { title: 'Tingkat Imbal Hasil', mainStat: '3.4x', subStat: 'ROI Positif', desc: 'Investasi kembali dalam waktu kurang dari 6 bulan pemakaian.' },
          { title: 'Efisiensi Waktu Kerja', mainStat: '14 Jam', subStat: 'Hemat per Karyawan/Minggu', desc: 'Memberi ruang bagi staf untuk fokus pada inovasi bernilai tinggi.' },
        ],
      }),
      createProblemSlide('mkt_creat__s87', PALETTES.cyberDark, {
        title: 'Manajemen Risiko & Keamanan',
        leadText: 'Langkah preventif untuk menjaga keandalan operasional setiap saat',
        cards: [
          { tag: 'Keamanan', title: 'Perlindungan Enkripsi Teruji', desc: 'Data terlindungi dengan standar enkripsi militer AES-256.', metric: 'AES-256' },
          { tag: 'Cadangan', title: 'Pencadangan Otomatis Cloud', desc: 'Pemulihan data instan jika terjadi gangguan tak terduga.', metric: 'Backup 100%' },
          { tag: 'Dukungan', title: 'Dukungan Komunitas 24/7', desc: 'Panduan lengkap dan forum bantuan pengguna yang aktif.', metric: 'Bantuan 24/7' },
        ],
      }),
      createSolutionSlide('mkt_creat__s88', PALETTES.cyberDark, {
        title: 'Rencana Pengembangan Versi Selanjutnya',
        leadText: 'Inovasi berkelanjutan yang akan dihadirkan dalam pembaruan berikutnya',
        pillars: [
          { tag: 'Fitur Baru', title: 'Modul Integrasi AI Cerdas', desc: 'Otomatisasi pengisian konten cerdas langsung di dalam slide.', highlight: 'AI-Powered' },
          { tag: 'Kolaborasi', title: 'Penyuntingan Bersama Real-Time', desc: 'Bekerja bersama rekan tim secara langsung di satu kanvas.', highlight: 'Live Collab' },
          { tag: 'Tema Luas', title: 'Koleksi 20 Palet Warna Baru', desc: 'Menyesuaikan tampilan dengan identitas merek dalam satu klik.', highlight: '20 Tema Siap Pakai' },
        ],
      }),
      createClosingSlide('mkt_creat__s89', PALETTES.cyberDark, {
        title: 'Terima Kasih Telah Menggunakan Template Ini',
        message: 'Dibuat dengan penuh dedikasi oleh kreator komunitas. Beri ulasan bintang lima dan bagikan kepada rekan Anda jika template ini bermanfaat.',
        contact: {
          email: 'creator@designflow-community.io',
          website: 'https://designflow.io/templates/' + "mkt_creat_cinematic_film_deck",
        },
      })
    ],
  },
  {
    id: "mkt_creat_architecture_monograph",
    name: "Tropical Spatial Architecture Monograph",
    category: 'slide',
    description: "Monograf desain arsitektur tropis modern: sirkulasi ventilasi silang alami, material bambu, dan resapan air.",
    icon: "Layers",
    badge: "16 Slide • Arsitektur",
    author: "Freja Lind",
    downloads: 1610,
    slides: [
      createCoverSlide('mkt_creat__s90', PALETTES.cleanMinimalDark, {
        kicker: "Architectural Monograph 2026",
        title: "Rumah Bernapas: Hunian Tropis Sejuk",
        subtitle: "Rekontekstualisasi arsitektur nusantara ramah lingkungan bebas ketergantungan pendingin AC",
        author: "Freja Lind",
        institutionOrRole: "Kontributor Komunitas DesignFlow",
        badgeText: "16 Slide • Arsitektur",
      }),
      createAgendaSlide('mkt_creat__s91', PALETTES.cleanMinimalDark, {
        title: 'Ikhtisar & Struktur Presentasi',
        items: [
          { number: '01', title: 'Tantangan & Peluang', desc: 'Analisis kondisi lapangan dan kebutuhan esensial.' },
          { number: '02', title: 'Solusi & Fitur Inti', desc: 'Pendekatan terpadu yang memecahkan masalah pengguna.' },
          { number: '03', title: 'Bukti Kinerja & Metrik', desc: 'Pencapaian terukur dan hasil pengujian lapangan.' },
          { number: '04', title: 'Rencana Kerja & Tanya Jawab', desc: 'Jadwal rilis, langkah selanjutnya, dan kontak tindak lanjut.' },
        ],
      }),
      createProblemSlide('mkt_creat__s92', PALETTES.cleanMinimalDark, {
        title: 'Tantangan Utama & Masalah Pengguna',
        leadText: 'Kebutuhan mendesak yang belum terlayani dengan solusi konvensional',
        cards: [
          { tag: 'Kendala 1', title: 'Inefisiensi Operasional', desc: 'Banyak waktu terbuang akibat alur kerja manual yang belum terintegrasi.', metric: 'Inefisiensi 65%' },
          { tag: 'Kendala 2', title: 'Biaya Pengeluaran Tinggi', desc: 'Sistem lama memerlukan biaya pemeliharaan besar tanpa hasil optimal.', metric: 'Biaya Tinggi' },
          { tag: 'Kendala 3', title: 'Pengalaman Pengguna Kaku', desc: 'Pengguna mengeluhkan antarmuka yang membingungkan dan lambat.', metric: 'Drop-off 42%' },
        ],
      }),
      createSolutionSlide('mkt_creat__s93', PALETTES.cleanMinimalDark, {
      title: 'Pilar Solusi & Keunggulan Inovasi',
      leadText: 'Arsitektur modern yang menghadirkan kepraktisan dan kecepatan',
      pillars: [
        { tag: 'Pilar 1', title: 'Otomasi Terintegrasi', desc: 'Menghilangkan tugas repetitif dengan otomatisasi alur kerja cerdas.', highlight: '100% Cepat' },
        { tag: 'Pilar 2', title: 'Antarmuka Intuitif', desc: 'Desain bersih dan modern yang nyaman digunakan oleh siapa saja.', highlight: 'Mudah Dipakai' },
        { tag: 'Pilar 3', title: 'Keandalan Skalabilitas', desc: 'Sistem siap berkembang mengikuti lonjakan kebutuhan pengguna.', highlight: 'Skalabilitas Tinggi' },
      ],
    }),
      createPipelineSlide('mkt_creat__s94', PALETTES.cleanMinimalDark, {
      title: 'Alur Proses & Arsitektur Kerja',
      steps: [
        { step: '1', title: 'Inisiasi & Masukan', desc: 'Pengumpulan data awal dari pengguna secara terstruktur.', techBadge: 'Input Layer' },
        { step: '2', title: 'Pemrosesan Cerdas', desc: 'Eksekusi alur kerja menggunakan logika algoritma mutakhir.', techBadge: 'Core Engine' },
        { step: '3', title: 'Validasi & Verifikasi', desc: 'Pengecekan kualitas untuk memastikan hasil akurat tanpa cacat.', techBadge: 'Quality Check' },
        { step: '4', title: 'Penyampaian Nilai', desc: 'Menghasilkan luaran nyata yang langsung dirasakan manfaatnya.', techBadge: 'Delivery' },
      ],
    }),
      createMetricsSlide('mkt_creat__s95', PALETTES.cleanMinimalDark, {
      title: 'Pencapaian Kunci & Metrik Kinerja',
      metrics: [
        { value: '3.8x', label: 'Peningkatan Kecepatan', trend: '+280% Efisiensi', desc: 'Mempersingkat waktu tunggu proses dari hari ke menit.' },
        { value: '99.2%', label: 'Tingkat Kepuasan Pengguna', trend: 'Sangat Puas', desc: 'Berdasarkan umpan balik langsung dari ratusan pengguna aktif.' },
        { value: '-45%', label: 'Penghematan Biaya', trend: 'Investasi Efisien', desc: 'Menekan pemborosan modal operasional secara konsisten.' },
      ],
    }),
      createComparisonSlide('mkt_creat__s96', PALETTES.cleanMinimalDark, {
        title: 'Perbandingan: Metode Lama vs Pendekatan Baru',
        leftTitle: 'Pendekatan Tradisional',
        leftPoints: ['Proses lambat dan memakan banyak waktu tenaga kerja.', 'Rentan terhadap kesalahan manusia (human error).', 'Biaya pemeliharaan yang terus meningkat dari waktu ke waktu.'],
        rightTitle: 'Solusi Modern Komunitas',
        rightPoints: ['Proses instan otomatis dengan akurasi terjamin tinggi.', 'Tampilan ramah pengguna yang mudah dipelajari seketika.', 'Penghematan biaya signifikan dengan fleksibilitas jangka panjang.'],
      }),
      createTimelineSlide('mkt_creat__s97', PALETTES.cleanMinimalDark, {
        title: 'Peta Jalan Pelaksanaan & Milestone',
        phases: [
          { phase: 'Tahap 1', period: 'Bulan 1', title: 'Persiapan & Pengujian Awal', deliverables: 'Uji purwarupa dan verifikasi spesifikasi kebutuhan.', status: 'Selesai' },
          { phase: 'Tahap 2', period: 'Bulan 2', title: 'Peluncuran Terbatas (Pilot)', deliverables: 'Penerapan pada kelompok pengguna pertama dengan pendampingan.', status: 'Berjalan' },
          { phase: 'Tahap 3', period: 'Bulan 3', title: 'Ekspansi Skala Penuh', deliverables: 'Peluncuran resmi ke seluruh ekosistem komunitas.', status: 'Direncanakan' },
        ],
      }),
      createTeamSlide('mkt_creat__s98', PALETTES.cleanMinimalDark, {
        title: 'Tim Kreator & Kontributor',
        members: [
          { name: "Freja Lind", role: 'Lead Template Designer', background: 'Desainer berpengalaman dengan ribuan karya di marketplace.', tag: 'Kreator Utama' },
          { name: 'Riko Santoso', role: 'Technical Contributor', background: 'Spesialis optimalisasi tata letak kanvas dan tipografi.', tag: 'Kontributor' },
          { name: 'Sarah Jessica', role: 'UX Consultant', background: 'Konsultan kegunaan antarmuka pengguna bersertifikasi.', tag: 'Konsultan UX' },
        ],
      }),
      createQuoteSlide('mkt_creat__s99', PALETTES.cleanMinimalDark, {
        quote: 'Template ini dirancang untuk kemudahan adaptasi penuh. Pengguna cukup mengganti teks dan warna untuk mendapatkan presentasi kelas dunia.',
        author: "Freja Lind",
        role: 'Desainer Komunitas',
        company: 'DesignFlow Community Marketplace',
        metricHighlight: 'Rating 4.9 ★ Terverifikasi',
      }),
      createWireframeSlide('mkt_creat__s100', PALETTES.cleanMinimalDark, {
        title: 'Demonstrasi Desain Antarmuka',
        screenTitle: 'App Dashboard',
        sidebarItems: ['Beranda', 'Analisis Data', 'Pengaturan Akun'],
        contentCards: [
          { title: 'Ringkasan Aktivitas Harian', subtitle: 'Statistik transaksi dan pertumbuhan pengguna real-time.', metric: '+34%' },
          { title: 'Status Integrasi Sistem', subtitle: 'Seluruh layanan terhubung aman dengan enkripsi data penuh.' },
        ],
      }),
      createFinancialSlide('mkt_creat__s101', PALETTES.cleanMinimalDark, {
        title: 'Proyeksi Pertumbuhan & Anggaran',
        cards: [
          { title: 'Estimasi Nilai Manfaat', mainStat: '$120k', subStat: 'Penghematan Tahunan', desc: 'Optimalisasi alur kerja memangkas biaya tidak perlu.' },
          { title: 'Tingkat Imbal Hasil', mainStat: '3.4x', subStat: 'ROI Positif', desc: 'Investasi kembali dalam waktu kurang dari 6 bulan pemakaian.' },
          { title: 'Efisiensi Waktu Kerja', mainStat: '14 Jam', subStat: 'Hemat per Karyawan/Minggu', desc: 'Memberi ruang bagi staf untuk fokus pada inovasi bernilai tinggi.' },
        ],
      }),
      createProblemSlide('mkt_creat__s102', PALETTES.cleanMinimalDark, {
        title: 'Manajemen Risiko & Keamanan',
        leadText: 'Langkah preventif untuk menjaga keandalan operasional setiap saat',
        cards: [
          { tag: 'Keamanan', title: 'Perlindungan Enkripsi Teruji', desc: 'Data terlindungi dengan standar enkripsi militer AES-256.', metric: 'AES-256' },
          { tag: 'Cadangan', title: 'Pencadangan Otomatis Cloud', desc: 'Pemulihan data instan jika terjadi gangguan tak terduga.', metric: 'Backup 100%' },
          { tag: 'Dukungan', title: 'Dukungan Komunitas 24/7', desc: 'Panduan lengkap dan forum bantuan pengguna yang aktif.', metric: 'Bantuan 24/7' },
        ],
      }),
      createSolutionSlide('mkt_creat__s103', PALETTES.cleanMinimalDark, {
        title: 'Rencana Pengembangan Versi Selanjutnya',
        leadText: 'Inovasi berkelanjutan yang akan dihadirkan dalam pembaruan berikutnya',
        pillars: [
          { tag: 'Fitur Baru', title: 'Modul Integrasi AI Cerdas', desc: 'Otomatisasi pengisian konten cerdas langsung di dalam slide.', highlight: 'AI-Powered' },
          { tag: 'Kolaborasi', title: 'Penyuntingan Bersama Real-Time', desc: 'Bekerja bersama rekan tim secara langsung di satu kanvas.', highlight: 'Live Collab' },
          { tag: 'Tema Luas', title: 'Koleksi 20 Palet Warna Baru', desc: 'Menyesuaikan tampilan dengan identitas merek dalam satu klik.', highlight: '20 Tema Siap Pakai' },
        ],
      }),
      createMetricsSlide('mkt_creat__s104', PALETTES.cleanMinimalDark, {
        title: 'Evaluasi Dampak Menyeluruh',
        metrics: [
          { value: '100%', label: 'Kesesuaian Standar Desain', trend: 'Presisi', desc: 'Seluruh komponen proporsional dan responsif di semua resolusi layar.' },
          { value: '4.9/5', label: 'Skor Penilaian Komunitas', trend: 'Rekomendasi Utama', desc: 'Berdasarkan ulasan ratusan pengguna yang telah mengunduh.' },
          { value: '0 Error', label: 'Bebas Kendala Teknis', trend: 'Kualitas Teruji', desc: 'Telah melalui proses kurasi ketat sebelum dipublikasikan.' },
        ],
      }),
      createPipelineSlide('mkt_creat__s105', PALETTES.cleanMinimalDark, {
        title: 'Standar Prosedur Pemeliharaan',
        steps: [
          { step: 'A', title: 'Pemeriksaan Rutin', desc: 'Audit berkala untuk memastikan seluruh link aset tetap aktif.', techBadge: 'Audit Bulanan' },
          { step: 'B', title: 'Pembaruan Komponen', desc: 'Penyempurnaan elemen grafis mengikuti tren desain terkini.', techBadge: 'Update Rutin' },
          { step: 'C', title: 'Respons Komunitas', desc: 'Menampung saran perbaikan dari para pengguna setia.', techBadge: 'User Feedback' },
          { step: 'D', title: 'Rilis Pembaruan', desc: 'Penerbitan versi baru secara otomatis ke seluruh pengunduh.', techBadge: 'Auto-Update' },
        ],
      }),
      createClosingSlide('mkt_creat__s106', PALETTES.cleanMinimalDark, {
        title: 'Terima Kasih Telah Menggunakan Template Ini',
        message: 'Dibuat dengan penuh dedikasi oleh kreator komunitas. Beri ulasan bintang lima dan bagikan kepada rekan Anda jika template ini bermanfaat.',
        contact: {
          email: 'creator@designflow-community.io',
          website: 'https://designflow.io/templates/' + "mkt_creat_architecture_monograph",
        },
      })
    ],
  },
  {
    id: "mkt_creat_music_festival_sponsor",
    name: "Music & Cultural Festival Sponsorship",
    category: 'slide',
    description: "Proposal kemitraan festival musik 3 hari: lineup 60 musisi, demografi 85,000 penonton, dan aktivasi stan sponsor.",
    icon: "Music",
    badge: "10 Slide • Sponsor Festival",
    author: "Zephyr Studio",
    downloads: 1470,
    slides: [
      createCoverSlide('mkt_creat__s107', PALETTES.cyberDark, {
        kicker: "Music Festival Sponsorship Proposal",
        title: "Irama Nusantara Fest: Musik & Budaya",
        subtitle: "Menghubungkan merek Anda dengan puluhan ribu penikmat musik lintas generasi dalam 3 hari pesta seni",
        author: "Zephyr Studio",
        institutionOrRole: "Kontributor Komunitas DesignFlow",
        badgeText: "10 Slide • Sponsor Festival",
      }),
      createAgendaSlide('mkt_creat__s108', PALETTES.cyberDark, {
        title: 'Ikhtisar & Struktur Presentasi',
        items: [
          { number: '01', title: 'Tantangan & Peluang', desc: 'Analisis kondisi lapangan dan kebutuhan esensial.' },
          { number: '02', title: 'Solusi & Fitur Inti', desc: 'Pendekatan terpadu yang memecahkan masalah pengguna.' },
          { number: '03', title: 'Bukti Kinerja & Metrik', desc: 'Pencapaian terukur dan hasil pengujian lapangan.' },
          { number: '04', title: 'Rencana Kerja & Tanya Jawab', desc: 'Jadwal rilis, langkah selanjutnya, dan kontak tindak lanjut.' },
        ],
      }),
      createProblemSlide('mkt_creat__s109', PALETTES.cyberDark, {
        title: 'Tantangan Utama & Masalah Pengguna',
        leadText: 'Kebutuhan mendesak yang belum terlayani dengan solusi konvensional',
        cards: [
          { tag: 'Kendala 1', title: 'Inefisiensi Operasional', desc: 'Banyak waktu terbuang akibat alur kerja manual yang belum terintegrasi.', metric: 'Inefisiensi 65%' },
          { tag: 'Kendala 2', title: 'Biaya Pengeluaran Tinggi', desc: 'Sistem lama memerlukan biaya pemeliharaan besar tanpa hasil optimal.', metric: 'Biaya Tinggi' },
          { tag: 'Kendala 3', title: 'Pengalaman Pengguna Kaku', desc: 'Pengguna mengeluhkan antarmuka yang membingungkan dan lambat.', metric: 'Drop-off 42%' },
        ],
      }),
      createSolutionSlide('mkt_creat__s110', PALETTES.cyberDark, {
      title: 'Pilar Solusi & Keunggulan Inovasi',
      leadText: 'Arsitektur modern yang menghadirkan kepraktisan dan kecepatan',
      pillars: [
        { tag: 'Pilar 1', title: 'Otomasi Terintegrasi', desc: 'Menghilangkan tugas repetitif dengan otomatisasi alur kerja cerdas.', highlight: '100% Cepat' },
        { tag: 'Pilar 2', title: 'Antarmuka Intuitif', desc: 'Desain bersih dan modern yang nyaman digunakan oleh siapa saja.', highlight: 'Mudah Dipakai' },
        { tag: 'Pilar 3', title: 'Keandalan Skalabilitas', desc: 'Sistem siap berkembang mengikuti lonjakan kebutuhan pengguna.', highlight: 'Skalabilitas Tinggi' },
      ],
    }),
      createPipelineSlide('mkt_creat__s111', PALETTES.cyberDark, {
      title: 'Alur Proses & Arsitektur Kerja',
      steps: [
        { step: '1', title: 'Inisiasi & Masukan', desc: 'Pengumpulan data awal dari pengguna secara terstruktur.', techBadge: 'Input Layer' },
        { step: '2', title: 'Pemrosesan Cerdas', desc: 'Eksekusi alur kerja menggunakan logika algoritma mutakhir.', techBadge: 'Core Engine' },
        { step: '3', title: 'Validasi & Verifikasi', desc: 'Pengecekan kualitas untuk memastikan hasil akurat tanpa cacat.', techBadge: 'Quality Check' },
        { step: '4', title: 'Penyampaian Nilai', desc: 'Menghasilkan luaran nyata yang langsung dirasakan manfaatnya.', techBadge: 'Delivery' },
      ],
    }),
      createMetricsSlide('mkt_creat__s112', PALETTES.cyberDark, {
      title: 'Pencapaian Kunci & Metrik Kinerja',
      metrics: [
        { value: '3.8x', label: 'Peningkatan Kecepatan', trend: '+280% Efisiensi', desc: 'Mempersingkat waktu tunggu proses dari hari ke menit.' },
        { value: '99.2%', label: 'Tingkat Kepuasan Pengguna', trend: 'Sangat Puas', desc: 'Berdasarkan umpan balik langsung dari ratusan pengguna aktif.' },
        { value: '-45%', label: 'Penghematan Biaya', trend: 'Investasi Efisien', desc: 'Menekan pemborosan modal operasional secara konsisten.' },
      ],
    }),
      createComparisonSlide('mkt_creat__s113', PALETTES.cyberDark, {
        title: 'Perbandingan: Metode Lama vs Pendekatan Baru',
        leftTitle: 'Pendekatan Tradisional',
        leftPoints: ['Proses lambat dan memakan banyak waktu tenaga kerja.', 'Rentan terhadap kesalahan manusia (human error).', 'Biaya pemeliharaan yang terus meningkat dari waktu ke waktu.'],
        rightTitle: 'Solusi Modern Komunitas',
        rightPoints: ['Proses instan otomatis dengan akurasi terjamin tinggi.', 'Tampilan ramah pengguna yang mudah dipelajari seketika.', 'Penghematan biaya signifikan dengan fleksibilitas jangka panjang.'],
      }),
      createTimelineSlide('mkt_creat__s114', PALETTES.cyberDark, {
        title: 'Peta Jalan Pelaksanaan & Milestone',
        phases: [
          { phase: 'Tahap 1', period: 'Bulan 1', title: 'Persiapan & Pengujian Awal', deliverables: 'Uji purwarupa dan verifikasi spesifikasi kebutuhan.', status: 'Selesai' },
          { phase: 'Tahap 2', period: 'Bulan 2', title: 'Peluncuran Terbatas (Pilot)', deliverables: 'Penerapan pada kelompok pengguna pertama dengan pendampingan.', status: 'Berjalan' },
          { phase: 'Tahap 3', period: 'Bulan 3', title: 'Ekspansi Skala Penuh', deliverables: 'Peluncuran resmi ke seluruh ekosistem komunitas.', status: 'Direncanakan' },
        ],
      }),
      createTeamSlide('mkt_creat__s115', PALETTES.cyberDark, {
        title: 'Tim Kreator & Kontributor',
        members: [
          { name: "Zephyr Studio", role: 'Lead Template Designer', background: 'Desainer berpengalaman dengan ribuan karya di marketplace.', tag: 'Kreator Utama' },
          { name: 'Riko Santoso', role: 'Technical Contributor', background: 'Spesialis optimalisasi tata letak kanvas dan tipografi.', tag: 'Kontributor' },
          { name: 'Sarah Jessica', role: 'UX Consultant', background: 'Konsultan kegunaan antarmuka pengguna bersertifikasi.', tag: 'Konsultan UX' },
        ],
      }),
      createQuoteSlide('mkt_creat__s116', PALETTES.cyberDark, {
        quote: 'Template ini dirancang untuk kemudahan adaptasi penuh. Pengguna cukup mengganti teks dan warna untuk mendapatkan presentasi kelas dunia.',
        author: "Zephyr Studio",
        role: 'Desainer Komunitas',
        company: 'DesignFlow Community Marketplace',
        metricHighlight: 'Rating 4.9 ★ Terverifikasi',
      }),
      createClosingSlide('mkt_creat__s117', PALETTES.cyberDark, {
        title: 'Terima Kasih Telah Menggunakan Template Ini',
        message: 'Dibuat dengan penuh dedikasi oleh kreator komunitas. Beri ulasan bintang lima dan bagikan kepada rekan Anda jika template ini bermanfaat.',
        contact: {
          email: 'creator@designflow-community.io',
          website: 'https://designflow.io/templates/' + "mkt_creat_music_festival_sponsor",
        },
      })
    ],
  },
  {
    id: "mkt_creat_kinetic_type_exhibit",
    name: "Kinetic Typography Exhibition Catalog",
    category: 'slide',
    description: "Katalog pameran tipografi eksperimental: glif aksara nusantara modern, tipografi kinetik, dan font open-source.",
    icon: "Type",
    badge: "12 Slide • Eksperimen Font",
    author: "Maya Lin",
    downloads: 1720,
    slides: [
      createCoverSlide('mkt_creat__s118', PALETTES.neoBrutalist, {
        kicker: "Typography Exhibition Catalog",
        title: "Aksara Baru: Menafsir Ulang Rupa Huruf",
        subtitle: "Eksperimen visual menggabungkan warisan naskah aksara kuno dengan estetika neo-brutalisme digital",
        author: "Maya Lin",
        institutionOrRole: "Kontributor Komunitas DesignFlow",
        badgeText: "12 Slide • Eksperimen Font",
      }),
      createAgendaSlide('mkt_creat__s119', PALETTES.neoBrutalist, {
        title: 'Ikhtisar & Struktur Presentasi',
        items: [
          { number: '01', title: 'Tantangan & Peluang', desc: 'Analisis kondisi lapangan dan kebutuhan esensial.' },
          { number: '02', title: 'Solusi & Fitur Inti', desc: 'Pendekatan terpadu yang memecahkan masalah pengguna.' },
          { number: '03', title: 'Bukti Kinerja & Metrik', desc: 'Pencapaian terukur dan hasil pengujian lapangan.' },
          { number: '04', title: 'Rencana Kerja & Tanya Jawab', desc: 'Jadwal rilis, langkah selanjutnya, dan kontak tindak lanjut.' },
        ],
      }),
      createProblemSlide('mkt_creat__s120', PALETTES.neoBrutalist, {
        title: 'Tantangan Utama & Masalah Pengguna',
        leadText: 'Kebutuhan mendesak yang belum terlayani dengan solusi konvensional',
        cards: [
          { tag: 'Kendala 1', title: 'Inefisiensi Operasional', desc: 'Banyak waktu terbuang akibat alur kerja manual yang belum terintegrasi.', metric: 'Inefisiensi 65%' },
          { tag: 'Kendala 2', title: 'Biaya Pengeluaran Tinggi', desc: 'Sistem lama memerlukan biaya pemeliharaan besar tanpa hasil optimal.', metric: 'Biaya Tinggi' },
          { tag: 'Kendala 3', title: 'Pengalaman Pengguna Kaku', desc: 'Pengguna mengeluhkan antarmuka yang membingungkan dan lambat.', metric: 'Drop-off 42%' },
        ],
      }),
      createSolutionSlide('mkt_creat__s121', PALETTES.neoBrutalist, {
      title: 'Pilar Solusi & Keunggulan Inovasi',
      leadText: 'Arsitektur modern yang menghadirkan kepraktisan dan kecepatan',
      pillars: [
        { tag: 'Pilar 1', title: 'Otomasi Terintegrasi', desc: 'Menghilangkan tugas repetitif dengan otomatisasi alur kerja cerdas.', highlight: '100% Cepat' },
        { tag: 'Pilar 2', title: 'Antarmuka Intuitif', desc: 'Desain bersih dan modern yang nyaman digunakan oleh siapa saja.', highlight: 'Mudah Dipakai' },
        { tag: 'Pilar 3', title: 'Keandalan Skalabilitas', desc: 'Sistem siap berkembang mengikuti lonjakan kebutuhan pengguna.', highlight: 'Skalabilitas Tinggi' },
      ],
    }),
      createPipelineSlide('mkt_creat__s122', PALETTES.neoBrutalist, {
      title: 'Alur Proses & Arsitektur Kerja',
      steps: [
        { step: '1', title: 'Inisiasi & Masukan', desc: 'Pengumpulan data awal dari pengguna secara terstruktur.', techBadge: 'Input Layer' },
        { step: '2', title: 'Pemrosesan Cerdas', desc: 'Eksekusi alur kerja menggunakan logika algoritma mutakhir.', techBadge: 'Core Engine' },
        { step: '3', title: 'Validasi & Verifikasi', desc: 'Pengecekan kualitas untuk memastikan hasil akurat tanpa cacat.', techBadge: 'Quality Check' },
        { step: '4', title: 'Penyampaian Nilai', desc: 'Menghasilkan luaran nyata yang langsung dirasakan manfaatnya.', techBadge: 'Delivery' },
      ],
    }),
      createMetricsSlide('mkt_creat__s123', PALETTES.neoBrutalist, {
      title: 'Pencapaian Kunci & Metrik Kinerja',
      metrics: [
        { value: '3.8x', label: 'Peningkatan Kecepatan', trend: '+280% Efisiensi', desc: 'Mempersingkat waktu tunggu proses dari hari ke menit.' },
        { value: '99.2%', label: 'Tingkat Kepuasan Pengguna', trend: 'Sangat Puas', desc: 'Berdasarkan umpan balik langsung dari ratusan pengguna aktif.' },
        { value: '-45%', label: 'Penghematan Biaya', trend: 'Investasi Efisien', desc: 'Menekan pemborosan modal operasional secara konsisten.' },
      ],
    }),
      createComparisonSlide('mkt_creat__s124', PALETTES.neoBrutalist, {
        title: 'Perbandingan: Metode Lama vs Pendekatan Baru',
        leftTitle: 'Pendekatan Tradisional',
        leftPoints: ['Proses lambat dan memakan banyak waktu tenaga kerja.', 'Rentan terhadap kesalahan manusia (human error).', 'Biaya pemeliharaan yang terus meningkat dari waktu ke waktu.'],
        rightTitle: 'Solusi Modern Komunitas',
        rightPoints: ['Proses instan otomatis dengan akurasi terjamin tinggi.', 'Tampilan ramah pengguna yang mudah dipelajari seketika.', 'Penghematan biaya signifikan dengan fleksibilitas jangka panjang.'],
      }),
      createTimelineSlide('mkt_creat__s125', PALETTES.neoBrutalist, {
        title: 'Peta Jalan Pelaksanaan & Milestone',
        phases: [
          { phase: 'Tahap 1', period: 'Bulan 1', title: 'Persiapan & Pengujian Awal', deliverables: 'Uji purwarupa dan verifikasi spesifikasi kebutuhan.', status: 'Selesai' },
          { phase: 'Tahap 2', period: 'Bulan 2', title: 'Peluncuran Terbatas (Pilot)', deliverables: 'Penerapan pada kelompok pengguna pertama dengan pendampingan.', status: 'Berjalan' },
          { phase: 'Tahap 3', period: 'Bulan 3', title: 'Ekspansi Skala Penuh', deliverables: 'Peluncuran resmi ke seluruh ekosistem komunitas.', status: 'Direncanakan' },
        ],
      }),
      createTeamSlide('mkt_creat__s126', PALETTES.neoBrutalist, {
        title: 'Tim Kreator & Kontributor',
        members: [
          { name: "Maya Lin", role: 'Lead Template Designer', background: 'Desainer berpengalaman dengan ribuan karya di marketplace.', tag: 'Kreator Utama' },
          { name: 'Riko Santoso', role: 'Technical Contributor', background: 'Spesialis optimalisasi tata letak kanvas dan tipografi.', tag: 'Kontributor' },
          { name: 'Sarah Jessica', role: 'UX Consultant', background: 'Konsultan kegunaan antarmuka pengguna bersertifikasi.', tag: 'Konsultan UX' },
        ],
      }),
      createQuoteSlide('mkt_creat__s127', PALETTES.neoBrutalist, {
        quote: 'Template ini dirancang untuk kemudahan adaptasi penuh. Pengguna cukup mengganti teks dan warna untuk mendapatkan presentasi kelas dunia.',
        author: "Maya Lin",
        role: 'Desainer Komunitas',
        company: 'DesignFlow Community Marketplace',
        metricHighlight: 'Rating 4.9 ★ Terverifikasi',
      }),
      createWireframeSlide('mkt_creat__s128', PALETTES.neoBrutalist, {
        title: 'Demonstrasi Desain Antarmuka',
        screenTitle: 'App Dashboard',
        sidebarItems: ['Beranda', 'Analisis Data', 'Pengaturan Akun'],
        contentCards: [
          { title: 'Ringkasan Aktivitas Harian', subtitle: 'Statistik transaksi dan pertumbuhan pengguna real-time.', metric: '+34%' },
          { title: 'Status Integrasi Sistem', subtitle: 'Seluruh layanan terhubung aman dengan enkripsi data penuh.' },
        ],
      }),
      createFinancialSlide('mkt_creat__s129', PALETTES.neoBrutalist, {
        title: 'Proyeksi Pertumbuhan & Anggaran',
        cards: [
          { title: 'Estimasi Nilai Manfaat', mainStat: '$120k', subStat: 'Penghematan Tahunan', desc: 'Optimalisasi alur kerja memangkas biaya tidak perlu.' },
          { title: 'Tingkat Imbal Hasil', mainStat: '3.4x', subStat: 'ROI Positif', desc: 'Investasi kembali dalam waktu kurang dari 6 bulan pemakaian.' },
          { title: 'Efisiensi Waktu Kerja', mainStat: '14 Jam', subStat: 'Hemat per Karyawan/Minggu', desc: 'Memberi ruang bagi staf untuk fokus pada inovasi bernilai tinggi.' },
        ],
      }),
      createClosingSlide('mkt_creat__s130', PALETTES.neoBrutalist, {
        title: 'Terima Kasih Telah Menggunakan Template Ini',
        message: 'Dibuat dengan penuh dedikasi oleh kreator komunitas. Beri ulasan bintang lima dan bagikan kepada rekan Anda jika template ini bermanfaat.',
        contact: {
          email: 'creator@designflow-community.io',
          website: 'https://designflow.io/templates/' + "mkt_creat_kinetic_type_exhibit",
        },
      })
    ],
  },
  {
    id: "mkt_creat_interactive_art_space",
    name: "Interactive Digital Art Exhibition",
    category: 'slide',
    description: "Konsep kuratorial instalasi seni digital interaktif: sensor detak jantung biometrik dan simulasi partikel galaksi.",
    icon: "Eye",
    badge: "7 Slide • Seni Media Baru",
    author: "Gabriel Dupont",
    downloads: 1050,
    slides: [
      createCoverSlide('mkt_creat__s131', PALETTES.midnightPurple, {
        kicker: "Media Art Curatorial Concept",
        title: "Gema Kosmos: Instalasi Seni Imersif",
        subtitle: "Pengalaman interaktif yang menerjemahkan denyut jantung pengunjung menjadi tarian partikel cahaya semesta",
        author: "Gabriel Dupont",
        institutionOrRole: "Kontributor Komunitas DesignFlow",
        badgeText: "7 Slide • Seni Media Baru",
      }),
      createAgendaSlide('mkt_creat__s132', PALETTES.midnightPurple, {
        title: 'Ikhtisar & Struktur Presentasi',
        items: [
          { number: '01', title: 'Tantangan & Peluang', desc: 'Analisis kondisi lapangan dan kebutuhan esensial.' },
          { number: '02', title: 'Solusi & Fitur Inti', desc: 'Pendekatan terpadu yang memecahkan masalah pengguna.' },
          { number: '03', title: 'Bukti Kinerja & Metrik', desc: 'Pencapaian terukur dan hasil pengujian lapangan.' },
          { number: '04', title: 'Rencana Kerja & Tanya Jawab', desc: 'Jadwal rilis, langkah selanjutnya, dan kontak tindak lanjut.' },
        ],
      }),
      createProblemSlide('mkt_creat__s133', PALETTES.midnightPurple, {
        title: 'Tantangan Utama & Masalah Pengguna',
        leadText: 'Kebutuhan mendesak yang belum terlayani dengan solusi konvensional',
        cards: [
          { tag: 'Kendala 1', title: 'Inefisiensi Operasional', desc: 'Banyak waktu terbuang akibat alur kerja manual yang belum terintegrasi.', metric: 'Inefisiensi 65%' },
          { tag: 'Kendala 2', title: 'Biaya Pengeluaran Tinggi', desc: 'Sistem lama memerlukan biaya pemeliharaan besar tanpa hasil optimal.', metric: 'Biaya Tinggi' },
          { tag: 'Kendala 3', title: 'Pengalaman Pengguna Kaku', desc: 'Pengguna mengeluhkan antarmuka yang membingungkan dan lambat.', metric: 'Drop-off 42%' },
        ],
      }),
      createSolutionSlide('mkt_creat__s134', PALETTES.midnightPurple, {
      title: 'Pilar Solusi & Keunggulan Inovasi',
      leadText: 'Arsitektur modern yang menghadirkan kepraktisan dan kecepatan',
      pillars: [
        { tag: 'Pilar 1', title: 'Otomasi Terintegrasi', desc: 'Menghilangkan tugas repetitif dengan otomatisasi alur kerja cerdas.', highlight: '100% Cepat' },
        { tag: 'Pilar 2', title: 'Antarmuka Intuitif', desc: 'Desain bersih dan modern yang nyaman digunakan oleh siapa saja.', highlight: 'Mudah Dipakai' },
        { tag: 'Pilar 3', title: 'Keandalan Skalabilitas', desc: 'Sistem siap berkembang mengikuti lonjakan kebutuhan pengguna.', highlight: 'Skalabilitas Tinggi' },
      ],
    }),
      createPipelineSlide('mkt_creat__s135', PALETTES.midnightPurple, {
      title: 'Alur Proses & Arsitektur Kerja',
      steps: [
        { step: '1', title: 'Inisiasi & Masukan', desc: 'Pengumpulan data awal dari pengguna secara terstruktur.', techBadge: 'Input Layer' },
        { step: '2', title: 'Pemrosesan Cerdas', desc: 'Eksekusi alur kerja menggunakan logika algoritma mutakhir.', techBadge: 'Core Engine' },
        { step: '3', title: 'Validasi & Verifikasi', desc: 'Pengecekan kualitas untuk memastikan hasil akurat tanpa cacat.', techBadge: 'Quality Check' },
        { step: '4', title: 'Penyampaian Nilai', desc: 'Menghasilkan luaran nyata yang langsung dirasakan manfaatnya.', techBadge: 'Delivery' },
      ],
    }),
      createMetricsSlide('mkt_creat__s136', PALETTES.midnightPurple, {
      title: 'Pencapaian Kunci & Metrik Kinerja',
      metrics: [
        { value: '3.8x', label: 'Peningkatan Kecepatan', trend: '+280% Efisiensi', desc: 'Mempersingkat waktu tunggu proses dari hari ke menit.' },
        { value: '99.2%', label: 'Tingkat Kepuasan Pengguna', trend: 'Sangat Puas', desc: 'Berdasarkan umpan balik langsung dari ratusan pengguna aktif.' },
        { value: '-45%', label: 'Penghematan Biaya', trend: 'Investasi Efisien', desc: 'Menekan pemborosan modal operasional secara konsisten.' },
      ],
    }),
      createComparisonSlide('mkt_creat__s137', PALETTES.midnightPurple, {
        title: 'Perbandingan: Metode Lama vs Pendekatan Baru',
        leftTitle: 'Pendekatan Tradisional',
        leftPoints: ['Proses lambat dan memakan banyak waktu tenaga kerja.', 'Rentan terhadap kesalahan manusia (human error).', 'Biaya pemeliharaan yang terus meningkat dari waktu ke waktu.'],
        rightTitle: 'Solusi Modern Komunitas',
        rightPoints: ['Proses instan otomatis dengan akurasi terjamin tinggi.', 'Tampilan ramah pengguna yang mudah dipelajari seketika.', 'Penghematan biaya signifikan dengan fleksibilitas jangka panjang.'],
      }),
      createClosingSlide('mkt_creat__s138', PALETTES.midnightPurple, {
        title: 'Terima Kasih Telah Menggunakan Template Ini',
        message: 'Dibuat dengan penuh dedikasi oleh kreator komunitas. Beri ulasan bintang lima dan bagikan kepada rekan Anda jika template ini bermanfaat.',
        contact: {
          email: 'creator@designflow-community.io',
          website: 'https://designflow.io/templates/' + "mkt_creat_interactive_art_space",
        },
      })
    ],
  }
];
