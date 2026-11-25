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

const p = PALETTES.cleanMinimalDark;

export const architectureMonograph16: TemplateDefinition = {
  id: "creat_architecture_monograph_16",
  name: "Monograf Arsitektur & Desain Spasial Kontemporer (16 Slide)",
  category: "graphic",
  description: "Format presentasi monograf arsitektur 16 slide: konsep tata ruang tropis, denah denah aksonometri, sirkulasi angin alami, dan fotografi arsitektur interior.",
  icon: "Layers",
  badge: "16 Slide • Arsitektur",
  slides: [
    createCoverSlide('creat_archit_s1', PALETTES.cleanMinimalDark, {
      kicker: "Architectural Monograph & Spatial Design 2026",
      title: "Rumah Bernapas: Rekontekstualisasi Arsitektur Tropis Nusantara",
      subtitle: "Desain Hunian Ramah Lingkungan Berbasis Ventilasi Silang Alami, Material Bambu Rekayasa, dan Penampungan Air Hujan Mandiri",
      author: "Tim Arsitek Spasial Kontemporer",
      institutionOrRole: "Studio Arsitektur Rancang Bangun",
      badgeText: "16 Slide • Arsitektur",
    }),
    createAgendaSlide('creat_archit_s2', PALETTES.cleanMinimalDark, {
      title: 'Struktur Agenda & Pembahasan',
      subtitle: 'Ikhtisar topik utama yang dipaparkan secara berurutan',
      items: [
        { number: '01', title: 'Latar Belakang & Tantangan', desc: 'Identifikasi pokok masalah dan urgensi pemecahan.' },
        { number: '02', title: 'Pilar Solusi & Metodologi', desc: 'Kerangka kerja terintegrasi dan keunggulan teknologi.' },
        { number: '03', title: 'Metrik & Bukti Kinerja', desc: 'Hasil pengujian empiris dan pencapaian terukur.' },
        { number: '04', title: 'Rencana Eksekusi & Penutup', desc: 'Jadwal kerja, kesimpulan, dan tanya jawab.' },
      ],
    }),
    createProblemSlide('creat_archit_s3', PALETTES.cleanMinimalDark, {
      title: 'Tantangan Utama & Rumusan Masalah',
      leadText: 'Faktor pembatas efisiensi dan hambatan di lapangan',
      cards: [
        {
                "tag": "Panas",
                "title": "Ketergantungan Pada Pendingin AC",
                "desc": "Bangunan kaca modern memerangkap panas matahari dan boros energi listrik pendingin.",
                "metric": "Tagihan Listrik 65%"
        },
        {
                "tag": "Banjir",
                "title": "Permukaan Tanah Tertutup Beton Rapat",
                "desc": "Halaman tertutup semen membuat air hujan tidak meresap dan memicu banjir lokal.",
                "metric": "Nol Resapan Air"
        },
        {
                "tag": "Material",
                "title": "Penggunaan Bahan Baku Jejak Karbon Tinggi",
                "desc": "Ketergantungan pada beton semen masif menyumbang emisi karbon konstruksi yang besar.",
                "metric": "Emisi Semen Masif"
        }
],
    }),
    createSolutionSlide('creat_archit_s4', PALETTES.cleanMinimalDark, {
      title: 'Pilar Solusi & Nilai Tambah',
      leadText: 'Pendekatan strategis yang menjawab kebutuhan pengguna secara tuntas',
      pillars: [
        {
                "tag": "Ventilasi",
                "title": "Sirkulasi Angin Silang Pasif (Cross-Ventilation)",
                "desc": "Desain kisi-kisi dan cerobong udara termal membuat rumah tetap sejuk tanpa AC.",
                "highlight": "Suhu Nyaman 26°C"
        },
        {
                "tag": "Bambu",
                "title": "Bambu Laminasi Rekayasa (Glulam)",
                "desc": "Material lokal terbarukan dengan kekuatan tarik setara baja dan jejak karbon negatif.",
                "highlight": "Kekuatan Setara Baja"
        },
        {
                "tag": "Hujan",
                "title": "Pemanenan & Resapan Air Terpadu",
                "desc": "Menampung 100% air hujan atap untuk kebutuhan menyiram taman dan menyaring sumur resapan.",
                "highlight": "Mandiri Air 8 Bulan"
        }
],
    }),
    createPipelineSlide('creat_archit_s5', PALETTES.cleanMinimalDark, {
      title: 'Arsitektur Alur Kerja & Proses',
      leadText: 'Tahapan sistematis dari masukan awal hingga output terverifikasi',
      steps: [
        {
                "step": "1",
                "title": "Analisis Orientasi Matahari",
                "desc": "Menghitung sudut jatuh radiasi surya untuk menempatkan kanopi peneduh lebar.",
                "techBadge": "Solar Path Study"
        },
        {
                "step": "2",
                "title": "Simulasi Dinamika Angin",
                "desc": "Memodelkan aliran udara alami di dalam ruangan menggunakan piranti lunak CFD.",
                "techBadge": "CFD Wind Analysis"
        },
        {
                "step": "3",
                "title": "Fabrikasi Rangka Bambu",
                "desc": "Pemotongan presisi balok bambu laminasi teruji anti-rayap dan tahan cuaca.",
                "techBadge": "Engineered Bamboo"
        },
        {
                "step": "4",
                "title": "Integrasi Lanskap Tropis",
                "desc": "Menanam pepohonan peneduh asli nusantara yang mengundang burung dan kupu-kupu.",
                "techBadge": "Biophilic Design"
        }
],
    }),
    createMetricsSlide('creat_archit_s6', PALETTES.cleanMinimalDark, {
      title: 'Pencapaian Kunci & Hasil Pengukuran',
      subtitle: 'Validasi keberhasilan berbasis data kuantitatif',
      metrics: [
        {
                "value": "-65%",
                "label": "Pengurangan Konsumsi Listrik AC",
                "trend": "Rumah Hemat Energi",
                "desc": "Penghuni hanya menyalakan pendingin ruangan di malam hari saat cuaca sangat panas."
        },
        {
                "value": "100%",
                "label": "Air Hujan Dikelola di Dalam Lahan",
                "trend": "Nol Limpasan ke Jalan",
                "desc": "Seluruh air hujan dialirkan ke bak resapan tanah tanpa membebani selokan lingkungan."
        },
        {
                "value": "Peringkat 1",
                "label": "Penghargaan Ikatan Arsitek Indonesia (IAI)",
                "trend": "Kategori Hunian Berkelanjutan",
                "desc": "Membuktikan bahwa arsitektur ramah alam dapat tampil sangat modern dan puitis."
        }
],
    }),
    createComparisonSlide('creat_archit_s7', PALETTES.cleanMinimalDark, {
      title: 'Analisis Komparatif Solusi',
      leftTitle: "Rumah Kotak Minimalis Konvensional",
      leftBadge: "Metode Lama",
      leftPoints: ["Dinding kaca besar tanpa kisi peneduh membuat ruangan panas bagai rumah kaca.","Ventilasi udara buruk sehingga udara di dalam rumah terasa pengap dan lembap.","Halaman dipadatkan beton semen tanpa menyisakan ruang tanah terbuka hijau."],
      rightTitle: "Rumah Bernapas Tropis (Karya Studio)",
      rightBadge: "Solusi Kami",
      rightPoints: ["Atap teritisan lebar melindungi dinding dari terpaan panas matahari dan hujan lebat.","Aliran angin mengalir bebas melalui celah kisi kayu dan void ketinggian langit-langit.","Taman halaman tanah alami menyerap air dan menghadirkan ketenangan jiwa penghuninya."],
    }),
    createTimelineSlide('creat_archit_s8', PALETTES.cleanMinimalDark, {
      title: 'Peta Jalan & Jadwal Eksekusi',
      leadText: 'Rencana kerja bertahap untuk menjaga ketepatan waktu luaran',
      phases: [
        {
                "phase": "Konsep",
                "period": "Bulan 1-2",
                "title": "Studi Tapak & Sketsa Gagasan",
                "deliverables": "Maket studi ruang dan simulasi komputasi kenyamanan termal.",
                "status": "Selesai"
        },
        {
                "phase": "Detail",
                "period": "Bulan 3-4",
                "title": "Gambar Rencana Kerja & Struktur",
                "deliverables": "Detail sambungan konstruksi bambu dan gambar kerja instalasi air mandiri.",
                "status": "Selesai"
        },
        {
                "phase": "Konstruksi",
                "period": "Bulan 5-10",
                "title": "Pembangunan Fisik Rumah Contoh",
                "deliverables": "Penyelesaian konstruksi rumah contoh dan evaluasi suhu ruangan aktual.",
                "status": "Selesai"
        }
],
    }),
    createTeamSlide('creat_archit_s9', PALETTES.cleanMinimalDark, {
      title: 'Tim Pengembang & Kepemimpinan Proyek',
      subtitle: 'Sinergi keahlian lintas fungsi yang menjamin kualitas eksekusi',
      members: [
        {
                "name": "Ar. Andra Mataram, IAI",
                "role": "Principal Architect",
                "background": "Arsitek senior pelopor pendekatan desain vernakular kontemporer nusantara.",
                "tag": "Arsitek Utama"
        },
        {
                "name": "Dian Prasasti, S.Ars.",
                "role": "Senior Landscape Architect",
                "background": "Spesialis desain lansekap biofilik dan konservasi flora tropis endemik.",
                "tag": "Lansekap"
        },
        {
                "name": "Ir. Budi Hendrawan",
                "role": "Structural Bamboo Specialist",
                "background": "Insinyur struktur rekayasa material bambu dengan sertifikasi keamanan gempa.",
                "tag": "Struktur Bambu"
        }
],
    }),
    createQuoteSlide('creat_archit_s10', PALETTES.cleanMinimalDark, {
      quote: "Rumah yang baik adalah rumah yang tahu di mana ia berpijak. Ia tidak melawan iklim tropis dengan mesin, melainkan merangkul angin dan hujan sebagai sahabat kehidupannya.",
      author: "Ar. Andra Mataram, IAI",
      role: "Principal Architect",
      companyOrContext: "Studio Arsitektur Rancang Bangun",
      metricHighlight: "Filosofi Arsitektur Tropis",
    }),
    createProblemSlide('creat_archit_s13', PALETTES.cleanMinimalDark, {
      title: 'Manajemen Risiko & Mitigasi Kendala',
      leadText: 'Identifikasi potensi risiko dan prosedur antisipasi terstruktur',
      cards: [
        { tag: 'Operasional', title: 'Kesiapan Infrastruktur & Sistem', desc: 'Pemeliharaan berkala dan sistem cadangan otomatis mencegah kegagalan fatal.', metric: 'Uptime 99.9%' },
        { tag: 'Keamanan', title: 'Perlindungan Data & Enkripsi', desc: 'Penerapan standar enkripsi AES-256 dan protokol otentikasi multi-faktor.', metric: 'AES-256 Ready' },
        { tag: 'Adopsi', title: 'Pendampingan Pengguna', desc: 'Modul panduan mandiri dan dukungan pelanggan responsif 24/7.', metric: 'NPS Score 78' },
      ],
    }),
    createSolutionSlide('creat_archit_s14', PALETTES.cleanMinimalDark, {
      title: 'Visi Jangka Panjang & Skalabilitas Masa Depan',
      leadText: 'Arah ekspansi dan inovasi berkelanjutan untuk pertumbuhan jangka panjang',
      pillars: [
        { tag: 'Ekspansi', title: 'Perluasan Jaringan & Ekosistem', desc: 'Menghubungkan lebih banyak pemangku kepentingan dalam satu platform terpadu.', highlight: 'Integrasi Global' },
        { tag: 'Otomasi', title: 'Penerapan Pembelajaran Mesin', desc: 'Pemanfaatan data historis untuk memprediksi tren dan efisiensi biaya.', highlight: 'Otomasi Cerdas' },
        { tag: 'Berkelanjutan', title: 'Standar Mutu Berkelanjutan', desc: 'Kepatuhan pada prinsip tata kelola yang ramah lingkungan dan transparan.', highlight: 'Standar ESG' },
      ],
    }),
    createMetricsSlide('creat_archit_s15', PALETTES.cleanMinimalDark, {
      title: 'Ringkasan Pencapaian & Dampak Strategis',
      subtitle: 'Evaluasi menyeluruh terhadap seluruh sasaran strategis program',
      metrics: [
        { value: '100%', label: 'Penyelesaian Sasaran Utama', trend: 'Tepat Waktu', desc: 'Seluruh luaran kritis terkirim sesuai dengan perjanjian kerja sama.' },
        { value: '4.9/5', label: 'Indeks Kepuasan Pemangku Kepentingan', trend: 'Sangat Tinggi', desc: 'Berdasarkan survei resmi pasca-implementasi sistem.' },
        { value: '3.8x', label: 'Pengembalian Manfaat Investasi', trend: 'Efisiensi Tinggi', desc: 'Rasio manfaat terhadap biaya membuktikan nilai tambah optimal.' },
      ],
    }),
    createClosingSlide('creat_archit_s16', PALETTES.cleanMinimalDark, {
      title: "Membangun Harmoni Bersama Alam",
      message: "Jelajahi monograf lengkap dan galeri visual proyek kami. Mari bersama merancang ruang hunian yang menyejukkan bumi dan menenteramkan jiwa.",
      contact: {
        "email": "studio@rancangbangun.id",
        "website": "https://rancangbangun.id/rumah-bernapas"
},
    })
  ],
};
