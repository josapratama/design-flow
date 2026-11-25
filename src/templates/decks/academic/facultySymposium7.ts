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

export const facultySymposium7: TemplateDefinition = {
  id: "acad_faculty_symposium_7",
  name: "Simposium Fakultas & Kolokium Riset Dosen (7 Slide)",
  category: "slide",
  description: "Format ringkas 7 slide untuk pemaparan kolokium riset antar departemen, ide riset kolaboratif, dan pembentukan konsorsium interdisipliner.",
  icon: "Users",
  badge: "7 Slide • Simposium",
  slides: [
    createCoverSlide('acad_faculty_s1', PALETTES.corporateNavy, {
      kicker: "Kolokium Riset Antar Disiplin Fakultas 2026",
      title: "Inisiatif Riset Kolaboratif: Kota Pesisir Berketahanan Iklim",
      subtitle: "Sinergi Teknik Lingkungan, Geologi Kelautan, dan Sosiologi Pembangunan Menghadapi Penurunan Tanah Pantai Utara",
      author: "Tim Inisiatif Kolokium Riset Terpadu",
      institutionOrRole: "Forum Komite Riset Lintas Fakultas",
      badgeText: "7 Slide • Simposium",
    }),
    createAgendaSlide('acad_faculty_s2', PALETTES.corporateNavy, {
      title: 'Struktur Agenda & Pembahasan',
      subtitle: 'Ikhtisar topik utama yang dipaparkan secara berurutan',
      items: [
        { number: '01', title: 'Latar Belakang & Tantangan', desc: 'Identifikasi pokok masalah dan urgensi pemecahan.' },
        { number: '02', title: 'Pilar Solusi & Metodologi', desc: 'Kerangka kerja terintegrasi dan keunggulan teknologi.' },
        { number: '03', title: 'Metrik & Bukti Kinerja', desc: 'Hasil pengujian empiris dan pencapaian terukur.' },
        { number: '04', title: 'Rencana Eksekusi & Penutup', desc: 'Jadwal kerja, kesimpulan, dan tanya jawab.' },
      ],
    }),
    createProblemSlide('acad_faculty_s3', PALETTES.corporateNavy, {
      title: 'Tantangan Utama & Rumusan Masalah',
      leadText: 'Faktor pembatas efisiensi dan hambatan di lapangan',
      cards: [
        {
                "tag": "Subsiden",
                "title": "Laju Penurunan Muka Tanah",
                "desc": "Wilayah pantai utara tenggelam rata-rata 10-18 cm per tahun akibat eksploitasi air tanah.",
                "metric": "Turun 18cm/Thn"
        },
        {
                "tag": "Rob",
                "title": "Banjir Pasang Air Laut Kronis",
                "desc": "Banjir rob menggenangi kawasan pemukiman warga setiap dua minggu saat bulan purnama.",
                "metric": "Genangan 60cm"
        },
        {
                "tag": "Silo Riset",
                "title": "Penelitian Tersekat di Fakultas",
                "desc": "Solusi tanggul teknik tidak melibatkan partisipasi warga sehingga ditinggalkan.",
                "metric": "Silo Tersekat"
        }
],
    }),
    createSolutionSlide('acad_faculty_s4', PALETTES.corporateNavy, {
      title: 'Pilar Solusi & Nilai Tambah',
      leadText: 'Pendekatan strategis yang menjawab kebutuhan pengguna secara tuntas',
      pillars: [
        {
                "tag": "Injeksi",
                "title": "Pengisian Ulang Akuifer (MAR)",
                "desc": "Menyuntikkan air hujan olahan ke lapisan tanah dalam untuk menghentikan laju amblesan.",
                "highlight": "Stabilisasi Amblesan"
        },
        {
                "tag": "Bakau",
                "title": "Benteng Alam Hutan Mangrove",
                "desc": "Kombinasi tanggul pemecah gelombang ramah lingkungan dengan restorasi sabuk hijau.",
                "highlight": "Peredam Gelombang"
        },
        {
                "tag": "Komunitas",
                "title": "Kader Tanggap Bencana Lokal",
                "desc": "Melibatkan rukun tetangga dalam sistem peringatan dini berbasis radio warga.",
                "highlight": "Kesiapsiagaan Warga"
        }
],
    }),
    createPipelineSlide('acad_faculty_s5', PALETTES.corporateNavy, {
      title: 'Arsitektur Alur Kerja & Proses',
      leadText: 'Tahapan sistematis dari masukan awal hingga output terverifikasi',
      steps: [
        {
                "step": "1",
                "title": "Pemetaan Satelit InSAR",
                "desc": "Pengukuran deformasi vertikal daratan resolusi milimeter dari citra satelit.",
                "techBadge": "Radar Satelit"
        },
        {
                "step": "2",
                "title": "Sumur Resapan Dalam",
                "desc": "Pengeboran sumur resapan akuifer percontohan di area industri penguras air.",
                "techBadge": "MAR Well Pilot"
        },
        {
                "step": "3",
                "title": "Pendampingan Desa",
                "desc": "Lokakarya adaptasi mata pencaharian alternatif bagi petambak terdampak.",
                "techBadge": "Community Action"
        },
        {
                "step": "4",
                "title": "Integrasi Dashboard",
                "desc": "Penyajian data sensor muka air banjir ke aplikasi ponsel pejabat pemda.",
                "techBadge": "Gov Dashboard"
        }
],
    }),
    createMetricsSlide('acad_faculty_s6', PALETTES.corporateNavy, {
      title: 'Pencapaian Kunci & Hasil Pengukuran',
      subtitle: 'Validasi keberhasilan berbasis data kuantitatif',
      metrics: [
        {
                "value": "18 cm -> 3 cm",
                "label": "Perlambatan Amblesan Tanah",
                "trend": "Hasil Pilot Project",
                "desc": "Laju penurunan tanah di zona percontohan berhasil ditekan drastis."
        },
        {
                "value": "120 Ha",
                "label": "Restorasi Sabuk Hutan Mangrove",
                "trend": "Tingkat Hidup 88%",
                "desc": "Menjadi benteng alami penahan erosi dan habitat pembibitan ikan bandeng."
        },
        {
                "value": "3 Fakultas",
                "label": "Kolaborasi Antar Disiplin",
                "trend": "Sinergi Kampus",
                "desc": "Melibatkan mahasiswa dan dosen dari rumpun teknik, sains, dan humaniora."
        }
],
    }),
    createComparisonSlide('acad_faculty_s7', PALETTES.corporateNavy, {
      title: 'Analisis Komparatif Solusi',
      leftTitle: "Pendekatan Konvensional (Tembok Beton Saja)",
      leftBadge: "Metode Lama",
      leftPoints: ["Menelan biaya APBD triliunan rupiah dan runtuh dalam waktu 5 tahun.","Mengabaikan penyebab utama penurunan tanah yaitu penyedotan air tanah masif.","Warga pesisir terisolasi dari laut dan kehilangan akses mata pencaharian."],
      rightTitle: "Pendekatan Terpadu Solusi Berbasis Alam",
      rightBadge: "Solusi Kami",
      rightPoints: ["Menggabungkan rekayasa teknis ramah alam dengan penghentian eksploitasi air.","Masyarakat dilibatkan sebagai agen penjaga lingkungan dengan nilai ekonomi baru.","Daya tahan jangka panjang yang semakin kokoh seiring tumbuhnya vegetasi."],
    }),
    createClosingSlide('acad_faculty_s8', PALETTES.corporateNavy, {
      title: "Mari Bergabung dalam Inisiatif Riset Kolaboratif Ini",
      message: "Kami mengundang para peneliti, mahasiswa pascasarjana, dan mitra industri untuk turut serta dalam kolaborasi penelitian lintas batas ini.",
      contact: {
        "email": "symposium@univ-resilience.id",
        "website": "https://coastal-resilience.univ.id"
},
    })
  ],
};
