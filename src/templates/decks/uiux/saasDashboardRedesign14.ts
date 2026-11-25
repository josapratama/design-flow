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

export const saasDashboardRedesign14: TemplateDefinition = {
  id: "uiux_saas_dashboard_14",
  name: "Redesain Antarmuka SaaS Cloud Dashboard (14 Slide)",
  category: "uiux",
  description: "Format presentasi redesain dashboard cloud 14 slide: arsitektur modular widget, hierarki visual data, perbandingan density kompak vs lega, dan token tema gelap.",
  icon: "Layout",
  badge: "14 Slide • SaaS Dashboard",
  slides: [
    createCoverSlide('uiux_saas_da_s1', PALETTES.cyberDark, {
      kicker: "Product Redesign Presentation • SaaS Platform",
      title: "Aura Analytics: Redesigning the Enterprise Cloud Dashboard",
      subtitle: "Mengubah dasbor analitik data yang padat menjadi ruang kerja intuitif berbasis kartu modular yang dapat dipersonalisasi pengguna",
      author: "Tim Desain Produk Enterprise",
      institutionOrRole: "Aura Cloud Analytics Inc.",
      badgeText: "14 Slide • SaaS Dashboard",
    }),
    createAgendaSlide('uiux_saas_da_s2', PALETTES.cyberDark, {
      title: 'Struktur Agenda & Pembahasan',
      subtitle: 'Ikhtisar topik utama yang dipaparkan secara berurutan',
      items: [
        { number: '01', title: 'Latar Belakang & Tantangan', desc: 'Identifikasi pokok masalah dan urgensi pemecahan.' },
        { number: '02', title: 'Pilar Solusi & Metodologi', desc: 'Kerangka kerja terintegrasi dan keunggulan teknologi.' },
        { number: '03', title: 'Metrik & Bukti Kinerja', desc: 'Hasil pengujian empiris dan pencapaian terukur.' },
        { number: '04', title: 'Rencana Eksekusi & Penutup', desc: 'Jadwal kerja, kesimpulan, dan tanya jawab.' },
      ],
    }),
    createProblemSlide('uiux_saas_da_s3', PALETTES.cyberDark, {
      title: 'Tantangan Utama & Rumusan Masalah',
      leadText: 'Faktor pembatas efisiensi dan hambatan di lapangan',
      cards: [
        {
                "tag": "Informasi",
                "title": "Kelebihan Beban Informasi (Cognitive Overload)",
                "desc": "Pengguna disuguhi 50 grafik sekaligus tanpa hierarki prioritas data yang jelas.",
                "metric": "50 Grafik Sekaligus"
        },
        {
                "tag": "Kaku",
                "title": "Tampilan Kaku Tanpa Kustomisasi",
                "desc": "Direktur dan analis teknis melihat tampilan yang sama tanpa bisa menyusun widget sendiri.",
                "metric": "Nol Kustomisasi"
        },
        {
                "tag": "Performa",
                "title": "Waktu Muat Halaman Berat",
                "desc": "Rendering seluruh grafik secara bersamaan membuat browser pengguna macet selama 6 detik.",
                "metric": "Load Time 6.2s"
        }
],
    }),
    createSolutionSlide('uiux_saas_da_s4', PALETTES.cyberDark, {
      title: 'Pilar Solusi & Nilai Tambah',
      leadText: 'Pendekatan strategis yang menjawab kebutuhan pengguna secara tuntas',
      pillars: [
        {
                "tag": "Modular",
                "title": "Sistem Widget Drag-and-Drop",
                "desc": "Pengguna bebas memindahkan, memperbesar, atau menyembunyikan kartu data sesuai kebutuhan.",
                "highlight": "Personalisasi Penuh"
        },
        {
                "tag": "Cepat",
                "title": "Virtual Rendering Bertahap",
                "desc": "Hanya grafik yang terlihat di layar yang dimuat terlebih dahulu untuk performa kilat.",
                "highlight": "Load Time <800ms"
        },
        {
                "tag": "Tema",
                "title": "Dukungan Mode Kontras Tinggi",
                "desc": "Pilihan tampilan mode gelap pekat dan mode terang bersih untuk ruang kerja profesional.",
                "highlight": "Dark & Light Mode"
        }
],
    }),
    createPipelineSlide('uiux_saas_da_s5', PALETTES.cyberDark, {
      title: 'Arsitektur Alur Kerja & Proses',
      leadText: 'Tahapan sistematis dari masukan awal hingga output terverifikasi',
      steps: [
        {
                "step": "1",
                "title": "Audit Penggunaan Fitur",
                "desc": "Menganalisis heatmap klik untuk melihat grafik mana yang paling sering dilihat manajer.",
                "techBadge": "Click Heatmap"
        },
        {
                "step": "2",
                "title": "Modularisasi Kartu Data",
                "desc": "Memecah komponen menjadi blok bangunan independen dengan parameter ukuran standar.",
                "techBadge": "Widget Grid"
        },
        {
                "step": "3",
                "title": "Pengujian Responsivitas Layar",
                "desc": "Memastikan susunan dasbor tetap nyaman dilihat di laptop maupun layar monitor ultrawide.",
                "techBadge": "Responsive 4K"
        },
        {
                "step": "4",
                "title": "Rilis Beta Terbatas",
                "desc": "Peluncuran versi uji coba ke 500 pengguna aktif enterprise dengan survei berkala.",
                "techBadge": "Closed Beta"
        }
],
    }),
    createMetricsSlide('uiux_saas_da_s6', PALETTES.cyberDark, {
      title: 'Pencapaian Kunci & Hasil Pengukuran',
      subtitle: 'Validasi keberhasilan berbasis data kuantitatif',
      metrics: [
        {
                "value": "4.9★",
                "label": "Tingkat Kepuasan Pengguna",
                "trend": "Meningkat dari 3.1★",
                "desc": "Pengguna mengapresiasi kemudahan menyusun ringkasan data harian mereka."
        },
        {
                "value": "650ms",
                "label": "Waktu Render Dasbor",
                "trend": "9x Lebih Cepat",
                "desc": "Pengoptimalan komponen grafis SVG membuat navigasi terasa sangat responsif."
        },
        {
                "value": "42 Menit",
                "label": "Waktu Produktif di Aplikasi",
                "trend": "Retensi Naik 45%",
                "desc": "Menjadi aplikasi utama yang selalu dibuka di layar monitor samping para analis data."
        }
],
    }),
    createComparisonSlide('uiux_saas_da_s7', PALETTES.cyberDark, {
      title: 'Analisis Komparatif Solusi',
      leftTitle: "Tampilan Dasbor Lama (Kaku & Berat)",
      leftBadge: "Metode Lama",
      leftPoints: ["Grafik tersusun dalam tabel statis yang tidak dapat dipindahkan sama sekali.","Skema warna pelangi yang melelahkan mata jika dilihat berjam-jam.","Tidak ada fitur filter global sehingga pengguna harus menyetel filter di setiap grafik."],
      rightTitle: "Tampilan Dasbor Baru (Aura Workspace)",
      rightBadge: "Solusi Kami",
      rightPoints: ["Tata letak kartu yang dapat digeser dan disimpan sebagai template favorit.","Palet warna terukur berbasis fungsionalitas: hijau untuk sukses, merah untuk anomali.","Bar filter global terpusat yang otomatis memperbarui seluruh data dengan sekali klik."],
    }),
    createTimelineSlide('uiux_saas_da_s8', PALETTES.cyberDark, {
      title: 'Peta Jalan & Jadwal Eksekusi',
      leadText: 'Rencana kerja bertahap untuk menjaga ketepatan waktu luaran',
      phases: [
        {
                "phase": "Riset",
                "period": "Bulan 1",
                "title": "Wawancara 30 Analis Data",
                "deliverables": "Peta kebutuhan visualisasi data harian per peran pengguna.",
                "status": "Selesai"
        },
        {
                "phase": "Desain",
                "period": "Bulan 2",
                "title": "Penyusunan Sistem Widget Figma",
                "deliverables": "Komponen kartu metrik, grafik garis, dan tabel interaktif.",
                "status": "Selesai"
        },
        {
                "phase": "Koding",
                "period": "Bulan 3",
                "title": "Implementasi Frontend React Grid",
                "deliverables": "Integrasi pustaka drag-and-drop dengan performa 60 fps.",
                "status": "Selesai"
        }
],
    }),
    createTeamSlide('uiux_saas_da_s9', PALETTES.cyberDark, {
      title: 'Tim Pengembang & Kepemimpinan Proyek',
      subtitle: 'Sinergi keahlian lintas fungsi yang menjamin kualitas eksekusi',
      members: [
        {
                "name": "Kurnia Ramadhan",
                "role": "Lead Product Designer",
                "background": "Spesialis perancangan perangkat lunak produktivitas dan visualisasi big data.",
                "tag": "Desainer Utama"
        },
        {
                "name": "Larasati Putri",
                "role": "Data Visualization Specialist",
                "background": "Ahli pemilihan tipe grafik efektif untuk komunikasi informasi kompleks.",
                "tag": "Spesialis Grafik"
        },
        {
                "name": "Fandi Ahmad",
                "role": "Senior React Developer",
                "background": "Spesialis optimalisasi performa DOM virtual dan grafik SVG interaktif.",
                "tag": "Frontend Lead"
        }
],
    }),
    createQuoteSlide('uiux_saas_da_s10', PALETTES.cyberDark, {
      quote: "Redesain ini berhasil mengubah tumpukan data yang membingungkan menjadi instrumen keputusan bisnis yang sangat jernih dan menyenangkan untuk digunakan.",
      author: "Kurnia Ramadhan",
      role: "Lead Product Designer",
      companyOrContext: "Aura Analytics Inc.",
      metricHighlight: "Desain Antarmuka SaaS Terbaik",
    }),
    createProblemSlide('uiux_saas_da_s13', PALETTES.cyberDark, {
      title: 'Manajemen Risiko & Mitigasi Kendala',
      leadText: 'Identifikasi potensi risiko dan prosedur antisipasi terstruktur',
      cards: [
        { tag: 'Operasional', title: 'Kesiapan Infrastruktur & Sistem', desc: 'Pemeliharaan berkala dan sistem cadangan otomatis mencegah kegagalan fatal.', metric: 'Uptime 99.9%' },
        { tag: 'Keamanan', title: 'Perlindungan Data & Enkripsi', desc: 'Penerapan standar enkripsi AES-256 dan protokol otentikasi multi-faktor.', metric: 'AES-256 Ready' },
        { tag: 'Adopsi', title: 'Pendampingan Pengguna', desc: 'Modul panduan mandiri dan dukungan pelanggan responsif 24/7.', metric: 'NPS Score 78' },
      ],
    }),
    createClosingSlide('uiux_saas_da_s14', PALETTES.cyberDark, {
      title: "Jelajahi Demo Interaktif Dasbor Baru Kami",
      message: "Coba langsung kemudahan menyusun widget dan mengeksplorasi data bisnis Anda melalui prototipe interaktif yang telah kami siapkan.",
      contact: {
        "email": "product@aura-analytics.io",
        "website": "https://aura-analytics.io/redesign"
},
    })
  ],
};
