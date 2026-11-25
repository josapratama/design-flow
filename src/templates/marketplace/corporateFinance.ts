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

export const CORPORATE_FINANCE_TEMPLATES: MarketplaceItem[] = [
  {
    id: "mkt_corp_annual_report_executive",
    name: "Executive Annual Report & Audit",
    category: 'slide',
    description: "Format laporan tahunan lengkap 20 slide untuk Rapat Umum Pemegang Saham (RUPS) korporat.",
    icon: "Briefcase",
    badge: "20 Slide • RUPS Tahunan",
    author: "Marcus Vance",
    downloads: 3120,
    slides: [
      createCoverSlide('mkt_corp_a_s1', PALETTES.corporateNavy, {
        kicker: "Laporan Kinerja Tahunan & RUPS",
        title: "Transformasi Berkelanjutan Memimpin Pasar",
        subtitle: "Laporan keuangan konsolidasi, evaluasi operasional, dan komitmen dividen pemegang saham",
        author: "Marcus Vance",
        institutionOrRole: "Kontributor Komunitas DesignFlow",
        badgeText: "20 Slide • RUPS Tahunan",
      }),
      createAgendaSlide('mkt_corp_a_s2', PALETTES.corporateNavy, {
        title: 'Ikhtisar & Struktur Presentasi',
        items: [
          { number: '01', title: 'Tantangan & Peluang', desc: 'Analisis kondisi lapangan dan kebutuhan esensial.' },
          { number: '02', title: 'Solusi & Fitur Inti', desc: 'Pendekatan terpadu yang memecahkan masalah pengguna.' },
          { number: '03', title: 'Bukti Kinerja & Metrik', desc: 'Pencapaian terukur dan hasil pengujian lapangan.' },
          { number: '04', title: 'Rencana Kerja & Tanya Jawab', desc: 'Jadwal rilis, langkah selanjutnya, dan kontak tindak lanjut.' },
        ],
      }),
      createProblemSlide('mkt_corp_a_s3', PALETTES.corporateNavy, {
        title: 'Tantangan Utama & Masalah Pengguna',
        leadText: 'Kebutuhan mendesak yang belum terlayani dengan solusi konvensional',
        cards: [
          { tag: 'Kendala 1', title: 'Inefisiensi Operasional', desc: 'Banyak waktu terbuang akibat alur kerja manual yang belum terintegrasi.', metric: 'Inefisiensi 65%' },
          { tag: 'Kendala 2', title: 'Biaya Pengeluaran Tinggi', desc: 'Sistem lama memerlukan biaya pemeliharaan besar tanpa hasil optimal.', metric: 'Biaya Tinggi' },
          { tag: 'Kendala 3', title: 'Pengalaman Pengguna Kaku', desc: 'Pengguna mengeluhkan antarmuka yang membingungkan dan lambat.', metric: 'Drop-off 42%' },
        ],
      }),
      createSolutionSlide('mkt_corp_a_s4', PALETTES.corporateNavy, {
        title: 'Pilar Solusi & Keunggulan Inovasi',
        leadText: 'Arsitektur modern yang menghadirkan kepraktisan dan kecepatan',
        pillars: [
          { tag: 'Pilar 1', title: 'Otomasi Terintegrasi', desc: 'Menghilangkan tugas repetitif dengan otomatisasi alur kerja cerdas.', highlight: '100% Cepat' },
          { tag: 'Pilar 2', title: 'Antarmuka Intuitif', desc: 'Desain bersih dan modern yang nyaman digunakan oleh siapa saja.', highlight: 'Mudah Dipakai' },
          { tag: 'Pilar 3', title: 'Keandalan Skalabilitas', desc: 'Sistem siap berkembang mengikuti lonjakan kebutuhan pengguna.', highlight: 'Skalabilitas Tinggi' },
        ],
      }),
      createPipelineSlide('mkt_corp_a_s5', PALETTES.corporateNavy, {
        title: 'Alur Proses & Arsitektur Kerja',
        steps: [
          { step: '1', title: 'Inisiasi & Masukan', desc: 'Pengumpulan data awal dari pengguna secara terstruktur.', techBadge: 'Input Layer' },
          { step: '2', title: 'Pemrosesan Cerdas', desc: 'Eksekusi alur kerja menggunakan logika algoritma mutakhir.', techBadge: 'Core Engine' },
          { step: '3', title: 'Validasi & Verifikasi', desc: 'Pengecekan kualitas untuk memastikan hasil akurat tanpa cacat.', techBadge: 'Quality Check' },
          { step: '4', title: 'Penyampaian Nilai', desc: 'Menghasilkan luaran nyata yang langsung dirasakan manfaatnya.', techBadge: 'Delivery' },
        ],
      }),
      createMetricsSlide('mkt_corp_a_s6', PALETTES.corporateNavy, {
        title: 'Pencapaian Kunci & Metrik Kinerja',
        metrics: [
          { value: '3.8x', label: 'Peningkatan Kecepatan', trend: '+280% Efisiensi', desc: 'Mempersingkat waktu tunggu proses dari hari ke menit.' },
          { value: '99.2%', label: 'Tingkat Kepuasan Pengguna', trend: 'Sangat Puas', desc: 'Berdasarkan umpan balik langsung dari ratusan pengguna aktif.' },
          { value: '-45%', label: 'Penghematan Biaya', trend: 'Investasi Efisien', desc: 'Menekan pemborosan modal operasional secara konsisten.' },
        ],
      }),
      createComparisonSlide('mkt_corp_a_s7', PALETTES.corporateNavy, {
        title: 'Perbandingan: Metode Lama vs Pendekatan Baru',
        leftTitle: 'Pendekatan Tradisional',
        leftPoints: ['Proses lambat dan memakan banyak waktu tenaga kerja.', 'Rentan terhadap kesalahan manusia (human error).', 'Biaya pemeliharaan yang terus meningkat dari waktu ke waktu.'],
        rightTitle: 'Solusi Modern Komunitas',
        rightPoints: ['Proses instan otomatis dengan akurasi terjamin tinggi.', 'Tampilan ramah pengguna yang mudah dipelajari seketika.', 'Penghematan biaya signifikan dengan fleksibilitas jangka panjang.'],
      }),
      createTimelineSlide('mkt_corp_a_s8', PALETTES.corporateNavy, {
        title: 'Peta Jalan Pelaksanaan & Milestone',
        phases: [
          { phase: 'Tahap 1', period: 'Bulan 1', title: 'Persiapan & Pengujian Awal', deliverables: 'Uji purwarupa dan verifikasi spesifikasi kebutuhan.', status: 'Selesai' },
          { phase: 'Tahap 2', period: 'Bulan 2', title: 'Peluncuran Terbatas (Pilot)', deliverables: 'Penerapan pada kelompok pengguna pertama dengan pendampingan.', status: 'Berjalan' },
          { phase: 'Tahap 3', period: 'Bulan 3', title: 'Ekspansi Skala Penuh', deliverables: 'Peluncuran resmi ke seluruh ekosistem komunitas.', status: 'Direncanakan' },
        ],
      }),
      createTeamSlide('mkt_corp_a_s9', PALETTES.corporateNavy, {
        title: 'Tim Kreator & Kontributor',
        members: [
          { name: "Marcus Vance", role: 'Lead Template Designer', background: 'Desainer berpengalaman dengan ribuan karya di marketplace.', tag: 'Kreator Utama' },
          { name: 'Riko Santoso', role: 'Technical Contributor', background: 'Spesialis optimalisasi tata letak kanvas dan tipografi.', tag: 'Kontributor' },
          { name: 'Sarah Jessica', role: 'UX Consultant', background: 'Konsultan kegunaan antarmuka pengguna bersertifikasi.', tag: 'Konsultan UX' },
        ],
      }),
      createQuoteSlide('mkt_corp_a_s10', PALETTES.corporateNavy, {
        quote: 'Template ini dirancang untuk kemudahan adaptasi penuh. Pengguna cukup mengganti teks dan warna untuk mendapatkan presentasi kelas dunia.',
        author: "Marcus Vance",
        role: 'Desainer Komunitas',
        company: 'DesignFlow Community Marketplace',
        metricHighlight: 'Rating 4.9 ★ Terverifikasi',
      }),
      createWireframeSlide('mkt_corp_a_s11', PALETTES.corporateNavy, {
        title: 'Demonstrasi Desain Antarmuka',
        screenTitle: 'App Dashboard',
        sidebarItems: ['Beranda', 'Analisis Data', 'Pengaturan Akun'],
        contentCards: [
          { title: 'Ringkasan Aktivitas Harian', subtitle: 'Statistik transaksi dan pertumbuhan pengguna real-time.', metric: '+34%' },
          { title: 'Status Integrasi Sistem', subtitle: 'Seluruh layanan terhubung aman dengan enkripsi data penuh.' },
        ],
      }),
      createFinancialSlide('mkt_corp_a_s12', PALETTES.corporateNavy, {
        title: 'Proyeksi Pertumbuhan & Anggaran',
        cards: [
          { title: 'Estimasi Nilai Manfaat', mainStat: '$120k', subStat: 'Penghematan Tahunan', desc: 'Optimalisasi alur kerja memangkas biaya tidak perlu.' },
          { title: 'Tingkat Imbal Hasil', mainStat: '3.4x', subStat: 'ROI Positif', desc: 'Investasi kembali dalam waktu kurang dari 6 bulan pemakaian.' },
          { title: 'Efisiensi Waktu Kerja', mainStat: '14 Jam', subStat: 'Hemat per Karyawan/Minggu', desc: 'Memberi ruang bagi staf untuk fokus pada inovasi bernilai tinggi.' },
        ],
      }),
      createProblemSlide('mkt_corp_a_s13', PALETTES.corporateNavy, {
        title: 'Manajemen Risiko & Keamanan',
        leadText: 'Langkah preventif untuk menjaga keandalan operasional setiap saat',
        cards: [
          { tag: 'Keamanan', title: 'Perlindungan Enkripsi Teruji', desc: 'Data terlindungi dengan standar enkripsi militer AES-256.', metric: 'AES-256' },
          { tag: 'Cadangan', title: 'Pencadangan Otomatis Cloud', desc: 'Pemulihan data instan jika terjadi gangguan tak terduga.', metric: 'Backup 100%' },
          { tag: 'Dukungan', title: 'Dukungan Komunitas 24/7', desc: 'Panduan lengkap dan forum bantuan pengguna yang aktif.', metric: 'Bantuan 24/7' },
        ],
      }),
      createSolutionSlide('mkt_corp_a_s14', PALETTES.corporateNavy, {
        title: 'Rencana Pengembangan Versi Selanjutnya',
        leadText: 'Inovasi berkelanjutan yang akan dihadirkan dalam pembaruan berikutnya',
        pillars: [
          { tag: 'Fitur Baru', title: 'Modul Integrasi AI Cerdas', desc: 'Otomatisasi pengisian konten cerdas langsung di dalam slide.', highlight: 'AI-Powered' },
          { tag: 'Kolaborasi', title: 'Penyuntingan Bersama Real-Time', desc: 'Bekerja bersama rekan tim secara langsung di satu kanvas.', highlight: 'Live Collab' },
          { tag: 'Tema Luas', title: 'Koleksi 20 Palet Warna Baru', desc: 'Menyesuaikan tampilan dengan identitas merek dalam satu klik.', highlight: '20 Tema Siap Pakai' },
        ],
      }),
      createMetricsSlide('mkt_corp_a_s15', PALETTES.corporateNavy, {
        title: 'Evaluasi Dampak Menyeluruh',
        metrics: [
          { value: '100%', label: 'Kesesuaian Standar Desain', trend: 'Presisi', desc: 'Seluruh komponen proporsional dan responsif di semua resolusi layar.' },
          { value: '4.9/5', label: 'Skor Penilaian Komunitas', trend: 'Rekomendasi Utama', desc: 'Berdasarkan ulasan ratusan pengguna yang telah mengunduh.' },
          { value: '0 Error', label: 'Bebas Kendala Teknis', trend: 'Kualitas Teruji', desc: 'Telah melalui proses kurasi ketat sebelum dipublikasikan.' },
        ],
      }),
      createPipelineSlide('mkt_corp_a_s16', PALETTES.corporateNavy, {
        title: 'Standar Prosedur Pemeliharaan',
        steps: [
          { step: 'A', title: 'Pemeriksaan Rutin', desc: 'Audit berkala untuk memastikan seluruh link aset tetap aktif.', techBadge: 'Audit Bulanan' },
          { step: 'B', title: 'Pembaruan Komponen', desc: 'Penyempurnaan elemen grafis mengikuti tren desain terkini.', techBadge: 'Update Rutin' },
          { step: 'C', title: 'Respons Komunitas', desc: 'Menampung saran perbaikan dari para pengguna setia.', techBadge: 'User Feedback' },
          { step: 'D', title: 'Rilis Pembaruan', desc: 'Penerbitan versi baru secara otomatis ke seluruh pengunduh.', techBadge: 'Auto-Update' },
        ],
      }),
      createTimelineSlide('mkt_corp_a_s17', PALETTES.corporateNavy, {
        title: 'Peta Jalan Multi-Tahun',
        phases: [
          { phase: 'Tahun 1', period: 'Dasar', title: 'Rilis Versi Inti & Stabilitas', deliverables: 'Peluncuran modul dasar dan pembentukan basis pengguna.', status: 'Selesai' },
          { phase: 'Tahun 2', period: 'Pengembangan', title: 'Ekspansi Fitur Komprehensif', deliverables: 'Penambahan pustaka komponen lanjutan dan integrasi cloud.', status: 'Berjalan' },
          { phase: 'Tahun 3', period: 'Ekosistem', title: 'Ekosistem Plugin & API', deliverables: 'Membuka akses bagi developer pihak ketiga untuk berkontribusi.', status: 'Direncanakan' },
        ],
      }),
      createComparisonSlide('mkt_corp_a_s18', PALETTES.corporateNavy, {
        title: 'Evolusi Produk Lintas Waktu',
        leftTitle: 'Versi Awal (v1.0)',
        leftPoints: ['Hanya memiliki template dasar 3 slide sederhana.', 'Kustomisasi warna terbatas pada 2 pilihan tema saja.', 'Belum mendukung komponen interaktif modern.'],
        rightTitle: 'Versi Mutakhir (v3.0)',
        rightPoints: ['Memiliki 20 slide lengkap dengan visual kelas dunia.', 'Mendukung puluhan palet warna profesional dan tipografi indah.', 'Dilengkapi komponen diagram, tabel, dan grafik terintegrasi.'],
      }),
      createFinancialSlide('mkt_corp_a_s19', PALETTES.corporateNavy, {
        title: 'Analisis Efisiensi Nilai',
        cards: [
          { title: 'Waktu Mendesain', mainStat: '90%', subStat: 'Lebih Cepat', desc: 'User tinggal mengganti teks tanpa perlu menyusun desain dari nol.' },
          { title: 'Kualitas Visual', mainStat: '10x', subStat: 'Lebih Profesional', desc: 'Menghadirkan standar visual agensi papan atas dalam genggaman Anda.' },
          { title: 'Tingkat Konversi', mainStat: '3.5x', subStat: 'Keberhasilan Pitch', desc: 'Meningkatkan peluang memenangkan proyek dan pendanaan bisnis.' },
        ],
      }),
      createClosingSlide('mkt_corp_a_s20', PALETTES.corporateNavy, {
        title: 'Terima Kasih Telah Menggunakan Template Ini',
        message: 'Dibuat dengan penuh dedikasi oleh kreator komunitas. Beri ulasan bintang lima dan bagikan kepada rekan Anda jika template ini bermanfaat.',
        contact: {
          email: 'creator@designflow-community.io',
          website: 'https://designflow.io/templates/' + "mkt_corp_annual_report_executive",
        },
      })
    ],
  },
  {
    id: "mkt_corp_qbr_quarterly_review",
    name: "Quarterly Business Review QBR",
    category: 'slide',
    description: "Template evaluasi triwulanan eksekutif: perbandingan realisasi vs anggaran dan strategi kuartal penutup.",
    icon: "PieChart",
    badge: "12 Slide • QBR Eksekutif",
    author: "Jonathan Reynolds",
    downloads: 2480,
    slides: [
      createCoverSlide('mkt_corp_q_s1', PALETTES.corporateNavy, {
        kicker: "Quarterly Business Review Q3",
        title: "Evaluasi Kinerja Triwulan III Perseroan",
        subtitle: "Realisasi target pendapatan, utilisasi lini pabrik, dan akselerasi penjualan akhir tahun",
        author: "Jonathan Reynolds",
        institutionOrRole: "Kontributor Komunitas DesignFlow",
        badgeText: "12 Slide • QBR Eksekutif",
      }),
      createAgendaSlide('mkt_corp_q_s2', PALETTES.corporateNavy, {
        title: 'Ikhtisar & Struktur Presentasi',
        items: [
          { number: '01', title: 'Tantangan & Peluang', desc: 'Analisis kondisi lapangan dan kebutuhan esensial.' },
          { number: '02', title: 'Solusi & Fitur Inti', desc: 'Pendekatan terpadu yang memecahkan masalah pengguna.' },
          { number: '03', title: 'Bukti Kinerja & Metrik', desc: 'Pencapaian terukur dan hasil pengujian lapangan.' },
          { number: '04', title: 'Rencana Kerja & Tanya Jawab', desc: 'Jadwal rilis, langkah selanjutnya, dan kontak tindak lanjut.' },
        ],
      }),
      createProblemSlide('mkt_corp_q_s3', PALETTES.corporateNavy, {
        title: 'Tantangan Utama & Masalah Pengguna',
        leadText: 'Kebutuhan mendesak yang belum terlayani dengan solusi konvensional',
        cards: [
          { tag: 'Kendala 1', title: 'Inefisiensi Operasional', desc: 'Banyak waktu terbuang akibat alur kerja manual yang belum terintegrasi.', metric: 'Inefisiensi 65%' },
          { tag: 'Kendala 2', title: 'Biaya Pengeluaran Tinggi', desc: 'Sistem lama memerlukan biaya pemeliharaan besar tanpa hasil optimal.', metric: 'Biaya Tinggi' },
          { tag: 'Kendala 3', title: 'Pengalaman Pengguna Kaku', desc: 'Pengguna mengeluhkan antarmuka yang membingungkan dan lambat.', metric: 'Drop-off 42%' },
        ],
      }),
      createSolutionSlide('mkt_corp_q_s4', PALETTES.corporateNavy, {
        title: 'Pilar Solusi & Keunggulan Inovasi',
        leadText: 'Arsitektur modern yang menghadirkan kepraktisan dan kecepatan',
        pillars: [
          { tag: 'Pilar 1', title: 'Otomasi Terintegrasi', desc: 'Menghilangkan tugas repetitif dengan otomatisasi alur kerja cerdas.', highlight: '100% Cepat' },
          { tag: 'Pilar 2', title: 'Antarmuka Intuitif', desc: 'Desain bersih dan modern yang nyaman digunakan oleh siapa saja.', highlight: 'Mudah Dipakai' },
          { tag: 'Pilar 3', title: 'Keandalan Skalabilitas', desc: 'Sistem siap berkembang mengikuti lonjakan kebutuhan pengguna.', highlight: 'Skalabilitas Tinggi' },
        ],
      }),
      createPipelineSlide('mkt_corp_q_s5', PALETTES.corporateNavy, {
        title: 'Alur Proses & Arsitektur Kerja',
        steps: [
          { step: '1', title: 'Inisiasi & Masukan', desc: 'Pengumpulan data awal dari pengguna secara terstruktur.', techBadge: 'Input Layer' },
          { step: '2', title: 'Pemrosesan Cerdas', desc: 'Eksekusi alur kerja menggunakan logika algoritma mutakhir.', techBadge: 'Core Engine' },
          { step: '3', title: 'Validasi & Verifikasi', desc: 'Pengecekan kualitas untuk memastikan hasil akurat tanpa cacat.', techBadge: 'Quality Check' },
          { step: '4', title: 'Penyampaian Nilai', desc: 'Menghasilkan luaran nyata yang langsung dirasakan manfaatnya.', techBadge: 'Delivery' },
        ],
      }),
      createMetricsSlide('mkt_corp_q_s6', PALETTES.corporateNavy, {
        title: 'Pencapaian Kunci & Metrik Kinerja',
        metrics: [
          { value: '3.8x', label: 'Peningkatan Kecepatan', trend: '+280% Efisiensi', desc: 'Mempersingkat waktu tunggu proses dari hari ke menit.' },
          { value: '99.2%', label: 'Tingkat Kepuasan Pengguna', trend: 'Sangat Puas', desc: 'Berdasarkan umpan balik langsung dari ratusan pengguna aktif.' },
          { value: '-45%', label: 'Penghematan Biaya', trend: 'Investasi Efisien', desc: 'Menekan pemborosan modal operasional secara konsisten.' },
        ],
      }),
      createComparisonSlide('mkt_corp_q_s7', PALETTES.corporateNavy, {
        title: 'Perbandingan: Metode Lama vs Pendekatan Baru',
        leftTitle: 'Pendekatan Tradisional',
        leftPoints: ['Proses lambat dan memakan banyak waktu tenaga kerja.', 'Rentan terhadap kesalahan manusia (human error).', 'Biaya pemeliharaan yang terus meningkat dari waktu ke waktu.'],
        rightTitle: 'Solusi Modern Komunitas',
        rightPoints: ['Proses instan otomatis dengan akurasi terjamin tinggi.', 'Tampilan ramah pengguna yang mudah dipelajari seketika.', 'Penghematan biaya signifikan dengan fleksibilitas jangka panjang.'],
      }),
      createTimelineSlide('mkt_corp_q_s8', PALETTES.corporateNavy, {
        title: 'Peta Jalan Pelaksanaan & Milestone',
        phases: [
          { phase: 'Tahap 1', period: 'Bulan 1', title: 'Persiapan & Pengujian Awal', deliverables: 'Uji purwarupa dan verifikasi spesifikasi kebutuhan.', status: 'Selesai' },
          { phase: 'Tahap 2', period: 'Bulan 2', title: 'Peluncuran Terbatas (Pilot)', deliverables: 'Penerapan pada kelompok pengguna pertama dengan pendampingan.', status: 'Berjalan' },
          { phase: 'Tahap 3', period: 'Bulan 3', title: 'Ekspansi Skala Penuh', deliverables: 'Peluncuran resmi ke seluruh ekosistem komunitas.', status: 'Direncanakan' },
        ],
      }),
      createTeamSlide('mkt_corp_q_s9', PALETTES.corporateNavy, {
        title: 'Tim Kreator & Kontributor',
        members: [
          { name: "Jonathan Reynolds", role: 'Lead Template Designer', background: 'Desainer berpengalaman dengan ribuan karya di marketplace.', tag: 'Kreator Utama' },
          { name: 'Riko Santoso', role: 'Technical Contributor', background: 'Spesialis optimalisasi tata letak kanvas dan tipografi.', tag: 'Kontributor' },
          { name: 'Sarah Jessica', role: 'UX Consultant', background: 'Konsultan kegunaan antarmuka pengguna bersertifikasi.', tag: 'Konsultan UX' },
        ],
      }),
      createQuoteSlide('mkt_corp_q_s10', PALETTES.corporateNavy, {
        quote: 'Template ini dirancang untuk kemudahan adaptasi penuh. Pengguna cukup mengganti teks dan warna untuk mendapatkan presentasi kelas dunia.',
        author: "Jonathan Reynolds",
        role: 'Desainer Komunitas',
        company: 'DesignFlow Community Marketplace',
        metricHighlight: 'Rating 4.9 ★ Terverifikasi',
      }),
      createWireframeSlide('mkt_corp_q_s11', PALETTES.corporateNavy, {
        title: 'Demonstrasi Desain Antarmuka',
        screenTitle: 'App Dashboard',
        sidebarItems: ['Beranda', 'Analisis Data', 'Pengaturan Akun'],
        contentCards: [
          { title: 'Ringkasan Aktivitas Harian', subtitle: 'Statistik transaksi dan pertumbuhan pengguna real-time.', metric: '+34%' },
          { title: 'Status Integrasi Sistem', subtitle: 'Seluruh layanan terhubung aman dengan enkripsi data penuh.' },
        ],
      }),
      createFinancialSlide('mkt_corp_q_s12', PALETTES.corporateNavy, {
        title: 'Proyeksi Pertumbuhan & Anggaran',
        cards: [
          { title: 'Estimasi Nilai Manfaat', mainStat: '$120k', subStat: 'Penghematan Tahunan', desc: 'Optimalisasi alur kerja memangkas biaya tidak perlu.' },
          { title: 'Tingkat Imbal Hasil', mainStat: '3.4x', subStat: 'ROI Positif', desc: 'Investasi kembali dalam waktu kurang dari 6 bulan pemakaian.' },
          { title: 'Efisiensi Waktu Kerja', mainStat: '14 Jam', subStat: 'Hemat per Karyawan/Minggu', desc: 'Memberi ruang bagi staf untuk fokus pada inovasi bernilai tinggi.' },
        ],
      }),
      createClosingSlide('mkt_corp_q_s13', PALETTES.corporateNavy, {
        title: 'Terima Kasih Telah Menggunakan Template Ini',
        message: 'Dibuat dengan penuh dedikasi oleh kreator komunitas. Beri ulasan bintang lima dan bagikan kepada rekan Anda jika template ini bermanfaat.',
        contact: {
          email: 'creator@designflow-community.io',
          website: 'https://designflow.io/templates/' + "mkt_corp_qbr_quarterly_review",
        },
      })
    ],
  },
  {
    id: "mkt_corp_strategic_5yr_plan",
    name: "5-Year Strategic Corporate Plan",
    category: 'slide',
    description: "Masterplan rencana strategis 5 tahunan menghadapi transisi energi dan digitalisasi industri.",
    icon: "Compass",
    badge: "15 Slide • Rencana Strategis",
    author: "Christine Dubois",
    downloads: 1890,
    slides: [
      createCoverSlide('mkt_corp_s_s1', PALETTES.corporateNavy, {
        kicker: "Strategic Masterplan 2026-2030",
        title: "Visi Korporasi: Menuju Kepemimpinan Berkelanjutan",
        subtitle: "Peta jalan inisiatif strategis, diversifikasi portofolio usaha, dan dekarbonisasi emisi",
        author: "Christine Dubois",
        institutionOrRole: "Kontributor Komunitas DesignFlow",
        badgeText: "15 Slide • Rencana Strategis",
      }),
      createAgendaSlide('mkt_corp_s_s2', PALETTES.corporateNavy, {
        title: 'Ikhtisar & Struktur Presentasi',
        items: [
          { number: '01', title: 'Tantangan & Peluang', desc: 'Analisis kondisi lapangan dan kebutuhan esensial.' },
          { number: '02', title: 'Solusi & Fitur Inti', desc: 'Pendekatan terpadu yang memecahkan masalah pengguna.' },
          { number: '03', title: 'Bukti Kinerja & Metrik', desc: 'Pencapaian terukur dan hasil pengujian lapangan.' },
          { number: '04', title: 'Rencana Kerja & Tanya Jawab', desc: 'Jadwal rilis, langkah selanjutnya, dan kontak tindak lanjut.' },
        ],
      }),
      createProblemSlide('mkt_corp_s_s3', PALETTES.corporateNavy, {
        title: 'Tantangan Utama & Masalah Pengguna',
        leadText: 'Kebutuhan mendesak yang belum terlayani dengan solusi konvensional',
        cards: [
          { tag: 'Kendala 1', title: 'Inefisiensi Operasional', desc: 'Banyak waktu terbuang akibat alur kerja manual yang belum terintegrasi.', metric: 'Inefisiensi 65%' },
          { tag: 'Kendala 2', title: 'Biaya Pengeluaran Tinggi', desc: 'Sistem lama memerlukan biaya pemeliharaan besar tanpa hasil optimal.', metric: 'Biaya Tinggi' },
          { tag: 'Kendala 3', title: 'Pengalaman Pengguna Kaku', desc: 'Pengguna mengeluhkan antarmuka yang membingungkan dan lambat.', metric: 'Drop-off 42%' },
        ],
      }),
      createSolutionSlide('mkt_corp_s_s4', PALETTES.corporateNavy, {
        title: 'Pilar Solusi & Keunggulan Inovasi',
        leadText: 'Arsitektur modern yang menghadirkan kepraktisan dan kecepatan',
        pillars: [
          { tag: 'Pilar 1', title: 'Otomasi Terintegrasi', desc: 'Menghilangkan tugas repetitif dengan otomatisasi alur kerja cerdas.', highlight: '100% Cepat' },
          { tag: 'Pilar 2', title: 'Antarmuka Intuitif', desc: 'Desain bersih dan modern yang nyaman digunakan oleh siapa saja.', highlight: 'Mudah Dipakai' },
          { tag: 'Pilar 3', title: 'Keandalan Skalabilitas', desc: 'Sistem siap berkembang mengikuti lonjakan kebutuhan pengguna.', highlight: 'Skalabilitas Tinggi' },
        ],
      }),
      createPipelineSlide('mkt_corp_s_s5', PALETTES.corporateNavy, {
        title: 'Alur Proses & Arsitektur Kerja',
        steps: [
          { step: '1', title: 'Inisiasi & Masukan', desc: 'Pengumpulan data awal dari pengguna secara terstruktur.', techBadge: 'Input Layer' },
          { step: '2', title: 'Pemrosesan Cerdas', desc: 'Eksekusi alur kerja menggunakan logika algoritma mutakhir.', techBadge: 'Core Engine' },
          { step: '3', title: 'Validasi & Verifikasi', desc: 'Pengecekan kualitas untuk memastikan hasil akurat tanpa cacat.', techBadge: 'Quality Check' },
          { step: '4', title: 'Penyampaian Nilai', desc: 'Menghasilkan luaran nyata yang langsung dirasakan manfaatnya.', techBadge: 'Delivery' },
        ],
      }),
      createMetricsSlide('mkt_corp_s_s6', PALETTES.corporateNavy, {
        title: 'Pencapaian Kunci & Metrik Kinerja',
        metrics: [
          { value: '3.8x', label: 'Peningkatan Kecepatan', trend: '+280% Efisiensi', desc: 'Mempersingkat waktu tunggu proses dari hari ke menit.' },
          { value: '99.2%', label: 'Tingkat Kepuasan Pengguna', trend: 'Sangat Puas', desc: 'Berdasarkan umpan balik langsung dari ratusan pengguna aktif.' },
          { value: '-45%', label: 'Penghematan Biaya', trend: 'Investasi Efisien', desc: 'Menekan pemborosan modal operasional secara konsisten.' },
        ],
      }),
      createComparisonSlide('mkt_corp_s_s7', PALETTES.corporateNavy, {
        title: 'Perbandingan: Metode Lama vs Pendekatan Baru',
        leftTitle: 'Pendekatan Tradisional',
        leftPoints: ['Proses lambat dan memakan banyak waktu tenaga kerja.', 'Rentan terhadap kesalahan manusia (human error).', 'Biaya pemeliharaan yang terus meningkat dari waktu ke waktu.'],
        rightTitle: 'Solusi Modern Komunitas',
        rightPoints: ['Proses instan otomatis dengan akurasi terjamin tinggi.', 'Tampilan ramah pengguna yang mudah dipelajari seketika.', 'Penghematan biaya signifikan dengan fleksibilitas jangka panjang.'],
      }),
      createTimelineSlide('mkt_corp_s_s8', PALETTES.corporateNavy, {
        title: 'Peta Jalan Pelaksanaan & Milestone',
        phases: [
          { phase: 'Tahap 1', period: 'Bulan 1', title: 'Persiapan & Pengujian Awal', deliverables: 'Uji purwarupa dan verifikasi spesifikasi kebutuhan.', status: 'Selesai' },
          { phase: 'Tahap 2', period: 'Bulan 2', title: 'Peluncuran Terbatas (Pilot)', deliverables: 'Penerapan pada kelompok pengguna pertama dengan pendampingan.', status: 'Berjalan' },
          { phase: 'Tahap 3', period: 'Bulan 3', title: 'Ekspansi Skala Penuh', deliverables: 'Peluncuran resmi ke seluruh ekosistem komunitas.', status: 'Direncanakan' },
        ],
      }),
      createTeamSlide('mkt_corp_s_s9', PALETTES.corporateNavy, {
        title: 'Tim Kreator & Kontributor',
        members: [
          { name: "Christine Dubois", role: 'Lead Template Designer', background: 'Desainer berpengalaman dengan ribuan karya di marketplace.', tag: 'Kreator Utama' },
          { name: 'Riko Santoso', role: 'Technical Contributor', background: 'Spesialis optimalisasi tata letak kanvas dan tipografi.', tag: 'Kontributor' },
          { name: 'Sarah Jessica', role: 'UX Consultant', background: 'Konsultan kegunaan antarmuka pengguna bersertifikasi.', tag: 'Konsultan UX' },
        ],
      }),
      createQuoteSlide('mkt_corp_s_s10', PALETTES.corporateNavy, {
        quote: 'Template ini dirancang untuk kemudahan adaptasi penuh. Pengguna cukup mengganti teks dan warna untuk mendapatkan presentasi kelas dunia.',
        author: "Christine Dubois",
        role: 'Desainer Komunitas',
        company: 'DesignFlow Community Marketplace',
        metricHighlight: 'Rating 4.9 ★ Terverifikasi',
      }),
      createWireframeSlide('mkt_corp_s_s11', PALETTES.corporateNavy, {
        title: 'Demonstrasi Desain Antarmuka',
        screenTitle: 'App Dashboard',
        sidebarItems: ['Beranda', 'Analisis Data', 'Pengaturan Akun'],
        contentCards: [
          { title: 'Ringkasan Aktivitas Harian', subtitle: 'Statistik transaksi dan pertumbuhan pengguna real-time.', metric: '+34%' },
          { title: 'Status Integrasi Sistem', subtitle: 'Seluruh layanan terhubung aman dengan enkripsi data penuh.' },
        ],
      }),
      createFinancialSlide('mkt_corp_s_s12', PALETTES.corporateNavy, {
        title: 'Proyeksi Pertumbuhan & Anggaran',
        cards: [
          { title: 'Estimasi Nilai Manfaat', mainStat: '$120k', subStat: 'Penghematan Tahunan', desc: 'Optimalisasi alur kerja memangkas biaya tidak perlu.' },
          { title: 'Tingkat Imbal Hasil', mainStat: '3.4x', subStat: 'ROI Positif', desc: 'Investasi kembali dalam waktu kurang dari 6 bulan pemakaian.' },
          { title: 'Efisiensi Waktu Kerja', mainStat: '14 Jam', subStat: 'Hemat per Karyawan/Minggu', desc: 'Memberi ruang bagi staf untuk fokus pada inovasi bernilai tinggi.' },
        ],
      }),
      createProblemSlide('mkt_corp_s_s13', PALETTES.corporateNavy, {
        title: 'Manajemen Risiko & Keamanan',
        leadText: 'Langkah preventif untuk menjaga keandalan operasional setiap saat',
        cards: [
          { tag: 'Keamanan', title: 'Perlindungan Enkripsi Teruji', desc: 'Data terlindungi dengan standar enkripsi militer AES-256.', metric: 'AES-256' },
          { tag: 'Cadangan', title: 'Pencadangan Otomatis Cloud', desc: 'Pemulihan data instan jika terjadi gangguan tak terduga.', metric: 'Backup 100%' },
          { tag: 'Dukungan', title: 'Dukungan Komunitas 24/7', desc: 'Panduan lengkap dan forum bantuan pengguna yang aktif.', metric: 'Bantuan 24/7' },
        ],
      }),
      createSolutionSlide('mkt_corp_s_s14', PALETTES.corporateNavy, {
        title: 'Rencana Pengembangan Versi Selanjutnya',
        leadText: 'Inovasi berkelanjutan yang akan dihadirkan dalam pembaruan berikutnya',
        pillars: [
          { tag: 'Fitur Baru', title: 'Modul Integrasi AI Cerdas', desc: 'Otomatisasi pengisian konten cerdas langsung di dalam slide.', highlight: 'AI-Powered' },
          { tag: 'Kolaborasi', title: 'Penyuntingan Bersama Real-Time', desc: 'Bekerja bersama rekan tim secara langsung di satu kanvas.', highlight: 'Live Collab' },
          { tag: 'Tema Luas', title: 'Koleksi 20 Palet Warna Baru', desc: 'Menyesuaikan tampilan dengan identitas merek dalam satu klik.', highlight: '20 Tema Siap Pakai' },
        ],
      }),
      createClosingSlide('mkt_corp_s_s15', PALETTES.corporateNavy, {
        title: 'Terima Kasih Telah Menggunakan Template Ini',
        message: 'Dibuat dengan penuh dedikasi oleh kreator komunitas. Beri ulasan bintang lima dan bagikan kepada rekan Anda jika template ini bermanfaat.',
        contact: {
          email: 'creator@designflow-community.io',
          website: 'https://designflow.io/templates/' + "mkt_corp_strategic_5yr_plan",
        },
      })
    ],
  },
  {
    id: "mkt_corp_merger_acquisition_dossier",
    name: "M&A Acquisition Due Diligence",
    category: 'slide',
    description: "Dossier evaluasi akuisisi perusahaan: valuasi kelipatan EBITDA, sinergi biaya, dan integrasi 100 hari.",
    icon: "TrendingUp",
    badge: "16 Slide • M&A Proposal",
    author: "Raymond Chang",
    downloads: 1420,
    slides: [
      createCoverSlide('mkt_corp_m_s1', PALETTES.corporateNavy, {
        kicker: "M&A Strategic Memorandum",
        title: "Kajian Akuisisi Strategis Jaringan Logistik",
        subtitle: "Mengkonsolidasikan rantai distribusi nasional dengan potensi sinergi biaya ratusan miliar",
        author: "Raymond Chang",
        institutionOrRole: "Kontributor Komunitas DesignFlow",
        badgeText: "16 Slide • M&A Proposal",
      }),
      createAgendaSlide('mkt_corp_m_s2', PALETTES.corporateNavy, {
        title: 'Ikhtisar & Struktur Presentasi',
        items: [
          { number: '01', title: 'Tantangan & Peluang', desc: 'Analisis kondisi lapangan dan kebutuhan esensial.' },
          { number: '02', title: 'Solusi & Fitur Inti', desc: 'Pendekatan terpadu yang memecahkan masalah pengguna.' },
          { number: '03', title: 'Bukti Kinerja & Metrik', desc: 'Pencapaian terukur dan hasil pengujian lapangan.' },
          { number: '04', title: 'Rencana Kerja & Tanya Jawab', desc: 'Jadwal rilis, langkah selanjutnya, dan kontak tindak lanjut.' },
        ],
      }),
      createProblemSlide('mkt_corp_m_s3', PALETTES.corporateNavy, {
        title: 'Tantangan Utama & Masalah Pengguna',
        leadText: 'Kebutuhan mendesak yang belum terlayani dengan solusi konvensional',
        cards: [
          { tag: 'Kendala 1', title: 'Inefisiensi Operasional', desc: 'Banyak waktu terbuang akibat alur kerja manual yang belum terintegrasi.', metric: 'Inefisiensi 65%' },
          { tag: 'Kendala 2', title: 'Biaya Pengeluaran Tinggi', desc: 'Sistem lama memerlukan biaya pemeliharaan besar tanpa hasil optimal.', metric: 'Biaya Tinggi' },
          { tag: 'Kendala 3', title: 'Pengalaman Pengguna Kaku', desc: 'Pengguna mengeluhkan antarmuka yang membingungkan dan lambat.', metric: 'Drop-off 42%' },
        ],
      }),
      createSolutionSlide('mkt_corp_m_s4', PALETTES.corporateNavy, {
        title: 'Pilar Solusi & Keunggulan Inovasi',
        leadText: 'Arsitektur modern yang menghadirkan kepraktisan dan kecepatan',
        pillars: [
          { tag: 'Pilar 1', title: 'Otomasi Terintegrasi', desc: 'Menghilangkan tugas repetitif dengan otomatisasi alur kerja cerdas.', highlight: '100% Cepat' },
          { tag: 'Pilar 2', title: 'Antarmuka Intuitif', desc: 'Desain bersih dan modern yang nyaman digunakan oleh siapa saja.', highlight: 'Mudah Dipakai' },
          { tag: 'Pilar 3', title: 'Keandalan Skalabilitas', desc: 'Sistem siap berkembang mengikuti lonjakan kebutuhan pengguna.', highlight: 'Skalabilitas Tinggi' },
        ],
      }),
      createPipelineSlide('mkt_corp_m_s5', PALETTES.corporateNavy, {
        title: 'Alur Proses & Arsitektur Kerja',
        steps: [
          { step: '1', title: 'Inisiasi & Masukan', desc: 'Pengumpulan data awal dari pengguna secara terstruktur.', techBadge: 'Input Layer' },
          { step: '2', title: 'Pemrosesan Cerdas', desc: 'Eksekusi alur kerja menggunakan logika algoritma mutakhir.', techBadge: 'Core Engine' },
          { step: '3', title: 'Validasi & Verifikasi', desc: 'Pengecekan kualitas untuk memastikan hasil akurat tanpa cacat.', techBadge: 'Quality Check' },
          { step: '4', title: 'Penyampaian Nilai', desc: 'Menghasilkan luaran nyata yang langsung dirasakan manfaatnya.', techBadge: 'Delivery' },
        ],
      }),
      createMetricsSlide('mkt_corp_m_s6', PALETTES.corporateNavy, {
        title: 'Pencapaian Kunci & Metrik Kinerja',
        metrics: [
          { value: '3.8x', label: 'Peningkatan Kecepatan', trend: '+280% Efisiensi', desc: 'Mempersingkat waktu tunggu proses dari hari ke menit.' },
          { value: '99.2%', label: 'Tingkat Kepuasan Pengguna', trend: 'Sangat Puas', desc: 'Berdasarkan umpan balik langsung dari ratusan pengguna aktif.' },
          { value: '-45%', label: 'Penghematan Biaya', trend: 'Investasi Efisien', desc: 'Menekan pemborosan modal operasional secara konsisten.' },
        ],
      }),
      createComparisonSlide('mkt_corp_m_s7', PALETTES.corporateNavy, {
        title: 'Perbandingan: Metode Lama vs Pendekatan Baru',
        leftTitle: 'Pendekatan Tradisional',
        leftPoints: ['Proses lambat dan memakan banyak waktu tenaga kerja.', 'Rentan terhadap kesalahan manusia (human error).', 'Biaya pemeliharaan yang terus meningkat dari waktu ke waktu.'],
        rightTitle: 'Solusi Modern Komunitas',
        rightPoints: ['Proses instan otomatis dengan akurasi terjamin tinggi.', 'Tampilan ramah pengguna yang mudah dipelajari seketika.', 'Penghematan biaya signifikan dengan fleksibilitas jangka panjang.'],
      }),
      createTimelineSlide('mkt_corp_m_s8', PALETTES.corporateNavy, {
        title: 'Peta Jalan Pelaksanaan & Milestone',
        phases: [
          { phase: 'Tahap 1', period: 'Bulan 1', title: 'Persiapan & Pengujian Awal', deliverables: 'Uji purwarupa dan verifikasi spesifikasi kebutuhan.', status: 'Selesai' },
          { phase: 'Tahap 2', period: 'Bulan 2', title: 'Peluncuran Terbatas (Pilot)', deliverables: 'Penerapan pada kelompok pengguna pertama dengan pendampingan.', status: 'Berjalan' },
          { phase: 'Tahap 3', period: 'Bulan 3', title: 'Ekspansi Skala Penuh', deliverables: 'Peluncuran resmi ke seluruh ekosistem komunitas.', status: 'Direncanakan' },
        ],
      }),
      createTeamSlide('mkt_corp_m_s9', PALETTES.corporateNavy, {
        title: 'Tim Kreator & Kontributor',
        members: [
          { name: "Raymond Chang", role: 'Lead Template Designer', background: 'Desainer berpengalaman dengan ribuan karya di marketplace.', tag: 'Kreator Utama' },
          { name: 'Riko Santoso', role: 'Technical Contributor', background: 'Spesialis optimalisasi tata letak kanvas dan tipografi.', tag: 'Kontributor' },
          { name: 'Sarah Jessica', role: 'UX Consultant', background: 'Konsultan kegunaan antarmuka pengguna bersertifikasi.', tag: 'Konsultan UX' },
        ],
      }),
      createQuoteSlide('mkt_corp_m_s10', PALETTES.corporateNavy, {
        quote: 'Template ini dirancang untuk kemudahan adaptasi penuh. Pengguna cukup mengganti teks dan warna untuk mendapatkan presentasi kelas dunia.',
        author: "Raymond Chang",
        role: 'Desainer Komunitas',
        company: 'DesignFlow Community Marketplace',
        metricHighlight: 'Rating 4.9 ★ Terverifikasi',
      }),
      createWireframeSlide('mkt_corp_m_s11', PALETTES.corporateNavy, {
        title: 'Demonstrasi Desain Antarmuka',
        screenTitle: 'App Dashboard',
        sidebarItems: ['Beranda', 'Analisis Data', 'Pengaturan Akun'],
        contentCards: [
          { title: 'Ringkasan Aktivitas Harian', subtitle: 'Statistik transaksi dan pertumbuhan pengguna real-time.', metric: '+34%' },
          { title: 'Status Integrasi Sistem', subtitle: 'Seluruh layanan terhubung aman dengan enkripsi data penuh.' },
        ],
      }),
      createFinancialSlide('mkt_corp_m_s12', PALETTES.corporateNavy, {
        title: 'Proyeksi Pertumbuhan & Anggaran',
        cards: [
          { title: 'Estimasi Nilai Manfaat', mainStat: '$120k', subStat: 'Penghematan Tahunan', desc: 'Optimalisasi alur kerja memangkas biaya tidak perlu.' },
          { title: 'Tingkat Imbal Hasil', mainStat: '3.4x', subStat: 'ROI Positif', desc: 'Investasi kembali dalam waktu kurang dari 6 bulan pemakaian.' },
          { title: 'Efisiensi Waktu Kerja', mainStat: '14 Jam', subStat: 'Hemat per Karyawan/Minggu', desc: 'Memberi ruang bagi staf untuk fokus pada inovasi bernilai tinggi.' },
        ],
      }),
      createProblemSlide('mkt_corp_m_s13', PALETTES.corporateNavy, {
        title: 'Manajemen Risiko & Keamanan',
        leadText: 'Langkah preventif untuk menjaga keandalan operasional setiap saat',
        cards: [
          { tag: 'Keamanan', title: 'Perlindungan Enkripsi Teruji', desc: 'Data terlindungi dengan standar enkripsi militer AES-256.', metric: 'AES-256' },
          { tag: 'Cadangan', title: 'Pencadangan Otomatis Cloud', desc: 'Pemulihan data instan jika terjadi gangguan tak terduga.', metric: 'Backup 100%' },
          { tag: 'Dukungan', title: 'Dukungan Komunitas 24/7', desc: 'Panduan lengkap dan forum bantuan pengguna yang aktif.', metric: 'Bantuan 24/7' },
        ],
      }),
      createSolutionSlide('mkt_corp_m_s14', PALETTES.corporateNavy, {
        title: 'Rencana Pengembangan Versi Selanjutnya',
        leadText: 'Inovasi berkelanjutan yang akan dihadirkan dalam pembaruan berikutnya',
        pillars: [
          { tag: 'Fitur Baru', title: 'Modul Integrasi AI Cerdas', desc: 'Otomatisasi pengisian konten cerdas langsung di dalam slide.', highlight: 'AI-Powered' },
          { tag: 'Kolaborasi', title: 'Penyuntingan Bersama Real-Time', desc: 'Bekerja bersama rekan tim secara langsung di satu kanvas.', highlight: 'Live Collab' },
          { tag: 'Tema Luas', title: 'Koleksi 20 Palet Warna Baru', desc: 'Menyesuaikan tampilan dengan identitas merek dalam satu klik.', highlight: '20 Tema Siap Pakai' },
        ],
      }),
      createMetricsSlide('mkt_corp_m_s15', PALETTES.corporateNavy, {
        title: 'Evaluasi Dampak Menyeluruh',
        metrics: [
          { value: '100%', label: 'Kesesuaian Standar Desain', trend: 'Presisi', desc: 'Seluruh komponen proporsional dan responsif di semua resolusi layar.' },
          { value: '4.9/5', label: 'Skor Penilaian Komunitas', trend: 'Rekomendasi Utama', desc: 'Berdasarkan ulasan ratusan pengguna yang telah mengunduh.' },
          { value: '0 Error', label: 'Bebas Kendala Teknis', trend: 'Kualitas Teruji', desc: 'Telah melalui proses kurasi ketat sebelum dipublikasikan.' },
        ],
      }),
      createPipelineSlide('mkt_corp_m_s16', PALETTES.corporateNavy, {
        title: 'Standar Prosedur Pemeliharaan',
        steps: [
          { step: 'A', title: 'Pemeriksaan Rutin', desc: 'Audit berkala untuk memastikan seluruh link aset tetap aktif.', techBadge: 'Audit Bulanan' },
          { step: 'B', title: 'Pembaruan Komponen', desc: 'Penyempurnaan elemen grafis mengikuti tren desain terkini.', techBadge: 'Update Rutin' },
          { step: 'C', title: 'Respons Komunitas', desc: 'Menampung saran perbaikan dari para pengguna setia.', techBadge: 'User Feedback' },
          { step: 'D', title: 'Rilis Pembaruan', desc: 'Penerbitan versi baru secara otomatis ke seluruh pengunduh.', techBadge: 'Auto-Update' },
        ],
      }),
      createClosingSlide('mkt_corp_m_s17', PALETTES.corporateNavy, {
        title: 'Terima Kasih Telah Menggunakan Template Ini',
        message: 'Dibuat dengan penuh dedikasi oleh kreator komunitas. Beri ulasan bintang lima dan bagikan kepada rekan Anda jika template ini bermanfaat.',
        contact: {
          email: 'creator@designflow-community.io',
          website: 'https://designflow.io/templates/' + "mkt_corp_merger_acquisition_dossier",
        },
      })
    ],
  },
  {
    id: "mkt_corp_board_investment_decision",
    name: "Board Investment Approval Memo",
    category: 'slide',
    description: "Memo keputusan rapat direksi dan komisaris untuk persetujuan alokasi belanja modal proyek pabrik baru.",
    icon: "Users",
    badge: "14 Slide • Rapat Direksi",
    author: "Beatrice Howard",
    downloads: 1150,
    slides: [
      createCoverSlide('mkt_corp_b_s1', PALETTES.corporateNavy, {
        kicker: "Board Decision Memorandum",
        title: "Persetujuan Investasi Fasilitas Manufaktur Hijau",
        subtitle: "Kajian kelayakan finansial, analisis tingkat pengembalian modal, dan mitigasi risiko proyek",
        author: "Beatrice Howard",
        institutionOrRole: "Kontributor Komunitas DesignFlow",
        badgeText: "14 Slide • Rapat Direksi",
      }),
      createAgendaSlide('mkt_corp_b_s2', PALETTES.corporateNavy, {
        title: 'Ikhtisar & Struktur Presentasi',
        items: [
          { number: '01', title: 'Tantangan & Peluang', desc: 'Analisis kondisi lapangan dan kebutuhan esensial.' },
          { number: '02', title: 'Solusi & Fitur Inti', desc: 'Pendekatan terpadu yang memecahkan masalah pengguna.' },
          { number: '03', title: 'Bukti Kinerja & Metrik', desc: 'Pencapaian terukur dan hasil pengujian lapangan.' },
          { number: '04', title: 'Rencana Kerja & Tanya Jawab', desc: 'Jadwal rilis, langkah selanjutnya, dan kontak tindak lanjut.' },
        ],
      }),
      createProblemSlide('mkt_corp_b_s3', PALETTES.corporateNavy, {
        title: 'Tantangan Utama & Masalah Pengguna',
        leadText: 'Kebutuhan mendesak yang belum terlayani dengan solusi konvensional',
        cards: [
          { tag: 'Kendala 1', title: 'Inefisiensi Operasional', desc: 'Banyak waktu terbuang akibat alur kerja manual yang belum terintegrasi.', metric: 'Inefisiensi 65%' },
          { tag: 'Kendala 2', title: 'Biaya Pengeluaran Tinggi', desc: 'Sistem lama memerlukan biaya pemeliharaan besar tanpa hasil optimal.', metric: 'Biaya Tinggi' },
          { tag: 'Kendala 3', title: 'Pengalaman Pengguna Kaku', desc: 'Pengguna mengeluhkan antarmuka yang membingungkan dan lambat.', metric: 'Drop-off 42%' },
        ],
      }),
      createSolutionSlide('mkt_corp_b_s4', PALETTES.corporateNavy, {
        title: 'Pilar Solusi & Keunggulan Inovasi',
        leadText: 'Arsitektur modern yang menghadirkan kepraktisan dan kecepatan',
        pillars: [
          { tag: 'Pilar 1', title: 'Otomasi Terintegrasi', desc: 'Menghilangkan tugas repetitif dengan otomatisasi alur kerja cerdas.', highlight: '100% Cepat' },
          { tag: 'Pilar 2', title: 'Antarmuka Intuitif', desc: 'Desain bersih dan modern yang nyaman digunakan oleh siapa saja.', highlight: 'Mudah Dipakai' },
          { tag: 'Pilar 3', title: 'Keandalan Skalabilitas', desc: 'Sistem siap berkembang mengikuti lonjakan kebutuhan pengguna.', highlight: 'Skalabilitas Tinggi' },
        ],
      }),
      createPipelineSlide('mkt_corp_b_s5', PALETTES.corporateNavy, {
        title: 'Alur Proses & Arsitektur Kerja',
        steps: [
          { step: '1', title: 'Inisiasi & Masukan', desc: 'Pengumpulan data awal dari pengguna secara terstruktur.', techBadge: 'Input Layer' },
          { step: '2', title: 'Pemrosesan Cerdas', desc: 'Eksekusi alur kerja menggunakan logika algoritma mutakhir.', techBadge: 'Core Engine' },
          { step: '3', title: 'Validasi & Verifikasi', desc: 'Pengecekan kualitas untuk memastikan hasil akurat tanpa cacat.', techBadge: 'Quality Check' },
          { step: '4', title: 'Penyampaian Nilai', desc: 'Menghasilkan luaran nyata yang langsung dirasakan manfaatnya.', techBadge: 'Delivery' },
        ],
      }),
      createMetricsSlide('mkt_corp_b_s6', PALETTES.corporateNavy, {
        title: 'Pencapaian Kunci & Metrik Kinerja',
        metrics: [
          { value: '3.8x', label: 'Peningkatan Kecepatan', trend: '+280% Efisiensi', desc: 'Mempersingkat waktu tunggu proses dari hari ke menit.' },
          { value: '99.2%', label: 'Tingkat Kepuasan Pengguna', trend: 'Sangat Puas', desc: 'Berdasarkan umpan balik langsung dari ratusan pengguna aktif.' },
          { value: '-45%', label: 'Penghematan Biaya', trend: 'Investasi Efisien', desc: 'Menekan pemborosan modal operasional secara konsisten.' },
        ],
      }),
      createComparisonSlide('mkt_corp_b_s7', PALETTES.corporateNavy, {
        title: 'Perbandingan: Metode Lama vs Pendekatan Baru',
        leftTitle: 'Pendekatan Tradisional',
        leftPoints: ['Proses lambat dan memakan banyak waktu tenaga kerja.', 'Rentan terhadap kesalahan manusia (human error).', 'Biaya pemeliharaan yang terus meningkat dari waktu ke waktu.'],
        rightTitle: 'Solusi Modern Komunitas',
        rightPoints: ['Proses instan otomatis dengan akurasi terjamin tinggi.', 'Tampilan ramah pengguna yang mudah dipelajari seketika.', 'Penghematan biaya signifikan dengan fleksibilitas jangka panjang.'],
      }),
      createTimelineSlide('mkt_corp_b_s8', PALETTES.corporateNavy, {
        title: 'Peta Jalan Pelaksanaan & Milestone',
        phases: [
          { phase: 'Tahap 1', period: 'Bulan 1', title: 'Persiapan & Pengujian Awal', deliverables: 'Uji purwarupa dan verifikasi spesifikasi kebutuhan.', status: 'Selesai' },
          { phase: 'Tahap 2', period: 'Bulan 2', title: 'Peluncuran Terbatas (Pilot)', deliverables: 'Penerapan pada kelompok pengguna pertama dengan pendampingan.', status: 'Berjalan' },
          { phase: 'Tahap 3', period: 'Bulan 3', title: 'Ekspansi Skala Penuh', deliverables: 'Peluncuran resmi ke seluruh ekosistem komunitas.', status: 'Direncanakan' },
        ],
      }),
      createTeamSlide('mkt_corp_b_s9', PALETTES.corporateNavy, {
        title: 'Tim Kreator & Kontributor',
        members: [
          { name: "Beatrice Howard", role: 'Lead Template Designer', background: 'Desainer berpengalaman dengan ribuan karya di marketplace.', tag: 'Kreator Utama' },
          { name: 'Riko Santoso', role: 'Technical Contributor', background: 'Spesialis optimalisasi tata letak kanvas dan tipografi.', tag: 'Kontributor' },
          { name: 'Sarah Jessica', role: 'UX Consultant', background: 'Konsultan kegunaan antarmuka pengguna bersertifikasi.', tag: 'Konsultan UX' },
        ],
      }),
      createQuoteSlide('mkt_corp_b_s10', PALETTES.corporateNavy, {
        quote: 'Template ini dirancang untuk kemudahan adaptasi penuh. Pengguna cukup mengganti teks dan warna untuk mendapatkan presentasi kelas dunia.',
        author: "Beatrice Howard",
        role: 'Desainer Komunitas',
        company: 'DesignFlow Community Marketplace',
        metricHighlight: 'Rating 4.9 ★ Terverifikasi',
      }),
      createWireframeSlide('mkt_corp_b_s11', PALETTES.corporateNavy, {
        title: 'Demonstrasi Desain Antarmuka',
        screenTitle: 'App Dashboard',
        sidebarItems: ['Beranda', 'Analisis Data', 'Pengaturan Akun'],
        contentCards: [
          { title: 'Ringkasan Aktivitas Harian', subtitle: 'Statistik transaksi dan pertumbuhan pengguna real-time.', metric: '+34%' },
          { title: 'Status Integrasi Sistem', subtitle: 'Seluruh layanan terhubung aman dengan enkripsi data penuh.' },
        ],
      }),
      createFinancialSlide('mkt_corp_b_s12', PALETTES.corporateNavy, {
        title: 'Proyeksi Pertumbuhan & Anggaran',
        cards: [
          { title: 'Estimasi Nilai Manfaat', mainStat: '$120k', subStat: 'Penghematan Tahunan', desc: 'Optimalisasi alur kerja memangkas biaya tidak perlu.' },
          { title: 'Tingkat Imbal Hasil', mainStat: '3.4x', subStat: 'ROI Positif', desc: 'Investasi kembali dalam waktu kurang dari 6 bulan pemakaian.' },
          { title: 'Efisiensi Waktu Kerja', mainStat: '14 Jam', subStat: 'Hemat per Karyawan/Minggu', desc: 'Memberi ruang bagi staf untuk fokus pada inovasi bernilai tinggi.' },
        ],
      }),
      createProblemSlide('mkt_corp_b_s13', PALETTES.corporateNavy, {
        title: 'Manajemen Risiko & Keamanan',
        leadText: 'Langkah preventif untuk menjaga keandalan operasional setiap saat',
        cards: [
          { tag: 'Keamanan', title: 'Perlindungan Enkripsi Teruji', desc: 'Data terlindungi dengan standar enkripsi militer AES-256.', metric: 'AES-256' },
          { tag: 'Cadangan', title: 'Pencadangan Otomatis Cloud', desc: 'Pemulihan data instan jika terjadi gangguan tak terduga.', metric: 'Backup 100%' },
          { tag: 'Dukungan', title: 'Dukungan Komunitas 24/7', desc: 'Panduan lengkap dan forum bantuan pengguna yang aktif.', metric: 'Bantuan 24/7' },
        ],
      }),
      createSolutionSlide('mkt_corp_b_s14', PALETTES.corporateNavy, {
        title: 'Rencana Pengembangan Versi Selanjutnya',
        leadText: 'Inovasi berkelanjutan yang akan dihadirkan dalam pembaruan berikutnya',
        pillars: [
          { tag: 'Fitur Baru', title: 'Modul Integrasi AI Cerdas', desc: 'Otomatisasi pengisian konten cerdas langsung di dalam slide.', highlight: 'AI-Powered' },
          { tag: 'Kolaborasi', title: 'Penyuntingan Bersama Real-Time', desc: 'Bekerja bersama rekan tim secara langsung di satu kanvas.', highlight: 'Live Collab' },
          { tag: 'Tema Luas', title: 'Koleksi 20 Palet Warna Baru', desc: 'Menyesuaikan tampilan dengan identitas merek dalam satu klik.', highlight: '20 Tema Siap Pakai' },
        ],
      }),
      createClosingSlide('mkt_corp_b_s15', PALETTES.corporateNavy, {
        title: 'Terima Kasih Telah Menggunakan Template Ini',
        message: 'Dibuat dengan penuh dedikasi oleh kreator komunitas. Beri ulasan bintang lima dan bagikan kepada rekan Anda jika template ini bermanfaat.',
        contact: {
          email: 'creator@designflow-community.io',
          website: 'https://designflow.io/templates/' + "mkt_corp_board_investment_decision",
        },
      })
    ],
  },
  {
    id: "mkt_corp_esg_sustainability_gri",
    name: "ESG Sustainability Report GRI",
    category: 'slide',
    description: "Laporan keberlanjutan ESG berstandar GRI: reduksi emisi Scope 1-3, nihil kecelakaan kerja, dan audit independen.",
    icon: "Globe",
    badge: "15 Slide • Laporan ESG",
    author: "Vikram Malhotra",
    downloads: 2040,
    slides: [
      createCoverSlide('mkt_corp_e_s1', PALETTES.emeraldFintech, {
        kicker: "Sustainability & ESG Report",
        title: "Komitmen Lingkungan & Tata Kelola Korporat",
        subtitle: "Kinerja penurunan emisi karbon, program keselamatan kerja, dan tanggung jawab sosial warga",
        author: "Vikram Malhotra",
        institutionOrRole: "Kontributor Komunitas DesignFlow",
        badgeText: "15 Slide • Laporan ESG",
      }),
      createAgendaSlide('mkt_corp_e_s2', PALETTES.emeraldFintech, {
        title: 'Ikhtisar & Struktur Presentasi',
        items: [
          { number: '01', title: 'Tantangan & Peluang', desc: 'Analisis kondisi lapangan dan kebutuhan esensial.' },
          { number: '02', title: 'Solusi & Fitur Inti', desc: 'Pendekatan terpadu yang memecahkan masalah pengguna.' },
          { number: '03', title: 'Bukti Kinerja & Metrik', desc: 'Pencapaian terukur dan hasil pengujian lapangan.' },
          { number: '04', title: 'Rencana Kerja & Tanya Jawab', desc: 'Jadwal rilis, langkah selanjutnya, dan kontak tindak lanjut.' },
        ],
      }),
      createProblemSlide('mkt_corp_e_s3', PALETTES.emeraldFintech, {
        title: 'Tantangan Utama & Masalah Pengguna',
        leadText: 'Kebutuhan mendesak yang belum terlayani dengan solusi konvensional',
        cards: [
          { tag: 'Kendala 1', title: 'Inefisiensi Operasional', desc: 'Banyak waktu terbuang akibat alur kerja manual yang belum terintegrasi.', metric: 'Inefisiensi 65%' },
          { tag: 'Kendala 2', title: 'Biaya Pengeluaran Tinggi', desc: 'Sistem lama memerlukan biaya pemeliharaan besar tanpa hasil optimal.', metric: 'Biaya Tinggi' },
          { tag: 'Kendala 3', title: 'Pengalaman Pengguna Kaku', desc: 'Pengguna mengeluhkan antarmuka yang membingungkan dan lambat.', metric: 'Drop-off 42%' },
        ],
      }),
      createSolutionSlide('mkt_corp_e_s4', PALETTES.emeraldFintech, {
        title: 'Pilar Solusi & Keunggulan Inovasi',
        leadText: 'Arsitektur modern yang menghadirkan kepraktisan dan kecepatan',
        pillars: [
          { tag: 'Pilar 1', title: 'Otomasi Terintegrasi', desc: 'Menghilangkan tugas repetitif dengan otomatisasi alur kerja cerdas.', highlight: '100% Cepat' },
          { tag: 'Pilar 2', title: 'Antarmuka Intuitif', desc: 'Desain bersih dan modern yang nyaman digunakan oleh siapa saja.', highlight: 'Mudah Dipakai' },
          { tag: 'Pilar 3', title: 'Keandalan Skalabilitas', desc: 'Sistem siap berkembang mengikuti lonjakan kebutuhan pengguna.', highlight: 'Skalabilitas Tinggi' },
        ],
      }),
      createPipelineSlide('mkt_corp_e_s5', PALETTES.emeraldFintech, {
        title: 'Alur Proses & Arsitektur Kerja',
        steps: [
          { step: '1', title: 'Inisiasi & Masukan', desc: 'Pengumpulan data awal dari pengguna secara terstruktur.', techBadge: 'Input Layer' },
          { step: '2', title: 'Pemrosesan Cerdas', desc: 'Eksekusi alur kerja menggunakan logika algoritma mutakhir.', techBadge: 'Core Engine' },
          { step: '3', title: 'Validasi & Verifikasi', desc: 'Pengecekan kualitas untuk memastikan hasil akurat tanpa cacat.', techBadge: 'Quality Check' },
          { step: '4', title: 'Penyampaian Nilai', desc: 'Menghasilkan luaran nyata yang langsung dirasakan manfaatnya.', techBadge: 'Delivery' },
        ],
      }),
      createMetricsSlide('mkt_corp_e_s6', PALETTES.emeraldFintech, {
        title: 'Pencapaian Kunci & Metrik Kinerja',
        metrics: [
          { value: '3.8x', label: 'Peningkatan Kecepatan', trend: '+280% Efisiensi', desc: 'Mempersingkat waktu tunggu proses dari hari ke menit.' },
          { value: '99.2%', label: 'Tingkat Kepuasan Pengguna', trend: 'Sangat Puas', desc: 'Berdasarkan umpan balik langsung dari ratusan pengguna aktif.' },
          { value: '-45%', label: 'Penghematan Biaya', trend: 'Investasi Efisien', desc: 'Menekan pemborosan modal operasional secara konsisten.' },
        ],
      }),
      createComparisonSlide('mkt_corp_e_s7', PALETTES.emeraldFintech, {
        title: 'Perbandingan: Metode Lama vs Pendekatan Baru',
        leftTitle: 'Pendekatan Tradisional',
        leftPoints: ['Proses lambat dan memakan banyak waktu tenaga kerja.', 'Rentan terhadap kesalahan manusia (human error).', 'Biaya pemeliharaan yang terus meningkat dari waktu ke waktu.'],
        rightTitle: 'Solusi Modern Komunitas',
        rightPoints: ['Proses instan otomatis dengan akurasi terjamin tinggi.', 'Tampilan ramah pengguna yang mudah dipelajari seketika.', 'Penghematan biaya signifikan dengan fleksibilitas jangka panjang.'],
      }),
      createTimelineSlide('mkt_corp_e_s8', PALETTES.emeraldFintech, {
        title: 'Peta Jalan Pelaksanaan & Milestone',
        phases: [
          { phase: 'Tahap 1', period: 'Bulan 1', title: 'Persiapan & Pengujian Awal', deliverables: 'Uji purwarupa dan verifikasi spesifikasi kebutuhan.', status: 'Selesai' },
          { phase: 'Tahap 2', period: 'Bulan 2', title: 'Peluncuran Terbatas (Pilot)', deliverables: 'Penerapan pada kelompok pengguna pertama dengan pendampingan.', status: 'Berjalan' },
          { phase: 'Tahap 3', period: 'Bulan 3', title: 'Ekspansi Skala Penuh', deliverables: 'Peluncuran resmi ke seluruh ekosistem komunitas.', status: 'Direncanakan' },
        ],
      }),
      createTeamSlide('mkt_corp_e_s9', PALETTES.emeraldFintech, {
        title: 'Tim Kreator & Kontributor',
        members: [
          { name: "Vikram Malhotra", role: 'Lead Template Designer', background: 'Desainer berpengalaman dengan ribuan karya di marketplace.', tag: 'Kreator Utama' },
          { name: 'Riko Santoso', role: 'Technical Contributor', background: 'Spesialis optimalisasi tata letak kanvas dan tipografi.', tag: 'Kontributor' },
          { name: 'Sarah Jessica', role: 'UX Consultant', background: 'Konsultan kegunaan antarmuka pengguna bersertifikasi.', tag: 'Konsultan UX' },
        ],
      }),
      createQuoteSlide('mkt_corp_e_s10', PALETTES.emeraldFintech, {
        quote: 'Template ini dirancang untuk kemudahan adaptasi penuh. Pengguna cukup mengganti teks dan warna untuk mendapatkan presentasi kelas dunia.',
        author: "Vikram Malhotra",
        role: 'Desainer Komunitas',
        company: 'DesignFlow Community Marketplace',
        metricHighlight: 'Rating 4.9 ★ Terverifikasi',
      }),
      createWireframeSlide('mkt_corp_e_s11', PALETTES.emeraldFintech, {
        title: 'Demonstrasi Desain Antarmuka',
        screenTitle: 'App Dashboard',
        sidebarItems: ['Beranda', 'Analisis Data', 'Pengaturan Akun'],
        contentCards: [
          { title: 'Ringkasan Aktivitas Harian', subtitle: 'Statistik transaksi dan pertumbuhan pengguna real-time.', metric: '+34%' },
          { title: 'Status Integrasi Sistem', subtitle: 'Seluruh layanan terhubung aman dengan enkripsi data penuh.' },
        ],
      }),
      createFinancialSlide('mkt_corp_e_s12', PALETTES.emeraldFintech, {
        title: 'Proyeksi Pertumbuhan & Anggaran',
        cards: [
          { title: 'Estimasi Nilai Manfaat', mainStat: '$120k', subStat: 'Penghematan Tahunan', desc: 'Optimalisasi alur kerja memangkas biaya tidak perlu.' },
          { title: 'Tingkat Imbal Hasil', mainStat: '3.4x', subStat: 'ROI Positif', desc: 'Investasi kembali dalam waktu kurang dari 6 bulan pemakaian.' },
          { title: 'Efisiensi Waktu Kerja', mainStat: '14 Jam', subStat: 'Hemat per Karyawan/Minggu', desc: 'Memberi ruang bagi staf untuk fokus pada inovasi bernilai tinggi.' },
        ],
      }),
      createProblemSlide('mkt_corp_e_s13', PALETTES.emeraldFintech, {
        title: 'Manajemen Risiko & Keamanan',
        leadText: 'Langkah preventif untuk menjaga keandalan operasional setiap saat',
        cards: [
          { tag: 'Keamanan', title: 'Perlindungan Enkripsi Teruji', desc: 'Data terlindungi dengan standar enkripsi militer AES-256.', metric: 'AES-256' },
          { tag: 'Cadangan', title: 'Pencadangan Otomatis Cloud', desc: 'Pemulihan data instan jika terjadi gangguan tak terduga.', metric: 'Backup 100%' },
          { tag: 'Dukungan', title: 'Dukungan Komunitas 24/7', desc: 'Panduan lengkap dan forum bantuan pengguna yang aktif.', metric: 'Bantuan 24/7' },
        ],
      }),
      createSolutionSlide('mkt_corp_e_s14', PALETTES.emeraldFintech, {
        title: 'Rencana Pengembangan Versi Selanjutnya',
        leadText: 'Inovasi berkelanjutan yang akan dihadirkan dalam pembaruan berikutnya',
        pillars: [
          { tag: 'Fitur Baru', title: 'Modul Integrasi AI Cerdas', desc: 'Otomatisasi pengisian konten cerdas langsung di dalam slide.', highlight: 'AI-Powered' },
          { tag: 'Kolaborasi', title: 'Penyuntingan Bersama Real-Time', desc: 'Bekerja bersama rekan tim secara langsung di satu kanvas.', highlight: 'Live Collab' },
          { tag: 'Tema Luas', title: 'Koleksi 20 Palet Warna Baru', desc: 'Menyesuaikan tampilan dengan identitas merek dalam satu klik.', highlight: '20 Tema Siap Pakai' },
        ],
      }),
      createClosingSlide('mkt_corp_e_s15', PALETTES.emeraldFintech, {
        title: 'Terima Kasih Telah Menggunakan Template Ini',
        message: 'Dibuat dengan penuh dedikasi oleh kreator komunitas. Beri ulasan bintang lima dan bagikan kepada rekan Anda jika template ini bermanfaat.',
        contact: {
          email: 'creator@designflow-community.io',
          website: 'https://designflow.io/templates/' + "mkt_corp_esg_sustainability_gri",
        },
      })
    ],
  },
  {
    id: "mkt_corp_enterprise_risk_heatmap",
    name: "Enterprise Risk & Heatmap Matrix",
    category: 'slide',
    description: "Pemetaan matriks risiko korporat, indikator KRI, dan kesiapsiagaan kontinuitas operasional bisnis.",
    icon: "Shield",
    badge: "12 Slide • Manajemen Risiko",
    author: "Lucas Meyer",
    downloads: 1670,
    slides: [
      createCoverSlide('mkt_corp_e_s16', PALETTES.cleanMinimalDark, {
        kicker: "Enterprise Risk Management",
        title: "Pemetaan Profil Risiko & Kepatuhan Regulasi",
        subtitle: "Pengujian ketahanan stres likuiditas dan penguatan tiga lini pertahanan internal perusahaan",
        author: "Lucas Meyer",
        institutionOrRole: "Kontributor Komunitas DesignFlow",
        badgeText: "12 Slide • Manajemen Risiko",
      }),
      createAgendaSlide('mkt_corp_e_s17', PALETTES.cleanMinimalDark, {
        title: 'Ikhtisar & Struktur Presentasi',
        items: [
          { number: '01', title: 'Tantangan & Peluang', desc: 'Analisis kondisi lapangan dan kebutuhan esensial.' },
          { number: '02', title: 'Solusi & Fitur Inti', desc: 'Pendekatan terpadu yang memecahkan masalah pengguna.' },
          { number: '03', title: 'Bukti Kinerja & Metrik', desc: 'Pencapaian terukur dan hasil pengujian lapangan.' },
          { number: '04', title: 'Rencana Kerja & Tanya Jawab', desc: 'Jadwal rilis, langkah selanjutnya, dan kontak tindak lanjut.' },
        ],
      }),
      createProblemSlide('mkt_corp_e_s18', PALETTES.cleanMinimalDark, {
        title: 'Tantangan Utama & Masalah Pengguna',
        leadText: 'Kebutuhan mendesak yang belum terlayani dengan solusi konvensional',
        cards: [
          { tag: 'Kendala 1', title: 'Inefisiensi Operasional', desc: 'Banyak waktu terbuang akibat alur kerja manual yang belum terintegrasi.', metric: 'Inefisiensi 65%' },
          { tag: 'Kendala 2', title: 'Biaya Pengeluaran Tinggi', desc: 'Sistem lama memerlukan biaya pemeliharaan besar tanpa hasil optimal.', metric: 'Biaya Tinggi' },
          { tag: 'Kendala 3', title: 'Pengalaman Pengguna Kaku', desc: 'Pengguna mengeluhkan antarmuka yang membingungkan dan lambat.', metric: 'Drop-off 42%' },
        ],
      }),
      createSolutionSlide('mkt_corp_e_s19', PALETTES.cleanMinimalDark, {
        title: 'Pilar Solusi & Keunggulan Inovasi',
        leadText: 'Arsitektur modern yang menghadirkan kepraktisan dan kecepatan',
        pillars: [
          { tag: 'Pilar 1', title: 'Otomasi Terintegrasi', desc: 'Menghilangkan tugas repetitif dengan otomatisasi alur kerja cerdas.', highlight: '100% Cepat' },
          { tag: 'Pilar 2', title: 'Antarmuka Intuitif', desc: 'Desain bersih dan modern yang nyaman digunakan oleh siapa saja.', highlight: 'Mudah Dipakai' },
          { tag: 'Pilar 3', title: 'Keandalan Skalabilitas', desc: 'Sistem siap berkembang mengikuti lonjakan kebutuhan pengguna.', highlight: 'Skalabilitas Tinggi' },
        ],
      }),
      createPipelineSlide('mkt_corp_e_s20', PALETTES.cleanMinimalDark, {
        title: 'Alur Proses & Arsitektur Kerja',
        steps: [
          { step: '1', title: 'Inisiasi & Masukan', desc: 'Pengumpulan data awal dari pengguna secara terstruktur.', techBadge: 'Input Layer' },
          { step: '2', title: 'Pemrosesan Cerdas', desc: 'Eksekusi alur kerja menggunakan logika algoritma mutakhir.', techBadge: 'Core Engine' },
          { step: '3', title: 'Validasi & Verifikasi', desc: 'Pengecekan kualitas untuk memastikan hasil akurat tanpa cacat.', techBadge: 'Quality Check' },
          { step: '4', title: 'Penyampaian Nilai', desc: 'Menghasilkan luaran nyata yang langsung dirasakan manfaatnya.', techBadge: 'Delivery' },
        ],
      }),
      createMetricsSlide('mkt_corp_e_s21', PALETTES.cleanMinimalDark, {
        title: 'Pencapaian Kunci & Metrik Kinerja',
        metrics: [
          { value: '3.8x', label: 'Peningkatan Kecepatan', trend: '+280% Efisiensi', desc: 'Mempersingkat waktu tunggu proses dari hari ke menit.' },
          { value: '99.2%', label: 'Tingkat Kepuasan Pengguna', trend: 'Sangat Puas', desc: 'Berdasarkan umpan balik langsung dari ratusan pengguna aktif.' },
          { value: '-45%', label: 'Penghematan Biaya', trend: 'Investasi Efisien', desc: 'Menekan pemborosan modal operasional secara konsisten.' },
        ],
      }),
      createComparisonSlide('mkt_corp_e_s22', PALETTES.cleanMinimalDark, {
        title: 'Perbandingan: Metode Lama vs Pendekatan Baru',
        leftTitle: 'Pendekatan Tradisional',
        leftPoints: ['Proses lambat dan memakan banyak waktu tenaga kerja.', 'Rentan terhadap kesalahan manusia (human error).', 'Biaya pemeliharaan yang terus meningkat dari waktu ke waktu.'],
        rightTitle: 'Solusi Modern Komunitas',
        rightPoints: ['Proses instan otomatis dengan akurasi terjamin tinggi.', 'Tampilan ramah pengguna yang mudah dipelajari seketika.', 'Penghematan biaya signifikan dengan fleksibilitas jangka panjang.'],
      }),
      createTimelineSlide('mkt_corp_e_s23', PALETTES.cleanMinimalDark, {
        title: 'Peta Jalan Pelaksanaan & Milestone',
        phases: [
          { phase: 'Tahap 1', period: 'Bulan 1', title: 'Persiapan & Pengujian Awal', deliverables: 'Uji purwarupa dan verifikasi spesifikasi kebutuhan.', status: 'Selesai' },
          { phase: 'Tahap 2', period: 'Bulan 2', title: 'Peluncuran Terbatas (Pilot)', deliverables: 'Penerapan pada kelompok pengguna pertama dengan pendampingan.', status: 'Berjalan' },
          { phase: 'Tahap 3', period: 'Bulan 3', title: 'Ekspansi Skala Penuh', deliverables: 'Peluncuran resmi ke seluruh ekosistem komunitas.', status: 'Direncanakan' },
        ],
      }),
      createTeamSlide('mkt_corp_e_s24', PALETTES.cleanMinimalDark, {
        title: 'Tim Kreator & Kontributor',
        members: [
          { name: "Lucas Meyer", role: 'Lead Template Designer', background: 'Desainer berpengalaman dengan ribuan karya di marketplace.', tag: 'Kreator Utama' },
          { name: 'Riko Santoso', role: 'Technical Contributor', background: 'Spesialis optimalisasi tata letak kanvas dan tipografi.', tag: 'Kontributor' },
          { name: 'Sarah Jessica', role: 'UX Consultant', background: 'Konsultan kegunaan antarmuka pengguna bersertifikasi.', tag: 'Konsultan UX' },
        ],
      }),
      createQuoteSlide('mkt_corp_e_s25', PALETTES.cleanMinimalDark, {
        quote: 'Template ini dirancang untuk kemudahan adaptasi penuh. Pengguna cukup mengganti teks dan warna untuk mendapatkan presentasi kelas dunia.',
        author: "Lucas Meyer",
        role: 'Desainer Komunitas',
        company: 'DesignFlow Community Marketplace',
        metricHighlight: 'Rating 4.9 ★ Terverifikasi',
      }),
      createWireframeSlide('mkt_corp_e_s26', PALETTES.cleanMinimalDark, {
        title: 'Demonstrasi Desain Antarmuka',
        screenTitle: 'App Dashboard',
        sidebarItems: ['Beranda', 'Analisis Data', 'Pengaturan Akun'],
        contentCards: [
          { title: 'Ringkasan Aktivitas Harian', subtitle: 'Statistik transaksi dan pertumbuhan pengguna real-time.', metric: '+34%' },
          { title: 'Status Integrasi Sistem', subtitle: 'Seluruh layanan terhubung aman dengan enkripsi data penuh.' },
        ],
      }),
      createFinancialSlide('mkt_corp_e_s27', PALETTES.cleanMinimalDark, {
        title: 'Proyeksi Pertumbuhan & Anggaran',
        cards: [
          { title: 'Estimasi Nilai Manfaat', mainStat: '$120k', subStat: 'Penghematan Tahunan', desc: 'Optimalisasi alur kerja memangkas biaya tidak perlu.' },
          { title: 'Tingkat Imbal Hasil', mainStat: '3.4x', subStat: 'ROI Positif', desc: 'Investasi kembali dalam waktu kurang dari 6 bulan pemakaian.' },
          { title: 'Efisiensi Waktu Kerja', mainStat: '14 Jam', subStat: 'Hemat per Karyawan/Minggu', desc: 'Memberi ruang bagi staf untuk fokus pada inovasi bernilai tinggi.' },
        ],
      }),
      createClosingSlide('mkt_corp_e_s28', PALETTES.cleanMinimalDark, {
        title: 'Terima Kasih Telah Menggunakan Template Ini',
        message: 'Dibuat dengan penuh dedikasi oleh kreator komunitas. Beri ulasan bintang lima dan bagikan kepada rekan Anda jika template ini bermanfaat.',
        contact: {
          email: 'creator@designflow-community.io',
          website: 'https://designflow.io/templates/' + "mkt_corp_enterprise_risk_heatmap",
        },
      })
    ],
  },
  {
    id: "mkt_corp_annual_sales_kickoff",
    name: "Annual Sales Kickoff SKO Summit",
    category: 'slide',
    description: "Deck konferensi penjualan tahunan: pengumuman pemenang kuota, skema insentif baru, dan target kuota nasional.",
    icon: "Award",
    badge: "18 Slide • Sales Kickoff",
    author: "Isabella Rossi",
    downloads: 2290,
    slides: [
      createCoverSlide('mkt_corp_a_s21', PALETTES.cyberDark, {
        kicker: "Annual Sales Kickoff Conference",
        title: "Menembus Batas Kuota & Memimpin Pasar",
        subtitle: "Strategi penjualan berbasis nilai tambah, insentif akselerator tim, dan produk unggulan baru",
        author: "Isabella Rossi",
        institutionOrRole: "Kontributor Komunitas DesignFlow",
        badgeText: "18 Slide • Sales Kickoff",
      }),
      createAgendaSlide('mkt_corp_a_s22', PALETTES.cyberDark, {
        title: 'Ikhtisar & Struktur Presentasi',
        items: [
          { number: '01', title: 'Tantangan & Peluang', desc: 'Analisis kondisi lapangan dan kebutuhan esensial.' },
          { number: '02', title: 'Solusi & Fitur Inti', desc: 'Pendekatan terpadu yang memecahkan masalah pengguna.' },
          { number: '03', title: 'Bukti Kinerja & Metrik', desc: 'Pencapaian terukur dan hasil pengujian lapangan.' },
          { number: '04', title: 'Rencana Kerja & Tanya Jawab', desc: 'Jadwal rilis, langkah selanjutnya, dan kontak tindak lanjut.' },
        ],
      }),
      createProblemSlide('mkt_corp_a_s23', PALETTES.cyberDark, {
        title: 'Tantangan Utama & Masalah Pengguna',
        leadText: 'Kebutuhan mendesak yang belum terlayani dengan solusi konvensional',
        cards: [
          { tag: 'Kendala 1', title: 'Inefisiensi Operasional', desc: 'Banyak waktu terbuang akibat alur kerja manual yang belum terintegrasi.', metric: 'Inefisiensi 65%' },
          { tag: 'Kendala 2', title: 'Biaya Pengeluaran Tinggi', desc: 'Sistem lama memerlukan biaya pemeliharaan besar tanpa hasil optimal.', metric: 'Biaya Tinggi' },
          { tag: 'Kendala 3', title: 'Pengalaman Pengguna Kaku', desc: 'Pengguna mengeluhkan antarmuka yang membingungkan dan lambat.', metric: 'Drop-off 42%' },
        ],
      }),
      createSolutionSlide('mkt_corp_a_s24', PALETTES.cyberDark, {
        title: 'Pilar Solusi & Keunggulan Inovasi',
        leadText: 'Arsitektur modern yang menghadirkan kepraktisan dan kecepatan',
        pillars: [
          { tag: 'Pilar 1', title: 'Otomasi Terintegrasi', desc: 'Menghilangkan tugas repetitif dengan otomatisasi alur kerja cerdas.', highlight: '100% Cepat' },
          { tag: 'Pilar 2', title: 'Antarmuka Intuitif', desc: 'Desain bersih dan modern yang nyaman digunakan oleh siapa saja.', highlight: 'Mudah Dipakai' },
          { tag: 'Pilar 3', title: 'Keandalan Skalabilitas', desc: 'Sistem siap berkembang mengikuti lonjakan kebutuhan pengguna.', highlight: 'Skalabilitas Tinggi' },
        ],
      }),
      createPipelineSlide('mkt_corp_a_s25', PALETTES.cyberDark, {
        title: 'Alur Proses & Arsitektur Kerja',
        steps: [
          { step: '1', title: 'Inisiasi & Masukan', desc: 'Pengumpulan data awal dari pengguna secara terstruktur.', techBadge: 'Input Layer' },
          { step: '2', title: 'Pemrosesan Cerdas', desc: 'Eksekusi alur kerja menggunakan logika algoritma mutakhir.', techBadge: 'Core Engine' },
          { step: '3', title: 'Validasi & Verifikasi', desc: 'Pengecekan kualitas untuk memastikan hasil akurat tanpa cacat.', techBadge: 'Quality Check' },
          { step: '4', title: 'Penyampaian Nilai', desc: 'Menghasilkan luaran nyata yang langsung dirasakan manfaatnya.', techBadge: 'Delivery' },
        ],
      }),
      createMetricsSlide('mkt_corp_a_s26', PALETTES.cyberDark, {
        title: 'Pencapaian Kunci & Metrik Kinerja',
        metrics: [
          { value: '3.8x', label: 'Peningkatan Kecepatan', trend: '+280% Efisiensi', desc: 'Mempersingkat waktu tunggu proses dari hari ke menit.' },
          { value: '99.2%', label: 'Tingkat Kepuasan Pengguna', trend: 'Sangat Puas', desc: 'Berdasarkan umpan balik langsung dari ratusan pengguna aktif.' },
          { value: '-45%', label: 'Penghematan Biaya', trend: 'Investasi Efisien', desc: 'Menekan pemborosan modal operasional secara konsisten.' },
        ],
      }),
      createComparisonSlide('mkt_corp_a_s27', PALETTES.cyberDark, {
        title: 'Perbandingan: Metode Lama vs Pendekatan Baru',
        leftTitle: 'Pendekatan Tradisional',
        leftPoints: ['Proses lambat dan memakan banyak waktu tenaga kerja.', 'Rentan terhadap kesalahan manusia (human error).', 'Biaya pemeliharaan yang terus meningkat dari waktu ke waktu.'],
        rightTitle: 'Solusi Modern Komunitas',
        rightPoints: ['Proses instan otomatis dengan akurasi terjamin tinggi.', 'Tampilan ramah pengguna yang mudah dipelajari seketika.', 'Penghematan biaya signifikan dengan fleksibilitas jangka panjang.'],
      }),
      createTimelineSlide('mkt_corp_a_s28', PALETTES.cyberDark, {
        title: 'Peta Jalan Pelaksanaan & Milestone',
        phases: [
          { phase: 'Tahap 1', period: 'Bulan 1', title: 'Persiapan & Pengujian Awal', deliverables: 'Uji purwarupa dan verifikasi spesifikasi kebutuhan.', status: 'Selesai' },
          { phase: 'Tahap 2', period: 'Bulan 2', title: 'Peluncuran Terbatas (Pilot)', deliverables: 'Penerapan pada kelompok pengguna pertama dengan pendampingan.', status: 'Berjalan' },
          { phase: 'Tahap 3', period: 'Bulan 3', title: 'Ekspansi Skala Penuh', deliverables: 'Peluncuran resmi ke seluruh ekosistem komunitas.', status: 'Direncanakan' },
        ],
      }),
      createTeamSlide('mkt_corp_a_s29', PALETTES.cyberDark, {
        title: 'Tim Kreator & Kontributor',
        members: [
          { name: "Isabella Rossi", role: 'Lead Template Designer', background: 'Desainer berpengalaman dengan ribuan karya di marketplace.', tag: 'Kreator Utama' },
          { name: 'Riko Santoso', role: 'Technical Contributor', background: 'Spesialis optimalisasi tata letak kanvas dan tipografi.', tag: 'Kontributor' },
          { name: 'Sarah Jessica', role: 'UX Consultant', background: 'Konsultan kegunaan antarmuka pengguna bersertifikasi.', tag: 'Konsultan UX' },
        ],
      }),
      createQuoteSlide('mkt_corp_a_s30', PALETTES.cyberDark, {
        quote: 'Template ini dirancang untuk kemudahan adaptasi penuh. Pengguna cukup mengganti teks dan warna untuk mendapatkan presentasi kelas dunia.',
        author: "Isabella Rossi",
        role: 'Desainer Komunitas',
        company: 'DesignFlow Community Marketplace',
        metricHighlight: 'Rating 4.9 ★ Terverifikasi',
      }),
      createWireframeSlide('mkt_corp_a_s31', PALETTES.cyberDark, {
        title: 'Demonstrasi Desain Antarmuka',
        screenTitle: 'App Dashboard',
        sidebarItems: ['Beranda', 'Analisis Data', 'Pengaturan Akun'],
        contentCards: [
          { title: 'Ringkasan Aktivitas Harian', subtitle: 'Statistik transaksi dan pertumbuhan pengguna real-time.', metric: '+34%' },
          { title: 'Status Integrasi Sistem', subtitle: 'Seluruh layanan terhubung aman dengan enkripsi data penuh.' },
        ],
      }),
      createFinancialSlide('mkt_corp_a_s32', PALETTES.cyberDark, {
        title: 'Proyeksi Pertumbuhan & Anggaran',
        cards: [
          { title: 'Estimasi Nilai Manfaat', mainStat: '$120k', subStat: 'Penghematan Tahunan', desc: 'Optimalisasi alur kerja memangkas biaya tidak perlu.' },
          { title: 'Tingkat Imbal Hasil', mainStat: '3.4x', subStat: 'ROI Positif', desc: 'Investasi kembali dalam waktu kurang dari 6 bulan pemakaian.' },
          { title: 'Efisiensi Waktu Kerja', mainStat: '14 Jam', subStat: 'Hemat per Karyawan/Minggu', desc: 'Memberi ruang bagi staf untuk fokus pada inovasi bernilai tinggi.' },
        ],
      }),
      createProblemSlide('mkt_corp_a_s33', PALETTES.cyberDark, {
        title: 'Manajemen Risiko & Keamanan',
        leadText: 'Langkah preventif untuk menjaga keandalan operasional setiap saat',
        cards: [
          { tag: 'Keamanan', title: 'Perlindungan Enkripsi Teruji', desc: 'Data terlindungi dengan standar enkripsi militer AES-256.', metric: 'AES-256' },
          { tag: 'Cadangan', title: 'Pencadangan Otomatis Cloud', desc: 'Pemulihan data instan jika terjadi gangguan tak terduga.', metric: 'Backup 100%' },
          { tag: 'Dukungan', title: 'Dukungan Komunitas 24/7', desc: 'Panduan lengkap dan forum bantuan pengguna yang aktif.', metric: 'Bantuan 24/7' },
        ],
      }),
      createSolutionSlide('mkt_corp_a_s34', PALETTES.cyberDark, {
        title: 'Rencana Pengembangan Versi Selanjutnya',
        leadText: 'Inovasi berkelanjutan yang akan dihadirkan dalam pembaruan berikutnya',
        pillars: [
          { tag: 'Fitur Baru', title: 'Modul Integrasi AI Cerdas', desc: 'Otomatisasi pengisian konten cerdas langsung di dalam slide.', highlight: 'AI-Powered' },
          { tag: 'Kolaborasi', title: 'Penyuntingan Bersama Real-Time', desc: 'Bekerja bersama rekan tim secara langsung di satu kanvas.', highlight: 'Live Collab' },
          { tag: 'Tema Luas', title: 'Koleksi 20 Palet Warna Baru', desc: 'Menyesuaikan tampilan dengan identitas merek dalam satu klik.', highlight: '20 Tema Siap Pakai' },
        ],
      }),
      createMetricsSlide('mkt_corp_a_s35', PALETTES.cyberDark, {
        title: 'Evaluasi Dampak Menyeluruh',
        metrics: [
          { value: '100%', label: 'Kesesuaian Standar Desain', trend: 'Presisi', desc: 'Seluruh komponen proporsional dan responsif di semua resolusi layar.' },
          { value: '4.9/5', label: 'Skor Penilaian Komunitas', trend: 'Rekomendasi Utama', desc: 'Berdasarkan ulasan ratusan pengguna yang telah mengunduh.' },
          { value: '0 Error', label: 'Bebas Kendala Teknis', trend: 'Kualitas Teruji', desc: 'Telah melalui proses kurasi ketat sebelum dipublikasikan.' },
        ],
      }),
      createPipelineSlide('mkt_corp_a_s36', PALETTES.cyberDark, {
        title: 'Standar Prosedur Pemeliharaan',
        steps: [
          { step: 'A', title: 'Pemeriksaan Rutin', desc: 'Audit berkala untuk memastikan seluruh link aset tetap aktif.', techBadge: 'Audit Bulanan' },
          { step: 'B', title: 'Pembaruan Komponen', desc: 'Penyempurnaan elemen grafis mengikuti tren desain terkini.', techBadge: 'Update Rutin' },
          { step: 'C', title: 'Respons Komunitas', desc: 'Menampung saran perbaikan dari para pengguna setia.', techBadge: 'User Feedback' },
          { step: 'D', title: 'Rilis Pembaruan', desc: 'Penerbitan versi baru secara otomatis ke seluruh pengunduh.', techBadge: 'Auto-Update' },
        ],
      }),
      createClosingSlide('mkt_corp_a_s37', PALETTES.cyberDark, {
        title: 'Terima Kasih Telah Menggunakan Template Ini',
        message: 'Dibuat dengan penuh dedikasi oleh kreator komunitas. Beri ulasan bintang lima dan bagikan kepada rekan Anda jika template ini bermanfaat.',
        contact: {
          email: 'creator@designflow-community.io',
          website: 'https://designflow.io/templates/' + "mkt_corp_annual_sales_kickoff",
        },
      })
    ],
  },
  {
    id: "mkt_corp_credentials_portfolio",
    name: "Corporate Profile & Client Showcase",
    category: 'slide',
    description: "Profil korporasi resmi elegan: sejarah perjalanan, sertifikasi mutu ISO, dan daftar mitra klien terkemuka.",
    icon: "Building",
    badge: "10 Slide • Profil Perusahaan",
    author: "Nathan Clark",
    downloads: 1780,
    slides: [
      createCoverSlide('mkt_corp_c_s1', PALETTES.editorialLight, {
        kicker: "Official Corporate Profile",
        title: "Mitra Terpercaya Pembangunan Infrastruktur",
        subtitle: "Penyedia solusi rekayasa terpadu, manufaktur presisi, dan komitmen mutu tanpa kompromi",
        author: "Nathan Clark",
        institutionOrRole: "Kontributor Komunitas DesignFlow",
        badgeText: "10 Slide • Profil Perusahaan",
      }),
      createAgendaSlide('mkt_corp_c_s2', PALETTES.editorialLight, {
        title: 'Ikhtisar & Struktur Presentasi',
        items: [
          { number: '01', title: 'Tantangan & Peluang', desc: 'Analisis kondisi lapangan dan kebutuhan esensial.' },
          { number: '02', title: 'Solusi & Fitur Inti', desc: 'Pendekatan terpadu yang memecahkan masalah pengguna.' },
          { number: '03', title: 'Bukti Kinerja & Metrik', desc: 'Pencapaian terukur dan hasil pengujian lapangan.' },
          { number: '04', title: 'Rencana Kerja & Tanya Jawab', desc: 'Jadwal rilis, langkah selanjutnya, dan kontak tindak lanjut.' },
        ],
      }),
      createProblemSlide('mkt_corp_c_s3', PALETTES.editorialLight, {
        title: 'Tantangan Utama & Masalah Pengguna',
        leadText: 'Kebutuhan mendesak yang belum terlayani dengan solusi konvensional',
        cards: [
          { tag: 'Kendala 1', title: 'Inefisiensi Operasional', desc: 'Banyak waktu terbuang akibat alur kerja manual yang belum terintegrasi.', metric: 'Inefisiensi 65%' },
          { tag: 'Kendala 2', title: 'Biaya Pengeluaran Tinggi', desc: 'Sistem lama memerlukan biaya pemeliharaan besar tanpa hasil optimal.', metric: 'Biaya Tinggi' },
          { tag: 'Kendala 3', title: 'Pengalaman Pengguna Kaku', desc: 'Pengguna mengeluhkan antarmuka yang membingungkan dan lambat.', metric: 'Drop-off 42%' },
        ],
      }),
      createSolutionSlide('mkt_corp_c_s4', PALETTES.editorialLight, {
        title: 'Pilar Solusi & Keunggulan Inovasi',
        leadText: 'Arsitektur modern yang menghadirkan kepraktisan dan kecepatan',
        pillars: [
          { tag: 'Pilar 1', title: 'Otomasi Terintegrasi', desc: 'Menghilangkan tugas repetitif dengan otomatisasi alur kerja cerdas.', highlight: '100% Cepat' },
          { tag: 'Pilar 2', title: 'Antarmuka Intuitif', desc: 'Desain bersih dan modern yang nyaman digunakan oleh siapa saja.', highlight: 'Mudah Dipakai' },
          { tag: 'Pilar 3', title: 'Keandalan Skalabilitas', desc: 'Sistem siap berkembang mengikuti lonjakan kebutuhan pengguna.', highlight: 'Skalabilitas Tinggi' },
        ],
      }),
      createPipelineSlide('mkt_corp_c_s5', PALETTES.editorialLight, {
        title: 'Alur Proses & Arsitektur Kerja',
        steps: [
          { step: '1', title: 'Inisiasi & Masukan', desc: 'Pengumpulan data awal dari pengguna secara terstruktur.', techBadge: 'Input Layer' },
          { step: '2', title: 'Pemrosesan Cerdas', desc: 'Eksekusi alur kerja menggunakan logika algoritma mutakhir.', techBadge: 'Core Engine' },
          { step: '3', title: 'Validasi & Verifikasi', desc: 'Pengecekan kualitas untuk memastikan hasil akurat tanpa cacat.', techBadge: 'Quality Check' },
          { step: '4', title: 'Penyampaian Nilai', desc: 'Menghasilkan luaran nyata yang langsung dirasakan manfaatnya.', techBadge: 'Delivery' },
        ],
      }),
      createMetricsSlide('mkt_corp_c_s6', PALETTES.editorialLight, {
        title: 'Pencapaian Kunci & Metrik Kinerja',
        metrics: [
          { value: '3.8x', label: 'Peningkatan Kecepatan', trend: '+280% Efisiensi', desc: 'Mempersingkat waktu tunggu proses dari hari ke menit.' },
          { value: '99.2%', label: 'Tingkat Kepuasan Pengguna', trend: 'Sangat Puas', desc: 'Berdasarkan umpan balik langsung dari ratusan pengguna aktif.' },
          { value: '-45%', label: 'Penghematan Biaya', trend: 'Investasi Efisien', desc: 'Menekan pemborosan modal operasional secara konsisten.' },
        ],
      }),
      createComparisonSlide('mkt_corp_c_s7', PALETTES.editorialLight, {
        title: 'Perbandingan: Metode Lama vs Pendekatan Baru',
        leftTitle: 'Pendekatan Tradisional',
        leftPoints: ['Proses lambat dan memakan banyak waktu tenaga kerja.', 'Rentan terhadap kesalahan manusia (human error).', 'Biaya pemeliharaan yang terus meningkat dari waktu ke waktu.'],
        rightTitle: 'Solusi Modern Komunitas',
        rightPoints: ['Proses instan otomatis dengan akurasi terjamin tinggi.', 'Tampilan ramah pengguna yang mudah dipelajari seketika.', 'Penghematan biaya signifikan dengan fleksibilitas jangka panjang.'],
      }),
      createTimelineSlide('mkt_corp_c_s8', PALETTES.editorialLight, {
        title: 'Peta Jalan Pelaksanaan & Milestone',
        phases: [
          { phase: 'Tahap 1', period: 'Bulan 1', title: 'Persiapan & Pengujian Awal', deliverables: 'Uji purwarupa dan verifikasi spesifikasi kebutuhan.', status: 'Selesai' },
          { phase: 'Tahap 2', period: 'Bulan 2', title: 'Peluncuran Terbatas (Pilot)', deliverables: 'Penerapan pada kelompok pengguna pertama dengan pendampingan.', status: 'Berjalan' },
          { phase: 'Tahap 3', period: 'Bulan 3', title: 'Ekspansi Skala Penuh', deliverables: 'Peluncuran resmi ke seluruh ekosistem komunitas.', status: 'Direncanakan' },
        ],
      }),
      createTeamSlide('mkt_corp_c_s9', PALETTES.editorialLight, {
        title: 'Tim Kreator & Kontributor',
        members: [
          { name: "Nathan Clark", role: 'Lead Template Designer', background: 'Desainer berpengalaman dengan ribuan karya di marketplace.', tag: 'Kreator Utama' },
          { name: 'Riko Santoso', role: 'Technical Contributor', background: 'Spesialis optimalisasi tata letak kanvas dan tipografi.', tag: 'Kontributor' },
          { name: 'Sarah Jessica', role: 'UX Consultant', background: 'Konsultan kegunaan antarmuka pengguna bersertifikasi.', tag: 'Konsultan UX' },
        ],
      }),
      createQuoteSlide('mkt_corp_c_s10', PALETTES.editorialLight, {
        quote: 'Template ini dirancang untuk kemudahan adaptasi penuh. Pengguna cukup mengganti teks dan warna untuk mendapatkan presentasi kelas dunia.',
        author: "Nathan Clark",
        role: 'Desainer Komunitas',
        company: 'DesignFlow Community Marketplace',
        metricHighlight: 'Rating 4.9 ★ Terverifikasi',
      }),
      createClosingSlide('mkt_corp_c_s11', PALETTES.editorialLight, {
        title: 'Terima Kasih Telah Menggunakan Template Ini',
        message: 'Dibuat dengan penuh dedikasi oleh kreator komunitas. Beri ulasan bintang lima dan bagikan kepada rekan Anda jika template ini bermanfaat.',
        contact: {
          email: 'creator@designflow-community.io',
          website: 'https://designflow.io/templates/' + "mkt_corp_credentials_portfolio",
        },
      })
    ],
  },
  {
    id: "mkt_corp_crisis_contingency_pr",
    name: "Crisis Response & Contingency Plan",
    category: 'slide',
    description: "Protokol kesiapsiagaan krisis korporasi: aktivasi war room 15 menit, juru bicara tunggal, dan pemulihan reputasi.",
    icon: "AlertCircle",
    badge: "8 Slide • Manajemen Krisis",
    author: "Henrik Lindqvist",
    downloads: 880,
    slides: [
      createCoverSlide('mkt_corp_c_s12', PALETTES.academicBurgundy, {
        kicker: "Business Continuity Crisis Plan",
        title: "Protokol Tanggap Darurat & Komunikasi Krisis",
        subtitle: "Pedoman standar penanganan insiden operasional, perlindungan reputasi, dan tanggung jawab publik",
        author: "Henrik Lindqvist",
        institutionOrRole: "Kontributor Komunitas DesignFlow",
        badgeText: "8 Slide • Manajemen Krisis",
      }),
      createAgendaSlide('mkt_corp_c_s13', PALETTES.academicBurgundy, {
        title: 'Ikhtisar & Struktur Presentasi',
        items: [
          { number: '01', title: 'Tantangan & Peluang', desc: 'Analisis kondisi lapangan dan kebutuhan esensial.' },
          { number: '02', title: 'Solusi & Fitur Inti', desc: 'Pendekatan terpadu yang memecahkan masalah pengguna.' },
          { number: '03', title: 'Bukti Kinerja & Metrik', desc: 'Pencapaian terukur dan hasil pengujian lapangan.' },
          { number: '04', title: 'Rencana Kerja & Tanya Jawab', desc: 'Jadwal rilis, langkah selanjutnya, dan kontak tindak lanjut.' },
        ],
      }),
      createProblemSlide('mkt_corp_c_s14', PALETTES.academicBurgundy, {
        title: 'Tantangan Utama & Masalah Pengguna',
        leadText: 'Kebutuhan mendesak yang belum terlayani dengan solusi konvensional',
        cards: [
          { tag: 'Kendala 1', title: 'Inefisiensi Operasional', desc: 'Banyak waktu terbuang akibat alur kerja manual yang belum terintegrasi.', metric: 'Inefisiensi 65%' },
          { tag: 'Kendala 2', title: 'Biaya Pengeluaran Tinggi', desc: 'Sistem lama memerlukan biaya pemeliharaan besar tanpa hasil optimal.', metric: 'Biaya Tinggi' },
          { tag: 'Kendala 3', title: 'Pengalaman Pengguna Kaku', desc: 'Pengguna mengeluhkan antarmuka yang membingungkan dan lambat.', metric: 'Drop-off 42%' },
        ],
      }),
      createSolutionSlide('mkt_corp_c_s15', PALETTES.academicBurgundy, {
        title: 'Pilar Solusi & Keunggulan Inovasi',
        leadText: 'Arsitektur modern yang menghadirkan kepraktisan dan kecepatan',
        pillars: [
          { tag: 'Pilar 1', title: 'Otomasi Terintegrasi', desc: 'Menghilangkan tugas repetitif dengan otomatisasi alur kerja cerdas.', highlight: '100% Cepat' },
          { tag: 'Pilar 2', title: 'Antarmuka Intuitif', desc: 'Desain bersih dan modern yang nyaman digunakan oleh siapa saja.', highlight: 'Mudah Dipakai' },
          { tag: 'Pilar 3', title: 'Keandalan Skalabilitas', desc: 'Sistem siap berkembang mengikuti lonjakan kebutuhan pengguna.', highlight: 'Skalabilitas Tinggi' },
        ],
      }),
      createPipelineSlide('mkt_corp_c_s16', PALETTES.academicBurgundy, {
        title: 'Alur Proses & Arsitektur Kerja',
        steps: [
          { step: '1', title: 'Inisiasi & Masukan', desc: 'Pengumpulan data awal dari pengguna secara terstruktur.', techBadge: 'Input Layer' },
          { step: '2', title: 'Pemrosesan Cerdas', desc: 'Eksekusi alur kerja menggunakan logika algoritma mutakhir.', techBadge: 'Core Engine' },
          { step: '3', title: 'Validasi & Verifikasi', desc: 'Pengecekan kualitas untuk memastikan hasil akurat tanpa cacat.', techBadge: 'Quality Check' },
          { step: '4', title: 'Penyampaian Nilai', desc: 'Menghasilkan luaran nyata yang langsung dirasakan manfaatnya.', techBadge: 'Delivery' },
        ],
      }),
      createMetricsSlide('mkt_corp_c_s17', PALETTES.academicBurgundy, {
        title: 'Pencapaian Kunci & Metrik Kinerja',
        metrics: [
          { value: '3.8x', label: 'Peningkatan Kecepatan', trend: '+280% Efisiensi', desc: 'Mempersingkat waktu tunggu proses dari hari ke menit.' },
          { value: '99.2%', label: 'Tingkat Kepuasan Pengguna', trend: 'Sangat Puas', desc: 'Berdasarkan umpan balik langsung dari ratusan pengguna aktif.' },
          { value: '-45%', label: 'Penghematan Biaya', trend: 'Investasi Efisien', desc: 'Menekan pemborosan modal operasional secara konsisten.' },
        ],
      }),
      createComparisonSlide('mkt_corp_c_s18', PALETTES.academicBurgundy, {
        title: 'Perbandingan: Metode Lama vs Pendekatan Baru',
        leftTitle: 'Pendekatan Tradisional',
        leftPoints: ['Proses lambat dan memakan banyak waktu tenaga kerja.', 'Rentan terhadap kesalahan manusia (human error).', 'Biaya pemeliharaan yang terus meningkat dari waktu ke waktu.'],
        rightTitle: 'Solusi Modern Komunitas',
        rightPoints: ['Proses instan otomatis dengan akurasi terjamin tinggi.', 'Tampilan ramah pengguna yang mudah dipelajari seketika.', 'Penghematan biaya signifikan dengan fleksibilitas jangka panjang.'],
      }),
      createTimelineSlide('mkt_corp_c_s19', PALETTES.academicBurgundy, {
        title: 'Peta Jalan Pelaksanaan & Milestone',
        phases: [
          { phase: 'Tahap 1', period: 'Bulan 1', title: 'Persiapan & Pengujian Awal', deliverables: 'Uji purwarupa dan verifikasi spesifikasi kebutuhan.', status: 'Selesai' },
          { phase: 'Tahap 2', period: 'Bulan 2', title: 'Peluncuran Terbatas (Pilot)', deliverables: 'Penerapan pada kelompok pengguna pertama dengan pendampingan.', status: 'Berjalan' },
          { phase: 'Tahap 3', period: 'Bulan 3', title: 'Ekspansi Skala Penuh', deliverables: 'Peluncuran resmi ke seluruh ekosistem komunitas.', status: 'Direncanakan' },
        ],
      }),
      createClosingSlide('mkt_corp_c_s20', PALETTES.academicBurgundy, {
        title: 'Terima Kasih Telah Menggunakan Template Ini',
        message: 'Dibuat dengan penuh dedikasi oleh kreator komunitas. Beri ulasan bintang lima dan bagikan kepada rekan Anda jika template ini bermanfaat.',
        contact: {
          email: 'creator@designflow-community.io',
          website: 'https://designflow.io/templates/' + "mkt_corp_crisis_contingency_pr",
        },
      })
    ],
  }
];
