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

export const creatorEconomy7: TemplateDefinition = {
  id: "start_creator_economy_7",
  name: "Creator Monetization & Community Platform (7 Slide)",
  category: "slide",
  description: "Pitch deck ringkas 7 slide untuk platform kreator konten: langganan keanggotaan eksklusif, kursus kilat, dan integrasi pembayaran lokal instan.",
  icon: "Sparkles",
  badge: "7 Slide • Creator Economy",
  slides: [
    createCoverSlide('start_creato_s1', PALETTES.amberWarmth, {
      kicker: "Creator Economy Seed Pitch • 2026",
      title: "Karyaku: The All-in-One Monetization Hub for Southeast Asian Creators",
      subtitle: "Memberdayakan 100,000 kreator konten, penulis, dan podcaster untuk memonetisasi audiens setia melalui keanggotaan dan donasi digital",
      author: "Bima Satria & Jessica Iskandar",
      institutionOrRole: "Karyaku Digital Media Platform",
      badgeText: "7 Slide • Creator Economy",
    }),
    createAgendaSlide('start_creato_s2', PALETTES.amberWarmth, {
      title: 'Struktur Agenda & Pembahasan',
      subtitle: 'Ikhtisar topik utama yang dipaparkan secara berurutan',
      items: [
        { number: '01', title: 'Latar Belakang & Tantangan', desc: 'Identifikasi pokok masalah dan urgensi pemecahan.' },
        { number: '02', title: 'Pilar Solusi & Metodologi', desc: 'Kerangka kerja terintegrasi dan keunggulan teknologi.' },
        { number: '03', title: 'Metrik & Bukti Kinerja', desc: 'Hasil pengujian empiris dan pencapaian terukur.' },
        { number: '04', title: 'Rencana Eksekusi & Penutup', desc: 'Jadwal kerja, kesimpulan, dan tanya jawab.' },
      ],
    }),
    createProblemSlide('start_creato_s3', PALETTES.amberWarmth, {
      title: 'Tantangan Utama & Rumusan Masalah',
      leadText: 'Faktor pembatas efisiensi dan hambatan di lapangan',
      cards: [
        {
                "tag": "Algoritma",
                "title": "Pendapatan Iklan YouTube/TikTok Turun",
                "desc": "Perubahan algoritma membuat pendapatan AdSense kreator anjlok hingga 60%.",
                "metric": "AdSense Turun 60%"
        },
        {
                "tag": "Pajak Impor",
                "title": "Platform Luar Negeri Memotong 30%",
                "desc": "Platform seperti Patreon memotong fee tinggi ditambah biaya konversi valas mahal.",
                "metric": "Potongan Fee 30%"
        },
        {
                "tag": "Pembayaran",
                "title": "Penggemar Lokal Tidak Punya Kartu Kredit",
                "desc": "Mayoritas audiens Indonesia hanya memiliki dompet digital QRIS, GoPay, dan Dana.",
                "metric": "Hanya 12% Punya CC"
        }
],
    }),
    createSolutionSlide('start_creato_s4', PALETTES.amberWarmth, {
      title: 'Pilar Solusi & Nilai Tambah',
      leadText: 'Pendekatan strategis yang menjawab kebutuhan pengguna secara tuntas',
      pillars: [
        {
                "tag": "Lokal",
                "title": "Dukungan QRIS & Semua E-Wallet",
                "desc": "Penggemar dapat memberi dukungan tip dan langganan mulai dari Rp 10,000 seketika.",
                "highlight": "QRIS & Semua E-Wallet"
        },
        {
                "tag": "Komunitas",
                "title": "Ruang Obrolan Khusus Pendukung",
                "desc": "Akses eksklusif ke saluran Discord, grup WhatsApp VIP, dan video live tanpa sensor.",
                "highlight": "Komunitas Intim"
        },
        {
                "tag": "Potongan Rendah",
                "title": "Komisi Platform Terendah Hanya 5%",
                "desc": "Kreator membawa pulang 95% dari seluruh uang dukungan yang mereka hasilkan.",
                "highlight": "Kreator Ambil 95%"
        }
],
    }),
    createPipelineSlide('start_creato_s5', PALETTES.amberWarmth, {
      title: 'Arsitektur Alur Kerja & Proses',
      leadText: 'Tahapan sistematis dari masukan awal hingga output terverifikasi',
      steps: [
        {
                "step": "1",
                "title": "Buat Halaman Kreator",
                "desc": "Kreator membuat profil estetik dan menentukan tingkatan paket keanggotaan dalam 2 menit.",
                "techBadge": "Link-in-Bio"
        },
        {
                "step": "2",
                "title": "Bagikan Link ke Medsos",
                "desc": "Menautkan link profil di bio Instagram, TikTok, deskripsi YouTube, dan Twitter.",
                "techBadge": "Social Share"
        },
        {
                "step": "3",
                "title": "Penggemar Berlangganan",
                "desc": "Penggemar memindai QRIS untuk membuka karya eksklusif, podcast privat, atau file unduhan.",
                "techBadge": "QRIS Instan"
        },
        {
                "step": "4",
                "title": "Penarikan Kas Harian",
                "desc": "Pendapatan otomatis dicairkan ke rekening bank kreator setiap hari tanpa jeda sebulan.",
                "techBadge": "Daily Payout"
        }
],
    }),
    createMetricsSlide('start_creato_s6', PALETTES.amberWarmth, {
      title: 'Pencapaian Kunci & Hasil Pengukuran',
      subtitle: 'Validasi keberhasilan berbasis data kuantitatif',
      metrics: [
        {
                "value": "Rp 4.2M",
                "label": "Dana Disalurkan ke Kreator per Bulan",
                "trend": "+35% MoM",
                "desc": "Membantu ribuan kreator berhenti dari pekerjaan kantor dan fokus berkarya penuh waktu."
        },
        {
                "value": "85,000",
                "label": "Kreator Terdaftar Aktif",
                "trend": "Viralitas Komunitas",
                "desc": "Mencakup komikus webtoon, edukator sains, pembuat game, dan musisi independen."
        },
        {
                "value": "Rp 420 Jt",
                "label": "Pendapatan Bersih Platform (Take Rate)",
                "trend": "Bisnis Kas Positif",
                "desc": "Memperoleh margin komisi yang sehat tanpa perlu membakar uang untuk subsidi pengguna."
        }
],
    }),
    createComparisonSlide('start_creato_s7', PALETTES.amberWarmth, {
      title: 'Analisis Komparatif Solusi',
      leftTitle: "Platform Asing (Patreon / Substack)",
      leftBadge: "Metode Lama",
      leftPoints: ["Hanya menerima kartu kredit berlogo Visa/Mastercard yang jarang dimiliki fans lokal.","Antarmuka berbahasa Inggris yang kaku dan menyulitkan penggemar awam.","Pencairan dana membutuhkan waktu berminggu-minggu via transfer antar bank internasional."],
      rightTitle: "Karyaku Platform Indonesia",
      rightBadge: "Solusi Kami",
      rightPoints: ["Mendukung pembayaran satu sentuhan via QRIS, GoPay, ShopeePay, dan transfer bank lokal.","Tersedia notifikasi ucapan terima kasih otomatis yang muncul saat kreator siaran langsung.","Pencairan uang dukungan langsung masuk ke rekening bank lokal dalam hitungan menit."],
    }),
    createClosingSlide('start_creato_s8', PALETTES.amberWarmth, {
      title: "Mendukung Kreativitas Anak Bangsa",
      message: "Kami menggalang putaran pendanaan $800k untuk menghadirkan fitur toko digital dan ekspansi ke komunitas kreator di Filipina dan Vietnam.",
      contact: {
        "email": "bima@karyaku.id",
        "website": "https://karyaku.id/investor"
},
    })
  ],
};
