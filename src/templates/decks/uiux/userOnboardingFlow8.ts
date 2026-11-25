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

export const userOnboardingFlow8: TemplateDefinition = {
  id: "uiux_onboarding_flow_8",
  name: "Eksplorasi UX Onboarding & Aktivasi Pengguna Baru (8 Slide)",
  category: "uiux",
  description: "Format eksplorasi UX onboarding 8 slide: alur time-to-value kilat, progresif profil bertahap, checklist interaktif gamifikasi, dan metrik aktivasi D1-D7.",
  icon: "Sparkles",
  badge: "8 Slide • UX Onboarding",
  slides: [
    createCoverSlide('uiux_onboard_s1', PALETTES.midnightPurple, {
      kicker: "User Onboarding & Activation Strategy 2026",
      title: "Momen Eureka: Mempercepat Time-to-Value pada Onboarding Pengguna Baru",
      subtitle: "Bagaimana Mengurangi Hambatan Pendaftaran dan Membawa Pengguna Merasakan Nilai Inti Produk dalam Waktu Kurang dari 3 Menit",
      author: "Tim Growth & Product Onboarding",
      institutionOrRole: "Aura Growth Lab",
      badgeText: "8 Slide • UX Onboarding",
    }),
    createAgendaSlide('uiux_onboard_s2', PALETTES.midnightPurple, {
      title: 'Struktur Agenda & Pembahasan',
      subtitle: 'Ikhtisar topik utama yang dipaparkan secara berurutan',
      items: [
        { number: '01', title: 'Latar Belakang & Tantangan', desc: 'Identifikasi pokok masalah dan urgensi pemecahan.' },
        { number: '02', title: 'Pilar Solusi & Metodologi', desc: 'Kerangka kerja terintegrasi dan keunggulan teknologi.' },
        { number: '03', title: 'Metrik & Bukti Kinerja', desc: 'Hasil pengujian empiris dan pencapaian terukur.' },
        { number: '04', title: 'Rencana Eksekusi & Penutup', desc: 'Jadwal kerja, kesimpulan, dan tanya jawab.' },
      ],
    }),
    createProblemSlide('uiux_onboard_s3', PALETTES.midnightPurple, {
      title: 'Tantangan Utama & Rumusan Masalah',
      leadText: 'Faktor pembatas efisiensi dan hambatan di lapangan',
      cards: [
        {
                "tag": "Turun",
                "title": "62% Pengguna Baru Tidak Pernah Kembali",
                "desc": "Pengguna mengunduh aplikasi tetapi langsung meninggalkannya setelah melihat tur panduan yang panjang.",
                "metric": "Churn Hari 1 62%"
        },
        {
                "tag": "Layar Kosong",
                "title": "Empty State yang Membingungkan",
                "desc": "Halaman dashboard yang kosong melompong membuat pengguna bingung harus mengeklik apa pertama kali.",
                "metric": "Layar Kosong Membingungkan"
        },
        {
                "tag": "Terlalu Dini",
                "title": "Meminta Izin Terlalu Cepat",
                "desc": "Meminta izin notifikasi dan akses kontak sebelum pengguna memahami manfaat aplikasi bagi dirinya.",
                "metric": "Izin Ditolak 75%"
        }
],
    }),
    createSolutionSlide('uiux_onboard_s4', PALETTES.midnightPurple, {
      title: 'Pilar Solusi & Nilai Tambah',
      leadText: 'Pendekatan strategis yang menjawab kebutuhan pengguna secara tuntas',
      pillars: [
        {
                "tag": "Eureka",
                "title": "Fokus pada Momen Aha Instan",
                "desc": "Membimbing pengguna langsung mencoba fitur utama dalam 3 klik pertama tanpa mengisi biodata panjang.",
                "highlight": "Nilai dlm <3 Menit"
        },
        {
                "tag": "Checklist",
                "title": "Checklist Progresif Gamifikasi",
                "desc": "Memberikan daftar 4 tugas awal sederhana dengan hadiah lencana yang memicu rasa ingin tahu.",
                "highlight": "Gamifikasi Progresif"
        },
        {
                "tag": "Kontekstual",
                "title": "Template Siap Pakai di Layar Awal",
                "desc": "Menyediakan contoh proyek yang sudah terisi sehingga pengguna tidak memulai dari kanvas kosong.",
                "highlight": "Nol Layar Kosong"
        }
],
    }),
    createPipelineSlide('uiux_onboard_s5', PALETTES.midnightPurple, {
      title: 'Arsitektur Alur Kerja & Proses',
      leadText: 'Tahapan sistematis dari masukan awal hingga output terverifikasi',
      steps: [
        {
                "step": "1",
                "title": "Pertanyaan Personalisasi 1 Layar",
                "desc": "Menanyakan tujuan utama pengguna dalam 1 klik sederhana untuk menyesuaikan antarmuka.",
                "techBadge": "1-Click Profiling"
        },
        {
                "step": "2",
                "title": "Pemberian Template Relevan",
                "desc": "Membuka dokumen contoh yang sesuai dengan industri dan kebutuhan pengguna.",
                "techBadge": "Ready Template"
        },
        {
                "step": "3",
                "title": "Aksi Pertama Terpandu",
                "desc": "Petunjuk visual lembut yang memandu pengguna mencoba satu aksi kunci sederhana.",
                "techBadge": "Gentle Tooltip"
        },
        {
                "step": "4",
                "title": "Perayaan Kemenangan Kecil",
                "desc": "Animasi konfeti ceria saat pengguna menyelesaikan aksi pertama untuk memicu hormon dopamin.",
                "techBadge": "Success Micro-Anim"
        }
],
    }),
    createMetricsSlide('uiux_onboard_s6', PALETTES.midnightPurple, {
      title: 'Pencapaian Kunci & Hasil Pengukuran',
      subtitle: 'Validasi keberhasilan berbasis data kuantitatif',
      metrics: [
        {
                "value": "+48%",
                "label": "Peningkatan Aktivasi Hari Pertama (D1)",
                "trend": "Lompatan Signifikan",
                "desc": "Pengguna yang berhasil merasakan nilai produk naik dari 34% menjadi 82% pendaftar."
        },
        {
                "value": "2.5 Menit",
                "label": "Rata-rata Waktu Mencapai Nilai Inti",
                "trend": "Dari 14 Menit",
                "desc": "Meniadakan tur pengenalan aplikasi yang membosankan dan menggantinya dengan aksi nyata."
        },
        {
                "value": "3.1x",
                "label": "Konversi ke Langganan Berbayar",
                "trend": "Monetisasi Efektif",
                "desc": "Pengguna yang aktif di hari pertama memiliki kecenderungan membeli paket tahunan lebih tinggi."
        }
],
    }),
    createComparisonSlide('uiux_onboard_s7', PALETTES.midnightPurple, {
      title: 'Analisis Komparatif Solusi',
      leftTitle: "Onboarding Tradisional (Kaku & Pasif)",
      leftBadge: "Metode Lama",
      leftPoints: ["Menampilkan karusel 5 slide ilustrasi yang selalu dilewati pengguna tanpa dibaca.","Memaksa verifikasi email dan pengisian data pribadi sebelum pengguna boleh melihat isi aplikasi.","Membiarkan pengguna kebingungan di depan layar kosong tanpa panduan aksi selanjutnya."],
      rightTitle: "Onboarding Berorientasi Aksi (Interactive Learning)",
      rightBadge: "Solusi Kami",
      rightPoints: ["Mengajak pengguna langsung berkreasi dan mencoba fitur dengan tangan mereka sendiri.","Menunda permintaan verifikasi hingga pengguna benar-benar ingin menyimpan hasil karyanya.","Menyediakan proyek contoh menawan yang memicu inspirasi pengguna untuk mulai berkreasi."],
    }),
    createTimelineSlide('uiux_onboard_s8', PALETTES.midnightPurple, {
      title: 'Peta Jalan & Jadwal Eksekusi',
      leadText: 'Rencana kerja bertahap untuk menjaga ketepatan waktu luaran',
      phases: [
        {
                "phase": "Audit",
                "period": "Minggu 1",
                "title": "Analisis Funnel Pendaftaran",
                "deliverables": "Peta titik kebocoran pendaftar dan rekaman perilaku pengguna di sesi pertama.",
                "status": "Selesai"
        },
        {
                "phase": "Eksperimen",
                "period": "Minggu 2-3",
                "title": "Perancangan Checklist Interaktif",
                "deliverables": "Desain alur baru dengan widget checklist dan animasi keberhasilan.",
                "status": "Selesai"
        },
        {
                "phase": "Validasi",
                "period": "Minggu 4",
                "title": "A/B Testing pada Pengguna Baru",
                "deliverables": "Hasil pengujian membuktikan peningkatan retensi pengguna aktif sebesar 48%.",
                "status": "Selesai"
        }
],
    }),
    createClosingSlide('uiux_onboard_s8', PALETTES.midnightPurple, {
      title: "Ubah Pendaftar Menjadi Pengguna Setia",
      message: "Mulai rancang alur onboarding interaktif yang berorientasi pada aksi nyata dan saksikan tingkat aktivasi produk Anda melesat tinggi.",
      contact: {
        "email": "growth@aura-app.io",
        "website": "https://aura-app.io/onboarding"
},
    })
  ],
};
