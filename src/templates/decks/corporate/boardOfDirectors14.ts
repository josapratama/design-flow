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

export const boardOfDirectors14: TemplateDefinition = {
  id: "corp_board_of_directors_14",
  name: "Rapat Dewan Direksi & Keputusan Investasi (14 Slide)",
  category: "slide",
  description: "Format rapat dewan direksi 14 slide: usulan keputusan strategis, alokasi belanja modal, pertimbangan risiko hukum, dan matriks pengambilan keputusan.",
  icon: "Users",
  badge: "14 Slide • Rapat Direksi",
  slides: [
    createCoverSlide('corp_board_o_s1', PALETTES.corporateNavy, {
      kicker: "Board of Directors Meeting • Executive Decision Memo",
      title: "Usulan Persetujuan Investasi Pembangunan Pabrik Semen Rendah Karbon",
      subtitle: "Kajian Kelayakan Finansial, Kesiapan Pasokan Bahan Baku, dan Analisis Risiko Proyek Senilai Rp 2.8 Triliun",
      author: "Direksi Operasional & Pengembangan Usaha",
      institutionOrRole: "PT Semen Perkasa Nusantara Tbk.",
      badgeText: "14 Slide • Rapat Direksi",
    }),
    createAgendaSlide('corp_board_o_s2', PALETTES.corporateNavy, {
      title: 'Struktur Agenda & Pembahasan',
      subtitle: 'Ikhtisar topik utama yang dipaparkan secara berurutan',
      items: [
        { number: '01', title: 'Latar Belakang & Tantangan', desc: 'Identifikasi pokok masalah dan urgensi pemecahan.' },
        { number: '02', title: 'Pilar Solusi & Metodologi', desc: 'Kerangka kerja terintegrasi dan keunggulan teknologi.' },
        { number: '03', title: 'Metrik & Bukti Kinerja', desc: 'Hasil pengujian empiris dan pencapaian terukur.' },
        { number: '04', title: 'Rencana Eksekusi & Penutup', desc: 'Jadwal kerja, kesimpulan, dan tanya jawab.' },
      ],
    }),
    createProblemSlide('corp_board_o_s3', PALETTES.corporateNavy, {
      title: 'Tantangan Utama & Rumusan Masalah',
      leadText: 'Faktor pembatas efisiensi dan hambatan di lapangan',
      cards: [
        {
                "tag": "Kapasitas",
                "title": "Pabrik Eksisting Utilisasi 96%",
                "desc": "Permintaan semen proyek infrastruktur IKN melampaui kapasitas produksi pabrik saat ini.",
                "metric": "Utilisasi 96%"
        },
        {
                "tag": "Emisi",
                "title": "Pabrik Lama Masih Menggunakan Batu Bara",
                "desc": "Fasilitas lama menghasilkan intensitas emisi 720 kg CO2 per ton semen yang diproduksi.",
                "metric": "720 kg CO2/Ton"
        },
        {
                "tag": "Kompetisi",
                "title": "Pesaing Asing Mulai Masuk",
                "desc": "Produsen regional mulai mengekspor semen berlabel hijau dengan insentif pajak.",
                "metric": "Ancaman Impor"
        }
],
    }),
    createSolutionSlide('corp_board_o_s4', PALETTES.corporateNavy, {
      title: 'Pilar Solusi & Nilai Tambah',
      leadText: 'Pendekatan strategis yang menjawab kebutuhan pengguna secara tuntas',
      pillars: [
        {
                "tag": "Teknologi",
                "title": "Kalsinasi Berbahan Bakar Biomassa",
                "desc": "Menggantikan 45% batu bara dengan cangkang sawit dan limbah pertanian lokal.",
                "highlight": "Bahan Bakar Hijau 45%"
        },
        {
                "tag": "Lokasi",
                "title": "Kedekatan dengan Pelabuhan Samudera",
                "desc": "Hanya berjarak 4 km dari dermaga laut memangkas biaya transportasi darat secara drastis.",
                "highlight": "Biaya Angkut -60%"
        },
        {
                "tag": "Keekonomian",
                "title": "IRR Proyek 19.4% Menjanjikan",
                "desc": "Periode pengembalian modal investasi diperkirakan tercapai dalam 5.4 tahun operasi.",
                "highlight": "IRR 19.4% Menarik"
        }
],
    }),
    createPipelineSlide('corp_board_o_s5', PALETTES.corporateNavy, {
      title: 'Arsitektur Alur Kerja & Proses',
      leadText: 'Tahapan sistematis dari masukan awal hingga output terverifikasi',
      steps: [
        {
                "step": "1",
                "title": "Studi Kelayakan Tambang",
                "desc": "Eksplorasi geologi memastikan cadangan batu kapur mencukupi untuk 50 tahun.",
                "techBadge": "Cadangan 50 Thn"
        },
        {
                "step": "2",
                "title": "AMDAL & Perizinan",
                "desc": "Persetujuan analisis dampak lingkungan dan izin operasional dari kementerian terkait.",
                "techBadge": "AMDAL Disetujui"
        },
        {
                "step": "3",
                "title": "Tender EPC Internasional",
                "desc": "Pemilihan kontraktor rekayasa konstruksi dengan skema garansi performa lumpsum.",
                "techBadge": "Kontrak EPC"
        },
        {
                "step": "4",
                "title": "Komisioning & Uji Coba",
                "desc": "Penyelesaian fisik 24 bulan dilanjutkan produksi komersial semen ramah lingkungan.",
                "techBadge": "Commercial Run"
        }
],
    }),
    createMetricsSlide('corp_board_o_s6', PALETTES.corporateNavy, {
      title: 'Pencapaian Kunci & Hasil Pengukuran',
      subtitle: 'Validasi keberhasilan berbasis data kuantitatif',
      metrics: [
        {
                "value": "Rp 2.8T",
                "label": "Total Belanja Modal (CapEx)",
                "trend": "70% Pinjaman Bank",
                "desc": "Didukung komitmen pembiayaan hijau (Green Loan) perbankan nasional berbiaya murah."
        },
        {
                "value": "2.5M Ton",
                "label": "Tambahan Kapasitas Tahunan",
                "trend": "+40% Kapasitas Grup",
                "desc": "Mengamankan pasokan semen untuk mega proyek pembangunan infrastruktur strategis."
        },
        {
                "value": "-38%",
                "label": "Pengurangan Intensitas Karbon",
                "trend": "Semen Ramah Lingkungan",
                "desc": "Memenuhi standar sertifikasi Green Label Internasional dan bebas pajak karbon."
        }
],
    }),
    createComparisonSlide('corp_board_o_s7', PALETTES.corporateNavy, {
      title: 'Analisis Komparatif Solusi',
      leftTitle: "Opsi Mempertahankan Pabrik Lama",
      leftBadge: "Metode Lama",
      leftPoints: ["Peluang pesanan besar hilang karena kapasitas pabrik sudah tidak mampu melayani.","Beban pajak karbon akan menggerus marjin laba bersih hingga 15% mulai 2027.","Biaya perawatan mesin tua semakin membengkak seiring bertambahnya usia pabrik."],
      rightTitle: "Opsi Pembangunan Pabrik Modern Ramah Lingkungan",
      rightBadge: "Solusi Kami",
      rightPoints: ["Menguasai pangsa pasar semen hijau premium dengan harga jual 10% lebih tinggi.","Efisiensi konsumsi energi listrik per ton semen 22% lebih hemat dari standar industri.","Mendapatkan pembebasan bea masuk mesin dan keringanan pajak (tax allowance)."],
    }),
    createTimelineSlide('corp_board_o_s8', PALETTES.corporateNavy, {
      title: 'Peta Jalan & Jadwal Eksekusi',
      leadText: 'Rencana kerja bertahap untuk menjaga ketepatan waktu luaran',
      phases: [
        {
                "phase": "Q1 2026",
                "period": "Persetujuan",
                "title": "Keputusan Rapat Direksi & Komisaris",
                "deliverables": "Persetujuan formal investasi dan penandatanganan fasilitas kredit bank.",
                "status": "Agenda Hari Ini"
        },
        {
                "phase": "Q2 2026",
                "period": "Konstruksi",
                "title": "Peletakan Batu Pertama (Groundbreaking)",
                "deliverables": "Pekerjaan tanah, fondasi tiang pancang, dan pemesanan mesin utama kalsinasi.",
                "status": "Direncanakan"
        },
        {
                "phase": "Q4 2027",
                "period": "Mekanikal",
                "title": "Pemasangan Mesin & Cerobong Kiln",
                "deliverables": "Perakitan peralatan mekanikal, elektrikal, dan sistem instrumen otomasi.",
                "status": "Direncanakan"
        },
        {
                "phase": "Q2 2028",
                "period": "Produksi",
                "title": "Produksi Semen Komersial Perdana",
                "deliverables": "Pengiriman semen kantong pertama ke proyek infrastruktur pesisir.",
                "status": "Direncanakan"
        }
],
    }),
    createTeamSlide('corp_board_o_s9', PALETTES.corporateNavy, {
      title: 'Tim Pengembang & Kepemimpinan Proyek',
      subtitle: 'Sinergi keahlian lintas fungsi yang menjamin kualitas eksekusi',
      members: [
        {
                "name": "Ir. Wahyu Sujatmiko",
                "role": "Direktur Pengembangan Usaha",
                "background": "30 tahun memimpin konstruksi mega proyek pabrik semen dan pengolahan mineral.",
                "tag": "Kepala Proyek"
        },
        {
                "name": "Dr. Anita Handayani",
                "role": "Direktur Keuangan & Risiko",
                "background": "Pakar pembiayaan sindikasi infrastruktur dan mitigasi risiko mata uang.",
                "tag": "Keuangan"
        },
        {
                "name": "Bambang Triatmojo, S.T.",
                "role": "Project Director",
                "background": "Manajer proyek bersertifikasi PMP dengan rekam jejak penyelesaian proyek tepat waktu.",
                "tag": "Teknis Lapangan"
        }
],
    }),
    createQuoteSlide('corp_board_o_s10', PALETTES.corporateNavy, {
      quote: "Investasi pabrik ini bukan sekadar ekspansi kapasitas, melainkan fondasi masa depan perseroan untuk menjadi produsen semen paling bersih dan efisien di Asia Tenggara.",
      author: "Ir. Wahyu Sujatmiko",
      role: "Direktur Pengembangan Usaha",
      companyOrContext: "PT Semen Perkasa Nusantara Tbk.",
      metricHighlight: "Keputusan Investasi Kritis",
    }),
    createProblemSlide('corp_board_o_s13', PALETTES.corporateNavy, {
      title: 'Manajemen Risiko & Mitigasi Kendala',
      leadText: 'Identifikasi potensi risiko dan prosedur antisipasi terstruktur',
      cards: [
        { tag: 'Operasional', title: 'Kesiapan Infrastruktur & Sistem', desc: 'Pemeliharaan berkala dan sistem cadangan otomatis mencegah kegagalan fatal.', metric: 'Uptime 99.9%' },
        { tag: 'Keamanan', title: 'Perlindungan Data & Enkripsi', desc: 'Penerapan standar enkripsi AES-256 dan protokol otentikasi multi-faktor.', metric: 'AES-256 Ready' },
        { tag: 'Adopsi', title: 'Pendampingan Pengguna', desc: 'Modul panduan mandiri dan dukungan pelanggan responsif 24/7.', metric: 'NPS Score 78' },
      ],
    }),
    createClosingSlide('corp_board_o_s14', PALETTES.corporateNavy, {
      title: "Permohonan Keputusan Rapat Dewan Direksi",
      message: "Direksi mengajukan usulan keputusan untuk menyetujui alokasi belanja modal Rp 2.8 Triliun dan menandatangani perjanjian fasilitas pinjaman perbankan.",
      contact: {
        "email": "board@semenperkasa.co.id",
        "website": "https://semenperkasa.co.id"
},
    })
  ],
};
