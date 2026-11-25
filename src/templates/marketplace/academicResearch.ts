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

export const ACADEMIC_RESEARCH_TEMPLATES: MarketplaceItem[] = [
  {
    id: "mkt_thesis_defense_comprehensive",
    name: "Master Thesis Comprehensive Defense",
    category: 'slide',
    description: "Template komprehensif 15 slide untuk ujian sidang sarjana dan tesis magister perguruan tinggi.",
    icon: "GraduationCap",
    badge: "15 Slide • Tesis Magister",
    author: "Dr. Hendra Gunawan",
    downloads: 2890,
    slides: [
      createCoverSlide('mkt_thesis_s1', PALETTES.academicBurgundy, {
        kicker: "Sidang Tesis Magister",
        title: "Optimasi Sistem Pengenalan Pola Medis",
        subtitle: "Analisis komparatif kinerja model visi komputer pada citra diagnostik rumah sakit",
        author: "Dr. Hendra Gunawan",
        institutionOrRole: "Kontributor Komunitas DesignFlow",
        badgeText: "15 Slide • Tesis Magister",
      }),
      createAgendaSlide('mkt_thesis_s2', PALETTES.academicBurgundy, {
        title: 'Ikhtisar & Struktur Presentasi',
        items: [
          { number: '01', title: 'Tantangan & Peluang', desc: 'Analisis kondisi lapangan dan kebutuhan esensial.' },
          { number: '02', title: 'Solusi & Fitur Inti', desc: 'Pendekatan terpadu yang memecahkan masalah pengguna.' },
          { number: '03', title: 'Bukti Kinerja & Metrik', desc: 'Pencapaian terukur dan hasil pengujian lapangan.' },
          { number: '04', title: 'Rencana Kerja & Tanya Jawab', desc: 'Jadwal rilis, langkah selanjutnya, dan kontak tindak lanjut.' },
        ],
      }),
      createProblemSlide('mkt_thesis_s3', PALETTES.academicBurgundy, {
        title: 'Tantangan Utama & Masalah Pengguna',
        leadText: 'Kebutuhan mendesak yang belum terlayani dengan solusi konvensional',
        cards: [
          { tag: 'Kendala 1', title: 'Inefisiensi Operasional', desc: 'Banyak waktu terbuang akibat alur kerja manual yang belum terintegrasi.', metric: 'Inefisiensi 65%' },
          { tag: 'Kendala 2', title: 'Biaya Pengeluaran Tinggi', desc: 'Sistem lama memerlukan biaya pemeliharaan besar tanpa hasil optimal.', metric: 'Biaya Tinggi' },
          { tag: 'Kendala 3', title: 'Pengalaman Pengguna Kaku', desc: 'Pengguna mengeluhkan antarmuka yang membingungkan dan lambat.', metric: 'Drop-off 42%' },
        ],
      }),
      createSolutionSlide('mkt_thesis_s4', PALETTES.academicBurgundy, {
      title: 'Pilar Solusi & Keunggulan Inovasi',
      leadText: 'Arsitektur modern yang menghadirkan kepraktisan dan kecepatan',
      pillars: [
        { tag: 'Pilar 1', title: 'Otomasi Terintegrasi', desc: 'Menghilangkan tugas repetitif dengan otomatisasi alur kerja cerdas.', highlight: '100% Cepat' },
        { tag: 'Pilar 2', title: 'Antarmuka Intuitif', desc: 'Desain bersih dan modern yang nyaman digunakan oleh siapa saja.', highlight: 'Mudah Dipakai' },
        { tag: 'Pilar 3', title: 'Keandalan Skalabilitas', desc: 'Sistem siap berkembang mengikuti lonjakan kebutuhan pengguna.', highlight: 'Skalabilitas Tinggi' },
      ],
    }),
      createPipelineSlide('mkt_thesis_s5', PALETTES.academicBurgundy, {
      title: 'Alur Proses & Arsitektur Kerja',
      steps: [
        { step: '1', title: 'Inisiasi & Masukan', desc: 'Pengumpulan data awal dari pengguna secara terstruktur.', techBadge: 'Input Layer' },
        { step: '2', title: 'Pemrosesan Cerdas', desc: 'Eksekusi alur kerja menggunakan logika algoritma mutakhir.', techBadge: 'Core Engine' },
        { step: '3', title: 'Validasi & Verifikasi', desc: 'Pengecekan kualitas untuk memastikan hasil akurat tanpa cacat.', techBadge: 'Quality Check' },
        { step: '4', title: 'Penyampaian Nilai', desc: 'Menghasilkan luaran nyata yang langsung dirasakan manfaatnya.', techBadge: 'Delivery' },
      ],
    }),
      createMetricsSlide('mkt_thesis_s6', PALETTES.academicBurgundy, {
      title: 'Pencapaian Kunci & Metrik Kinerja',
      metrics: [
        { value: '3.8x', label: 'Peningkatan Kecepatan', trend: '+280% Efisiensi', desc: 'Mempersingkat waktu tunggu proses dari hari ke menit.' },
        { value: '99.2%', label: 'Tingkat Kepuasan Pengguna', trend: 'Sangat Puas', desc: 'Berdasarkan umpan balik langsung dari ratusan pengguna aktif.' },
        { value: '-45%', label: 'Penghematan Biaya', trend: 'Investasi Efisien', desc: 'Menekan pemborosan modal operasional secara konsisten.' },
      ],
    }),
      createComparisonSlide('mkt_thesis_s7', PALETTES.academicBurgundy, {
        title: 'Perbandingan: Metode Lama vs Pendekatan Baru',
        leftTitle: 'Pendekatan Tradisional',
        leftPoints: ['Proses lambat dan memakan banyak waktu tenaga kerja.', 'Rentan terhadap kesalahan manusia (human error).', 'Biaya pemeliharaan yang terus meningkat dari waktu ke waktu.'],
        rightTitle: 'Solusi Modern Komunitas',
        rightPoints: ['Proses instan otomatis dengan akurasi terjamin tinggi.', 'Tampilan ramah pengguna yang mudah dipelajari seketika.', 'Penghematan biaya signifikan dengan fleksibilitas jangka panjang.'],
      }),
      createTimelineSlide('mkt_thesis_s8', PALETTES.academicBurgundy, {
        title: 'Peta Jalan Pelaksanaan & Milestone',
        phases: [
          { phase: 'Tahap 1', period: 'Bulan 1', title: 'Persiapan & Pengujian Awal', deliverables: 'Uji purwarupa dan verifikasi spesifikasi kebutuhan.', status: 'Selesai' },
          { phase: 'Tahap 2', period: 'Bulan 2', title: 'Peluncuran Terbatas (Pilot)', deliverables: 'Penerapan pada kelompok pengguna pertama dengan pendampingan.', status: 'Berjalan' },
          { phase: 'Tahap 3', period: 'Bulan 3', title: 'Ekspansi Skala Penuh', deliverables: 'Peluncuran resmi ke seluruh ekosistem komunitas.', status: 'Direncanakan' },
        ],
      }),
      createTeamSlide('mkt_thesis_s9', PALETTES.academicBurgundy, {
        title: 'Tim Kreator & Kontributor',
        members: [
          { name: "Dr. Hendra Gunawan", role: 'Lead Template Designer', background: 'Desainer berpengalaman dengan ribuan karya di marketplace.', tag: 'Kreator Utama' },
          { name: 'Riko Santoso', role: 'Technical Contributor', background: 'Spesialis optimalisasi tata letak kanvas dan tipografi.', tag: 'Kontributor' },
          { name: 'Sarah Jessica', role: 'UX Consultant', background: 'Konsultan kegunaan antarmuka pengguna bersertifikasi.', tag: 'Konsultan UX' },
        ],
      }),
      createQuoteSlide('mkt_thesis_s10', PALETTES.academicBurgundy, {
        quote: 'Template ini dirancang untuk kemudahan adaptasi penuh. Pengguna cukup mengganti teks dan warna untuk mendapatkan presentasi kelas dunia.',
        author: "Dr. Hendra Gunawan",
        role: 'Desainer Komunitas',
        company: 'DesignFlow Community Marketplace',
        metricHighlight: 'Rating 4.9 ★ Terverifikasi',
      }),
      createWireframeSlide('mkt_thesis_s11', PALETTES.academicBurgundy, {
        title: 'Demonstrasi Desain Antarmuka',
        screenTitle: 'App Dashboard',
        sidebarItems: ['Beranda', 'Analisis Data', 'Pengaturan Akun'],
        contentCards: [
          { title: 'Ringkasan Aktivitas Harian', subtitle: 'Statistik transaksi dan pertumbuhan pengguna real-time.', metric: '+34%' },
          { title: 'Status Integrasi Sistem', subtitle: 'Seluruh layanan terhubung aman dengan enkripsi data penuh.' },
        ],
      }),
      createFinancialSlide('mkt_thesis_s12', PALETTES.academicBurgundy, {
        title: 'Proyeksi Pertumbuhan & Anggaran',
        cards: [
          { title: 'Estimasi Nilai Manfaat', mainStat: '$120k', subStat: 'Penghematan Tahunan', desc: 'Optimalisasi alur kerja memangkas biaya tidak perlu.' },
          { title: 'Tingkat Imbal Hasil', mainStat: '3.4x', subStat: 'ROI Positif', desc: 'Investasi kembali dalam waktu kurang dari 6 bulan pemakaian.' },
          { title: 'Efisiensi Waktu Kerja', mainStat: '14 Jam', subStat: 'Hemat per Karyawan/Minggu', desc: 'Memberi ruang bagi staf untuk fokus pada inovasi bernilai tinggi.' },
        ],
      }),
      createProblemSlide('mkt_thesis_s13', PALETTES.academicBurgundy, {
        title: 'Manajemen Risiko & Keamanan',
        leadText: 'Langkah preventif untuk menjaga keandalan operasional setiap saat',
        cards: [
          { tag: 'Keamanan', title: 'Perlindungan Enkripsi Teruji', desc: 'Data terlindungi dengan standar enkripsi militer AES-256.', metric: 'AES-256' },
          { tag: 'Cadangan', title: 'Pencadangan Otomatis Cloud', desc: 'Pemulihan data instan jika terjadi gangguan tak terduga.', metric: 'Backup 100%' },
          { tag: 'Dukungan', title: 'Dukungan Komunitas 24/7', desc: 'Panduan lengkap dan forum bantuan pengguna yang aktif.', metric: 'Bantuan 24/7' },
        ],
      }),
      createSolutionSlide('mkt_thesis_s14', PALETTES.academicBurgundy, {
        title: 'Rencana Pengembangan Versi Selanjutnya',
        leadText: 'Inovasi berkelanjutan yang akan dihadirkan dalam pembaruan berikutnya',
        pillars: [
          { tag: 'Fitur Baru', title: 'Modul Integrasi AI Cerdas', desc: 'Otomatisasi pengisian konten cerdas langsung di dalam slide.', highlight: 'AI-Powered' },
          { tag: 'Kolaborasi', title: 'Penyuntingan Bersama Real-Time', desc: 'Bekerja bersama rekan tim secara langsung di satu kanvas.', highlight: 'Live Collab' },
          { tag: 'Tema Luas', title: 'Koleksi 20 Palet Warna Baru', desc: 'Menyesuaikan tampilan dengan identitas merek dalam satu klik.', highlight: '20 Tema Siap Pakai' },
        ],
      }),
      createClosingSlide('mkt_thesis_s15', PALETTES.academicBurgundy, {
        title: 'Terima Kasih Telah Menggunakan Template Ini',
        message: 'Dibuat dengan penuh dedikasi oleh kreator komunitas. Beri ulasan bintang lima dan bagikan kepada rekan Anda jika template ini bermanfaat.',
        contact: {
          email: 'creator@designflow-community.io',
          website: 'https://designflow.io/templates/' + "mkt_thesis_defense_comprehensive",
        },
      })
    ],
  },
  {
    id: "mkt_phd_dissertation_grand",
    name: "PhD Dissertation Grand Colloquium",
    category: 'slide',
    description: "Format lengkap 20 slide untuk ujian promosi doktor terbuka: landasan teori, novelty, dan paten.",
    icon: "Award",
    badge: "20 Slide • Disertasi",
    author: "Prof. Kenji Yamada",
    downloads: 1980,
    slides: [
      createCoverSlide('mkt_phd_di_s1', PALETTES.academicBurgundy, {
        kicker: "Ujian Promosi Terbuka Doktor",
        title: "Kriptografi Pasca Kuantum pada Jaringan Sensor",
        subtitle: "Studi ketahanan algoritma berbasis kisi terhadap ancaman komputasi kuantum masa depan",
        author: "Prof. Kenji Yamada",
        institutionOrRole: "Kontributor Komunitas DesignFlow",
        badgeText: "20 Slide • Disertasi",
      }),
      createAgendaSlide('mkt_phd_di_s2', PALETTES.academicBurgundy, {
        title: 'Ikhtisar & Struktur Presentasi',
        items: [
          { number: '01', title: 'Tantangan & Peluang', desc: 'Analisis kondisi lapangan dan kebutuhan esensial.' },
          { number: '02', title: 'Solusi & Fitur Inti', desc: 'Pendekatan terpadu yang memecahkan masalah pengguna.' },
          { number: '03', title: 'Bukti Kinerja & Metrik', desc: 'Pencapaian terukur dan hasil pengujian lapangan.' },
          { number: '04', title: 'Rencana Kerja & Tanya Jawab', desc: 'Jadwal rilis, langkah selanjutnya, dan kontak tindak lanjut.' },
        ],
      }),
      createProblemSlide('mkt_phd_di_s3', PALETTES.academicBurgundy, {
        title: 'Tantangan Utama & Masalah Pengguna',
        leadText: 'Kebutuhan mendesak yang belum terlayani dengan solusi konvensional',
        cards: [
          { tag: 'Kendala 1', title: 'Inefisiensi Operasional', desc: 'Banyak waktu terbuang akibat alur kerja manual yang belum terintegrasi.', metric: 'Inefisiensi 65%' },
          { tag: 'Kendala 2', title: 'Biaya Pengeluaran Tinggi', desc: 'Sistem lama memerlukan biaya pemeliharaan besar tanpa hasil optimal.', metric: 'Biaya Tinggi' },
          { tag: 'Kendala 3', title: 'Pengalaman Pengguna Kaku', desc: 'Pengguna mengeluhkan antarmuka yang membingungkan dan lambat.', metric: 'Drop-off 42%' },
        ],
      }),
      createSolutionSlide('mkt_phd_di_s4', PALETTES.academicBurgundy, {
      title: 'Pilar Solusi & Keunggulan Inovasi',
      leadText: 'Arsitektur modern yang menghadirkan kepraktisan dan kecepatan',
      pillars: [
        { tag: 'Pilar 1', title: 'Otomasi Terintegrasi', desc: 'Menghilangkan tugas repetitif dengan otomatisasi alur kerja cerdas.', highlight: '100% Cepat' },
        { tag: 'Pilar 2', title: 'Antarmuka Intuitif', desc: 'Desain bersih dan modern yang nyaman digunakan oleh siapa saja.', highlight: 'Mudah Dipakai' },
        { tag: 'Pilar 3', title: 'Keandalan Skalabilitas', desc: 'Sistem siap berkembang mengikuti lonjakan kebutuhan pengguna.', highlight: 'Skalabilitas Tinggi' },
      ],
    }),
      createPipelineSlide('mkt_phd_di_s5', PALETTES.academicBurgundy, {
      title: 'Alur Proses & Arsitektur Kerja',
      steps: [
        { step: '1', title: 'Inisiasi & Masukan', desc: 'Pengumpulan data awal dari pengguna secara terstruktur.', techBadge: 'Input Layer' },
        { step: '2', title: 'Pemrosesan Cerdas', desc: 'Eksekusi alur kerja menggunakan logika algoritma mutakhir.', techBadge: 'Core Engine' },
        { step: '3', title: 'Validasi & Verifikasi', desc: 'Pengecekan kualitas untuk memastikan hasil akurat tanpa cacat.', techBadge: 'Quality Check' },
        { step: '4', title: 'Penyampaian Nilai', desc: 'Menghasilkan luaran nyata yang langsung dirasakan manfaatnya.', techBadge: 'Delivery' },
      ],
    }),
      createMetricsSlide('mkt_phd_di_s6', PALETTES.academicBurgundy, {
      title: 'Pencapaian Kunci & Metrik Kinerja',
      metrics: [
        { value: '3.8x', label: 'Peningkatan Kecepatan', trend: '+280% Efisiensi', desc: 'Mempersingkat waktu tunggu proses dari hari ke menit.' },
        { value: '99.2%', label: 'Tingkat Kepuasan Pengguna', trend: 'Sangat Puas', desc: 'Berdasarkan umpan balik langsung dari ratusan pengguna aktif.' },
        { value: '-45%', label: 'Penghematan Biaya', trend: 'Investasi Efisien', desc: 'Menekan pemborosan modal operasional secara konsisten.' },
      ],
    }),
      createComparisonSlide('mkt_phd_di_s7', PALETTES.academicBurgundy, {
        title: 'Perbandingan: Metode Lama vs Pendekatan Baru',
        leftTitle: 'Pendekatan Tradisional',
        leftPoints: ['Proses lambat dan memakan banyak waktu tenaga kerja.', 'Rentan terhadap kesalahan manusia (human error).', 'Biaya pemeliharaan yang terus meningkat dari waktu ke waktu.'],
        rightTitle: 'Solusi Modern Komunitas',
        rightPoints: ['Proses instan otomatis dengan akurasi terjamin tinggi.', 'Tampilan ramah pengguna yang mudah dipelajari seketika.', 'Penghematan biaya signifikan dengan fleksibilitas jangka panjang.'],
      }),
      createTimelineSlide('mkt_phd_di_s8', PALETTES.academicBurgundy, {
        title: 'Peta Jalan Pelaksanaan & Milestone',
        phases: [
          { phase: 'Tahap 1', period: 'Bulan 1', title: 'Persiapan & Pengujian Awal', deliverables: 'Uji purwarupa dan verifikasi spesifikasi kebutuhan.', status: 'Selesai' },
          { phase: 'Tahap 2', period: 'Bulan 2', title: 'Peluncuran Terbatas (Pilot)', deliverables: 'Penerapan pada kelompok pengguna pertama dengan pendampingan.', status: 'Berjalan' },
          { phase: 'Tahap 3', period: 'Bulan 3', title: 'Ekspansi Skala Penuh', deliverables: 'Peluncuran resmi ke seluruh ekosistem komunitas.', status: 'Direncanakan' },
        ],
      }),
      createTeamSlide('mkt_phd_di_s9', PALETTES.academicBurgundy, {
        title: 'Tim Kreator & Kontributor',
        members: [
          { name: "Prof. Kenji Yamada", role: 'Lead Template Designer', background: 'Desainer berpengalaman dengan ribuan karya di marketplace.', tag: 'Kreator Utama' },
          { name: 'Riko Santoso', role: 'Technical Contributor', background: 'Spesialis optimalisasi tata letak kanvas dan tipografi.', tag: 'Kontributor' },
          { name: 'Sarah Jessica', role: 'UX Consultant', background: 'Konsultan kegunaan antarmuka pengguna bersertifikasi.', tag: 'Konsultan UX' },
        ],
      }),
      createQuoteSlide('mkt_phd_di_s10', PALETTES.academicBurgundy, {
        quote: 'Template ini dirancang untuk kemudahan adaptasi penuh. Pengguna cukup mengganti teks dan warna untuk mendapatkan presentasi kelas dunia.',
        author: "Prof. Kenji Yamada",
        role: 'Desainer Komunitas',
        company: 'DesignFlow Community Marketplace',
        metricHighlight: 'Rating 4.9 ★ Terverifikasi',
      }),
      createWireframeSlide('mkt_phd_di_s11', PALETTES.academicBurgundy, {
        title: 'Demonstrasi Desain Antarmuka',
        screenTitle: 'App Dashboard',
        sidebarItems: ['Beranda', 'Analisis Data', 'Pengaturan Akun'],
        contentCards: [
          { title: 'Ringkasan Aktivitas Harian', subtitle: 'Statistik transaksi dan pertumbuhan pengguna real-time.', metric: '+34%' },
          { title: 'Status Integrasi Sistem', subtitle: 'Seluruh layanan terhubung aman dengan enkripsi data penuh.' },
        ],
      }),
      createFinancialSlide('mkt_phd_di_s12', PALETTES.academicBurgundy, {
        title: 'Proyeksi Pertumbuhan & Anggaran',
        cards: [
          { title: 'Estimasi Nilai Manfaat', mainStat: '$120k', subStat: 'Penghematan Tahunan', desc: 'Optimalisasi alur kerja memangkas biaya tidak perlu.' },
          { title: 'Tingkat Imbal Hasil', mainStat: '3.4x', subStat: 'ROI Positif', desc: 'Investasi kembali dalam waktu kurang dari 6 bulan pemakaian.' },
          { title: 'Efisiensi Waktu Kerja', mainStat: '14 Jam', subStat: 'Hemat per Karyawan/Minggu', desc: 'Memberi ruang bagi staf untuk fokus pada inovasi bernilai tinggi.' },
        ],
      }),
      createProblemSlide('mkt_phd_di_s13', PALETTES.academicBurgundy, {
        title: 'Manajemen Risiko & Keamanan',
        leadText: 'Langkah preventif untuk menjaga keandalan operasional setiap saat',
        cards: [
          { tag: 'Keamanan', title: 'Perlindungan Enkripsi Teruji', desc: 'Data terlindungi dengan standar enkripsi militer AES-256.', metric: 'AES-256' },
          { tag: 'Cadangan', title: 'Pencadangan Otomatis Cloud', desc: 'Pemulihan data instan jika terjadi gangguan tak terduga.', metric: 'Backup 100%' },
          { tag: 'Dukungan', title: 'Dukungan Komunitas 24/7', desc: 'Panduan lengkap dan forum bantuan pengguna yang aktif.', metric: 'Bantuan 24/7' },
        ],
      }),
      createSolutionSlide('mkt_phd_di_s14', PALETTES.academicBurgundy, {
        title: 'Rencana Pengembangan Versi Selanjutnya',
        leadText: 'Inovasi berkelanjutan yang akan dihadirkan dalam pembaruan berikutnya',
        pillars: [
          { tag: 'Fitur Baru', title: 'Modul Integrasi AI Cerdas', desc: 'Otomatisasi pengisian konten cerdas langsung di dalam slide.', highlight: 'AI-Powered' },
          { tag: 'Kolaborasi', title: 'Penyuntingan Bersama Real-Time', desc: 'Bekerja bersama rekan tim secara langsung di satu kanvas.', highlight: 'Live Collab' },
          { tag: 'Tema Luas', title: 'Koleksi 20 Palet Warna Baru', desc: 'Menyesuaikan tampilan dengan identitas merek dalam satu klik.', highlight: '20 Tema Siap Pakai' },
        ],
      }),
      createMetricsSlide('mkt_phd_di_s15', PALETTES.academicBurgundy, {
        title: 'Evaluasi Dampak Menyeluruh',
        metrics: [
          { value: '100%', label: 'Kesesuaian Standar Desain', trend: 'Presisi', desc: 'Seluruh komponen proporsional dan responsif di semua resolusi layar.' },
          { value: '4.9/5', label: 'Skor Penilaian Komunitas', trend: 'Rekomendasi Utama', desc: 'Berdasarkan ulasan ratusan pengguna yang telah mengunduh.' },
          { value: '0 Error', label: 'Bebas Kendala Teknis', trend: 'Kualitas Teruji', desc: 'Telah melalui proses kurasi ketat sebelum dipublikasikan.' },
        ],
      }),
      createPipelineSlide('mkt_phd_di_s16', PALETTES.academicBurgundy, {
        title: 'Standar Prosedur Pemeliharaan',
        steps: [
          { step: 'A', title: 'Pemeriksaan Rutin', desc: 'Audit berkala untuk memastikan seluruh link aset tetap aktif.', techBadge: 'Audit Bulanan' },
          { step: 'B', title: 'Pembaruan Komponen', desc: 'Penyempurnaan elemen grafis mengikuti tren desain terkini.', techBadge: 'Update Rutin' },
          { step: 'C', title: 'Respons Komunitas', desc: 'Menampung saran perbaikan dari para pengguna setia.', techBadge: 'User Feedback' },
          { step: 'D', title: 'Rilis Pembaruan', desc: 'Penerbitan versi baru secara otomatis ke seluruh pengunduh.', techBadge: 'Auto-Update' },
        ],
      }),
      createTimelineSlide('mkt_phd_di_s17', PALETTES.academicBurgundy, {
        title: 'Peta Jalan Multi-Tahun',
        phases: [
          { phase: 'Tahun 1', period: 'Dasar', title: 'Rilis Versi Inti & Stabilitas', deliverables: 'Peluncuran modul dasar dan pembentukan basis pengguna.', status: 'Selesai' },
          { phase: 'Tahun 2', period: 'Pengembangan', title: 'Ekspansi Fitur Komprehensif', deliverables: 'Penambahan pustaka komponen lanjutan dan integrasi cloud.', status: 'Berjalan' },
          { phase: 'Tahun 3', period: 'Ekosistem', title: 'Ekosistem Plugin & API', deliverables: 'Membuka akses bagi developer pihak ketiga untuk berkontribusi.', status: 'Direncanakan' },
        ],
      }),
      createComparisonSlide('mkt_phd_di_s18', PALETTES.academicBurgundy, {
        title: 'Evolusi Produk Lintas Waktu',
        leftTitle: 'Versi Awal (v1.0)',
        leftPoints: ['Hanya memiliki template dasar 3 slide sederhana.', 'Kustomisasi warna terbatas pada 2 pilihan tema saja.', 'Belum mendukung komponen interaktif modern.'],
        rightTitle: 'Versi Mutakhir (v3.0)',
        rightPoints: ['Memiliki 20 slide lengkap dengan visual kelas dunia.', 'Mendukung puluhan palet warna profesional dan tipografi indah.', 'Dilengkapi komponen diagram, tabel, dan grafik terintegrasi.'],
      }),
      createFinancialSlide('mkt_phd_di_s19', PALETTES.academicBurgundy, {
        title: 'Analisis Efisiensi Nilai',
        cards: [
          { title: 'Waktu Mendesain', mainStat: '90%', subStat: 'Lebih Cepat', desc: 'User tinggal mengganti teks tanpa perlu menyusun desain dari nol.' },
          { title: 'Kualitas Visual', mainStat: '10x', subStat: 'Lebih Profesional', desc: 'Menghadirkan standar visual agensi papan atas dalam genggaman Anda.' },
          { title: 'Tingkat Konversi', mainStat: '3.5x', subStat: 'Keberhasilan Pitch', desc: 'Meningkatkan peluang memenangkan proyek dan pendanaan bisnis.' },
        ],
      }),
      createClosingSlide('mkt_phd_di_s20', PALETTES.academicBurgundy, {
        title: 'Terima Kasih Telah Menggunakan Template Ini',
        message: 'Dibuat dengan penuh dedikasi oleh kreator komunitas. Beri ulasan bintang lima dan bagikan kepada rekan Anda jika template ini bermanfaat.',
        contact: {
          email: 'creator@designflow-community.io',
          website: 'https://designflow.io/templates/' + "mkt_phd_dissertation_grand",
        },
      })
    ],
  },
  {
    id: "mkt_grant_funding_proposal",
    name: "National Research Grant Proposal",
    category: 'slide',
    description: "Format 8 slide pengajuan pendanaan riset kompetitif kementerian dan lembaga penelitian.",
    icon: "BookOpen",
    badge: "8 Slide • Proposal Hibah",
    author: "Dr. Eleanor Vance",
    downloads: 1450,
    slides: [
      createCoverSlide('mkt_grant__s1', PALETTES.deepOcean, {
        kicker: "Proposal Hibah Riset",
        title: "Reaktor Penjernihan Air Bertenaga Surya",
        subtitle: "Penerapan nanoteknologi fotokatalitik untuk pengolahan limbah industri rakyat",
        author: "Dr. Eleanor Vance",
        institutionOrRole: "Kontributor Komunitas DesignFlow",
        badgeText: "8 Slide • Proposal Hibah",
      }),
      createAgendaSlide('mkt_grant__s2', PALETTES.deepOcean, {
        title: 'Ikhtisar & Struktur Presentasi',
        items: [
          { number: '01', title: 'Tantangan & Peluang', desc: 'Analisis kondisi lapangan dan kebutuhan esensial.' },
          { number: '02', title: 'Solusi & Fitur Inti', desc: 'Pendekatan terpadu yang memecahkan masalah pengguna.' },
          { number: '03', title: 'Bukti Kinerja & Metrik', desc: 'Pencapaian terukur dan hasil pengujian lapangan.' },
          { number: '04', title: 'Rencana Kerja & Tanya Jawab', desc: 'Jadwal rilis, langkah selanjutnya, dan kontak tindak lanjut.' },
        ],
      }),
      createProblemSlide('mkt_grant__s3', PALETTES.deepOcean, {
        title: 'Tantangan Utama & Masalah Pengguna',
        leadText: 'Kebutuhan mendesak yang belum terlayani dengan solusi konvensional',
        cards: [
          { tag: 'Kendala 1', title: 'Inefisiensi Operasional', desc: 'Banyak waktu terbuang akibat alur kerja manual yang belum terintegrasi.', metric: 'Inefisiensi 65%' },
          { tag: 'Kendala 2', title: 'Biaya Pengeluaran Tinggi', desc: 'Sistem lama memerlukan biaya pemeliharaan besar tanpa hasil optimal.', metric: 'Biaya Tinggi' },
          { tag: 'Kendala 3', title: 'Pengalaman Pengguna Kaku', desc: 'Pengguna mengeluhkan antarmuka yang membingungkan dan lambat.', metric: 'Drop-off 42%' },
        ],
      }),
      createSolutionSlide('mkt_grant__s4', PALETTES.deepOcean, {
      title: 'Pilar Solusi & Keunggulan Inovasi',
      leadText: 'Arsitektur modern yang menghadirkan kepraktisan dan kecepatan',
      pillars: [
        { tag: 'Pilar 1', title: 'Otomasi Terintegrasi', desc: 'Menghilangkan tugas repetitif dengan otomatisasi alur kerja cerdas.', highlight: '100% Cepat' },
        { tag: 'Pilar 2', title: 'Antarmuka Intuitif', desc: 'Desain bersih dan modern yang nyaman digunakan oleh siapa saja.', highlight: 'Mudah Dipakai' },
        { tag: 'Pilar 3', title: 'Keandalan Skalabilitas', desc: 'Sistem siap berkembang mengikuti lonjakan kebutuhan pengguna.', highlight: 'Skalabilitas Tinggi' },
      ],
    }),
      createPipelineSlide('mkt_grant__s5', PALETTES.deepOcean, {
      title: 'Alur Proses & Arsitektur Kerja',
      steps: [
        { step: '1', title: 'Inisiasi & Masukan', desc: 'Pengumpulan data awal dari pengguna secara terstruktur.', techBadge: 'Input Layer' },
        { step: '2', title: 'Pemrosesan Cerdas', desc: 'Eksekusi alur kerja menggunakan logika algoritma mutakhir.', techBadge: 'Core Engine' },
        { step: '3', title: 'Validasi & Verifikasi', desc: 'Pengecekan kualitas untuk memastikan hasil akurat tanpa cacat.', techBadge: 'Quality Check' },
        { step: '4', title: 'Penyampaian Nilai', desc: 'Menghasilkan luaran nyata yang langsung dirasakan manfaatnya.', techBadge: 'Delivery' },
      ],
    }),
      createMetricsSlide('mkt_grant__s6', PALETTES.deepOcean, {
      title: 'Pencapaian Kunci & Metrik Kinerja',
      metrics: [
        { value: '3.8x', label: 'Peningkatan Kecepatan', trend: '+280% Efisiensi', desc: 'Mempersingkat waktu tunggu proses dari hari ke menit.' },
        { value: '99.2%', label: 'Tingkat Kepuasan Pengguna', trend: 'Sangat Puas', desc: 'Berdasarkan umpan balik langsung dari ratusan pengguna aktif.' },
        { value: '-45%', label: 'Penghematan Biaya', trend: 'Investasi Efisien', desc: 'Menekan pemborosan modal operasional secara konsisten.' },
      ],
    }),
      createComparisonSlide('mkt_grant__s7', PALETTES.deepOcean, {
        title: 'Perbandingan: Metode Lama vs Pendekatan Baru',
        leftTitle: 'Pendekatan Tradisional',
        leftPoints: ['Proses lambat dan memakan banyak waktu tenaga kerja.', 'Rentan terhadap kesalahan manusia (human error).', 'Biaya pemeliharaan yang terus meningkat dari waktu ke waktu.'],
        rightTitle: 'Solusi Modern Komunitas',
        rightPoints: ['Proses instan otomatis dengan akurasi terjamin tinggi.', 'Tampilan ramah pengguna yang mudah dipelajari seketika.', 'Penghematan biaya signifikan dengan fleksibilitas jangka panjang.'],
      }),
      createTimelineSlide('mkt_grant__s8', PALETTES.deepOcean, {
        title: 'Peta Jalan Pelaksanaan & Milestone',
        phases: [
          { phase: 'Tahap 1', period: 'Bulan 1', title: 'Persiapan & Pengujian Awal', deliverables: 'Uji purwarupa dan verifikasi spesifikasi kebutuhan.', status: 'Selesai' },
          { phase: 'Tahap 2', period: 'Bulan 2', title: 'Peluncuran Terbatas (Pilot)', deliverables: 'Penerapan pada kelompok pengguna pertama dengan pendampingan.', status: 'Berjalan' },
          { phase: 'Tahap 3', period: 'Bulan 3', title: 'Ekspansi Skala Penuh', deliverables: 'Peluncuran resmi ke seluruh ekosistem komunitas.', status: 'Direncanakan' },
        ],
      }),
      createClosingSlide('mkt_grant__s8', PALETTES.deepOcean, {
        title: 'Terima Kasih Telah Menggunakan Template Ini',
        message: 'Dibuat dengan penuh dedikasi oleh kreator komunitas. Beri ulasan bintang lima dan bagikan kepada rekan Anda jika template ini bermanfaat.',
        contact: {
          email: 'creator@designflow-community.io',
          website: 'https://designflow.io/templates/' + "mkt_grant_funding_proposal",
        },
      })
    ],
  },
  {
    id: "mkt_conference_oral_ieee",
    name: "IEEE Conference Oral Presentation",
    category: 'slide',
    description: "Template 10 slide resmi presentasi oral konferensi internasional bereputasi IEEE/ACM.",
    icon: "BookOpen",
    badge: "10 Slide • Oral Paper",
    author: "Dr. Tariq Al-Mansoor",
    downloads: 2310,
    slides: [
      createCoverSlide('mkt_confer_s1', PALETTES.cyberDark, {
        kicker: "IEEE Oral Presentation",
        title: "Fast Graph Neural Network Sampling",
        subtitle: "Arsitektur penarikan sampel sub-grafik berkecepatan tinggi untuk deteksi anomali",
        author: "Dr. Tariq Al-Mansoor",
        institutionOrRole: "Kontributor Komunitas DesignFlow",
        badgeText: "10 Slide • Oral Paper",
      }),
      createAgendaSlide('mkt_confer_s2', PALETTES.cyberDark, {
        title: 'Ikhtisar & Struktur Presentasi',
        items: [
          { number: '01', title: 'Tantangan & Peluang', desc: 'Analisis kondisi lapangan dan kebutuhan esensial.' },
          { number: '02', title: 'Solusi & Fitur Inti', desc: 'Pendekatan terpadu yang memecahkan masalah pengguna.' },
          { number: '03', title: 'Bukti Kinerja & Metrik', desc: 'Pencapaian terukur dan hasil pengujian lapangan.' },
          { number: '04', title: 'Rencana Kerja & Tanya Jawab', desc: 'Jadwal rilis, langkah selanjutnya, dan kontak tindak lanjut.' },
        ],
      }),
      createProblemSlide('mkt_confer_s3', PALETTES.cyberDark, {
        title: 'Tantangan Utama & Masalah Pengguna',
        leadText: 'Kebutuhan mendesak yang belum terlayani dengan solusi konvensional',
        cards: [
          { tag: 'Kendala 1', title: 'Inefisiensi Operasional', desc: 'Banyak waktu terbuang akibat alur kerja manual yang belum terintegrasi.', metric: 'Inefisiensi 65%' },
          { tag: 'Kendala 2', title: 'Biaya Pengeluaran Tinggi', desc: 'Sistem lama memerlukan biaya pemeliharaan besar tanpa hasil optimal.', metric: 'Biaya Tinggi' },
          { tag: 'Kendala 3', title: 'Pengalaman Pengguna Kaku', desc: 'Pengguna mengeluhkan antarmuka yang membingungkan dan lambat.', metric: 'Drop-off 42%' },
        ],
      }),
      createSolutionSlide('mkt_confer_s4', PALETTES.cyberDark, {
      title: 'Pilar Solusi & Keunggulan Inovasi',
      leadText: 'Arsitektur modern yang menghadirkan kepraktisan dan kecepatan',
      pillars: [
        { tag: 'Pilar 1', title: 'Otomasi Terintegrasi', desc: 'Menghilangkan tugas repetitif dengan otomatisasi alur kerja cerdas.', highlight: '100% Cepat' },
        { tag: 'Pilar 2', title: 'Antarmuka Intuitif', desc: 'Desain bersih dan modern yang nyaman digunakan oleh siapa saja.', highlight: 'Mudah Dipakai' },
        { tag: 'Pilar 3', title: 'Keandalan Skalabilitas', desc: 'Sistem siap berkembang mengikuti lonjakan kebutuhan pengguna.', highlight: 'Skalabilitas Tinggi' },
      ],
    }),
      createPipelineSlide('mkt_confer_s5', PALETTES.cyberDark, {
      title: 'Alur Proses & Arsitektur Kerja',
      steps: [
        { step: '1', title: 'Inisiasi & Masukan', desc: 'Pengumpulan data awal dari pengguna secara terstruktur.', techBadge: 'Input Layer' },
        { step: '2', title: 'Pemrosesan Cerdas', desc: 'Eksekusi alur kerja menggunakan logika algoritma mutakhir.', techBadge: 'Core Engine' },
        { step: '3', title: 'Validasi & Verifikasi', desc: 'Pengecekan kualitas untuk memastikan hasil akurat tanpa cacat.', techBadge: 'Quality Check' },
        { step: '4', title: 'Penyampaian Nilai', desc: 'Menghasilkan luaran nyata yang langsung dirasakan manfaatnya.', techBadge: 'Delivery' },
      ],
    }),
      createMetricsSlide('mkt_confer_s6', PALETTES.cyberDark, {
      title: 'Pencapaian Kunci & Metrik Kinerja',
      metrics: [
        { value: '3.8x', label: 'Peningkatan Kecepatan', trend: '+280% Efisiensi', desc: 'Mempersingkat waktu tunggu proses dari hari ke menit.' },
        { value: '99.2%', label: 'Tingkat Kepuasan Pengguna', trend: 'Sangat Puas', desc: 'Berdasarkan umpan balik langsung dari ratusan pengguna aktif.' },
        { value: '-45%', label: 'Penghematan Biaya', trend: 'Investasi Efisien', desc: 'Menekan pemborosan modal operasional secara konsisten.' },
      ],
    }),
      createComparisonSlide('mkt_confer_s7', PALETTES.cyberDark, {
        title: 'Perbandingan: Metode Lama vs Pendekatan Baru',
        leftTitle: 'Pendekatan Tradisional',
        leftPoints: ['Proses lambat dan memakan banyak waktu tenaga kerja.', 'Rentan terhadap kesalahan manusia (human error).', 'Biaya pemeliharaan yang terus meningkat dari waktu ke waktu.'],
        rightTitle: 'Solusi Modern Komunitas',
        rightPoints: ['Proses instan otomatis dengan akurasi terjamin tinggi.', 'Tampilan ramah pengguna yang mudah dipelajari seketika.', 'Penghematan biaya signifikan dengan fleksibilitas jangka panjang.'],
      }),
      createTimelineSlide('mkt_confer_s8', PALETTES.cyberDark, {
        title: 'Peta Jalan Pelaksanaan & Milestone',
        phases: [
          { phase: 'Tahap 1', period: 'Bulan 1', title: 'Persiapan & Pengujian Awal', deliverables: 'Uji purwarupa dan verifikasi spesifikasi kebutuhan.', status: 'Selesai' },
          { phase: 'Tahap 2', period: 'Bulan 2', title: 'Peluncuran Terbatas (Pilot)', deliverables: 'Penerapan pada kelompok pengguna pertama dengan pendampingan.', status: 'Berjalan' },
          { phase: 'Tahap 3', period: 'Bulan 3', title: 'Ekspansi Skala Penuh', deliverables: 'Peluncuran resmi ke seluruh ekosistem komunitas.', status: 'Direncanakan' },
        ],
      }),
      createTeamSlide('mkt_confer_s9', PALETTES.cyberDark, {
        title: 'Tim Kreator & Kontributor',
        members: [
          { name: "Dr. Tariq Al-Mansoor", role: 'Lead Template Designer', background: 'Desainer berpengalaman dengan ribuan karya di marketplace.', tag: 'Kreator Utama' },
          { name: 'Riko Santoso', role: 'Technical Contributor', background: 'Spesialis optimalisasi tata letak kanvas dan tipografi.', tag: 'Kontributor' },
          { name: 'Sarah Jessica', role: 'UX Consultant', background: 'Konsultan kegunaan antarmuka pengguna bersertifikasi.', tag: 'Konsultan UX' },
        ],
      }),
      createQuoteSlide('mkt_confer_s10', PALETTES.cyberDark, {
        quote: 'Template ini dirancang untuk kemudahan adaptasi penuh. Pengguna cukup mengganti teks dan warna untuk mendapatkan presentasi kelas dunia.',
        author: "Dr. Tariq Al-Mansoor",
        role: 'Desainer Komunitas',
        company: 'DesignFlow Community Marketplace',
        metricHighlight: 'Rating 4.9 ★ Terverifikasi',
      }),
      createClosingSlide('mkt_confer_s10', PALETTES.cyberDark, {
        title: 'Terima Kasih Telah Menggunakan Template Ini',
        message: 'Dibuat dengan penuh dedikasi oleh kreator komunitas. Beri ulasan bintang lima dan bagikan kepada rekan Anda jika template ini bermanfaat.',
        contact: {
          email: 'creator@designflow-community.io',
          website: 'https://designflow.io/templates/' + "mkt_conference_oral_ieee",
        },
      })
    ],
  },
  {
    id: "mkt_clinical_trial_report",
    name: "Medical Clinical Trial Protocol",
    category: 'slide',
    description: "Laporan protokol uji klinis obat dan terapi medis tersertifikasi Good Clinical Practice.",
    icon: "Activity",
    badge: "14 Slide • Uji Klinis",
    author: "Dr. Maria Santos",
    downloads: 920,
    slides: [
      createCoverSlide('mkt_clinic_s1', PALETTES.academicBurgundy, {
        kicker: "Laporan Uji Klinis Fase III",
        title: "Efikasi Terapi Onkologi Bertarget",
        subtitle: "Hasil uji komparatif multisenter pada pasien stadium lanjut dengan kontrol tersamar ganda",
        author: "Dr. Maria Santos",
        institutionOrRole: "Kontributor Komunitas DesignFlow",
        badgeText: "14 Slide • Uji Klinis",
      }),
      createAgendaSlide('mkt_clinic_s2', PALETTES.academicBurgundy, {
        title: 'Ikhtisar & Struktur Presentasi',
        items: [
          { number: '01', title: 'Tantangan & Peluang', desc: 'Analisis kondisi lapangan dan kebutuhan esensial.' },
          { number: '02', title: 'Solusi & Fitur Inti', desc: 'Pendekatan terpadu yang memecahkan masalah pengguna.' },
          { number: '03', title: 'Bukti Kinerja & Metrik', desc: 'Pencapaian terukur dan hasil pengujian lapangan.' },
          { number: '04', title: 'Rencana Kerja & Tanya Jawab', desc: 'Jadwal rilis, langkah selanjutnya, dan kontak tindak lanjut.' },
        ],
      }),
      createProblemSlide('mkt_clinic_s3', PALETTES.academicBurgundy, {
        title: 'Tantangan Utama & Masalah Pengguna',
        leadText: 'Kebutuhan mendesak yang belum terlayani dengan solusi konvensional',
        cards: [
          { tag: 'Kendala 1', title: 'Inefisiensi Operasional', desc: 'Banyak waktu terbuang akibat alur kerja manual yang belum terintegrasi.', metric: 'Inefisiensi 65%' },
          { tag: 'Kendala 2', title: 'Biaya Pengeluaran Tinggi', desc: 'Sistem lama memerlukan biaya pemeliharaan besar tanpa hasil optimal.', metric: 'Biaya Tinggi' },
          { tag: 'Kendala 3', title: 'Pengalaman Pengguna Kaku', desc: 'Pengguna mengeluhkan antarmuka yang membingungkan dan lambat.', metric: 'Drop-off 42%' },
        ],
      }),
      createSolutionSlide('mkt_clinic_s4', PALETTES.academicBurgundy, {
      title: 'Pilar Solusi & Keunggulan Inovasi',
      leadText: 'Arsitektur modern yang menghadirkan kepraktisan dan kecepatan',
      pillars: [
        { tag: 'Pilar 1', title: 'Otomasi Terintegrasi', desc: 'Menghilangkan tugas repetitif dengan otomatisasi alur kerja cerdas.', highlight: '100% Cepat' },
        { tag: 'Pilar 2', title: 'Antarmuka Intuitif', desc: 'Desain bersih dan modern yang nyaman digunakan oleh siapa saja.', highlight: 'Mudah Dipakai' },
        { tag: 'Pilar 3', title: 'Keandalan Skalabilitas', desc: 'Sistem siap berkembang mengikuti lonjakan kebutuhan pengguna.', highlight: 'Skalabilitas Tinggi' },
      ],
    }),
      createPipelineSlide('mkt_clinic_s5', PALETTES.academicBurgundy, {
      title: 'Alur Proses & Arsitektur Kerja',
      steps: [
        { step: '1', title: 'Inisiasi & Masukan', desc: 'Pengumpulan data awal dari pengguna secara terstruktur.', techBadge: 'Input Layer' },
        { step: '2', title: 'Pemrosesan Cerdas', desc: 'Eksekusi alur kerja menggunakan logika algoritma mutakhir.', techBadge: 'Core Engine' },
        { step: '3', title: 'Validasi & Verifikasi', desc: 'Pengecekan kualitas untuk memastikan hasil akurat tanpa cacat.', techBadge: 'Quality Check' },
        { step: '4', title: 'Penyampaian Nilai', desc: 'Menghasilkan luaran nyata yang langsung dirasakan manfaatnya.', techBadge: 'Delivery' },
      ],
    }),
      createMetricsSlide('mkt_clinic_s6', PALETTES.academicBurgundy, {
      title: 'Pencapaian Kunci & Metrik Kinerja',
      metrics: [
        { value: '3.8x', label: 'Peningkatan Kecepatan', trend: '+280% Efisiensi', desc: 'Mempersingkat waktu tunggu proses dari hari ke menit.' },
        { value: '99.2%', label: 'Tingkat Kepuasan Pengguna', trend: 'Sangat Puas', desc: 'Berdasarkan umpan balik langsung dari ratusan pengguna aktif.' },
        { value: '-45%', label: 'Penghematan Biaya', trend: 'Investasi Efisien', desc: 'Menekan pemborosan modal operasional secara konsisten.' },
      ],
    }),
      createComparisonSlide('mkt_clinic_s7', PALETTES.academicBurgundy, {
        title: 'Perbandingan: Metode Lama vs Pendekatan Baru',
        leftTitle: 'Pendekatan Tradisional',
        leftPoints: ['Proses lambat dan memakan banyak waktu tenaga kerja.', 'Rentan terhadap kesalahan manusia (human error).', 'Biaya pemeliharaan yang terus meningkat dari waktu ke waktu.'],
        rightTitle: 'Solusi Modern Komunitas',
        rightPoints: ['Proses instan otomatis dengan akurasi terjamin tinggi.', 'Tampilan ramah pengguna yang mudah dipelajari seketika.', 'Penghematan biaya signifikan dengan fleksibilitas jangka panjang.'],
      }),
      createTimelineSlide('mkt_clinic_s8', PALETTES.academicBurgundy, {
        title: 'Peta Jalan Pelaksanaan & Milestone',
        phases: [
          { phase: 'Tahap 1', period: 'Bulan 1', title: 'Persiapan & Pengujian Awal', deliverables: 'Uji purwarupa dan verifikasi spesifikasi kebutuhan.', status: 'Selesai' },
          { phase: 'Tahap 2', period: 'Bulan 2', title: 'Peluncuran Terbatas (Pilot)', deliverables: 'Penerapan pada kelompok pengguna pertama dengan pendampingan.', status: 'Berjalan' },
          { phase: 'Tahap 3', period: 'Bulan 3', title: 'Ekspansi Skala Penuh', deliverables: 'Peluncuran resmi ke seluruh ekosistem komunitas.', status: 'Direncanakan' },
        ],
      }),
      createTeamSlide('mkt_clinic_s9', PALETTES.academicBurgundy, {
        title: 'Tim Kreator & Kontributor',
        members: [
          { name: "Dr. Maria Santos", role: 'Lead Template Designer', background: 'Desainer berpengalaman dengan ribuan karya di marketplace.', tag: 'Kreator Utama' },
          { name: 'Riko Santoso', role: 'Technical Contributor', background: 'Spesialis optimalisasi tata letak kanvas dan tipografi.', tag: 'Kontributor' },
          { name: 'Sarah Jessica', role: 'UX Consultant', background: 'Konsultan kegunaan antarmuka pengguna bersertifikasi.', tag: 'Konsultan UX' },
        ],
      }),
      createQuoteSlide('mkt_clinic_s10', PALETTES.academicBurgundy, {
        quote: 'Template ini dirancang untuk kemudahan adaptasi penuh. Pengguna cukup mengganti teks dan warna untuk mendapatkan presentasi kelas dunia.',
        author: "Dr. Maria Santos",
        role: 'Desainer Komunitas',
        company: 'DesignFlow Community Marketplace',
        metricHighlight: 'Rating 4.9 ★ Terverifikasi',
      }),
      createWireframeSlide('mkt_clinic_s11', PALETTES.academicBurgundy, {
        title: 'Demonstrasi Desain Antarmuka',
        screenTitle: 'App Dashboard',
        sidebarItems: ['Beranda', 'Analisis Data', 'Pengaturan Akun'],
        contentCards: [
          { title: 'Ringkasan Aktivitas Harian', subtitle: 'Statistik transaksi dan pertumbuhan pengguna real-time.', metric: '+34%' },
          { title: 'Status Integrasi Sistem', subtitle: 'Seluruh layanan terhubung aman dengan enkripsi data penuh.' },
        ],
      }),
      createFinancialSlide('mkt_clinic_s12', PALETTES.academicBurgundy, {
        title: 'Proyeksi Pertumbuhan & Anggaran',
        cards: [
          { title: 'Estimasi Nilai Manfaat', mainStat: '$120k', subStat: 'Penghematan Tahunan', desc: 'Optimalisasi alur kerja memangkas biaya tidak perlu.' },
          { title: 'Tingkat Imbal Hasil', mainStat: '3.4x', subStat: 'ROI Positif', desc: 'Investasi kembali dalam waktu kurang dari 6 bulan pemakaian.' },
          { title: 'Efisiensi Waktu Kerja', mainStat: '14 Jam', subStat: 'Hemat per Karyawan/Minggu', desc: 'Memberi ruang bagi staf untuk fokus pada inovasi bernilai tinggi.' },
        ],
      }),
      createProblemSlide('mkt_clinic_s13', PALETTES.academicBurgundy, {
        title: 'Manajemen Risiko & Keamanan',
        leadText: 'Langkah preventif untuk menjaga keandalan operasional setiap saat',
        cards: [
          { tag: 'Keamanan', title: 'Perlindungan Enkripsi Teruji', desc: 'Data terlindungi dengan standar enkripsi militer AES-256.', metric: 'AES-256' },
          { tag: 'Cadangan', title: 'Pencadangan Otomatis Cloud', desc: 'Pemulihan data instan jika terjadi gangguan tak terduga.', metric: 'Backup 100%' },
          { tag: 'Dukungan', title: 'Dukungan Komunitas 24/7', desc: 'Panduan lengkap dan forum bantuan pengguna yang aktif.', metric: 'Bantuan 24/7' },
        ],
      }),
      createSolutionSlide('mkt_clinic_s14', PALETTES.academicBurgundy, {
        title: 'Rencana Pengembangan Versi Selanjutnya',
        leadText: 'Inovasi berkelanjutan yang akan dihadirkan dalam pembaruan berikutnya',
        pillars: [
          { tag: 'Fitur Baru', title: 'Modul Integrasi AI Cerdas', desc: 'Otomatisasi pengisian konten cerdas langsung di dalam slide.', highlight: 'AI-Powered' },
          { tag: 'Kolaborasi', title: 'Penyuntingan Bersama Real-Time', desc: 'Bekerja bersama rekan tim secara langsung di satu kanvas.', highlight: 'Live Collab' },
          { tag: 'Tema Luas', title: 'Koleksi 20 Palet Warna Baru', desc: 'Menyesuaikan tampilan dengan identitas merek dalam satu klik.', highlight: '20 Tema Siap Pakai' },
        ],
      }),
      createClosingSlide('mkt_clinic_s14', PALETTES.academicBurgundy, {
        title: 'Terima Kasih Telah Menggunakan Template Ini',
        message: 'Dibuat dengan penuh dedikasi oleh kreator komunitas. Beri ulasan bintang lima dan bagikan kepada rekan Anda jika template ini bermanfaat.',
        contact: {
          email: 'creator@designflow-community.io',
          website: 'https://designflow.io/templates/' + "mkt_clinical_trial_report",
        },
      })
    ],
  },
  {
    id: "mkt_social_ethnography_field",
    name: "Social & Fieldwork Ethnography",
    category: 'slide',
    description: "Template studi lapangan ilmu sosial: metode wawancara mendalam dan dokumentasi partisipatoris.",
    icon: "Users",
    badge: "10 Slide • Etnografi",
    author: "Prof. Arthur Campbell",
    downloads: 840,
    slides: [
      createCoverSlide('mkt_social_s1', PALETTES.amberWarmth, {
        kicker: "Riset Sosial Lapangan",
        title: "Dampak Digitalisasi Masyarakat Adat Pesisir",
        subtitle: "Studi etnografi tentang pergeseran pola ekonomi dan pelestarian kearifan lokal",
        author: "Prof. Arthur Campbell",
        institutionOrRole: "Kontributor Komunitas DesignFlow",
        badgeText: "10 Slide • Etnografi",
      }),
      createAgendaSlide('mkt_social_s2', PALETTES.amberWarmth, {
        title: 'Ikhtisar & Struktur Presentasi',
        items: [
          { number: '01', title: 'Tantangan & Peluang', desc: 'Analisis kondisi lapangan dan kebutuhan esensial.' },
          { number: '02', title: 'Solusi & Fitur Inti', desc: 'Pendekatan terpadu yang memecahkan masalah pengguna.' },
          { number: '03', title: 'Bukti Kinerja & Metrik', desc: 'Pencapaian terukur dan hasil pengujian lapangan.' },
          { number: '04', title: 'Rencana Kerja & Tanya Jawab', desc: 'Jadwal rilis, langkah selanjutnya, dan kontak tindak lanjut.' },
        ],
      }),
      createProblemSlide('mkt_social_s3', PALETTES.amberWarmth, {
        title: 'Tantangan Utama & Masalah Pengguna',
        leadText: 'Kebutuhan mendesak yang belum terlayani dengan solusi konvensional',
        cards: [
          { tag: 'Kendala 1', title: 'Inefisiensi Operasional', desc: 'Banyak waktu terbuang akibat alur kerja manual yang belum terintegrasi.', metric: 'Inefisiensi 65%' },
          { tag: 'Kendala 2', title: 'Biaya Pengeluaran Tinggi', desc: 'Sistem lama memerlukan biaya pemeliharaan besar tanpa hasil optimal.', metric: 'Biaya Tinggi' },
          { tag: 'Kendala 3', title: 'Pengalaman Pengguna Kaku', desc: 'Pengguna mengeluhkan antarmuka yang membingungkan dan lambat.', metric: 'Drop-off 42%' },
        ],
      }),
      createSolutionSlide('mkt_social_s4', PALETTES.amberWarmth, {
      title: 'Pilar Solusi & Keunggulan Inovasi',
      leadText: 'Arsitektur modern yang menghadirkan kepraktisan dan kecepatan',
      pillars: [
        { tag: 'Pilar 1', title: 'Otomasi Terintegrasi', desc: 'Menghilangkan tugas repetitif dengan otomatisasi alur kerja cerdas.', highlight: '100% Cepat' },
        { tag: 'Pilar 2', title: 'Antarmuka Intuitif', desc: 'Desain bersih dan modern yang nyaman digunakan oleh siapa saja.', highlight: 'Mudah Dipakai' },
        { tag: 'Pilar 3', title: 'Keandalan Skalabilitas', desc: 'Sistem siap berkembang mengikuti lonjakan kebutuhan pengguna.', highlight: 'Skalabilitas Tinggi' },
      ],
    }),
      createPipelineSlide('mkt_social_s5', PALETTES.amberWarmth, {
      title: 'Alur Proses & Arsitektur Kerja',
      steps: [
        { step: '1', title: 'Inisiasi & Masukan', desc: 'Pengumpulan data awal dari pengguna secara terstruktur.', techBadge: 'Input Layer' },
        { step: '2', title: 'Pemrosesan Cerdas', desc: 'Eksekusi alur kerja menggunakan logika algoritma mutakhir.', techBadge: 'Core Engine' },
        { step: '3', title: 'Validasi & Verifikasi', desc: 'Pengecekan kualitas untuk memastikan hasil akurat tanpa cacat.', techBadge: 'Quality Check' },
        { step: '4', title: 'Penyampaian Nilai', desc: 'Menghasilkan luaran nyata yang langsung dirasakan manfaatnya.', techBadge: 'Delivery' },
      ],
    }),
      createMetricsSlide('mkt_social_s6', PALETTES.amberWarmth, {
      title: 'Pencapaian Kunci & Metrik Kinerja',
      metrics: [
        { value: '3.8x', label: 'Peningkatan Kecepatan', trend: '+280% Efisiensi', desc: 'Mempersingkat waktu tunggu proses dari hari ke menit.' },
        { value: '99.2%', label: 'Tingkat Kepuasan Pengguna', trend: 'Sangat Puas', desc: 'Berdasarkan umpan balik langsung dari ratusan pengguna aktif.' },
        { value: '-45%', label: 'Penghematan Biaya', trend: 'Investasi Efisien', desc: 'Menekan pemborosan modal operasional secara konsisten.' },
      ],
    }),
      createComparisonSlide('mkt_social_s7', PALETTES.amberWarmth, {
        title: 'Perbandingan: Metode Lama vs Pendekatan Baru',
        leftTitle: 'Pendekatan Tradisional',
        leftPoints: ['Proses lambat dan memakan banyak waktu tenaga kerja.', 'Rentan terhadap kesalahan manusia (human error).', 'Biaya pemeliharaan yang terus meningkat dari waktu ke waktu.'],
        rightTitle: 'Solusi Modern Komunitas',
        rightPoints: ['Proses instan otomatis dengan akurasi terjamin tinggi.', 'Tampilan ramah pengguna yang mudah dipelajari seketika.', 'Penghematan biaya signifikan dengan fleksibilitas jangka panjang.'],
      }),
      createTimelineSlide('mkt_social_s8', PALETTES.amberWarmth, {
        title: 'Peta Jalan Pelaksanaan & Milestone',
        phases: [
          { phase: 'Tahap 1', period: 'Bulan 1', title: 'Persiapan & Pengujian Awal', deliverables: 'Uji purwarupa dan verifikasi spesifikasi kebutuhan.', status: 'Selesai' },
          { phase: 'Tahap 2', period: 'Bulan 2', title: 'Peluncuran Terbatas (Pilot)', deliverables: 'Penerapan pada kelompok pengguna pertama dengan pendampingan.', status: 'Berjalan' },
          { phase: 'Tahap 3', period: 'Bulan 3', title: 'Ekspansi Skala Penuh', deliverables: 'Peluncuran resmi ke seluruh ekosistem komunitas.', status: 'Direncanakan' },
        ],
      }),
      createTeamSlide('mkt_social_s9', PALETTES.amberWarmth, {
        title: 'Tim Kreator & Kontributor',
        members: [
          { name: "Prof. Arthur Campbell", role: 'Lead Template Designer', background: 'Desainer berpengalaman dengan ribuan karya di marketplace.', tag: 'Kreator Utama' },
          { name: 'Riko Santoso', role: 'Technical Contributor', background: 'Spesialis optimalisasi tata letak kanvas dan tipografi.', tag: 'Kontributor' },
          { name: 'Sarah Jessica', role: 'UX Consultant', background: 'Konsultan kegunaan antarmuka pengguna bersertifikasi.', tag: 'Konsultan UX' },
        ],
      }),
      createQuoteSlide('mkt_social_s10', PALETTES.amberWarmth, {
        quote: 'Template ini dirancang untuk kemudahan adaptasi penuh. Pengguna cukup mengganti teks dan warna untuk mendapatkan presentasi kelas dunia.',
        author: "Prof. Arthur Campbell",
        role: 'Desainer Komunitas',
        company: 'DesignFlow Community Marketplace',
        metricHighlight: 'Rating 4.9 ★ Terverifikasi',
      }),
      createClosingSlide('mkt_social_s10', PALETTES.amberWarmth, {
        title: 'Terima Kasih Telah Menggunakan Template Ini',
        message: 'Dibuat dengan penuh dedikasi oleh kreator komunitas. Beri ulasan bintang lima dan bagikan kepada rekan Anda jika template ini bermanfaat.',
        contact: {
          email: 'creator@designflow-community.io',
          website: 'https://designflow.io/templates/' + "mkt_social_ethnography_field",
        },
      })
    ],
  },
  {
    id: "mkt_engineering_capstone_demo",
    name: "Civil Engineering Capstone Project",
    category: 'slide',
    description: "Presentasi proyek akhir rekayasa teknik sipil: pemodelan elemen hingga dan uji gempa struktur.",
    icon: "Layers",
    badge: "12 Slide • Rekayasa Sipil",
    author: "Dr. Johannes Meyer",
    downloads: 1220,
    slides: [
      createCoverSlide('mkt_engine_s1', PALETTES.cleanMinimalDark, {
        kicker: "Sidang Proyek Akhir Rekayasa",
        title: "Perilaku Seismik Jembatan Bentang Panjang",
        subtitle: "Analisis ketahanan jembatan baja lengkung dengan peredam gempa pada zona subduksi",
        author: "Dr. Johannes Meyer",
        institutionOrRole: "Kontributor Komunitas DesignFlow",
        badgeText: "12 Slide • Rekayasa Sipil",
      }),
      createAgendaSlide('mkt_engine_s2', PALETTES.cleanMinimalDark, {
        title: 'Ikhtisar & Struktur Presentasi',
        items: [
          { number: '01', title: 'Tantangan & Peluang', desc: 'Analisis kondisi lapangan dan kebutuhan esensial.' },
          { number: '02', title: 'Solusi & Fitur Inti', desc: 'Pendekatan terpadu yang memecahkan masalah pengguna.' },
          { number: '03', title: 'Bukti Kinerja & Metrik', desc: 'Pencapaian terukur dan hasil pengujian lapangan.' },
          { number: '04', title: 'Rencana Kerja & Tanya Jawab', desc: 'Jadwal rilis, langkah selanjutnya, dan kontak tindak lanjut.' },
        ],
      }),
      createProblemSlide('mkt_engine_s3', PALETTES.cleanMinimalDark, {
        title: 'Tantangan Utama & Masalah Pengguna',
        leadText: 'Kebutuhan mendesak yang belum terlayani dengan solusi konvensional',
        cards: [
          { tag: 'Kendala 1', title: 'Inefisiensi Operasional', desc: 'Banyak waktu terbuang akibat alur kerja manual yang belum terintegrasi.', metric: 'Inefisiensi 65%' },
          { tag: 'Kendala 2', title: 'Biaya Pengeluaran Tinggi', desc: 'Sistem lama memerlukan biaya pemeliharaan besar tanpa hasil optimal.', metric: 'Biaya Tinggi' },
          { tag: 'Kendala 3', title: 'Pengalaman Pengguna Kaku', desc: 'Pengguna mengeluhkan antarmuka yang membingungkan dan lambat.', metric: 'Drop-off 42%' },
        ],
      }),
      createSolutionSlide('mkt_engine_s4', PALETTES.cleanMinimalDark, {
      title: 'Pilar Solusi & Keunggulan Inovasi',
      leadText: 'Arsitektur modern yang menghadirkan kepraktisan dan kecepatan',
      pillars: [
        { tag: 'Pilar 1', title: 'Otomasi Terintegrasi', desc: 'Menghilangkan tugas repetitif dengan otomatisasi alur kerja cerdas.', highlight: '100% Cepat' },
        { tag: 'Pilar 2', title: 'Antarmuka Intuitif', desc: 'Desain bersih dan modern yang nyaman digunakan oleh siapa saja.', highlight: 'Mudah Dipakai' },
        { tag: 'Pilar 3', title: 'Keandalan Skalabilitas', desc: 'Sistem siap berkembang mengikuti lonjakan kebutuhan pengguna.', highlight: 'Skalabilitas Tinggi' },
      ],
    }),
      createPipelineSlide('mkt_engine_s5', PALETTES.cleanMinimalDark, {
      title: 'Alur Proses & Arsitektur Kerja',
      steps: [
        { step: '1', title: 'Inisiasi & Masukan', desc: 'Pengumpulan data awal dari pengguna secara terstruktur.', techBadge: 'Input Layer' },
        { step: '2', title: 'Pemrosesan Cerdas', desc: 'Eksekusi alur kerja menggunakan logika algoritma mutakhir.', techBadge: 'Core Engine' },
        { step: '3', title: 'Validasi & Verifikasi', desc: 'Pengecekan kualitas untuk memastikan hasil akurat tanpa cacat.', techBadge: 'Quality Check' },
        { step: '4', title: 'Penyampaian Nilai', desc: 'Menghasilkan luaran nyata yang langsung dirasakan manfaatnya.', techBadge: 'Delivery' },
      ],
    }),
      createMetricsSlide('mkt_engine_s6', PALETTES.cleanMinimalDark, {
      title: 'Pencapaian Kunci & Metrik Kinerja',
      metrics: [
        { value: '3.8x', label: 'Peningkatan Kecepatan', trend: '+280% Efisiensi', desc: 'Mempersingkat waktu tunggu proses dari hari ke menit.' },
        { value: '99.2%', label: 'Tingkat Kepuasan Pengguna', trend: 'Sangat Puas', desc: 'Berdasarkan umpan balik langsung dari ratusan pengguna aktif.' },
        { value: '-45%', label: 'Penghematan Biaya', trend: 'Investasi Efisien', desc: 'Menekan pemborosan modal operasional secara konsisten.' },
      ],
    }),
      createComparisonSlide('mkt_engine_s7', PALETTES.cleanMinimalDark, {
        title: 'Perbandingan: Metode Lama vs Pendekatan Baru',
        leftTitle: 'Pendekatan Tradisional',
        leftPoints: ['Proses lambat dan memakan banyak waktu tenaga kerja.', 'Rentan terhadap kesalahan manusia (human error).', 'Biaya pemeliharaan yang terus meningkat dari waktu ke waktu.'],
        rightTitle: 'Solusi Modern Komunitas',
        rightPoints: ['Proses instan otomatis dengan akurasi terjamin tinggi.', 'Tampilan ramah pengguna yang mudah dipelajari seketika.', 'Penghematan biaya signifikan dengan fleksibilitas jangka panjang.'],
      }),
      createTimelineSlide('mkt_engine_s8', PALETTES.cleanMinimalDark, {
        title: 'Peta Jalan Pelaksanaan & Milestone',
        phases: [
          { phase: 'Tahap 1', period: 'Bulan 1', title: 'Persiapan & Pengujian Awal', deliverables: 'Uji purwarupa dan verifikasi spesifikasi kebutuhan.', status: 'Selesai' },
          { phase: 'Tahap 2', period: 'Bulan 2', title: 'Peluncuran Terbatas (Pilot)', deliverables: 'Penerapan pada kelompok pengguna pertama dengan pendampingan.', status: 'Berjalan' },
          { phase: 'Tahap 3', period: 'Bulan 3', title: 'Ekspansi Skala Penuh', deliverables: 'Peluncuran resmi ke seluruh ekosistem komunitas.', status: 'Direncanakan' },
        ],
      }),
      createTeamSlide('mkt_engine_s9', PALETTES.cleanMinimalDark, {
        title: 'Tim Kreator & Kontributor',
        members: [
          { name: "Dr. Johannes Meyer", role: 'Lead Template Designer', background: 'Desainer berpengalaman dengan ribuan karya di marketplace.', tag: 'Kreator Utama' },
          { name: 'Riko Santoso', role: 'Technical Contributor', background: 'Spesialis optimalisasi tata letak kanvas dan tipografi.', tag: 'Kontributor' },
          { name: 'Sarah Jessica', role: 'UX Consultant', background: 'Konsultan kegunaan antarmuka pengguna bersertifikasi.', tag: 'Konsultan UX' },
        ],
      }),
      createQuoteSlide('mkt_engine_s10', PALETTES.cleanMinimalDark, {
        quote: 'Template ini dirancang untuk kemudahan adaptasi penuh. Pengguna cukup mengganti teks dan warna untuk mendapatkan presentasi kelas dunia.',
        author: "Dr. Johannes Meyer",
        role: 'Desainer Komunitas',
        company: 'DesignFlow Community Marketplace',
        metricHighlight: 'Rating 4.9 ★ Terverifikasi',
      }),
      createWireframeSlide('mkt_engine_s11', PALETTES.cleanMinimalDark, {
        title: 'Demonstrasi Desain Antarmuka',
        screenTitle: 'App Dashboard',
        sidebarItems: ['Beranda', 'Analisis Data', 'Pengaturan Akun'],
        contentCards: [
          { title: 'Ringkasan Aktivitas Harian', subtitle: 'Statistik transaksi dan pertumbuhan pengguna real-time.', metric: '+34%' },
          { title: 'Status Integrasi Sistem', subtitle: 'Seluruh layanan terhubung aman dengan enkripsi data penuh.' },
        ],
      }),
      createFinancialSlide('mkt_engine_s12', PALETTES.cleanMinimalDark, {
        title: 'Proyeksi Pertumbuhan & Anggaran',
        cards: [
          { title: 'Estimasi Nilai Manfaat', mainStat: '$120k', subStat: 'Penghematan Tahunan', desc: 'Optimalisasi alur kerja memangkas biaya tidak perlu.' },
          { title: 'Tingkat Imbal Hasil', mainStat: '3.4x', subStat: 'ROI Positif', desc: 'Investasi kembali dalam waktu kurang dari 6 bulan pemakaian.' },
          { title: 'Efisiensi Waktu Kerja', mainStat: '14 Jam', subStat: 'Hemat per Karyawan/Minggu', desc: 'Memberi ruang bagi staf untuk fokus pada inovasi bernilai tinggi.' },
        ],
      }),
      createClosingSlide('mkt_engine_s12', PALETTES.cleanMinimalDark, {
        title: 'Terima Kasih Telah Menggunakan Template Ini',
        message: 'Dibuat dengan penuh dedikasi oleh kreator komunitas. Beri ulasan bintang lima dan bagikan kepada rekan Anda jika template ini bermanfaat.',
        contact: {
          email: 'creator@designflow-community.io',
          website: 'https://designflow.io/templates/' + "mkt_engineering_capstone_demo",
        },
      })
    ],
  },
  {
    id: "mkt_machine_learning_thesis",
    name: "NLP & LLM Research Thesis",
    category: 'slide',
    description: "Deck 16 slide tesis pembelajaran mesin: teknik kuantisasi model bahasa dan pengujian korpus.",
    icon: "Cpu",
    badge: "16 Slide • Sains Data",
    author: "Dr. Wei Zhang",
    downloads: 2750,
    slides: [
      createCoverSlide('mkt_machin_s1', PALETTES.cyberDark, {
        kicker: "Tesis Sains Data Terapan",
        title: "Model Bahasa Ringan Dialek Nusantara",
        subtitle: "Teknik adaptasi bobot LoRA dan kompresi memori untuk pemahaman dialek daerah",
        author: "Dr. Wei Zhang",
        institutionOrRole: "Kontributor Komunitas DesignFlow",
        badgeText: "16 Slide • Sains Data",
      }),
      createAgendaSlide('mkt_machin_s2', PALETTES.cyberDark, {
        title: 'Ikhtisar & Struktur Presentasi',
        items: [
          { number: '01', title: 'Tantangan & Peluang', desc: 'Analisis kondisi lapangan dan kebutuhan esensial.' },
          { number: '02', title: 'Solusi & Fitur Inti', desc: 'Pendekatan terpadu yang memecahkan masalah pengguna.' },
          { number: '03', title: 'Bukti Kinerja & Metrik', desc: 'Pencapaian terukur dan hasil pengujian lapangan.' },
          { number: '04', title: 'Rencana Kerja & Tanya Jawab', desc: 'Jadwal rilis, langkah selanjutnya, dan kontak tindak lanjut.' },
        ],
      }),
      createProblemSlide('mkt_machin_s3', PALETTES.cyberDark, {
        title: 'Tantangan Utama & Masalah Pengguna',
        leadText: 'Kebutuhan mendesak yang belum terlayani dengan solusi konvensional',
        cards: [
          { tag: 'Kendala 1', title: 'Inefisiensi Operasional', desc: 'Banyak waktu terbuang akibat alur kerja manual yang belum terintegrasi.', metric: 'Inefisiensi 65%' },
          { tag: 'Kendala 2', title: 'Biaya Pengeluaran Tinggi', desc: 'Sistem lama memerlukan biaya pemeliharaan besar tanpa hasil optimal.', metric: 'Biaya Tinggi' },
          { tag: 'Kendala 3', title: 'Pengalaman Pengguna Kaku', desc: 'Pengguna mengeluhkan antarmuka yang membingungkan dan lambat.', metric: 'Drop-off 42%' },
        ],
      }),
      createSolutionSlide('mkt_machin_s4', PALETTES.cyberDark, {
      title: 'Pilar Solusi & Keunggulan Inovasi',
      leadText: 'Arsitektur modern yang menghadirkan kepraktisan dan kecepatan',
      pillars: [
        { tag: 'Pilar 1', title: 'Otomasi Terintegrasi', desc: 'Menghilangkan tugas repetitif dengan otomatisasi alur kerja cerdas.', highlight: '100% Cepat' },
        { tag: 'Pilar 2', title: 'Antarmuka Intuitif', desc: 'Desain bersih dan modern yang nyaman digunakan oleh siapa saja.', highlight: 'Mudah Dipakai' },
        { tag: 'Pilar 3', title: 'Keandalan Skalabilitas', desc: 'Sistem siap berkembang mengikuti lonjakan kebutuhan pengguna.', highlight: 'Skalabilitas Tinggi' },
      ],
    }),
      createPipelineSlide('mkt_machin_s5', PALETTES.cyberDark, {
      title: 'Alur Proses & Arsitektur Kerja',
      steps: [
        { step: '1', title: 'Inisiasi & Masukan', desc: 'Pengumpulan data awal dari pengguna secara terstruktur.', techBadge: 'Input Layer' },
        { step: '2', title: 'Pemrosesan Cerdas', desc: 'Eksekusi alur kerja menggunakan logika algoritma mutakhir.', techBadge: 'Core Engine' },
        { step: '3', title: 'Validasi & Verifikasi', desc: 'Pengecekan kualitas untuk memastikan hasil akurat tanpa cacat.', techBadge: 'Quality Check' },
        { step: '4', title: 'Penyampaian Nilai', desc: 'Menghasilkan luaran nyata yang langsung dirasakan manfaatnya.', techBadge: 'Delivery' },
      ],
    }),
      createMetricsSlide('mkt_machin_s6', PALETTES.cyberDark, {
      title: 'Pencapaian Kunci & Metrik Kinerja',
      metrics: [
        { value: '3.8x', label: 'Peningkatan Kecepatan', trend: '+280% Efisiensi', desc: 'Mempersingkat waktu tunggu proses dari hari ke menit.' },
        { value: '99.2%', label: 'Tingkat Kepuasan Pengguna', trend: 'Sangat Puas', desc: 'Berdasarkan umpan balik langsung dari ratusan pengguna aktif.' },
        { value: '-45%', label: 'Penghematan Biaya', trend: 'Investasi Efisien', desc: 'Menekan pemborosan modal operasional secara konsisten.' },
      ],
    }),
      createComparisonSlide('mkt_machin_s7', PALETTES.cyberDark, {
        title: 'Perbandingan: Metode Lama vs Pendekatan Baru',
        leftTitle: 'Pendekatan Tradisional',
        leftPoints: ['Proses lambat dan memakan banyak waktu tenaga kerja.', 'Rentan terhadap kesalahan manusia (human error).', 'Biaya pemeliharaan yang terus meningkat dari waktu ke waktu.'],
        rightTitle: 'Solusi Modern Komunitas',
        rightPoints: ['Proses instan otomatis dengan akurasi terjamin tinggi.', 'Tampilan ramah pengguna yang mudah dipelajari seketika.', 'Penghematan biaya signifikan dengan fleksibilitas jangka panjang.'],
      }),
      createTimelineSlide('mkt_machin_s8', PALETTES.cyberDark, {
        title: 'Peta Jalan Pelaksanaan & Milestone',
        phases: [
          { phase: 'Tahap 1', period: 'Bulan 1', title: 'Persiapan & Pengujian Awal', deliverables: 'Uji purwarupa dan verifikasi spesifikasi kebutuhan.', status: 'Selesai' },
          { phase: 'Tahap 2', period: 'Bulan 2', title: 'Peluncuran Terbatas (Pilot)', deliverables: 'Penerapan pada kelompok pengguna pertama dengan pendampingan.', status: 'Berjalan' },
          { phase: 'Tahap 3', period: 'Bulan 3', title: 'Ekspansi Skala Penuh', deliverables: 'Peluncuran resmi ke seluruh ekosistem komunitas.', status: 'Direncanakan' },
        ],
      }),
      createTeamSlide('mkt_machin_s9', PALETTES.cyberDark, {
        title: 'Tim Kreator & Kontributor',
        members: [
          { name: "Dr. Wei Zhang", role: 'Lead Template Designer', background: 'Desainer berpengalaman dengan ribuan karya di marketplace.', tag: 'Kreator Utama' },
          { name: 'Riko Santoso', role: 'Technical Contributor', background: 'Spesialis optimalisasi tata letak kanvas dan tipografi.', tag: 'Kontributor' },
          { name: 'Sarah Jessica', role: 'UX Consultant', background: 'Konsultan kegunaan antarmuka pengguna bersertifikasi.', tag: 'Konsultan UX' },
        ],
      }),
      createQuoteSlide('mkt_machin_s10', PALETTES.cyberDark, {
        quote: 'Template ini dirancang untuk kemudahan adaptasi penuh. Pengguna cukup mengganti teks dan warna untuk mendapatkan presentasi kelas dunia.',
        author: "Dr. Wei Zhang",
        role: 'Desainer Komunitas',
        company: 'DesignFlow Community Marketplace',
        metricHighlight: 'Rating 4.9 ★ Terverifikasi',
      }),
      createWireframeSlide('mkt_machin_s11', PALETTES.cyberDark, {
        title: 'Demonstrasi Desain Antarmuka',
        screenTitle: 'App Dashboard',
        sidebarItems: ['Beranda', 'Analisis Data', 'Pengaturan Akun'],
        contentCards: [
          { title: 'Ringkasan Aktivitas Harian', subtitle: 'Statistik transaksi dan pertumbuhan pengguna real-time.', metric: '+34%' },
          { title: 'Status Integrasi Sistem', subtitle: 'Seluruh layanan terhubung aman dengan enkripsi data penuh.' },
        ],
      }),
      createFinancialSlide('mkt_machin_s12', PALETTES.cyberDark, {
        title: 'Proyeksi Pertumbuhan & Anggaran',
        cards: [
          { title: 'Estimasi Nilai Manfaat', mainStat: '$120k', subStat: 'Penghematan Tahunan', desc: 'Optimalisasi alur kerja memangkas biaya tidak perlu.' },
          { title: 'Tingkat Imbal Hasil', mainStat: '3.4x', subStat: 'ROI Positif', desc: 'Investasi kembali dalam waktu kurang dari 6 bulan pemakaian.' },
          { title: 'Efisiensi Waktu Kerja', mainStat: '14 Jam', subStat: 'Hemat per Karyawan/Minggu', desc: 'Memberi ruang bagi staf untuk fokus pada inovasi bernilai tinggi.' },
        ],
      }),
      createProblemSlide('mkt_machin_s13', PALETTES.cyberDark, {
        title: 'Manajemen Risiko & Keamanan',
        leadText: 'Langkah preventif untuk menjaga keandalan operasional setiap saat',
        cards: [
          { tag: 'Keamanan', title: 'Perlindungan Enkripsi Teruji', desc: 'Data terlindungi dengan standar enkripsi militer AES-256.', metric: 'AES-256' },
          { tag: 'Cadangan', title: 'Pencadangan Otomatis Cloud', desc: 'Pemulihan data instan jika terjadi gangguan tak terduga.', metric: 'Backup 100%' },
          { tag: 'Dukungan', title: 'Dukungan Komunitas 24/7', desc: 'Panduan lengkap dan forum bantuan pengguna yang aktif.', metric: 'Bantuan 24/7' },
        ],
      }),
      createSolutionSlide('mkt_machin_s14', PALETTES.cyberDark, {
        title: 'Rencana Pengembangan Versi Selanjutnya',
        leadText: 'Inovasi berkelanjutan yang akan dihadirkan dalam pembaruan berikutnya',
        pillars: [
          { tag: 'Fitur Baru', title: 'Modul Integrasi AI Cerdas', desc: 'Otomatisasi pengisian konten cerdas langsung di dalam slide.', highlight: 'AI-Powered' },
          { tag: 'Kolaborasi', title: 'Penyuntingan Bersama Real-Time', desc: 'Bekerja bersama rekan tim secara langsung di satu kanvas.', highlight: 'Live Collab' },
          { tag: 'Tema Luas', title: 'Koleksi 20 Palet Warna Baru', desc: 'Menyesuaikan tampilan dengan identitas merek dalam satu klik.', highlight: '20 Tema Siap Pakai' },
        ],
      }),
      createMetricsSlide('mkt_machin_s15', PALETTES.cyberDark, {
        title: 'Evaluasi Dampak Menyeluruh',
        metrics: [
          { value: '100%', label: 'Kesesuaian Standar Desain', trend: 'Presisi', desc: 'Seluruh komponen proporsional dan responsif di semua resolusi layar.' },
          { value: '4.9/5', label: 'Skor Penilaian Komunitas', trend: 'Rekomendasi Utama', desc: 'Berdasarkan ulasan ratusan pengguna yang telah mengunduh.' },
          { value: '0 Error', label: 'Bebas Kendala Teknis', trend: 'Kualitas Teruji', desc: 'Telah melalui proses kurasi ketat sebelum dipublikasikan.' },
        ],
      }),
      createPipelineSlide('mkt_machin_s16', PALETTES.cyberDark, {
        title: 'Standar Prosedur Pemeliharaan',
        steps: [
          { step: 'A', title: 'Pemeriksaan Rutin', desc: 'Audit berkala untuk memastikan seluruh link aset tetap aktif.', techBadge: 'Audit Bulanan' },
          { step: 'B', title: 'Pembaruan Komponen', desc: 'Penyempurnaan elemen grafis mengikuti tren desain terkini.', techBadge: 'Update Rutin' },
          { step: 'C', title: 'Respons Komunitas', desc: 'Menampung saran perbaikan dari para pengguna setia.', techBadge: 'User Feedback' },
          { step: 'D', title: 'Rilis Pembaruan', desc: 'Penerbitan versi baru secara otomatis ke seluruh pengunduh.', techBadge: 'Auto-Update' },
        ],
      }),
      createClosingSlide('mkt_machin_s16', PALETTES.cyberDark, {
        title: 'Terima Kasih Telah Menggunakan Template Ini',
        message: 'Dibuat dengan penuh dedikasi oleh kreator komunitas. Beri ulasan bintang lima dan bagikan kepada rekan Anda jika template ini bermanfaat.',
        contact: {
          email: 'creator@designflow-community.io',
          website: 'https://designflow.io/templates/' + "mkt_machine_learning_thesis",
        },
      })
    ],
  },
  {
    id: "mkt_lecture_interactive_mod",
    name: "University Lecture Interactive Deck",
    category: 'slide',
    description: "Modul kuliah interaktif 12 slide dosen universitas dengan studi kasus dan kuis kelas.",
    icon: "GraduationCap",
    badge: "12 Slide • Modul Kuliah",
    author: "Prof. Ingrid Bergman",
    downloads: 1840,
    slides: [
      createCoverSlide('mkt_lectur_s1', PALETTES.editorialLight, {
        kicker: "Mata Kuliah Sistem Terdistribusi",
        title: "Konsensus Terdistribusi pada Cloud Server",
        subtitle: "Mempelajari cara kerja algoritma konsensus dalam menjaga keutuhan data global",
        author: "Prof. Ingrid Bergman",
        institutionOrRole: "Kontributor Komunitas DesignFlow",
        badgeText: "12 Slide • Modul Kuliah",
      }),
      createAgendaSlide('mkt_lectur_s2', PALETTES.editorialLight, {
        title: 'Ikhtisar & Struktur Presentasi',
        items: [
          { number: '01', title: 'Tantangan & Peluang', desc: 'Analisis kondisi lapangan dan kebutuhan esensial.' },
          { number: '02', title: 'Solusi & Fitur Inti', desc: 'Pendekatan terpadu yang memecahkan masalah pengguna.' },
          { number: '03', title: 'Bukti Kinerja & Metrik', desc: 'Pencapaian terukur dan hasil pengujian lapangan.' },
          { number: '04', title: 'Rencana Kerja & Tanya Jawab', desc: 'Jadwal rilis, langkah selanjutnya, dan kontak tindak lanjut.' },
        ],
      }),
      createProblemSlide('mkt_lectur_s3', PALETTES.editorialLight, {
        title: 'Tantangan Utama & Masalah Pengguna',
        leadText: 'Kebutuhan mendesak yang belum terlayani dengan solusi konvensional',
        cards: [
          { tag: 'Kendala 1', title: 'Inefisiensi Operasional', desc: 'Banyak waktu terbuang akibat alur kerja manual yang belum terintegrasi.', metric: 'Inefisiensi 65%' },
          { tag: 'Kendala 2', title: 'Biaya Pengeluaran Tinggi', desc: 'Sistem lama memerlukan biaya pemeliharaan besar tanpa hasil optimal.', metric: 'Biaya Tinggi' },
          { tag: 'Kendala 3', title: 'Pengalaman Pengguna Kaku', desc: 'Pengguna mengeluhkan antarmuka yang membingungkan dan lambat.', metric: 'Drop-off 42%' },
        ],
      }),
      createSolutionSlide('mkt_lectur_s4', PALETTES.editorialLight, {
      title: 'Pilar Solusi & Keunggulan Inovasi',
      leadText: 'Arsitektur modern yang menghadirkan kepraktisan dan kecepatan',
      pillars: [
        { tag: 'Pilar 1', title: 'Otomasi Terintegrasi', desc: 'Menghilangkan tugas repetitif dengan otomatisasi alur kerja cerdas.', highlight: '100% Cepat' },
        { tag: 'Pilar 2', title: 'Antarmuka Intuitif', desc: 'Desain bersih dan modern yang nyaman digunakan oleh siapa saja.', highlight: 'Mudah Dipakai' },
        { tag: 'Pilar 3', title: 'Keandalan Skalabilitas', desc: 'Sistem siap berkembang mengikuti lonjakan kebutuhan pengguna.', highlight: 'Skalabilitas Tinggi' },
      ],
    }),
      createPipelineSlide('mkt_lectur_s5', PALETTES.editorialLight, {
      title: 'Alur Proses & Arsitektur Kerja',
      steps: [
        { step: '1', title: 'Inisiasi & Masukan', desc: 'Pengumpulan data awal dari pengguna secara terstruktur.', techBadge: 'Input Layer' },
        { step: '2', title: 'Pemrosesan Cerdas', desc: 'Eksekusi alur kerja menggunakan logika algoritma mutakhir.', techBadge: 'Core Engine' },
        { step: '3', title: 'Validasi & Verifikasi', desc: 'Pengecekan kualitas untuk memastikan hasil akurat tanpa cacat.', techBadge: 'Quality Check' },
        { step: '4', title: 'Penyampaian Nilai', desc: 'Menghasilkan luaran nyata yang langsung dirasakan manfaatnya.', techBadge: 'Delivery' },
      ],
    }),
      createMetricsSlide('mkt_lectur_s6', PALETTES.editorialLight, {
      title: 'Pencapaian Kunci & Metrik Kinerja',
      metrics: [
        { value: '3.8x', label: 'Peningkatan Kecepatan', trend: '+280% Efisiensi', desc: 'Mempersingkat waktu tunggu proses dari hari ke menit.' },
        { value: '99.2%', label: 'Tingkat Kepuasan Pengguna', trend: 'Sangat Puas', desc: 'Berdasarkan umpan balik langsung dari ratusan pengguna aktif.' },
        { value: '-45%', label: 'Penghematan Biaya', trend: 'Investasi Efisien', desc: 'Menekan pemborosan modal operasional secara konsisten.' },
      ],
    }),
      createComparisonSlide('mkt_lectur_s7', PALETTES.editorialLight, {
        title: 'Perbandingan: Metode Lama vs Pendekatan Baru',
        leftTitle: 'Pendekatan Tradisional',
        leftPoints: ['Proses lambat dan memakan banyak waktu tenaga kerja.', 'Rentan terhadap kesalahan manusia (human error).', 'Biaya pemeliharaan yang terus meningkat dari waktu ke waktu.'],
        rightTitle: 'Solusi Modern Komunitas',
        rightPoints: ['Proses instan otomatis dengan akurasi terjamin tinggi.', 'Tampilan ramah pengguna yang mudah dipelajari seketika.', 'Penghematan biaya signifikan dengan fleksibilitas jangka panjang.'],
      }),
      createTimelineSlide('mkt_lectur_s8', PALETTES.editorialLight, {
        title: 'Peta Jalan Pelaksanaan & Milestone',
        phases: [
          { phase: 'Tahap 1', period: 'Bulan 1', title: 'Persiapan & Pengujian Awal', deliverables: 'Uji purwarupa dan verifikasi spesifikasi kebutuhan.', status: 'Selesai' },
          { phase: 'Tahap 2', period: 'Bulan 2', title: 'Peluncuran Terbatas (Pilot)', deliverables: 'Penerapan pada kelompok pengguna pertama dengan pendampingan.', status: 'Berjalan' },
          { phase: 'Tahap 3', period: 'Bulan 3', title: 'Ekspansi Skala Penuh', deliverables: 'Peluncuran resmi ke seluruh ekosistem komunitas.', status: 'Direncanakan' },
        ],
      }),
      createTeamSlide('mkt_lectur_s9', PALETTES.editorialLight, {
        title: 'Tim Kreator & Kontributor',
        members: [
          { name: "Prof. Ingrid Bergman", role: 'Lead Template Designer', background: 'Desainer berpengalaman dengan ribuan karya di marketplace.', tag: 'Kreator Utama' },
          { name: 'Riko Santoso', role: 'Technical Contributor', background: 'Spesialis optimalisasi tata letak kanvas dan tipografi.', tag: 'Kontributor' },
          { name: 'Sarah Jessica', role: 'UX Consultant', background: 'Konsultan kegunaan antarmuka pengguna bersertifikasi.', tag: 'Konsultan UX' },
        ],
      }),
      createQuoteSlide('mkt_lectur_s10', PALETTES.editorialLight, {
        quote: 'Template ini dirancang untuk kemudahan adaptasi penuh. Pengguna cukup mengganti teks dan warna untuk mendapatkan presentasi kelas dunia.',
        author: "Prof. Ingrid Bergman",
        role: 'Desainer Komunitas',
        company: 'DesignFlow Community Marketplace',
        metricHighlight: 'Rating 4.9 ★ Terverifikasi',
      }),
      createWireframeSlide('mkt_lectur_s11', PALETTES.editorialLight, {
        title: 'Demonstrasi Desain Antarmuka',
        screenTitle: 'App Dashboard',
        sidebarItems: ['Beranda', 'Analisis Data', 'Pengaturan Akun'],
        contentCards: [
          { title: 'Ringkasan Aktivitas Harian', subtitle: 'Statistik transaksi dan pertumbuhan pengguna real-time.', metric: '+34%' },
          { title: 'Status Integrasi Sistem', subtitle: 'Seluruh layanan terhubung aman dengan enkripsi data penuh.' },
        ],
      }),
      createFinancialSlide('mkt_lectur_s12', PALETTES.editorialLight, {
        title: 'Proyeksi Pertumbuhan & Anggaran',
        cards: [
          { title: 'Estimasi Nilai Manfaat', mainStat: '$120k', subStat: 'Penghematan Tahunan', desc: 'Optimalisasi alur kerja memangkas biaya tidak perlu.' },
          { title: 'Tingkat Imbal Hasil', mainStat: '3.4x', subStat: 'ROI Positif', desc: 'Investasi kembali dalam waktu kurang dari 6 bulan pemakaian.' },
          { title: 'Efisiensi Waktu Kerja', mainStat: '14 Jam', subStat: 'Hemat per Karyawan/Minggu', desc: 'Memberi ruang bagi staf untuk fokus pada inovasi bernilai tinggi.' },
        ],
      }),
      createClosingSlide('mkt_lectur_s12', PALETTES.editorialLight, {
        title: 'Terima Kasih Telah Menggunakan Template Ini',
        message: 'Dibuat dengan penuh dedikasi oleh kreator komunitas. Beri ulasan bintang lima dan bagikan kepada rekan Anda jika template ini bermanfaat.',
        contact: {
          email: 'creator@designflow-community.io',
          website: 'https://designflow.io/templates/' + "mkt_lecture_interactive_mod",
        },
      })
    ],
  },
  {
    id: "mkt_symposium_faculty_colloq",
    name: "Interdisciplinary Research Colloquium",
    category: 'slide',
    description: "Format 7 slide kolokium dosen antar fakultas untuk inisiasi konsorsium riset bersama.",
    icon: "Users",
    badge: "7 Slide • Simposium",
    author: "Dr. Fatima Al-Zahra",
    downloads: 690,
    slides: [
      createCoverSlide('mkt_sympos_s1', PALETTES.corporateNavy, {
        kicker: "Kolokium Riset Lintas Fakultas",
        title: "Inisiatif Riset Kota Berketahanan Iklim",
        subtitle: "Sinergi teknik lingkungan, geologi, dan sosiologi menghadapi perubahan muka air laut",
        author: "Dr. Fatima Al-Zahra",
        institutionOrRole: "Kontributor Komunitas DesignFlow",
        badgeText: "7 Slide • Simposium",
      }),
      createAgendaSlide('mkt_sympos_s2', PALETTES.corporateNavy, {
        title: 'Ikhtisar & Struktur Presentasi',
        items: [
          { number: '01', title: 'Tantangan & Peluang', desc: 'Analisis kondisi lapangan dan kebutuhan esensial.' },
          { number: '02', title: 'Solusi & Fitur Inti', desc: 'Pendekatan terpadu yang memecahkan masalah pengguna.' },
          { number: '03', title: 'Bukti Kinerja & Metrik', desc: 'Pencapaian terukur dan hasil pengujian lapangan.' },
          { number: '04', title: 'Rencana Kerja & Tanya Jawab', desc: 'Jadwal rilis, langkah selanjutnya, dan kontak tindak lanjut.' },
        ],
      }),
      createProblemSlide('mkt_sympos_s3', PALETTES.corporateNavy, {
        title: 'Tantangan Utama & Masalah Pengguna',
        leadText: 'Kebutuhan mendesak yang belum terlayani dengan solusi konvensional',
        cards: [
          { tag: 'Kendala 1', title: 'Inefisiensi Operasional', desc: 'Banyak waktu terbuang akibat alur kerja manual yang belum terintegrasi.', metric: 'Inefisiensi 65%' },
          { tag: 'Kendala 2', title: 'Biaya Pengeluaran Tinggi', desc: 'Sistem lama memerlukan biaya pemeliharaan besar tanpa hasil optimal.', metric: 'Biaya Tinggi' },
          { tag: 'Kendala 3', title: 'Pengalaman Pengguna Kaku', desc: 'Pengguna mengeluhkan antarmuka yang membingungkan dan lambat.', metric: 'Drop-off 42%' },
        ],
      }),
      createSolutionSlide('mkt_sympos_s4', PALETTES.corporateNavy, {
      title: 'Pilar Solusi & Keunggulan Inovasi',
      leadText: 'Arsitektur modern yang menghadirkan kepraktisan dan kecepatan',
      pillars: [
        { tag: 'Pilar 1', title: 'Otomasi Terintegrasi', desc: 'Menghilangkan tugas repetitif dengan otomatisasi alur kerja cerdas.', highlight: '100% Cepat' },
        { tag: 'Pilar 2', title: 'Antarmuka Intuitif', desc: 'Desain bersih dan modern yang nyaman digunakan oleh siapa saja.', highlight: 'Mudah Dipakai' },
        { tag: 'Pilar 3', title: 'Keandalan Skalabilitas', desc: 'Sistem siap berkembang mengikuti lonjakan kebutuhan pengguna.', highlight: 'Skalabilitas Tinggi' },
      ],
    }),
      createPipelineSlide('mkt_sympos_s5', PALETTES.corporateNavy, {
      title: 'Alur Proses & Arsitektur Kerja',
      steps: [
        { step: '1', title: 'Inisiasi & Masukan', desc: 'Pengumpulan data awal dari pengguna secara terstruktur.', techBadge: 'Input Layer' },
        { step: '2', title: 'Pemrosesan Cerdas', desc: 'Eksekusi alur kerja menggunakan logika algoritma mutakhir.', techBadge: 'Core Engine' },
        { step: '3', title: 'Validasi & Verifikasi', desc: 'Pengecekan kualitas untuk memastikan hasil akurat tanpa cacat.', techBadge: 'Quality Check' },
        { step: '4', title: 'Penyampaian Nilai', desc: 'Menghasilkan luaran nyata yang langsung dirasakan manfaatnya.', techBadge: 'Delivery' },
      ],
    }),
      createMetricsSlide('mkt_sympos_s6', PALETTES.corporateNavy, {
      title: 'Pencapaian Kunci & Metrik Kinerja',
      metrics: [
        { value: '3.8x', label: 'Peningkatan Kecepatan', trend: '+280% Efisiensi', desc: 'Mempersingkat waktu tunggu proses dari hari ke menit.' },
        { value: '99.2%', label: 'Tingkat Kepuasan Pengguna', trend: 'Sangat Puas', desc: 'Berdasarkan umpan balik langsung dari ratusan pengguna aktif.' },
        { value: '-45%', label: 'Penghematan Biaya', trend: 'Investasi Efisien', desc: 'Menekan pemborosan modal operasional secara konsisten.' },
      ],
    }),
      createComparisonSlide('mkt_sympos_s7', PALETTES.corporateNavy, {
        title: 'Perbandingan: Metode Lama vs Pendekatan Baru',
        leftTitle: 'Pendekatan Tradisional',
        leftPoints: ['Proses lambat dan memakan banyak waktu tenaga kerja.', 'Rentan terhadap kesalahan manusia (human error).', 'Biaya pemeliharaan yang terus meningkat dari waktu ke waktu.'],
        rightTitle: 'Solusi Modern Komunitas',
        rightPoints: ['Proses instan otomatis dengan akurasi terjamin tinggi.', 'Tampilan ramah pengguna yang mudah dipelajari seketika.', 'Penghematan biaya signifikan dengan fleksibilitas jangka panjang.'],
      }),
      createClosingSlide('mkt_sympos_s7', PALETTES.corporateNavy, {
        title: 'Terima Kasih Telah Menggunakan Template Ini',
        message: 'Dibuat dengan penuh dedikasi oleh kreator komunitas. Beri ulasan bintang lima dan bagikan kepada rekan Anda jika template ini bermanfaat.',
        contact: {
          email: 'creator@designflow-community.io',
          website: 'https://designflow.io/templates/' + "mkt_symposium_faculty_colloq",
        },
      })
    ],
  }
];
