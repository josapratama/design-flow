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

export const mergersAcquisitions16: TemplateDefinition = {
  id: "corp_mergers_acquisitions_16",
  name: "Proposal Merger, Akuisisi & Due Diligence (16 Slide)",
  category: "slide",
  description: "Format evaluasi M&A 16 slide: rasional strategis, valuasi discounted cash flow, sinergi pendapatan dan biaya, serta peta integrasi 100 hari pertama.",
  icon: "TrendingUp",
  badge: "16 Slide • M&A Proposal",
  slides: [
    createCoverSlide('corp_mergers_s1', PALETTES.corporateNavy, {
      kicker: "M&A Strategic Memorandum • Confidential",
      title: "Project Nexus: Akuisisi Strategis PT Logistik Cepat Nusantara",
      subtitle: "Mengkonsolidasikan Kepemimpinan Pasar Pengiriman Last-Mile dengan Sinergi Jaringan Gudang dan Penghematan Biaya Rp 350 Miliar",
      author: "Tim Corporate Development & M&A Advisory",
      institutionOrRole: "PT Mega Lintas Samudera Tbk.",
      badgeText: "16 Slide • M&A Proposal",
    }),
    createAgendaSlide('corp_mergers_s2', PALETTES.corporateNavy, {
      title: 'Struktur Agenda & Pembahasan',
      subtitle: 'Ikhtisar topik utama yang dipaparkan secara berurutan',
      items: [
        { number: '01', title: 'Latar Belakang & Tantangan', desc: 'Identifikasi pokok masalah dan urgensi pemecahan.' },
        { number: '02', title: 'Pilar Solusi & Metodologi', desc: 'Kerangka kerja terintegrasi dan keunggulan teknologi.' },
        { number: '03', title: 'Metrik & Bukti Kinerja', desc: 'Hasil pengujian empiris dan pencapaian terukur.' },
        { number: '04', title: 'Rencana Eksekusi & Penutup', desc: 'Jadwal kerja, kesimpulan, dan tanya jawab.' },
      ],
    }),
    createProblemSlide('corp_mergers_s3', PALETTES.corporateNavy, {
      title: 'Tantangan Utama & Rumusan Masalah',
      leadText: 'Faktor pembatas efisiensi dan hambatan di lapangan',
      cards: [
        {
                "tag": "Last-Mile",
                "title": "Kekurangan Jaringan Kurir Antar Kota",
                "desc": "Perusahaan kehilangan pangsa pasar logistik e-commerce akibat ketiadaan armada kurir motor.",
                "metric": "Pangsa Pasar Turun 12%"
        },
        {
                "tag": "Waktu Bangun",
                "title": "Membangun Sendiri Butuh 4 Tahun",
                "desc": "Membangun jaringan 1,500 cabang dari nol memerlukan waktu terlalu lama dan biaya sangat besar.",
                "metric": "Butuh 4 Tahun"
        },
        {
                "tag": "Perang Harga",
                "title": "Kompetisi Tarif Menekan Margin",
                "desc": "Tarif pengiriman ditekan oleh perang harga sehingga efisiensi skala sangat krusial.",
                "metric": "Margin Hanya 6%"
        }
],
    }),
    createSolutionSlide('corp_mergers_s4', PALETTES.corporateNavy, {
      title: 'Pilar Solusi & Nilai Tambah',
      leadText: 'Pendekatan strategis yang menjawab kebutuhan pengguna secara tuntas',
      pillars: [
        {
                "tag": "Sinergi",
                "title": "Penggabungan 1,800 Titik Cabang",
                "desc": "Mengintegrasikan armada kargo berat laut dengan jaringan kurir motor pulau Jawa-Sumatera.",
                "highlight": "Jangkauan 98% Kode Pos"
        },
        {
                "tag": "Efisiensi",
                "title": "Konsolidasi Kantor Cabang & Hub",
                "desc": "Menutup 240 kantor cabang yang tumpang tindih untuk menghemat sewa gedung.",
                "highlight": "Hemat Rp 350M/Tahun"
        },
        {
                "tag": "Valuasi",
                "title": "Harga Akuisisi Menarik (5.8x EBITDA)",
                "desc": "Dibeli di bawah rata-rata transaksi sejenis berkat kesepakatan langsung pemilik pendiri.",
                "highlight": "Valuasi Diskon 25%"
        }
],
    }),
    createPipelineSlide('corp_mergers_s5', PALETTES.corporateNavy, {
      title: 'Arsitektur Alur Kerja & Proses',
      leadText: 'Tahapan sistematis dari masukan awal hingga output terverifikasi',
      steps: [
        {
                "step": "1",
                "title": "Due Diligence Keuangan",
                "desc": "Pemeriksaan neraca, kewajiban pajak, dan rekonsiliasi piutang oleh akuntan forensik.",
                "techBadge": "Financial Audit"
        },
        {
                "step": "2",
                "title": "Audit Legal & Ketenagakerjaan",
                "desc": "Pemeriksaan izin trayek kargo dan kepatuhan perjanjian kerja bersama serikat.",
                "techBadge": "Legal Review"
        },
        {
                "step": "3",
                "title": "Struktur Transaksi",
                "desc": "Kombinasi pembayaran kas 60% dan pertukaran saham baru perseroan 40%.",
                "techBadge": "Cash & Stock Deal"
        },
        {
                "step": "4",
                "title": "Integrasi 100 Hari Pertama",
                "desc": "Penyatuan platform aplikasi pelacakan resi dan penggabungan tim operasional.",
                "techBadge": "Post-Merger Plan"
        }
],
    }),
    createMetricsSlide('corp_mergers_s6', PALETTES.corporateNavy, {
      title: 'Pencapaian Kunci & Hasil Pengukuran',
      subtitle: 'Validasi keberhasilan berbasis data kuantitatif',
      metrics: [
        {
                "value": "Rp 1.4T",
                "label": "Nilai Transaksi Akuisisi",
                "trend": "Valuasi 5.8x EBITDA",
                "desc": "Struktur pembiayaan didukung sindikasi bank nasional terkemuka bunga kompetitif."
        },
        {
                "value": "Rp 350M",
                "label": "Estimasi Sinergi Biaya Tahunan",
                "trend": "Mulai Terwujud Tahun 1",
                "desc": "Berasal dari penghematan biaya sewa gudang, asuransi armada, dan efisiensi IT."
        },
        {
                "value": "38%",
                "label": "Pangsa Pasar Gabungan Nasional",
                "trend": "Peringkat 1 Logistik",
                "desc": "Menjadikan grup perusahaan entitas logistik terintegrasi terbesar di Indonesia."
        }
],
    }),
    createComparisonSlide('corp_mergers_s7', PALETTES.corporateNavy, {
      title: 'Analisis Komparatif Solusi',
      leftTitle: "Opsi Pertumbuhan Organik Mandiri",
      leftBadge: "Metode Lama",
      leftPoints: ["Memerlukan waktu 4-5 tahun untuk merekrut 15,000 kurir dan menyewa gudang.","Risiko membakar uang di tengah kompetisi pasar yang sudah sangat padat.","Peluang pasar e-commerce momentumnya terlewatkan oleh kompetitor lain."],
      rightTitle: "Opsi Akuisisi PT Logistik Cepat Nusantara",
      rightBadge: "Solusi Kami",
      rightPoints: ["Langsung menguasai jaringan 1,500 cabang operasional siap pakai dalam 1 hari.","Mendapatkan tim manajemen lapangan berpengalaman dan teknologi resi teruji.","Menghasilkan arus kas masuk positif seketika tanpa jeda masa rintisan."],
    }),
    createTimelineSlide('corp_mergers_s8', PALETTES.corporateNavy, {
      title: 'Peta Jalan & Jadwal Eksekusi',
      leadText: 'Rencana kerja bertahap untuk menjaga ketepatan waktu luaran',
      phases: [
        {
                "phase": "Bulan 1",
                "period": "Signing",
                "title": "Penandatanganan Perjanjian Jual Beli",
                "deliverables": "Penandatanganan CSPA dan pengumuman keterbukaan informasi di BEI.",
                "status": "Selesai"
        },
        {
                "phase": "Bulan 2",
                "period": "Persetujuan",
                "title": "Persetujuan RUPSLB & Komisi Pengawas",
                "deliverables": "Persetujuan pemegang saham independen dan izin persaingan usaha KPPU.",
                "status": "Berjalan"
        },
        {
                "phase": "Bulan 3",
                "period": "Closing",
                "title": "Penyelesaian Transaksi & Pembayaran",
                "deliverables": "Pengalihan saham resmi dan pergantian susunan dewan direksi anak usaha.",
                "status": "Dipersiapkan"
        },
        {
                "phase": "Hari 1-100",
                "period": "Integrasi",
                "title": "Eksekusi Rencana Integrasi 100 Hari",
                "deliverables": "Migrasi core platform IT dan standarisasi seragam serta armada kendaraan.",
                "status": "Direncanakan"
        }
],
    }),
    createTeamSlide('corp_mergers_s9', PALETTES.corporateNavy, {
      title: 'Tim Pengembang & Kepemimpinan Proyek',
      subtitle: 'Sinergi keahlian lintas fungsi yang menjamin kualitas eksekusi',
      members: [
        {
                "name": "Raymond Salim, CFA",
                "role": "Head of M&A and Investments",
                "background": "18 tahun pengalaman investment banking menangani transaksi senilai puluhan triliun.",
                "tag": "Kepala M&A"
        },
        {
                "name": "Siti Rahmawati, S.H., LL.M.",
                "role": "Chief Legal Counsel",
                "background": "Pakar hukum merger korporat, perizinan pasar modal, dan ketenagakerjaan.",
                "tag": "Hukum"
        },
        {
                "name": "Eko Nugroho",
                "role": "Post-Merger Integration Lead",
                "background": "Spesialis integrasi operasional dan penyatuan budaya pasca-akuisisi.",
                "tag": "Integrasi"
        }
],
    }),
    createQuoteSlide('corp_mergers_s10', PALETTES.corporateNavy, {
      quote: "Akuisisi ini adalah langkah kuantum yang melengkapi kepingan puzzle logistik kita. Kini barang pelanggan dapat diantar dari kapal kontainer langsung ke depan pintu rumah.",
      author: "Raymond Salim, CFA",
      role: "Head of Investments",
      companyOrContext: "PT Mega Lintas Samudera Tbk.",
      metricHighlight: "Rekomendasi Direksi: Disetujui",
    }),
    createProblemSlide('corp_mergers_s13', PALETTES.corporateNavy, {
      title: 'Manajemen Risiko & Mitigasi Kendala',
      leadText: 'Identifikasi potensi risiko dan prosedur antisipasi terstruktur',
      cards: [
        { tag: 'Operasional', title: 'Kesiapan Infrastruktur & Sistem', desc: 'Pemeliharaan berkala dan sistem cadangan otomatis mencegah kegagalan fatal.', metric: 'Uptime 99.9%' },
        { tag: 'Keamanan', title: 'Perlindungan Data & Enkripsi', desc: 'Penerapan standar enkripsi AES-256 dan protokol otentikasi multi-faktor.', metric: 'AES-256 Ready' },
        { tag: 'Adopsi', title: 'Pendampingan Pengguna', desc: 'Modul panduan mandiri dan dukungan pelanggan responsif 24/7.', metric: 'NPS Score 78' },
      ],
    }),
    createSolutionSlide('corp_mergers_s14', PALETTES.corporateNavy, {
      title: 'Visi Jangka Panjang & Skalabilitas Masa Depan',
      leadText: 'Arah ekspansi dan inovasi berkelanjutan untuk pertumbuhan jangka panjang',
      pillars: [
        { tag: 'Ekspansi', title: 'Perluasan Jaringan & Ekosistem', desc: 'Menghubungkan lebih banyak pemangku kepentingan dalam satu platform terpadu.', highlight: 'Integrasi Global' },
        { tag: 'Otomasi', title: 'Penerapan Pembelajaran Mesin', desc: 'Pemanfaatan data historis untuk memprediksi tren dan efisiensi biaya.', highlight: 'Otomasi Cerdas' },
        { tag: 'Berkelanjutan', title: 'Standar Mutu Berkelanjutan', desc: 'Kepatuhan pada prinsip tata kelola yang ramah lingkungan dan transparan.', highlight: 'Standar ESG' },
      ],
    }),
    createMetricsSlide('corp_mergers_s15', PALETTES.corporateNavy, {
      title: 'Ringkasan Pencapaian & Dampak Strategis',
      subtitle: 'Evaluasi menyeluruh terhadap seluruh sasaran strategis program',
      metrics: [
        { value: '100%', label: 'Penyelesaian Sasaran Utama', trend: 'Tepat Waktu', desc: 'Seluruh luaran kritis terkirim sesuai dengan perjanjian kerja sama.' },
        { value: '4.9/5', label: 'Indeks Kepuasan Pemangku Kepentingan', trend: 'Sangat Tinggi', desc: 'Berdasarkan survei resmi pasca-implementasi sistem.' },
        { value: '3.8x', label: 'Pengembalian Manfaat Investasi', trend: 'Efisiensi Tinggi', desc: 'Rasio manfaat terhadap biaya membuktikan nilai tambah optimal.' },
      ],
    }),
    createClosingSlide('corp_mergers_s16', PALETTES.corporateNavy, {
      title: "Rekomendasi Persetujuan Transaksi Akuisisi",
      message: "Dewan Direksi memohon persetujuan Dewan Komisaris dan Pemegang Saham untuk merealisasikan transaksi bersejarah ini demi masa depan perseroan.",
      contact: {
        "email": "invesment@megalintas.co.id",
        "website": "https://megalintas.co.id/ma"
},
    })
  ],
};
