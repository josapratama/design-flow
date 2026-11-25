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

const p = PALETTES.neoBrutalist;

export const edtechPlatform14: TemplateDefinition = {
  id: "start_edtech_platform_14",
  name: "EdTech Gamified Learning Series Seed (14 Slide)",
  category: "slide",
  description: "Pitch deck 14 slide platform pembelajaran interaktif adaptif: metrik keterlibatan siswa, model langganan sekolah B2B, dan kurikulum masa depan.",
  icon: "BookOpen",
  badge: "14 Slide • EdTech",
  slides: [
    createCoverSlide('start_edtech_s1', PALETTES.neoBrutalist, {
      kicker: "EdTech Venture Funding Pitch • 2026",
      title: "KodingKids: Gamified Computer Science for K-12 Schools",
      subtitle: "Mengubah pelajaran logika matematika dan coding menjadi petualangan game role-playing interaktif yang disukai 250,000 murid sekolah",
      author: "Rifki Pratama & Alika Siregar",
      institutionOrRole: "KodingKids Edukasi Interaktif",
      badgeText: "14 Slide • EdTech",
    }),
    createAgendaSlide('start_edtech_s2', PALETTES.neoBrutalist, {
      title: 'Struktur Agenda & Pembahasan',
      subtitle: 'Ikhtisar topik utama yang dipaparkan secara berurutan',
      items: [
        { number: '01', title: 'Latar Belakang & Tantangan', desc: 'Identifikasi pokok masalah dan urgensi pemecahan.' },
        { number: '02', title: 'Pilar Solusi & Metodologi', desc: 'Kerangka kerja terintegrasi dan keunggulan teknologi.' },
        { number: '03', title: 'Metrik & Bukti Kinerja', desc: 'Hasil pengujian empiris dan pencapaian terukur.' },
        { number: '04', title: 'Rencana Eksekusi & Penutup', desc: 'Jadwal kerja, kesimpulan, dan tanya jawab.' },
      ],
    }),
    createProblemSlide('start_edtech_s3', PALETTES.neoBrutalist, {
      title: 'Tantangan Utama & Rumusan Masalah',
      leadText: 'Faktor pembatas efisiensi dan hambatan di lapangan',
      cards: [
        {
                "tag": "Kebosanan",
                "title": "Murid Menganggap Coding Sulit",
                "desc": "Buku teks pemrograman konvensional penuh sintaks kaku yang membosankan anak-anak.",
                "metric": "Drop-out 74%"
        },
        {
                "tag": "Guru",
                "title": "Ketiadaan Guru Pengajar Komputer",
                "desc": "91% sekolah dasar di daerah tidak memiliki guru berlatar belakang informatika.",
                "metric": "91% Tanpa Guru IT"
        },
        {
                "tag": "Kesenjangan",
                "title": "Biaya Kursus Komputer Mahal",
                "desc": "Kursus coding privat di kota besar berbiaya jutaan rupiah dan tidak terjangkau keluarga umum.",
                "metric": "Rp 1.5 Jt/Bln"
        }
],
    }),
    createSolutionSlide('start_edtech_s4', PALETTES.neoBrutalist, {
      title: 'Pilar Solusi & Nilai Tambah',
      leadText: 'Pendekatan strategis yang menjawab kebutuhan pengguna secara tuntas',
      pillars: [
        {
                "tag": "Petualangan",
                "title": "RPG Coding Quests",
                "desc": "Anak-anak mengendalikan karakter game dengan menyusun balok logika dan kode Python.",
                "highlight": "Belajar Sambil Main"
        },
        {
                "tag": "Guru Otomatis",
                "title": "Tutor AI Pendamping Siswa",
                "desc": "Kecerdasan buatan ramah anak yang memberikan petunjuk ketika murid mengalami kebuntuan logika.",
                "highlight": "Bimbingan 24/7"
        },
        {
                "tag": "Sekolah",
                "title": "Paket Kurikulum Mandiri Guru",
                "desc": "Guru tanpa latar belakang IT dapat langsung mengajar dengan panduan terstruktur.",
                "highlight": "Guru Siap dlm 1 Jam"
        }
],
    }),
    createPipelineSlide('start_edtech_s5', PALETTES.neoBrutalist, {
      title: 'Arsitektur Alur Kerja & Proses',
      leadText: 'Tahapan sistematis dari masukan awal hingga output terverifikasi',
      steps: [
        {
                "step": "1",
                "title": "Tantangan Cerita",
                "desc": "Murid dihadapkan pada misteri di dunia virtual yang hanya bisa dipecahkan dengan logika.",
                "techBadge": "Game Quest"
        },
        {
                "step": "2",
                "title": "Penyusunan Kode",
                "desc": "Murid menyusun logika loop, kondisi if-else, dan variabel untuk menyelesaikan misi.",
                "techBadge": "Blockly & Python"
        },
        {
                "step": "3",
                "title": "Uji Eksekusi Game",
                "desc": "Karakter bergerak menjalankan instruksi kode murid dengan feedback animasi seru.",
                "techBadge": "Interactive Canvas"
        },
        {
                "step": "4",
                "title": "Laporan Guru & Ortu",
                "desc": "Dasbor memetakan kekuatan nalar spasial, pemecahan masalah, dan kecepatan siswa.",
                "techBadge": "Parent Dashboard"
        }
],
    }),
    createMetricsSlide('start_edtech_s6', PALETTES.neoBrutalist, {
      title: 'Pencapaian Kunci & Hasil Pengukuran',
      subtitle: 'Validasi keberhasilan berbasis data kuantitatif',
      metrics: [
        {
                "value": "250,000+",
                "label": "Siswa Aktif Belajar",
                "trend": "+18% MoM",
                "desc": "Tersebar di 650 sekolah swasta dan madrasah percontohan nasional."
        },
        {
                "value": "42 Menit",
                "label": "Rata-rata Waktu Belajar Harian",
                "trend": "Keterlibatan Sangat Tinggi",
                "desc": "Murid belajar mandiri tanpa perlu dipaksa berkat mekanisme tantangan harian berhadiah lencana."
        },
        {
                "value": "$85,000",
                "label": "Monthly Recurring Revenue",
                "trend": "Langganan B2B Sekolah",
                "desc": "Paket lisensi tahunan per sekolah dengan tingkat pembaruan kontrak 94%."
        }
],
    }),
    createComparisonSlide('start_edtech_s7', PALETTES.neoBrutalist, {
      title: 'Analisis Komparatif Solusi',
      leftTitle: "Metode Pengajaran IT Konvensional",
      leftBadge: "Metode Lama",
      leftPoints: ["Menghafal rumus sintaks di papan tulis tanpa praktik langsung di komputer.","Tugas koding monokrom yang membuat anak frustrasi ketika terjadi error tanda titik koma.","Guru kewalahan memeriksa pekerjaan puluhan murid satu per satu secara manual."],
      rightTitle: "KodingKids Interactive Platform",
      rightBadge: "Solusi Kami",
      rightPoints: ["Belajar langsung melalui animasi visual interaktif yang memberi umpan balik ceria.","Anak diajak memahami logika berpikir runut (computational thinking) sejak usia dini.","Dasbor otomatis menilai tugas dan mengidentifikasi konsep mana yang belum dipahami murid."],
    }),
    createTimelineSlide('start_edtech_s8', PALETTES.neoBrutalist, {
      title: 'Peta Jalan & Jadwal Eksekusi',
      leadText: 'Rencana kerja bertahap untuk menjaga ketepatan waktu luaran',
      phases: [
        {
                "phase": "Tahun 1",
                "period": "Kurikulum",
                "title": "Pengembangan Modul K-6",
                "deliverables": "120 misi petualangan terintegrasi standar kurikulum nasional.",
                "status": "Selesai"
        },
        {
                "phase": "Tahun 2",
                "period": "Kemitraan",
                "title": "Kemitraan 650 Sekolah",
                "deliverables": "Pelatihan 1,800 guru sekolah dasar di 12 kota besar.",
                "status": "Selesai"
        },
        {
                "phase": "Tahun 3",
                "period": "Ekspansi",
                "title": "Target 1 Juta Murid Regional",
                "deliverables": "Peluncuran versi multibahasa untuk pasar Malaysia dan Filipina.",
                "status": "Berjalan"
        }
],
    }),
    createTeamSlide('start_edtech_s9', PALETTES.neoBrutalist, {
      title: 'Tim Pengembang & Kepemimpinan Proyek',
      subtitle: 'Sinergi keahlian lintas fungsi yang menjamin kualitas eksekusi',
      members: [
        {
                "name": "Rifki Pratama",
                "role": "Chief Executive Officer",
                "background": "Mantan game developer di Gameloft dan pemerhati pendidikan anak.",
                "tag": "Game Design"
        },
        {
                "name": "Alika Siregar, M.Ed.",
                "role": "Chief Curriculum Officer",
                "background": "Magister Teknologi Pendidikan Harvard University, spesialis kurikulum STEM.",
                "tag": "Kurikulum"
        },
        {
                "name": "Dimas Nugroho",
                "role": "Head of Engineering",
                "background": "Senior Frontend Engineer spesialis performa WebGL dan animasi kanvas interaktif.",
                "tag": "Teknologi"
        }
],
    }),
    createQuoteSlide('start_edtech_s10', PALETTES.neoBrutalist, {
      quote: "Anak-anak kami tidak sabar menunggu hari pelajaran komputer tiba. KodingKids membuktikan bahwa belajar logika pemrograman bisa semenarik bermain game favorit mereka.",
      author: "Ibu Ratna Dewi",
      role: "Kepala Sekolah Dasar",
      companyOrContext: "SD Bina Nusantara Mandiri",
      metricHighlight: "Apresiasi Sekolah Mitra",
    }),
    createProblemSlide('start_edtech_s13', PALETTES.neoBrutalist, {
      title: 'Manajemen Risiko & Mitigasi Kendala',
      leadText: 'Identifikasi potensi risiko dan prosedur antisipasi terstruktur',
      cards: [
        { tag: 'Operasional', title: 'Kesiapan Infrastruktur & Sistem', desc: 'Pemeliharaan berkala dan sistem cadangan otomatis mencegah kegagalan fatal.', metric: 'Uptime 99.9%' },
        { tag: 'Keamanan', title: 'Perlindungan Data & Enkripsi', desc: 'Penerapan standar enkripsi AES-256 dan protokol otentikasi multi-faktor.', metric: 'AES-256 Ready' },
        { tag: 'Adopsi', title: 'Pendampingan Pengguna', desc: 'Modul panduan mandiri dan dukungan pelanggan responsif 24/7.', metric: 'NPS Score 78' },
      ],
    }),
    createClosingSlide('start_edtech_s14', PALETTES.neoBrutalist, {
      title: "Mempersiapkan Generasi Emas Masa Depan",
      message: "Kami mengumpulkan $1.5M putaran Seed untuk mendanai produksi konten kelas menengah atas dan ekspansi ke 3,000 sekolah negeri.",
      contact: {
        "email": "rifki@kodingkids.id",
        "website": "https://kodingkids.id/pitch"
},
    })
  ],
};
