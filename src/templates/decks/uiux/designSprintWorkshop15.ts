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

const p = PALETTES.editorialLight;

export const designSprintWorkshop15: TemplateDefinition = {
  id: "uiux_design_sprint_15",
  name: "Fasilitasi 5-Day Design Sprint Workshop (15 Slide)",
  category: "uiux",
  description: "Panduan workshop Google Ventures Design Sprint 15 slide: pemetaan masalah hari ke-1, sketsa solusi hari ke-2, pengambilan keputusan hari ke-3, prototipe hari ke-4, dan uji pengguna hari ke-5.",
  icon: "Zap",
  badge: "15 Slide • Design Sprint",
  slides: [
    createCoverSlide('uiux_design__s1', PALETTES.editorialLight, {
      kicker: "Google Ventures 5-Day Sprint Facilitation Guide",
      title: "Design Sprint: Dari Tantangan Bisnis ke Prototipe Teruji dalam 5 Hari",
      subtitle: "Metodologi Terbukti untuk Memvalidasi Ide Produk Kritis Tanpa Menghabiskan Waktu Berbulan-bulan untuk Coding",
      author: "Tim Fasilitator Inovasi Kilat",
      institutionOrRole: "Sprint Lab Nusantara",
      badgeText: "15 Slide • Design Sprint",
    }),
    createAgendaSlide('uiux_design__s2', PALETTES.editorialLight, {
      title: 'Struktur Agenda & Pembahasan',
      subtitle: 'Ikhtisar topik utama yang dipaparkan secara berurutan',
      items: [
        { number: '01', title: 'Latar Belakang & Tantangan', desc: 'Identifikasi pokok masalah dan urgensi pemecahan.' },
        { number: '02', title: 'Pilar Solusi & Metodologi', desc: 'Kerangka kerja terintegrasi dan keunggulan teknologi.' },
        { number: '03', title: 'Metrik & Bukti Kinerja', desc: 'Hasil pengujian empiris dan pencapaian terukur.' },
        { number: '04', title: 'Rencana Eksekusi & Penutup', desc: 'Jadwal kerja, kesimpulan, dan tanya jawab.' },
      ],
    }),
    createProblemSlide('uiux_design__s3', PALETTES.editorialLight, {
      title: 'Tantangan Utama & Rumusan Masalah',
      leadText: 'Faktor pembatas efisiensi dan hambatan di lapangan',
      cards: [
        {
                "tag": "Debat",
                "title": "Perdebatan Konsep Berbulan-bulan",
                "desc": "Tim terjebak dalam diskusi ide tanpa pernah mengujinya secara nyata ke calon pelanggan.",
                "metric": "Rapat 6 Bulan"
        },
        {
                "tag": "Modal",
                "title": "Risiko Biaya Koding Fitur Gagal",
                "desc": "Menghabiskan ratusan juta rupiah untuk membuat software yang ternyata tidak dibutuhkan pasar.",
                "metric": "Biaya Gagal Rp 400M"
        },
        {
                "tag": "Silo",
                "title": "Ketidakselarasan Antar Departemen",
                "desc": "Divisi bisnis, desain, dan engineering memiliki visi yang saling bertentangan.",
                "metric": "Visi Berbeda"
        }
],
    }),
    createSolutionSlide('uiux_design__s4', PALETTES.editorialLight, {
      title: 'Pilar Solusi & Nilai Tambah',
      leadText: 'Pendekatan strategis yang menjawab kebutuhan pengguna secara tuntas',
      pillars: [
        {
                "tag": "Senin",
                "title": "Pemetaan Masalah & Target Kunci",
                "desc": "Menentukan tujuan jangka panjang dan memilih satu tantangan paling kritis untuk dipecahkan.",
                "highlight": "Hari 1: Map"
        },
        {
                "tag": "Rabu",
                "title": "Pengambilan Keputusan Tanpa Debat",
                "desc": "Memilih solusi terbaik menggunakan metode voting senyap (Dot Voting) oleh Decider.",
                "highlight": "Hari 3: Decide"
        },
        {
                "tag": "Jumat",
                "title": "Uji Coba Nyata Bersama 5 Pengguna",
                "desc": "Mengamati 5 calon pelanggan menggunakan prototipe untuk memvalidasi ide bisnis.",
                "highlight": "Hari 5: Test"
        }
],
    }),
    createPipelineSlide('uiux_design__s5', PALETTES.editorialLight, {
      title: 'Arsitektur Alur Kerja & Proses',
      leadText: 'Tahapan sistematis dari masukan awal hingga output terverifikasi',
      steps: [
        {
                "step": "1",
                "title": "Senin: Pemetaan Target",
                "desc": "Wawancara para ahli internal dan menyusun diagram alur perjalanan masalah pelanggan.",
                "techBadge": "HMW Questions"
        },
        {
                "step": "2",
                "title": "Selasa: Sketsa Mandiri",
                "desc": "Setiap peserta menggambar sketsa solusi 4 langkah secara mandiri di atas kertas.",
                "techBadge": "Crazy 8s"
        },
        {
                "step": "3",
                "title": "Rabu: Pilihan Solusi",
                "desc": "Pemberian stiker suara pada sketsa terbaik dan penyusunan storyboard komik alur.",
                "techBadge": "Storyboard"
        },
        {
                "step": "4",
                "title": "Kamis: Pembuatan Purwarupa",
                "desc": "Membangun prototipe realistis berkecepatan tinggi menggunakan alat desain Figma.",
                "techBadge": "Rapid Figma"
        }
],
    }),
    createMetricsSlide('uiux_design__s6', PALETTES.editorialLight, {
      title: 'Pencapaian Kunci & Hasil Pengukuran',
      subtitle: 'Validasi keberhasilan berbasis data kuantitatif',
      metrics: [
        {
                "value": "5 Hari",
                "label": "Waktu Penyelesaian Validasi",
                "trend": "Dari 6 Bulan Jadi 5 Hari",
                "desc": "Menghemat waktu berharga tim dan biaya pengembangan produk yang sangat besar."
        },
        {
                "value": "85%",
                "label": "Pola Masalah Ditemukan di 5 User",
                "trend": "Riset Nielsen Norman",
                "desc": "Menguji pada 5 responden sudah cukup untuk mengungkap mayoritas kendala kegunaan utama."
        },
        {
                "value": "100%",
                "label": "Keselarasan Pemikiran Pemangku Kepentingan",
                "trend": "Komitmen Bersama",
                "desc": "Seluruh pimpinan divisi menyepakati arah pengembangan fitur produk ke depan."
        }
],
    }),
    createComparisonSlide('uiux_design__s7', PALETTES.editorialLight, {
      title: 'Analisis Komparatif Solusi',
      leftTitle: "Pengembangan Produk Tradisional",
      leftBadge: "Metode Lama",
      leftPoints: ["Menghabiskan waktu 3 bulan untuk menyusun dokumen spesifikasi kebutuhan tebal.","Menghabiskan 4 bulan untuk koding sebelum produk pernah dilihat oleh pengguna asli.","Menemukan bahwa pasar tidak menyukai fitur tersebut saat produk sudah diluncurkan terlambat."],
      rightTitle: "Pendekatan 5-Day Design Sprint",
      rightBadge: "Solusi Kami",
      rightPoints: ["Membuat prototipe yang tampak nyata hanya dalam waktu 1 hari kerja.","Mengetahui kelemahan konsep langsung di hari Jumat dari ekspresi pengguna nyata.","Hanya fitur yang terbukti disukai pengguna yang diteruskan ke tahap rekayasa kode."],
    }),
    createTimelineSlide('uiux_design__s8', PALETTES.editorialLight, {
      title: 'Peta Jalan & Jadwal Eksekusi',
      leadText: 'Rencana kerja bertahap untuk menjaga ketepatan waktu luaran',
      phases: [
        {
                "phase": "Senin",
                "period": "Hari 1",
                "title": "Memahami Masalah & Memilih Target",
                "deliverables": "Pertanyaan How Might We dan pemilihan target tantangan utama.",
                "status": "Selesai"
        },
        {
                "phase": "Selasa",
                "period": "Hari 2",
                "title": "Mencari Inspirasi & Sketsa Ide",
                "deliverables": "Puluhan lembar sketsa solusi mandiri dari setiap peserta.",
                "status": "Selesai"
        },
        {
                "phase": "Rabu",
                "period": "Hari 3",
                "title": "Mengambil Keputusan & Storyboard",
                "deliverables": "Storyboard alur interaksi 8 langkah yang disetujui pemutus.",
                "status": "Selesai"
        },
        {
                "phase": "Kamis",
                "period": "Hari 4",
                "title": "Membuat Prototipe Realistis",
                "deliverables": "Prototipe interaktif siap uji coba yang tampak seperti aplikasi asli.",
                "status": "Selesai"
        }
],
    }),
    createTeamSlide('uiux_design__s9', PALETTES.editorialLight, {
      title: 'Tim Pengembang & Kepemimpinan Proyek',
      subtitle: 'Sinergi keahlian lintas fungsi yang menjamin kualitas eksekusi',
      members: [
        {
                "name": "Rendra Bramantyo",
                "role": "Certified Sprint Facilitator",
                "background": "Telah memfasilitasi 40+ sesi design sprint untuk perusahaan rintisan dan korporasi.",
                "tag": "Fasilitator"
        },
        {
                "name": "Diana Anggraini",
                "role": "Prototype Wizard",
                "background": "Spesialis pembuatan purwarupa interaktif kilat dalam hitungan jam.",
                "tag": "Prototyper"
        },
        {
                "name": "Hendro Kuswanto",
                "role": "User Interviewer",
                "background": "Pakar wawancara uji pengguna tanpa menggiring opini responden.",
                "tag": "Pewawancara"
        }
],
    }),
    createQuoteSlide('uiux_design__s10', PALETTES.editorialLight, {
      quote: "Design Sprint adalah jalan pintas terbaik untuk belajar tanpa harus membangun produk utuh. Ini adalah investasi satu minggu paling berharga dalam bisnis kami.",
      author: "Jake Knapp",
      role: "Penulis Buku Sprint & Mantan Partner GV",
      companyOrContext: "Google Ventures",
      metricHighlight: "Prinsip Inovasi Kilat",
    }),
    createProblemSlide('uiux_design__s13', PALETTES.editorialLight, {
      title: 'Manajemen Risiko & Mitigasi Kendala',
      leadText: 'Identifikasi potensi risiko dan prosedur antisipasi terstruktur',
      cards: [
        { tag: 'Operasional', title: 'Kesiapan Infrastruktur & Sistem', desc: 'Pemeliharaan berkala dan sistem cadangan otomatis mencegah kegagalan fatal.', metric: 'Uptime 99.9%' },
        { tag: 'Keamanan', title: 'Perlindungan Data & Enkripsi', desc: 'Penerapan standar enkripsi AES-256 dan protokol otentikasi multi-faktor.', metric: 'AES-256 Ready' },
        { tag: 'Adopsi', title: 'Pendampingan Pengguna', desc: 'Modul panduan mandiri dan dukungan pelanggan responsif 24/7.', metric: 'NPS Score 78' },
      ],
    }),
    createSolutionSlide('uiux_design__s14', PALETTES.editorialLight, {
      title: 'Visi Jangka Panjang & Skalabilitas Masa Depan',
      leadText: 'Arah ekspansi dan inovasi berkelanjutan untuk pertumbuhan jangka panjang',
      pillars: [
        { tag: 'Ekspansi', title: 'Perluasan Jaringan & Ekosistem', desc: 'Menghubungkan lebih banyak pemangku kepentingan dalam satu platform terpadu.', highlight: 'Integrasi Global' },
        { tag: 'Otomasi', title: 'Penerapan Pembelajaran Mesin', desc: 'Pemanfaatan data historis untuk memprediksi tren dan efisiensi biaya.', highlight: 'Otomasi Cerdas' },
        { tag: 'Berkelanjutan', title: 'Standar Mutu Berkelanjutan', desc: 'Kepatuhan pada prinsip tata kelola yang ramah lingkungan dan transparan.', highlight: 'Standar ESG' },
      ],
    }),
    createClosingSlide('uiux_design__s15', PALETTES.editorialLight, {
      title: "Siap Mengakselerasi Ide Besar Tim Anda?",
      message: "Gunakan panduan fasilitasi ini untuk memimpin sesi design sprint Anda berikutnya dan ciptakan terobosan inovasi nyata hanya dalam lima hari.",
      contact: {
        "email": "workshop@sprintlab.id",
        "website": "https://sprintlab.id/guide"
},
    })
  ],
};
