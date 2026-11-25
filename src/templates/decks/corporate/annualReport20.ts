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

export const annualReport20: TemplateDefinition = {
  id: "corp_annual_report_20",
  name: "Laporan Tahunan Korporat & Keuangan (20 Slide)",
  category: "slide",
  description: "Format laporan audit tahunan 20 slide untuk Rapat Umum Pemegang Saham (RUPS): neraca keuangan, profitabilitas, dividen, dan inisiatif ESG.",
  icon: "Briefcase",
  badge: "20 Slide • RUPS Tahunan",
  slides: [
    createCoverSlide('corp_annual__s1', PALETTES.corporateNavy, {
      kicker: "Laporan Kinerja Tahunan & RUPS 2026",
      title: "Transformasi Berkelanjutan Menuju Kepemimpinan Pasar Global",
      subtitle: "Laporan Keuangan Konsolidasian, Kinerja Operasional, dan Inisiatif Keberlanjutan Lingkungan",
      author: "Dewan Direksi & Komisaris",
      institutionOrRole: "PT Nusantara Megah Holding Tbk.",
      badgeText: "20 Slide • RUPS Tahunan",
    }),
    createAgendaSlide('corp_annual__s2', PALETTES.corporateNavy, {
      title: 'Struktur Agenda & Pembahasan',
      subtitle: 'Ikhtisar topik utama yang dipaparkan secara berurutan',
      items: [
        { number: '01', title: 'Latar Belakang & Tantangan', desc: 'Identifikasi pokok masalah dan urgensi pemecahan.' },
        { number: '02', title: 'Pilar Solusi & Metodologi', desc: 'Kerangka kerja terintegrasi dan keunggulan teknologi.' },
        { number: '03', title: 'Metrik & Bukti Kinerja', desc: 'Hasil pengujian empiris dan pencapaian terukur.' },
        { number: '04', title: 'Rencana Eksekusi & Penutup', desc: 'Jadwal kerja, kesimpulan, dan tanya jawab.' },
      ],
    }),
    createProblemSlide('corp_annual__s3', PALETTES.corporateNavy, {
      title: 'Tantangan Utama & Rumusan Masalah',
      leadText: 'Faktor pembatas efisiensi dan hambatan di lapangan',
      cards: [
        {
                "tag": "Valas",
                "title": "Fluktuasi Kurs Nilai Tukar",
                "desc": "Depresiasi mata uang meningkatkan beban impor bahan baku sebesar 4.5%.",
                "metric": "Depresiasi 4.5%"
        },
        {
                "tag": "Logistik",
                "title": "Kenaikan Tarif Kontainer Pelayaran",
                "desc": "Disrupsi jalur maritim regional menaikkan biaya pengapalan ekspor sebesar 22%.",
                "metric": "Biaya Kirim +22%"
        },
        {
                "tag": "Regulasi",
                "title": "Pemberlakuan Pajak Karbon Industri",
                "desc": "Standar emisi baru mewajibkan sertifikasi hijau pada seluruh fasilitas manufaktur.",
                "metric": "Pajak Karbon 2026"
        }
],
    }),
    createSolutionSlide('corp_annual__s4', PALETTES.corporateNavy, {
      title: 'Pilar Solusi & Nilai Tambah',
      leadText: 'Pendekatan strategis yang menjawab kebutuhan pengguna secara tuntas',
      pillars: [
        {
                "tag": "TKDN",
                "title": "Peningkatan Komponen Domestik",
                "desc": "Menaikkan Tingkat Komponen Dalam Negeri hingga 76% memangkas ketergantungan impor.",
                "highlight": "TKDN 76% Tercapai"
        },
        {
                "tag": "Automasi",
                "title": "Implementasi Smart Factory 4.0",
                "desc": "Penerapan robotika presisi dan monitoring sensor di 5 pabrik menekan inefisiensi.",
                "highlight": "Efisiensi Biaya 18%"
        },
        {
                "tag": "Hedging",
                "title": "Lindung Nilai Valuta Asing Aktif",
                "desc": "Mengunci kurs valas untuk mengamankan kebutuhan modal kerja 12 bulan ke depan.",
                "highlight": "Mitigasi Valas 95%"
        }
],
    }),
    createPipelineSlide('corp_annual__s5', PALETTES.corporateNavy, {
      title: 'Arsitektur Alur Kerja & Proses',
      leadText: 'Tahapan sistematis dari masukan awal hingga output terverifikasi',
      steps: [
        {
                "step": "1",
                "title": "Pengadaan Berkelanjutan",
                "desc": "Kemitraan langsung dengan 120 pemasok lokal bahan baku ramah lingkungan.",
                "techBadge": "Supply Chain"
        },
        {
                "step": "2",
                "title": "Produksi Standar ISO",
                "desc": "Manufaktur berstandar mutu ISO 9001, ISO 14001, dan sertifikasi SMK3.",
                "techBadge": "Smart Factory"
        },
        {
                "step": "3",
                "title": "Distribusi Multimoda",
                "desc": "Jaringan distribusi terpadu dengan pelacakan kontainer pendingin real-time.",
                "techBadge": "Cold Chain IoT"
        },
        {
                "step": "4",
                "title": "Layanan Korporat",
                "desc": "Penyediaan dukungan purna jual dan garansi kualitas produk berkelanjutan.",
                "techBadge": "CRM Enterprise"
        }
],
    }),
    createMetricsSlide('corp_annual__s6', PALETTES.corporateNavy, {
      title: 'Pencapaian Kunci & Hasil Pengukuran',
      subtitle: 'Validasi keberhasilan berbasis data kuantitatif',
      metrics: [
        {
                "value": "Rp 4.8T",
                "label": "Pendapatan Bersih Konsolidasian",
                "trend": "+16.2% YoY",
                "desc": "Pertumbuhan kuat didorong oleh lonjakan ekspor produk manufaktur ke 18 negara mitra."
        },
        {
                "value": "Rp 820M",
                "label": "Laba Bersih Tahun Berjalan",
                "trend": "+24.5% YoY",
                "desc": "Mencatatkan rekor laba bersih tahunan tertinggi dalam sejarah berdirinya perseroan."
        },
        {
                "value": "28.4%",
                "label": "Return on Equity (ROE)",
                "trend": "+3.1% YoY",
                "desc": "Menunjukkan efisiensi luar biasa dalam pengelolaan modal investasi para pemegang saham."
        }
],
    }),
    createComparisonSlide('corp_annual__s7', PALETTES.corporateNavy, {
      title: 'Analisis Komparatif Solusi',
      leftTitle: "Tahun Buku 2024 (Sebelum Transformasi)",
      leftBadge: "Metode Lama",
      leftPoints: ["Debt-to-Equity Ratio berada pada level 1.45x membebani kas dengan bunga utang.","Siklus konversi kas memakan waktu 68 hari akibat stok bahan baku menumpuk di gudang.","Pemanfaatan energi terbarukan di fasilitas pabrik hanya mencapai 4% dari total daya."],
      rightTitle: "Tahun Buku 2025 (Setelah Transformasi)",
      rightBadge: "Solusi Kami",
      rightPoints: ["Debt-to-Equity Ratio berhasil ditekan menjadi 0.85x melalui akselerasi deleveraging.","Siklus konversi kas dipangkas menjadi 42 hari berkat integrasi sistem supply chain SAP.","Pemasangan PLTS atap surya kini menyuplai 32% dari total kebutuhan listrik pabrik."],
    }),
    createTimelineSlide('corp_annual__s8', PALETTES.corporateNavy, {
      title: 'Peta Jalan & Jadwal Eksekusi',
      leadText: 'Rencana kerja bertahap untuk menjaga ketepatan waktu luaran',
      phases: [
        {
                "phase": "Q1",
                "period": "Jan - Mar",
                "title": "Penguatan Efisiensi Pabrik",
                "deliverables": "Audit energi dan automasi lini produksi pabrik Semarang.",
                "status": "Selesai"
        },
        {
                "phase": "Q2",
                "period": "Apr - Jun",
                "title": "Ekspansi Pasar Ekspor ASEAN",
                "deliverables": "Penandatanganan kontrak pasokan jangka panjang di Vietnam dan Thailand.",
                "status": "Selesai"
        },
        {
                "phase": "Q3",
                "period": "Jul - Sep",
                "title": "Digitalisasi Gudang Pintar",
                "deliverables": "Pembangunan gudang modern hub Medan dengan sistem pelacakan otomatis.",
                "status": "Selesai"
        },
        {
                "phase": "Q4",
                "period": "Okt - Des",
                "title": "Tutup Buku & Audit Eksternal",
                "deliverables": "Opini Wajar Tanpa Pengecualian dari Kantor Akuntan Publik terdaftar.",
                "status": "Selesai"
        }
],
    }),
    createTeamSlide('corp_annual__s9', PALETTES.corporateNavy, {
      title: 'Tim Pengembang & Kepemimpinan Proyek',
      subtitle: 'Sinergi keahlian lintas fungsi yang menjamin kualitas eksekusi',
      members: [
        {
                "name": "Ir. Budi Santoso, M.B.A.",
                "role": "Direktur Utama (CEO)",
                "background": "25 tahun pengalaman memimpin transformasi konglomerasi industri nasional.",
                "tag": "Direktur Utama"
        },
        {
                "name": "Diana Kartika, S.E., Ak.",
                "role": "Direktur Keuangan (CFO)",
                "background": "Mantan Senior Partner di Big-4 Audit Firm, spesialis tata kelola korporat.",
                "tag": "Keuangan"
        },
        {
                "name": "Hendrik Pratama, M.Sc.",
                "role": "Direktur Operasional (COO)",
                "background": "Ahli rekayasa industri manufaktur cerdas dan logistik terpadu.",
                "tag": "Operasional"
        }
],
    }),
    createQuoteSlide('corp_annual__s10', PALETTES.corporateNavy, {
      quote: "Pencapaian rekor laba bersih di tengah turbulensi ekonomi global menjadi bukti nyata atas ketahanan fundamental bisnis dan loyalitas seluruh insan perseroan.",
      author: "Ir. Budi Santoso, M.B.A.",
      role: "Direktur Utama",
      companyOrContext: "PT Nusantara Megah Holding Tbk.",
      metricHighlight: "Dividen Kas Rp 145/Saham",
    }),
    createProblemSlide('corp_annual__s13', PALETTES.corporateNavy, {
      title: 'Manajemen Risiko & Mitigasi Kendala',
      leadText: 'Identifikasi potensi risiko dan prosedur antisipasi terstruktur',
      cards: [
        { tag: 'Operasional', title: 'Kesiapan Infrastruktur & Sistem', desc: 'Pemeliharaan berkala dan sistem cadangan otomatis mencegah kegagalan fatal.', metric: 'Uptime 99.9%' },
        { tag: 'Keamanan', title: 'Perlindungan Data & Enkripsi', desc: 'Penerapan standar enkripsi AES-256 dan protokol otentikasi multi-faktor.', metric: 'AES-256 Ready' },
        { tag: 'Adopsi', title: 'Pendampingan Pengguna', desc: 'Modul panduan mandiri dan dukungan pelanggan responsif 24/7.', metric: 'NPS Score 78' },
      ],
    }),
    createSolutionSlide('corp_annual__s14', PALETTES.corporateNavy, {
      title: 'Visi Jangka Panjang & Skalabilitas Masa Depan',
      leadText: 'Arah ekspansi dan inovasi berkelanjutan untuk pertumbuhan jangka panjang',
      pillars: [
        { tag: 'Ekspansi', title: 'Perluasan Jaringan & Ekosistem', desc: 'Menghubungkan lebih banyak pemangku kepentingan dalam satu platform terpadu.', highlight: 'Integrasi Global' },
        { tag: 'Otomasi', title: 'Penerapan Pembelajaran Mesin', desc: 'Pemanfaatan data historis untuk memprediksi tren dan efisiensi biaya.', highlight: 'Otomasi Cerdas' },
        { tag: 'Berkelanjutan', title: 'Standar Mutu Berkelanjutan', desc: 'Kepatuhan pada prinsip tata kelola yang ramah lingkungan dan transparan.', highlight: 'Standar ESG' },
      ],
    }),
    createMetricsSlide('corp_annual__s15', PALETTES.corporateNavy, {
      title: 'Ringkasan Pencapaian & Dampak Strategis',
      subtitle: 'Evaluasi menyeluruh terhadap seluruh sasaran strategis program',
      metrics: [
        { value: '100%', label: 'Penyelesaian Sasaran Utama', trend: 'Tepat Waktu', desc: 'Seluruh luaran kritis terkirim sesuai dengan perjanjian kerja sama.' },
        { value: '4.9/5', label: 'Indeks Kepuasan Pemangku Kepentingan', trend: 'Sangat Tinggi', desc: 'Berdasarkan survei resmi pasca-implementasi sistem.' },
        { value: '3.8x', label: 'Pengembalian Manfaat Investasi', trend: 'Efisiensi Tinggi', desc: 'Rasio manfaat terhadap biaya membuktikan nilai tambah optimal.' },
      ],
    }),
    createPipelineSlide('corp_annual__s16', PALETTES.corporateNavy, {
      title: 'Standar Operasional Prosedur (SOP) & Kontrol Mutu',
      leadText: 'Alur baku penjaminan mutu mutu pelaksanaan di setiap tingkatan',
      steps: [
        { step: 'A', title: 'Verifikasi Awal', desc: 'Pengecekan kelengkapan prasyarat dan parameter teknis.', techBadge: 'Prosedur 01' },
        { step: 'B', title: 'Eksekusi Terjadwal', desc: 'Pelaksanaan kegiatan harian berpedoman pada manual standar.', techBadge: 'Prosedur 02' },
        { step: 'C', title: 'Inspeksi Kualitas', desc: 'Audit acak oleh tim penjamin mutu independen.', techBadge: 'Prosedur 03' },
        { step: 'D', title: 'Laporan Berkala', desc: 'Penyusunan dokumentasi transparan yang dapat diaudit publik.', techBadge: 'Prosedur 04' },
      ],
    }),
    createTimelineSlide('corp_annual__s17', PALETTES.corporateNavy, {
      title: 'Peta Jalan Strategis Multi-Tahun',
      leadText: 'Tahapan pencapaian jangka panjang menuju kepemimpinan industri',
      phases: [
        { phase: 'Tahun 1', period: 'Konsolidasi', title: 'Pondasi & Sistem Inti', deliverables: 'Implementasi arsitektur dasar dan standarisasi proses.', status: 'Selesai' },
        { phase: 'Tahun 2', period: 'Ekspansi', title: 'Peningkatan Skala', deliverables: 'Perluasan cakupan operasional dan kemitraan strategis.', status: 'Berjalan' },
        { phase: 'Tahun 3', period: 'Inovasi', title: 'Diferensiasi Kompetitif', deliverables: 'Peluncuran inovasi generasi baru yang memimpin pasar.', status: 'Direncanakan' },
        { phase: 'Tahun 4', period: 'Keberlanjutan', title: 'Kepemimpinan Global', deliverables: 'Replikasi model ke pasar regional dan internasional.', status: 'Visi Masa Depan' },
      ],
    }),
    createClosingSlide('corp_annual__s20', PALETTES.corporateNavy, {
      title: "Terima Kasih Atas Kepercayaan Pemegang Saham",
      message: "Perseroan berkomitmen penuh untuk terus menghasilkan nilai tambah jangka panjang yang berkesinambungan bagi seluruh pemangku kepentingan.",
      contact: {
        "email": "corsec@nusantaramegah.co.id",
        "website": "https://nusantaramegah.co.id/investor-relations"
},
    })
  ],
};
