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

export const TECH_STARTUP_TEMPLATES: MarketplaceItem[] = [
  {
    id: "mkt_neomorphic_glass_pitch",
    name: "Neomorphic Glassmorphism Pitch",
    category: 'slide',
    description: "Desain Glassmorphism futuristik untuk startup teknologi AI, cloud, dan web3.",
    icon: "Sparkles",
    badge: "12 Slide • Glass UI",
    author: "Alex Chen",
    downloads: 1420,
    slides: [
      createCoverSlide('mkt_neomor_s1', PALETTES.cyberDark, {
        kicker: "AI & Cloud Pitch Deck",
        title: "NeuroFlow: Real-Time Intelligence for Cloud Workloads",
        subtitle: "Memaksimalkan efisiensi komputasi awan dengan orkestrasi model AI adaptif",
        author: "Alex Chen",
        institutionOrRole: "Kontributor Komunitas DesignFlow",
        badgeText: "12 Slide • Glass UI",
      }),
      createAgendaSlide('mkt_neomor_s2', PALETTES.cyberDark, {
        title: 'Ikhtisar & Struktur Presentasi',
        items: [
          { number: '01', title: 'Tantangan & Peluang', desc: 'Analisis kondisi lapangan dan kebutuhan esensial.' },
          { number: '02', title: 'Solusi & Fitur Inti', desc: 'Pendekatan terpadu yang memecahkan masalah pengguna.' },
          { number: '03', title: 'Bukti Kinerja & Metrik', desc: 'Pencapaian terukur dan hasil pengujian lapangan.' },
          { number: '04', title: 'Rencana Kerja & Tanya Jawab', desc: 'Jadwal rilis, langkah selanjutnya, dan kontak tindak lanjut.' },
        ],
      }),
      createProblemSlide('mkt_neomor_s3', PALETTES.cyberDark, {
        title: 'Tantangan Utama & Masalah Pengguna',
        leadText: 'Kebutuhan mendesak yang belum terlayani dengan solusi konvensional',
        cards: [
          { tag: 'Kendala 1', title: 'Inefisiensi Operasional', desc: 'Banyak waktu terbuang akibat alur kerja manual yang belum terintegrasi.', metric: 'Inefisiensi 65%' },
          { tag: 'Kendala 2', title: 'Biaya Pengeluaran Tinggi', desc: 'Sistem lama memerlukan biaya pemeliharaan besar tanpa hasil optimal.', metric: 'Biaya Tinggi' },
          { tag: 'Kendala 3', title: 'Pengalaman Pengguna Kaku', desc: 'Pengguna mengeluhkan antarmuka yang membingungkan dan lambat.', metric: 'Drop-off 42%' },
        ],
      }),
      createSolutionSlide('mkt_neomor_s4', PALETTES.cyberDark, {
        title: 'Pilar Solusi & Keunggulan Inovasi',
        leadText: 'Arsitektur modern yang menghadirkan kepraktisan dan kecepatan',
        pillars: [
          { tag: 'Pilar 1', title: 'Otomasi Terintegrasi', desc: 'Menghilangkan tugas repetitif dengan otomatisasi alur kerja cerdas.', highlight: '100% Cepat' },
          { tag: 'Pilar 2', title: 'Antarmuka Intuitif', desc: 'Desain bersih dan modern yang nyaman digunakan oleh siapa saja.', highlight: 'Mudah Dipakai' },
          { tag: 'Pilar 3', title: 'Keandalan Skalabilitas', desc: 'Sistem siap berkembang mengikuti lonjakan kebutuhan pengguna.', highlight: 'Skalabilitas Tinggi' },
        ],
      }),
      createPipelineSlide('mkt_neomor_s5', PALETTES.cyberDark, {
        title: 'Alur Proses & Arsitektur Kerja',
        steps: [
          { step: '1', title: 'Inisiasi & Masukan', desc: 'Pengumpulan data awal dari pengguna secara terstruktur.', techBadge: 'Input Layer' },
          { step: '2', title: 'Pemrosesan Cerdas', desc: 'Eksekusi alur kerja menggunakan logika algoritma mutakhir.', techBadge: 'Core Engine' },
          { step: '3', title: 'Validasi & Verifikasi', desc: 'Pengecekan kualitas untuk memastikan hasil akurat tanpa cacat.', techBadge: 'Quality Check' },
          { step: '4', title: 'Penyampaian Nilai', desc: 'Menghasilkan luaran nyata yang langsung dirasakan manfaatnya.', techBadge: 'Delivery' },
        ],
      }),
      createMetricsSlide('mkt_neomor_s6', PALETTES.cyberDark, {
        title: 'Pencapaian Kunci & Metrik Kinerja',
        metrics: [
          { value: '3.8x', label: 'Peningkatan Kecepatan', trend: '+280% Efisiensi', desc: 'Mempersingkat waktu tunggu proses dari hari ke menit.' },
          { value: '99.2%', label: 'Tingkat Kepuasan Pengguna', trend: 'Sangat Puas', desc: 'Berdasarkan umpan balik langsung dari ratusan pengguna aktif.' },
          { value: '-45%', label: 'Penghematan Biaya', trend: 'Investasi Efisien', desc: 'Menekan pemborosan modal operasional secara konsisten.' },
        ],
      }),
      createComparisonSlide('mkt_neomor_s7', PALETTES.cyberDark, {
        title: 'Perbandingan: Metode Lama vs Pendekatan Baru',
        leftTitle: 'Pendekatan Tradisional',
        leftPoints: ['Proses lambat dan memakan banyak waktu tenaga kerja.', 'Rentan terhadap kesalahan manusia (human error).', 'Biaya pemeliharaan yang terus meningkat dari waktu ke waktu.'],
        rightTitle: 'Solusi Modern Komunitas',
        rightPoints: ['Proses instan otomatis dengan akurasi terjamin tinggi.', 'Tampilan ramah pengguna yang mudah dipelajari seketika.', 'Penghematan biaya signifikan dengan fleksibilitas jangka panjang.'],
      }),
      createTimelineSlide('mkt_neomor_s8', PALETTES.cyberDark, {
        title: 'Peta Jalan Pelaksanaan & Milestone',
        phases: [
          { phase: 'Tahap 1', period: 'Bulan 1', title: 'Persiapan & Pengujian Awal', deliverables: 'Uji purwarupa dan verifikasi spesifikasi kebutuhan.', status: 'Selesai' },
          { phase: 'Tahap 2', period: 'Bulan 2', title: 'Peluncuran Terbatas (Pilot)', deliverables: 'Penerapan pada kelompok pengguna pertama dengan pendampingan.', status: 'Berjalan' },
          { phase: 'Tahap 3', period: 'Bulan 3', title: 'Ekspansi Skala Penuh', deliverables: 'Peluncuran resmi ke seluruh ekosistem komunitas.', status: 'Direncanakan' },
        ],
      }),
      createTeamSlide('mkt_neomor_s9', PALETTES.cyberDark, {
        title: 'Tim Kreator & Kontributor',
        members: [
          { name: "Alex Chen", role: 'Lead Template Designer', background: 'Desainer berpengalaman dengan ribuan karya di marketplace.', tag: 'Kreator Utama' },
          { name: 'Riko Santoso', role: 'Technical Contributor', background: 'Spesialis optimalisasi tata letak kanvas dan tipografi.', tag: 'Kontributor' },
          { name: 'Sarah Jessica', role: 'UX Consultant', background: 'Konsultan kegunaan antarmuka pengguna bersertifikasi.', tag: 'Konsultan UX' },
        ],
      }),
      createQuoteSlide('mkt_neomor_s10', PALETTES.cyberDark, {
        quote: 'Template ini dirancang untuk kemudahan adaptasi penuh. Pengguna cukup mengganti teks dan warna untuk mendapatkan presentasi kelas dunia.',
        author: "Alex Chen",
        role: 'Desainer Komunitas',
        company: 'DesignFlow Community Marketplace',
        metricHighlight: 'Rating 4.9 ★ Terverifikasi',
      }),
      createWireframeSlide('mkt_neomor_s11', PALETTES.cyberDark, {
        title: 'Demonstrasi Desain Antarmuka',
        screenTitle: 'App Dashboard',
        sidebarItems: ['Beranda', 'Analisis Data', 'Pengaturan Akun'],
        contentCards: [
          { title: 'Ringkasan Aktivitas Harian', subtitle: 'Statistik transaksi dan pertumbuhan pengguna real-time.', metric: '+34%' },
          { title: 'Status Integrasi Sistem', subtitle: 'Seluruh layanan terhubung aman dengan enkripsi data penuh.' },
        ],
      }),
      createFinancialSlide('mkt_neomor_s12', PALETTES.cyberDark, {
        title: 'Proyeksi Pertumbuhan & Anggaran',
        cards: [
          { title: 'Estimasi Nilai Manfaat', mainStat: '$120k', subStat: 'Penghematan Tahunan', desc: 'Optimalisasi alur kerja memangkas biaya tidak perlu.' },
          { title: 'Tingkat Imbal Hasil', mainStat: '3.4x', subStat: 'ROI Positif', desc: 'Investasi kembali dalam waktu kurang dari 6 bulan pemakaian.' },
          { title: 'Efisiensi Waktu Kerja', mainStat: '14 Jam', subStat: 'Hemat per Karyawan/Minggu', desc: 'Memberi ruang bagi staf untuk fokus pada inovasi bernilai tinggi.' },
        ],
      }),
      createClosingSlide('mkt_neomor_s12', PALETTES.cyberDark, {
        title: 'Terima Kasih Telah Menggunakan Template Ini',
        message: 'Dibuat dengan penuh dedikasi oleh kreator komunitas. Beri ulasan bintang lima dan bagikan kepada rekan Anda jika template ini bermanfaat.',
        contact: {
          email: 'creator@designflow-community.io',
          website: 'https://designflow.io/templates/' + "mkt_neomorphic_glass_pitch",
        },
      })
    ],
  },
  {
    id: "mkt_cyberpunk_neon_pitch",
    name: "Cyberpunk Neon Matrix Pitch",
    category: 'slide',
    description: "Gaya visual neon cyber gelap untuk presentasi developer tools, gaming, dan crypto.",
    icon: "Zap",
    badge: "10 Slide • Cyberpunk",
    author: "Viktor Kael",
    downloads: 980,
    slides: [
      createCoverSlide('mkt_cyberp_s1', PALETTES.midnightPurple, {
        kicker: "DevTools Pitch Deck",
        title: "HyperScale: Sub-Millisecond Database for Modern Web",
        subtitle: "Database terdistribusi berkecepatan tinggi tanpa kompromi performa",
        author: "Viktor Kael",
        institutionOrRole: "Kontributor Komunitas DesignFlow",
        badgeText: "10 Slide • Cyberpunk",
      }),
      createAgendaSlide('mkt_cyberp_s2', PALETTES.midnightPurple, {
        title: 'Ikhtisar & Struktur Presentasi',
        items: [
          { number: '01', title: 'Tantangan & Peluang', desc: 'Analisis kondisi lapangan dan kebutuhan esensial.' },
          { number: '02', title: 'Solusi & Fitur Inti', desc: 'Pendekatan terpadu yang memecahkan masalah pengguna.' },
          { number: '03', title: 'Bukti Kinerja & Metrik', desc: 'Pencapaian terukur dan hasil pengujian lapangan.' },
          { number: '04', title: 'Rencana Kerja & Tanya Jawab', desc: 'Jadwal rilis, langkah selanjutnya, dan kontak tindak lanjut.' },
        ],
      }),
      createProblemSlide('mkt_cyberp_s3', PALETTES.midnightPurple, {
        title: 'Tantangan Utama & Masalah Pengguna',
        leadText: 'Kebutuhan mendesak yang belum terlayani dengan solusi konvensional',
        cards: [
          { tag: 'Kendala 1', title: 'Inefisiensi Operasional', desc: 'Banyak waktu terbuang akibat alur kerja manual yang belum terintegrasi.', metric: 'Inefisiensi 65%' },
          { tag: 'Kendala 2', title: 'Biaya Pengeluaran Tinggi', desc: 'Sistem lama memerlukan biaya pemeliharaan besar tanpa hasil optimal.', metric: 'Biaya Tinggi' },
          { tag: 'Kendala 3', title: 'Pengalaman Pengguna Kaku', desc: 'Pengguna mengeluhkan antarmuka yang membingungkan dan lambat.', metric: 'Drop-off 42%' },
        ],
      }),
      createSolutionSlide('mkt_cyberp_s4', PALETTES.midnightPurple, {
        title: 'Pilar Solusi & Keunggulan Inovasi',
        leadText: 'Arsitektur modern yang menghadirkan kepraktisan dan kecepatan',
        pillars: [
          { tag: 'Pilar 1', title: 'Otomasi Terintegrasi', desc: 'Menghilangkan tugas repetitif dengan otomatisasi alur kerja cerdas.', highlight: '100% Cepat' },
          { tag: 'Pilar 2', title: 'Antarmuka Intuitif', desc: 'Desain bersih dan modern yang nyaman digunakan oleh siapa saja.', highlight: 'Mudah Dipakai' },
          { tag: 'Pilar 3', title: 'Keandalan Skalabilitas', desc: 'Sistem siap berkembang mengikuti lonjakan kebutuhan pengguna.', highlight: 'Skalabilitas Tinggi' },
        ],
      }),
      createPipelineSlide('mkt_cyberp_s5', PALETTES.midnightPurple, {
        title: 'Alur Proses & Arsitektur Kerja',
        steps: [
          { step: '1', title: 'Inisiasi & Masukan', desc: 'Pengumpulan data awal dari pengguna secara terstruktur.', techBadge: 'Input Layer' },
          { step: '2', title: 'Pemrosesan Cerdas', desc: 'Eksekusi alur kerja menggunakan logika algoritma mutakhir.', techBadge: 'Core Engine' },
          { step: '3', title: 'Validasi & Verifikasi', desc: 'Pengecekan kualitas untuk memastikan hasil akurat tanpa cacat.', techBadge: 'Quality Check' },
          { step: '4', title: 'Penyampaian Nilai', desc: 'Menghasilkan luaran nyata yang langsung dirasakan manfaatnya.', techBadge: 'Delivery' },
        ],
      }),
      createMetricsSlide('mkt_cyberp_s6', PALETTES.midnightPurple, {
        title: 'Pencapaian Kunci & Metrik Kinerja',
        metrics: [
          { value: '3.8x', label: 'Peningkatan Kecepatan', trend: '+280% Efisiensi', desc: 'Mempersingkat waktu tunggu proses dari hari ke menit.' },
          { value: '99.2%', label: 'Tingkat Kepuasan Pengguna', trend: 'Sangat Puas', desc: 'Berdasarkan umpan balik langsung dari ratusan pengguna aktif.' },
          { value: '-45%', label: 'Penghematan Biaya', trend: 'Investasi Efisien', desc: 'Menekan pemborosan modal operasional secara konsisten.' },
        ],
      }),
      createComparisonSlide('mkt_cyberp_s7', PALETTES.midnightPurple, {
        title: 'Perbandingan: Metode Lama vs Pendekatan Baru',
        leftTitle: 'Pendekatan Tradisional',
        leftPoints: ['Proses lambat dan memakan banyak waktu tenaga kerja.', 'Rentan terhadap kesalahan manusia (human error).', 'Biaya pemeliharaan yang terus meningkat dari waktu ke waktu.'],
        rightTitle: 'Solusi Modern Komunitas',
        rightPoints: ['Proses instan otomatis dengan akurasi terjamin tinggi.', 'Tampilan ramah pengguna yang mudah dipelajari seketika.', 'Penghematan biaya signifikan dengan fleksibilitas jangka panjang.'],
      }),
      createTimelineSlide('mkt_cyberp_s8', PALETTES.midnightPurple, {
        title: 'Peta Jalan Pelaksanaan & Milestone',
        phases: [
          { phase: 'Tahap 1', period: 'Bulan 1', title: 'Persiapan & Pengujian Awal', deliverables: 'Uji purwarupa dan verifikasi spesifikasi kebutuhan.', status: 'Selesai' },
          { phase: 'Tahap 2', period: 'Bulan 2', title: 'Peluncuran Terbatas (Pilot)', deliverables: 'Penerapan pada kelompok pengguna pertama dengan pendampingan.', status: 'Berjalan' },
          { phase: 'Tahap 3', period: 'Bulan 3', title: 'Ekspansi Skala Penuh', deliverables: 'Peluncuran resmi ke seluruh ekosistem komunitas.', status: 'Direncanakan' },
        ],
      }),
      createTeamSlide('mkt_cyberp_s9', PALETTES.midnightPurple, {
        title: 'Tim Kreator & Kontributor',
        members: [
          { name: "Viktor Kael", role: 'Lead Template Designer', background: 'Desainer berpengalaman dengan ribuan karya di marketplace.', tag: 'Kreator Utama' },
          { name: 'Riko Santoso', role: 'Technical Contributor', background: 'Spesialis optimalisasi tata letak kanvas dan tipografi.', tag: 'Kontributor' },
          { name: 'Sarah Jessica', role: 'UX Consultant', background: 'Konsultan kegunaan antarmuka pengguna bersertifikasi.', tag: 'Konsultan UX' },
        ],
      }),
      createQuoteSlide('mkt_cyberp_s10', PALETTES.midnightPurple, {
        quote: 'Template ini dirancang untuk kemudahan adaptasi penuh. Pengguna cukup mengganti teks dan warna untuk mendapatkan presentasi kelas dunia.',
        author: "Viktor Kael",
        role: 'Desainer Komunitas',
        company: 'DesignFlow Community Marketplace',
        metricHighlight: 'Rating 4.9 ★ Terverifikasi',
      }),
      createClosingSlide('mkt_cyberp_s10', PALETTES.midnightPurple, {
        title: 'Terima Kasih Telah Menggunakan Template Ini',
        message: 'Dibuat dengan penuh dedikasi oleh kreator komunitas. Beri ulasan bintang lima dan bagikan kepada rekan Anda jika template ini bermanfaat.',
        contact: {
          email: 'creator@designflow-community.io',
          website: 'https://designflow.io/templates/' + "mkt_cyberpunk_neon_pitch",
        },
      })
    ],
  },
  {
    id: "mkt_b2b_saas_metrics",
    name: "SaaS Metric Growth Deck",
    category: 'slide',
    description: "Template metrik pertumbuhan ARR, MRR, retention, dan CAC payback untuk pitch B2B SaaS.",
    icon: "TrendingUp",
    badge: "15 Slide • B2B SaaS",
    author: "Sarah Jenkins",
    downloads: 2150,
    slides: [
      createCoverSlide('mkt_b2b_sa_s1', PALETTES.corporateNavy, {
        kicker: "Series A Venture Deck",
        title: "DataPulse: Enterprise Observability & Log Analytics",
        subtitle: "Platform monitoring terpadu untuk 10,000 server cloud multi-wilayah",
        author: "Sarah Jenkins",
        institutionOrRole: "Kontributor Komunitas DesignFlow",
        badgeText: "15 Slide • B2B SaaS",
      }),
      createAgendaSlide('mkt_b2b_sa_s2', PALETTES.corporateNavy, {
        title: 'Ikhtisar & Struktur Presentasi',
        items: [
          { number: '01', title: 'Tantangan & Peluang', desc: 'Analisis kondisi lapangan dan kebutuhan esensial.' },
          { number: '02', title: 'Solusi & Fitur Inti', desc: 'Pendekatan terpadu yang memecahkan masalah pengguna.' },
          { number: '03', title: 'Bukti Kinerja & Metrik', desc: 'Pencapaian terukur dan hasil pengujian lapangan.' },
          { number: '04', title: 'Rencana Kerja & Tanya Jawab', desc: 'Jadwal rilis, langkah selanjutnya, dan kontak tindak lanjut.' },
        ],
      }),
      createProblemSlide('mkt_b2b_sa_s3', PALETTES.corporateNavy, {
        title: 'Tantangan Utama & Masalah Pengguna',
        leadText: 'Kebutuhan mendesak yang belum terlayani dengan solusi konvensional',
        cards: [
          { tag: 'Kendala 1', title: 'Inefisiensi Operasional', desc: 'Banyak waktu terbuang akibat alur kerja manual yang belum terintegrasi.', metric: 'Inefisiensi 65%' },
          { tag: 'Kendala 2', title: 'Biaya Pengeluaran Tinggi', desc: 'Sistem lama memerlukan biaya pemeliharaan besar tanpa hasil optimal.', metric: 'Biaya Tinggi' },
          { tag: 'Kendala 3', title: 'Pengalaman Pengguna Kaku', desc: 'Pengguna mengeluhkan antarmuka yang membingungkan dan lambat.', metric: 'Drop-off 42%' },
        ],
      }),
      createSolutionSlide('mkt_b2b_sa_s4', PALETTES.corporateNavy, {
        title: 'Pilar Solusi & Keunggulan Inovasi',
        leadText: 'Arsitektur modern yang menghadirkan kepraktisan dan kecepatan',
        pillars: [
          { tag: 'Pilar 1', title: 'Otomasi Terintegrasi', desc: 'Menghilangkan tugas repetitif dengan otomatisasi alur kerja cerdas.', highlight: '100% Cepat' },
          { tag: 'Pilar 2', title: 'Antarmuka Intuitif', desc: 'Desain bersih dan modern yang nyaman digunakan oleh siapa saja.', highlight: 'Mudah Dipakai' },
          { tag: 'Pilar 3', title: 'Keandalan Skalabilitas', desc: 'Sistem siap berkembang mengikuti lonjakan kebutuhan pengguna.', highlight: 'Skalabilitas Tinggi' },
        ],
      }),
      createPipelineSlide('mkt_b2b_sa_s5', PALETTES.corporateNavy, {
        title: 'Alur Proses & Arsitektur Kerja',
        steps: [
          { step: '1', title: 'Inisiasi & Masukan', desc: 'Pengumpulan data awal dari pengguna secara terstruktur.', techBadge: 'Input Layer' },
          { step: '2', title: 'Pemrosesan Cerdas', desc: 'Eksekusi alur kerja menggunakan logika algoritma mutakhir.', techBadge: 'Core Engine' },
          { step: '3', title: 'Validasi & Verifikasi', desc: 'Pengecekan kualitas untuk memastikan hasil akurat tanpa cacat.', techBadge: 'Quality Check' },
          { step: '4', title: 'Penyampaian Nilai', desc: 'Menghasilkan luaran nyata yang langsung dirasakan manfaatnya.', techBadge: 'Delivery' },
        ],
      }),
      createMetricsSlide('mkt_b2b_sa_s6', PALETTES.corporateNavy, {
        title: 'Pencapaian Kunci & Metrik Kinerja',
        metrics: [
          { value: '3.8x', label: 'Peningkatan Kecepatan', trend: '+280% Efisiensi', desc: 'Mempersingkat waktu tunggu proses dari hari ke menit.' },
          { value: '99.2%', label: 'Tingkat Kepuasan Pengguna', trend: 'Sangat Puas', desc: 'Berdasarkan umpan balik langsung dari ratusan pengguna aktif.' },
          { value: '-45%', label: 'Penghematan Biaya', trend: 'Investasi Efisien', desc: 'Menekan pemborosan modal operasional secara konsisten.' },
        ],
      }),
      createComparisonSlide('mkt_b2b_sa_s7', PALETTES.corporateNavy, {
        title: 'Perbandingan: Metode Lama vs Pendekatan Baru',
        leftTitle: 'Pendekatan Tradisional',
        leftPoints: ['Proses lambat dan memakan banyak waktu tenaga kerja.', 'Rentan terhadap kesalahan manusia (human error).', 'Biaya pemeliharaan yang terus meningkat dari waktu ke waktu.'],
        rightTitle: 'Solusi Modern Komunitas',
        rightPoints: ['Proses instan otomatis dengan akurasi terjamin tinggi.', 'Tampilan ramah pengguna yang mudah dipelajari seketika.', 'Penghematan biaya signifikan dengan fleksibilitas jangka panjang.'],
      }),
      createTimelineSlide('mkt_b2b_sa_s8', PALETTES.corporateNavy, {
        title: 'Peta Jalan Pelaksanaan & Milestone',
        phases: [
          { phase: 'Tahap 1', period: 'Bulan 1', title: 'Persiapan & Pengujian Awal', deliverables: 'Uji purwarupa dan verifikasi spesifikasi kebutuhan.', status: 'Selesai' },
          { phase: 'Tahap 2', period: 'Bulan 2', title: 'Peluncuran Terbatas (Pilot)', deliverables: 'Penerapan pada kelompok pengguna pertama dengan pendampingan.', status: 'Berjalan' },
          { phase: 'Tahap 3', period: 'Bulan 3', title: 'Ekspansi Skala Penuh', deliverables: 'Peluncuran resmi ke seluruh ekosistem komunitas.', status: 'Direncanakan' },
        ],
      }),
      createTeamSlide('mkt_b2b_sa_s9', PALETTES.corporateNavy, {
        title: 'Tim Kreator & Kontributor',
        members: [
          { name: "Sarah Jenkins", role: 'Lead Template Designer', background: 'Desainer berpengalaman dengan ribuan karya di marketplace.', tag: 'Kreator Utama' },
          { name: 'Riko Santoso', role: 'Technical Contributor', background: 'Spesialis optimalisasi tata letak kanvas dan tipografi.', tag: 'Kontributor' },
          { name: 'Sarah Jessica', role: 'UX Consultant', background: 'Konsultan kegunaan antarmuka pengguna bersertifikasi.', tag: 'Konsultan UX' },
        ],
      }),
      createQuoteSlide('mkt_b2b_sa_s10', PALETTES.corporateNavy, {
        quote: 'Template ini dirancang untuk kemudahan adaptasi penuh. Pengguna cukup mengganti teks dan warna untuk mendapatkan presentasi kelas dunia.',
        author: "Sarah Jenkins",
        role: 'Desainer Komunitas',
        company: 'DesignFlow Community Marketplace',
        metricHighlight: 'Rating 4.9 ★ Terverifikasi',
      }),
      createWireframeSlide('mkt_b2b_sa_s11', PALETTES.corporateNavy, {
        title: 'Demonstrasi Desain Antarmuka',
        screenTitle: 'App Dashboard',
        sidebarItems: ['Beranda', 'Analisis Data', 'Pengaturan Akun'],
        contentCards: [
          { title: 'Ringkasan Aktivitas Harian', subtitle: 'Statistik transaksi dan pertumbuhan pengguna real-time.', metric: '+34%' },
          { title: 'Status Integrasi Sistem', subtitle: 'Seluruh layanan terhubung aman dengan enkripsi data penuh.' },
        ],
      }),
      createFinancialSlide('mkt_b2b_sa_s12', PALETTES.corporateNavy, {
        title: 'Proyeksi Pertumbuhan & Anggaran',
        cards: [
          { title: 'Estimasi Nilai Manfaat', mainStat: '$120k', subStat: 'Penghematan Tahunan', desc: 'Optimalisasi alur kerja memangkas biaya tidak perlu.' },
          { title: 'Tingkat Imbal Hasil', mainStat: '3.4x', subStat: 'ROI Positif', desc: 'Investasi kembali dalam waktu kurang dari 6 bulan pemakaian.' },
          { title: 'Efisiensi Waktu Kerja', mainStat: '14 Jam', subStat: 'Hemat per Karyawan/Minggu', desc: 'Memberi ruang bagi staf untuk fokus pada inovasi bernilai tinggi.' },
        ],
      }),
      createProblemSlide('mkt_b2b_sa_s13', PALETTES.corporateNavy, {
        title: 'Manajemen Risiko & Keamanan',
        leadText: 'Langkah preventif untuk menjaga keandalan operasional setiap saat',
        cards: [
          { tag: 'Keamanan', title: 'Perlindungan Enkripsi Teruji', desc: 'Data terlindungi dengan standar enkripsi militer AES-256.', metric: 'AES-256' },
          { tag: 'Cadangan', title: 'Pencadangan Otomatis Cloud', desc: 'Pemulihan data instan jika terjadi gangguan tak terduga.', metric: 'Backup 100%' },
          { tag: 'Dukungan', title: 'Dukungan Komunitas 24/7', desc: 'Panduan lengkap dan forum bantuan pengguna yang aktif.', metric: 'Bantuan 24/7' },
        ],
      }),
      createSolutionSlide('mkt_b2b_sa_s14', PALETTES.corporateNavy, {
        title: 'Rencana Pengembangan Versi Selanjutnya',
        leadText: 'Inovasi berkelanjutan yang akan dihadirkan dalam pembaruan berikutnya',
        pillars: [
          { tag: 'Fitur Baru', title: 'Modul Integrasi AI Cerdas', desc: 'Otomatisasi pengisian konten cerdas langsung di dalam slide.', highlight: 'AI-Powered' },
          { tag: 'Kolaborasi', title: 'Penyuntingan Bersama Real-Time', desc: 'Bekerja bersama rekan tim secara langsung di satu kanvas.', highlight: 'Live Collab' },
          { tag: 'Tema Luas', title: 'Koleksi 20 Palet Warna Baru', desc: 'Menyesuaikan tampilan dengan identitas merek dalam satu klik.', highlight: '20 Tema Siap Pakai' },
        ],
      }),
      createClosingSlide('mkt_b2b_sa_s15', PALETTES.corporateNavy, {
        title: 'Terima Kasih Telah Menggunakan Template Ini',
        message: 'Dibuat dengan penuh dedikasi oleh kreator komunitas. Beri ulasan bintang lima dan bagikan kepada rekan Anda jika template ini bermanfaat.',
        contact: {
          email: 'creator@designflow-community.io',
          website: 'https://designflow.io/templates/' + "mkt_b2b_saas_metrics",
        },
      })
    ],
  },
  {
    id: "mkt_healthtech_clinical_seed",
    name: "HealthTech AI Diagnostic Seed",
    category: 'slide',
    description: "Format pitch startup teknologi kesehatan dengan validasi klinis dan studi kasus dokter.",
    icon: "Activity",
    badge: "10 Slide • HealthTech",
    author: "Dr. Evelyn Reed",
    downloads: 870,
    slides: [
      createCoverSlide('mkt_health_s1', PALETTES.deepOcean, {
        kicker: "Digital Health Seed Deck",
        title: "OptiCare AI: Deteksi Dini Penyakit Mata Diabetik",
        subtitle: "Skrining retinopati diabetik menggunakan kamera smartphone dan kecerdasan buatan",
        author: "Dr. Evelyn Reed",
        institutionOrRole: "Kontributor Komunitas DesignFlow",
        badgeText: "10 Slide • HealthTech",
      }),
      createAgendaSlide('mkt_health_s2', PALETTES.deepOcean, {
        title: 'Ikhtisar & Struktur Presentasi',
        items: [
          { number: '01', title: 'Tantangan & Peluang', desc: 'Analisis kondisi lapangan dan kebutuhan esensial.' },
          { number: '02', title: 'Solusi & Fitur Inti', desc: 'Pendekatan terpadu yang memecahkan masalah pengguna.' },
          { number: '03', title: 'Bukti Kinerja & Metrik', desc: 'Pencapaian terukur dan hasil pengujian lapangan.' },
          { number: '04', title: 'Rencana Kerja & Tanya Jawab', desc: 'Jadwal rilis, langkah selanjutnya, dan kontak tindak lanjut.' },
        ],
      }),
      createProblemSlide('mkt_health_s3', PALETTES.deepOcean, {
        title: 'Tantangan Utama & Masalah Pengguna',
        leadText: 'Kebutuhan mendesak yang belum terlayani dengan solusi konvensional',
        cards: [
          { tag: 'Kendala 1', title: 'Inefisiensi Operasional', desc: 'Banyak waktu terbuang akibat alur kerja manual yang belum terintegrasi.', metric: 'Inefisiensi 65%' },
          { tag: 'Kendala 2', title: 'Biaya Pengeluaran Tinggi', desc: 'Sistem lama memerlukan biaya pemeliharaan besar tanpa hasil optimal.', metric: 'Biaya Tinggi' },
          { tag: 'Kendala 3', title: 'Pengalaman Pengguna Kaku', desc: 'Pengguna mengeluhkan antarmuka yang membingungkan dan lambat.', metric: 'Drop-off 42%' },
        ],
      }),
      createSolutionSlide('mkt_health_s4', PALETTES.deepOcean, {
        title: 'Pilar Solusi & Keunggulan Inovasi',
        leadText: 'Arsitektur modern yang menghadirkan kepraktisan dan kecepatan',
        pillars: [
          { tag: 'Pilar 1', title: 'Otomasi Terintegrasi', desc: 'Menghilangkan tugas repetitif dengan otomatisasi alur kerja cerdas.', highlight: '100% Cepat' },
          { tag: 'Pilar 2', title: 'Antarmuka Intuitif', desc: 'Desain bersih dan modern yang nyaman digunakan oleh siapa saja.', highlight: 'Mudah Dipakai' },
          { tag: 'Pilar 3', title: 'Keandalan Skalabilitas', desc: 'Sistem siap berkembang mengikuti lonjakan kebutuhan pengguna.', highlight: 'Skalabilitas Tinggi' },
        ],
      }),
      createPipelineSlide('mkt_health_s5', PALETTES.deepOcean, {
        title: 'Alur Proses & Arsitektur Kerja',
        steps: [
          { step: '1', title: 'Inisiasi & Masukan', desc: 'Pengumpulan data awal dari pengguna secara terstruktur.', techBadge: 'Input Layer' },
          { step: '2', title: 'Pemrosesan Cerdas', desc: 'Eksekusi alur kerja menggunakan logika algoritma mutakhir.', techBadge: 'Core Engine' },
          { step: '3', title: 'Validasi & Verifikasi', desc: 'Pengecekan kualitas untuk memastikan hasil akurat tanpa cacat.', techBadge: 'Quality Check' },
          { step: '4', title: 'Penyampaian Nilai', desc: 'Menghasilkan luaran nyata yang langsung dirasakan manfaatnya.', techBadge: 'Delivery' },
        ],
      }),
      createMetricsSlide('mkt_health_s6', PALETTES.deepOcean, {
        title: 'Pencapaian Kunci & Metrik Kinerja',
        metrics: [
          { value: '3.8x', label: 'Peningkatan Kecepatan', trend: '+280% Efisiensi', desc: 'Mempersingkat waktu tunggu proses dari hari ke menit.' },
          { value: '99.2%', label: 'Tingkat Kepuasan Pengguna', trend: 'Sangat Puas', desc: 'Berdasarkan umpan balik langsung dari ratusan pengguna aktif.' },
          { value: '-45%', label: 'Penghematan Biaya', trend: 'Investasi Efisien', desc: 'Menekan pemborosan modal operasional secara konsisten.' },
        ],
      }),
      createComparisonSlide('mkt_health_s7', PALETTES.deepOcean, {
        title: 'Perbandingan: Metode Lama vs Pendekatan Baru',
        leftTitle: 'Pendekatan Tradisional',
        leftPoints: ['Proses lambat dan memakan banyak waktu tenaga kerja.', 'Rentan terhadap kesalahan manusia (human error).', 'Biaya pemeliharaan yang terus meningkat dari waktu ke waktu.'],
        rightTitle: 'Solusi Modern Komunitas',
        rightPoints: ['Proses instan otomatis dengan akurasi terjamin tinggi.', 'Tampilan ramah pengguna yang mudah dipelajari seketika.', 'Penghematan biaya signifikan dengan fleksibilitas jangka panjang.'],
      }),
      createTimelineSlide('mkt_health_s8', PALETTES.deepOcean, {
        title: 'Peta Jalan Pelaksanaan & Milestone',
        phases: [
          { phase: 'Tahap 1', period: 'Bulan 1', title: 'Persiapan & Pengujian Awal', deliverables: 'Uji purwarupa dan verifikasi spesifikasi kebutuhan.', status: 'Selesai' },
          { phase: 'Tahap 2', period: 'Bulan 2', title: 'Peluncuran Terbatas (Pilot)', deliverables: 'Penerapan pada kelompok pengguna pertama dengan pendampingan.', status: 'Berjalan' },
          { phase: 'Tahap 3', period: 'Bulan 3', title: 'Ekspansi Skala Penuh', deliverables: 'Peluncuran resmi ke seluruh ekosistem komunitas.', status: 'Direncanakan' },
        ],
      }),
      createTeamSlide('mkt_health_s9', PALETTES.deepOcean, {
        title: 'Tim Kreator & Kontributor',
        members: [
          { name: "Dr. Evelyn Reed", role: 'Lead Template Designer', background: 'Desainer berpengalaman dengan ribuan karya di marketplace.', tag: 'Kreator Utama' },
          { name: 'Riko Santoso', role: 'Technical Contributor', background: 'Spesialis optimalisasi tata letak kanvas dan tipografi.', tag: 'Kontributor' },
          { name: 'Sarah Jessica', role: 'UX Consultant', background: 'Konsultan kegunaan antarmuka pengguna bersertifikasi.', tag: 'Konsultan UX' },
        ],
      }),
      createQuoteSlide('mkt_health_s10', PALETTES.deepOcean, {
        quote: 'Template ini dirancang untuk kemudahan adaptasi penuh. Pengguna cukup mengganti teks dan warna untuk mendapatkan presentasi kelas dunia.',
        author: "Dr. Evelyn Reed",
        role: 'Desainer Komunitas',
        company: 'DesignFlow Community Marketplace',
        metricHighlight: 'Rating 4.9 ★ Terverifikasi',
      }),
      createClosingSlide('mkt_health_s10', PALETTES.deepOcean, {
        title: 'Terima Kasih Telah Menggunakan Template Ini',
        message: 'Dibuat dengan penuh dedikasi oleh kreator komunitas. Beri ulasan bintang lima dan bagikan kepada rekan Anda jika template ini bermanfaat.',
        contact: {
          email: 'creator@designflow-community.io',
          website: 'https://designflow.io/templates/' + "mkt_healthtech_clinical_seed",
        },
      })
    ],
  },
  {
    id: "mkt_fintech_wealth_app",
    name: "Fintech Micro-Wealth Pitch",
    category: 'slide',
    description: "Presentasi aplikasi investasi mikro dan tabungan pintar untuk generasi milenial & Z.",
    icon: "TrendingUp",
    badge: "14 Slide • FinTech",
    author: "Liam Vance",
    downloads: 1640,
    slides: [
      createCoverSlide('mkt_fintec_s1', PALETTES.emeraldFintech, {
        kicker: "Fintech Growth Deck",
        title: "PundiPundi: Aplikasi Investasi Receh Tanpa Ribet",
        subtitle: "Membulatkan sisa belanja harian menjadi portofolio investasi reksa dana aman",
        author: "Liam Vance",
        institutionOrRole: "Kontributor Komunitas DesignFlow",
        badgeText: "14 Slide • FinTech",
      }),
      createAgendaSlide('mkt_fintec_s2', PALETTES.emeraldFintech, {
        title: 'Ikhtisar & Struktur Presentasi',
        items: [
          { number: '01', title: 'Tantangan & Peluang', desc: 'Analisis kondisi lapangan dan kebutuhan esensial.' },
          { number: '02', title: 'Solusi & Fitur Inti', desc: 'Pendekatan terpadu yang memecahkan masalah pengguna.' },
          { number: '03', title: 'Bukti Kinerja & Metrik', desc: 'Pencapaian terukur dan hasil pengujian lapangan.' },
          { number: '04', title: 'Rencana Kerja & Tanya Jawab', desc: 'Jadwal rilis, langkah selanjutnya, dan kontak tindak lanjut.' },
        ],
      }),
      createProblemSlide('mkt_fintec_s3', PALETTES.emeraldFintech, {
        title: 'Tantangan Utama & Masalah Pengguna',
        leadText: 'Kebutuhan mendesak yang belum terlayani dengan solusi konvensional',
        cards: [
          { tag: 'Kendala 1', title: 'Inefisiensi Operasional', desc: 'Banyak waktu terbuang akibat alur kerja manual yang belum terintegrasi.', metric: 'Inefisiensi 65%' },
          { tag: 'Kendala 2', title: 'Biaya Pengeluaran Tinggi', desc: 'Sistem lama memerlukan biaya pemeliharaan besar tanpa hasil optimal.', metric: 'Biaya Tinggi' },
          { tag: 'Kendala 3', title: 'Pengalaman Pengguna Kaku', desc: 'Pengguna mengeluhkan antarmuka yang membingungkan dan lambat.', metric: 'Drop-off 42%' },
        ],
      }),
      createSolutionSlide('mkt_fintec_s4', PALETTES.emeraldFintech, {
        title: 'Pilar Solusi & Keunggulan Inovasi',
        leadText: 'Arsitektur modern yang menghadirkan kepraktisan dan kecepatan',
        pillars: [
          { tag: 'Pilar 1', title: 'Otomasi Terintegrasi', desc: 'Menghilangkan tugas repetitif dengan otomatisasi alur kerja cerdas.', highlight: '100% Cepat' },
          { tag: 'Pilar 2', title: 'Antarmuka Intuitif', desc: 'Desain bersih dan modern yang nyaman digunakan oleh siapa saja.', highlight: 'Mudah Dipakai' },
          { tag: 'Pilar 3', title: 'Keandalan Skalabilitas', desc: 'Sistem siap berkembang mengikuti lonjakan kebutuhan pengguna.', highlight: 'Skalabilitas Tinggi' },
        ],
      }),
      createPipelineSlide('mkt_fintec_s5', PALETTES.emeraldFintech, {
        title: 'Alur Proses & Arsitektur Kerja',
        steps: [
          { step: '1', title: 'Inisiasi & Masukan', desc: 'Pengumpulan data awal dari pengguna secara terstruktur.', techBadge: 'Input Layer' },
          { step: '2', title: 'Pemrosesan Cerdas', desc: 'Eksekusi alur kerja menggunakan logika algoritma mutakhir.', techBadge: 'Core Engine' },
          { step: '3', title: 'Validasi & Verifikasi', desc: 'Pengecekan kualitas untuk memastikan hasil akurat tanpa cacat.', techBadge: 'Quality Check' },
          { step: '4', title: 'Penyampaian Nilai', desc: 'Menghasilkan luaran nyata yang langsung dirasakan manfaatnya.', techBadge: 'Delivery' },
        ],
      }),
      createMetricsSlide('mkt_fintec_s6', PALETTES.emeraldFintech, {
        title: 'Pencapaian Kunci & Metrik Kinerja',
        metrics: [
          { value: '3.8x', label: 'Peningkatan Kecepatan', trend: '+280% Efisiensi', desc: 'Mempersingkat waktu tunggu proses dari hari ke menit.' },
          { value: '99.2%', label: 'Tingkat Kepuasan Pengguna', trend: 'Sangat Puas', desc: 'Berdasarkan umpan balik langsung dari ratusan pengguna aktif.' },
          { value: '-45%', label: 'Penghematan Biaya', trend: 'Investasi Efisien', desc: 'Menekan pemborosan modal operasional secara konsisten.' },
        ],
      }),
      createComparisonSlide('mkt_fintec_s7', PALETTES.emeraldFintech, {
        title: 'Perbandingan: Metode Lama vs Pendekatan Baru',
        leftTitle: 'Pendekatan Tradisional',
        leftPoints: ['Proses lambat dan memakan banyak waktu tenaga kerja.', 'Rentan terhadap kesalahan manusia (human error).', 'Biaya pemeliharaan yang terus meningkat dari waktu ke waktu.'],
        rightTitle: 'Solusi Modern Komunitas',
        rightPoints: ['Proses instan otomatis dengan akurasi terjamin tinggi.', 'Tampilan ramah pengguna yang mudah dipelajari seketika.', 'Penghematan biaya signifikan dengan fleksibilitas jangka panjang.'],
      }),
      createTimelineSlide('mkt_fintec_s8', PALETTES.emeraldFintech, {
        title: 'Peta Jalan Pelaksanaan & Milestone',
        phases: [
          { phase: 'Tahap 1', period: 'Bulan 1', title: 'Persiapan & Pengujian Awal', deliverables: 'Uji purwarupa dan verifikasi spesifikasi kebutuhan.', status: 'Selesai' },
          { phase: 'Tahap 2', period: 'Bulan 2', title: 'Peluncuran Terbatas (Pilot)', deliverables: 'Penerapan pada kelompok pengguna pertama dengan pendampingan.', status: 'Berjalan' },
          { phase: 'Tahap 3', period: 'Bulan 3', title: 'Ekspansi Skala Penuh', deliverables: 'Peluncuran resmi ke seluruh ekosistem komunitas.', status: 'Direncanakan' },
        ],
      }),
      createTeamSlide('mkt_fintec_s9', PALETTES.emeraldFintech, {
        title: 'Tim Kreator & Kontributor',
        members: [
          { name: "Liam Vance", role: 'Lead Template Designer', background: 'Desainer berpengalaman dengan ribuan karya di marketplace.', tag: 'Kreator Utama' },
          { name: 'Riko Santoso', role: 'Technical Contributor', background: 'Spesialis optimalisasi tata letak kanvas dan tipografi.', tag: 'Kontributor' },
          { name: 'Sarah Jessica', role: 'UX Consultant', background: 'Konsultan kegunaan antarmuka pengguna bersertifikasi.', tag: 'Konsultan UX' },
        ],
      }),
      createQuoteSlide('mkt_fintec_s10', PALETTES.emeraldFintech, {
        quote: 'Template ini dirancang untuk kemudahan adaptasi penuh. Pengguna cukup mengganti teks dan warna untuk mendapatkan presentasi kelas dunia.',
        author: "Liam Vance",
        role: 'Desainer Komunitas',
        company: 'DesignFlow Community Marketplace',
        metricHighlight: 'Rating 4.9 ★ Terverifikasi',
      }),
      createWireframeSlide('mkt_fintec_s11', PALETTES.emeraldFintech, {
        title: 'Demonstrasi Desain Antarmuka',
        screenTitle: 'App Dashboard',
        sidebarItems: ['Beranda', 'Analisis Data', 'Pengaturan Akun'],
        contentCards: [
          { title: 'Ringkasan Aktivitas Harian', subtitle: 'Statistik transaksi dan pertumbuhan pengguna real-time.', metric: '+34%' },
          { title: 'Status Integrasi Sistem', subtitle: 'Seluruh layanan terhubung aman dengan enkripsi data penuh.' },
        ],
      }),
      createFinancialSlide('mkt_fintec_s12', PALETTES.emeraldFintech, {
        title: 'Proyeksi Pertumbuhan & Anggaran',
        cards: [
          { title: 'Estimasi Nilai Manfaat', mainStat: '$120k', subStat: 'Penghematan Tahunan', desc: 'Optimalisasi alur kerja memangkas biaya tidak perlu.' },
          { title: 'Tingkat Imbal Hasil', mainStat: '3.4x', subStat: 'ROI Positif', desc: 'Investasi kembali dalam waktu kurang dari 6 bulan pemakaian.' },
          { title: 'Efisiensi Waktu Kerja', mainStat: '14 Jam', subStat: 'Hemat per Karyawan/Minggu', desc: 'Memberi ruang bagi staf untuk fokus pada inovasi bernilai tinggi.' },
        ],
      }),
      createProblemSlide('mkt_fintec_s13', PALETTES.emeraldFintech, {
        title: 'Manajemen Risiko & Keamanan',
        leadText: 'Langkah preventif untuk menjaga keandalan operasional setiap saat',
        cards: [
          { tag: 'Keamanan', title: 'Perlindungan Enkripsi Teruji', desc: 'Data terlindungi dengan standar enkripsi militer AES-256.', metric: 'AES-256' },
          { tag: 'Cadangan', title: 'Pencadangan Otomatis Cloud', desc: 'Pemulihan data instan jika terjadi gangguan tak terduga.', metric: 'Backup 100%' },
          { tag: 'Dukungan', title: 'Dukungan Komunitas 24/7', desc: 'Panduan lengkap dan forum bantuan pengguna yang aktif.', metric: 'Bantuan 24/7' },
        ],
      }),
      createSolutionSlide('mkt_fintec_s14', PALETTES.emeraldFintech, {
        title: 'Rencana Pengembangan Versi Selanjutnya',
        leadText: 'Inovasi berkelanjutan yang akan dihadirkan dalam pembaruan berikutnya',
        pillars: [
          { tag: 'Fitur Baru', title: 'Modul Integrasi AI Cerdas', desc: 'Otomatisasi pengisian konten cerdas langsung di dalam slide.', highlight: 'AI-Powered' },
          { tag: 'Kolaborasi', title: 'Penyuntingan Bersama Real-Time', desc: 'Bekerja bersama rekan tim secara langsung di satu kanvas.', highlight: 'Live Collab' },
          { tag: 'Tema Luas', title: 'Koleksi 20 Palet Warna Baru', desc: 'Menyesuaikan tampilan dengan identitas merek dalam satu klik.', highlight: '20 Tema Siap Pakai' },
        ],
      }),
      createClosingSlide('mkt_fintec_s14', PALETTES.emeraldFintech, {
        title: 'Terima Kasih Telah Menggunakan Template Ini',
        message: 'Dibuat dengan penuh dedikasi oleh kreator komunitas. Beri ulasan bintang lima dan bagikan kepada rekan Anda jika template ini bermanfaat.',
        contact: {
          email: 'creator@designflow-community.io',
          website: 'https://designflow.io/templates/' + "mkt_fintech_wealth_app",
        },
      })
    ],
  },
  {
    id: "mkt_cleantech_solar_fund",
    name: "CleanTech Solar Infrastructure",
    category: 'slide',
    description: "Format proposal pendanaan PLTS atap industri dan proyek sertifikasi kredit karbon.",
    icon: "Globe",
    badge: "8 Slide • CleanTech",
    author: "Ingrid Bergman",
    downloads: 760,
    slides: [
      createCoverSlide('mkt_cleant_s1', PALETTES.emeraldFintech, {
        kicker: "Clean Energy Venture Deck",
        title: "SuryaNusantara: PLTS Atap Komersial Bebas Emisi",
        subtitle: "Menghadirkan listrik surya hemat biaya untuk 500 pabrik manufaktur di Jawa",
        author: "Ingrid Bergman",
        institutionOrRole: "Kontributor Komunitas DesignFlow",
        badgeText: "8 Slide • CleanTech",
      }),
      createAgendaSlide('mkt_cleant_s2', PALETTES.emeraldFintech, {
        title: 'Ikhtisar & Struktur Presentasi',
        items: [
          { number: '01', title: 'Tantangan & Peluang', desc: 'Analisis kondisi lapangan dan kebutuhan esensial.' },
          { number: '02', title: 'Solusi & Fitur Inti', desc: 'Pendekatan terpadu yang memecahkan masalah pengguna.' },
          { number: '03', title: 'Bukti Kinerja & Metrik', desc: 'Pencapaian terukur dan hasil pengujian lapangan.' },
          { number: '04', title: 'Rencana Kerja & Tanya Jawab', desc: 'Jadwal rilis, langkah selanjutnya, dan kontak tindak lanjut.' },
        ],
      }),
      createProblemSlide('mkt_cleant_s3', PALETTES.emeraldFintech, {
        title: 'Tantangan Utama & Masalah Pengguna',
        leadText: 'Kebutuhan mendesak yang belum terlayani dengan solusi konvensional',
        cards: [
          { tag: 'Kendala 1', title: 'Inefisiensi Operasional', desc: 'Banyak waktu terbuang akibat alur kerja manual yang belum terintegrasi.', metric: 'Inefisiensi 65%' },
          { tag: 'Kendala 2', title: 'Biaya Pengeluaran Tinggi', desc: 'Sistem lama memerlukan biaya pemeliharaan besar tanpa hasil optimal.', metric: 'Biaya Tinggi' },
          { tag: 'Kendala 3', title: 'Pengalaman Pengguna Kaku', desc: 'Pengguna mengeluhkan antarmuka yang membingungkan dan lambat.', metric: 'Drop-off 42%' },
        ],
      }),
      createSolutionSlide('mkt_cleant_s4', PALETTES.emeraldFintech, {
        title: 'Pilar Solusi & Keunggulan Inovasi',
        leadText: 'Arsitektur modern yang menghadirkan kepraktisan dan kecepatan',
        pillars: [
          { tag: 'Pilar 1', title: 'Otomasi Terintegrasi', desc: 'Menghilangkan tugas repetitif dengan otomatisasi alur kerja cerdas.', highlight: '100% Cepat' },
          { tag: 'Pilar 2', title: 'Antarmuka Intuitif', desc: 'Desain bersih dan modern yang nyaman digunakan oleh siapa saja.', highlight: 'Mudah Dipakai' },
          { tag: 'Pilar 3', title: 'Keandalan Skalabilitas', desc: 'Sistem siap berkembang mengikuti lonjakan kebutuhan pengguna.', highlight: 'Skalabilitas Tinggi' },
        ],
      }),
      createPipelineSlide('mkt_cleant_s5', PALETTES.emeraldFintech, {
        title: 'Alur Proses & Arsitektur Kerja',
        steps: [
          { step: '1', title: 'Inisiasi & Masukan', desc: 'Pengumpulan data awal dari pengguna secara terstruktur.', techBadge: 'Input Layer' },
          { step: '2', title: 'Pemrosesan Cerdas', desc: 'Eksekusi alur kerja menggunakan logika algoritma mutakhir.', techBadge: 'Core Engine' },
          { step: '3', title: 'Validasi & Verifikasi', desc: 'Pengecekan kualitas untuk memastikan hasil akurat tanpa cacat.', techBadge: 'Quality Check' },
          { step: '4', title: 'Penyampaian Nilai', desc: 'Menghasilkan luaran nyata yang langsung dirasakan manfaatnya.', techBadge: 'Delivery' },
        ],
      }),
      createMetricsSlide('mkt_cleant_s6', PALETTES.emeraldFintech, {
        title: 'Pencapaian Kunci & Metrik Kinerja',
        metrics: [
          { value: '3.8x', label: 'Peningkatan Kecepatan', trend: '+280% Efisiensi', desc: 'Mempersingkat waktu tunggu proses dari hari ke menit.' },
          { value: '99.2%', label: 'Tingkat Kepuasan Pengguna', trend: 'Sangat Puas', desc: 'Berdasarkan umpan balik langsung dari ratusan pengguna aktif.' },
          { value: '-45%', label: 'Penghematan Biaya', trend: 'Investasi Efisien', desc: 'Menekan pemborosan modal operasional secara konsisten.' },
        ],
      }),
      createComparisonSlide('mkt_cleant_s7', PALETTES.emeraldFintech, {
        title: 'Perbandingan: Metode Lama vs Pendekatan Baru',
        leftTitle: 'Pendekatan Tradisional',
        leftPoints: ['Proses lambat dan memakan banyak waktu tenaga kerja.', 'Rentan terhadap kesalahan manusia (human error).', 'Biaya pemeliharaan yang terus meningkat dari waktu ke waktu.'],
        rightTitle: 'Solusi Modern Komunitas',
        rightPoints: ['Proses instan otomatis dengan akurasi terjamin tinggi.', 'Tampilan ramah pengguna yang mudah dipelajari seketika.', 'Penghematan biaya signifikan dengan fleksibilitas jangka panjang.'],
      }),
      createTimelineSlide('mkt_cleant_s8', PALETTES.emeraldFintech, {
        title: 'Peta Jalan Pelaksanaan & Milestone',
        phases: [
          { phase: 'Tahap 1', period: 'Bulan 1', title: 'Persiapan & Pengujian Awal', deliverables: 'Uji purwarupa dan verifikasi spesifikasi kebutuhan.', status: 'Selesai' },
          { phase: 'Tahap 2', period: 'Bulan 2', title: 'Peluncuran Terbatas (Pilot)', deliverables: 'Penerapan pada kelompok pengguna pertama dengan pendampingan.', status: 'Berjalan' },
          { phase: 'Tahap 3', period: 'Bulan 3', title: 'Ekspansi Skala Penuh', deliverables: 'Peluncuran resmi ke seluruh ekosistem komunitas.', status: 'Direncanakan' },
        ],
      }),
      createClosingSlide('mkt_cleant_s8', PALETTES.emeraldFintech, {
        title: 'Terima Kasih Telah Menggunakan Template Ini',
        message: 'Dibuat dengan penuh dedikasi oleh kreator komunitas. Beri ulasan bintang lima dan bagikan kepada rekan Anda jika template ini bermanfaat.',
        contact: {
          email: 'creator@designflow-community.io',
          website: 'https://designflow.io/templates/' + "mkt_cleantech_solar_fund",
        },
      })
    ],
  },
  {
    id: "mkt_edtech_gamified_math",
    name: "EdTech Math Adventure",
    category: 'slide',
    description: "Presentasi platform pembelajaran matematika gamifikasi interaktif untuk anak sekolah dasar.",
    icon: "BookOpen",
    badge: "12 Slide • EdTech",
    author: "Chloe Bennett",
    downloads: 1120,
    slides: [
      createCoverSlide('mkt_edtech_s1', PALETTES.neoBrutalist, {
        kicker: "EdTech Seed Pitch",
        title: "MatematikaAjaib: Belajar Berhitung Sambil Bermain",
        subtitle: "Mengubah ketakutan matematika menjadi petualangan visual yang mengasyikkan",
        author: "Chloe Bennett",
        institutionOrRole: "Kontributor Komunitas DesignFlow",
        badgeText: "12 Slide • EdTech",
      }),
      createAgendaSlide('mkt_edtech_s2', PALETTES.neoBrutalist, {
        title: 'Ikhtisar & Struktur Presentasi',
        items: [
          { number: '01', title: 'Tantangan & Peluang', desc: 'Analisis kondisi lapangan dan kebutuhan esensial.' },
          { number: '02', title: 'Solusi & Fitur Inti', desc: 'Pendekatan terpadu yang memecahkan masalah pengguna.' },
          { number: '03', title: 'Bukti Kinerja & Metrik', desc: 'Pencapaian terukur dan hasil pengujian lapangan.' },
          { number: '04', title: 'Rencana Kerja & Tanya Jawab', desc: 'Jadwal rilis, langkah selanjutnya, dan kontak tindak lanjut.' },
        ],
      }),
      createProblemSlide('mkt_edtech_s3', PALETTES.neoBrutalist, {
        title: 'Tantangan Utama & Masalah Pengguna',
        leadText: 'Kebutuhan mendesak yang belum terlayani dengan solusi konvensional',
        cards: [
          { tag: 'Kendala 1', title: 'Inefisiensi Operasional', desc: 'Banyak waktu terbuang akibat alur kerja manual yang belum terintegrasi.', metric: 'Inefisiensi 65%' },
          { tag: 'Kendala 2', title: 'Biaya Pengeluaran Tinggi', desc: 'Sistem lama memerlukan biaya pemeliharaan besar tanpa hasil optimal.', metric: 'Biaya Tinggi' },
          { tag: 'Kendala 3', title: 'Pengalaman Pengguna Kaku', desc: 'Pengguna mengeluhkan antarmuka yang membingungkan dan lambat.', metric: 'Drop-off 42%' },
        ],
      }),
      createSolutionSlide('mkt_edtech_s4', PALETTES.neoBrutalist, {
        title: 'Pilar Solusi & Keunggulan Inovasi',
        leadText: 'Arsitektur modern yang menghadirkan kepraktisan dan kecepatan',
        pillars: [
          { tag: 'Pilar 1', title: 'Otomasi Terintegrasi', desc: 'Menghilangkan tugas repetitif dengan otomatisasi alur kerja cerdas.', highlight: '100% Cepat' },
          { tag: 'Pilar 2', title: 'Antarmuka Intuitif', desc: 'Desain bersih dan modern yang nyaman digunakan oleh siapa saja.', highlight: 'Mudah Dipakai' },
          { tag: 'Pilar 3', title: 'Keandalan Skalabilitas', desc: 'Sistem siap berkembang mengikuti lonjakan kebutuhan pengguna.', highlight: 'Skalabilitas Tinggi' },
        ],
      }),
      createPipelineSlide('mkt_edtech_s5', PALETTES.neoBrutalist, {
        title: 'Alur Proses & Arsitektur Kerja',
        steps: [
          { step: '1', title: 'Inisiasi & Masukan', desc: 'Pengumpulan data awal dari pengguna secara terstruktur.', techBadge: 'Input Layer' },
          { step: '2', title: 'Pemrosesan Cerdas', desc: 'Eksekusi alur kerja menggunakan logika algoritma mutakhir.', techBadge: 'Core Engine' },
          { step: '3', title: 'Validasi & Verifikasi', desc: 'Pengecekan kualitas untuk memastikan hasil akurat tanpa cacat.', techBadge: 'Quality Check' },
          { step: '4', title: 'Penyampaian Nilai', desc: 'Menghasilkan luaran nyata yang langsung dirasakan manfaatnya.', techBadge: 'Delivery' },
        ],
      }),
      createMetricsSlide('mkt_edtech_s6', PALETTES.neoBrutalist, {
        title: 'Pencapaian Kunci & Metrik Kinerja',
        metrics: [
          { value: '3.8x', label: 'Peningkatan Kecepatan', trend: '+280% Efisiensi', desc: 'Mempersingkat waktu tunggu proses dari hari ke menit.' },
          { value: '99.2%', label: 'Tingkat Kepuasan Pengguna', trend: 'Sangat Puas', desc: 'Berdasarkan umpan balik langsung dari ratusan pengguna aktif.' },
          { value: '-45%', label: 'Penghematan Biaya', trend: 'Investasi Efisien', desc: 'Menekan pemborosan modal operasional secara konsisten.' },
        ],
      }),
      createComparisonSlide('mkt_edtech_s7', PALETTES.neoBrutalist, {
        title: 'Perbandingan: Metode Lama vs Pendekatan Baru',
        leftTitle: 'Pendekatan Tradisional',
        leftPoints: ['Proses lambat dan memakan banyak waktu tenaga kerja.', 'Rentan terhadap kesalahan manusia (human error).', 'Biaya pemeliharaan yang terus meningkat dari waktu ke waktu.'],
        rightTitle: 'Solusi Modern Komunitas',
        rightPoints: ['Proses instan otomatis dengan akurasi terjamin tinggi.', 'Tampilan ramah pengguna yang mudah dipelajari seketika.', 'Penghematan biaya signifikan dengan fleksibilitas jangka panjang.'],
      }),
      createTimelineSlide('mkt_edtech_s8', PALETTES.neoBrutalist, {
        title: 'Peta Jalan Pelaksanaan & Milestone',
        phases: [
          { phase: 'Tahap 1', period: 'Bulan 1', title: 'Persiapan & Pengujian Awal', deliverables: 'Uji purwarupa dan verifikasi spesifikasi kebutuhan.', status: 'Selesai' },
          { phase: 'Tahap 2', period: 'Bulan 2', title: 'Peluncuran Terbatas (Pilot)', deliverables: 'Penerapan pada kelompok pengguna pertama dengan pendampingan.', status: 'Berjalan' },
          { phase: 'Tahap 3', period: 'Bulan 3', title: 'Ekspansi Skala Penuh', deliverables: 'Peluncuran resmi ke seluruh ekosistem komunitas.', status: 'Direncanakan' },
        ],
      }),
      createTeamSlide('mkt_edtech_s9', PALETTES.neoBrutalist, {
        title: 'Tim Kreator & Kontributor',
        members: [
          { name: "Chloe Bennett", role: 'Lead Template Designer', background: 'Desainer berpengalaman dengan ribuan karya di marketplace.', tag: 'Kreator Utama' },
          { name: 'Riko Santoso', role: 'Technical Contributor', background: 'Spesialis optimalisasi tata letak kanvas dan tipografi.', tag: 'Kontributor' },
          { name: 'Sarah Jessica', role: 'UX Consultant', background: 'Konsultan kegunaan antarmuka pengguna bersertifikasi.', tag: 'Konsultan UX' },
        ],
      }),
      createQuoteSlide('mkt_edtech_s10', PALETTES.neoBrutalist, {
        quote: 'Template ini dirancang untuk kemudahan adaptasi penuh. Pengguna cukup mengganti teks dan warna untuk mendapatkan presentasi kelas dunia.',
        author: "Chloe Bennett",
        role: 'Desainer Komunitas',
        company: 'DesignFlow Community Marketplace',
        metricHighlight: 'Rating 4.9 ★ Terverifikasi',
      }),
      createWireframeSlide('mkt_edtech_s11', PALETTES.neoBrutalist, {
        title: 'Demonstrasi Desain Antarmuka',
        screenTitle: 'App Dashboard',
        sidebarItems: ['Beranda', 'Analisis Data', 'Pengaturan Akun'],
        contentCards: [
          { title: 'Ringkasan Aktivitas Harian', subtitle: 'Statistik transaksi dan pertumbuhan pengguna real-time.', metric: '+34%' },
          { title: 'Status Integrasi Sistem', subtitle: 'Seluruh layanan terhubung aman dengan enkripsi data penuh.' },
        ],
      }),
      createFinancialSlide('mkt_edtech_s12', PALETTES.neoBrutalist, {
        title: 'Proyeksi Pertumbuhan & Anggaran',
        cards: [
          { title: 'Estimasi Nilai Manfaat', mainStat: '$120k', subStat: 'Penghematan Tahunan', desc: 'Optimalisasi alur kerja memangkas biaya tidak perlu.' },
          { title: 'Tingkat Imbal Hasil', mainStat: '3.4x', subStat: 'ROI Positif', desc: 'Investasi kembali dalam waktu kurang dari 6 bulan pemakaian.' },
          { title: 'Efisiensi Waktu Kerja', mainStat: '14 Jam', subStat: 'Hemat per Karyawan/Minggu', desc: 'Memberi ruang bagi staf untuk fokus pada inovasi bernilai tinggi.' },
        ],
      }),
      createClosingSlide('mkt_edtech_s12', PALETTES.neoBrutalist, {
        title: 'Terima Kasih Telah Menggunakan Template Ini',
        message: 'Dibuat dengan penuh dedikasi oleh kreator komunitas. Beri ulasan bintang lima dan bagikan kepada rekan Anda jika template ini bermanfaat.',
        contact: {
          email: 'creator@designflow-community.io',
          website: 'https://designflow.io/templates/' + "mkt_edtech_gamified_math",
        },
      })
    ],
  },
  {
    id: "mkt_logistics_drone_sky",
    name: "Autonomous Drone Cargo Delivery",
    category: 'slide',
    description: "Pitch deck startup pengiriman logistik medis pulau terpencil berbasis armada drone otonom.",
    icon: "Cpu",
    badge: "16 Slide • DeepTech",
    author: "Marcus Vance",
    downloads: 910,
    slides: [
      createCoverSlide('mkt_logist_s1', PALETTES.cleanMinimalDark, {
        kicker: "DeepTech Logistics Deck",
        title: "SkyDrop: Pengiriman Logistik Obat Antar Pulau Cepat",
        subtitle: "Menghubungkan fasilitas puskesmas kepulauan terpencil dengan drone kargo tanpa awak",
        author: "Marcus Vance",
        institutionOrRole: "Kontributor Komunitas DesignFlow",
        badgeText: "16 Slide • DeepTech",
      }),
      createAgendaSlide('mkt_logist_s2', PALETTES.cleanMinimalDark, {
        title: 'Ikhtisar & Struktur Presentasi',
        items: [
          { number: '01', title: 'Tantangan & Peluang', desc: 'Analisis kondisi lapangan dan kebutuhan esensial.' },
          { number: '02', title: 'Solusi & Fitur Inti', desc: 'Pendekatan terpadu yang memecahkan masalah pengguna.' },
          { number: '03', title: 'Bukti Kinerja & Metrik', desc: 'Pencapaian terukur dan hasil pengujian lapangan.' },
          { number: '04', title: 'Rencana Kerja & Tanya Jawab', desc: 'Jadwal rilis, langkah selanjutnya, dan kontak tindak lanjut.' },
        ],
      }),
      createProblemSlide('mkt_logist_s3', PALETTES.cleanMinimalDark, {
        title: 'Tantangan Utama & Masalah Pengguna',
        leadText: 'Kebutuhan mendesak yang belum terlayani dengan solusi konvensional',
        cards: [
          { tag: 'Kendala 1', title: 'Inefisiensi Operasional', desc: 'Banyak waktu terbuang akibat alur kerja manual yang belum terintegrasi.', metric: 'Inefisiensi 65%' },
          { tag: 'Kendala 2', title: 'Biaya Pengeluaran Tinggi', desc: 'Sistem lama memerlukan biaya pemeliharaan besar tanpa hasil optimal.', metric: 'Biaya Tinggi' },
          { tag: 'Kendala 3', title: 'Pengalaman Pengguna Kaku', desc: 'Pengguna mengeluhkan antarmuka yang membingungkan dan lambat.', metric: 'Drop-off 42%' },
        ],
      }),
      createSolutionSlide('mkt_logist_s4', PALETTES.cleanMinimalDark, {
        title: 'Pilar Solusi & Keunggulan Inovasi',
        leadText: 'Arsitektur modern yang menghadirkan kepraktisan dan kecepatan',
        pillars: [
          { tag: 'Pilar 1', title: 'Otomasi Terintegrasi', desc: 'Menghilangkan tugas repetitif dengan otomatisasi alur kerja cerdas.', highlight: '100% Cepat' },
          { tag: 'Pilar 2', title: 'Antarmuka Intuitif', desc: 'Desain bersih dan modern yang nyaman digunakan oleh siapa saja.', highlight: 'Mudah Dipakai' },
          { tag: 'Pilar 3', title: 'Keandalan Skalabilitas', desc: 'Sistem siap berkembang mengikuti lonjakan kebutuhan pengguna.', highlight: 'Skalabilitas Tinggi' },
        ],
      }),
      createPipelineSlide('mkt_logist_s5', PALETTES.cleanMinimalDark, {
        title: 'Alur Proses & Arsitektur Kerja',
        steps: [
          { step: '1', title: 'Inisiasi & Masukan', desc: 'Pengumpulan data awal dari pengguna secara terstruktur.', techBadge: 'Input Layer' },
          { step: '2', title: 'Pemrosesan Cerdas', desc: 'Eksekusi alur kerja menggunakan logika algoritma mutakhir.', techBadge: 'Core Engine' },
          { step: '3', title: 'Validasi & Verifikasi', desc: 'Pengecekan kualitas untuk memastikan hasil akurat tanpa cacat.', techBadge: 'Quality Check' },
          { step: '4', title: 'Penyampaian Nilai', desc: 'Menghasilkan luaran nyata yang langsung dirasakan manfaatnya.', techBadge: 'Delivery' },
        ],
      }),
      createMetricsSlide('mkt_logist_s6', PALETTES.cleanMinimalDark, {
        title: 'Pencapaian Kunci & Metrik Kinerja',
        metrics: [
          { value: '3.8x', label: 'Peningkatan Kecepatan', trend: '+280% Efisiensi', desc: 'Mempersingkat waktu tunggu proses dari hari ke menit.' },
          { value: '99.2%', label: 'Tingkat Kepuasan Pengguna', trend: 'Sangat Puas', desc: 'Berdasarkan umpan balik langsung dari ratusan pengguna aktif.' },
          { value: '-45%', label: 'Penghematan Biaya', trend: 'Investasi Efisien', desc: 'Menekan pemborosan modal operasional secara konsisten.' },
        ],
      }),
      createComparisonSlide('mkt_logist_s7', PALETTES.cleanMinimalDark, {
        title: 'Perbandingan: Metode Lama vs Pendekatan Baru',
        leftTitle: 'Pendekatan Tradisional',
        leftPoints: ['Proses lambat dan memakan banyak waktu tenaga kerja.', 'Rentan terhadap kesalahan manusia (human error).', 'Biaya pemeliharaan yang terus meningkat dari waktu ke waktu.'],
        rightTitle: 'Solusi Modern Komunitas',
        rightPoints: ['Proses instan otomatis dengan akurasi terjamin tinggi.', 'Tampilan ramah pengguna yang mudah dipelajari seketika.', 'Penghematan biaya signifikan dengan fleksibilitas jangka panjang.'],
      }),
      createTimelineSlide('mkt_logist_s8', PALETTES.cleanMinimalDark, {
        title: 'Peta Jalan Pelaksanaan & Milestone',
        phases: [
          { phase: 'Tahap 1', period: 'Bulan 1', title: 'Persiapan & Pengujian Awal', deliverables: 'Uji purwarupa dan verifikasi spesifikasi kebutuhan.', status: 'Selesai' },
          { phase: 'Tahap 2', period: 'Bulan 2', title: 'Peluncuran Terbatas (Pilot)', deliverables: 'Penerapan pada kelompok pengguna pertama dengan pendampingan.', status: 'Berjalan' },
          { phase: 'Tahap 3', period: 'Bulan 3', title: 'Ekspansi Skala Penuh', deliverables: 'Peluncuran resmi ke seluruh ekosistem komunitas.', status: 'Direncanakan' },
        ],
      }),
      createTeamSlide('mkt_logist_s9', PALETTES.cleanMinimalDark, {
        title: 'Tim Kreator & Kontributor',
        members: [
          { name: "Marcus Vance", role: 'Lead Template Designer', background: 'Desainer berpengalaman dengan ribuan karya di marketplace.', tag: 'Kreator Utama' },
          { name: 'Riko Santoso', role: 'Technical Contributor', background: 'Spesialis optimalisasi tata letak kanvas dan tipografi.', tag: 'Kontributor' },
          { name: 'Sarah Jessica', role: 'UX Consultant', background: 'Konsultan kegunaan antarmuka pengguna bersertifikasi.', tag: 'Konsultan UX' },
        ],
      }),
      createQuoteSlide('mkt_logist_s10', PALETTES.cleanMinimalDark, {
        quote: 'Template ini dirancang untuk kemudahan adaptasi penuh. Pengguna cukup mengganti teks dan warna untuk mendapatkan presentasi kelas dunia.',
        author: "Marcus Vance",
        role: 'Desainer Komunitas',
        company: 'DesignFlow Community Marketplace',
        metricHighlight: 'Rating 4.9 ★ Terverifikasi',
      }),
      createWireframeSlide('mkt_logist_s11', PALETTES.cleanMinimalDark, {
        title: 'Demonstrasi Desain Antarmuka',
        screenTitle: 'App Dashboard',
        sidebarItems: ['Beranda', 'Analisis Data', 'Pengaturan Akun'],
        contentCards: [
          { title: 'Ringkasan Aktivitas Harian', subtitle: 'Statistik transaksi dan pertumbuhan pengguna real-time.', metric: '+34%' },
          { title: 'Status Integrasi Sistem', subtitle: 'Seluruh layanan terhubung aman dengan enkripsi data penuh.' },
        ],
      }),
      createFinancialSlide('mkt_logist_s12', PALETTES.cleanMinimalDark, {
        title: 'Proyeksi Pertumbuhan & Anggaran',
        cards: [
          { title: 'Estimasi Nilai Manfaat', mainStat: '$120k', subStat: 'Penghematan Tahunan', desc: 'Optimalisasi alur kerja memangkas biaya tidak perlu.' },
          { title: 'Tingkat Imbal Hasil', mainStat: '3.4x', subStat: 'ROI Positif', desc: 'Investasi kembali dalam waktu kurang dari 6 bulan pemakaian.' },
          { title: 'Efisiensi Waktu Kerja', mainStat: '14 Jam', subStat: 'Hemat per Karyawan/Minggu', desc: 'Memberi ruang bagi staf untuk fokus pada inovasi bernilai tinggi.' },
        ],
      }),
      createProblemSlide('mkt_logist_s13', PALETTES.cleanMinimalDark, {
        title: 'Manajemen Risiko & Keamanan',
        leadText: 'Langkah preventif untuk menjaga keandalan operasional setiap saat',
        cards: [
          { tag: 'Keamanan', title: 'Perlindungan Enkripsi Teruji', desc: 'Data terlindungi dengan standar enkripsi militer AES-256.', metric: 'AES-256' },
          { tag: 'Cadangan', title: 'Pencadangan Otomatis Cloud', desc: 'Pemulihan data instan jika terjadi gangguan tak terduga.', metric: 'Backup 100%' },
          { tag: 'Dukungan', title: 'Dukungan Komunitas 24/7', desc: 'Panduan lengkap dan forum bantuan pengguna yang aktif.', metric: 'Bantuan 24/7' },
        ],
      }),
      createSolutionSlide('mkt_logist_s14', PALETTES.cleanMinimalDark, {
        title: 'Rencana Pengembangan Versi Selanjutnya',
        leadText: 'Inovasi berkelanjutan yang akan dihadirkan dalam pembaruan berikutnya',
        pillars: [
          { tag: 'Fitur Baru', title: 'Modul Integrasi AI Cerdas', desc: 'Otomatisasi pengisian konten cerdas langsung di dalam slide.', highlight: 'AI-Powered' },
          { tag: 'Kolaborasi', title: 'Penyuntingan Bersama Real-Time', desc: 'Bekerja bersama rekan tim secara langsung di satu kanvas.', highlight: 'Live Collab' },
          { tag: 'Tema Luas', title: 'Koleksi 20 Palet Warna Baru', desc: 'Menyesuaikan tampilan dengan identitas merek dalam satu klik.', highlight: '20 Tema Siap Pakai' },
        ],
      }),
      createMetricsSlide('mkt_logist_s15', PALETTES.cleanMinimalDark, {
        title: 'Evaluasi Dampak Menyeluruh',
        metrics: [
          { value: '100%', label: 'Kesesuaian Standar Desain', trend: 'Presisi', desc: 'Seluruh komponen proporsional dan responsif di semua resolusi layar.' },
          { value: '4.9/5', label: 'Skor Penilaian Komunitas', trend: 'Rekomendasi Utama', desc: 'Berdasarkan ulasan ratusan pengguna yang telah mengunduh.' },
          { value: '0 Error', label: 'Bebas Kendala Teknis', trend: 'Kualitas Teruji', desc: 'Telah melalui proses kurasi ketat sebelum dipublikasikan.' },
        ],
      }),
      createPipelineSlide('mkt_logist_s16', PALETTES.cleanMinimalDark, {
        title: 'Standar Prosedur Pemeliharaan',
        steps: [
          { step: 'A', title: 'Pemeriksaan Rutin', desc: 'Audit berkala untuk memastikan seluruh link aset tetap aktif.', techBadge: 'Audit Bulanan' },
          { step: 'B', title: 'Pembaruan Komponen', desc: 'Penyempurnaan elemen grafis mengikuti tren desain terkini.', techBadge: 'Update Rutin' },
          { step: 'C', title: 'Respons Komunitas', desc: 'Menampung saran perbaikan dari para pengguna setia.', techBadge: 'User Feedback' },
          { step: 'D', title: 'Rilis Pembaruan', desc: 'Penerbitan versi baru secara otomatis ke seluruh pengunduh.', techBadge: 'Auto-Update' },
        ],
      }),
      createClosingSlide('mkt_logist_s16', PALETTES.cleanMinimalDark, {
        title: 'Terima Kasih Telah Menggunakan Template Ini',
        message: 'Dibuat dengan penuh dedikasi oleh kreator komunitas. Beri ulasan bintang lima dan bagikan kepada rekan Anda jika template ini bermanfaat.',
        contact: {
          email: 'creator@designflow-community.io',
          website: 'https://designflow.io/templates/' + "mkt_logistics_drone_sky",
        },
      })
    ],
  },
  {
    id: "mkt_d2c_sustainable_food",
    name: "Plant-Based Protein D2C",
    category: 'slide',
    description: "Presentasi produk pangan nabati lokal berbahan dasar tempe dan jamur organik nusantara.",
    icon: "Package",
    badge: "10 Slide • D2C Food",
    author: "Elena Rostova",
    downloads: 1330,
    slides: [
      createCoverSlide('mkt_d2c_su_s1', PALETTES.amberWarmth, {
        kicker: "Consumer Brand Pitch",
        title: "NusantaraPlant: Daging Nabati Tradisi Lokal",
        subtitle: "Protein lezat ramah lingkungan dengan cita rasa rendang dan sate autentik",
        author: "Elena Rostova",
        institutionOrRole: "Kontributor Komunitas DesignFlow",
        badgeText: "10 Slide • D2C Food",
      }),
      createAgendaSlide('mkt_d2c_su_s2', PALETTES.amberWarmth, {
        title: 'Ikhtisar & Struktur Presentasi',
        items: [
          { number: '01', title: 'Tantangan & Peluang', desc: 'Analisis kondisi lapangan dan kebutuhan esensial.' },
          { number: '02', title: 'Solusi & Fitur Inti', desc: 'Pendekatan terpadu yang memecahkan masalah pengguna.' },
          { number: '03', title: 'Bukti Kinerja & Metrik', desc: 'Pencapaian terukur dan hasil pengujian lapangan.' },
          { number: '04', title: 'Rencana Kerja & Tanya Jawab', desc: 'Jadwal rilis, langkah selanjutnya, dan kontak tindak lanjut.' },
        ],
      }),
      createProblemSlide('mkt_d2c_su_s3', PALETTES.amberWarmth, {
        title: 'Tantangan Utama & Masalah Pengguna',
        leadText: 'Kebutuhan mendesak yang belum terlayani dengan solusi konvensional',
        cards: [
          { tag: 'Kendala 1', title: 'Inefisiensi Operasional', desc: 'Banyak waktu terbuang akibat alur kerja manual yang belum terintegrasi.', metric: 'Inefisiensi 65%' },
          { tag: 'Kendala 2', title: 'Biaya Pengeluaran Tinggi', desc: 'Sistem lama memerlukan biaya pemeliharaan besar tanpa hasil optimal.', metric: 'Biaya Tinggi' },
          { tag: 'Kendala 3', title: 'Pengalaman Pengguna Kaku', desc: 'Pengguna mengeluhkan antarmuka yang membingungkan dan lambat.', metric: 'Drop-off 42%' },
        ],
      }),
      createSolutionSlide('mkt_d2c_su_s4', PALETTES.amberWarmth, {
        title: 'Pilar Solusi & Keunggulan Inovasi',
        leadText: 'Arsitektur modern yang menghadirkan kepraktisan dan kecepatan',
        pillars: [
          { tag: 'Pilar 1', title: 'Otomasi Terintegrasi', desc: 'Menghilangkan tugas repetitif dengan otomatisasi alur kerja cerdas.', highlight: '100% Cepat' },
          { tag: 'Pilar 2', title: 'Antarmuka Intuitif', desc: 'Desain bersih dan modern yang nyaman digunakan oleh siapa saja.', highlight: 'Mudah Dipakai' },
          { tag: 'Pilar 3', title: 'Keandalan Skalabilitas', desc: 'Sistem siap berkembang mengikuti lonjakan kebutuhan pengguna.', highlight: 'Skalabilitas Tinggi' },
        ],
      }),
      createPipelineSlide('mkt_d2c_su_s5', PALETTES.amberWarmth, {
        title: 'Alur Proses & Arsitektur Kerja',
        steps: [
          { step: '1', title: 'Inisiasi & Masukan', desc: 'Pengumpulan data awal dari pengguna secara terstruktur.', techBadge: 'Input Layer' },
          { step: '2', title: 'Pemrosesan Cerdas', desc: 'Eksekusi alur kerja menggunakan logika algoritma mutakhir.', techBadge: 'Core Engine' },
          { step: '3', title: 'Validasi & Verifikasi', desc: 'Pengecekan kualitas untuk memastikan hasil akurat tanpa cacat.', techBadge: 'Quality Check' },
          { step: '4', title: 'Penyampaian Nilai', desc: 'Menghasilkan luaran nyata yang langsung dirasakan manfaatnya.', techBadge: 'Delivery' },
        ],
      }),
      createMetricsSlide('mkt_d2c_su_s6', PALETTES.amberWarmth, {
        title: 'Pencapaian Kunci & Metrik Kinerja',
        metrics: [
          { value: '3.8x', label: 'Peningkatan Kecepatan', trend: '+280% Efisiensi', desc: 'Mempersingkat waktu tunggu proses dari hari ke menit.' },
          { value: '99.2%', label: 'Tingkat Kepuasan Pengguna', trend: 'Sangat Puas', desc: 'Berdasarkan umpan balik langsung dari ratusan pengguna aktif.' },
          { value: '-45%', label: 'Penghematan Biaya', trend: 'Investasi Efisien', desc: 'Menekan pemborosan modal operasional secara konsisten.' },
        ],
      }),
      createComparisonSlide('mkt_d2c_su_s7', PALETTES.amberWarmth, {
        title: 'Perbandingan: Metode Lama vs Pendekatan Baru',
        leftTitle: 'Pendekatan Tradisional',
        leftPoints: ['Proses lambat dan memakan banyak waktu tenaga kerja.', 'Rentan terhadap kesalahan manusia (human error).', 'Biaya pemeliharaan yang terus meningkat dari waktu ke waktu.'],
        rightTitle: 'Solusi Modern Komunitas',
        rightPoints: ['Proses instan otomatis dengan akurasi terjamin tinggi.', 'Tampilan ramah pengguna yang mudah dipelajari seketika.', 'Penghematan biaya signifikan dengan fleksibilitas jangka panjang.'],
      }),
      createTimelineSlide('mkt_d2c_su_s8', PALETTES.amberWarmth, {
        title: 'Peta Jalan Pelaksanaan & Milestone',
        phases: [
          { phase: 'Tahap 1', period: 'Bulan 1', title: 'Persiapan & Pengujian Awal', deliverables: 'Uji purwarupa dan verifikasi spesifikasi kebutuhan.', status: 'Selesai' },
          { phase: 'Tahap 2', period: 'Bulan 2', title: 'Peluncuran Terbatas (Pilot)', deliverables: 'Penerapan pada kelompok pengguna pertama dengan pendampingan.', status: 'Berjalan' },
          { phase: 'Tahap 3', period: 'Bulan 3', title: 'Ekspansi Skala Penuh', deliverables: 'Peluncuran resmi ke seluruh ekosistem komunitas.', status: 'Direncanakan' },
        ],
      }),
      createTeamSlide('mkt_d2c_su_s9', PALETTES.amberWarmth, {
        title: 'Tim Kreator & Kontributor',
        members: [
          { name: "Elena Rostova", role: 'Lead Template Designer', background: 'Desainer berpengalaman dengan ribuan karya di marketplace.', tag: 'Kreator Utama' },
          { name: 'Riko Santoso', role: 'Technical Contributor', background: 'Spesialis optimalisasi tata letak kanvas dan tipografi.', tag: 'Kontributor' },
          { name: 'Sarah Jessica', role: 'UX Consultant', background: 'Konsultan kegunaan antarmuka pengguna bersertifikasi.', tag: 'Konsultan UX' },
        ],
      }),
      createQuoteSlide('mkt_d2c_su_s10', PALETTES.amberWarmth, {
        quote: 'Template ini dirancang untuk kemudahan adaptasi penuh. Pengguna cukup mengganti teks dan warna untuk mendapatkan presentasi kelas dunia.',
        author: "Elena Rostova",
        role: 'Desainer Komunitas',
        company: 'DesignFlow Community Marketplace',
        metricHighlight: 'Rating 4.9 ★ Terverifikasi',
      }),
      createClosingSlide('mkt_d2c_su_s10', PALETTES.amberWarmth, {
        title: 'Terima Kasih Telah Menggunakan Template Ini',
        message: 'Dibuat dengan penuh dedikasi oleh kreator komunitas. Beri ulasan bintang lima dan bagikan kepada rekan Anda jika template ini bermanfaat.',
        contact: {
          email: 'creator@designflow-community.io',
          website: 'https://designflow.io/templates/' + "mkt_d2c_sustainable_food",
        },
      })
    ],
  },
  {
    id: "mkt_devtools_rust_engine",
    name: "Rust High-Performance Web Engine",
    category: 'slide',
    description: "Deck kilat 7 slide untuk peluncuran framework open-source web berkecepatan tinggi.",
    icon: "Terminal",
    badge: "7 Slide • DevTools",
    author: "Daniel Kim",
    downloads: 1550,
    slides: [
      createCoverSlide('mkt_devtoo_s1', PALETTES.cyberDark, {
        kicker: "Open Source Pitch",
        title: "VoltEngine: Ultra-Fast Web Server Framework",
        subtitle: "Mengeksekusi 1 juta request per detik dengan konsumsi memori hanya 15 megabyte",
        author: "Daniel Kim",
        institutionOrRole: "Kontributor Komunitas DesignFlow",
        badgeText: "7 Slide • DevTools",
      }),
      createAgendaSlide('mkt_devtoo_s2', PALETTES.cyberDark, {
        title: 'Ikhtisar & Struktur Presentasi',
        items: [
          { number: '01', title: 'Tantangan & Peluang', desc: 'Analisis kondisi lapangan dan kebutuhan esensial.' },
          { number: '02', title: 'Solusi & Fitur Inti', desc: 'Pendekatan terpadu yang memecahkan masalah pengguna.' },
          { number: '03', title: 'Bukti Kinerja & Metrik', desc: 'Pencapaian terukur dan hasil pengujian lapangan.' },
          { number: '04', title: 'Rencana Kerja & Tanya Jawab', desc: 'Jadwal rilis, langkah selanjutnya, dan kontak tindak lanjut.' },
        ],
      }),
      createProblemSlide('mkt_devtoo_s3', PALETTES.cyberDark, {
        title: 'Tantangan Utama & Masalah Pengguna',
        leadText: 'Kebutuhan mendesak yang belum terlayani dengan solusi konvensional',
        cards: [
          { tag: 'Kendala 1', title: 'Inefisiensi Operasional', desc: 'Banyak waktu terbuang akibat alur kerja manual yang belum terintegrasi.', metric: 'Inefisiensi 65%' },
          { tag: 'Kendala 2', title: 'Biaya Pengeluaran Tinggi', desc: 'Sistem lama memerlukan biaya pemeliharaan besar tanpa hasil optimal.', metric: 'Biaya Tinggi' },
          { tag: 'Kendala 3', title: 'Pengalaman Pengguna Kaku', desc: 'Pengguna mengeluhkan antarmuka yang membingungkan dan lambat.', metric: 'Drop-off 42%' },
        ],
      }),
      createSolutionSlide('mkt_devtoo_s4', PALETTES.cyberDark, {
        title: 'Pilar Solusi & Keunggulan Inovasi',
        leadText: 'Arsitektur modern yang menghadirkan kepraktisan dan kecepatan',
        pillars: [
          { tag: 'Pilar 1', title: 'Otomasi Terintegrasi', desc: 'Menghilangkan tugas repetitif dengan otomatisasi alur kerja cerdas.', highlight: '100% Cepat' },
          { tag: 'Pilar 2', title: 'Antarmuka Intuitif', desc: 'Desain bersih dan modern yang nyaman digunakan oleh siapa saja.', highlight: 'Mudah Dipakai' },
          { tag: 'Pilar 3', title: 'Keandalan Skalabilitas', desc: 'Sistem siap berkembang mengikuti lonjakan kebutuhan pengguna.', highlight: 'Skalabilitas Tinggi' },
        ],
      }),
      createPipelineSlide('mkt_devtoo_s5', PALETTES.cyberDark, {
        title: 'Alur Proses & Arsitektur Kerja',
        steps: [
          { step: '1', title: 'Inisiasi & Masukan', desc: 'Pengumpulan data awal dari pengguna secara terstruktur.', techBadge: 'Input Layer' },
          { step: '2', title: 'Pemrosesan Cerdas', desc: 'Eksekusi alur kerja menggunakan logika algoritma mutakhir.', techBadge: 'Core Engine' },
          { step: '3', title: 'Validasi & Verifikasi', desc: 'Pengecekan kualitas untuk memastikan hasil akurat tanpa cacat.', techBadge: 'Quality Check' },
          { step: '4', title: 'Penyampaian Nilai', desc: 'Menghasilkan luaran nyata yang langsung dirasakan manfaatnya.', techBadge: 'Delivery' },
        ],
      }),
      createMetricsSlide('mkt_devtoo_s6', PALETTES.cyberDark, {
        title: 'Pencapaian Kunci & Metrik Kinerja',
        metrics: [
          { value: '3.8x', label: 'Peningkatan Kecepatan', trend: '+280% Efisiensi', desc: 'Mempersingkat waktu tunggu proses dari hari ke menit.' },
          { value: '99.2%', label: 'Tingkat Kepuasan Pengguna', trend: 'Sangat Puas', desc: 'Berdasarkan umpan balik langsung dari ratusan pengguna aktif.' },
          { value: '-45%', label: 'Penghematan Biaya', trend: 'Investasi Efisien', desc: 'Menekan pemborosan modal operasional secara konsisten.' },
        ],
      }),
      createComparisonSlide('mkt_devtoo_s7', PALETTES.cyberDark, {
        title: 'Perbandingan: Metode Lama vs Pendekatan Baru',
        leftTitle: 'Pendekatan Tradisional',
        leftPoints: ['Proses lambat dan memakan banyak waktu tenaga kerja.', 'Rentan terhadap kesalahan manusia (human error).', 'Biaya pemeliharaan yang terus meningkat dari waktu ke waktu.'],
        rightTitle: 'Solusi Modern Komunitas',
        rightPoints: ['Proses instan otomatis dengan akurasi terjamin tinggi.', 'Tampilan ramah pengguna yang mudah dipelajari seketika.', 'Penghematan biaya signifikan dengan fleksibilitas jangka panjang.'],
      }),
      createClosingSlide('mkt_devtoo_s7', PALETTES.cyberDark, {
        title: 'Terima Kasih Telah Menggunakan Template Ini',
        message: 'Dibuat dengan penuh dedikasi oleh kreator komunitas. Beri ulasan bintang lima dan bagikan kepada rekan Anda jika template ini bermanfaat.',
        contact: {
          email: 'creator@designflow-community.io',
          website: 'https://designflow.io/templates/' + "mkt_devtools_rust_engine",
        },
      })
    ],
  }
];
