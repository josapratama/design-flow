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

export const brandIdentity14: TemplateDefinition = {
  id: "creat_brand_identity_14",
  name: "Brand Identity Guidelines & Style Manual (14 Slide)",
  category: "graphic",
  description: "Panduan lengkap 14 slide identitas merek: filosofi logo, palet warna primer/sekunder, tipografi, fotografi, stationery, dan aturan larangan penerapan.",
  icon: "Sparkles",
  badge: "14 Slide • Brand Manual",
  slides: [
    createCoverSlide('creat_brand__s1', PALETTES.neoBrutalist, {
      kicker: "Official Brand Style Guide 2026",
      title: "Kinetix Studio: Identitas Visual & Panduan Gaya Merek",
      subtitle: "Standarisasi penerapan logo, sistem warna, tata letak editorial, dan suara kepribadian merek di seluruh media komunikasi",
      author: "Kinetix Brand Architecture Team",
      institutionOrRole: "Studio Desain & Konsultan Kreatif",
      badgeText: "14 Slide • Brand Manual",
    }),
    createAgendaSlide('creat_brand__s2', PALETTES.neoBrutalist, {
      title: 'Struktur Agenda & Pembahasan',
      subtitle: 'Ikhtisar topik utama yang dipaparkan secara berurutan',
      items: [
        { number: '01', title: 'Latar Belakang & Tantangan', desc: 'Identifikasi pokok masalah dan urgensi pemecahan.' },
        { number: '02', title: 'Pilar Solusi & Metodologi', desc: 'Kerangka kerja terintegrasi dan keunggulan teknologi.' },
        { number: '03', title: 'Metrik & Bukti Kinerja', desc: 'Hasil pengujian empiris dan pencapaian terukur.' },
        { number: '04', title: 'Rencana Eksekusi & Penutup', desc: 'Jadwal kerja, kesimpulan, dan tanya jawab.' },
      ],
    }),
    createProblemSlide('creat_brand__s3', PALETTES.neoBrutalist, {
      title: 'Tantangan Utama & Rumusan Masalah',
      leadText: 'Faktor pembatas efisiensi dan hambatan di lapangan',
      cards: [
        {
                "tag": "Distorsi",
                "title": "Penerapan Logo yang Salah Rasio",
                "desc": "Banyak cabang merentangkan logo tanpa menjaga rasio aspek atau memakai warna sembarangan.",
                "metric": "Pelanggaran Brand 40%"
        },
        {
                "tag": "Inkonsisten",
                "title": "Materi Promosi Tidak Senada",
                "desc": "Brosur, media sosial, dan slide presentasi terlihat seperti berasal dari tiga perusahaan berbeda.",
                "metric": "Inkonsistensi Visual"
        },
        {
                "tag": "Cetak",
                "title": "Kualitas Cetak Kusam & Pudar",
                "desc": "Pencetakan memakai profil warna RGB mengakibatkan warna biru tampak kusam dan pudar.",
                "metric": "Komplain Cetak 25%"
        }
],
    }),
    createSolutionSlide('creat_brand__s4', PALETTES.neoBrutalist, {
      title: 'Pilar Solusi & Nilai Tambah',
      leadText: 'Pendekatan strategis yang menjawab kebutuhan pengguna secara tuntas',
      pillars: [
        {
                "tag": "Geometris",
                "title": "Bentuk Geometris Presisi",
                "desc": "Logo dibangun di atas kisi proporsi emas yang melambangkan kecepatan, kestabilan, dan inovasi.",
                "highlight": "Golden Ratio"
        },
        {
                "tag": "Kontras",
                "title": "Palet Warna Kontras Tinggi",
                "desc": "Kombinasi warna biru elektrik dan kuning cerah yang menarik perhatian seketika di pameran.",
                "highlight": "High-Impact Visibility"
        },
        {
                "tag": "Lugas",
                "title": "Suara Kepribadian Lugas",
                "desc": "Berbicara dengan tegas, percaya diri, tanpa basa-basi, dan berfokus pada hasil karya nyata.",
                "highlight": "Bold & Direct Voice"
        }
],
    }),
    createPipelineSlide('creat_brand__s5', PALETTES.neoBrutalist, {
      title: 'Arsitektur Alur Kerja & Proses',
      leadText: 'Tahapan sistematis dari masukan awal hingga output terverifikasi',
      steps: [
        {
                "step": "1",
                "title": "Ruang Kosong Bebas (Clearspace)",
                "desc": "Batas ruang kosong di sekitar logo minimal setinggi huruf K untuk menjaga keterbacaan.",
                "techBadge": "Clearspace 1.5x"
        },
        {
                "step": "2",
                "title": "Ukuran Minimum Layar & Cetak",
                "desc": "Ukuran cetak terkecil adalah 25mm dan untuk layar digital minimal 80 pixel lebar.",
                "techBadge": "Min Scale Guard"
        },
        {
                "step": "3",
                "title": "Tata Letak Grid Modular 12 Kolom",
                "desc": "Sistem kisi modular untuk tata letak poster, kartu nama, brosur, dan situs web resmi.",
                "techBadge": "12-Column Grid"
        },
        {
                "step": "4",
                "title": "Hierarki Pasangan Huruf",
                "desc": "Penggunaan font Display sans-serif tebal untuk judul dan font humanis untuk badan naskah.",
                "techBadge": "Typography Stack"
        }
],
    }),
    createMetricsSlide('creat_brand__s6', PALETTES.neoBrutalist, {
      title: 'Pencapaian Kunci & Hasil Pengukuran',
      subtitle: 'Validasi keberhasilan berbasis data kuantitatif',
      metrics: [
        {
                "value": "100%",
                "label": "Kepatuhan Aset Seluruh Media",
                "trend": "Semua Channel Selaras",
                "desc": "Seluruh materi pemasaran menggunakan template resmi dari brand portal internal."
        },
        {
                "value": "3.2x",
                "label": "Tingkat Pengenalan Merek",
                "trend": "Survei Pasar Konsumen",
                "desc": "Responden langsung mengenali warna dan siluet logo dalam waktu kurang dari 1 detik."
        },
        {
                "value": "0 Retur",
                "label": "Kesalahan Cetak Vendor Rekanan",
                "trend": "Standar Pantone/CMYK",
                "desc": "Panduan kode warna Pantone akurat mencegah biaya cetak ulang yang sia-sia."
        }
],
    }),
    createComparisonSlide('creat_brand__s7', PALETTES.neoBrutalist, {
      title: 'Analisis Komparatif Solusi',
      leftTitle: "Hal yang Dilarang Keras Dilakukan",
      leftBadge: "Metode Lama",
      leftPoints: ["Mengubah warna logo menjadi gradasi pelangi atau warna di luar palet resmi.","Memutar atau memiringkan sudut logo secara sembarangan.","Menambahkan efek bayangan tebal murahan atau efek timbul 3D yang berlebihan."],
      rightTitle: "Penerapan yang Direkomendasikan",
      rightBadge: "Solusi Kami",
      rightPoints: ["Menggunakan logo warna penuh di atas latar belakang putih bersih atau gelap pekat.","Menggunakan versi monokrom putih bersih saat diletakkan di atas foto berwarna.","Memastikan ruang kosong (clearspace) di sekeliling logo selalu terjaga bebas."],
    }),
    createTimelineSlide('creat_brand__s8', PALETTES.neoBrutalist, {
      title: 'Peta Jalan & Jadwal Eksekusi',
      leadText: 'Rencana kerja bertahap untuk menjaga ketepatan waktu luaran',
      phases: [
        {
                "phase": "Peluncuran",
                "period": "Bulan 1",
                "title": "Sosialisasi Internal Seluruh Karyawan",
                "deliverables": "Distribusi brand book dan paket aset digital kepada seluruh kantor cabang.",
                "status": "Selesai"
        },
        {
                "phase": "Cetak",
                "period": "Bulan 2",
                "title": "Penggantian Seluruh Perlengkapan Kantor",
                "deliverables": "Pencetakan kartu nama baru, seragam staf, dan kop surat resmi.",
                "status": "Selesai"
        },
        {
                "phase": "Digital",
                "period": "Bulan 3",
                "title": "Pembaruan Website & Media Sosial",
                "deliverables": "Peluncuran antarmuka web baru dan template postingan Instagram/LinkedIn.",
                "status": "Berjalan"
        }
],
    }),
    createTeamSlide('creat_brand__s9', PALETTES.neoBrutalist, {
      title: 'Tim Pengembang & Kepemimpinan Proyek',
      subtitle: 'Sinergi keahlian lintas fungsi yang menjamin kualitas eksekusi',
      members: [
        {
                "name": "Arga Wicaksono",
                "role": "Brand Director",
                "background": "Perancang identitas merek berpengalaman menangani 80+ klien korporasi terkemuka.",
                "tag": "Direktur Kreatif"
        },
        {
                "name": "Clara Setyawati",
                "role": "Senior Typographer",
                "background": "Spesialis perancangan huruf khusus dan tata letak editorial internasional.",
                "tag": "Tipografi"
        },
        {
                "name": "Reza Fahmi",
                "role": "Production Asset Manager",
                "background": "Pengelola perpustakaan aset digital dan pengarah teknis produksi cetak.",
                "tag": "Produksi"
        }
],
    }),
    createQuoteSlide('creat_brand__s10', PALETTES.neoBrutalist, {
      quote: "Merek yang kuat bukanlah yang memiliki logo paling rumit, melainkan yang memiliki kedisiplinan tertinggi dalam menjaga konsistensi identitasnya di setiap sentuhan pelanggan.",
      author: "Arga Wicaksono",
      role: "Brand Director",
      companyOrContext: "Kinetix Studio",
      metricHighlight: "Prinsip Identitas Abadi",
    }),
    createProblemSlide('creat_brand__s13', PALETTES.neoBrutalist, {
      title: 'Manajemen Risiko & Mitigasi Kendala',
      leadText: 'Identifikasi potensi risiko dan prosedur antisipasi terstruktur',
      cards: [
        { tag: 'Operasional', title: 'Kesiapan Infrastruktur & Sistem', desc: 'Pemeliharaan berkala dan sistem cadangan otomatis mencegah kegagalan fatal.', metric: 'Uptime 99.9%' },
        { tag: 'Keamanan', title: 'Perlindungan Data & Enkripsi', desc: 'Penerapan standar enkripsi AES-256 dan protokol otentikasi multi-faktor.', metric: 'AES-256 Ready' },
        { tag: 'Adopsi', title: 'Pendampingan Pengguna', desc: 'Modul panduan mandiri dan dukungan pelanggan responsif 24/7.', metric: 'NPS Score 78' },
      ],
    }),
    createClosingSlide('creat_brand__s14', PALETTES.neoBrutalist, {
      title: "Unduh Seluruh Aset Vektor Resmi Kami",
      message: "File logo format SVG, EPS, PDF, dan panduan kode warna Pantone dapat diunduh langsung melalui brand portal resmi perusahaan.",
      contact: {
        "email": "brand@kinetix.design",
        "website": "https://brand.kinetix.design"
},
    })
  ],
};
