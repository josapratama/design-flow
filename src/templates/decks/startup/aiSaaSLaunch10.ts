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

const p = PALETTES.midnightPurple;

export const aiSaaSLaunch10: TemplateDefinition = {
  id: "start_ai_saas_launch_10",
  name: "AI SaaS Product Launch & Seed Pitch (10 Slide)",
  category: "slide",
  description: "Pitch deck 10 slide gaya cyber-violet modern untuk startup AI SaaS: validasi masalah, arsitektur agen otonom, traksi ARR, dan rencana alokasi pendanaan.",
  icon: "Zap",
  badge: "10 Slide • Pitch Deck",
  slides: [
    createCoverSlide('start_ai_saa_s1', PALETTES.midnightPurple, {
      kicker: "Seed Funding Pitch Deck • 2026",
      title: "OmniFlow AI: The Autonomous Enterprise Workflow Engine",
      subtitle: "Mengotomasi 80% operasi back-office perusahaan dengan orkestrasi multi-agen AI berbasis penalaran adaptif",
      author: "Jonathan Pratama & Sarah Jessica",
      institutionOrRole: "OmniFlow Technologies Inc.",
      badgeText: "10 Slide • Pitch Deck",
    }),
    createAgendaSlide('start_ai_saa_s2', PALETTES.midnightPurple, {
      title: 'Struktur Agenda & Pembahasan',
      subtitle: 'Ikhtisar topik utama yang dipaparkan secara berurutan',
      items: [
        { number: '01', title: 'Latar Belakang & Tantangan', desc: 'Identifikasi pokok masalah dan urgensi pemecahan.' },
        { number: '02', title: 'Pilar Solusi & Metodologi', desc: 'Kerangka kerja terintegrasi dan keunggulan teknologi.' },
        { number: '03', title: 'Metrik & Bukti Kinerja', desc: 'Hasil pengujian empiris dan pencapaian terukur.' },
        { number: '04', title: 'Rencana Eksekusi & Penutup', desc: 'Jadwal kerja, kesimpulan, dan tanya jawab.' },
      ],
    }),
    createProblemSlide('start_ai_saa_s3', PALETTES.midnightPurple, {
      title: 'Tantangan Utama & Rumusan Masalah',
      leadText: 'Faktor pembatas efisiensi dan hambatan di lapangan',
      cards: [
        {
                "tag": "Fragmentasi",
                "title": "Perusahaan Memakai 130+ Aplikasi SaaS",
                "desc": "Data tersebar di silo Salesforce, SAP, Slack, dan Excel tanpa sinkronisasi otomatis.",
                "metric": "130+ Tools"
        },
        {
                "tag": "Repetitif",
                "title": "Pemborosan Waktu Entri Data Manual",
                "desc": "Karyawan menghabiskan 65% waktu kerja hanya untuk memindahkan angka antar spreadsheet.",
                "metric": "$4,200/Karyawan"
        },
        {
                "tag": "Human Error",
                "title": "Kesalahan Input Data Mengakibatkan Retur",
                "desc": "Tingkat kekeliruan pengisian Purchase Order mencapai 8.4% memicu komplain pelanggan.",
                "metric": "8.4% Error Rate"
        }
],
    }),
    createSolutionSlide('start_ai_saa_s4', PALETTES.midnightPurple, {
      title: 'Pilar Solusi & Nilai Tambah',
      leadText: 'Pendekatan strategis yang menjawab kebutuhan pengguna secara tuntas',
      pillars: [
        {
                "tag": "Orkestrasi",
                "title": "Multi-Agent Task Routing",
                "desc": "Membagi tugas kompleks menjadi langkah terkoordinasi dengan validasi mandiri antar agen.",
                "highlight": "100% Otonom"
        },
        {
                "tag": "No-API",
                "title": "Browser-Native Action Agents",
                "desc": "Berinteraksi langsung di antarmuka sistem legacy lama tanpa butuh integrasi API rumit.",
                "highlight": "Zero Dev Integration"
        },
        {
                "tag": "Guardrails",
                "title": "Keamanan Data Enterprise",
                "desc": "Persetujuan manusia (Human-in-the-Loop) otomatis dipicu pada transaksi bernilai tinggi.",
                "highlight": "SOC2 Type II Certified"
        }
],
    }),
    createPipelineSlide('start_ai_saa_s5', PALETTES.midnightPurple, {
      title: 'Arsitektur Alur Kerja & Proses',
      leadText: 'Tahapan sistematis dari masukan awal hingga output terverifikasi',
      steps: [
        {
                "step": "1",
                "title": "Trigger Alami",
                "desc": "Menerima instruksi via email invoice, pesan Slack, atau tiket bantuan pelanggan.",
                "techBadge": "Omni Ingest"
        },
        {
                "step": "2",
                "title": "Reasoning AI",
                "desc": "Model penalaran menyusun daftar aksi langkah demi langkah dan memverifikasi izin.",
                "techBadge": "Agent Planner"
        },
        {
                "step": "3",
                "title": "Eksekusi Sistem",
                "desc": "Mengisi form di sistem ERP, menerbitkan invoice pajak, dan mengabari vendor.",
                "techBadge": "Action Engine"
        },
        {
                "step": "4",
                "title": "Laporan Manajer",
                "desc": "Menyajikan ringkasan eksekusi dan metriks efisiensi di dashboard pengawas.",
                "techBadge": "Audit Trail"
        }
],
    }),
    createMetricsSlide('start_ai_saa_s6', PALETTES.midnightPurple, {
      title: 'Pencapaian Kunci & Hasil Pengukuran',
      subtitle: 'Validasi keberhasilan berbasis data kuantitatif',
      metrics: [
        {
                "value": "$1.4M",
                "label": "Annual Recurring Revenue (ARR)",
                "trend": "+28% MoM",
                "desc": "Ditopang oleh kontrak tahunan enterprise dengan retensi pendapatan bersih 135%."
        },
        {
                "value": "45",
                "label": "Klien Korporat Berbayar",
                "trend": "Nol Churn",
                "desc": "Termasuk 3 bank terkemuka dan 12 perusahaan logistik regional."
        },
        {
                "value": "82%",
                "label": "Gross Margin Software",
                "trend": "Unit Economics Kuat",
                "desc": "Efisiensi komputasi token model bahasa dengan routing cerdas model lokal."
        }
],
    }),
    createComparisonSlide('start_ai_saa_s7', PALETTES.midnightPurple, {
      title: 'Analisis Komparatif Solusi',
      leftTitle: "RPA Tradisional (UiPath / Zapier)",
      leftBadge: "Metode Lama",
      leftPoints: ["Mudah rusak ketika tampilan antarmuka web atau struktur HTML berubah sedikit.","Memerlukan konsultan berbayar mahal berbulan-bulan untuk setup awal.","Tidak bisa memahami dokumen tidak terstruktur seperti scan kwitansi acak."],
      rightTitle: "OmniFlow Autonomous AI",
      rightBadge: "Solusi Kami",
      rightPoints: ["Tahan terhadap perubahan antarmuka berkat pemahaman semantik visual.","Setup dalam hitungan jam hanya dengan mendemonstrasikan alur kerja sekali.","Mengekstrak data secara presisi dari PDF kusut, email panjang, dan tulisan tangan."],
    }),
    createTimelineSlide('start_ai_saa_s8', PALETTES.midnightPurple, {
      title: 'Peta Jalan & Jadwal Eksekusi',
      leadText: 'Rencana kerja bertahap untuk menjaga ketepatan waktu luaran',
      phases: [
        {
                "phase": "Q1 2026",
                "period": "Jan - Mar",
                "title": "Peluncuran Paket Enterprise",
                "deliverables": "Penyebaran on-premise container dan enkripsi end-to-end.",
                "status": "Selesai"
        },
        {
                "phase": "Q2 2026",
                "period": "Apr - Jun",
                "title": "Self-Healing Agents",
                "deliverables": "Koreksi mandiri alur kerja tanpa perlu intervensi tim teknik.",
                "status": "Berjalan"
        },
        {
                "phase": "Q3 2026",
                "period": "Jul - Sep",
                "title": "Ekspansi Pasar Amerika Utara",
                "deliverables": "Pembukaan kantor di San Francisco dan perekrutan tim sales.",
                "status": "Direncanakan"
        },
        {
                "phase": "Q4 2026",
                "period": "Okt - Des",
                "title": "Target Capaian $5M ARR",
                "deliverables": "Peluncuran marketplace template alur kerja bagi pengembang independen.",
                "status": "Direncanakan"
        }
],
    }),
    createTeamSlide('start_ai_saa_s9', PALETTES.midnightPurple, {
      title: 'Tim Pengembang & Kepemimpinan Proyek',
      subtitle: 'Sinergi keahlian lintas fungsi yang menjamin kualitas eksekusi',
      members: [
        {
                "name": "Jonathan Pratama",
                "role": "CEO & Co-Founder",
                "background": "Ex-VP Product di unicorn logistik, memimpin tim 60+ engineer.",
                "tag": "Produk & Visi"
        },
        {
                "name": "Sarah Jessica, Ph.D.",
                "role": "CTO & Co-Founder",
                "background": "Doktor AI Stanford, mantan peneliti riset di Google Brain.",
                "tag": "Arsitektur AI"
        },
        {
                "name": "Rendra Kusuma",
                "role": "Head of Enterprise Sales",
                "background": "Mencapai kuota $15M ARR di Salesforce dan Microsoft APAC.",
                "tag": "Penjualan B2B"
        }
],
    }),
    createQuoteSlide('start_ai_saa_s10', PALETTES.midnightPurple, {
      quote: "OmniFlow AI memangkas waktu pemrosesan klaim asuransi kami dari 4 hari menjadi hanya 12 menit. Ini adalah lompatan efisiensi terbesar dalam dekade ini.",
      author: "David Tan",
      role: "Chief Operating Officer",
      companyOrContext: "Astraea Finansial Utama",
      metricHighlight: "Testimoni Klien Enterprise",
    }),
    createClosingSlide('start_ai_saa_s10', PALETTES.midnightPurple, {
      title: "Mari Bangun Masa Depan Operasi Otonom",
      message: "Kami membuka putaran Seed Round sebesar $2.5M untuk mempercepat penguasaan pasar Asia Tenggara dan Amerika Serikat.",
      contact: {
        "email": "jonathan@omniflow.ai",
        "website": "https://omniflow.ai/seed"
},
    })
  ],
};
