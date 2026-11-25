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

export const modernTypographyExhibition12: TemplateDefinition = {
  id: "creat_modern_typography_12",
  name: "Pameran Tipografi & Eksperimen Visual Huruf (12 Slide)",
  category: "graphic",
  description: "Format kuratorial pameran tipografi 12 slide: anatomi huruf kustom, eksplorasi rupa aksara nusantara modern, tipografi kinetik interaktif, dan katalog instalasi galeri.",
  icon: "Type",
  badge: "12 Slide • Eksperimen Tipografi",
  slides: [
    createCoverSlide('creat_modern_s1', PALETTES.neoBrutalist, {
      kicker: "Contemporary Typography Exhibition Catalog 2026",
      title: "Aksara Baru: Menafsir Ulang Rupa Huruf Nusantara",
      subtitle: "Katalog Kuratorial Pameran Tipografi Eksperimental Memadukan Tradisi Aksara Kuno dengan Estetika Neo-Brutalisme Digital Kontemporer",
      author: "Kurator Pameran Tipografi Kontemporer",
      institutionOrRole: "Galeri Desain & Seni Grafis Nasional",
      badgeText: "12 Slide • Eksperimen Tipografi",
    }),
    createAgendaSlide('creat_modern_s2', PALETTES.neoBrutalist, {
      title: 'Struktur Agenda & Pembahasan',
      subtitle: 'Ikhtisar topik utama yang dipaparkan secara berurutan',
      items: [
        { number: '01', title: 'Latar Belakang & Tantangan', desc: 'Identifikasi pokok masalah dan urgensi pemecahan.' },
        { number: '02', title: 'Pilar Solusi & Metodologi', desc: 'Kerangka kerja terintegrasi dan keunggulan teknologi.' },
        { number: '03', title: 'Metrik & Bukti Kinerja', desc: 'Hasil pengujian empiris dan pencapaian terukur.' },
        { number: '04', title: 'Rencana Eksekusi & Penutup', desc: 'Jadwal kerja, kesimpulan, dan tanya jawab.' },
      ],
    }),
    createProblemSlide('creat_modern_s3', PALETTES.neoBrutalist, {
      title: 'Tantangan Utama & Rumusan Masalah',
      leadText: 'Faktor pembatas efisiensi dan hambatan di lapangan',
      cards: [
        {
                "tag": "Tersisih",
                "title": "Aksara Tradisional Terancam Punah",
                "desc": "Generasi muda tidak lagi mengenali aksara Jawa, Bali, atau Batak dalam kehidupan sehari-hari.",
                "metric": "Aksara Ditinggalkan"
        },
        {
                "tag": "Monoton",
                "title": "Tipografi Digital Terlalu Seragam",
                "desc": "Mayoritas desainer hanya menggunakan font sans-serif geometris netral yang membosankan.",
                "metric": "Dominasi Sans-Serif"
        },
        {
                "tag": "Statik",
                "title": "Kurangnya Eksplorasi Tipografi Kinetik",
                "desc": "Huruf masih diperlakukan sebagai elemen statis kaku tanpa memanfaatkan potensi gerak interaktif.",
                "metric": "Desain Statis"
        }
],
    }),
    createSolutionSlide('creat_modern_s4', PALETTES.neoBrutalist, {
      title: 'Pilar Solusi & Nilai Tambah',
      leadText: 'Pendekatan strategis yang menjawab kebutuhan pengguna secara tuntas',
      pillars: [
        {
                "tag": "Reinterpretasi",
                "title": "Aksara Tradisional Siluet Baru",
                "desc": "Menyuling lekuk aksara kuno menjadi glif modern berbobot tebal yang memikat di layar ponsel.",
                "highlight": "Glif Tradisi Modern"
        },
        {
                "tag": "Kinetik",
                "title": "Tipografi Variabel Responsif Suara",
                "desc": "Bentuk huruf yang bergoyang dan membesar dinamis mengikuti ritme nada suara di galeri.",
                "highlight": "Audio-Reactive Type"
        },
        {
                "tag": "Arsip",
                "title": "Open-Type Aksara untuk Publik",
                "desc": "Seluruh font hasil eksperimen dirilis secara gratis di platform digital untuk desainer muda.",
                "highlight": "Font Gratis Terbuka"
        }
],
    }),
    createPipelineSlide('creat_modern_s5', PALETTES.neoBrutalist, {
      title: 'Arsitektur Alur Kerja & Proses',
      leadText: 'Tahapan sistematis dari masukan awal hingga output terverifikasi',
      steps: [
        {
                "step": "1",
                "title": "Riset Filologi Naskah Kuno",
                "desc": "Mempelajari bentuk goresan daun lontar kuno di Museum Nasional bersama ahli filologi.",
                "techBadge": "Naskah Kuno Lontar"
        },
        {
                "step": "2",
                "title": "Sketsa Kaligrafi Manual",
                "desc": "Menarik garis huruf memakai pena kuas bambu sebelum mendigitalkannya ke komputer.",
                "techBadge": "Manual Brush Ink"
        },
        {
                "step": "3",
                "title": "Digitalisasi Kurva Vektor Bezier",
                "desc": "Menyempurnakan titik jangkar kurva di Glyphs App dan menyusun aturan ligature otomatis.",
                "techBadge": "Glyphs App Vector"
        },
        {
                "step": "4",
                "title": "Instalasi Sensor Interaktif",
                "desc": "Memprogram kanvas tipografi kinetik di galeri menggunakan kode WebGL dan sensor gerak.",
                "techBadge": "WebGL Interactive"
        }
],
    }),
    createMetricsSlide('creat_modern_s6', PALETTES.neoBrutalist, {
      title: 'Pencapaian Kunci & Hasil Pengukuran',
      subtitle: 'Validasi keberhasilan berbasis data kuantitatif',
      metrics: [
        {
                "value": "18 Jenis Huruf",
                "label": "Keluarga Font Baru Diciptakan",
                "trend": "Koleksi Eksklusif",
                "desc": "Mencakup variasi bobot dari hairline ultra-tipis hingga black monster tebal bertaring."
        },
        {
                "value": "25,000+",
                "label": "Unduhan Font Komunitas Desainer",
                "trend": "Dipakai di Poster & Musik",
                "desc": "Karya huruf kini menghiasi poster konser musik independen, sampul buku, dan kaos distro."
        },
        {
                "value": "12 Hari",
                "label": "Durasi Pameran di Galeri Seni",
                "trend": "Dihadiri 15,000 Pengunjung",
                "desc": "Membangkitkan kembali rasa bangga generasi muda terhadap kekayaan visual aksara leluhur."
        }
],
    }),
    createComparisonSlide('creat_modern_s7', PALETTES.neoBrutalist, {
      title: 'Analisis Komparatif Solusi',
      leftTitle: "Pendekatan Pelestarian Formal Konvensional",
      leftBadge: "Metode Lama",
      leftPoints: ["Aksara hanya diajarkan di kelas sekolah sebagai hafalan rumus yang menakutkan.","Tidak ada peremajaan bentuk rupa huruf sehingga tampak kuno dan sulit diterapkan di desain masa kini.","Dianggap barang antik museum yang tidak memiliki relevansi dengan budaya pop generasi muda."],
      rightTitle: "Pendekatan Pameran Aksara Baru",
      rightBadge: "Solusi Kami",
      rightPoints: ["Aksara diubah menjadi bentuk seni grafis jalanan (streetwear) yang keren dan modis.","Menjadi bagian dari visual video musik dan tipografi dinamis media sosial kekinian.","Menginspirasi desainer muda untuk bangga menggunakan identitas rupa bangsa sendiri."],
    }),
    createTimelineSlide('creat_modern_s8', PALETTES.neoBrutalist, {
      title: 'Peta Jalan & Jadwal Eksekusi',
      leadText: 'Rencana kerja bertahap untuk menjaga ketepatan waktu luaran',
      phases: [
        {
                "phase": "Riset",
                "period": "Bulan 1-3",
                "title": "Eksplorasi Museum & Kaligrafi",
                "deliverables": "Kurasi 100 naskah kuno dan sketsa eksplorasi bentuk huruf analog.",
                "status": "Selesai"
        },
        {
                "phase": "Digital",
                "period": "Bulan 4-6",
                "title": "Rekayasa Font Vektor Digital",
                "deliverables": "Pembuatan 18 file font format OTF/WOFF2 berlisensi terbuka.",
                "status": "Selesai"
        },
        {
                "phase": "Pameran",
                "period": "Bulan 7",
                "title": "Pembukaan Pameran di Galeri Seni",
                "deliverables": "Instalasi tipografi kinetik interaktif dan penjualan buku katalog fisik.",
                "status": "Selesai"
        }
],
    }),
    createTeamSlide('creat_modern_s9', PALETTES.neoBrutalist, {
      title: 'Tim Pengembang & Kepemimpinan Proyek',
      subtitle: 'Sinergi keahlian lintas fungsi yang menjamin kualitas eksekusi',
      members: [
        {
                "name": "Kurnia Wicaksono",
                "role": "Kurator Pameran & Type Designer",
                "background": "Perancang huruf kustom yang karyanya telah dipakai oleh merek mode internasional.",
                "tag": "Kurator Utama"
        },
        {
                "name": "Ratna Paramitha",
                "role": "Interactive Media Artist",
                "background": "Seniman media baru yang memprogram proyeksi grafis tipografi responsif suara.",
                "tag": "Seni Interaktif"
        },
        {
                "name": "Prof. Dr. Warsito",
                "role": "Pakar Filologi Naskah Nusantara",
                "background": "Peneliti aksara kuno nusantara dari Pusat Dokumentasi Kebudayaan Nasional.",
                "tag": "Penasehat Sejarah"
        }
],
    }),
    createQuoteSlide('creat_modern_s10', PALETTES.neoBrutalist, {
      quote: "Huruf bukan sekadar alat pembawa pesan teks. Huruf adalah tubuh dari kebudayaan itu sendiri. Saat kita menggambar ulang aksara leluhur, kita sedang menghidupkan kembali roh peradaban kita.",
      author: "Kurnia Wicaksono",
      role: "Kurator Pameran",
      companyOrContext: "Galeri Desain & Seni Grafis Nasional",
      metricHighlight: "Filosofi Aksara Baru",
    }),
    createClosingSlide('creat_modern_s12', PALETTES.neoBrutalist, {
      title: "Unduh Font Aksara Baru Secara Gratis",
      message: "Seluruh koleksi font eksperimental dapat diunduh bebas untuk proyek non-komersial Anda melalui repositori resmi pameran kami.",
      contact: {
        "email": "aksara@galeridesain.id",
        "website": "https://galeridesain.id/aksarabaru"
},
    })
  ],
};
