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

export const developerTools12: TemplateDefinition = {
  id: "start_developer_tools_12",
  name: "DevTools & Open Source Monetization Deck (12 Slide)",
  category: "slide",
  description: "Pitch deck 12 slide piranti pengembang: adopsi GitHub star, metrik developer bottoms-up, arsitektur open-core, dan konversi lisensi enterprise.",
  icon: "Terminal",
  badge: "12 Slide • DevTools",
  slides: [
    createCoverSlide('start_develo_s1', PALETTES.cyberDark, {
      kicker: "Developer Infrastructure Pitch Deck • 2026",
      title: "SpeedDB: Real-Time In-Memory SQLite Cache for Edge Workers",
      subtitle: "Menghadirkan query SQL berkecepatan mikrodetik pada Cloudflare Workers dan Vercel Edge dengan replikasi sinkron instan",
      author: "Reza Anugrah & Tim Inti Open-Source",
      institutionOrRole: "SpeedDB Systems Inc.",
      badgeText: "12 Slide • DevTools",
    }),
    createAgendaSlide('start_develo_s2', PALETTES.cyberDark, {
      title: 'Struktur Agenda & Pembahasan',
      subtitle: 'Ikhtisar topik utama yang dipaparkan secara berurutan',
      items: [
        { number: '01', title: 'Latar Belakang & Tantangan', desc: 'Identifikasi pokok masalah dan urgensi pemecahan.' },
        { number: '02', title: 'Pilar Solusi & Metodologi', desc: 'Kerangka kerja terintegrasi dan keunggulan teknologi.' },
        { number: '03', title: 'Metrik & Bukti Kinerja', desc: 'Hasil pengujian empiris dan pencapaian terukur.' },
        { number: '04', title: 'Rencana Eksekusi & Penutup', desc: 'Jadwal kerja, kesimpulan, dan tanya jawab.' },
      ],
    }),
    createProblemSlide('start_develo_s3', PALETTES.cyberDark, {
      title: 'Tantangan Utama & Rumusan Masalah',
      leadText: 'Faktor pembatas efisiensi dan hambatan di lapangan',
      cards: [
        {
                "tag": "Jarak",
                "title": "Latensi Database Terpusat Sangat Jauh",
                "desc": "Fungsi edge serverless harus bolak-balik menyeberang benua ke server basis data di Virginia.",
                "metric": "Latensi 180ms"
        },
        {
                "tag": "Koneksi",
                "title": "Batas Koneksi Database Tradisional",
                "desc": "Serverless functions yang melonjak seketika menenggelamkan server PostgreSQL kelebihan koneksi.",
                "metric": "Connection Exhaustion"
        },
        {
                "tag": "Biaya",
                "title": "Biaya Bandwidth Cloud Antar Wilayah Mahal",
                "desc": "Transfer data antar region cloud menyedot 40% dari total tagihan infrastruktur bulanan.",
                "metric": "Tagihan Egress 40%"
        }
],
    }),
    createSolutionSlide('start_develo_s4', PALETTES.cyberDark, {
      title: 'Pilar Solusi & Nilai Tambah',
      leadText: 'Pendekatan strategis yang menjawab kebutuhan pengguna secara tuntas',
      pillars: [
        {
                "tag": "Mikrodetik",
                "title": "Local In-Memory Execution",
                "desc": "Setiap worker edge memiliki salinan database mini yang dieksekusi langsung di memori.",
                "highlight": "Query <500μs"
        },
        {
                "tag": "Sinkronisasi",
                "title": "CRDT Multi-Master Replikasi",
                "desc": "Perubahan data antar benua disinkronkan tanpa konflik menggunakan algoritma bebas kunci.",
                "highlight": "Conflict-Free CRDT"
        },
        {
                "tag": "SQL Lengkap",
                "title": "100% Kompatibel SQLite",
                "desc": "Developer dapat menggunakan kueri SQL biasa tanpa perlu mempelajari bahasa baru.",
                "highlight": "Standard SQLite API"
        }
],
    }),
    createPipelineSlide('start_develo_s5', PALETTES.cyberDark, {
      title: 'Arsitektur Alur Kerja & Proses',
      leadText: 'Tahapan sistematis dari masukan awal hingga output terverifikasi',
      steps: [
        {
                "step": "1",
                "title": "Instalasi Paket NPM",
                "desc": "Developer menambahkan satu baris dependensi npm ke dalam project web mereka.",
                "techBadge": "npm i @speeddb/edge"
        },
        {
                "step": "2",
                "title": "Penyalinan Data Lokal",
                "desc": "Data master di-cache secara otomatis di 300 titik lokasi edge seluruh dunia.",
                "techBadge": "Global Edge Sync"
        },
        {
                "step": "3",
                "title": "Eksekusi Kueri Kilat",
                "desc": "Kueri membaca data dalam hitungan mikrodetik langsung dari RAM terdekat pengguna.",
                "techBadge": "Microsecond Read"
        },
        {
                "step": "4",
                "title": "Penulisan Asinkron",
                "desc": "Operasi penulisan dialirkan kembali ke database master tanpa memblokir respon ke browser.",
                "techBadge": "Background Sync"
        }
],
    }),
    createMetricsSlide('start_develo_s6', PALETTES.cyberDark, {
      title: 'Pencapaian Kunci & Hasil Pengukuran',
      subtitle: 'Validasi keberhasilan berbasis data kuantitatif',
      metrics: [
        {
                "value": "18,500 ★",
                "label": "GitHub Stars di Repositori Publik",
                "trend": "+1,200 Tiap Bulan",
                "desc": "Adopsi organik masif dari komunitas pengembang React, Next.js, dan Rust."
        },
        {
                "value": "250μs",
                "label": "Rata-rata Waktu Kueri Database",
                "trend": "300x Lebih Cepat",
                "desc": "Meniadakan jeda loading data saat pengguna mengeklik halaman aplikasi web."
        },
        {
                "value": "3,200",
                "label": "Tim Pengembang Enterprise Aktif",
                "trend": "Adopsi Bottom-up",
                "desc": "Dipakai oleh insinyur di perusahaan fintech, game online, dan platform media sosial."
        }
],
    }),
    createComparisonSlide('start_develo_s7', PALETTES.cyberDark, {
      title: 'Analisis Komparatif Solusi',
      leftTitle: "Database Cloud Konvensional",
      leftBadge: "Metode Lama",
      leftPoints: ["Setiap permintaan data harus menunggu koneksi TCP/TLS melintasi samudra.","Perlu memasang connection pooler rumit seperti PgBouncer agar server tidak crash.","Biaya langganan membengkak seiring lonjakan trafik pengunjung website."],
      rightTitle: "SpeedDB Embedded Edge Cache",
      rightBadge: "Solusi Kami",
      rightPoints: ["Data sudah berada tepat di kota tempat pengunjung website berada.","Dapat menangani jutaan permintaan bersamaan tanpa khawatir batas koneksi.","Menghemat biaya server hingga 75% karena beban database pusat berkurang drastis."],
    }),
    createTimelineSlide('start_develo_s8', PALETTES.cyberDark, {
      title: 'Peta Jalan & Jadwal Eksekusi',
      leadText: 'Rencana kerja bertahap untuk menjaga ketepatan waktu luaran',
      phases: [
        {
                "phase": "Tahun 1",
                "period": "Open Source",
                "title": "Peluncuran Engine Inti di GitHub",
                "deliverables": "Mencapai 10,000 GitHub stars dan dukungan komunitas developer global.",
                "status": "Selesai"
        },
        {
                "phase": "Tahun 2",
                "period": "Cloud Cloud",
                "title": "Peluncuran SpeedDB Cloud Enterprise",
                "deliverables": "Layanan terkelola berbayar dengan dashboard pemantauan dan garansi SLA 99.99%.",
                "status": "Selesai"
        },
        {
                "phase": "Tahun 3",
                "period": "Kemitraan",
                "title": "Integrasi Platform Resmi",
                "deliverables": "Menjadi addon database resmi di platform Cloudflare, Vercel, dan AWS Lambda.",
                "status": "Berjalan"
        }
],
    }),
    createTeamSlide('start_develo_s9', PALETTES.cyberDark, {
      title: 'Tim Pengembang & Kepemimpinan Proyek',
      subtitle: 'Sinergi keahlian lintas fungsi yang menjamin kualitas eksekusi',
      members: [
        {
                "name": "Reza Anugrah",
                "role": "CEO & Founder",
                "background": "Mantan arsitek infrastruktur database di Twitter/X dan kontributor kernel Linux.",
                "tag": "Systems Engineer"
        },
        {
                "name": "Viktor Lindemann",
                "role": "Lead Core Engine",
                "background": "Pakar bahasa pemrograman Rust dan sistem replikasi konsensus terdistribusi.",
                "tag": "Rust Specialist"
        },
        {
                "name": "Sarah Al-Mansoor",
                "role": "Head of Developer Relations",
                "background": "Mantan technical evangelist di GitHub dengan jaringan komunitas global luas.",
                "tag": "DevRel Lead"
        }
],
    }),
    createQuoteSlide('start_develo_s10', PALETTES.cyberDark, {
      quote: "SpeedDB memangkas waktu loading halaman checkout toko online kami dari 800ms menjadi hanya 45ms. Konversi penjualan kami melonjak seketika.",
      author: "Guillermo Chen",
      role: "Staff Infrastructure Architect",
      companyOrContext: "Global Retail Commerce",
      metricHighlight: "Klien Infrastruktur Utama",
    }),
    createClosingSlide('start_develo_s12', PALETTES.cyberDark, {
      title: "Mendukung Masa Depan Aplikasi Edge Cepat",
      message: "Kami menggalang putaran Seed $2M untuk merekrut engineer sistem inti dan memperluas integrasi ke seluruh ekosistem cloud serverless.",
      contact: {
        "email": "reza@speeddb.dev",
        "website": "https://speeddb.dev/seed"
},
    })
  ],
};
