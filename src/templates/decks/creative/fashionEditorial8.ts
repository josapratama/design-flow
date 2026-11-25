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

export const fashionEditorial8: TemplateDefinition = {
  id: "creat_fashion_editorial_8",
  name: "Editorial Lookbook Fashion & Kurasi Koleksi (8 Slide)",
  category: "graphic",
  description: "Format editorial lookbook 8 slide mewah: narasi tema koleksi busana, palet kain tekstil, showcase fotografi model monokrom/warna, dan daftar butik rekanan.",
  icon: "Package",
  badge: "8 Slide • Fashion Editorial",
  slides: [
    createCoverSlide('creat_fashio_s1', PALETTES.editorialLight, {
      kicker: "Autumn / Winter Editorial Lookbook 2026",
      title: "Tenun Hening: Dialog Antara Serat Alam Nusantara & Siluet Kontemporer",
      subtitle: "Koleksi Busana Ramah Lingkungan Berbahan Pewarna Alami Tanaman Mangrove dan Sutra Liar Pintal Tangan",
      author: "Studio Perancang Busana Lestari",
      institutionOrRole: "Maison de Nusantara Fashion House",
      badgeText: "8 Slide • Fashion Editorial",
    }),
    createAgendaSlide('creat_fashio_s2', PALETTES.editorialLight, {
      title: 'Struktur Agenda & Pembahasan',
      subtitle: 'Ikhtisar topik utama yang dipaparkan secara berurutan',
      items: [
        { number: '01', title: 'Latar Belakang & Tantangan', desc: 'Identifikasi pokok masalah dan urgensi pemecahan.' },
        { number: '02', title: 'Pilar Solusi & Metodologi', desc: 'Kerangka kerja terintegrasi dan keunggulan teknologi.' },
        { number: '03', title: 'Metrik & Bukti Kinerja', desc: 'Hasil pengujian empiris dan pencapaian terukur.' },
        { number: '04', title: 'Rencana Eksekusi & Penutup', desc: 'Jadwal kerja, kesimpulan, dan tanya jawab.' },
      ],
    }),
    createProblemSlide('creat_fashio_s3', PALETTES.editorialLight, {
      title: 'Tantangan Utama & Rumusan Masalah',
      leadText: 'Faktor pembatas efisiensi dan hambatan di lapangan',
      cards: [
        {
                "tag": "Limbah",
                "title": "Krisis Sampah Fast Fashion Dunia",
                "desc": "Industri pakaian cepat saji menghasilkan 92 juta ton limbah kain yang dibakar setiap tahun.",
                "metric": "92 Juta Ton Limbah"
        },
        {
                "tag": "Racun",
                "title": "Pewarna Tekstil Kimia Meracuni Sungai",
                "desc": "Zat pewarna azo sintetis merusak ekosistem sungai dan membahayakan kesehatan kulit.",
                "metric": "Pencemaran Air"
        },
        {
                "tag": "Tradisi",
                "title": "Penenun Tradisional Kehilangan Generasi",
                "desc": "Ketiadaan apresiasi ekonomi membuat perajin tenun tua tidak memiliki penerus generasi muda.",
                "metric": "Penenun Berkurang"
        }
],
    }),
    createSolutionSlide('creat_fashio_s4', PALETTES.editorialLight, {
      title: 'Pilar Solusi & Nilai Tambah',
      leadText: 'Pendekatan strategis yang menjawab kebutuhan pengguna secara tuntas',
      pillars: [
        {
                "tag": "Organik",
                "title": "Pewarna Alami 100% Nabati",
                "desc": "Diekstrak dari daun tarum, kayu tingi, dan kulit buah jolawe yang dapat dikomposkan kembali ke tanah.",
                "highlight": "Zero Toxic Dyes"
        },
        {
                "tag": "Siluet",
                "title": "Siluet Minimalis Abadi (Timeless)",
                "desc": "Potongan longgar elegan yang nyaman dikenakan bertahun-tahun melampaui tren musiman sesaat.",
                "highlight": "Desain Sepanjang Masa"
        },
        {
                "tag": "Sirkular",
                "title": "Prinsip Daur Ulang Perca Penuh",
                "desc": "Sisa potongan kain dirajut kembali menjadi aksesori tas dan detail kancing artistik unik.",
                "highlight": "Nol Sisa Kain"
        }
],
    }),
    createPipelineSlide('creat_fashio_s5', PALETTES.editorialLight, {
      title: 'Arsitektur Alur Kerja & Proses',
      leadText: 'Tahapan sistematis dari masukan awal hingga output terverifikasi',
      steps: [
        {
                "step": "1",
                "title": "Pemintalan Benang Sutra",
                "desc": "Benang sutra liar ulat krisan dipintal tangan oleh kelompok mama di Flores.",
                "techBadge": "Handspun Silk"
        },
        {
                "step": "2",
                "title": "Pencelupan Ramah Lingkungan",
                "desc": "Pencelupan berulang hingga 14 kali menggunakan pasta ekstrak indigofera murni.",
                "techBadge": "Natural Indigo"
        },
        {
                "step": "3",
                "title": "Penenunan Kisi Tradisional",
                "desc": "Ditenun menggunakan alat tenun bukan mesin (ATBM) dengan motif geometris hening.",
                "techBadge": "ATBM Weaving"
        },
        {
                "step": "4",
                "title": "Penjahitan Butik Presisi",
                "desc": "Penyelesaian kampuh perancis dan lubang kancing jahitan tangan oleh penjahit ahli.",
                "techBadge": "Couture Finish"
        }
],
    }),
    createMetricsSlide('creat_fashio_s6', PALETTES.editorialLight, {
      title: 'Pencapaian Kunci & Hasil Pengukuran',
      subtitle: 'Validasi keberhasilan berbasis data kuantitatif',
      metrics: [
        {
                "value": "100%",
                "label": "Bahan Baku Serat Alami Terurai",
                "trend": "Biodegradable Penuh",
                "desc": "Kain busana dapat terurai secara alami di dalam tanah tanpa meninggalkan mikroplastik."
        },
        {
                "value": "45 Hari",
                "label": "Waktu Pengerjaan per Lembar Kain",
                "trend": "Karya Kriya Luhur",
                "desc": "Setiap busana memiliki cerita dan nomor seri kurasi yang ditandatangani oleh sang penenun."
        },
        {
                "value": "18 Butik",
                "label": "Toko Ritel Mewah di 6 Negara",
                "trend": "Tokyo, Paris, Milan",
                "desc": "Membawa karya adiluhung perajin kain nusantara ke panggung mode internasional bergengsi."
        }
],
    }),
    createComparisonSlide('creat_fashio_s7', PALETTES.editorialLight, {
      title: 'Analisis Komparatif Solusi',
      leftTitle: "Pakaian Fast Fashion Massal",
      leftBadge: "Metode Lama",
      leftPoints: ["Dibuat dari serat poliester plastik yang melepaskan ribuan serat mikro saat dicuci.","Dijahit di pabrik dengan upah buruh di bawah standar dan kondisi kerja berbahaya.","Kualitas jahitan mudah sobek dan rusak setelah 5 kali pencucian di mesin cuci."],
      rightTitle: "Koleksi Tenun Hening (Slow Fashion)",
      rightBadge: "Solusi Kami",
      rightPoints: ["Terbuat dari serat sutra dan katun organik yang bernapas sejuk di kulit tropis.","Memberikan upah adil 3x lipat di atas upah minimum kepada para ibu penenun desa.","Kualitas kain semakin halus dan memiliki karakter warna yang semakin indah seiring waktu."],
    }),
    createTimelineSlide('creat_fashio_s8', PALETTES.editorialLight, {
      title: 'Peta Jalan & Jadwal Eksekusi',
      leadText: 'Rencana kerja bertahap untuk menjaga ketepatan waktu luaran',
      phases: [
        {
                "phase": "Kurasi",
                "period": "Semester 1",
                "title": "Riset Tanaman Pewarna & Tenun",
                "deliverables": "Pengembangan 12 motif tenun baru bersama kelompok perajin dampingan.",
                "status": "Selesai"
        },
        {
                "phase": "Produksi",
                "period": "Semester 2",
                "title": "Pembuatan 150 Busana Edisi Terbatas",
                "deliverables": "Penjahitan koleksi mantel, kemeja, dan gaun santai berstandar adibusana.",
                "status": "Selesai"
        },
        {
                "phase": "Pameran",
                "period": "Musim Gugur",
                "title": "Peragaan Busana Paris Fashion Week",
                "deliverables": "Showcase koleksi di hadapan pembeli butik mewah dan editor majalah Vogue.",
                "status": "Selesai"
        }
],
    }),
    createClosingSlide('creat_fashio_s9', PALETTES.editorialLight, {
      title: "Koleksi Tersedia Secara Terbatas",
      message: "Koleksi Tenun Hening dapat dipesan melalui sistem pre-order butik daring kami atau melalui janji temu pribadi di galeri kami di Jakarta dan Bali.",
      contact: {
        "email": "concierge@maisondenusantara.com",
        "website": "https://maisondenusantara.com/tenun-hening"
},
    })
  ],
};
