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

const p = PALETTES.emeraldFintech;

export const fintechSeriesA15: TemplateDefinition = {
  id: "start_fintech_series_a_15",
  name: "Fintech Series A Growth & Expansion Deck (15 Slide)",
  category: "slide",
  description: "Pitch deck 15 slide untuk penggalangan dana Series A: metrik keuangan, unit economics, gross transaction value (GTV), dan rencana ekspansi regional.",
  icon: "TrendingUp",
  badge: "15 Slide • Series A",
  slides: [
    createCoverSlide('start_fintec_s1', PALETTES.emeraldFintech, {
      kicker: "Series A Investment Memorandum • $8M Round",
      title: "PayNexus: The Unified B2B Cross-Border Settlement Rail",
      subtitle: "Menyederhanakan pembayaran rantai pasok antar negara di Asia Tenggara dengan penyelesaian instan dan biaya 80% lebih hemat",
      author: "Ferry Darmawan & Melinda Tan",
      institutionOrRole: "PayNexus Technologies Pte. Ltd.",
      badgeText: "15 Slide • Series A",
    }),
    createAgendaSlide('start_fintec_s2', PALETTES.emeraldFintech, {
      title: 'Struktur Agenda & Pembahasan',
      subtitle: 'Ikhtisar topik utama yang dipaparkan secara berurutan',
      items: [
        { number: '01', title: 'Latar Belakang & Tantangan', desc: 'Identifikasi pokok masalah dan urgensi pemecahan.' },
        { number: '02', title: 'Pilar Solusi & Metodologi', desc: 'Kerangka kerja terintegrasi dan keunggulan teknologi.' },
        { number: '03', title: 'Metrik & Bukti Kinerja', desc: 'Hasil pengujian empiris dan pencapaian terukur.' },
        { number: '04', title: 'Rencana Eksekusi & Penutup', desc: 'Jadwal kerja, kesimpulan, dan tanya jawab.' },
      ],
    }),
    createProblemSlide('start_fintec_s3', PALETTES.emeraldFintech, {
      title: 'Tantangan Utama & Rumusan Masalah',
      leadText: 'Faktor pembatas efisiensi dan hambatan di lapangan',
      cards: [
        {
                "tag": "SWIFT Lambat",
                "title": "Kliring Antar Negara Butuh 3-5 Hari",
                "desc": "Eksportir menanggung risiko fluktuasi nilai tukar selama jeda perbankan koresponden.",
                "metric": "3-5 Hari Kerja"
        },
        {
                "tag": "Biaya Valas",
                "title": "Spread Kurs Tidak Transparan",
                "desc": "Bank konvensional membebankan margin spread valas hingga 3.8% ditambah potongan ganda.",
                "metric": "3.8% FX Margin"
        },
        {
                "tag": "Kepatuhan",
                "title": "Dokumen Tertahan di Bea Cukai",
                "desc": "14% transaksi ekspor tertunda akibat ketidaksesuaian dokumen kepatuhan anti-pencucian uang.",
                "metric": "14% On-Hold"
        }
],
    }),
    createSolutionSlide('start_fintec_s4', PALETTES.emeraldFintech, {
      title: 'Pilar Solusi & Nilai Tambah',
      leadText: 'Pendekatan strategis yang menjawab kebutuhan pengguna secara tuntas',
      pillars: [
        {
                "tag": "Instan",
                "title": "Jaringan Kliring Domestik Langsung",
                "desc": "Terhubung ke sistem pembayaran instan BI-FAST, PromptPay, dan PayNow.",
                "highlight": "Kliring <60 Detik"
        },
        {
                "tag": "Netting",
                "title": "Algoritma Likuiditas Multilateral",
                "desc": "Memadukan arus kas masuk dan keluar sehingga meminimalkan transfer fisik antar negara.",
                "highlight": "Efisiensi Kas 4x"
        },
        {
                "tag": "Compliance",
                "title": "Pemeriksaan AML/KYC Otomatis",
                "desc": "Pengecekan daftar sanksi global dan surat muatan kapal dalam hitungan detik.",
                "highlight": "Zero Delay Audit"
        }
],
    }),
    createPipelineSlide('start_fintec_s5', PALETTES.emeraldFintech, {
      title: 'Arsitektur Alur Kerja & Proses',
      leadText: 'Tahapan sistematis dari masukan awal hingga output terverifikasi',
      steps: [
        {
                "step": "1",
                "title": "Penerbitan Invoice",
                "desc": "Importir menerima e-invoicing terintegrasi pajak melalui platform.",
                "techBadge": "Smart Invoice"
        },
        {
                "step": "2",
                "title": "Setoran Mata Uang Lokal",
                "desc": "Pembayaran dilakukan dalam mata uang domestik ke akun virtual terdaftar.",
                "techBadge": "Local Rail API"
        },
        {
                "step": "3",
                "title": "Pencocokan Likuiditas",
                "desc": "Mesin PayNexus mengunci nilai tukar terbaik dan mencocokkan arus kas.",
                "techBadge": "FX Engine"
        },
        {
                "step": "4",
                "title": "Pencairan ke Eksportir",
                "desc": "Dana tiba di rekening bank eksportir luar negeri dalam hitungan menit.",
                "techBadge": "Instant Rail"
        }
],
    }),
    createMetricsSlide('start_fintec_s6', PALETTES.emeraldFintech, {
      title: 'Pencapaian Kunci & Hasil Pengukuran',
      subtitle: 'Validasi keberhasilan berbasis data kuantitatif',
      metrics: [
        {
                "value": "$120M",
                "label": "Gross Transaction Volume (GTV)",
                "trend": "+340% YoY",
                "desc": "Diproses dari 450+ importir manufaktur dan perdagangan komoditas."
        },
        {
                "value": "$2.4M",
                "label": "Net Take-Rate Revenue (ARR)",
                "trend": "Net Margin 1.2%",
                "desc": "Pendapatan komisi berkelanjutan dari volume pembayaran perdagangan tinggi."
        },
        {
                "value": "142%",
                "label": "Net Dollar Retention (NDR)",
                "trend": "Ekspansi Akun",
                "desc": "Pelanggan lama terus meningkatkan alokasi transaksi pembayaran mereka."
        }
],
    }),
    createComparisonSlide('start_fintec_s7', PALETTES.emeraldFintech, {
      title: 'Analisis Komparatif Solusi',
      leftTitle: "Bank Koresponden SWIFT",
      leftBadge: "Metode Lama",
      leftPoints: ["Formulir manual di kantor cabang dengan biaya kabel tetap $35 per transaksi.","Nilai tukar tidak pasti sampai dana benar-benar masuk di negara tujuan.","Status pengiriman dana tidak dapat dilacak secara real-time."],
      rightTitle: "PayNexus Digital Settlement",
      rightBadge: "Solusi Kami",
      rightPoints: ["Koneksi API terpadu langsung ke sistem ERP keuangan perusahaan.","Biaya transparan flat 0.4% dengan kurs valuta asing terkunci pasti di awal.","Pelacakan status pengiriman dana langsung layaknya aplikasi kurir modern."],
    }),
    createTimelineSlide('start_fintec_s8', PALETTES.emeraldFintech, {
      title: 'Peta Jalan & Jadwal Eksekusi',
      leadText: 'Rencana kerja bertahap untuk menjaga ketepatan waktu luaran',
      phases: [
        {
                "phase": "2024",
                "period": "Tahun 1",
                "title": "Koridor Indonesia - Singapura",
                "deliverables": "Lisensi resmi Bank Indonesia dan Otoritas Moneter Singapura.",
                "status": "Selesai"
        },
        {
                "phase": "2025",
                "period": "Tahun 2",
                "title": "Ekspansi Thailand & Malaysia",
                "deliverables": "Volume transaksi menembus angka $100M pertama dengan 300 importir.",
                "status": "Selesai"
        },
        {
                "phase": "2026",
                "period": "Tahun 3",
                "title": "Penetrasi Vietnam & Filipina",
                "deliverables": "Target volume $500M dan fasilitas modal kerja rantai pasok.",
                "status": "Fokus Saat Ini"
        },
        {
                "phase": "2027",
                "period": "Tahun 4",
                "title": "Koneksi China & Jepang",
                "deliverables": "Menghubungkan rantai pasok Asia Tenggara dengan pabrik Asia Timur.",
                "status": "Direncanakan"
        }
],
    }),
    createTeamSlide('start_fintec_s9', PALETTES.emeraldFintech, {
      title: 'Tim Pengembang & Kepemimpinan Proyek',
      subtitle: 'Sinergi keahlian lintas fungsi yang menjamin kualitas eksekusi',
      members: [
        {
                "name": "Ferry Darmawan",
                "role": "CEO & Co-Founder",
                "background": "Mantan Managing Director di Standard Chartered Transaction Banking.",
                "tag": "Perbankan"
        },
        {
                "name": "Melinda Tan",
                "role": "CTO & Co-Founder",
                "background": "Eks-Staff Engineer di Stripe Singapore, spesialis distributed ledger.",
                "tag": "Teknologi"
        },
        {
                "name": "Arthur Van Dijk",
                "role": "Chief Compliance Officer",
                "background": "20 tahun pengalaman di AML regulator dan kepatuhan finansial internasional.",
                "tag": "Regulasi"
        }
],
    }),
    createQuoteSlide('start_fintec_s10', PALETTES.emeraldFintech, {
      quote: "PayNexus menghemat biaya operasional perdagangan kami lebih dari $180,000 per tahun. Kecepatan perputaran kas kami meningkat 3 kali lipat.",
      author: "Hendro Wijoyo",
      role: "Chief Financial Officer",
      companyOrContext: "Megah Agro Industri Group",
      metricHighlight: "Testimoni Klien Manufaktur",
    }),
    createProblemSlide('start_fintec_s13', PALETTES.emeraldFintech, {
      title: 'Manajemen Risiko & Mitigasi Kendala',
      leadText: 'Identifikasi potensi risiko dan prosedur antisipasi terstruktur',
      cards: [
        { tag: 'Operasional', title: 'Kesiapan Infrastruktur & Sistem', desc: 'Pemeliharaan berkala dan sistem cadangan otomatis mencegah kegagalan fatal.', metric: 'Uptime 99.9%' },
        { tag: 'Keamanan', title: 'Perlindungan Data & Enkripsi', desc: 'Penerapan standar enkripsi AES-256 dan protokol otentikasi multi-faktor.', metric: 'AES-256 Ready' },
        { tag: 'Adopsi', title: 'Pendampingan Pengguna', desc: 'Modul panduan mandiri dan dukungan pelanggan responsif 24/7.', metric: 'NPS Score 78' },
      ],
    }),
    createSolutionSlide('start_fintec_s14', PALETTES.emeraldFintech, {
      title: 'Visi Jangka Panjang & Skalabilitas Masa Depan',
      leadText: 'Arah ekspansi dan inovasi berkelanjutan untuk pertumbuhan jangka panjang',
      pillars: [
        { tag: 'Ekspansi', title: 'Perluasan Jaringan & Ekosistem', desc: 'Menghubungkan lebih banyak pemangku kepentingan dalam satu platform terpadu.', highlight: 'Integrasi Global' },
        { tag: 'Otomasi', title: 'Penerapan Pembelajaran Mesin', desc: 'Pemanfaatan data historis untuk memprediksi tren dan efisiensi biaya.', highlight: 'Otomasi Cerdas' },
        { tag: 'Berkelanjutan', title: 'Standar Mutu Berkelanjutan', desc: 'Kepatuhan pada prinsip tata kelola yang ramah lingkungan dan transparan.', highlight: 'Standar ESG' },
      ],
    }),
    createClosingSlide('start_fintec_s15', PALETTES.emeraldFintech, {
      title: "Bergabunglah dalam Putaran Investasi Series A",
      message: "Kami mengumpulkan dana $8M untuk mempercepat pengurusan lisensi perbankan regional dan memperluas fasilitas likuiditas perdagangan.",
      contact: {
        "email": "ferry@paynexus.io",
        "website": "https://paynexus.io/investors"
},
    })
  ],
};
