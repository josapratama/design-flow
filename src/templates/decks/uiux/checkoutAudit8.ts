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

export const checkoutAudit8: TemplateDefinition = {
  id: "uiux_checkout_audit_8",
  name: "Audit Usability Heuristik & Alur Checkout E-Commerce (8 Slide)",
  category: "uiux",
  description: "Format 8 slide audit usability heuristik Nielsen: analisis drop-off checkout, kerentanan formulir alamat, optimasi metode pembayaran, dan kenaikan konversi.",
  icon: "ShoppingCart",
  badge: "8 Slide • Usability Audit",
  slides: [
    createCoverSlide('uiux_checkou_s1', PALETTES.neoBrutalist, {
      kicker: "UX Heuristic Evaluation Report • 2026",
      title: "Mengatasi Kebocoran Keranjang Belanja: Audit Checkout E-Commerce",
      subtitle: "Identifikasi 12 Titik Gesekan Heuristik yang Mengakibatkan 71% Keranjang Belanja Ditinggalkan Pembeli",
      author: "Tim Konsultan Audit Pengalaman Pengguna",
      institutionOrRole: "UX Studio Optima Konsultan",
      badgeText: "8 Slide • Usability Audit",
    }),
    createAgendaSlide('uiux_checkou_s2', PALETTES.neoBrutalist, {
      title: 'Struktur Agenda & Pembahasan',
      subtitle: 'Ikhtisar topik utama yang dipaparkan secara berurutan',
      items: [
        { number: '01', title: 'Latar Belakang & Tantangan', desc: 'Identifikasi pokok masalah dan urgensi pemecahan.' },
        { number: '02', title: 'Pilar Solusi & Metodologi', desc: 'Kerangka kerja terintegrasi dan keunggulan teknologi.' },
        { number: '03', title: 'Metrik & Bukti Kinerja', desc: 'Hasil pengujian empiris dan pencapaian terukur.' },
        { number: '04', title: 'Rencana Eksekusi & Penutup', desc: 'Jadwal kerja, kesimpulan, dan tanya jawab.' },
      ],
    }),
    createProblemSlide('uiux_checkou_s3', PALETTES.neoBrutalist, {
      title: 'Tantangan Utama & Rumusan Masalah',
      leadText: 'Faktor pembatas efisiensi dan hambatan di lapangan',
      cards: [
        {
                "tag": "Wajib Daftar",
                "title": "Kewajiban Mendaftar Akun Rumit",
                "desc": "Pembeli dipaksa membuat akun dengan verifikasi email sebelum bisa membayar belanjaan.",
                "metric": "42% Batal di Akun"
        },
        {
                "tag": "Formulir",
                "title": "Formulir Alamat Memiliki 14 Kolom",
                "desc": "Pengisian manual kecamatan, kelurahan, dan kode pos yang melelahkan di layar sentuh ponsel.",
                "metric": "14 Kolom Alamat"
        },
        {
                "tag": "Biaya Kaget",
                "title": "Ongkos Kirim Baru Muncul di Akhir",
                "desc": "Biaya kirim dan biaya layanan tambahan mengejutkan pembeli di halaman terakhir checkout.",
                "metric": "Surprise Fees"
        }
],
    }),
    createSolutionSlide('uiux_checkou_s4', PALETTES.neoBrutalist, {
      title: 'Pilar Solusi & Nilai Tambah',
      leadText: 'Pendekatan strategis yang menjawab kebutuhan pengguna secara tuntas',
      pillars: [
        {
                "tag": "Tamu",
                "title": "One-Click Guest Checkout",
                "desc": "Pembeli dapat langsung bertransaksi hanya dengan memasukkan nomor WhatsApp tanpa sandi.",
                "highlight": "Guest Checkout Cepat"
        },
        {
                "tag": "Alamat",
                "title": "Pencarian Alamat Otomatis (Autofill)",
                "desc": "Cukup ketik nama jalan, sistem otomatis melengkapi kelurahan, kota, dan kode pos akurat.",
                "highlight": "Autofill Geocoding"
        },
        {
                "tag": "Transparan",
                "title": "Perhitungan Total Transparan di Awal",
                "desc": "Biaya kirim dan estimasi tanggal tiba langsung ditampilkan di halaman keranjang belanja.",
                "highlight": "Nol Biaya Tersembunyi"
        }
],
    }),
    createPipelineSlide('uiux_checkou_s5', PALETTES.neoBrutalist, {
      title: 'Arsitektur Alur Kerja & Proses',
      leadText: 'Tahapan sistematis dari masukan awal hingga output terverifikasi',
      steps: [
        {
                "step": "1",
                "title": "Analisis Funnel Analitik",
                "desc": "Memetakan data drop-off per halaman untuk menemukan titik kebocoran terparah.",
                "techBadge": "Funnel Analytics"
        },
        {
                "step": "2",
                "title": "Evaluasi 10 Heuristik Nielsen",
                "desc": "Pemeriksaan sistematis oleh 3 auditor UX independen terhadap standar interaksi manusia.",
                "techBadge": "Heuristic Review"
        },
        {
                "step": "3",
                "title": "Pengujian Sesi Perekaman Layar",
                "desc": "Menelaah rekaman gerakan kursor dan titik kebingungan pembeli menggunakan Hotjar.",
                "techBadge": "Hotjar Session"
        },
        {
                "step": "4",
                "title": "Penyusunan Rekomendasi Solusi",
                "desc": "Merancang purwarupa perbaikan antarmuka checkout yang diuji A/B testing.",
                "techBadge": "A/B Prototype"
        }
],
    }),
    createMetricsSlide('uiux_checkou_s6', PALETTES.neoBrutalist, {
      title: 'Pencapaian Kunci & Hasil Pengukuran',
      subtitle: 'Validasi keberhasilan berbasis data kuantitatif',
      metrics: [
        {
                "value": "+28.4%",
                "label": "Peningkatan Tingkat Konversi Checkout",
                "trend": "Langsung Terbukti",
                "desc": "Penurunan signifikan tingkat keranjang yang ditinggalkan berbuah kenaikan omzet seketika."
        },
        {
                "value": "45 Detik",
                "label": "Waktu Penyelesaian Transaksi",
                "trend": "Dari 3.5 Menit",
                "desc": "Pembeli menyelesaikan pembayaran jauh lebih cepat berkat fitur pengisian alamat instan."
        },
        {
                "value": "91%",
                "label": "Pengguna Memilih Guest Checkout",
                "trend": "Fitur Paling Disukai",
                "desc": "Membuktikan bahwa kemudahan bertransaksi adalah prioritas utama pembeli daring."
        }
],
    }),
    createComparisonSlide('uiux_checkou_s7', PALETTES.neoBrutalist, {
      title: 'Analisis Komparatif Solusi',
      leftTitle: "Alur Checkout Lama (Multi-Step Kaku)",
      leftBadge: "Metode Lama",
      leftPoints: ["Harus melewati 5 halaman berbeda: Login -> Alamat -> Ekspedisi -> Pembayaran -> Konfirmasi.","Banyak tombol sekunder yang mengalihkan perhatian pembeli keluar dari alur pembayaran.","Jika koneksi terputus sesaat, seluruh formulir alamat terhapus bersih dan harus diulang."],
      rightTitle: "Alur Checkout Baru (One-Page Accordion)",
      rightBadge: "Solusi Kami",
      rightPoints: ["Seluruh data diringkas dalam satu halaman akordeon vertikal yang intuitif.","Fokus tunggal pada tombol pembayaran utama yang menonjol dan memancarkan rasa aman.","Data tersimpan otomatis di penyimpanan lokal sehingga pembeli tidak perlu mengulang pengisian."],
    }),
    createTimelineSlide('uiux_checkou_s8', PALETTES.neoBrutalist, {
      title: 'Peta Jalan & Jadwal Eksekusi',
      leadText: 'Rencana kerja bertahap untuk menjaga ketepatan waktu luaran',
      phases: [
        {
                "phase": "Audit",
                "period": "Minggu 1",
                "title": "Identifikasi Titik Masalah",
                "deliverables": "Laporan temuan 12 pelanggaran heuristik dan prioritas perbaikan.",
                "status": "Selesai"
        },
        {
                "phase": "Redesain",
                "period": "Minggu 2-3",
                "title": "Perancangan One-Page Checkout",
                "deliverables": "Desain Figma interaktif terintegrasi sistem pembayaran lokal.",
                "status": "Selesai"
        },
        {
                "phase": "Uji Coba",
                "period": "Minggu 4",
                "title": "A/B Testing pada 20% Trafik",
                "deliverables": "Hasil pengujian statistik membuktikan kenaikan konversi 28.4%.",
                "status": "Selesai"
        }
],
    }),
    createClosingSlide('uiux_checkou_s9', PALETTES.neoBrutalist, {
      title: "Tingkatkan Konversi Penjualan Toko Anda",
      message: "Jadwalkan sesi audit heuristik mendalam bersama tim konsultan kami untuk menghentikan kebocoran transaksi di website e-commerce Anda.",
      contact: {
        "email": "audit@uxoptima.com",
        "website": "https://uxoptima.com/checkout"
},
    })
  ],
};
