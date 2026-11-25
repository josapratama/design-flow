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

const p = PALETTES.emeraldFintech;

export const esgSustainability15: TemplateDefinition = {
  id: "corp_esg_sustainability_15",
  name: "Laporan Berkelanjutan ESG & Jejak Karbon (15 Slide)",
  category: "slide",
  description: "Format laporan sustainability 15 slide berstandar GRI: dekarbonisasi emisi Scope 1-3, keselamatan kerja K3, keberagaman gender, dan sertifikasi anti-suap.",
  icon: "Globe",
  badge: "15 Slide • Laporan ESG",
  slides: [
    createCoverSlide('corp_esg_sus_s1', PALETTES.emeraldFintech, {
      kicker: "Sustainability & ESG Annual Report 2026",
      title: "Harmoni Alam & Kemakmuran: Komitmen Keberlanjutan Korporasi",
      subtitle: "Kinerja Lingkungan, Tanggung Jawab Sosial, dan Tata Kelola Perusahaan Sesuai Standar Global Reporting Initiative (GRI)",
      author: "Komite Keberlanjutan & Hubungan Investor",
      institutionOrRole: "PT Bumi Hijau Nusantara Tbk.",
      badgeText: "15 Slide • Laporan ESG",
    }),
    createAgendaSlide('corp_esg_sus_s2', PALETTES.emeraldFintech, {
      title: 'Struktur Agenda & Pembahasan',
      subtitle: 'Ikhtisar topik utama yang dipaparkan secara berurutan',
      items: [
        { number: '01', title: 'Latar Belakang & Tantangan', desc: 'Identifikasi pokok masalah dan urgensi pemecahan.' },
        { number: '02', title: 'Pilar Solusi & Metodologi', desc: 'Kerangka kerja terintegrasi dan keunggulan teknologi.' },
        { number: '03', title: 'Metrik & Bukti Kinerja', desc: 'Hasil pengujian empiris dan pencapaian terukur.' },
        { number: '04', title: 'Rencana Eksekusi & Penutup', desc: 'Jadwal kerja, kesimpulan, dan tanya jawab.' },
      ],
    }),
    createProblemSlide('corp_esg_sus_s3', PALETTES.emeraldFintech, {
      title: 'Tantangan Utama & Rumusan Masalah',
      leadText: 'Faktor pembatas efisiensi dan hambatan di lapangan',
      cards: [
        {
                "tag": "Emisi",
                "title": "Tuntutan Transparansi Emisi Karbon",
                "desc": "Investor global mewajibkan pelaporan rinci jejak karbon rantai pasok Scope 3.",
                "metric": "Audit Scope 3"
        },
        {
                "tag": "Komunitas",
                "title": "Ekspektasi Sosial Masyarakat Lokal",
                "desc": "Masyarakat sekitar tambang menuntut lapangan kerja dan akses air bersih permanen.",
                "metric": "Tuntutan CSR"
        },
        {
                "tag": "Regulasi",
                "title": "Kepatuhan Pelaporan OJK Berkelanjutan",
                "desc": "Peraturan OJK No. 51 mewajibkan laporan keberlanjutan yang diaudit pihak ketiga.",
                "metric": "POJK 51 Terikat"
        }
],
    }),
    createSolutionSlide('corp_esg_sus_s4', PALETTES.emeraldFintech, {
      title: 'Pilar Solusi & Nilai Tambah',
      leadText: 'Pendekatan strategis yang menjawab kebutuhan pengguna secara tuntas',
      pillars: [
        {
                "tag": "Lingkungan",
                "title": "Transisi Energi Mandiri Surya",
                "desc": "Pemasangan PLTS dan elektrifikasi kendaraan tambang memangkas emisi solar.",
                "highlight": "-34% Emisi Scope 1"
        },
        {
                "tag": "Sosial",
                "title": "Kesetaraan Gender & Beasiswa",
                "desc": "Mencapai 40% keterwakilan perempuan di level manajerial dan 1,500 beasiswa anak daerah.",
                "highlight": "40% Pimpinan Wanita"
        },
        {
                "tag": "Tata Kelola",
                "title": "Sertifikasi Anti-Penyuapan ISO 37001",
                "desc": "Sistem whistleblowing independen dan toleransi nol terhadap segala bentuk gratifikasi.",
                "highlight": "ISO 37001 Resmi"
        }
],
    }),
    createPipelineSlide('corp_esg_sus_s5', PALETTES.emeraldFintech, {
      title: 'Arsitektur Alur Kerja & Proses',
      leadText: 'Tahapan sistematis dari masukan awal hingga output terverifikasi',
      steps: [
        {
                "step": "1",
                "title": "Penetapan Batas Emisi",
                "desc": "Audit penghitungan emisi gas rumah kaca seluruh unit bisnis oleh lembaga bersertifikat.",
                "techBadge": "GHG Protocol"
        },
        {
                "step": "2",
                "title": "Program Dekarbonisasi",
                "desc": "Penggantian boiler solar dengan biomassa limbah kelapa sawit terbarukan.",
                "techBadge": "Biomass Boiler"
        },
        {
                "step": "3",
                "title": "Pemberdayaan Masyarakat",
                "desc": "Pembinaan 80 UMKM lokal menjadi rantai pasok resmi kebutuhan katering dan seragam pabrik.",
                "techBadge": "Local Sourcing"
        },
        {
                "step": "4",
                "title": "Audit Assurans Pihak Ketiga",
                "desc": "Pemeriksaan kepatuhan independen oleh PwC dengan tingkat jaminan moderat.",
                "techBadge": "PwC Assurance"
        }
],
    }),
    createMetricsSlide('corp_esg_sus_s6', PALETTES.emeraldFintech, {
      title: 'Pencapaian Kunci & Hasil Pengukuran',
      subtitle: 'Validasi keberhasilan berbasis data kuantitatif',
      metrics: [
        {
                "value": "-34%",
                "label": "Penurunan Emisi Karbon GRK",
                "trend": "Melampaui Target",
                "desc": "Penurunan emisi kumulatif sebesar 145,000 ton CO2e dibandingkan tahun dasar 2022."
        },
        {
                "value": "Zero",
                "label": "Kecelakaan Kerja Fatal (Zero Fatality)",
                "trend": "5 Tahun Berturut-turut",
                "desc": "Membuktikan komitmen tertinggi perseroan terhadap nyawa dan keselamatan kerja staf."
        },
        {
                "value": "Peringkat A",
                "label": "MSCI ESG Rating Internasional",
                "trend": "Tertinggi di Sektor Industri",
                "desc": "Menjadi daya tarik utama bagi dana investasi berkelanjutan global (ESG Funds)."
        }
],
    }),
    createComparisonSlide('corp_esg_sus_s7', PALETTES.emeraldFintech, {
      title: 'Analisis Komparatif Solusi',
      leftTitle: "Pendekatan CSR Konvensional (Donasi Saja)",
      leftBadge: "Metode Lama",
      leftPoints: ["Hanya bersifat sumbangan insidental saat ada permintaan proposal tanpa dampak jangka panjang.","Tidak ada pengukuran jejak karbon dan efisiensi air yang dapat dipertanggungjawabkan.","Dianggap pemborosan biaya oleh pemegang saham tanpa nilai imbal balik bisnis."],
      rightTitle: "Pendekatan ESG Terintegrasi (Nilai Berkelanjutan)",
      rightBadge: "Solusi Kami",
      rightPoints: ["Inisiatif hijau terbukti menurunkan biaya tagihan listrik dan air pabrik hingga Rp 85 Miliar.","Meningkatkan loyalitas masyarakat sekitar sehingga operasional tambang bebas dari unjuk rasa.","Membuka akses pendanaan pinjaman hijau (Sustainability-Linked Loan) bunga rendah."],
    }),
    createTimelineSlide('corp_esg_sus_s8', PALETTES.emeraldFintech, {
      title: 'Peta Jalan & Jadwal Eksekusi',
      leadText: 'Rencana kerja bertahap untuk menjaga ketepatan waktu luaran',
      phases: [
        {
                "phase": "Tahun 2026",
                "period": "Konservasi",
                "title": "Elektrifikasi Armada Angkut",
                "deliverables": "Pengoperasian 50 truk listrik dan fasilitas pengisian daya tenaga surya.",
                "status": "Berjalan"
        },
        {
                "phase": "Tahun 2027",
                "period": "Air",
                "title": "Pusat Pengolahan Daur Ulang Air",
                "deliverables": "Pabrik zero-liquid-discharge daur ulang 100% air proses industri.",
                "status": "Direncanakan"
        },
        {
                "phase": "Tahun 2028",
                "period": "Restorasi",
                "title": "Rehabilitasi 5,000 Hektar Hutan",
                "deliverables": "Penanaman pohon endemik di area bekas tambang bersama balai konservasi.",
                "status": "Direncanakan"
        }
],
    }),
    createTeamSlide('corp_esg_sus_s9', PALETTES.emeraldFintech, {
      title: 'Tim Pengembang & Kepemimpinan Proyek',
      subtitle: 'Sinergi keahlian lintas fungsi yang menjamin kualitas eksekusi',
      members: [
        {
                "name": "Dr. Ir. Rahmat Hidayat",
                "role": "Direktur Keberlanjutan & HSE",
                "background": "Pakar keselamatan industri dan perancang strategi transisi energi bersih korporasi.",
                "tag": "Kepala ESG"
        },
        {
                "name": "Nadia Kartika, M.Env.",
                "role": "Head of Climate Action",
                "background": "Spesialis perhitungan jejak karbon dan sertifikasi perdagangan emisi internasional.",
                "tag": "Spesialis Karbon"
        },
        {
                "name": "Toni Wijaya, S.Sos.",
                "role": "Head of Community Empowerment",
                "background": "15 tahun mendampingi program kemandirian ekonomi desa di sekitar lingkar operasional.",
                "tag": "Sosial & Warga"
        }
],
    }),
    createQuoteSlide('corp_esg_sus_s10', PALETTES.emeraldFintech, {
      quote: "Keberlanjutan bukan lagi sekadar pilihan etis, melainkan keharusan bisnis. Perusahaan yang tidak peduli pada bumi dan manusia tidak akan bertahan di masa depan.",
      author: "Dr. Ir. Rahmat Hidayat",
      role: "Direktur Keberlanjutan",
      companyOrContext: "PT Bumi Hijau Nusantara Tbk.",
      metricHighlight: "Komitmen Pimpinan Tertinggi",
    }),
    createProblemSlide('corp_esg_sus_s13', PALETTES.emeraldFintech, {
      title: 'Manajemen Risiko & Mitigasi Kendala',
      leadText: 'Identifikasi potensi risiko dan prosedur antisipasi terstruktur',
      cards: [
        { tag: 'Operasional', title: 'Kesiapan Infrastruktur & Sistem', desc: 'Pemeliharaan berkala dan sistem cadangan otomatis mencegah kegagalan fatal.', metric: 'Uptime 99.9%' },
        { tag: 'Keamanan', title: 'Perlindungan Data & Enkripsi', desc: 'Penerapan standar enkripsi AES-256 dan protokol otentikasi multi-faktor.', metric: 'AES-256 Ready' },
        { tag: 'Adopsi', title: 'Pendampingan Pengguna', desc: 'Modul panduan mandiri dan dukungan pelanggan responsif 24/7.', metric: 'NPS Score 78' },
      ],
    }),
    createSolutionSlide('corp_esg_sus_s14', PALETTES.emeraldFintech, {
      title: 'Visi Jangka Panjang & Skalabilitas Masa Depan',
      leadText: 'Arah ekspansi dan inovasi berkelanjutan untuk pertumbuhan jangka panjang',
      pillars: [
        { tag: 'Ekspansi', title: 'Perluasan Jaringan & Ekosistem', desc: 'Menghubungkan lebih banyak pemangku kepentingan dalam satu platform terpadu.', highlight: 'Integrasi Global' },
        { tag: 'Otomasi', title: 'Penerapan Pembelajaran Mesin', desc: 'Pemanfaatan data historis untuk memprediksi tren dan efisiensi biaya.', highlight: 'Otomasi Cerdas' },
        { tag: 'Berkelanjutan', title: 'Standar Mutu Berkelanjutan', desc: 'Kepatuhan pada prinsip tata kelola yang ramah lingkungan dan transparan.', highlight: 'Standar ESG' },
      ],
    }),
    createClosingSlide('corp_esg_sus_s15', PALETTES.emeraldFintech, {
      title: "Membangun Warisan Kebaikan Lintas Generasi",
      message: "Laporan Keberlanjutan lengkap dapat diakses secara digital. Kami menyambut dialog terbuka untuk penyempurnaan program inisiatif hijau kami.",
      contact: {
        "email": "sustainability@bumihijau.co.id",
        "website": "https://bumihijau.co.id/esg"
},
    })
  ],
};
