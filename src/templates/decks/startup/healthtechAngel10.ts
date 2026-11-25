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

const p = PALETTES.deepOcean;

export const healthtechAngel10: TemplateDefinition = {
  id: "start_healthtech_angel_10",
  name: "HealthTech AI Diagnostic Angel Round (10 Slide)",
  category: "slide",
  description: "Pitch deck 10 slide startup teknologi kesehatan: skrining penyakit dini via kamera ponsel, validasi dokter spesialis, dan proyeksi model B2B2C.",
  icon: "Activity",
  badge: "10 Slide • HealthTech",
  slides: [
    createCoverSlide('start_health_s1', PALETTES.deepOcean, {
      kicker: "Angel & Pre-Seed Funding Deck • 2026",
      title: "DermaScan AI: Pocket Dermatologist for Primary Care Clinics",
      subtitle: "Skrining 40 jenis kelainan kulit dan deteksi dini melanoma dalam hitungan detik menggunakan kamera ponsel pintar dokter umum",
      author: "dr. Satria Wibowo & Kevin Susanto",
      institutionOrRole: "DermaScan Health Technologies",
      badgeText: "10 Slide • HealthTech",
    }),
    createAgendaSlide('start_health_s2', PALETTES.deepOcean, {
      title: 'Struktur Agenda & Pembahasan',
      subtitle: 'Ikhtisar topik utama yang dipaparkan secara berurutan',
      items: [
        { number: '01', title: 'Latar Belakang & Tantangan', desc: 'Identifikasi pokok masalah dan urgensi pemecahan.' },
        { number: '02', title: 'Pilar Solusi & Metodologi', desc: 'Kerangka kerja terintegrasi dan keunggulan teknologi.' },
        { number: '03', title: 'Metrik & Bukti Kinerja', desc: 'Hasil pengujian empiris dan pencapaian terukur.' },
        { number: '04', title: 'Rencana Eksekusi & Penutup', desc: 'Jadwal kerja, kesimpulan, dan tanya jawab.' },
      ],
    }),
    createProblemSlide('start_health_s3', PALETTES.deepOcean, {
      title: 'Tantangan Utama & Rumusan Masalah',
      leadText: 'Faktor pembatas efisiensi dan hambatan di lapangan',
      cards: [
        {
                "tag": "Antrean",
                "title": "Rasio Dokter Spesialis Kulit Kritis",
                "desc": "Hanya terdapat 1 dokter spesialis kulit per 150,000 penduduk di luar kota besar.",
                "metric": "1 : 150,000 Warga"
        },
        {
                "tag": "Keterlambatan",
                "title": "Kanker Kulit Terdeteksi Terlambat",
                "desc": "82% kasus melanoma di pedesaan baru terdiagnosa saat sudah mencapai stadium lanjut.",
                "metric": "82% Stadium Lanjut"
        },
        {
                "tag": "Rujukan",
                "title": "Beban Rujukan Puskesmas Menumpuk",
                "desc": "Rumah sakit rujukan penuh sesak dengan kasus penyakit kulit ringan yang bisa selesai di faskes 1.",
                "metric": "Beban Rujukan 60%"
        }
],
    }),
    createSolutionSlide('start_health_s4', PALETTES.deepOcean, {
      title: 'Pilar Solusi & Nilai Tambah',
      leadText: 'Pendekatan strategis yang menjawab kebutuhan pengguna secara tuntas',
      pillars: [
        {
                "tag": "Optik",
                "title": "Computer Vision Resolusi Tinggi",
                "desc": "Menganalisis pola asimetri, batas tepi, dan variasi warna lesi kulit secara mikroskopis.",
                "highlight": "Sensitivitas 96.4%"
        },
        {
                "tag": "Puskesmas",
                "title": "Alat Bantu Dokter Umum",
                "desc": "Memberikan panduan triase instan apakah pasien perlu dirujuk segera atau cukup obat oles.",
                "highlight": "Triase <10 Detik"
        },
        {
                "tag": "Offline",
                "title": "On-Device Edge Inference",
                "desc": "Model AI dapat berjalan tanpa sinyal internet di puskesmas pelosok kepulauan.",
                "highlight": "Bisa Tanpa Sinyal"
        }
],
    }),
    createPipelineSlide('start_health_s5', PALETTES.deepOcean, {
      title: 'Arsitektur Alur Kerja & Proses',
      leadText: 'Tahapan sistematis dari masukan awal hingga output terverifikasi',
      steps: [
        {
                "step": "1",
                "title": "Foto Lesi Kulit",
                "desc": "Dokter mengambil foto ruam atau tahi lalat pasien dengan lensa kamera ponsel.",
                "techBadge": "Kamera Smartphone"
        },
        {
                "step": "2",
                "title": "Segmentasi AI",
                "desc": "Model memisahkan area lesi dari kulit sehat dan mengekstraksi 128 fitur visual.",
                "techBadge": "Vision Transformer"
        },
        {
                "step": "3",
                "title": "Pencocokan Kasus",
                "desc": "Membandingkan lesi dengan database 500,000 foto biopsi yang telah terverifikasi lab.",
                "techBadge": "Biopsy Database"
        },
        {
                "step": "4",
                "title": "Laporan Triase",
                "desc": "Menampilkan rekomendasi diagnosa banding dan panduan resep faskes primer.",
                "techBadge": "Kemenkes Standard"
        }
],
    }),
    createMetricsSlide('start_health_s6', PALETTES.deepOcean, {
      title: 'Pencapaian Kunci & Hasil Pengukuran',
      subtitle: 'Validasi keberhasilan berbasis data kuantitatif',
      metrics: [
        {
                "value": "96.4%",
                "label": "Sensitivitas Deteksi Kanker Kulit",
                "trend": "Uji Validasi FKUI",
                "desc": "Mampu membedakan tahi lalat jinak dari melanoma ganas stadium nol."
        },
        {
                "value": "180",
                "label": "Puskesmas & Klinik Mitra",
                "trend": "3 Provinsi Percontohan",
                "desc": "Telah membantu memeriksa lebih dari 45,000 pasien dalam masa uji klinis."
        },
        {
                "value": "$45k",
                "label": "Monthly Recurring Revenue (MRR)",
                "trend": "Langganan SaaS B2B",
                "desc": "Model langganan per klinik didanai oleh program digitalisasi kesehatan daerah."
        }
],
    }),
    createComparisonSlide('start_health_s7', PALETTES.deepOcean, {
      title: 'Analisis Komparatif Solusi',
      leftTitle: "Alur Konvensional Rujukan BPJS",
      leftBadge: "Metode Lama",
      leftPoints: ["Pasien harus menunggu antrean jadwal dokter spesialis selama 4-8 minggu.","Biaya transportasi bolak-balik dari pulau terpencil membebani keluarga pasien.","Tingkat kekeliruan diagnosa awal dokter umum tanpa alat bantu mencapai 40%."],
      rightTitle: "Alur Skrining DermaScan AI",
      rightBadge: "Solusi Kami",
      rightPoints: ["Hasil analisa diagnosa banding selesai dalam waktu kurang dari 10 detik di klinik lokal.","Tele-dermatologi langsung menghubungkan foto ke dokter spesialis jika kasus mencurigakan.","Pasien mendapatkan kepastian pengobatan pada hari yang sama saat berobat."],
    }),
    createTimelineSlide('start_health_s8', PALETTES.deepOcean, {
      title: 'Peta Jalan & Jadwal Eksekusi',
      leadText: 'Rencana kerja bertahap untuk menjaga ketepatan waktu luaran',
      phases: [
        {
                "phase": "Q1-Q2",
                "period": "Validasi",
                "title": "Uji Klinis Multisenter",
                "deliverables": "Publikasi hasil validasi di jurnal medis internasional dan izin Kemenkes.",
                "status": "Selesai"
        },
        {
                "phase": "Q3",
                "period": "Kemitraan",
                "title": "Integrasi Rekam Medis Elektronik",
                "deliverables": "Terhubung ke platform SatuSehat Kementerian Kesehatan RI.",
                "status": "Berjalan"
        },
        {
                "phase": "Q4",
                "period": "Skala",
                "title": "Ekspansi 1,000 Klinik Swasta",
                "deliverables": "Kerja sama dengan jaringan klinik pratama nasional dan rantai apotek.",
                "status": "Direncanakan"
        }
],
    }),
    createTeamSlide('start_health_s9', PALETTES.deepOcean, {
      title: 'Tim Pengembang & Kepemimpinan Proyek',
      subtitle: 'Sinergi keahlian lintas fungsi yang menjamin kualitas eksekusi',
      members: [
        {
                "name": "dr. Satria Wibowo, Sp.D.V.E.",
                "role": "Chief Executive Officer",
                "background": "Dokter Spesialis Dermatologi & Venereologi dengan fokus teledermatologi.",
                "tag": "Medis Klinis"
        },
        {
                "name": "Kevin Susanto, M.Eng.",
                "role": "Chief Technology Officer",
                "background": "Lulusan Visi Komputer NTU Singapura, mantan engineer AI di Grab.",
                "tag": "AI Engineer"
        },
        {
                "name": "dr. Amanda Putri",
                "role": "Medical Operations Lead",
                "background": "Mantan koordinator program puskesmas terpencil Kementerian Kesehatan.",
                "tag": "Operasional"
        }
],
    }),
    createQuoteSlide('start_health_s10', PALETTES.deepOcean, {
      quote: "DermaScan AI menjadi mata kedua bagi dokter umum kami di pelosok. Kami berhasil menyelamatkan seorang ibu dari kanker kulit ganas yang sebelumnya dikira alergi biasa.",
      author: "dr. Wahyudi",
      role: "Kepala Puskesmas Kepulauan",
      companyOrContext: "Dinas Kesehatan Kabupaten Belitung",
      metricHighlight: "Penyelamatan Pasien Nyata",
    }),
    createClosingSlide('start_health_s11', PALETTES.deepOcean, {
      title: "Bergabung dalam Putaran Pre-Seed $750k Kami",
      message: "Investasi Anda akan digunakan untuk sertifikasi alat kesehatan Kemenkes dan penyebaran ke 1,000 puskesmas di seluruh pelosok nusantara.",
      contact: {
        "email": "satria@dermascan.ai",
        "website": "https://dermascan.ai/invest"
},
    })
  ],
};
