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

export const strategicRoadmap15: TemplateDefinition = {
  id: "corp_strategic_roadmap_15",
  name: "Rencana Strategis Korporasi 5 Tahun (15 Slide)",
  category: "slide",
  description: "Format 15 slide rencana strategis jangka panjang korporasi: analisis tren industri, visi transformasi digital, peta inisiatif pilar, dan target milestone 2026-2030.",
  icon: "Compass",
  badge: "15 Slide • Rencana Strategis",
  slides: [
    createCoverSlide('corp_strateg_s1', PALETTES.corporateNavy, {
      kicker: "Corporate Strategic Masterplan 2026 - 2030",
      title: "Visi Indonesia Emas: Transformasi Menuju Konglomerasi Berbasis Inovasi",
      subtitle: "Rencana Strategis Lima Tahunan Menghadapi Era Transisi Energi, Digitalisasi AI, dan Dekarbonisasi Industri",
      author: "Tim Badan Perencanaan Strategis Korporasi",
      institutionOrRole: "PT Graha Sentosa Nusantara Tbk.",
      badgeText: "15 Slide • Rencana Strategis",
    }),
    createAgendaSlide('corp_strateg_s2', PALETTES.corporateNavy, {
      title: 'Struktur Agenda & Pembahasan',
      subtitle: 'Ikhtisar topik utama yang dipaparkan secara berurutan',
      items: [
        { number: '01', title: 'Latar Belakang & Tantangan', desc: 'Identifikasi pokok masalah dan urgensi pemecahan.' },
        { number: '02', title: 'Pilar Solusi & Metodologi', desc: 'Kerangka kerja terintegrasi dan keunggulan teknologi.' },
        { number: '03', title: 'Metrik & Bukti Kinerja', desc: 'Hasil pengujian empiris dan pencapaian terukur.' },
        { number: '04', title: 'Rencana Eksekusi & Penutup', desc: 'Jadwal kerja, kesimpulan, dan tanya jawab.' },
      ],
    }),
    createProblemSlide('corp_strateg_s3', PALETTES.corporateNavy, {
      title: 'Tantangan Utama & Rumusan Masalah',
      leadText: 'Faktor pembatas efisiensi dan hambatan di lapangan',
      cards: [
        {
                "tag": "Disrupsi",
                "title": "Komoditas Tradisional Terancam Usang",
                "desc": "Permintaan bahan bakar fosil diproyeksikan menurun seiring transisi energi global.",
                "metric": "Penurunan Fosil 35%"
        },
        {
                "tag": "Produktivitas",
                "title": "Pertumbuhan Organik Melambat",
                "desc": "Ketergantungan pada model bisnis lama menghasilkan pertumbuhan rata-rata satu digit.",
                "metric": "Pertumbuhan 4.2%"
        },
        {
                "tag": "Talenta",
                "title": "Kesenjangan Keterampilan Masa Depan",
                "desc": "Perusahaan membutuhkan ribuan talenta di bidang rekayasa data dan energi terbarukan.",
                "metric": "Krisis Talenta IT"
        }
],
    }),
    createSolutionSlide('corp_strateg_s4', PALETTES.corporateNavy, {
      title: 'Pilar Solusi & Nilai Tambah',
      leadText: 'Pendekatan strategis yang menjawab kebutuhan pengguna secara tuntas',
      pillars: [
        {
                "tag": "Pilar 1",
                "title": "Diversifikasi Energi Bersih",
                "desc": "Investasi pada pembangkit listrik tenaga surya terapung dan baterai penyimpanan energi.",
                "highlight": "Portofolio Hijau 40%"
        },
        {
                "tag": "Pilar 2",
                "title": "Pusat Ekosistem Logistik Cerdas",
                "desc": "Membangun pelabuhan darat terintegrasi kereta api cepat dan pelacak berbasis satelit.",
                "highlight": "Efisiensi Logistik 30%"
        },
        {
                "tag": "Pilar 3",
                "title": "Inkubasi Modal Ventura Korporat",
                "desc": "Pendanaan strategis pada startup teknologi yang memperkuat rantai pasok grup bisnis.",
                "highlight": "25 Startup Dibina"
        }
],
    }),
    createPipelineSlide('corp_strateg_s5', PALETTES.corporateNavy, {
      title: 'Arsitektur Alur Kerja & Proses',
      leadText: 'Tahapan sistematis dari masukan awal hingga output terverifikasi',
      steps: [
        {
                "step": "1",
                "title": "Audit Portofolio",
                "desc": "Mengevaluasi profitabilitas dan prospek jangka panjang seluruh anak perusahaan.",
                "techBadge": "Portfolio Audit"
        },
        {
                "step": "2",
                "title": "Spin-Off Unit Non-Inti",
                "desc": "Melepaskan aset yang tidak selaras dengan visi keberlanjutan masa depan.",
                "techBadge": "Asset Divestment"
        },
        {
                "step": "3",
                "title": "Kemitraan Multinasional",
                "desc": "Membentuk perusahaan patungan (Joint Venture) dengan pemimpin teknologi dunia.",
                "techBadge": "Global JV"
        },
        {
                "step": "4",
                "title": "Penyelarasan Budaya",
                "desc": "Mengadopsi pola pikir gesit (agile), inovatif, dan berorientasi pada hasil nyata.",
                "techBadge": "Cultural Shift"
        }
],
    }),
    createMetricsSlide('corp_strateg_s6', PALETTES.corporateNavy, {
      title: 'Pencapaian Kunci & Hasil Pengukuran',
      subtitle: 'Validasi keberhasilan berbasis data kuantitatif',
      metrics: [
        {
                "value": "Rp 25T",
                "label": "Target Nilai Kapitalisasi Pasar",
                "trend": "Naik 2.5x Lipat",
                "desc": "Ditargetkan tercapai pada tahun 2030 didorong oleh bisnis energi hijau."
        },
        {
                "value": "18%",
                "label": "Target Pertumbuhan Pendapatan Tahunan",
                "trend": "CAGR 5 Tahun",
                "desc": "Kombinasi pertumbuhan organik dan akuisisi strategis di kawasan regional."
        },
        {
                "value": "Zero",
                "label": "Target Emisi Bersih Operasional",
                "trend": "Net-Zero 2030",
                "desc": "Seluruh kantor pusat dan armada kendaraan operasional beralih ke tenaga listrik."
        }
],
    }),
    createComparisonSlide('corp_strateg_s7', PALETTES.corporateNavy, {
      title: 'Analisis Komparatif Solusi',
      leftTitle: "Pendekatan Masa Lalu (Fokus Komoditas Mentah)",
      leftBadge: "Metode Lama",
      leftPoints: ["Sangat rentan terhadap fluktuasi harga komoditas siklikal global.","Menghasilkan emisi karbon tinggi yang berisiko terkena sanksi perdagangan ekspor.","Keterlibatan inovasi teknologi rendah dengan nilai tambah minim."],
      rightTitle: "Pendekatan Baru 2030 (Ekosistem Bernilai Tambah)",
      rightBadge: "Solusi Kami",
      rightPoints: ["Mengolah bahan baku menjadi produk jadi bernilai tinggi di dalam negeri.","Mengedepankan prinsip keberlanjutan ESG dengan peringkat investasi internasional A.","Menjadi magnet bagi talenta muda terbaik bangsa untuk berkarya dan berinovasi."],
    }),
    createTimelineSlide('corp_strateg_s8', PALETTES.corporateNavy, {
      title: 'Peta Jalan & Jadwal Eksekusi',
      leadText: 'Rencana kerja bertahap untuk menjaga ketepatan waktu luaran',
      phases: [
        {
                "phase": "Fase I",
                "period": "2026 - 2027",
                "title": "Konsolidasi & Restrukturisasi",
                "deliverables": "Digitalisasi sistem operasi dan peluncuran unit bisnis energi surya pertama.",
                "status": "Siap Eksekusi"
        },
        {
                "phase": "Fase II",
                "period": "2028 - 2029",
                "title": "Akselerasi & Ekspansi Regional",
                "deliverables": "Komisioning pabrik hilirisasi dan penetrasi pasar ekspor Asia Pasifik.",
                "status": "Direncanakan"
        },
        {
                "phase": "Fase III",
                "period": "2030",
                "title": "Kepemimpinan Berkelanjutan",
                "deliverables": "Mencapai target pendapatan Rp 15 Triliun dan emisi operasional nol.",
                "status": "Visi Jangka Panjang"
        }
],
    }),
    createTeamSlide('corp_strateg_s9', PALETTES.corporateNavy, {
      title: 'Tim Pengembang & Kepemimpinan Proyek',
      subtitle: 'Sinergi keahlian lintas fungsi yang menjamin kualitas eksekusi',
      members: [
        {
                "name": "Tan Sri Dato Malik",
                "role": "Ketua Dewan Komisaris",
                "background": "Tokoh bisnis terkemuka dengan jejaring investasi luas di kawasan ASEAN.",
                "tag": "Pengawas"
        },
        {
                "name": "Ir. Agus Priyono, M.Sc.",
                "role": "Direktur Utama",
                "background": "Insinyur senior berpengalaman memimpin transformasi industri energi bersih.",
                "tag": "Pemimpin Eksekutif"
        },
        {
                "name": "Dr. Stephanie Wong",
                "role": "Chief Strategy Officer",
                "background": "Mantan Senior Partner di McKinsey & Company spesialis strategi korporasi.",
                "tag": "Arsitek Strategi"
        }
],
    }),
    createQuoteSlide('corp_strateg_s10', PALETTES.corporateNavy, {
      quote: "Masa depan tidak dapat dihadapi dengan alat masa lalu. Rencana strategis ini adalah peta jalan kita untuk memimpin perubahan zaman, bukan sekadar bertahan hidup.",
      author: "Ir. Agus Priyono, M.Sc.",
      role: "Direktur Utama",
      companyOrContext: "PT Graha Sentosa Nusantara Tbk.",
      metricHighlight: "Amanat Rapat Kerja Pimpinan",
    }),
    createProblemSlide('corp_strateg_s13', PALETTES.corporateNavy, {
      title: 'Manajemen Risiko & Mitigasi Kendala',
      leadText: 'Identifikasi potensi risiko dan prosedur antisipasi terstruktur',
      cards: [
        { tag: 'Operasional', title: 'Kesiapan Infrastruktur & Sistem', desc: 'Pemeliharaan berkala dan sistem cadangan otomatis mencegah kegagalan fatal.', metric: 'Uptime 99.9%' },
        { tag: 'Keamanan', title: 'Perlindungan Data & Enkripsi', desc: 'Penerapan standar enkripsi AES-256 dan protokol otentikasi multi-faktor.', metric: 'AES-256 Ready' },
        { tag: 'Adopsi', title: 'Pendampingan Pengguna', desc: 'Modul panduan mandiri dan dukungan pelanggan responsif 24/7.', metric: 'NPS Score 78' },
      ],
    }),
    createSolutionSlide('corp_strateg_s14', PALETTES.corporateNavy, {
      title: 'Visi Jangka Panjang & Skalabilitas Masa Depan',
      leadText: 'Arah ekspansi dan inovasi berkelanjutan untuk pertumbuhan jangka panjang',
      pillars: [
        { tag: 'Ekspansi', title: 'Perluasan Jaringan & Ekosistem', desc: 'Menghubungkan lebih banyak pemangku kepentingan dalam satu platform terpadu.', highlight: 'Integrasi Global' },
        { tag: 'Otomasi', title: 'Penerapan Pembelajaran Mesin', desc: 'Pemanfaatan data historis untuk memprediksi tren dan efisiensi biaya.', highlight: 'Otomasi Cerdas' },
        { tag: 'Berkelanjutan', title: 'Standar Mutu Berkelanjutan', desc: 'Kepatuhan pada prinsip tata kelola yang ramah lingkungan dan transparan.', highlight: 'Standar ESG' },
      ],
    }),
    createClosingSlide('corp_strateg_s15', PALETTES.corporateNavy, {
      title: "Bersama Mewujudkan Masa Depan Gemilang",
      message: "Dukungan, dedikasi, dan kerja keras seluruh karyawan adalah energi utama dalam mewujudkan peta jalan strategis lima tahunan ini.",
      contact: {
        "email": "strategy@grahasentosa.co.id",
        "website": "https://grahasentosa.co.id/masterplan"
},
    })
  ],
};
