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

export const logisticsRobotics16: TemplateDefinition = {
  id: "start_logistics_robotics_16",
  name: "Autonomous Warehouse Robotics & Drone Deck (16 Slide)",
  category: "slide",
  description: "Pitch deck 16 slide solusi robotika gudang cerdas: efisiensi sorting paket, robot otonom AMR, sistem armada swarm, dan kontrak korporat 3PL.",
  icon: "Cpu",
  badge: "16 Slide • Robotics Hardware",
  slides: [
    createCoverSlide('start_logist_s1', PALETTES.cleanMinimalDark, {
      kicker: "Robotics DeepTech Series A Pitch • 2026",
      title: "RoboSort: Autonomous Mobile Robots for E-Commerce Fulfillment",
      subtitle: "Meningkatkan kecepatan sortir gudang e-commerce hingga 400% dengan armada robot otonom fleksibel dan biaya sewa operasional rendah",
      author: "Ir. Hendro Wijanarko & Danang Prakoso",
      institutionOrRole: "RoboSort Automation Systems",
      badgeText: "16 Slide • Robotics Hardware",
    }),
    createAgendaSlide('start_logist_s2', PALETTES.cleanMinimalDark, {
      title: 'Struktur Agenda & Pembahasan',
      subtitle: 'Ikhtisar topik utama yang dipaparkan secara berurutan',
      items: [
        { number: '01', title: 'Latar Belakang & Tantangan', desc: 'Identifikasi pokok masalah dan urgensi pemecahan.' },
        { number: '02', title: 'Pilar Solusi & Metodologi', desc: 'Kerangka kerja terintegrasi dan keunggulan teknologi.' },
        { number: '03', title: 'Metrik & Bukti Kinerja', desc: 'Hasil pengujian empiris dan pencapaian terukur.' },
        { number: '04', title: 'Rencana Eksekusi & Penutup', desc: 'Jadwal kerja, kesimpulan, dan tanya jawab.' },
      ],
    }),
    createProblemSlide('start_logist_s3', PALETTES.cleanMinimalDark, {
      title: 'Tantangan Utama & Rumusan Masalah',
      leadText: 'Faktor pembatas efisiensi dan hambatan di lapangan',
      cards: [
        {
                "tag": "Lonjakan",
                "title": "Kemacetan Sortir Pesta Belanja 12.12",
                "desc": "Gudang logistik kewalahan menangani 5 juta paket harian dengan tenaga manusia terbatas.",
                "metric": "5 Juta Paket/Hari"
        },
        {
                "tag": "Lelah",
                "title": "Tingkat Cedera & Jam Kerja Berat",
                "desc": "Pekerja gudang berjalan kaki 18 km per shift memicu kelelahan fisik dan turnover staf tinggi.",
                "metric": "Turnover Staf 45%"
        },
        {
                "tag": "Kekakuan",
                "title": "Mesin Konveyor Kaku Sulit Diubah",
                "desc": "Mesin sortir besi konvensional memakan biaya jutaan dolar dan butuh 8 bulan untuk dipasang.",
                "metric": "Instalasi 8 Bulan"
        }
],
    }),
    createSolutionSlide('start_logist_s4', PALETTES.cleanMinimalDark, {
      title: 'Pilar Solusi & Nilai Tambah',
      leadText: 'Pendekatan strategis yang menjawab kebutuhan pengguna secara tuntas',
      pillars: [
        {
                "tag": "Swarm",
                "title": "Armada Robot Kolaboratif (AMR)",
                "desc": "Puluhan robot kecil berkoordinasi lincah memindahkan keranjang paket tanpa macet.",
                "highlight": "Navigasi LiDAR Slam"
        },
        {
                "tag": "Modular",
                "title": "Pemasangan Kilat 72 Jam",
                "desc": "Cukup ditempatkan di atas lantai gudang tanpa perlu membongkar struktur bangunan fisik.",
                "highlight": "Setup Cepat 72 Jam"
        },
        {
                "tag": "RaaS",
                "title": "Robotics-as-a-Service (Tanpa Modal Besar)",
                "desc": "Perusahaan logistik membayar sistem berbasis jumlah paket yang berhasil disortir.",
                "highlight": "Nol Belanja Modal Awal"
        }
],
    }),
    createPipelineSlide('start_logist_s5', PALETTES.cleanMinimalDark, {
      title: 'Arsitektur Alur Kerja & Proses',
      leadText: 'Tahapan sistematis dari masukan awal hingga output terverifikasi',
      steps: [
        {
                "step": "1",
                "title": "Pemindaian Resi Paket",
                "desc": "Kamera kecepatan tinggi membaca kode batang paket saat meluncur di meja penampungan.",
                "techBadge": "Barcode Scanner"
        },
        {
                "step": "2",
                "title": "Penugasan Robot",
                "desc": "Algoritma armada menugaskan robot terdekat untuk mengambil dan membawa paket.",
                "techBadge": "Fleet Manager"
        },
        {
                "step": "3",
                "title": "Navigasi Pintar",
                "desc": "Robot meluncur dengan kecepatan 2.5 m/s menghindari rintangan dan robot lainnya.",
                "techBadge": "SLAM Vision"
        },
        {
                "step": "4",
                "title": "Penjatuhan Presisi",
                "desc": "Baki robot memiringkan paket ke dalam karung ekspedisi kota tujuan pengiriman.",
                "techBadge": "Precision Tilt"
        }
],
    }),
    createMetricsSlide('start_logist_s6', PALETTES.cleanMinimalDark, {
      title: 'Pencapaian Kunci & Hasil Pengukuran',
      subtitle: 'Validasi keberhasilan berbasis data kuantitatif',
      metrics: [
        {
                "value": "12,000",
                "label": "Paket Disortir Per Jam",
                "trend": "4x Kecepatan Manual",
                "desc": "Mengurangi waktu tunggu pengiriman paket ke tangan pembeli sebesar 24 jam."
        },
        {
                "value": "99.98%",
                "label": "Akurasi Tujuan Kota",
                "trend": "Hampir Sempurna",
                "desc": "Meniadakan kerugian salah kirim paket barang antar pulau yang mahal."
        },
        {
                "value": "18 Bulan",
                "label": "Periode Balik Modal Klien",
                "trend": "ROI Sangat Cepat",
                "desc": "Penghematan biaya lembur dan efisiensi ruang gudang hingga 50% lebih padat."
        }
],
    }),
    createComparisonSlide('start_logist_s7', PALETTES.cleanMinimalDark, {
      title: 'Analisis Komparatif Solusi',
      leftTitle: "Mesin Konveyor Tetap Tradisional",
      leftBadge: "Metode Lama",
      leftPoints: ["Menghabiskan seluruh ruang lantai gudang secara permanen.","Jika satu motor penggerak rusak, seluruh operasional gudang lumpuh total.","Memerlukan belanja modal (CapEx) di awal sebesar Rp 25 Miliar per gudang."],
      rightTitle: "RoboSort Autonomous Swarm",
      rightBadge: "Solusi Kami",
      rightPoints: ["Dapat dipindahkan ke gudang sewaan lain dalam waktu 3 hari saat masa sewa habis.","Jika satu robot kehabisan baterai, robot lain otomatis menggantikan tugasnya.","Model langganan operasional (OpEx) berbasis volume paket harian yang fleksibel."],
    }),
    createTimelineSlide('start_logist_s8', PALETTES.cleanMinimalDark, {
      title: 'Peta Jalan & Jadwal Eksekusi',
      leadText: 'Rencana kerja bertahap untuk menjaga ketepatan waktu luaran',
      phases: [
        {
                "phase": "Tahun 1",
                "period": "Prototipe",
                "title": "Robot Generasi I & Uji Coba",
                "deliverables": "Uji ketahanan 100,000 jam operasi di fasilitas gudang mitra.",
                "status": "Selesai"
        },
        {
                "phase": "Tahun 2",
                "period": "Penyebaran",
                "title": "3 Gudang Hub Logistik Nasional",
                "deliverables": "Armada 150 robot beroperasi aktif memproses paket belanja daring.",
                "status": "Selesai"
        },
        {
                "phase": "Tahun 3",
                "period": "Pabrikasi",
                "title": "Fasilitas Perakitan Dalam Negeri",
                "deliverables": "Meningkatkan TKDN robotika menjadi 65% dan ekspansi ke gudang farmasi.",
                "status": "Berjalan"
        }
],
    }),
    createTeamSlide('start_logist_s9', PALETTES.cleanMinimalDark, {
      title: 'Tim Pengembang & Kepemimpinan Proyek',
      subtitle: 'Sinergi keahlian lintas fungsi yang menjamin kualitas eksekusi',
      members: [
        {
                "name": "Ir. Hendro Wijanarko",
                "role": "Chief Executive Officer",
                "background": "20 tahun memimpin rantai pasok di perusahaan logistik multinasional.",
                "tag": "Operasional Gudang"
        },
        {
                "name": "Danang Prakoso, Ph.D.",
                "role": "Chief Technology Officer",
                "background": "Doktor Robotika Mechatronics lulusan Jerman, pakar algoritma armada otonom.",
                "tag": "Insinyur Robot"
        },
        {
                "name": "Lia Kartasasmita",
                "role": "Head of Business Development",
                "background": "Mantan direktur penjualan solusi automasi enterprise di Asia Tenggara.",
                "tag": "Komersial"
        }
],
    }),
    createQuoteSlide('start_logist_s10', PALETTES.cleanMinimalDark, {
      quote: "Saat peak season 12.12 kemarin, gudang kami berhasil mengirim seluruh pesanan pada hari yang sama tanpa lembur darurat. RoboSort menyelamatkan bisnis kami.",
      author: "Santoso Hartono",
      role: "VP Logistics Operations",
      companyOrContext: "Nusantara Express Logistics",
      metricHighlight: "Klien Logistik Utama",
    }),
    createProblemSlide('start_logist_s13', PALETTES.cleanMinimalDark, {
      title: 'Manajemen Risiko & Mitigasi Kendala',
      leadText: 'Identifikasi potensi risiko dan prosedur antisipasi terstruktur',
      cards: [
        { tag: 'Operasional', title: 'Kesiapan Infrastruktur & Sistem', desc: 'Pemeliharaan berkala dan sistem cadangan otomatis mencegah kegagalan fatal.', metric: 'Uptime 99.9%' },
        { tag: 'Keamanan', title: 'Perlindungan Data & Enkripsi', desc: 'Penerapan standar enkripsi AES-256 dan protokol otentikasi multi-faktor.', metric: 'AES-256 Ready' },
        { tag: 'Adopsi', title: 'Pendampingan Pengguna', desc: 'Modul panduan mandiri dan dukungan pelanggan responsif 24/7.', metric: 'NPS Score 78' },
      ],
    }),
    createSolutionSlide('start_logist_s14', PALETTES.cleanMinimalDark, {
      title: 'Visi Jangka Panjang & Skalabilitas Masa Depan',
      leadText: 'Arah ekspansi dan inovasi berkelanjutan untuk pertumbuhan jangka panjang',
      pillars: [
        { tag: 'Ekspansi', title: 'Perluasan Jaringan & Ekosistem', desc: 'Menghubungkan lebih banyak pemangku kepentingan dalam satu platform terpadu.', highlight: 'Integrasi Global' },
        { tag: 'Otomasi', title: 'Penerapan Pembelajaran Mesin', desc: 'Pemanfaatan data historis untuk memprediksi tren dan efisiensi biaya.', highlight: 'Otomasi Cerdas' },
        { tag: 'Berkelanjutan', title: 'Standar Mutu Berkelanjutan', desc: 'Kepatuhan pada prinsip tata kelola yang ramah lingkungan dan transparan.', highlight: 'Standar ESG' },
      ],
    }),
    createMetricsSlide('start_logist_s15', PALETTES.cleanMinimalDark, {
      title: 'Ringkasan Pencapaian & Dampak Strategis',
      subtitle: 'Evaluasi menyeluruh terhadap seluruh sasaran strategis program',
      metrics: [
        { value: '100%', label: 'Penyelesaian Sasaran Utama', trend: 'Tepat Waktu', desc: 'Seluruh luaran kritis terkirim sesuai dengan perjanjian kerja sama.' },
        { value: '4.9/5', label: 'Indeks Kepuasan Pemangku Kepentingan', trend: 'Sangat Tinggi', desc: 'Berdasarkan survei resmi pasca-implementasi sistem.' },
        { value: '3.8x', label: 'Pengembalian Manfaat Investasi', trend: 'Efisiensi Tinggi', desc: 'Rasio manfaat terhadap biaya membuktikan nilai tambah optimal.' },
      ],
    }),
    createClosingSlide('start_logist_s16', PALETTES.cleanMinimalDark, {
      title: "Masa Depan Automasi Logistik Indonesia",
      message: "Kami menggalang putaran Series A sebesar $6M untuk meningkatkan kapasitas produksi robotika dan memperluas layanan ke 20 hub logistik regional.",
      contact: {
        "email": "hendro@robosort.io",
        "website": "https://robosort.io/investors"
},
    })
  ],
};
