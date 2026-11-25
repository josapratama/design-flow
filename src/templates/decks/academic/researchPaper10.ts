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

export const researchPaper10: TemplateDefinition = {
  id: "acad_research_paper_10",
  name: "Presentasi Konferensi Ilmiah Internasional (10 Slide)",
  category: "slide",
  description: "Format presentasi oral makalah ilmiah 10 slide berstandar IEEE/ACM untuk durasi pemaparan 15-20 menit.",
  icon: "BookOpen",
  badge: "10 Slide • Konferensi",
  slides: [
    createCoverSlide('acad_researc_s1', PALETTES.cyberDark, {
      kicker: "ACM / IEEE Joint Conference on AI 2026",
      title: "FastGNN: Real-Time Subgraph Sampling on Dynamic Transaction Networks",
      subtitle: "A high-throughput graph neural network architecture achieving sub-4ms fraud classification",
      author: "Dr. Arya Wirawan & Research Team",
      institutionOrRole: "National AI Laboratory & Center for Data Science",
      badgeText: "10 Slide • Konferensi",
    }),
    createAgendaSlide('acad_researc_s2', PALETTES.cyberDark, {
      title: 'Struktur Agenda & Pembahasan',
      subtitle: 'Ikhtisar topik utama yang dipaparkan secara berurutan',
      items: [
        { number: '01', title: 'Latar Belakang & Tantangan', desc: 'Identifikasi pokok masalah dan urgensi pemecahan.' },
        { number: '02', title: 'Pilar Solusi & Metodologi', desc: 'Kerangka kerja terintegrasi dan keunggulan teknologi.' },
        { number: '03', title: 'Metrik & Bukti Kinerja', desc: 'Hasil pengujian empiris dan pencapaian terukur.' },
        { number: '04', title: 'Rencana Eksekusi & Penutup', desc: 'Jadwal kerja, kesimpulan, dan tanya jawab.' },
      ],
    }),
    createProblemSlide('acad_researc_s3', PALETTES.cyberDark, {
      title: 'Tantangan Utama & Rumusan Masalah',
      leadText: 'Faktor pembatas efisiensi dan hambatan di lapangan',
      cards: [
        {
                "tag": "Skala",
                "title": "Neighbor Explosion Problem",
                "desc": "Lapisan GNN yang dalam memicu lonjakan kalkulasi eksponensial tetangga.",
                "metric": "O(b^L) Complexity"
        },
        {
                "tag": "Memori",
                "title": "Thrashing Bandwidth GPU",
                "desc": "Graf dengan 100 juta edge melampaui kapasitas memori grafis konvensional.",
                "metric": ">450ms Latency"
        },
        {
                "tag": "Konsep Drift",
                "title": "Pola Kejahatan Cepat Berubah",
                "desc": "Sindikat pencucian uang bermutasi pola transaksi setiap beberapa jam.",
                "metric": "Daily Drift 12%"
        }
],
    }),
    createSolutionSlide('acad_researc_s4', PALETTES.cyberDark, {
      title: 'Pilar Solusi & Nilai Tambah',
      leadText: 'Pendekatan strategis yang menjawab kebutuhan pengguna secara tuntas',
      pillars: [
        {
                "tag": "Pruning",
                "title": "Importance-Aware Sampling",
                "desc": "Memilih hanya node dengan signifikansi bobot tertinggi dalam forward pass.",
                "highlight": "85% Fewer Edges"
        },
        {
                "tag": "Zero-Copy",
                "title": "Unified Memory Ring Buffer",
                "desc": "Menghindari transfer data berulang antara host RAM dan perangkat GPU.",
                "highlight": "Zero-Copy Speed"
        },
        {
                "tag": "Robust",
                "title": "Contrastive Embedding",
                "desc": "Menjaga akurasi deteksi anomali pada rasio ketidakseimbangan kelas ekstrem.",
                "highlight": "PR-AUC: 0.961"
        }
],
    }),
    createPipelineSlide('acad_researc_s5', PALETTES.cyberDark, {
      title: 'Arsitektur Alur Kerja & Proses',
      leadText: 'Tahapan sistematis dari masukan awal hingga output terverifikasi',
      steps: [
        {
                "step": "1",
                "title": "Kafka Ingestion",
                "desc": "Menerima aliran 50,000 transaksi pembayaran per detik secara kontinu.",
                "techBadge": "Stream Ingest"
        },
        {
                "step": "2",
                "title": "Temporal Subgraph",
                "desc": "Mengekstrak sub-grafik dinamis lokal dalam jendela waktu 5 menit.",
                "techBadge": "Graph Extract"
        },
        {
                "step": "3",
                "title": "FastGNN Kernel",
                "desc": "Eksekusi inferensi matriks renggang pada akselerator GPU Tensor Core.",
                "techBadge": "CUDA Kernel"
        },
        {
                "step": "4",
                "title": "Alert Dispatch",
                "desc": "Menerbitkan skor risiko transaksi ke sistem pencegahan penipuan bank.",
                "techBadge": "Risk Scoring"
        }
],
    }),
    createMetricsSlide('acad_researc_s6', PALETTES.cyberDark, {
      title: 'Pencapaian Kunci & Hasil Pengukuran',
      subtitle: 'Validasi keberhasilan berbasis data kuantitatif',
      metrics: [
        {
                "value": "14.2x",
                "label": "Peningkatan Throughput",
                "trend": "52,000 tx/detik",
                "desc": "Mampu melayani volume transaksi belanja nasional saat pesta diskon."
        },
        {
                "value": "3.8ms",
                "label": "P99 Latensi Inferensi",
                "trend": "-92% vs Baseline",
                "desc": "Memenuhi batas toleransi otorisasi kartu debit/kredit perbankan."
        },
        {
                "value": "0.961",
                "label": "PR-AUC Score",
                "trend": "State-of-the-Art",
                "desc": "Akurasi deteksi tertinggi pada dataset benchmark Elliptic dan FinGraph."
        }
],
    }),
    createComparisonSlide('acad_researc_s7', PALETTES.cyberDark, {
      title: 'Analisis Komparatif Solusi',
      leftTitle: "Arsitektur Standar (GraphSAGE & GAT)",
      leftBadge: "Metode Lama",
      leftPoints: ["Latensi melonjak di atas 200ms saat volume transaksi padat.","Memerlukan cluster server besar dengan biaya operasional tinggi.","Banyak menghasilkan laporan alarm palsu yang membebani analis bank."],
      rightTitle: "Arsitektur FastGNN Usulan",
      rightBadge: "Solusi Kami",
      rightPoints: ["Latensi stabil di bawah 4 milidetik dalam kondisi beban puncak 5x lipat.","Dapat dijalankan pada satu server GPU tunggal dengan efisiensi tinggi.","Menurunkan alarm palsu sebesar 74% sehingga investigasi lebih fokus."],
    }),
    createTimelineSlide('acad_researc_s8', PALETTES.cyberDark, {
      title: 'Peta Jalan & Jadwal Eksekusi',
      leadText: 'Rencana kerja bertahap untuk menjaga ketepatan waktu luaran',
      phases: [
        {
                "phase": "Tahap 1",
                "period": "Kuartal 1",
                "title": "Eksperimen Algoritma & Teori",
                "deliverables": "Validasi matematis batas konvergensi dan simulasi benchmark.",
                "status": "Selesai"
        },
        {
                "phase": "Tahap 2",
                "period": "Kuartal 2",
                "title": "Pengembangan Custom CUDA Kernel",
                "deliverables": "Optimasi memori bersama dan eksekusi instruksi paralel.",
                "status": "Selesai"
        },
        {
                "phase": "Tahap 3",
                "period": "Kuartal 3",
                "title": "Shadow Testing Perbankan",
                "deliverables": "Uji coba paralel tanpa memutus alur produksi bank mitra.",
                "status": "Selesai"
        },
        {
                "phase": "Tahap 4",
                "period": "Kuartal 4",
                "title": "Rilis Open Source & Repositori",
                "deliverables": "Pustaka kode dan bobot model dipublikasikan di GitHub.",
                "status": "Publik"
        }
],
    }),
    createTeamSlide('acad_researc_s9', PALETTES.cyberDark, {
      title: 'Tim Pengembang & Kepemimpinan Proyek',
      subtitle: 'Sinergi keahlian lintas fungsi yang menjamin kualitas eksekusi',
      members: [
        {
                "name": "Dr. Arya Wirawan",
                "role": "Peneliti Utama (Lead Author)",
                "background": "Spesialis komputasi graf skala besar dan akselerasi perangkat keras.",
                "tag": "Penulis Utama"
        },
        {
                "name": "Kurnia Sandy, M.Sc.",
                "role": "AI Systems Engineer",
                "background": "Ahli optimasi kernel GPU tingkat rendah dan pipeline streaming data.",
                "tag": "Sistem CUDA"
        },
        {
                "name": "Prof. Hiroshi Tanaka",
                "role": "Advisor Akademik",
                "background": "Pakar internasional dalam keamanan siber sistem finansial cerdas.",
                "tag": "Penasehat Riset"
        }
],
    }),
    createQuoteSlide('acad_researc_s10', PALETTES.cyberDark, {
      quote: "FastGNN mendobrak kebuntuan komputasi graf pada industri perbankan: menghadirkan kecerdasan relasional tanpa mengorbankan kecepatan transaksi.",
      author: "Dr. Michael Chang",
      role: "Head of AI Innovation",
      companyOrContext: "Global Banking Consortium",
      metricHighlight: "Best Paper Award Candidate",
    }),
    createClosingSlide('acad_researc_s10', PALETTES.cyberDark, {
      title: "Terima Kasih Atas Kesempatan Presentasi Ini",
      message: "Kode sumber, dataset sintetis, dan panduan reproduksi eksperimen tersedia secara bebas untuk komunitas riset di seluruh dunia.",
      contact: {
        "email": "wirawan@ai-lab.org",
        "website": "https://github.com/ai-lab/fastgnn"
},
    })
  ],
};
