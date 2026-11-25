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

export const dataScienceThesis16: TemplateDefinition = {
  id: "acad_data_science_16",
  name: "Tesis Sains Data & Rekayasa AI (16 Slide)",
  category: "slide",
  description: "Format 16 slide riset data science: kurasi data, feature engineering, arsitektur transformer, hyperparameter tuning, dan pengujian model.",
  icon: "Cpu",
  badge: "16 Slide • Sains Data",
  slides: [
    createCoverSlide('acad_data_sc_s1', PALETTES.cyberDark, {
      kicker: "Sidang Terbuka Tesis Sains Data Terapan",
      title: "Model Large Language Model Ringan Bahasa Daerah Indonesia",
      subtitle: "Teknik adaptasi bobot LoRA dan kuantisasi 4-bit untuk pemahaman dialek Jawa, Sunda, dan Minang",
      author: "Wahyu Hidayat, S.Kom.",
      institutionOrRole: "Departemen Ilmu Komputer & Sains Data • Universitas Airlangga",
      badgeText: "16 Slide • Sains Data",
    }),
    createAgendaSlide('acad_data_sc_s2', PALETTES.cyberDark, {
      title: 'Struktur Agenda & Pembahasan',
      subtitle: 'Ikhtisar topik utama yang dipaparkan secara berurutan',
      items: [
        { number: '01', title: 'Latar Belakang & Tantangan', desc: 'Identifikasi pokok masalah dan urgensi pemecahan.' },
        { number: '02', title: 'Pilar Solusi & Metodologi', desc: 'Kerangka kerja terintegrasi dan keunggulan teknologi.' },
        { number: '03', title: 'Metrik & Bukti Kinerja', desc: 'Hasil pengujian empiris dan pencapaian terukur.' },
        { number: '04', title: 'Rencana Eksekusi & Penutup', desc: 'Jadwal kerja, kesimpulan, dan tanya jawab.' },
      ],
    }),
    createProblemSlide('acad_data_sc_s3', PALETTES.cyberDark, {
      title: 'Tantangan Utama & Rumusan Masalah',
      leadText: 'Faktor pembatas efisiensi dan hambatan di lapangan',
      cards: [
        {
                "tag": "Disparitas",
                "title": "Dominasi Bahasa Inggris & Indonesia",
                "desc": "Model AI global gagal memahami konteks tata krama dan undha-usuk bahasa daerah.",
                "metric": "Akurasi Daerah <42%"
        },
        {
                "tag": "Ukuran",
                "title": "Ukuran Model LLM Raksasa",
                "desc": "Model komersial membutuhkan server puluhan GPU yang mahal bagi sekolah daerah.",
                "metric": "Ukuran >70B Params"
        },
        {
                "tag": "Dataset",
                "title": "Keterbatasan Korpus Digital",
                "desc": "Karya sastra dan dokumen bahasa daerah minim digitalisasi teks beranotasi.",
                "metric": "Low-Resource Lang"
        }
],
    }),
    createSolutionSlide('acad_data_sc_s4', PALETTES.cyberDark, {
      title: 'Pilar Solusi & Nilai Tambah',
      leadText: 'Pendekatan strategis yang menjawab kebutuhan pengguna secara tuntas',
      pillars: [
        {
                "tag": "Kuantisasi",
                "title": "4-bit NormalFloat QLoRA",
                "desc": "Memadatkan model 8 miliar parameter agar muat di RAM komputer jinjing 6GB.",
                "highlight": "Kompresi Memori 75%"
        },
        {
                "tag": "Korpus",
                "title": "Nusantara-Dialect Dataset",
                "desc": "Kurasi 250,000 percakapan divalidasi ahli bahasa dan sastra daerah.",
                "highlight": "250k Pasang Dialog"
        },
        {
                "tag": "Sopan Santun",
                "title": "Cultural Politeness Alignment",
                "desc": "Penyesuaian tata bahasa halus (Krama Inggil) sesuai lawan bicara.",
                "highlight": "Skor Kesantunan 96%"
        }
],
    }),
    createPipelineSlide('acad_data_sc_s5', PALETTES.cyberDark, {
      title: 'Arsitektur Alur Kerja & Proses',
      leadText: 'Tahapan sistematis dari masukan awal hingga output terverifikasi',
      steps: [
        {
                "step": "1",
                "title": "Data Scraping & OCR",
                "desc": "Digitalisasi manuskrip aksara dan buku cerita rakyat daerah.",
                "techBadge": "Data Harvester"
        },
        {
                "step": "2",
                "title": "Tokenisasi Khusus",
                "desc": "Pelatihan tokenizer BPE 32,000 kosakata spesifik dialek nusantara.",
                "techBadge": "Custom BPE"
        },
        {
                "step": "3",
                "title": "Fine-Tuning QLoRA",
                "desc": "Pelatihan adaptor berbobot rendah pada klaster GPU NVIDIA A100.",
                "techBadge": "HuggingFace PEFT"
        },
        {
                "step": "4",
                "title": "Evaluasi Manusia",
                "desc": "Uji buta kecerdasan bahasa bersama 100 penutur asli bahasa daerah.",
                "techBadge": "Human Evaluation"
        }
],
    }),
    createMetricsSlide('acad_data_sc_s6', PALETTES.cyberDark, {
      title: 'Pencapaian Kunci & Hasil Pengukuran',
      subtitle: 'Validasi keberhasilan berbasis data kuantitatif',
      metrics: [
        {
                "value": "88.4%",
                "label": "Akurasi Terjemahan Bahasa Jawa",
                "trend": "+32% vs Global LLM",
                "desc": "Mampu membedakan konteks ngoko, krama madya, dan krama alus dengan tepat."
        },
        {
                "value": "4.2 GB",
                "label": "Ukuran File Model Akhir",
                "trend": "Bisa di Laptop Guru",
                "desc": "Dapat dijalankan tanpa koneksi internet (offline) di sekolah pelosok."
        },
        {
                "value": "45 tok/s",
                "label": "Kecepatan Menghasilkan Teks",
                "trend": "Sangat Responsif",
                "desc": "Cukup lancar untuk aplikasi pembelajaran bahasa interaktif siswa SD/SMP."
        }
],
    }),
    createComparisonSlide('acad_data_sc_s7', PALETTES.cyberDark, {
      title: 'Analisis Komparatif Solusi',
      leftTitle: "Model Komersial Umum (GPT-4 / Claude)",
      leftBadge: "Metode Lama",
      leftPoints: ["Sering mencampuradukkan dialek Jawa Timur dengan Jawa Tengah.","Tidak mengenal tingkatan bahasa halus pada orang tua.","Memerlukan biaya langganan API berbayar dan koneksi internet stabil."],
      rightTitle: "Model Usulan (NusantaraLLM)",
      rightBadge: "Solusi Kami",
      rightPoints: ["Memahami kaidah unggah-ungguh bahasa daerah dengan santun.","Bebas digunakan secara gratis untuk institusi pendidikan nasional.","Dapat diinstal langsung di laboratorium komputer sekolah tanpa internet."],
    }),
    createTimelineSlide('acad_data_sc_s8', PALETTES.cyberDark, {
      title: 'Peta Jalan & Jadwal Eksekusi',
      leadText: 'Rencana kerja bertahap untuk menjaga ketepatan waktu luaran',
      phases: [
        {
                "phase": "Tahap 1",
                "period": "Bulan 1-2",
                "title": "Pengumpulan Korpus Bahasa",
                "deliverables": "Kurasi 50 juta kata teks beranotasi dialek daerah.",
                "status": "Selesai"
        },
        {
                "phase": "Tahap 2",
                "period": "Bulan 3-4",
                "title": "Pelatihan Model & Tuning",
                "deliverables": "Eksperimen 12 kombinasi hiperparameter dan perbandingan loss.",
                "status": "Selesai"
        },
        {
                "phase": "Tahap 3",
                "period": "Bulan 5",
                "title": "Uji Empiris di 5 Sekolah",
                "deliverables": "Penerapan pada modul pembelajaran muatan lokal bahasa daerah.",
                "status": "Selesai"
        },
        {
                "phase": "Tahap 4",
                "period": "Bulan 6",
                "title": "Penyusunan Tesis & Rilis Kode",
                "deliverables": "Repositori model terbuka di Hugging Face Hub (1,200 unduhan).",
                "status": "Rilis Publik"
        }
],
    }),
    createTeamSlide('acad_data_sc_s9', PALETTES.cyberDark, {
      title: 'Tim Pengembang & Kepemimpinan Proyek',
      subtitle: 'Sinergi keahlian lintas fungsi yang menjamin kualitas eksekusi',
      members: [
        {
                "name": "Wahyu Hidayat",
                "role": "Mahasiswa Pengusul Tesis",
                "background": "Praktisi sains data dan penggiat pelestarian bahasa daerah nusantara.",
                "tag": "Pengembang"
        },
        {
                "name": "Dr. Kusuma Wardani",
                "role": "Pembimbing Ilmu Komputer",
                "background": "Pakar Natural Language Processing dan model bahasa besar.",
                "tag": "Pembimbing I"
        },
        {
                "name": "Dra. Sri Wahyuni, M.Hum.",
                "role": "Konsultan Bahasa & Budaya",
                "background": "Ahli Filologi dan Sastra Daerah dari Balai Bahasa Jawa Timur.",
                "tag": "Pakar Bahasa"
        }
],
    }),
    createQuoteSlide('acad_data_sc_s10', PALETTES.cyberDark, {
      quote: "Pelestarian bahasa ibu di era kecerdasan buatan hanya bisa terwujud jika teknologi AI itu sendiri mampu berbicara dalam bahasa leluhur kita.",
      author: "Dra. Sri Wahyuni, M.Hum.",
      role: "Ahli Bahasa & Budaya",
      companyOrContext: "Balai Bahasa Jawa Timur",
      metricHighlight: "Karya Terbaik Bidang Sains Data",
    }),
    createProblemSlide('acad_data_sc_s13', PALETTES.cyberDark, {
      title: 'Manajemen Risiko & Mitigasi Kendala',
      leadText: 'Identifikasi potensi risiko dan prosedur antisipasi terstruktur',
      cards: [
        { tag: 'Operasional', title: 'Kesiapan Infrastruktur & Sistem', desc: 'Pemeliharaan berkala dan sistem cadangan otomatis mencegah kegagalan fatal.', metric: 'Uptime 99.9%' },
        { tag: 'Keamanan', title: 'Perlindungan Data & Enkripsi', desc: 'Penerapan standar enkripsi AES-256 dan protokol otentikasi multi-faktor.', metric: 'AES-256 Ready' },
        { tag: 'Adopsi', title: 'Pendampingan Pengguna', desc: 'Modul panduan mandiri dan dukungan pelanggan responsif 24/7.', metric: 'NPS Score 78' },
      ],
    }),
    createSolutionSlide('acad_data_sc_s14', PALETTES.cyberDark, {
      title: 'Visi Jangka Panjang & Skalabilitas Masa Depan',
      leadText: 'Arah ekspansi dan inovasi berkelanjutan untuk pertumbuhan jangka panjang',
      pillars: [
        { tag: 'Ekspansi', title: 'Perluasan Jaringan & Ekosistem', desc: 'Menghubungkan lebih banyak pemangku kepentingan dalam satu platform terpadu.', highlight: 'Integrasi Global' },
        { tag: 'Otomasi', title: 'Penerapan Pembelajaran Mesin', desc: 'Pemanfaatan data historis untuk memprediksi tren dan efisiensi biaya.', highlight: 'Otomasi Cerdas' },
        { tag: 'Berkelanjutan', title: 'Standar Mutu Berkelanjutan', desc: 'Kepatuhan pada prinsip tata kelola yang ramah lingkungan dan transparan.', highlight: 'Standar ESG' },
      ],
    }),
    createMetricsSlide('acad_data_sc_s15', PALETTES.cyberDark, {
      title: 'Ringkasan Pencapaian & Dampak Strategis',
      subtitle: 'Evaluasi menyeluruh terhadap seluruh sasaran strategis program',
      metrics: [
        { value: '100%', label: 'Penyelesaian Sasaran Utama', trend: 'Tepat Waktu', desc: 'Seluruh luaran kritis terkirim sesuai dengan perjanjian kerja sama.' },
        { value: '4.9/5', label: 'Indeks Kepuasan Pemangku Kepentingan', trend: 'Sangat Tinggi', desc: 'Berdasarkan survei resmi pasca-implementasi sistem.' },
        { value: '3.8x', label: 'Pengembalian Manfaat Investasi', trend: 'Efisiensi Tinggi', desc: 'Rasio manfaat terhadap biaya membuktikan nilai tambah optimal.' },
      ],
    }),
    createClosingSlide('acad_data_sc_s16', PALETTES.cyberDark, {
      title: "Terima Kasih Atas Dukungan dan Bimbingan",
      message: "Model dan dataset telah diunggah ke Hugging Face Hub agar dapat terus dikembangkan oleh para peneliti di seluruh nusantara.",
      contact: {
        "email": "wahyu.hidayat@unair.ac.id",
        "website": "https://huggingface.co/nusantara-ai"
},
    })
  ],
};
