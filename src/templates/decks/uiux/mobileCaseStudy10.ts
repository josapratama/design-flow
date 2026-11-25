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

const p = PALETTES.cyberDark;

export const mobileCaseStudy10: TemplateDefinition = {
  id: "uiux_mobile_case_study_10",
  name: "Mobile App UX Case Study & Redesign (10 Slide)",
  category: "uiux",
  description: "Format studi kasus portofolio desain produk 10 slide: riset persona, user journey map, wireframe low/high fidelity, dan uji usability terukur.",
  icon: "Smartphone",
  badge: "10 Slide • UX Case Study",
  slides: [
    createCoverSlide('uiux_mobile__s1', PALETTES.cyberDark, {
      kicker: "UX Portfolio Case Study • Fintech Mobile App",
      title: "Redesigning the Micro-Investment Experience for Gen Z",
      subtitle: "Bagaimana perombakan alur pendaftaran dan gamifikasi menaikkan tingkat konversi pengguna sebesar 64%",
      author: "Alya Ramadhani",
      institutionOrRole: "Senior Product Designer • Fintech Innovation",
      badgeText: "10 Slide • UX Case Study",
    }),
    createAgendaSlide('uiux_mobile__s2', PALETTES.cyberDark, {
      title: 'Struktur Agenda & Pembahasan',
      subtitle: 'Ikhtisar topik utama yang dipaparkan secara berurutan',
      items: [
        { number: '01', title: 'Latar Belakang & Tantangan', desc: 'Identifikasi pokok masalah dan urgensi pemecahan.' },
        { number: '02', title: 'Pilar Solusi & Metodologi', desc: 'Kerangka kerja terintegrasi dan keunggulan teknologi.' },
        { number: '03', title: 'Metrik & Bukti Kinerja', desc: 'Hasil pengujian empiris dan pencapaian terukur.' },
        { number: '04', title: 'Rencana Eksekusi & Penutup', desc: 'Jadwal kerja, kesimpulan, dan tanya jawab.' },
      ],
    }),
    createProblemSlide('uiux_mobile__s3', PALETTES.cyberDark, {
      title: 'Tantangan Utama & Rumusan Masalah',
      leadText: 'Faktor pembatas efisiensi dan hambatan di lapangan',
      cards: [
        {
                "tag": "Drop-off",
                "title": "68% Berhenti di Formulir Verifikasi KTP",
                "desc": "Proses foto kartu identitas dan selfie terlalu kaku dengan panduan teks yang membingungkan.",
                "metric": "68% Drop-off Rate"
        },
        {
                "tag": "Intimidasi",
                "title": "Istilah Finansial Terlalu Rumit Dipahami",
                "desc": "Pengguna pemula takut berinvestasi karena istilah prospektus dan reksa dana yang kaku.",
                "metric": "74% Pengguna Ragu"
        },
        {
                "tag": "Kebiasaan",
                "title": "Ketiadaan Motivasi Menabung Rutin",
                "desc": "Aplikasi terasa seperti formulir pajak daripada alat bantu mencapai tujuan hidup finansial.",
                "metric": "Retensi D30 <8%"
        }
],
    }),
    createSolutionSlide('uiux_mobile__s4', PALETTES.cyberDark, {
      title: 'Pilar Solusi & Nilai Tambah',
      leadText: 'Pendekatan strategis yang menjawab kebutuhan pengguna secara tuntas',
      pillars: [
        {
                "tag": "Onboarding",
                "title": "Smart OCR ID Verification",
                "desc": "Panduan kamera interaktif dengan deteksi tepi otomatis dan pengenalan wajah kilat.",
                "highlight": "Selesai dlm 90 Detik"
        },
        {
                "tag": "Literasi",
                "title": "Pilihan Bahasa Berorientasi Tujuan",
                "desc": "Mengganti jargon teknis dengan kategori tujuan hidup: Dana Darurat, Liburan, dan Rumah.",
                "highlight": "Tanpa Jargon Rumit"
        },
        {
                "tag": "Kebiasaan",
                "title": "Fitur Round-Up Auto-Invest",
                "desc": "Membulatkan sisa belanja kopi recehan otomatis diinvestasikan ke instrumen rendah risiko.",
                "highlight": "Investasi Receh Otomatis"
        }
],
    }),
    createPipelineSlide('uiux_mobile__s5', PALETTES.cyberDark, {
      title: 'Arsitektur Alur Kerja & Proses',
      leadText: 'Tahapan sistematis dari masukan awal hingga output terverifikasi',
      steps: [
        {
                "step": "1",
                "title": "Wawancara Pengguna",
                "desc": "Wawancara kualitatif mendalam dengan 24 pengguna usia 18-24 tahun untuk memetakan mental model.",
                "techBadge": "User Interview"
        },
        {
                "step": "2",
                "title": "Pemetaan Masalah",
                "desc": "Menemukan pain point utama: ketakutan kehilangan uang dan kebingungan memilih instrumen.",
                "techBadge": "Journey Mapping"
        },
        {
                "step": "3",
                "title": "Pembuatan Wireframe",
                "desc": "Pembuatan sketsa 40 variasi konsep alur onboarding di atas kertas dan wireframe digital.",
                "techBadge": "Low-Fi Prototypes"
        },
        {
                "step": "4",
                "title": "Uji Coba Usability",
                "desc": "Uji benchmarking dengan Maze dan peluncuran A/B testing ke 10,000 pengguna baru.",
                "techBadge": "Maze Usability"
        }
],
    }),
    createMetricsSlide('uiux_mobile__s6', PALETTES.cyberDark, {
      title: 'Pencapaian Kunci & Hasil Pengukuran',
      subtitle: 'Validasi keberhasilan berbasis data kuantitatif',
      metrics: [
        {
                "value": "+64%",
                "label": "Kenaikan Konversi Pendaftaran KYC",
                "trend": "Dari 32% ke 96%",
                "desc": "Hampir seluruh pendaftar menyelesaikan verifikasi identitas dengan lancar tanpa kendala."
        },
        {
                "value": "3.4x",
                "label": "Peningkatan Pengguna Aktif Harian",
                "trend": "DAU Naik Pesat",
                "desc": "Didorong oleh fitur pembulatan recehan otomatis setiap kali berbelanja di kasir."
        },
        {
                "value": "4.8★",
                "label": "Rating Aplikasi di App Store",
                "trend": "Ulasan 12,000+",
                "desc": "Pengguna memuji kemudahan pemakaian dan tampilan visual modern yang menyenangkan."
        }
],
    }),
    createComparisonSlide('uiux_mobile__s7', PALETTES.cyberDark, {
      title: 'Analisis Komparatif Solusi',
      leftTitle: "Desain Lama (Legacy UI)",
      leftBadge: "Metode Lama",
      leftPoints: ["Formulir KYC sepanjang 4 halaman dalam satu gulungan layar panjang yang melelahkan.","Teks panduan berukuran kecil dengan kontras warna abu-abu redup sulit dibaca.","Tidak ada umpan balik visual ketika upload dokumen foto KTP gagal diproses."],
      rightTitle: "Desain Baru (Aura Experience)",
      rightBadge: "Solusi Kami",
      rightPoints: ["Proses dipecah menjadi langkah kartu bite-sized dengan progress bar ceria.","Petunjuk visual ilustratif dengan kamera yang otomatis memindai kartu identitas.","Konfirmasi instan dengan animasi mikro yang memberikan rasa aman kepada pengguna."],
    }),
    createTimelineSlide('uiux_mobile__s8', PALETTES.cyberDark, {
      title: 'Peta Jalan & Jadwal Eksekusi',
      leadText: 'Rencana kerja bertahap untuk menjaga ketepatan waktu luaran',
      phases: [
        {
                "phase": "Minggu 1-2",
                "period": "Riset",
                "title": "Wawancara Pengguna & Audit",
                "deliverables": "Peta empati, rekaman hotjar, dan temuan heuristik utama.",
                "status": "Selesai"
        },
        {
                "phase": "Minggu 3-4",
                "period": "Wireframe",
                "title": "Prototyping & User Flow",
                "deliverables": "Alur navigasi low-fi dan validasi konsep awal bersama pengguna.",
                "status": "Selesai"
        },
        {
                "phase": "Minggu 5-6",
                "period": "Visual UI",
                "title": "High-Fidelity & Design System",
                "deliverables": "Komponen interaktif, ilustrasi 3D, dan spesifikasi tokens lengkap.",
                "status": "Selesai"
        },
        {
                "phase": "Minggu 7-8",
                "period": "Testing",
                "title": "A/B Testing & Handover Dev",
                "deliverables": "Dokumentasi developer handover dan pengawalan QA sprint aplikasi.",
                "status": "Selesai"
        }
],
    }),
    createTeamSlide('uiux_mobile__s9', PALETTES.cyberDark, {
      title: 'Tim Pengembang & Kepemimpinan Proyek',
      subtitle: 'Sinergi keahlian lintas fungsi yang menjamin kualitas eksekusi',
      members: [
        {
                "name": "Alya Ramadhani",
                "role": "Lead Product Designer",
                "background": "End-to-end UX research, wireframing, dan visual interactive design.",
                "tag": "Desainer Utama"
        },
        {
                "name": "Farhan Maulana",
                "role": "UX Researcher",
                "background": "Kualitatif user interview, usability testing lab, dan analisis data analitik.",
                "tag": "Riset Pengguna"
        },
        {
                "name": "Gilang Prasetya",
                "role": "Frontend Mobile Engineer",
                "background": "Pengembangan komponen React Native dengan animasi 60fps mulus.",
                "tag": "Mobile Engineer"
        }
],
    }),
    createQuoteSlide('uiux_mobile__s10', PALETTES.cyberDark, {
      quote: "Redesain ini berhasil mengubah produk dari yang awalnya kaku menjadi aplikasi finansial yang dirindukan dan disukai jutaan generasi muda.",
      author: "Siti Rahmawati",
      role: "Head of Product",
      companyOrContext: "Nusantara Investasi Digital",
      metricHighlight: "Pemenang Desain Aplikasi 2026",
    }),
    createClosingSlide('uiux_mobile__s11', PALETTES.cyberDark, {
      title: "Terima Kasih Telah Menelaah Studi Kasus Ini",
      message: "Ingin berdiskusi lebih lanjut tentang desain produk dan riset pengguna? Mari terhubung melalui portofolio atau media sosial saya.",
      contact: {
        "email": "alya.design@portfolio.io",
        "website": "https://alyaramadhani.design"
},
    })
  ],
};
