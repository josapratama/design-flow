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

const p = PALETTES.cyberDark;

export const designTokensMultiPlatform12: TemplateDefinition = {
  id: "uiux_design_tokens_12",
  name: "Panduan Design Tokens Lintas iOS, Android & Web (12 Slide)",
  category: "uiux",
  description: "Format dokumentasi arsitektur token desain 12 slide: struktur token global, semantik, dan komponen; ekspor Style Dictionary; serta sinkronisasi lintas platform.",
  icon: "Layers",
  badge: "12 Slide • Design Tokens",
  slides: [
    createCoverSlide('uiux_design__s1', PALETTES.cyberDark, {
      kicker: "Multi-Platform Design Token Architecture 2026",
      title: "Single Source of Truth: Arsitektur Design Tokens Lintas Platform",
      subtitle: "Menghubungkan Desain Figma ke Kode iOS Swift, Android Kotlin, dan Web CSS Melalui Pipeline Style Dictionary Otomatis",
      author: "Tim Fondasi Sistem Desain",
      institutionOrRole: "Aura Token Architecture Group",
      badgeText: "12 Slide • Design Tokens",
    }),
    createAgendaSlide('uiux_design__s2', PALETTES.cyberDark, {
      title: 'Struktur Agenda & Pembahasan',
      subtitle: 'Ikhtisar topik utama yang dipaparkan secara berurutan',
      items: [
        { number: '01', title: 'Latar Belakang & Tantangan', desc: 'Identifikasi pokok masalah dan urgensi pemecahan.' },
        { number: '02', title: 'Pilar Solusi & Metodologi', desc: 'Kerangka kerja terintegrasi dan keunggulan teknologi.' },
        { number: '03', title: 'Metrik & Bukti Kinerja', desc: 'Hasil pengujian empiris dan pencapaian terukur.' },
        { number: '04', title: 'Rencana Eksekusi & Penutup', desc: 'Jadwal kerja, kesimpulan, dan tanya jawab.' },
      ],
    }),
    createProblemSlide('uiux_design__s3', PALETTES.cyberDark, {
      title: 'Tantangan Utama & Rumusan Masalah',
      leadText: 'Faktor pembatas efisiensi dan hambatan di lapangan',
      cards: [
        {
                "tag": "Sinkronisasi",
                "title": "Perubahan Nilai Spasi Makan Waktu",
                "desc": "Mengubah ukuran radius tombol memerlukan koordinasi terpisah dengan 3 tim developer.",
                "metric": "Sinkronisasi 3 Minggu"
        },
        {
                "tag": "Perbedaan",
                "title": "Tampilan Berbeda Antar Platform",
                "desc": "Aplikasi versi iOS terlihat berbeda dari versi Android akibat penamaan variabel yang tidak sama.",
                "metric": "Inkonsistensi Platform"
        },
        {
                "tag": "Dokumentasi",
                "title": "Dokumentasi Nilai Cepat Usang",
                "desc": "File panduan PDF tidak pernah cocok dengan nilai aktual di dalam kode aplikasi nyata.",
                "metric": "Dokumen Usang"
        }
],
    }),
    createSolutionSlide('uiux_design__s4', PALETTES.cyberDark, {
      title: 'Pilar Solusi & Nilai Tambah',
      leadText: 'Pendekatan strategis yang menjawab kebutuhan pengguna secara tuntas',
      pillars: [
        {
                "tag": "Global",
                "title": "Token Global (Primitif)",
                "desc": "Menampung nilai mentah seperti hex warna, nilai pixel font, dan kurva bezier animasi.",
                "highlight": "Nilai Mentah Primitif"
        },
        {
                "tag": "Semantik",
                "title": "Token Semantik (Tujuan Penggunaan)",
                "desc": "Menghubungkan nilai ke fungsi spesifik seperti surface-primary, text-muted, dan border-focus.",
                "highlight": "Bermakna Kontekstual"
        },
        {
                "tag": "Pipeline",
                "title": "Kompilasi Otomatis Style Dictionary",
                "desc": "Satu file JSON sumber otomatis diubah menjadi format SCSS, Swift struct, dan XML Android.",
                "highlight": "1 Sumber ke 3 Platform"
        }
],
    }),
    createPipelineSlide('uiux_design__s5', PALETTES.cyberDark, {
      title: 'Arsitektur Alur Kerja & Proses',
      leadText: 'Tahapan sistematis dari masukan awal hingga output terverifikasi',
      steps: [
        {
                "step": "1",
                "title": "Pengeditan di Figma",
                "desc": "Desainer mengubah token semantik di panel variabel Figma.",
                "techBadge": "Figma Variables"
        },
        {
                "step": "2",
                "title": "Webhook Sinkronisasi",
                "desc": "Plugin Figma otomatis mengirimkan commit payload JSON ke repositori GitHub tokens.",
                "techBadge": "GitHub Webhook"
        },
        {
                "step": "3",
                "title": "Kompilasi Multi-Format",
                "desc": "Style Dictionary memproses JSON menjadi file kelas Tailwind, iOS Swift, dan Android Jetpack Compose.",
                "techBadge": "Style Dictionary"
        },
        {
                "step": "4",
                "title": "Rilis Otomatis ke App",
                "desc": "Versi paket baru dirilis dan diintegrasikan ke proyek aplikasi tanpa sentuhan manual.",
                "techBadge": "Automated Release"
        }
],
    }),
    createMetricsSlide('uiux_design__s6', PALETTES.cyberDark, {
      title: 'Pencapaian Kunci & Hasil Pengukuran',
      subtitle: 'Validasi keberhasilan berbasis data kuantitatif',
      metrics: [
        {
                "value": "1 Sumber",
                "label": "Single Source of Truth Bersama",
                "trend": "Nol Duplikasi",
                "desc": "Seluruh platform web, mobile, dan desktop mengacu pada repositori token yang sama persis."
        },
        {
                "value": "<5 Menit",
                "label": "Waktu Distribusi Perubahan Tema",
                "trend": "Dari 3 Minggu Jadi 5 Menit",
                "desc": "Perubahan warna merek langsung tercermin di ketiga aplikasi secara simultan."
        },
        {
                "value": "100%",
                "label": "Konsistensi Desain Visual",
                "trend": "Sempurna",
                "desc": "Meniadakan kekeliruan salah ketik nilai spasi atau padding antar platform yang berbeda."
        }
],
    }),
    createComparisonSlide('uiux_design__s7', PALETTES.cyberDark, {
      title: 'Analisis Komparatif Solusi',
      leftTitle: "Pendekatan Manual Lama (Tanpa Token Terpusat)",
      leftBadge: "Metode Lama",
      leftPoints: ["Desainer mengekspor gambar aset panduan warna ke dokumen PDF terpisah.","Developer menyalin ulang kode warna hex secara manual ke dalam kode sumber.","Sering terjadi perbedaan penafsiran nama variabel antara tim web dan mobile."],
      rightTitle: "Pendekatan Modern (Automated Design Tokens)",
      rightBadge: "Solusi Kami",
      rightPoints: ["Nilai token dikelola secara visual di Figma dan disinkronkan via GitHub Actions.","Kode sumber selalu sinkron dengan versi desain terbaru tanpa campur tangan manual.","Penamaan variabel semantik yang seragam mempermudah kolaborasi lintas disiplin."],
    }),
    createTimelineSlide('uiux_design__s8', PALETTES.cyberDark, {
      title: 'Peta Jalan & Jadwal Eksekusi',
      leadText: 'Rencana kerja bertahap untuk menjaga ketepatan waktu luaran',
      phases: [
        {
                "phase": "Tahap 1",
                "period": "Arsitektur",
                "title": "Perancangan Taksonomi Token",
                "deliverables": "Penetapan struktur penamaan token 3 tingkatan (Global, Semantik, Komponen).",
                "status": "Selesai"
        },
        {
                "phase": "Tahap 2",
                "period": "Otomasi",
                "title": "Pembangunan Pipeline Style Dictionary",
                "deliverables": "Konfigurasi transformator format untuk web CSS, iOS Swift, dan Android XML.",
                "status": "Selesai"
        },
        {
                "phase": "Tahap 3",
                "period": "Migrasi",
                "title": "Migrasi Seluruh Aplikasi Produksi",
                "deliverables": "Pembersihan hardcoded styles lama di seluruh repositori proyek utama.",
                "status": "Selesai"
        }
],
    }),
    createTeamSlide('uiux_design__s9', PALETTES.cyberDark, {
      title: 'Tim Pengembang & Kepemimpinan Proyek',
      subtitle: 'Sinergi keahlian lintas fungsi yang menjamin kualitas eksekusi',
      members: [
        {
                "name": "Gilang Ramadhan",
                "role": "Design Systems Architect",
                "background": "Pakar taksonomi token desain dan otomatisasi pipeline dev-handover.",
                "tag": "Arsitek Token"
        },
        {
                "name": "Agnes Monica",
                "role": "iOS Platform Lead",
                "background": "Senior iOS Developer spesialis SwiftUI dan manajemen tema aplikasi mobile.",
                "tag": "Mobile iOS"
        },
        {
                "name": "Bayu Prasetyo",
                "role": "Android Platform Lead",
                "background": "Senior Android Engineer spesialis Jetpack Compose Material 3 theming.",
                "tag": "Mobile Android"
        }
],
    }),
    createQuoteSlide('uiux_design__s10', PALETTES.cyberDark, {
      quote: "Design tokens bukan sekadar kumpulan kode warna, melainkan jembatan bahasa universal yang menyatukan desainer dan insinyur perangkat lunak dalam satu frekuensi.",
      author: "Gilang Ramadhan",
      role: "Design Systems Architect",
      companyOrContext: "Aura Token Architecture Group",
      metricHighlight: "Fondasi Efisiensi Rekayasa",
    }),
    createClosingSlide('uiux_design__s12', PALETTES.cyberDark, {
      title: "Mulai Otomasi Sistem Desain Anda",
      message: "Jelajahi repositori token open-source kami dan terapkan pipeline otomatisasi Style Dictionary di tim produk Anda hari ini.",
      contact: {
        "email": "tokens@aura-system.io",
        "website": "https://aura-system.io/tokens"
},
    })
  ],
};
