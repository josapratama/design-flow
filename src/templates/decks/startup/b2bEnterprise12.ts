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

const p = PALETTES.corporateNavy;

export const b2bEnterprise12: TemplateDefinition = {
  id: "start_b2b_enterprise_12",
  name: "B2B Enterprise SaaS Sales & Demo Deck (12 Slide)",
  category: "slide",
  description: "Template 12 slide untuk presentasi penjualan solusi software ke level C-Suite dan direksi enterprise: ROI, keamanan data, dan studi kasus.",
  icon: "Briefcase",
  badge: "12 Slide • B2B Sales",
  slides: [
    createCoverSlide('start_b2b_en_s1', PALETTES.corporateNavy, {
      kicker: "Enterprise Solution Briefing 2026",
      title: "CloudGuard: Autonomous Cloud Security for Financial Institutions",
      subtitle: "Mendeteksi dan memperbaiki 99.4% celah konfigurasi cloud AWS, Azure, dan GCP secara otomatis sebelum dieksploitasi peretas",
      author: "Tim Solusi Korporasi",
      institutionOrRole: "CloudGuard Cyber Systems Inc.",
      badgeText: "12 Slide • B2B Sales",
    }),
    createAgendaSlide('start_b2b_en_s2', PALETTES.corporateNavy, {
      title: 'Struktur Agenda & Pembahasan',
      subtitle: 'Ikhtisar topik utama yang dipaparkan secara berurutan',
      items: [
        { number: '01', title: 'Latar Belakang & Tantangan', desc: 'Identifikasi pokok masalah dan urgensi pemecahan.' },
        { number: '02', title: 'Pilar Solusi & Metodologi', desc: 'Kerangka kerja terintegrasi dan keunggulan teknologi.' },
        { number: '03', title: 'Metrik & Bukti Kinerja', desc: 'Hasil pengujian empiris dan pencapaian terukur.' },
        { number: '04', title: 'Rencana Eksekusi & Penutup', desc: 'Jadwal kerja, kesimpulan, dan tanya jawab.' },
      ],
    }),
    createProblemSlide('start_b2b_en_s3', PALETTES.corporateNavy, {
      title: 'Tantangan Utama & Rumusan Masalah',
      leadText: 'Faktor pembatas efisiensi dan hambatan di lapangan',
      cards: [
        {
                "tag": "Skala",
                "title": "Ribuan Aset Cloud Multi-Akun",
                "desc": "Tim IT kewalahan memantau 4,500+ microservices dan bucket penyimpanan.",
                "metric": "4,500+ Aset"
        },
        {
                "tag": "Regulasi",
                "title": "Denda Ketat Pelanggaran Data OJK",
                "desc": "UU Perlindungan Data Pribadi mengancam denda hingga 2% pendapatan tahunan.",
                "metric": "Denda 2% Revenue"
        },
        {
                "tag": "SDM",
                "title": "Kelangkaan Analis Keamanan Siber",
                "desc": "Posisi engineer keamanan membutuhkan waktu rata-rata 7 bulan untuk direkrut.",
                "metric": "7 Bulan Rekrutmen"
        }
],
    }),
    createSolutionSlide('start_b2b_en_s4', PALETTES.corporateNavy, {
      title: 'Pilar Solusi & Nilai Tambah',
      leadText: 'Pendekatan strategis yang menjawab kebutuhan pengguna secara tuntas',
      pillars: [
        {
                "tag": "Auto-Fix",
                "title": "Remediasi Celah Otomatis",
                "desc": "Port database yang terbuka ke publik langsung ditutup dalam waktu <3 detik.",
                "highlight": "Perbaikan <3 Detik"
        },
        {
                "tag": "Kepatuhan",
                "title": "Laporan Audit Sekali Klik",
                "desc": "Menghasilkan sertifikat kesiapan audit PCI-DSS, ISO 27001, dan kepatuhan OJK.",
                "highlight": "One-Click Audit"
        },
        {
                "tag": "Tanpa Agen",
                "title": "100% Agentless Architecture",
                "desc": "Terhubung melalui API resmi tanpa memasang software yang membebani server.",
                "highlight": "Nol Beban Server"
        }
],
    }),
    createPipelineSlide('start_b2b_en_s5', PALETTES.corporateNavy, {
      title: 'Arsitektur Alur Kerja & Proses',
      leadText: 'Tahapan sistematis dari masukan awal hingga output terverifikasi',
      steps: [
        {
                "step": "1",
                "title": "Koneksi IAM Aman",
                "desc": "Menghubungkan akun cloud bank via IAM Role berdurasi terbatas dalam 5 menit.",
                "techBadge": "IAM Role"
        },
        {
                "step": "2",
                "title": "Pemindaian Graf Aset",
                "desc": "Memetakan jalur keterhubungan antar server dan akses internet secara visual.",
                "techBadge": "Graph Engine"
        },
        {
                "step": "3",
                "title": "Analisis Risiko AI",
                "desc": "Memprioritaskan celah berbahaya yang benar-benar terpapar ke jaringan publik.",
                "techBadge": "Risk Classifier"
        },
        {
                "step": "4",
                "title": "Perbaikan Mandiri",
                "desc": "Mengeksekusi kode perbaikan Terraform otomatis sesuai standar industri.",
                "techBadge": "Auto Remediate"
        }
],
    }),
    createMetricsSlide('start_b2b_en_s6', PALETTES.corporateNavy, {
      title: 'Pencapaian Kunci & Hasil Pengukuran',
      subtitle: 'Validasi keberhasilan berbasis data kuantitatif',
      metrics: [
        {
                "value": "99.4%",
                "label": "Celah Diperbaiki Otomatis",
                "trend": "Nol Downtime",
                "desc": "Mengurangi beban kerja tiket peringatan tim keamanan hingga 85%."
        },
        {
                "value": "5 Menit",
                "label": "Waktu Setup Awal",
                "trend": "Langsung Aktif",
                "desc": "Menampilkan skor kesehatan keamanan di seluruh cluster cloud perusahaan."
        },
        {
                "value": "$1.2M",
                "label": "Rata-rata Penghematan Biaya",
                "trend": "ROI 4.8x",
                "desc": "Mencegah potensi kerugian kebocoran data dan denda sanksi regulator."
        }
],
    }),
    createComparisonSlide('start_b2b_en_s7', PALETTES.corporateNavy, {
      title: 'Analisis Komparatif Solusi',
      leftTitle: "Audit Manual Berkala (Konsultan)",
      leftBadge: "Metode Lama",
      leftPoints: ["Audit hanya dilakukan 6 bulan sekali sehingga celah baru terlambat diketahui.","Menghasilkan tumpukan laporan PDF ratusan halaman yang sulit dieksekusi.","Developer harus mengorbankan waktu pembuatan fitur untuk memperbaiki konfigurasi."],
      rightTitle: "CloudGuard Enterprise Autonomous",
      rightBadge: "Solusi Kami",
      rightPoints: ["Pemindaian terus-menerus 24 jam sehari secara real-time setiap detik.","Menyediakan kode perbaikan yang dapat langsung di-merge oleh tim teknis.","Memastikan kepatuhan regulasi selalu terjaga hijau setiap saat sepanjang tahun."],
    }),
    createTimelineSlide('start_b2b_en_s8', PALETTES.corporateNavy, {
      title: 'Peta Jalan & Jadwal Eksekusi',
      leadText: 'Rencana kerja bertahap untuk menjaga ketepatan waktu luaran',
      phases: [
        {
                "phase": "Hari 1-3",
                "period": "PoC Gratis",
                "title": "Audit Kesehatan Awal",
                "deliverables": "Pemindaian gratis untuk mendeteksi 10 celah paling berisiko.",
                "status": "Gratis 14 Hari"
        },
        {
                "phase": "Minggu 2",
                "period": "Integrasi",
                "title": "Penyesuaian Kebijakan Bank",
                "deliverables": "Penyelarasan aturan kepatuhan dengan regulasi perbankan OJK.",
                "status": "Pendampingan"
        },
        {
                "phase": "Bulan 1",
                "period": "Otomasi",
                "title": "Aktivasi Auto-Remediation",
                "deliverables": "Sistem mandiri melindungi seluruh infrastruktur tanpa campur tangan staf.",
                "status": "Go-Live Penuh"
        }
],
    }),
    createTeamSlide('start_b2b_en_s9', PALETTES.corporateNavy, {
      title: 'Tim Pengembang & Kepemimpinan Proyek',
      subtitle: 'Sinergi keahlian lintas fungsi yang menjamin kualitas eksekusi',
      members: [
        {
                "name": "Bambang Sudiro",
                "role": "Enterprise Solutions Director",
                "background": "Mantan CISO di Bank Swasta Nasional dengan pengalaman 15 tahun.",
                "tag": "Kepala Solusi"
        },
        {
                "name": "Jessica Lim",
                "role": "Lead Cloud Architect",
                "background": "AWS Certified Security Specialty & Master Azure Solutions Architect.",
                "tag": "Arsitek Cloud"
        },
        {
                "name": "Doni Prasetyo",
                "role": "Head of Customer Success",
                "background": "Memastikan 99.9% uptime SLA dan pendampingan implementasi perbankan.",
                "tag": "Layanan Klien"
        }
],
    }),
    createQuoteSlide('start_b2b_en_s10', PALETTES.corporateNavy, {
      quote: "CloudGuard memberikan ketenangan pikiran bagi dewan direksi. Kami berhasil melewati audit kepatuhan OJK dengan predikat bersih tanpa temuan risiko.",
      author: "Irfan Hakim",
      role: "Chief Information Security Officer",
      companyOrContext: "Bank Digital Nusantara Tbk.",
      metricHighlight: "Sertifikasi ISO 27001 Lolos",
    }),
    createClosingSlide('start_b2b_en_s12', PALETTES.corporateNavy, {
      title: "Jadwalkan Sesi Uji Coba Gratis 14 Hari",
      message: "Lihat kondisi keamanan infrastruktur cloud Anda dalam 5 menit tanpa biaya dan tanpa perlu mengubah konfigurasi produksi.",
      contact: {
        "email": "enterprise@cloudguard.io",
        "website": "https://cloudguard.io/demo"
},
    })
  ],
};
