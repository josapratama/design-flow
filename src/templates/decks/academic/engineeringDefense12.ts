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

const p = PALETTES.cleanMinimalDark;

export const engineeringDefense12: TemplateDefinition = {
  id: "acad_engineering_defense_12",
  name: "Sidang Tugas Akhir Rekayasa Teknik & Sipil (12 Slide)",
  category: "slide",
  description: "Template 12 slide sidang rekayasa teknik: spesifikasi beban, simulasi finite element method (FEM), analisis dinamika struktur, dan rancang bangun.",
  icon: "Layers",
  badge: "12 Slide • Rekayasa Teknik",
  slides: [
    createCoverSlide('acad_enginee_s1', PALETTES.cleanMinimalDark, {
      kicker: "Sidang Ujian Komprehensif Sarjana Teknik Sipil",
      title: "Analisis Perilaku Seismik Struktur Jembatan Lengkung Baja dengan Peredam Lead Rubber Bearing",
      subtitle: "Simulasi respon riwayat waktu non-linear terhadap gempa megathrust magnitudo 8.8 pada zona subduksi",
      author: "Reza Fauzan, S.T.",
      institutionOrRole: "Departemen Teknik Sipil & Lingkungan • Fakultas Teknik",
      badgeText: "12 Slide • Rekayasa Teknik",
    }),
    createAgendaSlide('acad_enginee_s2', PALETTES.cleanMinimalDark, {
      title: 'Struktur Agenda & Pembahasan',
      subtitle: 'Ikhtisar topik utama yang dipaparkan secara berurutan',
      items: [
        { number: '01', title: 'Latar Belakang & Tantangan', desc: 'Identifikasi pokok masalah dan urgensi pemecahan.' },
        { number: '02', title: 'Pilar Solusi & Metodologi', desc: 'Kerangka kerja terintegrasi dan keunggulan teknologi.' },
        { number: '03', title: 'Metrik & Bukti Kinerja', desc: 'Hasil pengujian empiris dan pencapaian terukur.' },
        { number: '04', title: 'Rencana Eksekusi & Penutup', desc: 'Jadwal kerja, kesimpulan, dan tanya jawab.' },
      ],
    }),
    createProblemSlide('acad_enginee_s3', PALETTES.cleanMinimalDark, {
      title: 'Tantangan Utama & Rumusan Masalah',
      leadText: 'Faktor pembatas efisiensi dan hambatan di lapangan',
      cards: [
        {
                "tag": "Seismik",
                "title": "Ancaman Gempa Megathrust",
                "desc": "Zona subduksi selatan Jawa menyimpan potensi gempa berskala hingga M 8.8.",
                "metric": "PGA 0.65g Desain"
        },
        {
                "tag": "Resonansi",
                "title": "Getaran Harmonis Jembatan",
                "desc": "Frekuensi alami bentang jembatan 120m berisiko resonansi dengan gelombang tanah lunak.",
                "metric": "Frekuensi 1.1 Hz"
        },
        {
                "tag": "Korosi",
                "title": "Lingkungan Pesisir Korosif",
                "desc": "Uap garam pantai mempercepat degradasi sendi tumpuan baja konvensional.",
                "metric": "Korosi 0.2mm/Thn"
        }
],
    }),
    createSolutionSlide('acad_enginee_s4', PALETTES.cleanMinimalDark, {
      title: 'Pilar Solusi & Nilai Tambah',
      leadText: 'Pendekatan strategis yang menjawab kebutuhan pengguna secara tuntas',
      pillars: [
        {
                "tag": "Isolasi",
                "title": "Lead Rubber Bearing (LRB)",
                "desc": "Menyerap 65% energi kinetik gempa melalui deformasi elastis inti timbal.",
                "highlight": "Isolasi Gempa 65%"
        },
        {
                "tag": "Material",
                "title": "Baja Tahan Cuaca (Weathering)",
                "desc": "Lapisan patina alami melindungi jembatan tanpa perlu pengecatan berkala.",
                "highlight": "Bebas Cat 40 Thn"
        },
        {
                "tag": "Simulasi",
                "title": "Non-Linear Time History",
                "desc": "Menguji struktur dengan 7 rekaman gelombang gempa aktual masa lalu.",
                "highlight": "Validasi Seismik Kuat"
        }
],
    }),
    createPipelineSlide('acad_enginee_s5', PALETTES.cleanMinimalDark, {
      title: 'Arsitektur Alur Kerja & Proses',
      leadText: 'Tahapan sistematis dari masukan awal hingga output terverifikasi',
      steps: [
        {
                "step": "1",
                "title": "Pemodelan Geometri 3D",
                "desc": "Penyusunan elemen batang dan pelat jembatan pada piranti lunak SAP2000.",
                "techBadge": "SAP2000 FEM"
        },
        {
                "step": "2",
                "title": "Penskalaan Gelombang Gempa",
                "desc": "Penyesuaian spektra rekaman gempa Palu dan Padang terhadap spektrum target SNI 2833.",
                "techBadge": "SeismoMatch"
        },
        {
                "step": "3",
                "title": "Analisis Respon Dinamis",
                "desc": "Simulasi integrasi langsung waktu langkah demi langkah (direct integration).",
                "techBadge": "Direct Integration"
        },
        {
                "step": "4",
                "title": "Pemeriksaan Batas Izin",
                "desc": "Verifikasi daktilitas pilar, simpangan antar lantai, dan tegangan von Mises baja.",
                "techBadge": "SNI 2833:2016"
        }
],
    }),
    createMetricsSlide('acad_enginee_s6', PALETTES.cleanMinimalDark, {
      title: 'Pencapaian Kunci & Hasil Pengukuran',
      subtitle: 'Validasi keberhasilan berbasis data kuantitatif',
      metrics: [
        {
                "value": "0.42g",
                "label": "Gaya Geser Dasar Terdisipasi",
                "trend": "-58% Beban Kolom",
                "desc": "Peredam LRB memotong beban dorong gempa ke fondasi secara signifikan."
        },
        {
                "value": "2.4",
                "label": "Faktor Keamanan Kolaps",
                "trend": "Standar Jembatan Strategis",
                "desc": "Struktur dipastikan tetap berdiri kokoh bahkan saat terjadi gempa rencana 1,000 tahun."
        },
        {
                "value": "45mm",
                "label": "Perpindahan Maksimum Tumpuan",
                "trend": "Dalam Batas Ruang Muai",
                "desc": "Ekspansi sambungan jembatan tidak mengalami benturan merusak (pounding)."
        }
],
    }),
    createComparisonSlide('acad_enginee_s7', PALETTES.cleanMinimalDark, {
      title: 'Analisis Komparatif Solusi',
      leftTitle: "Sistem Tumpuan Sendi Kaku (Tanpa Isolator)",
      leftBadge: "Metode Lama",
      leftPoints: ["Gaya gempa langsung tersalurkan utuh menghantam pilar beton jembatan.","Pilar mengalami retak plastis parah dan jembatan harus ditutup total pasca gempa.","Biaya perbaikan struktur mencapai 40% dari biaya bangun baru."],
      rightTitle: "Sistem Base Isolation (Lead Rubber Bearing)",
      rightBadge: "Solusi Kami",
      rightPoints: ["Getaran gempa diredam di bantalan karet sehingga jembatan hanya bergoyang pelan.","Pilar beton tetap berada dalam batas elastis aman tanpa kerusakan permanen.","Jembatan langsung dapat dilalui kendaraan darurat beberapa menit pasca gempa."],
    }),
    createTimelineSlide('acad_enginee_s8', PALETTES.cleanMinimalDark, {
      title: 'Peta Jalan & Jadwal Eksekusi',
      leadText: 'Rencana kerja bertahap untuk menjaga ketepatan waktu luaran',
      phases: [
        {
                "phase": "Bulan 1",
                "period": "Koleksi Data",
                "title": "Data Tanah & Spektra Gempa",
                "deliverables": "Laporan penyelidikan tanah boring log dan spektra desain daerah.",
                "status": "Selesai"
        },
        {
                "phase": "Bulan 2-3",
                "period": "Pemodelan",
                "title": "Simulasi Elemen Hingga 3D",
                "deliverables": "Model komputer tervalidasi beban gravitasi dan uji modal.",
                "status": "Selesai"
        },
        {
                "phase": "Bulan 4",
                "period": "Analisis Seismik",
                "title": "Simulasi Riwayat Waktu Gempa",
                "deliverables": "Grafik histeresis energi dan gaya geser dasar.",
                "status": "Selesai"
        },
        {
                "phase": "Bulan 5",
                "period": "Penyusunan Laporan",
                "title": "Pemeriksaan Kapasitas Elemen",
                "deliverables": "Gambar rencana teknis dan naskah skripsi komprehensif.",
                "status": "Selesai"
        }
],
    }),
    createTeamSlide('acad_enginee_s9', PALETTES.cleanMinimalDark, {
      title: 'Tim Pengembang & Kepemimpinan Proyek',
      subtitle: 'Sinergi keahlian lintas fungsi yang menjamin kualitas eksekusi',
      members: [
        {
                "name": "Reza Fauzan",
                "role": "Mahasiswa Pengusul Skripsi",
                "background": "Fokus pada dinamika struktur jembatan bentang panjang dan rekayasa gempa.",
                "tag": "Pengusul"
        },
        {
                "name": "Dr. Ir. Taufik Ismail, M.T.",
                "role": "Dosen Pembimbing I",
                "background": "Pakar Rekayasa Jembatan dan Komite Keselamatan Jembatan Nasional.",
                "tag": "Pembimbing I"
        },
        {
                "name": "Ir. Hendra Gunawan, Ph.D.",
                "role": "Dosen Pembimbing II",
                "background": "Spesialis Rekayasa Kegempaan dan Dinamika Tanah.",
                "tag": "Pembimbing II"
        }
],
    }),
    createQuoteSlide('acad_enginee_s10', PALETTES.cleanMinimalDark, {
      quote: "Penerapan isolasi gempa pada jembatan bentang panjang merupakan keharusan mutlak bagi infrastruktur vital di wilayah cincin api nusantara.",
      author: "Dr. Ir. Taufik Ismail, M.T.",
      role: "Anggota Komite Keselamatan Jembatan",
      companyOrContext: "Kementerian Pekerjaan Umum dan Perumahan Rakyat",
      metricHighlight: "Standar Infrastruktur Strategis",
    }),
    createClosingSlide('acad_enginee_s12', PALETTES.cleanMinimalDark, {
      title: "Terima Kasih Atas Pengujian Dewan Penguji Skripsi",
      message: "Seluruh saran dan perbaikan teknis akan dituangkan dalam naskah final tugas akhir ini demi keselamatan pengguna jalan raya.",
      contact: {
        "email": "reza.fauzan@civil-eng.ac.id",
        "website": "https://civil.eng.ac.id"
},
    })
  ],
};
