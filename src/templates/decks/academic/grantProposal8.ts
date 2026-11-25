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

export const grantProposal8: TemplateDefinition = {
  id: "acad_grant_proposal_8",
  name: "Proposal Hibah Riset & Pendanaan Ilmiah (8 Slide)",
  category: "slide",
  description: "Format 8 slide padat dan meyakinkan untuk pengajuan dana hibah penelitian kompetitif kementerian dan lembaga donor riset.",
  icon: "Award",
  badge: "8 Slide • Proposal Hibah",
  slides: [
    createCoverSlide('acad_grant_p_s1', PALETTES.deepOcean, {
      kicker: "Pengajuan Pendanaan Riset Terapan 2026",
      title: "Reaktor Fotokatalitik Mandiri Energi untuk Penjernihan Air Limbah Industri",
      subtitle: "Solusi ramah lingkungan berbasis nanoteknologi TiO2 bertenaga surya untuk sentra industri kerajinan rakyat",
      author: "Tim Peneliti Laboratorium Rekayasa Material Maju",
      institutionOrRole: "Pusat Riset Energi Bersih & Konservasi Lingkungan",
      badgeText: "8 Slide • Proposal Hibah",
    }),
    createAgendaSlide('acad_grant_p_s2', PALETTES.deepOcean, {
      title: 'Struktur Agenda & Pembahasan',
      subtitle: 'Ikhtisar topik utama yang dipaparkan secara berurutan',
      items: [
        { number: '01', title: 'Latar Belakang & Tantangan', desc: 'Identifikasi pokok masalah dan urgensi pemecahan.' },
        { number: '02', title: 'Pilar Solusi & Metodologi', desc: 'Kerangka kerja terintegrasi dan keunggulan teknologi.' },
        { number: '03', title: 'Metrik & Bukti Kinerja', desc: 'Hasil pengujian empiris dan pencapaian terukur.' },
        { number: '04', title: 'Rencana Eksekusi & Penutup', desc: 'Jadwal kerja, kesimpulan, dan tanya jawab.' },
      ],
    }),
    createProblemSlide('acad_grant_p_s3', PALETTES.deepOcean, {
      title: 'Tantangan Utama & Rumusan Masalah',
      leadText: 'Faktor pembatas efisiensi dan hambatan di lapangan',
      cards: [
        {
                "tag": "Pencemaran",
                "title": "Limbah Zat Warna Kimia Beracun",
                "desc": "40 ton limbah cair tekstil mencemari sungai setiap hari tanpa pengolahan.",
                "metric": "40 Ton/Hari"
        },
        {
                "tag": "Biaya Mahal",
                "title": "IPAL Konvensional Menguras Biaya",
                "desc": "Biaya listrik dan bahan kimia IPAL mencapai puluhan juta per bulan bagi UMKM.",
                "metric": "Rp 45 Jt/Bln"
        },
        {
                "tag": "Dampak Sosial",
                "title": "Krisis Air Bersih Masyarakat",
                "desc": "35,000 warga di hilir sungai kehilangan akses air baku layak minum.",
                "metric": "35,000 Jiwa"
        }
],
    }),
    createSolutionSlide('acad_grant_p_s4', PALETTES.deepOcean, {
      title: 'Pilar Solusi & Nilai Tambah',
      leadText: 'Pendekatan strategis yang menjawab kebutuhan pengguna secara tuntas',
      pillars: [
        {
                "tag": "Fotokatalis",
                "title": "Nanokomposit TiO2-Grafena",
                "desc": "Menyerap 45% spektrum cahaya tampak matahari untuk menguraikan polutan.",
                "highlight": "Aktivasi Solar 45%"
        },
        {
                "tag": "Bebas Listrik",
                "title": "Pompa Aliran Tenaga Surya",
                "desc": "Beroperasi mandiri di daerah terpencil tanpa ketergantungan jaringan listrik PLN.",
                "highlight": "Nol Biaya Energi"
        },
        {
                "tag": "Lokal",
                "title": "Material Mudah Dirawat",
                "desc": "Komponen reaktor dibuat dari suku cadang lokal yang mudah diperbaiki warga.",
                "highlight": "Komponen 90% Lokal"
        }
],
    }),
    createPipelineSlide('acad_grant_p_s5', PALETTES.deepOcean, {
      title: 'Arsitektur Alur Kerja & Proses',
      leadText: 'Tahapan sistematis dari masukan awal hingga output terverifikasi',
      steps: [
        {
                "step": "1",
                "title": "Sintesis Nanomaterial",
                "desc": "Fabrikasi serbuk fotokatalis metode sol-gel terkontrol di laboratorium.",
                "techBadge": "Lab Synthesis"
        },
        {
                "step": "2",
                "title": "Perakitan Prototipe",
                "desc": "Konstruksi reaktor modular kapasitas pemrosesan 2,000 liter per hari.",
                "techBadge": "Pilot Reactor"
        },
        {
                "step": "3",
                "title": "Uji Coba Sentra Batik",
                "desc": "Pemasangan pilot plant langsung di sentra industri perajin Sukoharjo.",
                "techBadge": "Field Testing"
        },
        {
                "step": "4",
                "title": "Sosialisasi & Alih Daya",
                "desc": "Pelatihan pengoperasian mandiri kepada pengurus koperasi perajin.",
                "techBadge": "Handover"
        }
],
    }),
    createMetricsSlide('acad_grant_p_s6', PALETTES.deepOcean, {
      title: 'Pencapaian Kunci & Hasil Pengukuran',
      subtitle: 'Validasi keberhasilan berbasis data kuantitatif',
      metrics: [
        {
                "value": "96.8%",
                "label": "Efisiensi Penjernihan Air",
                "trend": "Baku Mutu Kemenkes",
                "desc": "Menghilangkan warna dan menurunkan kadar racun logam berat ke batas aman."
        },
        {
                "value": "Rp 180M",
                "label": "Estimasi Biaya Investasi",
                "trend": "70% Lebih Hemat",
                "desc": "Dapat balik modal dalam waktu kurang dari 8 bulan penghematan denda limbah."
        },
        {
                "value": "2,000 L",
                "label": "Kapasitas Harian per Reaktor",
                "trend": "Cukup 10 Bengkel",
                "desc": "Melayani kebutuhan pembuangan limbah 10 bengkel batik secara terpusat."
        }
],
    }),
    createComparisonSlide('acad_grant_p_s7', PALETTES.deepOcean, {
      title: 'Analisis Komparatif Solusi',
      leftTitle: "Metode Pengolahan Kimiawi Konvensional",
      leftBadge: "Metode Lama",
      leftPoints: ["Menghasilkan endapan lumpur beracun yang sulit dimusnahkan.","Membutuhkan pasokan kaporit dan tawas secara terus menerus.","Biaya operasional tinggi mencapai Rp 1,200 per liter air bersih."],
      rightTitle: "Reaktor Fotokatalitik Mandiri Energi",
      rightBadge: "Solusi Kami",
      rightPoints: ["Menguraikan zat warna menjadi air dan CO2 tanpa residu lumpur berbahaya.","Hanya memanfaatkan sinar matahari alami dan udara terbuka.","Biaya operasional kurang dari Rp 60 per liter air yang dijernihkan."],
    }),
    createTimelineSlide('acad_grant_p_s8', PALETTES.deepOcean, {
      title: 'Peta Jalan & Jadwal Eksekusi',
      leadText: 'Rencana kerja bertahap untuk menjaga ketepatan waktu luaran',
      phases: [
        {
                "phase": "Tahap 1",
                "period": "Bulan 1-3",
                "title": "Optimasi Katalis Lab",
                "deliverables": "Katalis efisiensi tinggi teruji karakterisasi spektroskopi.",
                "status": "Siap Jalan"
        },
        {
                "phase": "Tahap 2",
                "period": "Bulan 4-7",
                "title": "Fabrikasi Pilot Reaktor",
                "deliverables": "Perakitan unit reaktor modular solar bertenaga 500 Watt puncak.",
                "status": "Direncanakan"
        },
        {
                "phase": "Tahap 3",
                "period": "Bulan 8-10",
                "title": "Instalasi di Mitra Pengrajin",
                "deliverables": "Pengujian lapangan kontinyu 60 hari berturut-turut.",
                "status": "Direncanakan"
        },
        {
                "phase": "Tahap 4",
                "period": "Bulan 11-12",
                "title": "Paten & Publikasi Ilmiah",
                "deliverables": "Pendaftaran paten sederhana dan draft jurnal internasional bereputasi.",
                "status": "Direncanakan"
        }
],
    }),
    createClosingSlide('acad_grant_p_s9', PALETTES.deepOcean, {
      title: "Besar Harapan Kami Atas Persetujuan Hibah Ini",
      message: "Tim peneliti berkomitmen penuh untuk mewujudkan instalasi pengolahan limbah mandiri energi demi kelestarian sungai nusantara.",
      contact: {
        "email": "rina.wulandari@riset-material.ac.id",
        "website": "https://cleanwater-research.org"
},
    })
  ],
};
