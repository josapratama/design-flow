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

export const d2cConsumerBrand10: TemplateDefinition = {
  id: "start_d2c_consumer_brand_10",
  name: "D2C Sustainable Lifestyle Pitch Deck (10 Slide)",
  category: "slide",
  description: "Pitch deck 10 slide brand konsumen langsung (D2C): cerita merek, metrik repeat order, margin kotor tinggi, dan strategi penetrasi ritel modern.",
  icon: "Package",
  badge: "10 Slide • D2C Brand",
  slides: [
    createCoverSlide('start_d2c_co_s1', PALETTES.editorialLight, {
      kicker: "Consumer Brand Venture Pitch • 2026",
      title: "EarthKind: Plant-Based Daily Personal Care for Conscious Living",
      subtitle: "Produk perawatan tubuh berbahan dasar nabati lokal ramah lingkungan dengan kemasan isi ulang tanpa sampah plastik (Zero-Waste)",
      author: "Nadia Sastrowardoyo & Maya Utami",
      institutionOrRole: "EarthKind Botanicals Indonesia",
      badgeText: "10 Slide • D2C Brand",
    }),
    createAgendaSlide('start_d2c_co_s2', PALETTES.editorialLight, {
      title: 'Struktur Agenda & Pembahasan',
      subtitle: 'Ikhtisar topik utama yang dipaparkan secara berurutan',
      items: [
        { number: '01', title: 'Latar Belakang & Tantangan', desc: 'Identifikasi pokok masalah dan urgensi pemecahan.' },
        { number: '02', title: 'Pilar Solusi & Metodologi', desc: 'Kerangka kerja terintegrasi dan keunggulan teknologi.' },
        { number: '03', title: 'Metrik & Bukti Kinerja', desc: 'Hasil pengujian empiris dan pencapaian terukur.' },
        { number: '04', title: 'Rencana Eksekusi & Penutup', desc: 'Jadwal kerja, kesimpulan, dan tanya jawab.' },
      ],
    }),
    createProblemSlide('start_d2c_co_s3', PALETTES.editorialLight, {
      title: 'Tantangan Utama & Rumusan Masalah',
      leadText: 'Faktor pembatas efisiensi dan hambatan di lapangan',
      cards: [
        {
                "tag": "Sampah",
                "title": "12 Miliar Botol Plastik Sabun per Tahun",
                "desc": "Kemasan sabun cair sekali pakai mencemari lautan dan membutuhkan 450 tahun untuk terurai.",
                "metric": "12M Botol/Thn"
        },
        {
                "tag": "Bahan Kimia",
                "title": "Kandungan Sulfat & Paraben Keras",
                "desc": "Produk supermarket konvensional memicu iritasi kulit sensitif dan alergi keluarga.",
                "metric": "Kulit Kering 60%"
        },
        {
                "tag": "Mahal",
                "title": "Produk Alami Impor Terlalu Mahal",
                "desc": "Merek ramah lingkungan dari luar negeri dibanderol di atas Rp 300,000 per botol.",
                "metric": "Harga Tak Ramah"
        }
],
    }),
    createSolutionSlide('start_d2c_co_s4', PALETTES.editorialLight, {
      title: 'Pilar Solusi & Nilai Tambah',
      leadText: 'Pendekatan strategis yang menjawab kebutuhan pengguna secara tuntas',
      pillars: [
        {
                "tag": "Konsentrat",
                "title": "Tablet Sabun Padat Larut Air",
                "desc": "Cukup masukkan tablet ke dalam botol kaca aluminium di rumah dan tambahkan air keran.",
                "highlight": "Hemat Emisi 80%"
        },
        {
                "tag": "Lokal",
                "title": "Minyak Kelapa & Tengkawang Asli",
                "desc": "Bahan baku nabati dibeli langsung dari kelompok petani hutan lestari Kalimantan.",
                "highlight": "100% Organik Lokal"
        },
        {
                "tag": "Terjangkau",
                "title": "Harga Setara Sabun Supermarket",
                "desc": "Tanpa mengangkut air dan plastik berat, biaya logistik terpangkas dan harga jadi bersahabat.",
                "highlight": "Harga Rp 35k/Refill"
        }
],
    }),
    createPipelineSlide('start_d2c_co_s5', PALETTES.editorialLight, {
      title: 'Arsitektur Alur Kerja & Proses',
      leadText: 'Tahapan sistematis dari masukan awal hingga output terverifikasi',
      steps: [
        {
                "step": "1",
                "title": "Isi Air Keran",
                "desc": "Pelanggan mengisi botol aluminium cantik tahan seumur hidup dengan 350ml air hangat.",
                "techBadge": "Botol Aluminium"
        },
        {
                "step": "2",
                "title": "Cemplungkan Tablet",
                "desc": "Satu butir tablet konsentrat sabun dilarutkan ke dalam air dalam waktu 15 menit.",
                "techBadge": "Tablet Larut Air"
        },
        {
                "step": "3",
                "title": "Busa Mewah",
                "desc": "Pompa dispenser menghasilkan busa lembut kaya busa alami beraroma minyak atsiri murni.",
                "techBadge": "Busa Bunga Alami"
        },
        {
                "step": "4",
                "title": "Langganan Isi Ulang",
                "desc": "Tablet isi ulang baru dikirim ke rumah setiap bulan dengan amplop kompos biodegradable.",
                "techBadge": "Kotak Surat Refill"
        }
],
    }),
    createMetricsSlide('start_d2c_co_s6', PALETTES.editorialLight, {
      title: 'Pencapaian Kunci & Hasil Pengukuran',
      subtitle: 'Validasi keberhasilan berbasis data kuantitatif',
      metrics: [
        {
                "value": "68%",
                "label": "Tingkat Pembelian Ulang (Repeat Order)",
                "trend": "Loyalitas Tinggi",
                "desc": "Pelanggan rutin membeli paket tablet isi ulang aromaterapi favorit mereka setiap bulan."
        },
        {
                "value": "Rp 1.8M",
                "label": "Pendapatan Bulanan (MRR)",
                "trend": "Tumbuh 22% MoM",
                "desc": "Didorong oleh saluran penjualan langsung e-commerce dan 45 gerai ritel modern terkemuka."
        },
        {
                "value": "140,000",
                "label": "Botol Plastik Berhasil Ditiadakan",
                "trend": "Dampak Nyata",
                "desc": "Pengurangan jejak sampah plastik langsung dihitung dan ditampilkan di aplikasi pelanggan."
        }
],
    }),
    createComparisonSlide('start_d2c_co_s7', PALETTES.editorialLight, {
      title: 'Analisis Komparatif Solusi',
      leftTitle: "Sabun Cair Plastik Supermarket",
      leftBadge: "Metode Lama",
      leftPoints: ["90% dari isi botol sabun biasa hanyalah air yang boros biaya transportasi.","Botol plastik tebal langsung dibuang ke tempat sampah setelah 3 minggu pemakaian.","Mengandung pewangi sintetis keras yang memicu gatal pada kulit anak-anak."],
      rightTitle: "EarthKind Concentrated Tablets",
      rightBadge: "Solusi Kami",
      rightPoints: ["Hanya mengirimkan zat aktif berbobot 20 gram dalam amplop kertas daur ulang.","Botol aluminium mewah digunakan selamanya dan mempercantik interior kamar mandi.","Menggunakan minyak atsiri lavender dan serai asli yang menenangkan jiwa raga."],
    }),
    createTimelineSlide('start_d2c_co_s8', PALETTES.editorialLight, {
      title: 'Peta Jalan & Jadwal Eksekusi',
      leadText: 'Rencana kerja bertahap untuk menjaga ketepatan waktu luaran',
      phases: [
        {
                "phase": "Tahun 1",
                "period": "Validasi",
                "title": "Produksi Sabun Tangan & Mandi",
                "deliverables": "Penjualan 50,000 unit pertama dan izin resmi BPOM.",
                "status": "Selesai"
        },
        {
                "phase": "Tahun 2",
                "period": "Ritel",
                "title": "Masuk ke 150 Gerai Supermarket",
                "deliverables": "Penjualan offline di supermarket premium kota-kota besar.",
                "status": "Berjalan"
        },
        {
                "phase": "Tahun 3",
                "period": "Kategori Baru",
                "title": "Lini Pembersih Rumah Tangga",
                "deliverables": "Peluncuran deterjen pakaian dan pembersih lantai tablet konsentrat.",
                "status": "Direncanakan"
        }
],
    }),
    createTeamSlide('start_d2c_co_s9', PALETTES.editorialLight, {
      title: 'Tim Pengembang & Kepemimpinan Proyek',
      subtitle: 'Sinergi keahlian lintas fungsi yang menjamin kualitas eksekusi',
      members: [
        {
                "name": "Nadia Sastrowardoyo",
                "role": "Brand & Creative Director",
                "background": "Mantan eksekutif pemasaran di agensi periklanan global ternama.",
                "tag": "Branding & Pemasaran"
        },
        {
                "name": "Maya Utami, S.Si.",
                "role": "Product Formulator",
                "background": "Ahli kimia formulasi kosmetik dengan pengalaman 10 tahun di industri kecantikan.",
                "tag": "Formulasi Kimia"
        },
        {
                "name": "Denny Kuswanto",
                "role": "Head of Supply Chain",
                "background": "Spesialis pengadaan rantai pasok bahan baku organik berkelanjutan.",
                "tag": "Rantai Pasok"
        }
],
    }),
    createQuoteSlide('start_d2c_co_s10', PALETTES.editorialLight, {
      quote: "Kamar mandi kami kini bebas dari tumpukan botol plastik jelek. Sabun EarthKind tidak hanya membuat kulit kami lembap, tetapi juga menenangkan nurani kami.",
      author: "Andien Aisyah",
      role: "Penyanyi & Tokoh Gaya Hidup Sehat",
      companyOrContext: "EarthKind Community Advocate",
      metricHighlight: "Advokat Merek Terkenal",
    }),
    createClosingSlide('start_d2c_co_s10', PALETTES.editorialLight, {
      title: "Bergabung dalam Gerakan Konsumsi Berkelanjutan",
      message: "Kami menggalang pendanaan awal $1M untuk memperluas jangkauan distribusi ritel offline dan meluncurkan rangkaian produk pembersih rumah tangga.",
      contact: {
        "email": "nadia@earthkind.id",
        "website": "https://earthkind.id/partner"
},
    })
  ],
};
