import { TemplateDefinition } from '../types';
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
} from '../../templateBuilder';

const p = PALETTES.midnightPurple;

export const designSystemSpec16: TemplateDefinition = {
  id: "uiux_design_system_16",
  name: "Design System & UI Component Specification (16 Slide)",
  category: "uiux",
  description: "Dokumentasi komprehensif sistem desain 16 slide: token desain lintas platform, skala tipografi, grid system, state interaktif, dan pedoman aksesibilitas WCAG 2.1 AA.",
  icon: "Layout",
  badge: "16 Slide • Design System",
  slides: [
    createCoverSlide('uiux_design__s1', PALETTES.midnightPurple, {
      kicker: "Aura UI Design System v3.2 Documentation",
      title: "Aura UI: Enterprise Design System & Component Library",
      subtitle: "Standarisasi antarmuka digital, sinkronisasi token Figma ke kode React, dan pedoman aksesibilitas inklusif",
      author: "Aura Core Design & Engineering Team",
      institutionOrRole: "Pusat Arsitektur Pengalaman Pengguna",
      badgeText: "16 Slide • Design System",
    }),
    createAgendaSlide('uiux_design__s2', PALETTES.midnightPurple, {
      title: 'Struktur Agenda & Pembahasan',
      subtitle: 'Ikhtisar topik utama yang dipaparkan secara berurutan',
      items: [
        { number: '01', title: 'Latar Belakang & Tantangan', desc: 'Identifikasi pokok masalah dan urgensi pemecahan.' },
        { number: '02', title: 'Pilar Solusi & Metodologi', desc: 'Kerangka kerja terintegrasi dan keunggulan teknologi.' },
        { number: '03', title: 'Metrik & Bukti Kinerja', desc: 'Hasil pengujian empiris dan pencapaian terukur.' },
        { number: '04', title: 'Rencana Eksekusi & Penutup', desc: 'Jadwal kerja, kesimpulan, dan tanya jawab.' },
      ],
    }),
    createProblemSlide('uiux_design__s3', PALETTES.midnightPurple, {
      title: 'Tantangan Utama & Rumusan Masalah',
      leadText: 'Faktor pembatas efisiensi dan hambatan di lapangan',
      cards: [
        {
                "tag": "Inkonsisten",
                "title": "42 Variasi Warna Biru Berbeda",
                "desc": "Pengembang memakai kode warna acak tanpa acuan resmi, merusak konsistensi merek.",
                "metric": "42 Hex Acak"
        },
        {
                "tag": "Inefisien",
                "title": "Pembuatan Komponen Berulang",
                "desc": "Engineer menghabiskan 30% waktu sprint untuk mengoding tombol dan modal yang sudah ada.",
                "metric": "30% Dev Time"
        },
        {
                "tag": "Aksesibilitas",
                "title": "Gagal Uji Kontras Warna Teks",
                "desc": "60% halaman web tidak dapat dibaca jelas oleh pengguna dengan gangguan penglihatan.",
                "metric": "60% Gagal WCAG"
        }
],
    }),
    createSolutionSlide('uiux_design__s4', PALETTES.midnightPurple, {
      title: 'Pilar Solusi & Nilai Tambah',
      leadText: 'Pendekatan strategis yang menjawab kebutuhan pengguna secara tuntas',
      pillars: [
        {
                "tag": "Tokens",
                "title": "Automated Token Sync",
                "desc": "Perubahan variabel warna dan spasi di Figma langsung terbit menjadi kelas Tailwind CSS.",
                "highlight": "Zero Manual Handover"
        },
        {
                "tag": "Aksesibel",
                "title": "Sertifikasi Penuh WCAG 2.1 AA",
                "desc": "Seluruh komponen diuji navigasi keyboard dan pembaca layar (screen reader) tunanetra.",
                "highlight": "100% Lolos WCAG"
        },
        {
                "tag": "Kecepatan",
                "title": "Komponen React Siap Pakai",
                "desc": "Tersedia di private registry dengan dokumentasi Storybook dan dukungan TypeScript ketat.",
                "highlight": "3x Rilis Cepat"
        }
],
    }),
    createPipelineSlide('uiux_design__s5', PALETTES.midnightPurple, {
      title: 'Arsitektur Alur Kerja & Proses',
      leadText: 'Tahapan sistematis dari masukan awal hingga output terverifikasi',
      steps: [
        {
                "step": "1",
                "title": "Definisi Token Figma",
                "desc": "Desainer menentukan token warna, radius, dan elevasi di Figma Variables.",
                "techBadge": "Figma Variables"
        },
        {
                "step": "2",
                "title": "CI/CD Token Transformer",
                "desc": "GitHub Actions mengekstrak token JSON dan memvalidasi kontras warna secara otomatis.",
                "techBadge": "GitHub Actions"
        },
        {
                "step": "3",
                "title": "Pembangunan Komponen",
                "desc": "Storybook menyajikan katalog interaktif lengkap dengan pengujian regresi visual.",
                "techBadge": "Storybook Docs"
        },
        {
                "step": "4",
                "title": "Distribusi Paket NPM",
                "desc": "Paket @aura/ui versi semantik diterbitkan langsung ke repositori kode perusahaan.",
                "techBadge": "NPM Registry"
        }
],
    }),
    createMetricsSlide('uiux_design__s6', PALETTES.midnightPurple, {
      title: 'Pencapaian Kunci & Hasil Pengukuran',
      subtitle: 'Validasi keberhasilan berbasis data kuantitatif',
      metrics: [
        {
                "value": "3.4x",
                "label": "Peningkatan Kecepatan Rilis Fitur",
                "trend": "Dari 4 Minggu jadi 8 Hari",
                "desc": "Tim produk langsung merakit antarmuka memakai pustaka komponen yang telah teruji."
        },
        {
                "value": "0 Error",
                "label": "Temuan Audit Aksesibilitas",
                "trend": "Rasio Kontras 100%",
                "desc": "Seluruh komponen memenuhi syarat rasio kontras warna 4.5:1 untuk teks normal."
        },
        {
                "value": "94%",
                "label": "Tingkat Adopsi Lintas Tim",
                "trend": "14 Squad Produk",
                "desc": "Hampir seluruh aplikasi web dan portal internal telah bermigrasi ke Aura UI."
        }
],
    }),
    createComparisonSlide('uiux_design__s7', PALETTES.midnightPurple, {
      title: 'Analisis Komparatif Solusi',
      leftTitle: "Sebelumnya (Hardcoded Styles)",
      leftBadge: "Metode Lama",
      leftPoints: ["Perdebatan panjang antara desainer dan developer mengenai ukuran margin dan padding.","Penggantian tema Dark Mode memerlukan waktu 3 minggu kerja per aplikasi.","Ukuran file CSS membengkak hingga 1.8 MB dengan ribuan kelas duplikat."],
      rightTitle: "Sekarang (Aura Design System)",
      rightBadge: "Solusi Kami",
      rightPoints: ["Komunikasi efisien memakai nama token baku (contoh: var(--space-4)).","Dukungan tema Gelap dan Terang berganti instan hanya dengan satu kelas CSS.","Ukuran paket terpangkas menjadi 48 KB berkat pemilahan pohon (tree-shaking) efisien."],
    }),
    createTimelineSlide('uiux_design__s8', PALETTES.midnightPurple, {
      title: 'Peta Jalan & Jadwal Eksekusi',
      leadText: 'Rencana kerja bertahap untuk menjaga ketepatan waktu luaran',
      phases: [
        {
                "phase": "Sprint 1",
                "period": "Januari",
                "title": "Visualisasi Data & Grafik SVG",
                "deliverables": "Komponen grafik batang, donat, dan area interaktif.",
                "status": "Selesai"
        },
        {
                "phase": "Sprint 2",
                "period": "Februari",
                "title": "Pemilih Tanggal Kompleks",
                "deliverables": "Kalender rentang tanggal dengan pintasan kuartal bisnis.",
                "status": "Selesai"
        },
        {
                "phase": "Sprint 3",
                "period": "Maret",
                "title": "Dukungan Gestur Layar Sentuh",
                "deliverables": "Laci navigasi swipeable dan refresh tarik ke bawah untuk ponsel.",
                "status": "Berjalan"
        },
        {
                "phase": "Sprint 4",
                "period": "April",
                "title": "Aura AI Theme Generator",
                "deliverables": "Fitur pembuatan palet tema otomatis berbasis kecerdasan buatan.",
                "status": "Direncanakan"
        }
],
    }),
    createTeamSlide('uiux_design__s9', PALETTES.midnightPurple, {
      title: 'Tim Pengembang & Kepemimpinan Proyek',
      subtitle: 'Sinergi keahlian lintas fungsi yang menjamin kualitas eksekusi',
      members: [
        {
                "name": "Maya Saraswati",
                "role": "Lead Product Designer",
                "background": "10 tahun merancang sistem desain di tech unicorn terkemuka.",
                "tag": "Desain Utama"
        },
        {
                "name": "Kevin Tanaka",
                "role": "Staff Frontend Architect",
                "background": "Spesialis arsitektur komponen React, TypeScript, dan performa web tingkat tinggi.",
                "tag": "Arsitek Web"
        },
        {
                "name": "Rian Ardiansyah",
                "role": "Accessibility Specialist",
                "background": "Konsultan CPACC bersertifikasi internasional untuk aksesibilitas teknologi inklusif.",
                "tag": "Aksesibilitas"
        }
],
    }),
    createQuoteSlide('uiux_design__s10', PALETTES.midnightPurple, {
      quote: "Aura UI telah mengubah cara kerja kami. Kami tidak lagi memperdebatkan piksel, melainkan fokus menciptakan pengalaman bernilai tinggi bagi pengguna kami.",
      author: "Maya Saraswati",
      role: "Lead Product Designer",
      companyOrContext: "Aura Design System Core Team",
      metricHighlight: "Sistem Desain Terbaik 2026",
    }),
    createProblemSlide('uiux_design__s13', PALETTES.midnightPurple, {
      title: 'Manajemen Risiko & Mitigasi Kendala',
      leadText: 'Identifikasi potensi risiko dan prosedur antisipasi terstruktur',
      cards: [
        { tag: 'Operasional', title: 'Kesiapan Infrastruktur & Sistem', desc: 'Pemeliharaan berkala dan sistem cadangan otomatis mencegah kegagalan fatal.', metric: 'Uptime 99.9%' },
        { tag: 'Keamanan', title: 'Perlindungan Data & Enkripsi', desc: 'Penerapan standar enkripsi AES-256 dan protokol otentikasi multi-faktor.', metric: 'AES-256 Ready' },
        { tag: 'Adopsi', title: 'Pendampingan Pengguna', desc: 'Modul panduan mandiri dan dukungan pelanggan responsif 24/7.', metric: 'NPS Score 78' },
      ],
    }),
    createSolutionSlide('uiux_design__s14', PALETTES.midnightPurple, {
      title: 'Visi Jangka Panjang & Skalabilitas Masa Depan',
      leadText: 'Arah ekspansi dan inovasi berkelanjutan untuk pertumbuhan jangka panjang',
      pillars: [
        { tag: 'Ekspansi', title: 'Perluasan Jaringan & Ekosistem', desc: 'Menghubungkan lebih banyak pemangku kepentingan dalam satu platform terpadu.', highlight: 'Integrasi Global' },
        { tag: 'Otomasi', title: 'Penerapan Pembelajaran Mesin', desc: 'Pemanfaatan data historis untuk memprediksi tren dan efisiensi biaya.', highlight: 'Otomasi Cerdas' },
        { tag: 'Berkelanjutan', title: 'Standar Mutu Berkelanjutan', desc: 'Kepatuhan pada prinsip tata kelola yang ramah lingkungan dan transparan.', highlight: 'Standar ESG' },
      ],
    }),
    createMetricsSlide('uiux_design__s15', PALETTES.midnightPurple, {
      title: 'Ringkasan Pencapaian & Dampak Strategis',
      subtitle: 'Evaluasi menyeluruh terhadap seluruh sasaran strategis program',
      metrics: [
        { value: '100%', label: 'Penyelesaian Sasaran Utama', trend: 'Tepat Waktu', desc: 'Seluruh luaran kritis terkirim sesuai dengan perjanjian kerja sama.' },
        { value: '4.9/5', label: 'Indeks Kepuasan Pemangku Kepentingan', trend: 'Sangat Tinggi', desc: 'Berdasarkan survei resmi pasca-implementasi sistem.' },
        { value: '3.8x', label: 'Pengembalian Manfaat Investasi', trend: 'Efisiensi Tinggi', desc: 'Rasio manfaat terhadap biaya membuktikan nilai tambah optimal.' },
      ],
    }),
    createClosingSlide('uiux_design__s16', PALETTES.midnightPurple, {
      title: "Mulai Bangun Pengalaman Pengguna Hebat",
      message: "Kunjungi dokumentasi Storybook interaktif dan pasang paket melalui NPM untuk memulai pembuatan prototipe presisi tinggi.",
      contact: {
        "email": "design-system@aura.io",
        "website": "https://aura-design-system.io"
},
    })
  ],
};
