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

export const userResearchInsights12: TemplateDefinition = {
  id: "uiux_user_research_12",
  name: "Temuan Riset Pengguna, Persona & Peta Empati (12 Slide)",
  category: "uiux",
  description: "Format presentasi riset pengguna 12 slide: 3 profil persona pengguna mendalam, matriks peta empati, temuan afinitas, dan rekomendasi fitur produk.",
  icon: "Users",
  badge: "12 Slide • Riset Pengguna",
  slides: [
    createCoverSlide('uiux_user_re_s1', PALETTES.cleanMinimalDark, {
      kicker: "User Experience Research Insights 2026",
      title: "Mendengar Suara Pengguna: Studi Etnografi Perilaku Belanja Daring",
      subtitle: "Sintesis Wawancara Mendalam, Pengamatan Kontekstual, dan Rekomendasi Fitur untuk Meningkatkan Loyalitas Konsumen",
      author: "Tim Riset Desain & Wawasan Pengguna",
      institutionOrRole: "Pusat Riset Pengalaman Konsumen",
      badgeText: "12 Slide • Riset Pengguna",
    }),
    createAgendaSlide('uiux_user_re_s2', PALETTES.cleanMinimalDark, {
      title: 'Struktur Agenda & Pembahasan',
      subtitle: 'Ikhtisar topik utama yang dipaparkan secara berurutan',
      items: [
        { number: '01', title: 'Latar Belakang & Tantangan', desc: 'Identifikasi pokok masalah dan urgensi pemecahan.' },
        { number: '02', title: 'Pilar Solusi & Metodologi', desc: 'Kerangka kerja terintegrasi dan keunggulan teknologi.' },
        { number: '03', title: 'Metrik & Bukti Kinerja', desc: 'Hasil pengujian empiris dan pencapaian terukur.' },
        { number: '04', title: 'Rencana Eksekusi & Penutup', desc: 'Jadwal kerja, kesimpulan, dan tanya jawab.' },
      ],
    }),
    createProblemSlide('uiux_user_re_s3', PALETTES.cleanMinimalDark, {
      title: 'Tantangan Utama & Rumusan Masalah',
      leadText: 'Faktor pembatas efisiensi dan hambatan di lapangan',
      cards: [
        {
                "tag": "Ekspektasi",
                "title": "Kesenjangan Persepsi Ukuran Baju",
                "desc": "54% pembeli mengeluhkan baju yang tiba di rumah ukurannya tidak pas dengan badan.",
                "metric": "Retur Baju 54%"
        },
        {
                "tag": "Review Palsu",
                "title": "Ketidakpercayaan Pada Ulasan Produk",
                "desc": "Konsumen curiga banyak ulasan bintang lima adalah ulasan berbayar dari toko penjual.",
                "metric": "Ulasan Palsu 68%"
        },
        {
                "tag": "Komparasi",
                "title": "Kesulitan Membandingkan Bahan Kain",
                "desc": "Foto produk yang diedit berlebihan menyamarkan tekstur asli kain baju yang dibeli.",
                "metric": "Ekspektasi Meleset"
        }
],
    }),
    createSolutionSlide('uiux_user_re_s4', PALETTES.cleanMinimalDark, {
      title: 'Pilar Solusi & Nilai Tambah',
      leadText: 'Pendekatan strategis yang menjawab kebutuhan pengguna secara tuntas',
      pillars: [
        {
                "tag": "Ukuran",
                "title": "Panduan Ukuran Cerdas Berbasis AI",
                "desc": "Merekomendasikan ukuran baju pas berdasarkan tinggi badan, berat badan, dan preferensi longgar.",
                "highlight": "Retur Ukuran -45%"
        },
        {
                "tag": "Ulasan",
                "title": "Ulasan Pembeli Terverifikasi Lengkap",
                "desc": "Menampilkan foto dan video pembeli asli dilengkapi data tinggi/berat badan pengulas.",
                "highlight": "Ulasan Asli Terpercaya"
        },
        {
                "tag": "Tekstur",
                "title": "Video Detail Tekstur Kain Makro",
                "desc": "Video close-up 10 detik yang menunjukkan kelenturan dan ketebalan kain saat dipegang.",
                "highlight": "Kejelasan Tekstur 100%"
        }
],
    }),
    createPipelineSlide('uiux_user_re_s5', PALETTES.cleanMinimalDark, {
      title: 'Arsitektur Alur Kerja & Proses',
      leadText: 'Tahapan sistematis dari masukan awal hingga output terverifikasi',
      steps: [
        {
                "step": "1",
                "title": "Perekrutan Responden",
                "desc": "Menjaring 36 pembeli aktif dari berbagai latar belakang usia, gender, dan wilayah tempat tinggal.",
                "techBadge": "Responden N=36"
        },
        {
                "step": "2",
                "title": "Studi Kontekstual",
                "desc": "Mengamati langsung bagaimana responden mencari dan memilih barang di kamar tidur mereka.",
                "techBadge": "Contextual Inquiry"
        },
        {
                "step": "3",
                "title": "Pemetaan Afinitas",
                "desc": "Mengelompokkan 450 lembar catatan temuan ke dalam kelompok tema kebutuhan psikologis.",
                "techBadge": "Affinity Diagram"
        },
        {
                "step": "4",
                "title": "Penyusunan Persona",
                "desc": "Merumuskan 3 arketipe persona utama yang mewakili spektrum perilaku belanja pembeli.",
                "techBadge": "User Personas"
        }
],
    }),
    createMetricsSlide('uiux_user_re_s6', PALETTES.cleanMinimalDark, {
      title: 'Pencapaian Kunci & Hasil Pengukuran',
      subtitle: 'Validasi keberhasilan berbasis data kuantitatif',
      metrics: [
        {
                "value": "3 Persona",
                "label": "Arketipe Pengguna Teridentifikasi",
                "trend": "Representatif Penuh",
                "desc": "Menjadi pedoman seluruh squad pengembang dalam mengambil keputusan fitur."
        },
        {
                "value": "18 Temuan",
                "label": "Pain Points Kritis Terdata",
                "trend": "Daftar Prioritas",
                "desc": "Disusun berdasarkan dampak terhadap keputusan pembelian dan kemudahan implementasi."
        },
        {
                "value": "88%",
                "label": "Penyelarasan Visi Tim Produk",
                "trend": "Konsensus Bersama",
                "desc": "Menghilangkan perdebatan asumsi subjektif di ruang rapat dengan fakta empiris pengguna."
        }
],
    }),
    createComparisonSlide('uiux_user_re_s7', PALETTES.cleanMinimalDark, {
      title: 'Analisis Komparatif Solusi',
      leftTitle: "Asumsi Awal Tim Pengembang",
      leftBadge: "Metode Lama",
      leftPoints: ["Mengira pengguna paling membutuhkan fitur live shopping diskon besar setiap jam.","Menganggap pembeli tidak membaca deskripsi teks produk dan hanya melihat foto pertama.","Menduga harga murah adalah satu-satunya penentu keputusan akhir belanja pembeli."],
      rightTitle: "Kenyataan Sebenarnya dari Pengguna",
      rightBadge: "Solusi Kami",
      rightPoints: ["Pengguna justru merasa lelah dengan siaran live shopping yang berisik dan memaksa.","Pengguna mencari rincian lingkar dada, panjang lengan, dan cara pencucian secara teliti.","Kepastian barang tiba tepat waktu dan pas di badan jauh lebih penting daripada diskon seribu perak."],
    }),
    createTimelineSlide('uiux_user_re_s8', PALETTES.cleanMinimalDark, {
      title: 'Peta Jalan & Jadwal Eksekusi',
      leadText: 'Rencana kerja bertahap untuk menjaga ketepatan waktu luaran',
      phases: [
        {
                "phase": "Eksplorasi",
                "period": "Minggu 1-2",
                "title": "Wawancara & Observasi Lapangan",
                "deliverables": "Transkrip rekaman wawancara dan klip video testimoni pengguna.",
                "status": "Selesai"
        },
        {
                "phase": "Sintesis",
                "period": "Minggu 3",
                "title": "Workshop Pemetaan Afinitas",
                "deliverables": "Diagram afinitas tematik dan matriks peta empati tim.",
                "status": "Selesai"
        },
        {
                "phase": "Diseminasi",
                "period": "Minggu 4",
                "title": "Presentasi Persona & Ide Solusi",
                "deliverables": "Dokumentasi persona interaktif dan panduan fitur bagi manajer produk.",
                "status": "Selesai"
        }
],
    }),
    createTeamSlide('uiux_user_re_s9', PALETTES.cleanMinimalDark, {
      title: 'Tim Pengembang & Kepemimpinan Proyek',
      subtitle: 'Sinergi keahlian lintas fungsi yang menjamin kualitas eksekusi',
      members: [
        {
                "name": "Dr. Indah Prameswari",
                "role": "Lead UX Researcher",
                "background": "Doktor Antropologi Konsumen dengan keahlian metode riset kualitatif partisipatif.",
                "tag": "Riset Utama"
        },
        {
                "name": "Bagus Prakoso",
                "role": "Design Strategist",
                "background": "Spesialis penerjemahan wawasan riset pengguna menjadi peluang bisnis produk nyata.",
                "tag": "Strategi Desain"
        },
        {
                "name": "Siti Hanifah, M.Psi.",
                "role": "Behavioral Psychologist",
                "background": "Pakar psikologi kognitif dan perilaku pengambilan keputusan konsumen digital.",
                "tag": "Psikologi"
        }
],
    }),
    createQuoteSlide('uiux_user_re_s10', PALETTES.cleanMinimalDark, {
      quote: "Produk yang hebat tidak lahir dari ruang rapat yang terisolasi, melainkan dari kerendahan hati untuk mendengarkan dan memahami kehidupan nyata pengguna kita.",
      author: "Dr. Indah Prameswari",
      role: "Lead UX Researcher",
      companyOrContext: "Pusat Riset Pengalaman Konsumen",
      metricHighlight: "Filosofi Desain Berpusat Manusia",
    }),
    createClosingSlide('uiux_user_re_s12', PALETTES.cleanMinimalDark, {
      title: "Membangun Produk Berdasarkan Empati Nyata",
      message: "Gunakan dokumen persona ini sebagai sahabat diskusi dalam setiap sesi perancangan fitur baru demi menciptakan produk yang benar-benar dicintai pengguna.",
      contact: {
        "email": "research@uxinsights.io",
        "website": "https://uxinsights.io/consumer-study"
},
    })
  ],
};
