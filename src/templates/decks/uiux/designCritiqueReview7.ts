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

export const designCritiqueReview7: TemplateDefinition = {
  id: "uiux_design_critique_7",
  name: "Format Presentasi Design Critique & Review Fitur (7 Slide)",
  category: "uiux",
  description: "Format presentasi review desain 7 slide ringkas: perumusan masalah, eksplorasi opsi alternatif, pengujian trade-off, dan pengumpulan umpan balik tim.",
  icon: "Eye",
  badge: "7 Slide • Design Critique",
  slides: [
    createCoverSlide('uiux_design__s1', PALETTES.cleanMinimalDark, {
      kicker: "Design Critique & Peer Review Session 2026",
      title: "Design Critique: Menimbang Opsi Arsitektur Navigasi Aplikasi",
      subtitle: "Presentasi Komparasi Antara Sistem Navigasi Tab Bar Bawah Melawan Laci Menu Hamburger untuk Pengguna Mobile",
      author: "Tim Desain Antarmuka Mobile",
      institutionOrRole: "Aura UX Review Board",
      badgeText: "7 Slide • Design Critique",
    }),
    createAgendaSlide('uiux_design__s2', PALETTES.cleanMinimalDark, {
      title: 'Struktur Agenda & Pembahasan',
      subtitle: 'Ikhtisar topik utama yang dipaparkan secara berurutan',
      items: [
        { number: '01', title: 'Latar Belakang & Tantangan', desc: 'Identifikasi pokok masalah dan urgensi pemecahan.' },
        { number: '02', title: 'Pilar Solusi & Metodologi', desc: 'Kerangka kerja terintegrasi dan keunggulan teknologi.' },
        { number: '03', title: 'Metrik & Bukti Kinerja', desc: 'Hasil pengujian empiris dan pencapaian terukur.' },
        { number: '04', title: 'Rencana Eksekusi & Penutup', desc: 'Jadwal kerja, kesimpulan, dan tanya jawab.' },
      ],
    }),
    createProblemSlide('uiux_design__s3', PALETTES.cleanMinimalDark, {
      title: 'Tantangan Utama & Rumusan Masalah',
      leadText: 'Faktor pembatas efisiensi dan hambatan di lapangan',
      cards: [
        {
                "tag": "Tersembunyi",
                "title": "Menu Hamburger Menyembunyikan Fitur",
                "desc": "Pengguna jarang mengeklik ikon tiga garis sehingga fitur sekunder terlupakan.",
                "metric": "Klik Hamburger <4%"
        },
        {
                "tag": "Ruang Layar",
                "title": "Tab Bar Memakan Tinggi Layar",
                "desc": "Bilah menu bawah memakan 65 pixel tinggi layar yang berharga untuk konten bacaan.",
                "metric": "Tinggi Layar -65px"
        },
        {
                "tag": "Jangkauan",
                "title": "Area Jangkauan Ibu Jari (Thumb Zone)",
                "desc": "Pengguna ponsel berlayar besar kesulitan menjangkau tombol di pojok kiri atas layar.",
                "metric": "Zona Ibu Jari Jauh"
        }
],
    }),
    createSolutionSlide('uiux_design__s4', PALETTES.cleanMinimalDark, {
      title: 'Pilar Solusi & Nilai Tambah',
      leadText: 'Pendekatan strategis yang menjawab kebutuhan pengguna secara tuntas',
      pillars: [
        {
                "tag": "Opsi A",
                "title": "Bottom Tab Bar 5 Ikon",
                "desc": "Menampilkan fitur utama langsung di bawah ibu jari dengan teks label yang sangat jelas.",
                "highlight": "Akses Seketika"
        },
        {
                "tag": "Opsi B",
                "title": "Floating Action Pill Dinamis",
                "desc": "Bilah menu terapung yang otomatis mengecil saat halaman digulirkan ke bawah.",
                "highlight": "Hemat Ruang Layar"
        },
        {
                "tag": "Kriteria",
                "title": "Matriks Evaluasi Penilaian",
                "desc": "Dinilai berdasarkan kemudahan navigasi, kecepatan orientasi, dan fleksibilitas penambahan fitur.",
                "highlight": "Evaluasi Objektif"
        }
],
    }),
    createPipelineSlide('uiux_design__s5', PALETTES.cleanMinimalDark, {
      title: 'Arsitektur Alur Kerja & Proses',
      leadText: 'Tahapan sistematis dari masukan awal hingga output terverifikasi',
      steps: [
        {
                "step": "1",
                "title": "Penyampaian Konteks Masalah",
                "desc": "Memaparkan data drop-off navigasi saat ini kepada seluruh peserta sesi critique.",
                "techBadge": "Problem Context"
        },
        {
                "step": "2",
                "title": "Pemaparan 3 Eksplorasi Opsi",
                "desc": "Menjelaskan kelebihan dan kompromi trade-off dari masing-masing alternatif desain.",
                "techBadge": "Option Review"
        },
        {
                "step": "3",
                "title": "Sesi Umpan Balik Senyap",
                "desc": "Peserta menuliskan pertanyaan dan catatan kritis di papan virtual tanpa interupsi.",
                "techBadge": "Silent Feedback"
        },
        {
                "step": "4",
                "title": "Konsensus Keputusan Akhir",
                "desc": "Menyimpulkan opsi terbaik yang akan diteruskan ke tahap pengujian pengguna nyata.",
                "techBadge": "Final Decision"
        }
],
    }),
    createMetricsSlide('uiux_design__s6', PALETTES.cleanMinimalDark, {
      title: 'Pencapaian Kunci & Hasil Pengukuran',
      subtitle: 'Validasi keberhasilan berbasis data kuantitatif',
      metrics: [
        {
                "value": "3x Lebih Cepat",
                "label": "Kecepatan Navigasi Tab Bar Bawah",
                "trend": "Hasil Uji Waktu Tugas",
                "desc": "Pengguna berpindah antar halaman utama jauh lebih lincah tanpa perlu membuka menu samping."
        },
        {
                "value": "+35%",
                "label": "Peningkatan Penemuan Fitur Ekosistem",
                "trend": "Fitur Lebih Terlihat",
                "desc": "Fitur riwayat transaksi dan pesan bantuan kini dapat diakses langsung dengan sekali sentuh."
        },
        {
                "value": "100%",
                "label": "Kesesuaian dengan Zona Alami Ibu Jari",
                "trend": "Ergonomis Tinggi",
                "desc": "Memungkinkan navigasi satu tangan yang nyaman di ponsel pintar berlayar besar."
        }
],
    }),
    createComparisonSlide('uiux_design__s7', PALETTES.cleanMinimalDark, {
      title: 'Analisis Komparatif Solusi',
      leftTitle: "Opsi Menu Hamburger Samping",
      leftBadge: "Metode Lama",
      leftPoints: ["Menyembunyikan fitur di balik ikon tiga garis yang memerlukan 2 kali klik.","Terletak di sudut kiri atas yang sulit dijangkau ibu jari tangan kanan.","Memberikan kesan aplikasi kuno yang tidak mengikuti standar modern iOS dan Android."],
      rightTitle: "Opsi Bottom Navigation Tab Bar",
      rightBadge: "Solusi Kami",
      rightPoints: ["Seluruh menu utama terlihat jelas setiap saat tanpa perlu ditebak pengguna.","Terletak tepat di area jangkauan alami ibu jari saat memegang ponsel.","Menjadi konvensi standar industri yang telah diakrabi oleh ratusan juta pengguna."],
    }),
    createClosingSlide('uiux_design__s7', PALETTES.cleanMinimalDark, {
      title: "Terima Kasih Atas Umpan Balik Rekan-Rekan",
      message: "Seluruh masukan dan catatan kritis akan dituangkan ke dalam iterasi prototipe final sebelum uji coba usability lab minggu depan.",
      contact: {
        "email": "critique@aura-mobile.io",
        "website": "https://aura-mobile.io/design-review"
},
    })
  ],
};
