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

export const WIREFRAME_PRODUCT_TEMPLATES: MarketplaceItem[] = [
  {
    id: "mkt_wire_design_system_tokens",
    name: "Design System & Component Library",
    category: 'slide',
    description: "Spesifikasi sistem desain antarmuka 16 slide: token warna, skala tipografi, grid, dan komponen siap pakai.",
    icon: "Layout",
    badge: "16 Slide • Design System",
    author: "Priya Patel",
    downloads: 2980,
    slides: [
      createCoverSlide('mkt_wire_d_s1', PALETTES.midnightPurple, {
        kicker: "Aura UI Design System v3.2",
        title: "Aura UI: Standarisasi Antarmuka Digital",
        subtitle: "Sinkronisasi token Figma ke kode komponen React dengan sertifikasi aksesibilitas penuh",
        author: "Priya Patel",
        institutionOrRole: "Kontributor Komunitas DesignFlow",
        badgeText: "16 Slide • Design System",
      }),
      createAgendaSlide('mkt_wire_d_s2', PALETTES.midnightPurple, {
        title: 'Ikhtisar & Struktur Presentasi',
        items: [
          { number: '01', title: 'Tantangan & Peluang', desc: 'Analisis kondisi lapangan dan kebutuhan esensial.' },
          { number: '02', title: 'Solusi & Fitur Inti', desc: 'Pendekatan terpadu yang memecahkan masalah pengguna.' },
          { number: '03', title: 'Bukti Kinerja & Metrik', desc: 'Pencapaian terukur dan hasil pengujian lapangan.' },
          { number: '04', title: 'Rencana Kerja & Tanya Jawab', desc: 'Jadwal rilis, langkah selanjutnya, dan kontak tindak lanjut.' },
        ],
      }),
      createProblemSlide('mkt_wire_d_s3', PALETTES.midnightPurple, {
        title: 'Tantangan Utama & Masalah Pengguna',
        leadText: 'Kebutuhan mendesak yang belum terlayani dengan solusi konvensional',
        cards: [
          { tag: 'Kendala 1', title: 'Inefisiensi Operasional', desc: 'Banyak waktu terbuang akibat alur kerja manual yang belum terintegrasi.', metric: 'Inefisiensi 65%' },
          { tag: 'Kendala 2', title: 'Biaya Pengeluaran Tinggi', desc: 'Sistem lama memerlukan biaya pemeliharaan besar tanpa hasil optimal.', metric: 'Biaya Tinggi' },
          { tag: 'Kendala 3', title: 'Pengalaman Pengguna Kaku', desc: 'Pengguna mengeluhkan antarmuka yang membingungkan dan lambat.', metric: 'Drop-off 42%' },
        ],
      }),
      createSolutionSlide('mkt_wire_d_s4', PALETTES.midnightPurple, {
        title: 'Pilar Solusi & Keunggulan Inovasi',
        leadText: 'Arsitektur modern yang menghadirkan kepraktisan dan kecepatan',
        pillars: [
          { tag: 'Pilar 1', title: 'Otomasi Terintegrasi', desc: 'Menghilangkan tugas repetitif dengan otomatisasi alur kerja cerdas.', highlight: '100% Cepat' },
          { tag: 'Pilar 2', title: 'Antarmuka Intuitif', desc: 'Desain bersih dan modern yang nyaman digunakan oleh siapa saja.', highlight: 'Mudah Dipakai' },
          { tag: 'Pilar 3', title: 'Keandalan Skalabilitas', desc: 'Sistem siap berkembang mengikuti lonjakan kebutuhan pengguna.', highlight: 'Skalabilitas Tinggi' },
        ],
      }),
      createPipelineSlide('mkt_wire_d_s5', PALETTES.midnightPurple, {
        title: 'Alur Proses & Arsitektur Kerja',
        steps: [
          { step: '1', title: 'Inisiasi & Masukan', desc: 'Pengumpulan data awal dari pengguna secara terstruktur.', techBadge: 'Input Layer' },
          { step: '2', title: 'Pemrosesan Cerdas', desc: 'Eksekusi alur kerja menggunakan logika algoritma mutakhir.', techBadge: 'Core Engine' },
          { step: '3', title: 'Validasi & Verifikasi', desc: 'Pengecekan kualitas untuk memastikan hasil akurat tanpa cacat.', techBadge: 'Quality Check' },
          { step: '4', title: 'Penyampaian Nilai', desc: 'Menghasilkan luaran nyata yang langsung dirasakan manfaatnya.', techBadge: 'Delivery' },
        ],
      }),
      createMetricsSlide('mkt_wire_d_s6', PALETTES.midnightPurple, {
        title: 'Pencapaian Kunci & Metrik Kinerja',
        metrics: [
          { value: '3.8x', label: 'Peningkatan Kecepatan', trend: '+280% Efisiensi', desc: 'Mempersingkat waktu tunggu proses dari hari ke menit.' },
          { value: '99.2%', label: 'Tingkat Kepuasan Pengguna', trend: 'Sangat Puas', desc: 'Berdasarkan umpan balik langsung dari ratusan pengguna aktif.' },
          { value: '-45%', label: 'Penghematan Biaya', trend: 'Investasi Efisien', desc: 'Menekan pemborosan modal operasional secara konsisten.' },
        ],
      }),
      createComparisonSlide('mkt_wire_d_s7', PALETTES.midnightPurple, {
        title: 'Perbandingan: Metode Lama vs Pendekatan Baru',
        leftTitle: 'Pendekatan Tradisional',
        leftPoints: ['Proses lambat dan memakan banyak waktu tenaga kerja.', 'Rentan terhadap kesalahan manusia (human error).', 'Biaya pemeliharaan yang terus meningkat dari waktu ke waktu.'],
        rightTitle: 'Solusi Modern Komunitas',
        rightPoints: ['Proses instan otomatis dengan akurasi terjamin tinggi.', 'Tampilan ramah pengguna yang mudah dipelajari seketika.', 'Penghematan biaya signifikan dengan fleksibilitas jangka panjang.'],
      }),
      createTimelineSlide('mkt_wire_d_s8', PALETTES.midnightPurple, {
        title: 'Peta Jalan Pelaksanaan & Milestone',
        phases: [
          { phase: 'Tahap 1', period: 'Bulan 1', title: 'Persiapan & Pengujian Awal', deliverables: 'Uji purwarupa dan verifikasi spesifikasi kebutuhan.', status: 'Selesai' },
          { phase: 'Tahap 2', period: 'Bulan 2', title: 'Peluncuran Terbatas (Pilot)', deliverables: 'Penerapan pada kelompok pengguna pertama dengan pendampingan.', status: 'Berjalan' },
          { phase: 'Tahap 3', period: 'Bulan 3', title: 'Ekspansi Skala Penuh', deliverables: 'Peluncuran resmi ke seluruh ekosistem komunitas.', status: 'Direncanakan' },
        ],
      }),
      createTeamSlide('mkt_wire_d_s9', PALETTES.midnightPurple, {
        title: 'Tim Kreator & Kontributor',
        members: [
          { name: "Priya Patel", role: 'Lead Template Designer', background: 'Desainer berpengalaman dengan ribuan karya di marketplace.', tag: 'Kreator Utama' },
          { name: 'Riko Santoso', role: 'Technical Contributor', background: 'Spesialis optimalisasi tata letak kanvas dan tipografi.', tag: 'Kontributor' },
          { name: 'Sarah Jessica', role: 'UX Consultant', background: 'Konsultan kegunaan antarmuka pengguna bersertifikasi.', tag: 'Konsultan UX' },
        ],
      }),
      createQuoteSlide('mkt_wire_d_s10', PALETTES.midnightPurple, {
        quote: 'Template ini dirancang untuk kemudahan adaptasi penuh. Pengguna cukup mengganti teks dan warna untuk mendapatkan presentasi kelas dunia.',
        author: "Priya Patel",
        role: 'Desainer Komunitas',
        company: 'DesignFlow Community Marketplace',
        metricHighlight: 'Rating 4.9 ★ Terverifikasi',
      }),
      createWireframeSlide('mkt_wire_d_s11', PALETTES.midnightPurple, {
        title: 'Demonstrasi Desain Antarmuka',
        screenTitle: 'App Dashboard',
        sidebarItems: ['Beranda', 'Analisis Data', 'Pengaturan Akun'],
        contentCards: [
          { title: 'Ringkasan Aktivitas Harian', subtitle: 'Statistik transaksi dan pertumbuhan pengguna real-time.', metric: '+34%' },
          { title: 'Status Integrasi Sistem', subtitle: 'Seluruh layanan terhubung aman dengan enkripsi data penuh.' },
        ],
      }),
      createFinancialSlide('mkt_wire_d_s12', PALETTES.midnightPurple, {
        title: 'Proyeksi Pertumbuhan & Anggaran',
        cards: [
          { title: 'Estimasi Nilai Manfaat', mainStat: '$120k', subStat: 'Penghematan Tahunan', desc: 'Optimalisasi alur kerja memangkas biaya tidak perlu.' },
          { title: 'Tingkat Imbal Hasil', mainStat: '3.4x', subStat: 'ROI Positif', desc: 'Investasi kembali dalam waktu kurang dari 6 bulan pemakaian.' },
          { title: 'Efisiensi Waktu Kerja', mainStat: '14 Jam', subStat: 'Hemat per Karyawan/Minggu', desc: 'Memberi ruang bagi staf untuk fokus pada inovasi bernilai tinggi.' },
        ],
      }),
      createProblemSlide('mkt_wire_d_s13', PALETTES.midnightPurple, {
        title: 'Manajemen Risiko & Keamanan',
        leadText: 'Langkah preventif untuk menjaga keandalan operasional setiap saat',
        cards: [
          { tag: 'Keamanan', title: 'Perlindungan Enkripsi Teruji', desc: 'Data terlindungi dengan standar enkripsi militer AES-256.', metric: 'AES-256' },
          { tag: 'Cadangan', title: 'Pencadangan Otomatis Cloud', desc: 'Pemulihan data instan jika terjadi gangguan tak terduga.', metric: 'Backup 100%' },
          { tag: 'Dukungan', title: 'Dukungan Komunitas 24/7', desc: 'Panduan lengkap dan forum bantuan pengguna yang aktif.', metric: 'Bantuan 24/7' },
        ],
      }),
      createSolutionSlide('mkt_wire_d_s14', PALETTES.midnightPurple, {
        title: 'Rencana Pengembangan Versi Selanjutnya',
        leadText: 'Inovasi berkelanjutan yang akan dihadirkan dalam pembaruan berikutnya',
        pillars: [
          { tag: 'Fitur Baru', title: 'Modul Integrasi AI Cerdas', desc: 'Otomatisasi pengisian konten cerdas langsung di dalam slide.', highlight: 'AI-Powered' },
          { tag: 'Kolaborasi', title: 'Penyuntingan Bersama Real-Time', desc: 'Bekerja bersama rekan tim secara langsung di satu kanvas.', highlight: 'Live Collab' },
          { tag: 'Tema Luas', title: 'Koleksi 20 Palet Warna Baru', desc: 'Menyesuaikan tampilan dengan identitas merek dalam satu klik.', highlight: '20 Tema Siap Pakai' },
        ],
      }),
      createMetricsSlide('mkt_wire_d_s15', PALETTES.midnightPurple, {
        title: 'Evaluasi Dampak Menyeluruh',
        metrics: [
          { value: '100%', label: 'Kesesuaian Standar Desain', trend: 'Presisi', desc: 'Seluruh komponen proporsional dan responsif di semua resolusi layar.' },
          { value: '4.9/5', label: 'Skor Penilaian Komunitas', trend: 'Rekomendasi Utama', desc: 'Berdasarkan ulasan ratusan pengguna yang telah mengunduh.' },
          { value: '0 Error', label: 'Bebas Kendala Teknis', trend: 'Kualitas Teruji', desc: 'Telah melalui proses kurasi ketat sebelum dipublikasikan.' },
        ],
      }),
      createPipelineSlide('mkt_wire_d_s16', PALETTES.midnightPurple, {
        title: 'Standar Prosedur Pemeliharaan',
        steps: [
          { step: 'A', title: 'Pemeriksaan Rutin', desc: 'Audit berkala untuk memastikan seluruh link aset tetap aktif.', techBadge: 'Audit Bulanan' },
          { step: 'B', title: 'Pembaruan Komponen', desc: 'Penyempurnaan elemen grafis mengikuti tren desain terkini.', techBadge: 'Update Rutin' },
          { step: 'C', title: 'Respons Komunitas', desc: 'Menampung saran perbaikan dari para pengguna setia.', techBadge: 'User Feedback' },
          { step: 'D', title: 'Rilis Pembaruan', desc: 'Penerbitan versi baru secara otomatis ke seluruh pengunduh.', techBadge: 'Auto-Update' },
        ],
      }),
      createClosingSlide('mkt_wire_d_s17', PALETTES.midnightPurple, {
        title: 'Terima Kasih Telah Menggunakan Template Ini',
        message: 'Dibuat dengan penuh dedikasi oleh kreator komunitas. Beri ulasan bintang lima dan bagikan kepada rekan Anda jika template ini bermanfaat.',
        contact: {
          email: 'creator@designflow-community.io',
          website: 'https://designflow.io/templates/' + "mkt_wire_design_system_tokens",
        },
      })
    ],
  },
  {
    id: "mkt_wire_mobile_app_ux_audit",
    name: "Mobile App UX Redesign Case Study",
    category: 'slide',
    description: "Studi kasus portofolio desain UX mobile: pemetaan user journey, alur pendaftaran KYC, dan uji usability terukur.",
    icon: "Smartphone",
    badge: "10 Slide • UX Case Study",
    author: "Liam Cooper",
    downloads: 2340,
    slides: [
      createCoverSlide('mkt_wire_m_s1', PALETTES.cyberDark, {
        kicker: "Fintech UX Case Study",
        title: "Redesigning Mobile Micro-Investment",
        subtitle: "Meningkatkan konversi pendaftaran sebesar 64% melalui penyederhanaan alur dan gamifikasi ceria",
        author: "Liam Cooper",
        institutionOrRole: "Kontributor Komunitas DesignFlow",
        badgeText: "10 Slide • UX Case Study",
      }),
      createAgendaSlide('mkt_wire_m_s2', PALETTES.cyberDark, {
        title: 'Ikhtisar & Struktur Presentasi',
        items: [
          { number: '01', title: 'Tantangan & Peluang', desc: 'Analisis kondisi lapangan dan kebutuhan esensial.' },
          { number: '02', title: 'Solusi & Fitur Inti', desc: 'Pendekatan terpadu yang memecahkan masalah pengguna.' },
          { number: '03', title: 'Bukti Kinerja & Metrik', desc: 'Pencapaian terukur dan hasil pengujian lapangan.' },
          { number: '04', title: 'Rencana Kerja & Tanya Jawab', desc: 'Jadwal rilis, langkah selanjutnya, dan kontak tindak lanjut.' },
        ],
      }),
      createProblemSlide('mkt_wire_m_s3', PALETTES.cyberDark, {
        title: 'Tantangan Utama & Masalah Pengguna',
        leadText: 'Kebutuhan mendesak yang belum terlayani dengan solusi konvensional',
        cards: [
          { tag: 'Kendala 1', title: 'Inefisiensi Operasional', desc: 'Banyak waktu terbuang akibat alur kerja manual yang belum terintegrasi.', metric: 'Inefisiensi 65%' },
          { tag: 'Kendala 2', title: 'Biaya Pengeluaran Tinggi', desc: 'Sistem lama memerlukan biaya pemeliharaan besar tanpa hasil optimal.', metric: 'Biaya Tinggi' },
          { tag: 'Kendala 3', title: 'Pengalaman Pengguna Kaku', desc: 'Pengguna mengeluhkan antarmuka yang membingungkan dan lambat.', metric: 'Drop-off 42%' },
        ],
      }),
      createSolutionSlide('mkt_wire_m_s4', PALETTES.cyberDark, {
        title: 'Pilar Solusi & Keunggulan Inovasi',
        leadText: 'Arsitektur modern yang menghadirkan kepraktisan dan kecepatan',
        pillars: [
          { tag: 'Pilar 1', title: 'Otomasi Terintegrasi', desc: 'Menghilangkan tugas repetitif dengan otomatisasi alur kerja cerdas.', highlight: '100% Cepat' },
          { tag: 'Pilar 2', title: 'Antarmuka Intuitif', desc: 'Desain bersih dan modern yang nyaman digunakan oleh siapa saja.', highlight: 'Mudah Dipakai' },
          { tag: 'Pilar 3', title: 'Keandalan Skalabilitas', desc: 'Sistem siap berkembang mengikuti lonjakan kebutuhan pengguna.', highlight: 'Skalabilitas Tinggi' },
        ],
      }),
      createPipelineSlide('mkt_wire_m_s5', PALETTES.cyberDark, {
        title: 'Alur Proses & Arsitektur Kerja',
        steps: [
          { step: '1', title: 'Inisiasi & Masukan', desc: 'Pengumpulan data awal dari pengguna secara terstruktur.', techBadge: 'Input Layer' },
          { step: '2', title: 'Pemrosesan Cerdas', desc: 'Eksekusi alur kerja menggunakan logika algoritma mutakhir.', techBadge: 'Core Engine' },
          { step: '3', title: 'Validasi & Verifikasi', desc: 'Pengecekan kualitas untuk memastikan hasil akurat tanpa cacat.', techBadge: 'Quality Check' },
          { step: '4', title: 'Penyampaian Nilai', desc: 'Menghasilkan luaran nyata yang langsung dirasakan manfaatnya.', techBadge: 'Delivery' },
        ],
      }),
      createMetricsSlide('mkt_wire_m_s6', PALETTES.cyberDark, {
        title: 'Pencapaian Kunci & Metrik Kinerja',
        metrics: [
          { value: '3.8x', label: 'Peningkatan Kecepatan', trend: '+280% Efisiensi', desc: 'Mempersingkat waktu tunggu proses dari hari ke menit.' },
          { value: '99.2%', label: 'Tingkat Kepuasan Pengguna', trend: 'Sangat Puas', desc: 'Berdasarkan umpan balik langsung dari ratusan pengguna aktif.' },
          { value: '-45%', label: 'Penghematan Biaya', trend: 'Investasi Efisien', desc: 'Menekan pemborosan modal operasional secara konsisten.' },
        ],
      }),
      createComparisonSlide('mkt_wire_m_s7', PALETTES.cyberDark, {
        title: 'Perbandingan: Metode Lama vs Pendekatan Baru',
        leftTitle: 'Pendekatan Tradisional',
        leftPoints: ['Proses lambat dan memakan banyak waktu tenaga kerja.', 'Rentan terhadap kesalahan manusia (human error).', 'Biaya pemeliharaan yang terus meningkat dari waktu ke waktu.'],
        rightTitle: 'Solusi Modern Komunitas',
        rightPoints: ['Proses instan otomatis dengan akurasi terjamin tinggi.', 'Tampilan ramah pengguna yang mudah dipelajari seketika.', 'Penghematan biaya signifikan dengan fleksibilitas jangka panjang.'],
      }),
      createTimelineSlide('mkt_wire_m_s8', PALETTES.cyberDark, {
        title: 'Peta Jalan Pelaksanaan & Milestone',
        phases: [
          { phase: 'Tahap 1', period: 'Bulan 1', title: 'Persiapan & Pengujian Awal', deliverables: 'Uji purwarupa dan verifikasi spesifikasi kebutuhan.', status: 'Selesai' },
          { phase: 'Tahap 2', period: 'Bulan 2', title: 'Peluncuran Terbatas (Pilot)', deliverables: 'Penerapan pada kelompok pengguna pertama dengan pendampingan.', status: 'Berjalan' },
          { phase: 'Tahap 3', period: 'Bulan 3', title: 'Ekspansi Skala Penuh', deliverables: 'Peluncuran resmi ke seluruh ekosistem komunitas.', status: 'Direncanakan' },
        ],
      }),
      createTeamSlide('mkt_wire_m_s9', PALETTES.cyberDark, {
        title: 'Tim Kreator & Kontributor',
        members: [
          { name: "Liam Cooper", role: 'Lead Template Designer', background: 'Desainer berpengalaman dengan ribuan karya di marketplace.', tag: 'Kreator Utama' },
          { name: 'Riko Santoso', role: 'Technical Contributor', background: 'Spesialis optimalisasi tata letak kanvas dan tipografi.', tag: 'Kontributor' },
          { name: 'Sarah Jessica', role: 'UX Consultant', background: 'Konsultan kegunaan antarmuka pengguna bersertifikasi.', tag: 'Konsultan UX' },
        ],
      }),
      createQuoteSlide('mkt_wire_m_s10', PALETTES.cyberDark, {
        quote: 'Template ini dirancang untuk kemudahan adaptasi penuh. Pengguna cukup mengganti teks dan warna untuk mendapatkan presentasi kelas dunia.',
        author: "Liam Cooper",
        role: 'Desainer Komunitas',
        company: 'DesignFlow Community Marketplace',
        metricHighlight: 'Rating 4.9 ★ Terverifikasi',
      }),
      createClosingSlide('mkt_wire_m_s13', PALETTES.cyberDark, {
        title: 'Terima Kasih Telah Menggunakan Template Ini',
        message: 'Dibuat dengan penuh dedikasi oleh kreator komunitas. Beri ulasan bintang lima dan bagikan kepada rekan Anda jika template ini bermanfaat.',
        contact: {
          email: 'creator@designflow-community.io',
          website: 'https://designflow.io/templates/' + "mkt_wire_mobile_app_ux_audit",
        },
      })
    ],
  },
  {
    id: "mkt_wire_ecommerce_checkout_heuristics",
    name: "E-Commerce Checkout Usability Audit",
    category: 'slide',
    description: "Audit heuristik alur checkout toko online: mengatasi keranjang belanja ditinggalkan dan guest checkout instan.",
    icon: "ShoppingCart",
    badge: "8 Slide • Usability Audit",
    author: "Julian Vance",
    downloads: 1820,
    slides: [
      createCoverSlide('mkt_wire_e_s1', PALETTES.neoBrutalist, {
        kicker: "UX Heuristic Audit Report",
        title: "Mengatasi Keranjang Belanja Ditinggalkan",
        subtitle: "Audit mendalam 12 titik hambatan pengguna dan solusi checkout satu halaman berkonversi tinggi",
        author: "Julian Vance",
        institutionOrRole: "Kontributor Komunitas DesignFlow",
        badgeText: "8 Slide • Usability Audit",
      }),
      createAgendaSlide('mkt_wire_e_s2', PALETTES.neoBrutalist, {
        title: 'Ikhtisar & Struktur Presentasi',
        items: [
          { number: '01', title: 'Tantangan & Peluang', desc: 'Analisis kondisi lapangan dan kebutuhan esensial.' },
          { number: '02', title: 'Solusi & Fitur Inti', desc: 'Pendekatan terpadu yang memecahkan masalah pengguna.' },
          { number: '03', title: 'Bukti Kinerja & Metrik', desc: 'Pencapaian terukur dan hasil pengujian lapangan.' },
          { number: '04', title: 'Rencana Kerja & Tanya Jawab', desc: 'Jadwal rilis, langkah selanjutnya, dan kontak tindak lanjut.' },
        ],
      }),
      createProblemSlide('mkt_wire_e_s3', PALETTES.neoBrutalist, {
        title: 'Tantangan Utama & Masalah Pengguna',
        leadText: 'Kebutuhan mendesak yang belum terlayani dengan solusi konvensional',
        cards: [
          { tag: 'Kendala 1', title: 'Inefisiensi Operasional', desc: 'Banyak waktu terbuang akibat alur kerja manual yang belum terintegrasi.', metric: 'Inefisiensi 65%' },
          { tag: 'Kendala 2', title: 'Biaya Pengeluaran Tinggi', desc: 'Sistem lama memerlukan biaya pemeliharaan besar tanpa hasil optimal.', metric: 'Biaya Tinggi' },
          { tag: 'Kendala 3', title: 'Pengalaman Pengguna Kaku', desc: 'Pengguna mengeluhkan antarmuka yang membingungkan dan lambat.', metric: 'Drop-off 42%' },
        ],
      }),
      createSolutionSlide('mkt_wire_e_s4', PALETTES.neoBrutalist, {
        title: 'Pilar Solusi & Keunggulan Inovasi',
        leadText: 'Arsitektur modern yang menghadirkan kepraktisan dan kecepatan',
        pillars: [
          { tag: 'Pilar 1', title: 'Otomasi Terintegrasi', desc: 'Menghilangkan tugas repetitif dengan otomatisasi alur kerja cerdas.', highlight: '100% Cepat' },
          { tag: 'Pilar 2', title: 'Antarmuka Intuitif', desc: 'Desain bersih dan modern yang nyaman digunakan oleh siapa saja.', highlight: 'Mudah Dipakai' },
          { tag: 'Pilar 3', title: 'Keandalan Skalabilitas', desc: 'Sistem siap berkembang mengikuti lonjakan kebutuhan pengguna.', highlight: 'Skalabilitas Tinggi' },
        ],
      }),
      createPipelineSlide('mkt_wire_e_s5', PALETTES.neoBrutalist, {
        title: 'Alur Proses & Arsitektur Kerja',
        steps: [
          { step: '1', title: 'Inisiasi & Masukan', desc: 'Pengumpulan data awal dari pengguna secara terstruktur.', techBadge: 'Input Layer' },
          { step: '2', title: 'Pemrosesan Cerdas', desc: 'Eksekusi alur kerja menggunakan logika algoritma mutakhir.', techBadge: 'Core Engine' },
          { step: '3', title: 'Validasi & Verifikasi', desc: 'Pengecekan kualitas untuk memastikan hasil akurat tanpa cacat.', techBadge: 'Quality Check' },
          { step: '4', title: 'Penyampaian Nilai', desc: 'Menghasilkan luaran nyata yang langsung dirasakan manfaatnya.', techBadge: 'Delivery' },
        ],
      }),
      createMetricsSlide('mkt_wire_e_s6', PALETTES.neoBrutalist, {
        title: 'Pencapaian Kunci & Metrik Kinerja',
        metrics: [
          { value: '3.8x', label: 'Peningkatan Kecepatan', trend: '+280% Efisiensi', desc: 'Mempersingkat waktu tunggu proses dari hari ke menit.' },
          { value: '99.2%', label: 'Tingkat Kepuasan Pengguna', trend: 'Sangat Puas', desc: 'Berdasarkan umpan balik langsung dari ratusan pengguna aktif.' },
          { value: '-45%', label: 'Penghematan Biaya', trend: 'Investasi Efisien', desc: 'Menekan pemborosan modal operasional secara konsisten.' },
        ],
      }),
      createComparisonSlide('mkt_wire_e_s7', PALETTES.neoBrutalist, {
        title: 'Perbandingan: Metode Lama vs Pendekatan Baru',
        leftTitle: 'Pendekatan Tradisional',
        leftPoints: ['Proses lambat dan memakan banyak waktu tenaga kerja.', 'Rentan terhadap kesalahan manusia (human error).', 'Biaya pemeliharaan yang terus meningkat dari waktu ke waktu.'],
        rightTitle: 'Solusi Modern Komunitas',
        rightPoints: ['Proses instan otomatis dengan akurasi terjamin tinggi.', 'Tampilan ramah pengguna yang mudah dipelajari seketika.', 'Penghematan biaya signifikan dengan fleksibilitas jangka panjang.'],
      }),
      createTimelineSlide('mkt_wire_e_s8', PALETTES.neoBrutalist, {
        title: 'Peta Jalan Pelaksanaan & Milestone',
        phases: [
          { phase: 'Tahap 1', period: 'Bulan 1', title: 'Persiapan & Pengujian Awal', deliverables: 'Uji purwarupa dan verifikasi spesifikasi kebutuhan.', status: 'Selesai' },
          { phase: 'Tahap 2', period: 'Bulan 2', title: 'Peluncuran Terbatas (Pilot)', deliverables: 'Penerapan pada kelompok pengguna pertama dengan pendampingan.', status: 'Berjalan' },
          { phase: 'Tahap 3', period: 'Bulan 3', title: 'Ekspansi Skala Penuh', deliverables: 'Peluncuran resmi ke seluruh ekosistem komunitas.', status: 'Direncanakan' },
        ],
      }),
      createClosingSlide('mkt_wire_e_s9', PALETTES.neoBrutalist, {
        title: 'Terima Kasih Telah Menggunakan Template Ini',
        message: 'Dibuat dengan penuh dedikasi oleh kreator komunitas. Beri ulasan bintang lima dan bagikan kepada rekan Anda jika template ini bermanfaat.',
        contact: {
          email: 'creator@designflow-community.io',
          website: 'https://designflow.io/templates/' + "mkt_wire_ecommerce_checkout_heuristics",
        },
      })
    ],
  },
  {
    id: "mkt_wire_saas_dashboard_density",
    name: "SaaS Analytics Dashboard Redesign",
    category: 'slide',
    description: "Redesain dasbor analitik cloud: sistem widget kartu drag-and-drop, opsi kepadatan data, dan tema gelap.",
    icon: "Layout",
    badge: "14 Slide • SaaS Dashboard",
    author: "Hannah Schmidt",
    downloads: 2120,
    slides: [
      createCoverSlide('mkt_wire_s_s1', PALETTES.cyberDark, {
        kicker: "Enterprise SaaS Dashboard",
        title: "Aura Analytics: Dasbor Modular Cerdas",
        subtitle: "Mengubah tumpukan data padat menjadi kartu informasi yang dapat dipersonalisasi pengguna",
        author: "Hannah Schmidt",
        institutionOrRole: "Kontributor Komunitas DesignFlow",
        badgeText: "14 Slide • SaaS Dashboard",
      }),
      createAgendaSlide('mkt_wire_s_s2', PALETTES.cyberDark, {
        title: 'Ikhtisar & Struktur Presentasi',
        items: [
          { number: '01', title: 'Tantangan & Peluang', desc: 'Analisis kondisi lapangan dan kebutuhan esensial.' },
          { number: '02', title: 'Solusi & Fitur Inti', desc: 'Pendekatan terpadu yang memecahkan masalah pengguna.' },
          { number: '03', title: 'Bukti Kinerja & Metrik', desc: 'Pencapaian terukur dan hasil pengujian lapangan.' },
          { number: '04', title: 'Rencana Kerja & Tanya Jawab', desc: 'Jadwal rilis, langkah selanjutnya, dan kontak tindak lanjut.' },
        ],
      }),
      createProblemSlide('mkt_wire_s_s3', PALETTES.cyberDark, {
        title: 'Tantangan Utama & Masalah Pengguna',
        leadText: 'Kebutuhan mendesak yang belum terlayani dengan solusi konvensional',
        cards: [
          { tag: 'Kendala 1', title: 'Inefisiensi Operasional', desc: 'Banyak waktu terbuang akibat alur kerja manual yang belum terintegrasi.', metric: 'Inefisiensi 65%' },
          { tag: 'Kendala 2', title: 'Biaya Pengeluaran Tinggi', desc: 'Sistem lama memerlukan biaya pemeliharaan besar tanpa hasil optimal.', metric: 'Biaya Tinggi' },
          { tag: 'Kendala 3', title: 'Pengalaman Pengguna Kaku', desc: 'Pengguna mengeluhkan antarmuka yang membingungkan dan lambat.', metric: 'Drop-off 42%' },
        ],
      }),
      createSolutionSlide('mkt_wire_s_s4', PALETTES.cyberDark, {
        title: 'Pilar Solusi & Keunggulan Inovasi',
        leadText: 'Arsitektur modern yang menghadirkan kepraktisan dan kecepatan',
        pillars: [
          { tag: 'Pilar 1', title: 'Otomasi Terintegrasi', desc: 'Menghilangkan tugas repetitif dengan otomatisasi alur kerja cerdas.', highlight: '100% Cepat' },
          { tag: 'Pilar 2', title: 'Antarmuka Intuitif', desc: 'Desain bersih dan modern yang nyaman digunakan oleh siapa saja.', highlight: 'Mudah Dipakai' },
          { tag: 'Pilar 3', title: 'Keandalan Skalabilitas', desc: 'Sistem siap berkembang mengikuti lonjakan kebutuhan pengguna.', highlight: 'Skalabilitas Tinggi' },
        ],
      }),
      createPipelineSlide('mkt_wire_s_s5', PALETTES.cyberDark, {
        title: 'Alur Proses & Arsitektur Kerja',
        steps: [
          { step: '1', title: 'Inisiasi & Masukan', desc: 'Pengumpulan data awal dari pengguna secara terstruktur.', techBadge: 'Input Layer' },
          { step: '2', title: 'Pemrosesan Cerdas', desc: 'Eksekusi alur kerja menggunakan logika algoritma mutakhir.', techBadge: 'Core Engine' },
          { step: '3', title: 'Validasi & Verifikasi', desc: 'Pengecekan kualitas untuk memastikan hasil akurat tanpa cacat.', techBadge: 'Quality Check' },
          { step: '4', title: 'Penyampaian Nilai', desc: 'Menghasilkan luaran nyata yang langsung dirasakan manfaatnya.', techBadge: 'Delivery' },
        ],
      }),
      createMetricsSlide('mkt_wire_s_s6', PALETTES.cyberDark, {
        title: 'Pencapaian Kunci & Metrik Kinerja',
        metrics: [
          { value: '3.8x', label: 'Peningkatan Kecepatan', trend: '+280% Efisiensi', desc: 'Mempersingkat waktu tunggu proses dari hari ke menit.' },
          { value: '99.2%', label: 'Tingkat Kepuasan Pengguna', trend: 'Sangat Puas', desc: 'Berdasarkan umpan balik langsung dari ratusan pengguna aktif.' },
          { value: '-45%', label: 'Penghematan Biaya', trend: 'Investasi Efisien', desc: 'Menekan pemborosan modal operasional secara konsisten.' },
        ],
      }),
      createComparisonSlide('mkt_wire_s_s7', PALETTES.cyberDark, {
        title: 'Perbandingan: Metode Lama vs Pendekatan Baru',
        leftTitle: 'Pendekatan Tradisional',
        leftPoints: ['Proses lambat dan memakan banyak waktu tenaga kerja.', 'Rentan terhadap kesalahan manusia (human error).', 'Biaya pemeliharaan yang terus meningkat dari waktu ke waktu.'],
        rightTitle: 'Solusi Modern Komunitas',
        rightPoints: ['Proses instan otomatis dengan akurasi terjamin tinggi.', 'Tampilan ramah pengguna yang mudah dipelajari seketika.', 'Penghematan biaya signifikan dengan fleksibilitas jangka panjang.'],
      }),
      createTimelineSlide('mkt_wire_s_s8', PALETTES.cyberDark, {
        title: 'Peta Jalan Pelaksanaan & Milestone',
        phases: [
          { phase: 'Tahap 1', period: 'Bulan 1', title: 'Persiapan & Pengujian Awal', deliverables: 'Uji purwarupa dan verifikasi spesifikasi kebutuhan.', status: 'Selesai' },
          { phase: 'Tahap 2', period: 'Bulan 2', title: 'Peluncuran Terbatas (Pilot)', deliverables: 'Penerapan pada kelompok pengguna pertama dengan pendampingan.', status: 'Berjalan' },
          { phase: 'Tahap 3', period: 'Bulan 3', title: 'Ekspansi Skala Penuh', deliverables: 'Peluncuran resmi ke seluruh ekosistem komunitas.', status: 'Direncanakan' },
        ],
      }),
      createTeamSlide('mkt_wire_s_s9', PALETTES.cyberDark, {
        title: 'Tim Kreator & Kontributor',
        members: [
          { name: "Hannah Schmidt", role: 'Lead Template Designer', background: 'Desainer berpengalaman dengan ribuan karya di marketplace.', tag: 'Kreator Utama' },
          { name: 'Riko Santoso', role: 'Technical Contributor', background: 'Spesialis optimalisasi tata letak kanvas dan tipografi.', tag: 'Kontributor' },
          { name: 'Sarah Jessica', role: 'UX Consultant', background: 'Konsultan kegunaan antarmuka pengguna bersertifikasi.', tag: 'Konsultan UX' },
        ],
      }),
      createQuoteSlide('mkt_wire_s_s10', PALETTES.cyberDark, {
        quote: 'Template ini dirancang untuk kemudahan adaptasi penuh. Pengguna cukup mengganti teks dan warna untuk mendapatkan presentasi kelas dunia.',
        author: "Hannah Schmidt",
        role: 'Desainer Komunitas',
        company: 'DesignFlow Community Marketplace',
        metricHighlight: 'Rating 4.9 ★ Terverifikasi',
      }),
      createWireframeSlide('mkt_wire_s_s11', PALETTES.cyberDark, {
        title: 'Demonstrasi Desain Antarmuka',
        screenTitle: 'App Dashboard',
        sidebarItems: ['Beranda', 'Analisis Data', 'Pengaturan Akun'],
        contentCards: [
          { title: 'Ringkasan Aktivitas Harian', subtitle: 'Statistik transaksi dan pertumbuhan pengguna real-time.', metric: '+34%' },
          { title: 'Status Integrasi Sistem', subtitle: 'Seluruh layanan terhubung aman dengan enkripsi data penuh.' },
        ],
      }),
      createFinancialSlide('mkt_wire_s_s12', PALETTES.cyberDark, {
        title: 'Proyeksi Pertumbuhan & Anggaran',
        cards: [
          { title: 'Estimasi Nilai Manfaat', mainStat: '$120k', subStat: 'Penghematan Tahunan', desc: 'Optimalisasi alur kerja memangkas biaya tidak perlu.' },
          { title: 'Tingkat Imbal Hasil', mainStat: '3.4x', subStat: 'ROI Positif', desc: 'Investasi kembali dalam waktu kurang dari 6 bulan pemakaian.' },
          { title: 'Efisiensi Waktu Kerja', mainStat: '14 Jam', subStat: 'Hemat per Karyawan/Minggu', desc: 'Memberi ruang bagi staf untuk fokus pada inovasi bernilai tinggi.' },
        ],
      }),
      createProblemSlide('mkt_wire_s_s13', PALETTES.cyberDark, {
        title: 'Manajemen Risiko & Keamanan',
        leadText: 'Langkah preventif untuk menjaga keandalan operasional setiap saat',
        cards: [
          { tag: 'Keamanan', title: 'Perlindungan Enkripsi Teruji', desc: 'Data terlindungi dengan standar enkripsi militer AES-256.', metric: 'AES-256' },
          { tag: 'Cadangan', title: 'Pencadangan Otomatis Cloud', desc: 'Pemulihan data instan jika terjadi gangguan tak terduga.', metric: 'Backup 100%' },
          { tag: 'Dukungan', title: 'Dukungan Komunitas 24/7', desc: 'Panduan lengkap dan forum bantuan pengguna yang aktif.', metric: 'Bantuan 24/7' },
        ],
      }),
      createSolutionSlide('mkt_wire_s_s14', PALETTES.cyberDark, {
        title: 'Rencana Pengembangan Versi Selanjutnya',
        leadText: 'Inovasi berkelanjutan yang akan dihadirkan dalam pembaruan berikutnya',
        pillars: [
          { tag: 'Fitur Baru', title: 'Modul Integrasi AI Cerdas', desc: 'Otomatisasi pengisian konten cerdas langsung di dalam slide.', highlight: 'AI-Powered' },
          { tag: 'Kolaborasi', title: 'Penyuntingan Bersama Real-Time', desc: 'Bekerja bersama rekan tim secara langsung di satu kanvas.', highlight: 'Live Collab' },
          { tag: 'Tema Luas', title: 'Koleksi 20 Palet Warna Baru', desc: 'Menyesuaikan tampilan dengan identitas merek dalam satu klik.', highlight: '20 Tema Siap Pakai' },
        ],
      }),
      createClosingSlide('mkt_wire_s_s15', PALETTES.cyberDark, {
        title: 'Terima Kasih Telah Menggunakan Template Ini',
        message: 'Dibuat dengan penuh dedikasi oleh kreator komunitas. Beri ulasan bintang lima dan bagikan kepada rekan Anda jika template ini bermanfaat.',
        contact: {
          email: 'creator@designflow-community.io',
          website: 'https://designflow.io/templates/' + "mkt_wire_saas_dashboard_density",
        },
      })
    ],
  },
  {
    id: "mkt_wire_persona_empathy_map",
    name: "User Persona & Empathy Mapping",
    category: 'slide',
    description: "Dokumentasi riset pengguna: profil 3 arketipe persona, peta empati konsumen, dan matriks prioritas fitur.",
    icon: "Users",
    badge: "12 Slide • Riset Pengguna",
    author: "Taro Tanaka",
    downloads: 1540,
    slides: [
      createCoverSlide('mkt_wire_p_s1', PALETTES.cleanMinimalDark, {
        kicker: "User Research Insights 2026",
        title: "Mendengar Suara Konsumen Daring",
        subtitle: "Sintesis wawancara kualitatif mendalam untuk menemukan motivasi tersembunyi pembeli",
        author: "Taro Tanaka",
        institutionOrRole: "Kontributor Komunitas DesignFlow",
        badgeText: "12 Slide • Riset Pengguna",
      }),
      createAgendaSlide('mkt_wire_p_s2', PALETTES.cleanMinimalDark, {
        title: 'Ikhtisar & Struktur Presentasi',
        items: [
          { number: '01', title: 'Tantangan & Peluang', desc: 'Analisis kondisi lapangan dan kebutuhan esensial.' },
          { number: '02', title: 'Solusi & Fitur Inti', desc: 'Pendekatan terpadu yang memecahkan masalah pengguna.' },
          { number: '03', title: 'Bukti Kinerja & Metrik', desc: 'Pencapaian terukur dan hasil pengujian lapangan.' },
          { number: '04', title: 'Rencana Kerja & Tanya Jawab', desc: 'Jadwal rilis, langkah selanjutnya, dan kontak tindak lanjut.' },
        ],
      }),
      createProblemSlide('mkt_wire_p_s3', PALETTES.cleanMinimalDark, {
        title: 'Tantangan Utama & Masalah Pengguna',
        leadText: 'Kebutuhan mendesak yang belum terlayani dengan solusi konvensional',
        cards: [
          { tag: 'Kendala 1', title: 'Inefisiensi Operasional', desc: 'Banyak waktu terbuang akibat alur kerja manual yang belum terintegrasi.', metric: 'Inefisiensi 65%' },
          { tag: 'Kendala 2', title: 'Biaya Pengeluaran Tinggi', desc: 'Sistem lama memerlukan biaya pemeliharaan besar tanpa hasil optimal.', metric: 'Biaya Tinggi' },
          { tag: 'Kendala 3', title: 'Pengalaman Pengguna Kaku', desc: 'Pengguna mengeluhkan antarmuka yang membingungkan dan lambat.', metric: 'Drop-off 42%' },
        ],
      }),
      createSolutionSlide('mkt_wire_p_s4', PALETTES.cleanMinimalDark, {
        title: 'Pilar Solusi & Keunggulan Inovasi',
        leadText: 'Arsitektur modern yang menghadirkan kepraktisan dan kecepatan',
        pillars: [
          { tag: 'Pilar 1', title: 'Otomasi Terintegrasi', desc: 'Menghilangkan tugas repetitif dengan otomatisasi alur kerja cerdas.', highlight: '100% Cepat' },
          { tag: 'Pilar 2', title: 'Antarmuka Intuitif', desc: 'Desain bersih dan modern yang nyaman digunakan oleh siapa saja.', highlight: 'Mudah Dipakai' },
          { tag: 'Pilar 3', title: 'Keandalan Skalabilitas', desc: 'Sistem siap berkembang mengikuti lonjakan kebutuhan pengguna.', highlight: 'Skalabilitas Tinggi' },
        ],
      }),
      createPipelineSlide('mkt_wire_p_s5', PALETTES.cleanMinimalDark, {
        title: 'Alur Proses & Arsitektur Kerja',
        steps: [
          { step: '1', title: 'Inisiasi & Masukan', desc: 'Pengumpulan data awal dari pengguna secara terstruktur.', techBadge: 'Input Layer' },
          { step: '2', title: 'Pemrosesan Cerdas', desc: 'Eksekusi alur kerja menggunakan logika algoritma mutakhir.', techBadge: 'Core Engine' },
          { step: '3', title: 'Validasi & Verifikasi', desc: 'Pengecekan kualitas untuk memastikan hasil akurat tanpa cacat.', techBadge: 'Quality Check' },
          { step: '4', title: 'Penyampaian Nilai', desc: 'Menghasilkan luaran nyata yang langsung dirasakan manfaatnya.', techBadge: 'Delivery' },
        ],
      }),
      createMetricsSlide('mkt_wire_p_s6', PALETTES.cleanMinimalDark, {
        title: 'Pencapaian Kunci & Metrik Kinerja',
        metrics: [
          { value: '3.8x', label: 'Peningkatan Kecepatan', trend: '+280% Efisiensi', desc: 'Mempersingkat waktu tunggu proses dari hari ke menit.' },
          { value: '99.2%', label: 'Tingkat Kepuasan Pengguna', trend: 'Sangat Puas', desc: 'Berdasarkan umpan balik langsung dari ratusan pengguna aktif.' },
          { value: '-45%', label: 'Penghematan Biaya', trend: 'Investasi Efisien', desc: 'Menekan pemborosan modal operasional secara konsisten.' },
        ],
      }),
      createComparisonSlide('mkt_wire_p_s7', PALETTES.cleanMinimalDark, {
        title: 'Perbandingan: Metode Lama vs Pendekatan Baru',
        leftTitle: 'Pendekatan Tradisional',
        leftPoints: ['Proses lambat dan memakan banyak waktu tenaga kerja.', 'Rentan terhadap kesalahan manusia (human error).', 'Biaya pemeliharaan yang terus meningkat dari waktu ke waktu.'],
        rightTitle: 'Solusi Modern Komunitas',
        rightPoints: ['Proses instan otomatis dengan akurasi terjamin tinggi.', 'Tampilan ramah pengguna yang mudah dipelajari seketika.', 'Penghematan biaya signifikan dengan fleksibilitas jangka panjang.'],
      }),
      createTimelineSlide('mkt_wire_p_s8', PALETTES.cleanMinimalDark, {
        title: 'Peta Jalan Pelaksanaan & Milestone',
        phases: [
          { phase: 'Tahap 1', period: 'Bulan 1', title: 'Persiapan & Pengujian Awal', deliverables: 'Uji purwarupa dan verifikasi spesifikasi kebutuhan.', status: 'Selesai' },
          { phase: 'Tahap 2', period: 'Bulan 2', title: 'Peluncuran Terbatas (Pilot)', deliverables: 'Penerapan pada kelompok pengguna pertama dengan pendampingan.', status: 'Berjalan' },
          { phase: 'Tahap 3', period: 'Bulan 3', title: 'Ekspansi Skala Penuh', deliverables: 'Peluncuran resmi ke seluruh ekosistem komunitas.', status: 'Direncanakan' },
        ],
      }),
      createTeamSlide('mkt_wire_p_s9', PALETTES.cleanMinimalDark, {
        title: 'Tim Kreator & Kontributor',
        members: [
          { name: "Taro Tanaka", role: 'Lead Template Designer', background: 'Desainer berpengalaman dengan ribuan karya di marketplace.', tag: 'Kreator Utama' },
          { name: 'Riko Santoso', role: 'Technical Contributor', background: 'Spesialis optimalisasi tata letak kanvas dan tipografi.', tag: 'Kontributor' },
          { name: 'Sarah Jessica', role: 'UX Consultant', background: 'Konsultan kegunaan antarmuka pengguna bersertifikasi.', tag: 'Konsultan UX' },
        ],
      }),
      createQuoteSlide('mkt_wire_p_s10', PALETTES.cleanMinimalDark, {
        quote: 'Template ini dirancang untuk kemudahan adaptasi penuh. Pengguna cukup mengganti teks dan warna untuk mendapatkan presentasi kelas dunia.',
        author: "Taro Tanaka",
        role: 'Desainer Komunitas',
        company: 'DesignFlow Community Marketplace',
        metricHighlight: 'Rating 4.9 ★ Terverifikasi',
      }),
      createWireframeSlide('mkt_wire_p_s11', PALETTES.cleanMinimalDark, {
        title: 'Demonstrasi Desain Antarmuka',
        screenTitle: 'App Dashboard',
        sidebarItems: ['Beranda', 'Analisis Data', 'Pengaturan Akun'],
        contentCards: [
          { title: 'Ringkasan Aktivitas Harian', subtitle: 'Statistik transaksi dan pertumbuhan pengguna real-time.', metric: '+34%' },
          { title: 'Status Integrasi Sistem', subtitle: 'Seluruh layanan terhubung aman dengan enkripsi data penuh.' },
        ],
      }),
      createFinancialSlide('mkt_wire_p_s12', PALETTES.cleanMinimalDark, {
        title: 'Proyeksi Pertumbuhan & Anggaran',
        cards: [
          { title: 'Estimasi Nilai Manfaat', mainStat: '$120k', subStat: 'Penghematan Tahunan', desc: 'Optimalisasi alur kerja memangkas biaya tidak perlu.' },
          { title: 'Tingkat Imbal Hasil', mainStat: '3.4x', subStat: 'ROI Positif', desc: 'Investasi kembali dalam waktu kurang dari 6 bulan pemakaian.' },
          { title: 'Efisiensi Waktu Kerja', mainStat: '14 Jam', subStat: 'Hemat per Karyawan/Minggu', desc: 'Memberi ruang bagi staf untuk fokus pada inovasi bernilai tinggi.' },
        ],
      }),
      createClosingSlide('mkt_wire_p_s13', PALETTES.cleanMinimalDark, {
        title: 'Terima Kasih Telah Menggunakan Template Ini',
        message: 'Dibuat dengan penuh dedikasi oleh kreator komunitas. Beri ulasan bintang lima dan bagikan kepada rekan Anda jika template ini bermanfaat.',
        contact: {
          email: 'creator@designflow-community.io',
          website: 'https://designflow.io/templates/' + "mkt_wire_persona_empathy_map",
        },
      })
    ],
  },
  {
    id: "mkt_wire_5day_design_sprint",
    name: "5-Day Design Sprint Workshop Guide",
    category: 'slide',
    description: "Panduan fasilitasi Google Ventures Design Sprint: dari pemetaan masalah hari ke-1 hingga uji pengguna hari ke-5.",
    icon: "Zap",
    badge: "15 Slide • Design Sprint",
    author: "Carlos Mendoza",
    downloads: 1910,
    slides: [
      createCoverSlide('mkt_wire_5_s1', PALETTES.editorialLight, {
        kicker: "5-Day Design Sprint Facilitation",
        title: "Design Sprint: Validasi Ide Kilat 5 Hari",
        subtitle: "Metodologi praktis menguji konsep produk sebelum menghabiskan biaya rekayasa kode besar",
        author: "Carlos Mendoza",
        institutionOrRole: "Kontributor Komunitas DesignFlow",
        badgeText: "15 Slide • Design Sprint",
      }),
      createAgendaSlide('mkt_wire_5_s2', PALETTES.editorialLight, {
        title: 'Ikhtisar & Struktur Presentasi',
        items: [
          { number: '01', title: 'Tantangan & Peluang', desc: 'Analisis kondisi lapangan dan kebutuhan esensial.' },
          { number: '02', title: 'Solusi & Fitur Inti', desc: 'Pendekatan terpadu yang memecahkan masalah pengguna.' },
          { number: '03', title: 'Bukti Kinerja & Metrik', desc: 'Pencapaian terukur dan hasil pengujian lapangan.' },
          { number: '04', title: 'Rencana Kerja & Tanya Jawab', desc: 'Jadwal rilis, langkah selanjutnya, dan kontak tindak lanjut.' },
        ],
      }),
      createProblemSlide('mkt_wire_5_s3', PALETTES.editorialLight, {
        title: 'Tantangan Utama & Masalah Pengguna',
        leadText: 'Kebutuhan mendesak yang belum terlayani dengan solusi konvensional',
        cards: [
          { tag: 'Kendala 1', title: 'Inefisiensi Operasional', desc: 'Banyak waktu terbuang akibat alur kerja manual yang belum terintegrasi.', metric: 'Inefisiensi 65%' },
          { tag: 'Kendala 2', title: 'Biaya Pengeluaran Tinggi', desc: 'Sistem lama memerlukan biaya pemeliharaan besar tanpa hasil optimal.', metric: 'Biaya Tinggi' },
          { tag: 'Kendala 3', title: 'Pengalaman Pengguna Kaku', desc: 'Pengguna mengeluhkan antarmuka yang membingungkan dan lambat.', metric: 'Drop-off 42%' },
        ],
      }),
      createSolutionSlide('mkt_wire_5_s4', PALETTES.editorialLight, {
        title: 'Pilar Solusi & Keunggulan Inovasi',
        leadText: 'Arsitektur modern yang menghadirkan kepraktisan dan kecepatan',
        pillars: [
          { tag: 'Pilar 1', title: 'Otomasi Terintegrasi', desc: 'Menghilangkan tugas repetitif dengan otomatisasi alur kerja cerdas.', highlight: '100% Cepat' },
          { tag: 'Pilar 2', title: 'Antarmuka Intuitif', desc: 'Desain bersih dan modern yang nyaman digunakan oleh siapa saja.', highlight: 'Mudah Dipakai' },
          { tag: 'Pilar 3', title: 'Keandalan Skalabilitas', desc: 'Sistem siap berkembang mengikuti lonjakan kebutuhan pengguna.', highlight: 'Skalabilitas Tinggi' },
        ],
      }),
      createPipelineSlide('mkt_wire_5_s5', PALETTES.editorialLight, {
        title: 'Alur Proses & Arsitektur Kerja',
        steps: [
          { step: '1', title: 'Inisiasi & Masukan', desc: 'Pengumpulan data awal dari pengguna secara terstruktur.', techBadge: 'Input Layer' },
          { step: '2', title: 'Pemrosesan Cerdas', desc: 'Eksekusi alur kerja menggunakan logika algoritma mutakhir.', techBadge: 'Core Engine' },
          { step: '3', title: 'Validasi & Verifikasi', desc: 'Pengecekan kualitas untuk memastikan hasil akurat tanpa cacat.', techBadge: 'Quality Check' },
          { step: '4', title: 'Penyampaian Nilai', desc: 'Menghasilkan luaran nyata yang langsung dirasakan manfaatnya.', techBadge: 'Delivery' },
        ],
      }),
      createMetricsSlide('mkt_wire_5_s6', PALETTES.editorialLight, {
        title: 'Pencapaian Kunci & Metrik Kinerja',
        metrics: [
          { value: '3.8x', label: 'Peningkatan Kecepatan', trend: '+280% Efisiensi', desc: 'Mempersingkat waktu tunggu proses dari hari ke menit.' },
          { value: '99.2%', label: 'Tingkat Kepuasan Pengguna', trend: 'Sangat Puas', desc: 'Berdasarkan umpan balik langsung dari ratusan pengguna aktif.' },
          { value: '-45%', label: 'Penghematan Biaya', trend: 'Investasi Efisien', desc: 'Menekan pemborosan modal operasional secara konsisten.' },
        ],
      }),
      createComparisonSlide('mkt_wire_5_s7', PALETTES.editorialLight, {
        title: 'Perbandingan: Metode Lama vs Pendekatan Baru',
        leftTitle: 'Pendekatan Tradisional',
        leftPoints: ['Proses lambat dan memakan banyak waktu tenaga kerja.', 'Rentan terhadap kesalahan manusia (human error).', 'Biaya pemeliharaan yang terus meningkat dari waktu ke waktu.'],
        rightTitle: 'Solusi Modern Komunitas',
        rightPoints: ['Proses instan otomatis dengan akurasi terjamin tinggi.', 'Tampilan ramah pengguna yang mudah dipelajari seketika.', 'Penghematan biaya signifikan dengan fleksibilitas jangka panjang.'],
      }),
      createTimelineSlide('mkt_wire_5_s8', PALETTES.editorialLight, {
        title: 'Peta Jalan Pelaksanaan & Milestone',
        phases: [
          { phase: 'Tahap 1', period: 'Bulan 1', title: 'Persiapan & Pengujian Awal', deliverables: 'Uji purwarupa dan verifikasi spesifikasi kebutuhan.', status: 'Selesai' },
          { phase: 'Tahap 2', period: 'Bulan 2', title: 'Peluncuran Terbatas (Pilot)', deliverables: 'Penerapan pada kelompok pengguna pertama dengan pendampingan.', status: 'Berjalan' },
          { phase: 'Tahap 3', period: 'Bulan 3', title: 'Ekspansi Skala Penuh', deliverables: 'Peluncuran resmi ke seluruh ekosistem komunitas.', status: 'Direncanakan' },
        ],
      }),
      createTeamSlide('mkt_wire_5_s9', PALETTES.editorialLight, {
        title: 'Tim Kreator & Kontributor',
        members: [
          { name: "Carlos Mendoza", role: 'Lead Template Designer', background: 'Desainer berpengalaman dengan ribuan karya di marketplace.', tag: 'Kreator Utama' },
          { name: 'Riko Santoso', role: 'Technical Contributor', background: 'Spesialis optimalisasi tata letak kanvas dan tipografi.', tag: 'Kontributor' },
          { name: 'Sarah Jessica', role: 'UX Consultant', background: 'Konsultan kegunaan antarmuka pengguna bersertifikasi.', tag: 'Konsultan UX' },
        ],
      }),
      createQuoteSlide('mkt_wire_5_s10', PALETTES.editorialLight, {
        quote: 'Template ini dirancang untuk kemudahan adaptasi penuh. Pengguna cukup mengganti teks dan warna untuk mendapatkan presentasi kelas dunia.',
        author: "Carlos Mendoza",
        role: 'Desainer Komunitas',
        company: 'DesignFlow Community Marketplace',
        metricHighlight: 'Rating 4.9 ★ Terverifikasi',
      }),
      createWireframeSlide('mkt_wire_5_s11', PALETTES.editorialLight, {
        title: 'Demonstrasi Desain Antarmuka',
        screenTitle: 'App Dashboard',
        sidebarItems: ['Beranda', 'Analisis Data', 'Pengaturan Akun'],
        contentCards: [
          { title: 'Ringkasan Aktivitas Harian', subtitle: 'Statistik transaksi dan pertumbuhan pengguna real-time.', metric: '+34%' },
          { title: 'Status Integrasi Sistem', subtitle: 'Seluruh layanan terhubung aman dengan enkripsi data penuh.' },
        ],
      }),
      createFinancialSlide('mkt_wire_5_s12', PALETTES.editorialLight, {
        title: 'Proyeksi Pertumbuhan & Anggaran',
        cards: [
          { title: 'Estimasi Nilai Manfaat', mainStat: '$120k', subStat: 'Penghematan Tahunan', desc: 'Optimalisasi alur kerja memangkas biaya tidak perlu.' },
          { title: 'Tingkat Imbal Hasil', mainStat: '3.4x', subStat: 'ROI Positif', desc: 'Investasi kembali dalam waktu kurang dari 6 bulan pemakaian.' },
          { title: 'Efisiensi Waktu Kerja', mainStat: '14 Jam', subStat: 'Hemat per Karyawan/Minggu', desc: 'Memberi ruang bagi staf untuk fokus pada inovasi bernilai tinggi.' },
        ],
      }),
      createProblemSlide('mkt_wire_5_s13', PALETTES.editorialLight, {
        title: 'Manajemen Risiko & Keamanan',
        leadText: 'Langkah preventif untuk menjaga keandalan operasional setiap saat',
        cards: [
          { tag: 'Keamanan', title: 'Perlindungan Enkripsi Teruji', desc: 'Data terlindungi dengan standar enkripsi militer AES-256.', metric: 'AES-256' },
          { tag: 'Cadangan', title: 'Pencadangan Otomatis Cloud', desc: 'Pemulihan data instan jika terjadi gangguan tak terduga.', metric: 'Backup 100%' },
          { tag: 'Dukungan', title: 'Dukungan Komunitas 24/7', desc: 'Panduan lengkap dan forum bantuan pengguna yang aktif.', metric: 'Bantuan 24/7' },
        ],
      }),
      createSolutionSlide('mkt_wire_5_s14', PALETTES.editorialLight, {
        title: 'Rencana Pengembangan Versi Selanjutnya',
        leadText: 'Inovasi berkelanjutan yang akan dihadirkan dalam pembaruan berikutnya',
        pillars: [
          { tag: 'Fitur Baru', title: 'Modul Integrasi AI Cerdas', desc: 'Otomatisasi pengisian konten cerdas langsung di dalam slide.', highlight: 'AI-Powered' },
          { tag: 'Kolaborasi', title: 'Penyuntingan Bersama Real-Time', desc: 'Bekerja bersama rekan tim secara langsung di satu kanvas.', highlight: 'Live Collab' },
          { tag: 'Tema Luas', title: 'Koleksi 20 Palet Warna Baru', desc: 'Menyesuaikan tampilan dengan identitas merek dalam satu klik.', highlight: '20 Tema Siap Pakai' },
        ],
      }),
      createClosingSlide('mkt_wire_5_s15', PALETTES.editorialLight, {
        title: 'Terima Kasih Telah Menggunakan Template Ini',
        message: 'Dibuat dengan penuh dedikasi oleh kreator komunitas. Beri ulasan bintang lima dan bagikan kepada rekan Anda jika template ini bermanfaat.',
        contact: {
          email: 'creator@designflow-community.io',
          website: 'https://designflow.io/templates/' + "mkt_wire_5day_design_sprint",
        },
      })
    ],
  },
  {
    id: "mkt_wire_wcag_accessibility_test",
    name: "Digital Accessibility WCAG 2.1 AA Audit",
    category: 'slide',
    description: "Laporan audit aksesibilitas digital: kepatuhan 4 prinsip POUR, navigasi keyboard penuh, dan dukungan screen reader.",
    icon: "CheckCircle2",
    badge: "10 Slide • Aksesibilitas A11y",
    author: "Zoe Adams",
    downloads: 1240,
    slides: [
      createCoverSlide('mkt_wire_w_s1', PALETTES.cleanMinimalDark, {
        kicker: "Accessibility A11y Audit Report",
        title: "Aksesibilitas Digital untuk Seluruh Warga",
        subtitle: "Memastikan portal publik dapat diakses dengan mudah dan setara oleh penyandang disabilitas",
        author: "Zoe Adams",
        institutionOrRole: "Kontributor Komunitas DesignFlow",
        badgeText: "10 Slide • Aksesibilitas A11y",
      }),
      createAgendaSlide('mkt_wire_w_s2', PALETTES.cleanMinimalDark, {
        title: 'Ikhtisar & Struktur Presentasi',
        items: [
          { number: '01', title: 'Tantangan & Peluang', desc: 'Analisis kondisi lapangan dan kebutuhan esensial.' },
          { number: '02', title: 'Solusi & Fitur Inti', desc: 'Pendekatan terpadu yang memecahkan masalah pengguna.' },
          { number: '03', title: 'Bukti Kinerja & Metrik', desc: 'Pencapaian terukur dan hasil pengujian lapangan.' },
          { number: '04', title: 'Rencana Kerja & Tanya Jawab', desc: 'Jadwal rilis, langkah selanjutnya, dan kontak tindak lanjut.' },
        ],
      }),
      createProblemSlide('mkt_wire_w_s3', PALETTES.cleanMinimalDark, {
        title: 'Tantangan Utama & Masalah Pengguna',
        leadText: 'Kebutuhan mendesak yang belum terlayani dengan solusi konvensional',
        cards: [
          { tag: 'Kendala 1', title: 'Inefisiensi Operasional', desc: 'Banyak waktu terbuang akibat alur kerja manual yang belum terintegrasi.', metric: 'Inefisiensi 65%' },
          { tag: 'Kendala 2', title: 'Biaya Pengeluaran Tinggi', desc: 'Sistem lama memerlukan biaya pemeliharaan besar tanpa hasil optimal.', metric: 'Biaya Tinggi' },
          { tag: 'Kendala 3', title: 'Pengalaman Pengguna Kaku', desc: 'Pengguna mengeluhkan antarmuka yang membingungkan dan lambat.', metric: 'Drop-off 42%' },
        ],
      }),
      createSolutionSlide('mkt_wire_w_s4', PALETTES.cleanMinimalDark, {
        title: 'Pilar Solusi & Keunggulan Inovasi',
        leadText: 'Arsitektur modern yang menghadirkan kepraktisan dan kecepatan',
        pillars: [
          { tag: 'Pilar 1', title: 'Otomasi Terintegrasi', desc: 'Menghilangkan tugas repetitif dengan otomatisasi alur kerja cerdas.', highlight: '100% Cepat' },
          { tag: 'Pilar 2', title: 'Antarmuka Intuitif', desc: 'Desain bersih dan modern yang nyaman digunakan oleh siapa saja.', highlight: 'Mudah Dipakai' },
          { tag: 'Pilar 3', title: 'Keandalan Skalabilitas', desc: 'Sistem siap berkembang mengikuti lonjakan kebutuhan pengguna.', highlight: 'Skalabilitas Tinggi' },
        ],
      }),
      createPipelineSlide('mkt_wire_w_s5', PALETTES.cleanMinimalDark, {
        title: 'Alur Proses & Arsitektur Kerja',
        steps: [
          { step: '1', title: 'Inisiasi & Masukan', desc: 'Pengumpulan data awal dari pengguna secara terstruktur.', techBadge: 'Input Layer' },
          { step: '2', title: 'Pemrosesan Cerdas', desc: 'Eksekusi alur kerja menggunakan logika algoritma mutakhir.', techBadge: 'Core Engine' },
          { step: '3', title: 'Validasi & Verifikasi', desc: 'Pengecekan kualitas untuk memastikan hasil akurat tanpa cacat.', techBadge: 'Quality Check' },
          { step: '4', title: 'Penyampaian Nilai', desc: 'Menghasilkan luaran nyata yang langsung dirasakan manfaatnya.', techBadge: 'Delivery' },
        ],
      }),
      createMetricsSlide('mkt_wire_w_s6', PALETTES.cleanMinimalDark, {
        title: 'Pencapaian Kunci & Metrik Kinerja',
        metrics: [
          { value: '3.8x', label: 'Peningkatan Kecepatan', trend: '+280% Efisiensi', desc: 'Mempersingkat waktu tunggu proses dari hari ke menit.' },
          { value: '99.2%', label: 'Tingkat Kepuasan Pengguna', trend: 'Sangat Puas', desc: 'Berdasarkan umpan balik langsung dari ratusan pengguna aktif.' },
          { value: '-45%', label: 'Penghematan Biaya', trend: 'Investasi Efisien', desc: 'Menekan pemborosan modal operasional secara konsisten.' },
        ],
      }),
      createComparisonSlide('mkt_wire_w_s7', PALETTES.cleanMinimalDark, {
        title: 'Perbandingan: Metode Lama vs Pendekatan Baru',
        leftTitle: 'Pendekatan Tradisional',
        leftPoints: ['Proses lambat dan memakan banyak waktu tenaga kerja.', 'Rentan terhadap kesalahan manusia (human error).', 'Biaya pemeliharaan yang terus meningkat dari waktu ke waktu.'],
        rightTitle: 'Solusi Modern Komunitas',
        rightPoints: ['Proses instan otomatis dengan akurasi terjamin tinggi.', 'Tampilan ramah pengguna yang mudah dipelajari seketika.', 'Penghematan biaya signifikan dengan fleksibilitas jangka panjang.'],
      }),
      createTimelineSlide('mkt_wire_w_s8', PALETTES.cleanMinimalDark, {
        title: 'Peta Jalan Pelaksanaan & Milestone',
        phases: [
          { phase: 'Tahap 1', period: 'Bulan 1', title: 'Persiapan & Pengujian Awal', deliverables: 'Uji purwarupa dan verifikasi spesifikasi kebutuhan.', status: 'Selesai' },
          { phase: 'Tahap 2', period: 'Bulan 2', title: 'Peluncuran Terbatas (Pilot)', deliverables: 'Penerapan pada kelompok pengguna pertama dengan pendampingan.', status: 'Berjalan' },
          { phase: 'Tahap 3', period: 'Bulan 3', title: 'Ekspansi Skala Penuh', deliverables: 'Peluncuran resmi ke seluruh ekosistem komunitas.', status: 'Direncanakan' },
        ],
      }),
      createTeamSlide('mkt_wire_w_s9', PALETTES.cleanMinimalDark, {
        title: 'Tim Kreator & Kontributor',
        members: [
          { name: "Zoe Adams", role: 'Lead Template Designer', background: 'Desainer berpengalaman dengan ribuan karya di marketplace.', tag: 'Kreator Utama' },
          { name: 'Riko Santoso', role: 'Technical Contributor', background: 'Spesialis optimalisasi tata letak kanvas dan tipografi.', tag: 'Kontributor' },
          { name: 'Sarah Jessica', role: 'UX Consultant', background: 'Konsultan kegunaan antarmuka pengguna bersertifikasi.', tag: 'Konsultan UX' },
        ],
      }),
      createQuoteSlide('mkt_wire_w_s10', PALETTES.cleanMinimalDark, {
        quote: 'Template ini dirancang untuk kemudahan adaptasi penuh. Pengguna cukup mengganti teks dan warna untuk mendapatkan presentasi kelas dunia.',
        author: "Zoe Adams",
        role: 'Desainer Komunitas',
        company: 'DesignFlow Community Marketplace',
        metricHighlight: 'Rating 4.9 ★ Terverifikasi',
      }),
      createClosingSlide('mkt_wire_w_s11', PALETTES.cleanMinimalDark, {
        title: 'Terima Kasih Telah Menggunakan Template Ini',
        message: 'Dibuat dengan penuh dedikasi oleh kreator komunitas. Beri ulasan bintang lima dan bagikan kepada rekan Anda jika template ini bermanfaat.',
        contact: {
          email: 'creator@designflow-community.io',
          website: 'https://designflow.io/templates/' + "mkt_wire_wcag_accessibility_test",
        },
      })
    ],
  },
  {
    id: "mkt_wire_multiplatform_token_pipeline",
    name: "Cross-Platform Design Token Pipeline",
    category: 'slide',
    description: "Arsitektur token desain lintas platform: ekspor Style Dictionary otomatis ke web CSS, iOS Swift, dan Android.",
    icon: "Layers",
    badge: "12 Slide • Design Tokens",
    author: "Ravi Shankar",
    downloads: 1680,
    slides: [
      createCoverSlide('mkt_wire_m_s14', PALETTES.cyberDark, {
        kicker: "Multi-Platform Token Architecture",
        title: "Design Tokens: Satu Sumber Kebenaran Kode",
        subtitle: "Menghubungkan variabel desain Figma ke aplikasi produksi secara otomatis dalam hitungan menit",
        author: "Ravi Shankar",
        institutionOrRole: "Kontributor Komunitas DesignFlow",
        badgeText: "12 Slide • Design Tokens",
      }),
      createAgendaSlide('mkt_wire_m_s15', PALETTES.cyberDark, {
        title: 'Ikhtisar & Struktur Presentasi',
        items: [
          { number: '01', title: 'Tantangan & Peluang', desc: 'Analisis kondisi lapangan dan kebutuhan esensial.' },
          { number: '02', title: 'Solusi & Fitur Inti', desc: 'Pendekatan terpadu yang memecahkan masalah pengguna.' },
          { number: '03', title: 'Bukti Kinerja & Metrik', desc: 'Pencapaian terukur dan hasil pengujian lapangan.' },
          { number: '04', title: 'Rencana Kerja & Tanya Jawab', desc: 'Jadwal rilis, langkah selanjutnya, dan kontak tindak lanjut.' },
        ],
      }),
      createProblemSlide('mkt_wire_m_s16', PALETTES.cyberDark, {
        title: 'Tantangan Utama & Masalah Pengguna',
        leadText: 'Kebutuhan mendesak yang belum terlayani dengan solusi konvensional',
        cards: [
          { tag: 'Kendala 1', title: 'Inefisiensi Operasional', desc: 'Banyak waktu terbuang akibat alur kerja manual yang belum terintegrasi.', metric: 'Inefisiensi 65%' },
          { tag: 'Kendala 2', title: 'Biaya Pengeluaran Tinggi', desc: 'Sistem lama memerlukan biaya pemeliharaan besar tanpa hasil optimal.', metric: 'Biaya Tinggi' },
          { tag: 'Kendala 3', title: 'Pengalaman Pengguna Kaku', desc: 'Pengguna mengeluhkan antarmuka yang membingungkan dan lambat.', metric: 'Drop-off 42%' },
        ],
      }),
      createSolutionSlide('mkt_wire_m_s17', PALETTES.cyberDark, {
        title: 'Pilar Solusi & Keunggulan Inovasi',
        leadText: 'Arsitektur modern yang menghadirkan kepraktisan dan kecepatan',
        pillars: [
          { tag: 'Pilar 1', title: 'Otomasi Terintegrasi', desc: 'Menghilangkan tugas repetitif dengan otomatisasi alur kerja cerdas.', highlight: '100% Cepat' },
          { tag: 'Pilar 2', title: 'Antarmuka Intuitif', desc: 'Desain bersih dan modern yang nyaman digunakan oleh siapa saja.', highlight: 'Mudah Dipakai' },
          { tag: 'Pilar 3', title: 'Keandalan Skalabilitas', desc: 'Sistem siap berkembang mengikuti lonjakan kebutuhan pengguna.', highlight: 'Skalabilitas Tinggi' },
        ],
      }),
      createPipelineSlide('mkt_wire_m_s18', PALETTES.cyberDark, {
        title: 'Alur Proses & Arsitektur Kerja',
        steps: [
          { step: '1', title: 'Inisiasi & Masukan', desc: 'Pengumpulan data awal dari pengguna secara terstruktur.', techBadge: 'Input Layer' },
          { step: '2', title: 'Pemrosesan Cerdas', desc: 'Eksekusi alur kerja menggunakan logika algoritma mutakhir.', techBadge: 'Core Engine' },
          { step: '3', title: 'Validasi & Verifikasi', desc: 'Pengecekan kualitas untuk memastikan hasil akurat tanpa cacat.', techBadge: 'Quality Check' },
          { step: '4', title: 'Penyampaian Nilai', desc: 'Menghasilkan luaran nyata yang langsung dirasakan manfaatnya.', techBadge: 'Delivery' },
        ],
      }),
      createMetricsSlide('mkt_wire_m_s19', PALETTES.cyberDark, {
        title: 'Pencapaian Kunci & Metrik Kinerja',
        metrics: [
          { value: '3.8x', label: 'Peningkatan Kecepatan', trend: '+280% Efisiensi', desc: 'Mempersingkat waktu tunggu proses dari hari ke menit.' },
          { value: '99.2%', label: 'Tingkat Kepuasan Pengguna', trend: 'Sangat Puas', desc: 'Berdasarkan umpan balik langsung dari ratusan pengguna aktif.' },
          { value: '-45%', label: 'Penghematan Biaya', trend: 'Investasi Efisien', desc: 'Menekan pemborosan modal operasional secara konsisten.' },
        ],
      }),
      createComparisonSlide('mkt_wire_m_s20', PALETTES.cyberDark, {
        title: 'Perbandingan: Metode Lama vs Pendekatan Baru',
        leftTitle: 'Pendekatan Tradisional',
        leftPoints: ['Proses lambat dan memakan banyak waktu tenaga kerja.', 'Rentan terhadap kesalahan manusia (human error).', 'Biaya pemeliharaan yang terus meningkat dari waktu ke waktu.'],
        rightTitle: 'Solusi Modern Komunitas',
        rightPoints: ['Proses instan otomatis dengan akurasi terjamin tinggi.', 'Tampilan ramah pengguna yang mudah dipelajari seketika.', 'Penghematan biaya signifikan dengan fleksibilitas jangka panjang.'],
      }),
      createTimelineSlide('mkt_wire_m_s21', PALETTES.cyberDark, {
        title: 'Peta Jalan Pelaksanaan & Milestone',
        phases: [
          { phase: 'Tahap 1', period: 'Bulan 1', title: 'Persiapan & Pengujian Awal', deliverables: 'Uji purwarupa dan verifikasi spesifikasi kebutuhan.', status: 'Selesai' },
          { phase: 'Tahap 2', period: 'Bulan 2', title: 'Peluncuran Terbatas (Pilot)', deliverables: 'Penerapan pada kelompok pengguna pertama dengan pendampingan.', status: 'Berjalan' },
          { phase: 'Tahap 3', period: 'Bulan 3', title: 'Ekspansi Skala Penuh', deliverables: 'Peluncuran resmi ke seluruh ekosistem komunitas.', status: 'Direncanakan' },
        ],
      }),
      createTeamSlide('mkt_wire_m_s22', PALETTES.cyberDark, {
        title: 'Tim Kreator & Kontributor',
        members: [
          { name: "Ravi Shankar", role: 'Lead Template Designer', background: 'Desainer berpengalaman dengan ribuan karya di marketplace.', tag: 'Kreator Utama' },
          { name: 'Riko Santoso', role: 'Technical Contributor', background: 'Spesialis optimalisasi tata letak kanvas dan tipografi.', tag: 'Kontributor' },
          { name: 'Sarah Jessica', role: 'UX Consultant', background: 'Konsultan kegunaan antarmuka pengguna bersertifikasi.', tag: 'Konsultan UX' },
        ],
      }),
      createQuoteSlide('mkt_wire_m_s23', PALETTES.cyberDark, {
        quote: 'Template ini dirancang untuk kemudahan adaptasi penuh. Pengguna cukup mengganti teks dan warna untuk mendapatkan presentasi kelas dunia.',
        author: "Ravi Shankar",
        role: 'Desainer Komunitas',
        company: 'DesignFlow Community Marketplace',
        metricHighlight: 'Rating 4.9 ★ Terverifikasi',
      }),
      createWireframeSlide('mkt_wire_m_s11', PALETTES.cyberDark, {
        title: 'Demonstrasi Desain Antarmuka',
        screenTitle: 'App Dashboard',
        sidebarItems: ['Beranda', 'Analisis Data', 'Pengaturan Akun'],
        contentCards: [
          { title: 'Ringkasan Aktivitas Harian', subtitle: 'Statistik transaksi dan pertumbuhan pengguna real-time.', metric: '+34%' },
          { title: 'Status Integrasi Sistem', subtitle: 'Seluruh layanan terhubung aman dengan enkripsi data penuh.' },
        ],
      }),
      createFinancialSlide('mkt_wire_m_s12', PALETTES.cyberDark, {
        title: 'Proyeksi Pertumbuhan & Anggaran',
        cards: [
          { title: 'Estimasi Nilai Manfaat', mainStat: '$120k', subStat: 'Penghematan Tahunan', desc: 'Optimalisasi alur kerja memangkas biaya tidak perlu.' },
          { title: 'Tingkat Imbal Hasil', mainStat: '3.4x', subStat: 'ROI Positif', desc: 'Investasi kembali dalam waktu kurang dari 6 bulan pemakaian.' },
          { title: 'Efisiensi Waktu Kerja', mainStat: '14 Jam', subStat: 'Hemat per Karyawan/Minggu', desc: 'Memberi ruang bagi staf untuk fokus pada inovasi bernilai tinggi.' },
        ],
      }),
      createClosingSlide('mkt_wire_m_s24', PALETTES.cyberDark, {
        title: 'Terima Kasih Telah Menggunakan Template Ini',
        message: 'Dibuat dengan penuh dedikasi oleh kreator komunitas. Beri ulasan bintang lima dan bagikan kepada rekan Anda jika template ini bermanfaat.',
        contact: {
          email: 'creator@designflow-community.io',
          website: 'https://designflow.io/templates/' + "mkt_wire_multiplatform_token_pipeline",
        },
      })
    ],
  },
  {
    id: "mkt_wire_user_onboarding_activation",
    name: "Product Onboarding & Time-to-Value Flow",
    category: 'slide',
    description: "Eksplorasi strategi onboarding pengguna baru: momen eureka kilat dalam 3 menit, checklist gamifikasi, dan aktivasi D1.",
    icon: "Sparkles",
    badge: "8 Slide • UX Onboarding",
    author: "Emily Watson",
    downloads: 1430,
    slides: [
      createCoverSlide('mkt_wire_u_s1', PALETTES.midnightPurple, {
        kicker: "User Activation Strategy 2026",
        title: "Momen Eureka: Akselerasi Onboarding",
        subtitle: "Membawa pengguna baru merasakan manfaat inti produk dalam waktu kurang dari tiga menit",
        author: "Emily Watson",
        institutionOrRole: "Kontributor Komunitas DesignFlow",
        badgeText: "8 Slide • UX Onboarding",
      }),
      createAgendaSlide('mkt_wire_u_s2', PALETTES.midnightPurple, {
        title: 'Ikhtisar & Struktur Presentasi',
        items: [
          { number: '01', title: 'Tantangan & Peluang', desc: 'Analisis kondisi lapangan dan kebutuhan esensial.' },
          { number: '02', title: 'Solusi & Fitur Inti', desc: 'Pendekatan terpadu yang memecahkan masalah pengguna.' },
          { number: '03', title: 'Bukti Kinerja & Metrik', desc: 'Pencapaian terukur dan hasil pengujian lapangan.' },
          { number: '04', title: 'Rencana Kerja & Tanya Jawab', desc: 'Jadwal rilis, langkah selanjutnya, dan kontak tindak lanjut.' },
        ],
      }),
      createProblemSlide('mkt_wire_u_s3', PALETTES.midnightPurple, {
        title: 'Tantangan Utama & Masalah Pengguna',
        leadText: 'Kebutuhan mendesak yang belum terlayani dengan solusi konvensional',
        cards: [
          { tag: 'Kendala 1', title: 'Inefisiensi Operasional', desc: 'Banyak waktu terbuang akibat alur kerja manual yang belum terintegrasi.', metric: 'Inefisiensi 65%' },
          { tag: 'Kendala 2', title: 'Biaya Pengeluaran Tinggi', desc: 'Sistem lama memerlukan biaya pemeliharaan besar tanpa hasil optimal.', metric: 'Biaya Tinggi' },
          { tag: 'Kendala 3', title: 'Pengalaman Pengguna Kaku', desc: 'Pengguna mengeluhkan antarmuka yang membingungkan dan lambat.', metric: 'Drop-off 42%' },
        ],
      }),
      createSolutionSlide('mkt_wire_u_s4', PALETTES.midnightPurple, {
        title: 'Pilar Solusi & Keunggulan Inovasi',
        leadText: 'Arsitektur modern yang menghadirkan kepraktisan dan kecepatan',
        pillars: [
          { tag: 'Pilar 1', title: 'Otomasi Terintegrasi', desc: 'Menghilangkan tugas repetitif dengan otomatisasi alur kerja cerdas.', highlight: '100% Cepat' },
          { tag: 'Pilar 2', title: 'Antarmuka Intuitif', desc: 'Desain bersih dan modern yang nyaman digunakan oleh siapa saja.', highlight: 'Mudah Dipakai' },
          { tag: 'Pilar 3', title: 'Keandalan Skalabilitas', desc: 'Sistem siap berkembang mengikuti lonjakan kebutuhan pengguna.', highlight: 'Skalabilitas Tinggi' },
        ],
      }),
      createPipelineSlide('mkt_wire_u_s5', PALETTES.midnightPurple, {
        title: 'Alur Proses & Arsitektur Kerja',
        steps: [
          { step: '1', title: 'Inisiasi & Masukan', desc: 'Pengumpulan data awal dari pengguna secara terstruktur.', techBadge: 'Input Layer' },
          { step: '2', title: 'Pemrosesan Cerdas', desc: 'Eksekusi alur kerja menggunakan logika algoritma mutakhir.', techBadge: 'Core Engine' },
          { step: '3', title: 'Validasi & Verifikasi', desc: 'Pengecekan kualitas untuk memastikan hasil akurat tanpa cacat.', techBadge: 'Quality Check' },
          { step: '4', title: 'Penyampaian Nilai', desc: 'Menghasilkan luaran nyata yang langsung dirasakan manfaatnya.', techBadge: 'Delivery' },
        ],
      }),
      createMetricsSlide('mkt_wire_u_s6', PALETTES.midnightPurple, {
        title: 'Pencapaian Kunci & Metrik Kinerja',
        metrics: [
          { value: '3.8x', label: 'Peningkatan Kecepatan', trend: '+280% Efisiensi', desc: 'Mempersingkat waktu tunggu proses dari hari ke menit.' },
          { value: '99.2%', label: 'Tingkat Kepuasan Pengguna', trend: 'Sangat Puas', desc: 'Berdasarkan umpan balik langsung dari ratusan pengguna aktif.' },
          { value: '-45%', label: 'Penghematan Biaya', trend: 'Investasi Efisien', desc: 'Menekan pemborosan modal operasional secara konsisten.' },
        ],
      }),
      createComparisonSlide('mkt_wire_u_s7', PALETTES.midnightPurple, {
        title: 'Perbandingan: Metode Lama vs Pendekatan Baru',
        leftTitle: 'Pendekatan Tradisional',
        leftPoints: ['Proses lambat dan memakan banyak waktu tenaga kerja.', 'Rentan terhadap kesalahan manusia (human error).', 'Biaya pemeliharaan yang terus meningkat dari waktu ke waktu.'],
        rightTitle: 'Solusi Modern Komunitas',
        rightPoints: ['Proses instan otomatis dengan akurasi terjamin tinggi.', 'Tampilan ramah pengguna yang mudah dipelajari seketika.', 'Penghematan biaya signifikan dengan fleksibilitas jangka panjang.'],
      }),
      createTimelineSlide('mkt_wire_u_s8', PALETTES.midnightPurple, {
        title: 'Peta Jalan Pelaksanaan & Milestone',
        phases: [
          { phase: 'Tahap 1', period: 'Bulan 1', title: 'Persiapan & Pengujian Awal', deliverables: 'Uji purwarupa dan verifikasi spesifikasi kebutuhan.', status: 'Selesai' },
          { phase: 'Tahap 2', period: 'Bulan 2', title: 'Peluncuran Terbatas (Pilot)', deliverables: 'Penerapan pada kelompok pengguna pertama dengan pendampingan.', status: 'Berjalan' },
          { phase: 'Tahap 3', period: 'Bulan 3', title: 'Ekspansi Skala Penuh', deliverables: 'Peluncuran resmi ke seluruh ekosistem komunitas.', status: 'Direncanakan' },
        ],
      }),
      createClosingSlide('mkt_wire_u_s9', PALETTES.midnightPurple, {
        title: 'Terima Kasih Telah Menggunakan Template Ini',
        message: 'Dibuat dengan penuh dedikasi oleh kreator komunitas. Beri ulasan bintang lima dan bagikan kepada rekan Anda jika template ini bermanfaat.',
        contact: {
          email: 'creator@designflow-community.io',
          website: 'https://designflow.io/templates/' + "mkt_wire_user_onboarding_activation",
        },
      })
    ],
  },
  {
    id: "mkt_wire_peer_design_critique",
    name: "Peer Design Critique & Review Session",
    category: 'slide',
    description: "Format presentasi review desain fitur antarmuka: evaluasi trade-off, sesi umpan balik senyap, dan kesepakatan tim.",
    icon: "Eye",
    badge: "7 Slide • Design Critique",
    author: "Victor Chen",
    downloads: 970,
    slides: [
      createCoverSlide('mkt_wire_p_s14', PALETTES.cleanMinimalDark, {
        kicker: "Design Critique Session 2026",
        title: "Design Critique: Menimbang Solusi Navigasi",
        subtitle: "Presentasi komparasi arsitektur menu navigasi bawah melawan laci samping untuk aplikasi mobile",
        author: "Victor Chen",
        institutionOrRole: "Kontributor Komunitas DesignFlow",
        badgeText: "7 Slide • Design Critique",
      }),
      createAgendaSlide('mkt_wire_p_s15', PALETTES.cleanMinimalDark, {
        title: 'Ikhtisar & Struktur Presentasi',
        items: [
          { number: '01', title: 'Tantangan & Peluang', desc: 'Analisis kondisi lapangan dan kebutuhan esensial.' },
          { number: '02', title: 'Solusi & Fitur Inti', desc: 'Pendekatan terpadu yang memecahkan masalah pengguna.' },
          { number: '03', title: 'Bukti Kinerja & Metrik', desc: 'Pencapaian terukur dan hasil pengujian lapangan.' },
          { number: '04', title: 'Rencana Kerja & Tanya Jawab', desc: 'Jadwal rilis, langkah selanjutnya, dan kontak tindak lanjut.' },
        ],
      }),
      createProblemSlide('mkt_wire_p_s16', PALETTES.cleanMinimalDark, {
        title: 'Tantangan Utama & Masalah Pengguna',
        leadText: 'Kebutuhan mendesak yang belum terlayani dengan solusi konvensional',
        cards: [
          { tag: 'Kendala 1', title: 'Inefisiensi Operasional', desc: 'Banyak waktu terbuang akibat alur kerja manual yang belum terintegrasi.', metric: 'Inefisiensi 65%' },
          { tag: 'Kendala 2', title: 'Biaya Pengeluaran Tinggi', desc: 'Sistem lama memerlukan biaya pemeliharaan besar tanpa hasil optimal.', metric: 'Biaya Tinggi' },
          { tag: 'Kendala 3', title: 'Pengalaman Pengguna Kaku', desc: 'Pengguna mengeluhkan antarmuka yang membingungkan dan lambat.', metric: 'Drop-off 42%' },
        ],
      }),
      createSolutionSlide('mkt_wire_p_s17', PALETTES.cleanMinimalDark, {
        title: 'Pilar Solusi & Keunggulan Inovasi',
        leadText: 'Arsitektur modern yang menghadirkan kepraktisan dan kecepatan',
        pillars: [
          { tag: 'Pilar 1', title: 'Otomasi Terintegrasi', desc: 'Menghilangkan tugas repetitif dengan otomatisasi alur kerja cerdas.', highlight: '100% Cepat' },
          { tag: 'Pilar 2', title: 'Antarmuka Intuitif', desc: 'Desain bersih dan modern yang nyaman digunakan oleh siapa saja.', highlight: 'Mudah Dipakai' },
          { tag: 'Pilar 3', title: 'Keandalan Skalabilitas', desc: 'Sistem siap berkembang mengikuti lonjakan kebutuhan pengguna.', highlight: 'Skalabilitas Tinggi' },
        ],
      }),
      createPipelineSlide('mkt_wire_p_s18', PALETTES.cleanMinimalDark, {
        title: 'Alur Proses & Arsitektur Kerja',
        steps: [
          { step: '1', title: 'Inisiasi & Masukan', desc: 'Pengumpulan data awal dari pengguna secara terstruktur.', techBadge: 'Input Layer' },
          { step: '2', title: 'Pemrosesan Cerdas', desc: 'Eksekusi alur kerja menggunakan logika algoritma mutakhir.', techBadge: 'Core Engine' },
          { step: '3', title: 'Validasi & Verifikasi', desc: 'Pengecekan kualitas untuk memastikan hasil akurat tanpa cacat.', techBadge: 'Quality Check' },
          { step: '4', title: 'Penyampaian Nilai', desc: 'Menghasilkan luaran nyata yang langsung dirasakan manfaatnya.', techBadge: 'Delivery' },
        ],
      }),
      createMetricsSlide('mkt_wire_p_s19', PALETTES.cleanMinimalDark, {
        title: 'Pencapaian Kunci & Metrik Kinerja',
        metrics: [
          { value: '3.8x', label: 'Peningkatan Kecepatan', trend: '+280% Efisiensi', desc: 'Mempersingkat waktu tunggu proses dari hari ke menit.' },
          { value: '99.2%', label: 'Tingkat Kepuasan Pengguna', trend: 'Sangat Puas', desc: 'Berdasarkan umpan balik langsung dari ratusan pengguna aktif.' },
          { value: '-45%', label: 'Penghematan Biaya', trend: 'Investasi Efisien', desc: 'Menekan pemborosan modal operasional secara konsisten.' },
        ],
      }),
      createComparisonSlide('mkt_wire_p_s20', PALETTES.cleanMinimalDark, {
        title: 'Perbandingan: Metode Lama vs Pendekatan Baru',
        leftTitle: 'Pendekatan Tradisional',
        leftPoints: ['Proses lambat dan memakan banyak waktu tenaga kerja.', 'Rentan terhadap kesalahan manusia (human error).', 'Biaya pemeliharaan yang terus meningkat dari waktu ke waktu.'],
        rightTitle: 'Solusi Modern Komunitas',
        rightPoints: ['Proses instan otomatis dengan akurasi terjamin tinggi.', 'Tampilan ramah pengguna yang mudah dipelajari seketika.', 'Penghematan biaya signifikan dengan fleksibilitas jangka panjang.'],
      }),
      createClosingSlide('mkt_wire_p_s21', PALETTES.cleanMinimalDark, {
        title: 'Terima Kasih Telah Menggunakan Template Ini',
        message: 'Dibuat dengan penuh dedikasi oleh kreator komunitas. Beri ulasan bintang lima dan bagikan kepada rekan Anda jika template ini bermanfaat.',
        contact: {
          email: 'creator@designflow-community.io',
          website: 'https://designflow.io/templates/' + "mkt_wire_peer_design_critique",
        },
      })
    ],
  }
];
