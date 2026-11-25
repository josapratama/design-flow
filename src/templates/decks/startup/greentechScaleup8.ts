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

export const greentechScaleup8: TemplateDefinition = {
  id: "start_greentech_scaleup_8",
  name: "CleanTech & Karbon Offset Venture Pitch (8 Slide)",
  category: "slide",
  description: "Format pitch deck 8 slide untuk startup keberlanjutan iklim: verifikasi kredit karbon satelit, restorasi hutan gambut, dan pembeli korporat ESG.",
  icon: "Globe",
  badge: "8 Slide • CleanTech",
  slides: [
    createCoverSlide('start_greent_s1', PALETTES.emeraldFintech, {
      kicker: "CleanTech Venture Capital Pitch • 2026",
      title: "TerraCarbon: Satellite-Verified Carbon Removal Credits",
      subtitle: "Platform verifikasi kredit karbon berbasis citra satelit LiDAR dan sensor IoT untuk restorasi hutan bakau nusantara",
      author: "Bagas Wicaksono & Tim Restorasi",
      institutionOrRole: "TerraCarbon Environmental Technologies",
      badgeText: "8 Slide • CleanTech",
    }),
    createAgendaSlide('start_greent_s2', PALETTES.emeraldFintech, {
      title: 'Struktur Agenda & Pembahasan',
      subtitle: 'Ikhtisar topik utama yang dipaparkan secara berurutan',
      items: [
        { number: '01', title: 'Latar Belakang & Tantangan', desc: 'Identifikasi pokok masalah dan urgensi pemecahan.' },
        { number: '02', title: 'Pilar Solusi & Metodologi', desc: 'Kerangka kerja terintegrasi dan keunggulan teknologi.' },
        { number: '03', title: 'Metrik & Bukti Kinerja', desc: 'Hasil pengujian empiris dan pencapaian terukur.' },
        { number: '04', title: 'Rencana Eksekusi & Penutup', desc: 'Jadwal kerja, kesimpulan, dan tanya jawab.' },
      ],
    }),
    createProblemSlide('start_greent_s3', PALETTES.emeraldFintech, {
      title: 'Tantangan Utama & Rumusan Masalah',
      leadText: 'Faktor pembatas efisiensi dan hambatan di lapangan',
      cards: [
        {
                "tag": "Greenwashing",
                "title": "Krisis Kepercayaan Kredit Karbon",
                "desc": "Banyak sertifikat karbon dipertanyakan integritasnya akibat manipulasi data manual di lapangan.",
                "metric": "Krisis Kepercayaan"
        },
        {
                "tag": "Audit Lambat",
                "title": "Survei Hutan Manual Berbiaya Mahal",
                "desc": "Pengukuran pohon dengan pita meter memerlukan waktu 6 bulan per area konsesi hutan.",
                "metric": "Audit 6 Bulan"
        },
        {
                "tag": "Warga",
                "title": "Masyarakat Adat Tidak Dapat Bagian",
                "desc": "Pialang karbon perantara mengambil 70% komisi tanpa menyisakan manfaat bagi warga desa.",
                "metric": "Warga Hanya 30%"
        }
],
    }),
    createSolutionSlide('start_greent_s4', PALETTES.emeraldFintech, {
      title: 'Pilar Solusi & Nilai Tambah',
      leadText: 'Pendekatan strategis yang menjawab kebutuhan pengguna secara tuntas',
      pillars: [
        {
                "tag": "LiDAR",
                "title": "Pengukuran Biomassa Satelit",
                "desc": "Memindai tinggi tajuk dan ketebalan batang pohon dari luar angkasa dengan presisi 95%.",
                "highlight": "Presisi Satelit 95%"
        },
        {
                "tag": "Blockchain",
                "title": "Buku Besar Karbon Transparan",
                "desc": "Setiap ton karbon tersimpan memiliki koordinat GPS unik yang tidak dapat diduplikasi.",
                "highlight": "Anti-Klaim Ganda"
        },
        {
                "tag": "Masyarakat",
                "title": "Bagi Hasil 70% Untuk Warga",
                "desc": "Penyaluran dana langsung ke rekening kas desa untuk pembangunan sekolah dan fasilitas air.",
                "highlight": "Pemberdayaan Desa"
        }
],
    }),
    createPipelineSlide('start_greent_s5', PALETTES.emeraldFintech, {
      title: 'Arsitektur Alur Kerja & Proses',
      leadText: 'Tahapan sistematis dari masukan awal hingga output terverifikasi',
      steps: [
        {
                "step": "1",
                "title": "Pemindaian Orbit Satelit",
                "desc": "Satelit memotret kerapatan hutan dan kadar air tanah gambut setiap minggu.",
                "techBadge": "Satelit Sentinel & LiDAR"
        },
        {
                "step": "2",
                "title": "Kalkulasi Biomassa AI",
                "desc": "Algoritma machine learning menghitung tonase karbon terserap secara matematis.",
                "techBadge": "Biomass Model"
        },
        {
                "step": "3",
                "title": "Penerbitan Sertifikat",
                "desc": "Kredit karbon diterbitkan sesuai standar Verra / Gold Standard bersertifikat bursa efek.",
                "techBadge": "Bursa Karbon IDX"
        },
        {
                "step": "4",
                "title": "Penjualan ke Korporat",
                "desc": "Perusahaan multinasional membeli kredit karbon untuk memenuhi komitmen Net-Zero.",
                "techBadge": "Corporate Buyer"
        }
],
    }),
    createMetricsSlide('start_greent_s6', PALETTES.emeraldFintech, {
      title: 'Pencapaian Kunci & Hasil Pengukuran',
      subtitle: 'Validasi keberhasilan berbasis data kuantitatif',
      metrics: [
        {
                "value": "1.8M Ton",
                "label": "Karbon Tersertifikasi (tCO2e)",
                "trend": "Terserap Nyata",
                "desc": "Berasal dari 45,000 hektar hutan mangrove dan gambut binaan di Kalimantan Barat."
        },
        {
                "value": "$18 / Ton",
                "label": "Harga Jual Rata-rata Premium",
                "trend": "2x Kredit Konvensional",
                "desc": "Harga lebih tinggi berkat pembuktian integritas data satelit yang transparan."
        },
        {
                "value": "14 Desa",
                "label": "Masyarakat Adat Berdaya",
                "trend": "Pendapatan Kas Desa Rp 12M",
                "desc": "Dana lingkungan digunakan membangun fasilitas puskesmas pembantu dan beasiswa."
        }
],
    }),
    createComparisonSlide('start_greent_s7', PALETTES.emeraldFintech, {
      title: 'Analisis Komparatif Solusi',
      leftTitle: "Kredit Karbon Tradisional (Paper-Based)",
      leftBadge: "Metode Lama",
      leftPoints: ["Audit fisik hanya 3 tahun sekali sehingga deforestasi baru lambat terdeteksi.","Rentan skandal greenwashing yang merusak reputasi perusahaan pembeli.","Proses penerbitan sertifikat memakan waktu bertahun-tahun di meja birokrasi."],
      rightTitle: "TerraCarbon Satellite-Verified",
      rightBadge: "Solusi Kami",
      rightPoints: ["Pemantauan tutupan hutan diperbarui setiap 7 hari dengan peringatan dini kebakaran.","Pembeli korporat mendapatkan dasbor pemantauan koordinat pohon secara live.","Penerbitan sertifikat selesai dalam hitungan minggu dengan standar bursa karbon."],
    }),
    createTimelineSlide('start_greent_s8', PALETTES.emeraldFintech, {
      title: 'Peta Jalan & Jadwal Eksekusi',
      leadText: 'Rencana kerja bertahap untuk menjaga ketepatan waktu luaran',
      phases: [
        {
                "phase": "Tahun 1",
                "period": "Pondasi",
                "title": "Pengembangan Algoritma Satelit",
                "deliverables": "Validasi model biomassa bersama Badan Riset dan Inovasi Nasional (BRIN).",
                "status": "Selesai"
        },
        {
                "phase": "Tahun 2",
                "period": "Konsesi",
                "title": "Kemitraan 45,000 Hektar Hutan",
                "deliverables": "Perjanjian kerja sama restorasi jangka panjang bersama 14 lembaga adat desa.",
                "status": "Selesai"
        },
        {
                "phase": "Tahun 3",
                "period": "Komersial",
                "title": "Target Penjualan 5M Ton Karbon",
                "deliverables": "Penandatanganan kontrak pasokan dengan maskapai penerbangan dan bank global.",
                "status": "Berjalan"
        }
],
    }),
    createClosingSlide('start_greent_s8', PALETTES.emeraldFintech, {
      title: "Dukung Misi Kami Menjaga Paru-Paru Dunia",
      message: "Kami membuka putaran pendanaan $3M untuk memperluas area pemantauan satelit hingga 250,000 hektar hutan tropis nusantara.",
      contact: {
        "email": "bagas@terracarbon.io",
        "website": "https://terracarbon.io/climate"
},
    })
  ],
};
