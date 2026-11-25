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

const p = PALETTES.amberWarmth;

export const socialScience10: TemplateDefinition = {
  id: "acad_social_science_10",
  name: "Riset Sosial, Etnografi & Kebijakan Publik (10 Slide)",
  category: "slide",
  description: "Template 10 slide untuk riset sosiologi, antropologi, dan evaluasi kebijakan: wawancara mendalam, analisis tematik, dan rekomendasi regulasi.",
  icon: "Users",
  badge: "10 Slide • Ilmu Sosial",
  slides: [
    createCoverSlide('acad_social__s1', PALETTES.amberWarmth, {
      kicker: "Laporan Riset Etnografi & Kebijakan Sosial 2026",
      title: "Dampak Digitalisasi Terhadap Struktur Ekonomi Perempuan Pedesaan",
      subtitle: "Studi kasus pemberdayaan UMKM pengrajin tenun di Kabupaten Sumba Timur pasca-masuknya jaringan internet",
      author: "Maria Clara, S.Sos., M.A.",
      institutionOrRole: "Pusat Studi Pembangunan & Kebijakan Sosial",
      badgeText: "10 Slide • Ilmu Sosial",
    }),
    createAgendaSlide('acad_social__s2', PALETTES.amberWarmth, {
      title: 'Struktur Agenda & Pembahasan',
      subtitle: 'Ikhtisar topik utama yang dipaparkan secara berurutan',
      items: [
        { number: '01', title: 'Latar Belakang & Tantangan', desc: 'Identifikasi pokok masalah dan urgensi pemecahan.' },
        { number: '02', title: 'Pilar Solusi & Metodologi', desc: 'Kerangka kerja terintegrasi dan keunggulan teknologi.' },
        { number: '03', title: 'Metrik & Bukti Kinerja', desc: 'Hasil pengujian empiris dan pencapaian terukur.' },
        { number: '04', title: 'Rencana Eksekusi & Penutup', desc: 'Jadwal kerja, kesimpulan, dan tanya jawab.' },
      ],
    }),
    createProblemSlide('acad_social__s3', PALETTES.amberWarmth, {
      title: 'Tantangan Utama & Rumusan Masalah',
      leadText: 'Faktor pembatas efisiensi dan hambatan di lapangan',
      cards: [
        {
                "tag": "Tengkulak",
                "title": "Ketergantungan Pada Pengepul",
                "desc": "Pengrajin tenun hanya menerima 15% dari harga jual akhir kain di kota besar.",
                "metric": "Margin 15% Saja"
        },
        {
                "tag": "Literasi",
                "title": "Kesenjangan Literasi Finansial",
                "desc": "82% mama pengrajin belum memiliki rekening bank mandiri atas nama sendiri.",
                "metric": "82% Unbanked"
        },
        {
                "tag": "Hak Cipta",
                "title": "Pembajakan Motif Tenun Kuno",
                "desc": "Pabrik tekstil luar pulau mencetak motif sakral tenun ikat secara massal.",
                "metric": "Plagiarisme Marak"
        }
],
    }),
    createSolutionSlide('acad_social__s4', PALETTES.amberWarmth, {
      title: 'Pilar Solusi & Nilai Tambah',
      leadText: 'Pendekatan strategis yang menjawab kebutuhan pengguna secara tuntas',
      pillars: [
        {
                "tag": "Koperasi",
                "title": "Koperasi Digital Bersama",
                "desc": "Penjualan langsung melalui platform e-commerce dengan sistem bagi hasil adil.",
                "highlight": "Pendapatan +180%"
        },
        {
                "tag": "HAKI",
                "title": "Sertifikasi Indikasi Geografis",
                "desc": "Perlindungan hukum atas 45 motif tenun tradisional Sumba Timur.",
                "highlight": "45 Motif Terlindungi"
        },
        {
                "tag": "Edukasi",
                "title": "Akademi Keuangan Keluarga",
                "desc": "Pelatihan pembukuan sederhana dan pengelolaan tabungan digital ramah ibu.",
                "highlight": "Literasi Kas Naik 70%"
        }
],
    }),
    createPipelineSlide('acad_social__s5', PALETTES.amberWarmth, {
      title: 'Arsitektur Alur Kerja & Proses',
      leadText: 'Tahapan sistematis dari masukan awal hingga output terverifikasi',
      steps: [
        {
                "step": "1",
                "title": "Observasi Partisipatoris",
                "desc": "Tinggal bersama komunitas penenun selama 6 bulan untuk mengamati keseharian.",
                "techBadge": "Field Immersion"
        },
        {
                "step": "2",
                "title": "Wawancara Mendalam",
                "desc": "Wawancara kualitatif terhadap 60 ibu pengrajin, tetua adat, dan pedagang kain.",
                "techBadge": "In-Depth Interview"
        },
        {
                "step": "3",
                "title": "Analisis Tematik",
                "desc": "Pengkodean transkrip wawancara memakai piranti lunak kualitatif NVivo.",
                "techBadge": "NVivo Coding"
        },
        {
                "step": "4",
                "title": "Penyusunan Rekomendasi",
                "desc": "Dialog kebijakan bersama pemerintah daerah dan kementerian terkait.",
                "techBadge": "Policy Brief"
        }
],
    }),
    createMetricsSlide('acad_social__s6', PALETTES.amberWarmth, {
      title: 'Pencapaian Kunci & Hasil Pengukuran',
      subtitle: 'Validasi keberhasilan berbasis data kuantitatif',
      metrics: [
        {
                "value": "Rp 3.8M",
                "label": "Rata-rata Pendapatan Pengrajin",
                "trend": "Meningkat 2.8 Kali Lipat",
                "desc": "Dari sebelumnya Rp 1.3 Juta per bulan menjadi Rp 3.8 Juta langsung ke dompet digital."
        },
        {
                "value": "100%",
                "label": "Kepemilikan Akun Bank Mandiri",
                "trend": "Inklusi Keuangan Penuh",
                "desc": "Seluruh anggota kelompok tenun kini memiliki kendali penuh atas uang hasil karyanya."
        },
        {
                "value": "45",
                "label": "Motif Tenun Berlisensi HAKI",
                "trend": "Kemenkumham Terdaftar",
                "desc": "Memberikan kepastian hukum dan royalti bagi keluarga penenun pusaka adat."
        }
],
    }),
    createComparisonSlide('acad_social__s7', PALETTES.amberWarmth, {
      title: 'Analisis Komparatif Solusi',
      leftTitle: "Pola Lama (Jalur Pengepul / Tengkulak)",
      leftBadge: "Metode Lama",
      leftPoints: ["Sistem ijon mengikat penenun dengan utang benang berbunga tinggi.","Penenun tidak mengetahui harga jual kain mereka di galeri seni Jakarta atau Bali.","Generasi muda enggan menenun karena masa depan ekonomi yang suram."],
      rightTitle: "Pola Baru (Koperasi Digital Berkelanjutan)",
      rightBadge: "Solusi Kami",
      rightPoints: ["Pengadaan benang kapas alami dilakukan kolektif dengan harga modal pabrik.","Harga jual transparan dan pembeli dapat mengetahui kisah penenun di label kain.","Muncul 120 penenun muda baru yang bangga melestarikan warisan leluhur."],
    }),
    createTimelineSlide('acad_social__s8', PALETTES.amberWarmth, {
      title: 'Peta Jalan & Jadwal Eksekusi',
      leadText: 'Rencana kerja bertahap untuk menjaga ketepatan waktu luaran',
      phases: [
        {
                "phase": "Tahap 1",
                "period": "Tahun 2024",
                "title": "Pemetaan Awal & Pendekatan Adat",
                "deliverables": "Izin tetua adat dan pembentukan kelompok percontohan 20 ibu.",
                "status": "Selesai"
        },
        {
                "phase": "Tahap 2",
                "period": "Tahun 2025",
                "title": "Pelatihan Literasi Digital & Bank",
                "deliverables": "Pembuatan akun bank dan lokakarya fotografi produk memakai ponsel.",
                "status": "Selesai"
        },
        {
                "phase": "Tahap 3",
                "period": "Awal 2026",
                "title": "Peluncuran Ekosistem Penjualan",
                "deliverables": "Pameran budaya nasional dan katalog tenun berbasis kode QR.",
                "status": "Berjalan"
        },
        {
                "phase": "Tahap 4",
                "period": "Akhir 2026",
                "title": "Advokasi Kebijakan Daerah",
                "deliverables": "Peraturan Bupati tentang Perlindungan Tenun Tradisional Rakyat.",
                "status": "Direncanakan"
        }
],
    }),
    createTeamSlide('acad_social__s9', PALETTES.amberWarmth, {
      title: 'Tim Pengembang & Kepemimpinan Proyek',
      subtitle: 'Sinergi keahlian lintas fungsi yang menjamin kualitas eksekusi',
      members: [
        {
                "name": "Maria Clara, M.A.",
                "role": "Ketua Peneliti Sosial",
                "background": "12 tahun meneliti isu gender, ekonomi sirkular, dan masyarakat adat nusantara.",
                "tag": "Peneliti Utama"
        },
        {
                "name": "Yulius Umbu Pati",
                "role": "Fasilitator Komunitas Lokal",
                "background": "Tokoh pemuda adat Sumba Timur dan pegiat pelestarian tenun alam.",
                "tag": "Tokoh Komunitas"
        },
        {
                "name": "Sari Anggraeni, S.Psi.",
                "role": "Fasilitator Pendampingan",
                "background": "Spesialis pengorganisasian komunitas dan pemberdayaan perempuan desa.",
                "tag": "Pendamping"
        }
],
    }),
    createQuoteSlide('acad_social__s10', PALETTES.amberWarmth, {
      quote: "Kain tenun bukan sekadar lembaran benang berwarna, melainkan doa, martabat, dan kemandirian ekonomi keluarga perempuan nusantara.",
      author: "Mama Martha Rambu",
      role: "Ketua Kelompok Penenun Watu Kamba",
      companyOrContext: "Komunitas Penenun Sumba Timur",
      metricHighlight: "Suara Komunitas Adat",
    }),
    createClosingSlide('acad_social__s11', PALETTES.amberWarmth, {
      title: "Terima Kasih Atas Dukungan Berbagai Pihak",
      message: "Semoga hasil riset ini menjadi pijakan kebijakan nyata yang berpihak pada kesejahteraan para penjaga warisan budaya bangsa.",
      contact: {
        "email": "maria.clara@kebijakansosial.org",
        "website": "https://tenunberdaya.id"
},
    })
  ],
};
