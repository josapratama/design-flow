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

const p = PALETTES.academicBurgundy;

export const thesisMaster15: TemplateDefinition = {
  id: "acad_thesis_master_15",
  name: "Sidang Tesis Magister & Skripsi Komprehensif (15 Slide)",
  category: "slide",
  description: "Deck 15 slide terstruktur lengkap untuk sidang sarjana/magister: latar belakang, tinjauan pustaka, metodologi, hasil eksperimen, hingga kesimpulan.",
  icon: "GraduationCap",
  badge: "15 Slide • Magister",
  slides: [
    createCoverSlide('acad_thesis__s1', PALETTES.academicBurgundy, {
      kicker: "Sidang Ujian Tesis Magister Ilmu Komputer",
      title: "Model Optimasi Pembelajaran Mesin Terdistribusi pada Dataset Medis Multimodal",
      subtitle: "Studi komparasi akurasi, efisiensi komputasi, dan latensi inferensi pada diagnosa radiologi",
      author: "Fajar Nugraha, S.Kom.",
      institutionOrRole: "Program Studi Magister Informatika • Universitas Indonesia",
      badgeText: "15 Slide • Magister",
    }),
    createAgendaSlide('acad_thesis__s2', PALETTES.academicBurgundy, {
      title: 'Struktur Agenda & Pembahasan',
      subtitle: 'Ikhtisar topik utama yang dipaparkan secara berurutan',
      items: [
        { number: '01', title: 'Latar Belakang & Tantangan', desc: 'Identifikasi pokok masalah dan urgensi pemecahan.' },
        { number: '02', title: 'Pilar Solusi & Metodologi', desc: 'Kerangka kerja terintegrasi dan keunggulan teknologi.' },
        { number: '03', title: 'Metrik & Bukti Kinerja', desc: 'Hasil pengujian empiris dan pencapaian terukur.' },
        { number: '04', title: 'Rencana Eksekusi & Penutup', desc: 'Jadwal kerja, kesimpulan, dan tanya jawab.' },
      ],
    }),
    createProblemSlide('acad_thesis__s3', PALETTES.academicBurgundy, {
      title: 'Tantangan Utama & Rumusan Masalah',
      leadText: 'Faktor pembatas efisiensi dan hambatan di lapangan',
      cards: [
        {
                "tag": "Data Silo",
                "title": "Fragmentasi Rekam Medis Pasien",
                "desc": "Dataset citra tersebar di berbagai rumah sakit tanpa format standar interoperabilitas.",
                "metric": "Loss Format 18%"
        },
        {
                "tag": "Latensi",
                "title": "Inferensi Model 3D Sangat Berat",
                "desc": "Pemrosesan volume CT scan 3D memerlukan waktu lebih dari 12 detik per pasien.",
                "metric": ">12s Per Pasien"
        },
        {
                "tag": "Privasi",
                "title": "Regulasi Kerahasiaan Medis Ketat",
                "desc": "Kepatuhan HIPAA membatasi pengumpulan data terpusat ke cloud publik.",
                "metric": "HIPAA Restricted"
        }
],
    }),
    createSolutionSlide('acad_thesis__s4', PALETTES.academicBurgundy, {
      title: 'Pilar Solusi & Nilai Tambah',
      leadText: 'Pendekatan strategis yang menjawab kebutuhan pengguna secara tuntas',
      pillars: [
        {
                "tag": "Federated",
                "title": "Federated Edge Learning",
                "desc": "Pelatihan model lintas rumah sakit tanpa memindahkan data mentah pasien.",
                "highlight": "Privasi Terjamin"
        },
        {
                "tag": "Attention",
                "title": "Lightweight Voxel Attention",
                "desc": "Memfokuskan kalkulasi hanya pada irisan citra yang menunjukkan lesi patologis.",
                "highlight": "Komputasi 4x Lebih Ringan"
        },
        {
                "tag": "Akurasi",
                "title": "Adaptive Loss Reweighting",
                "desc": "Penyesuaian bobot otomatis mengatasi disparitas jumlah kasus penyakit langka.",
                "highlight": "Recall 98.6%"
        }
],
    }),
    createPipelineSlide('acad_thesis__s5', PALETTES.academicBurgundy, {
      title: 'Arsitektur Alur Kerja & Proses',
      leadText: 'Tahapan sistematis dari masukan awal hingga output terverifikasi',
      steps: [
        {
                "step": "1",
                "title": "Data Preprocessing",
                "desc": "Normalisasi intensitas Z-score dan pembersihan noise gerakan pasien.",
                "techBadge": "DICOM Pipeline"
        },
        {
                "step": "2",
                "title": "Feature Backbone",
                "desc": "Ekstraksi fitur mendalam menggunakan lightweight 3D convolution.",
                "techBadge": "HNA-Net"
        },
        {
                "step": "3",
                "title": "Federated Aggregation",
                "desc": "Sinkronisasi gradien bobot model antar rumah sakit secara aman.",
                "techBadge": "FedAvg Protocol"
        },
        {
                "step": "4",
                "title": "Clinical Validation",
                "desc": "Evaluasi blind-test bersama 3 dokter spesialis radiologi konsultan.",
                "techBadge": "Clinical Grade"
        }
],
    }),
    createMetricsSlide('acad_thesis__s6', PALETTES.academicBurgundy, {
      title: 'Pencapaian Kunci & Hasil Pengukuran',
      subtitle: 'Validasi keberhasilan berbasis data kuantitatif',
      metrics: [
        {
                "value": "98.6%",
                "label": "Sensitivitas Diagnostik",
                "trend": "+6.4% vs Baseline",
                "desc": "Kemampuan mendeteksi lesi mikroskopis pada tahap paling dini."
        },
        {
                "value": "1.4s",
                "label": "Waktu Inferensi Per Pasien",
                "trend": "8.8x Lebih Cepat",
                "desc": "Pemrosesan real-time pada workstation rumah sakit tipe C."
        },
        {
                "value": "0.942",
                "label": "Dice Similarity Coefficient",
                "trend": "Presisi Tinggi",
                "desc": "Kesesuaian batas segmentasi poligon terhadap ground truth dokter."
        }
],
    }),
    createComparisonSlide('acad_thesis__s7', PALETTES.academicBurgundy, {
      title: 'Analisis Komparatif Solusi',
      leftTitle: "Model Standar (3D ResNet & U-Net)",
      leftBadge: "Metode Lama",
      leftPoints: ["Membutuhkan GPU VRAM >24GB yang sulit dijangkau RS daerah.","Waktu latih memakan waktu hingga 72 jam konvergensi.","Tingkat false-positive tinggi pada jaringan sehat yang mirip lesi."],
      rightTitle: "Model Usulan (HNA-Net Terdistribusi)",
      rightBadge: "Solusi Kami",
      rightPoints: ["Hanya memerlukan VRAM 6.8GB pada kartu grafis kelas konsumen.","Waktu latih terpangkas menjadi 14 jam dengan pruning adaptif.","Mengurangi false-positive sebesar 63% pada pengujian klinis ganda."],
    }),
    createTimelineSlide('acad_thesis__s8', PALETTES.academicBurgundy, {
      title: 'Peta Jalan & Jadwal Eksekusi',
      leadText: 'Rencana kerja bertahap untuk menjaga ketepatan waktu luaran',
      phases: [
        {
                "phase": "Fase 1",
                "period": "Bulan 1-2",
                "title": "Penyusunan Proposal & Etik",
                "deliverables": "Ethical clearance dan akuisisi data retrospektif RS.",
                "status": "Selesai"
        },
        {
                "phase": "Fase 2",
                "period": "Bulan 3-4",
                "title": "Pengembangan Arsitektur Model",
                "deliverables": "Implementasi kode, benchmarking awal, dan optimasi kernel.",
                "status": "Selesai"
        },
        {
                "phase": "Fase 3",
                "period": "Bulan 5",
                "title": "Uji Klinis & Validasi Dokter",
                "deliverables": "Evaluasi bersama 3 dokter radiolog RSUP Cipto Mangunkusumo.",
                "status": "Selesai"
        },
        {
                "phase": "Fase 4",
                "period": "Bulan 6",
                "title": "Publikasi Manuskrip & Sidang",
                "deliverables": "Submit ke IEEE Transactions on Medical Imaging (Accepted).",
                "status": "Accepted Q1"
        }
],
    }),
    createTeamSlide('acad_thesis__s9', PALETTES.academicBurgundy, {
      title: 'Tim Pengembang & Kepemimpinan Proyek',
      subtitle: 'Sinergi keahlian lintas fungsi yang menjamin kualitas eksekusi',
      members: [
        {
                "name": "Prof. Dr. Hendra Gunawan",
                "role": "Dosen Pembimbing Utama",
                "background": "Pakar Visi Komputer dan Pengolahan Citra Digital.",
                "tag": "Pembimbing I"
        },
        {
                "name": "Dr. Eng. Ratna Pratiwi",
                "role": "Dosen Pembimbing Pendamping",
                "background": "Spesialis Machine Learning dan Sistem Terdistribusi.",
                "tag": "Pembimbing II"
        },
        {
                "name": "Dr. dr. Bambang Sutrisno, Sp.Rad.",
                "role": "Konsultan Medis Klinis",
                "background": "Kepala Instalasi Radiologi RS Rujukan Nasional.",
                "tag": "Mitra Klinis"
        }
],
    }),
    createQuoteSlide('acad_thesis__s10', PALETTES.academicBurgundy, {
      quote: "Model ini memberikan kejelasan batas lesi yang sangat membantu kami mengambil keputusan operasi secara lebih cepat dan akurat.",
      author: "Dr. dr. Bambang Sutrisno, Sp.Rad.",
      role: "Kepala Instalasi Radiologi",
      companyOrContext: "RSUP Nasional Cipto Mangunkusumo",
      metricHighlight: "Rekomendasi Uji Klinis Terbuka",
    }),
    createProblemSlide('acad_thesis__s13', PALETTES.academicBurgundy, {
      title: 'Manajemen Risiko & Mitigasi Kendala',
      leadText: 'Identifikasi potensi risiko dan prosedur antisipasi terstruktur',
      cards: [
        { tag: 'Operasional', title: 'Kesiapan Infrastruktur & Sistem', desc: 'Pemeliharaan berkala dan sistem cadangan otomatis mencegah kegagalan fatal.', metric: 'Uptime 99.9%' },
        { tag: 'Keamanan', title: 'Perlindungan Data & Enkripsi', desc: 'Penerapan standar enkripsi AES-256 dan protokol otentikasi multi-faktor.', metric: 'AES-256 Ready' },
        { tag: 'Adopsi', title: 'Pendampingan Pengguna', desc: 'Modul panduan mandiri dan dukungan pelanggan responsif 24/7.', metric: 'NPS Score 78' },
      ],
    }),
    createSolutionSlide('acad_thesis__s14', PALETTES.academicBurgundy, {
      title: 'Visi Jangka Panjang & Skalabilitas Masa Depan',
      leadText: 'Arah ekspansi dan inovasi berkelanjutan untuk pertumbuhan jangka panjang',
      pillars: [
        { tag: 'Ekspansi', title: 'Perluasan Jaringan & Ekosistem', desc: 'Menghubungkan lebih banyak pemangku kepentingan dalam satu platform terpadu.', highlight: 'Integrasi Global' },
        { tag: 'Otomasi', title: 'Penerapan Pembelajaran Mesin', desc: 'Pemanfaatan data historis untuk memprediksi tren dan efisiensi biaya.', highlight: 'Otomasi Cerdas' },
        { tag: 'Berkelanjutan', title: 'Standar Mutu Berkelanjutan', desc: 'Kepatuhan pada prinsip tata kelola yang ramah lingkungan dan transparan.', highlight: 'Standar ESG' },
      ],
    }),
    createClosingSlide('acad_thesis__s15', PALETTES.academicBurgundy, {
      title: "Terima Kasih Atas Perhatian Dewan Penguji",
      message: "Masukan dan saran yang membangun dari Bapak/Ibu Dewan Penguji sangat kami harapkan demi penyempurnaan karya ilmiah ini.",
      contact: {
        "email": "fajar.nugraha@ui.ac.id",
        "website": "https://github.com/fnugraha/med-imaging"
},
    })
  ],
};
