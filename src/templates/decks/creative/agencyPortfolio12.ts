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

const p = PALETTES.cyberDark;

export const agencyPortfolio12: TemplateDefinition = {
  id: "creat_agency_portfolio_12",
  name: "Portofolio Agensi Kreatif & Kampanye Visual (12 Slide)",
  category: "graphic",
  description: "Format presentasi showcase portofolio agensi 12 slide: perkenalan filosofi agensi, sorotan 4 studi kasus kampanye visual, testimoni klien ternama, dan daftar penghargaan.",
  icon: "Briefcase",
  badge: "12 Slide • Portofolio Agensi",
  slides: [
    createCoverSlide('creat_agency_s1', PALETTES.cyberDark, {
      kicker: "Creative Agency Credentials Deck • 2026",
      title: "Nexus Creative: Crafting Cultural Moments for Visionary Brands",
      subtitle: "Agensi Kreatif Strategis Spesialis Kampanye Digital Terpadu, Desain Identitas Generasi Baru, dan Produksi Konten Viral Berdampak Tinggi",
      author: "Tim Eksekutif Kreatif Nexus",
      institutionOrRole: "Nexus Creative Agency Worldwide",
      badgeText: "12 Slide • Portofolio Agensi",
    }),
    createAgendaSlide('creat_agency_s2', PALETTES.cyberDark, {
      title: 'Struktur Agenda & Pembahasan',
      subtitle: 'Ikhtisar topik utama yang dipaparkan secara berurutan',
      items: [
        { number: '01', title: 'Latar Belakang & Tantangan', desc: 'Identifikasi pokok masalah dan urgensi pemecahan.' },
        { number: '02', title: 'Pilar Solusi & Metodologi', desc: 'Kerangka kerja terintegrasi dan keunggulan teknologi.' },
        { number: '03', title: 'Metrik & Bukti Kinerja', desc: 'Hasil pengujian empiris dan pencapaian terukur.' },
        { number: '04', title: 'Rencana Eksekusi & Penutup', desc: 'Jadwal kerja, kesimpulan, dan tanya jawab.' },
      ],
    }),
    createProblemSlide('creat_agency_s3', PALETTES.cyberDark, {
      title: 'Tantangan Utama & Rumusan Masalah',
      leadText: 'Faktor pembatas efisiensi dan hambatan di lapangan',
      cards: [
        {
                "tag": "Kebisingan",
                "title": "Audiens Kebal Terhadap Iklan Biasa",
                "desc": "94% pengguna internet langsung melewati iklan banner atau menggunakan ad-blocker.",
                "metric": "Lewati Iklan 94%"
        },
        {
                "tag": "Generik",
                "title": "Pesan Kampanye Terasa Sama Semua",
                "desc": "Banyak brand terjebak pada tren musiman sesaat yang tidak membangun loyalitas jangka panjang.",
                "metric": "Pesan Generik"
        },
        {
                "tag": "Berdampak",
                "title": "Metrik Vanity Tanpa Dampak Penjualan",
                "desc": "Banyak kampanye meraih jutaan likes tetapi gagal mendongkrak penjualan produk di toko.",
                "metric": "Nol Dampak Bisnis"
        }
],
    }),
    createSolutionSlide('creat_agency_s4', PALETTES.cyberDark, {
      title: 'Pilar Solusi & Nilai Tambah',
      leadText: 'Pendekatan strategis yang menjawab kebutuhan pengguna secara tuntas',
      pillars: [
        {
                "tag": "Budaya",
                "title": "Kampanye Berakar Budaya (Cultural Insight)",
                "desc": "Menciptakan narasi yang menyentuh percakapan emosional yang sedang hangat di masyarakat.",
                "highlight": "Relevansi Budaya"
        },
        {
                "tag": "Visual",
                "title": "Estetika Visual Berkelas Dunia",
                "desc": "Kombinasi seni sinematografi tinggi, tipografi eksperimental, dan 3D animasi memukau.",
                "highlight": "Standar Penghargaan"
        },
        {
                "tag": "Konversi",
                "title": "Kreativitas yang Menggerakkan Bisnis",
                "desc": "Setiap ide kreatif dirancang untuk mengarahkan audiens mengambil tindakan pembelian nyata.",
                "highlight": "ROI Penjualan Terukur"
        }
],
    }),
    createPipelineSlide('creat_agency_s5', PALETTES.cyberDark, {
      title: 'Arsitektur Alur Kerja & Proses',
      leadText: 'Tahapan sistematis dari masukan awal hingga output terverifikasi',
      steps: [
        {
                "step": "1",
                "title": "Penemuan Wawasan Budaya",
                "desc": "Riset tren mendalam untuk menemukan sudut pandang unik yang belum disentuh kompetitor.",
                "techBadge": "Cultural Mining"
        },
        {
                "step": "2",
                "title": "Pengembangan Narasi Induk",
                "desc": "Merumuskan payung besar pesan kampanye yang dapat diturunkan ke seluruh kanal media.",
                "techBadge": "Master Narrative"
        },
        {
                "step": "3",
                "title": "Produksi Konten Terpadu",
                "desc": "Syuting film iklan komersial, fotografi billboard, dan materi interaktif media sosial.",
                "techBadge": "Omnichannel Prod"
        },
        {
                "step": "4",
                "title": "Distribusi & Optimalisasi",
                "desc": "Penyebaran terarah berkolaborasi dengan kreator opini publik dan evaluasi analitik harian.",
                "techBadge": "Growth Amplification"
        }
],
    }),
    createMetricsSlide('creat_agency_s6', PALETTES.cyberDark, {
      title: 'Pencapaian Kunci & Hasil Pengukuran',
      subtitle: 'Validasi keberhasilan berbasis data kuantitatif',
      metrics: [
        {
                "value": "45 Juta",
                "label": "Jangkauan Penonton Organik Kampanye",
                "trend": "Viralitas Alami",
                "desc": "Menembus percakapan tren nomor satu di media sosial tanpa memerlukan belanja iklan berlebihan."
        },
        {
                "value": "+42%",
                "label": "Kenaikan Penjualan Produk Klien",
                "trend": "Dampak Nyata",
                "desc": "Membuktikan bahwa karya seni kreatif yang kuat berbanding lurus dengan peningkatan omzet bisnis."
        },
        {
                "value": "14 Piala",
                "label": "Penghargaan Kreatif Nasional & Regional",
                "trend": "Citra Pariwara & Spikes",
                "desc": "Mencakup penghargaan Agensi Kreatif Terbaik Tahun Ini dan Grand Prix Efektivitas Iklan."
        }
],
    }),
    createComparisonSlide('creat_agency_s7', PALETTES.cyberDark, {
      title: 'Analisis Komparatif Solusi',
      leftTitle: "Agensi Iklan Tradisional",
      leftBadge: "Metode Lama",
      leftPoints: ["Hanya memproduksi iklan televisi 30 detik yang membosankan dan diulang-ulang.","Bekerja dengan birokrasi berbelit yang membutuhkan waktu berbulan-bulan untuk mengeksekusi ide.","Tidak memahami bahasa dan perilaku generasi muda yang dinamis di media digital."],
      rightTitle: "Nexus Creative Collective",
      rightBadge: "Solusi Kami",
      rightPoints: ["Menciptakan fenomena budaya interaktif yang dibicarakan secara sukarela oleh audiens.","Bergerak gesit menangkap tren momen dalam hitungan jam dengan tim produksi in-house.","Didukung kreator konten muda yang hidup dan bernapas di dalam budaya internet kontemporer."],
    }),
    createTimelineSlide('creat_agency_s8', PALETTES.cyberDark, {
      title: 'Peta Jalan & Jadwal Eksekusi',
      leadText: 'Rencana kerja bertahap untuk menjaga ketepatan waktu luaran',
      phases: [
        {
                "phase": "Kasus 1",
                "period": "Fintech",
                "title": "Kampanye Edukasi Investasi Ceria",
                "deliverables": "Film pendek komedi viral ditonton 18 juta kali dan menggaet 450,000 nasabah baru.",
                "status": "Sukses Besar"
        },
        {
                "phase": "Kasus 2",
                "period": "Minuman",
                "title": "Peluncuran Varian Kopi Susu Aren",
                "deliverables": "Aktivasi seni instalasi interaktif di 5 kota besar dengan antrean pembeli mengular.",
                "status": "Sukses Besar"
        },
        {
                "phase": "Kasus 3",
                "period": "Otomotif",
                "title": "Peluncuran Mobil Listrik Ramah Alam",
                "deliverables": "Kampanye visual futuristik yang memecahkan rekor pemesanan unit dalam 1 minggu.",
                "status": "Sukses Besar"
        }
],
    }),
    createTeamSlide('creat_agency_s9', PALETTES.cyberDark, {
      title: 'Tim Pengembang & Kepemimpinan Proyek',
      subtitle: 'Sinergi keahlian lintas fungsi yang menjamin kualitas eksekusi',
      members: [
        {
                "name": "Aldi Mahardika",
                "role": "Executive Creative Director",
                "background": "15 tahun memimpin agensi periklanan global, pemenang berbagai penghargaan Cannes Lions.",
                "tag": "Pengarah Kreatif"
        },
        {
                "name": "Vania Larasati",
                "role": "Head of Brand Strategy",
                "background": "Perancang strategi merek yang sukses melambungkan puluhan merek lokal menjadi nomor satu.",
                "tag": "Ahli Strategi"
        },
        {
                "name": "Bimo Wicaksono",
                "role": "Head of Content & Film Production",
                "background": "Sutradara video musik dan iklan komersial ternama dengan gaya visual sinematik khas.",
                "tag": "Sutradara Film"
        }
],
    }),
    createQuoteSlide('creat_agency_s10', PALETTES.cyberDark, {
      quote: "Nexus Creative tidak sekadar membuat iklan untuk kami. Mereka menciptakan percakapan yang membuat produk kami menjadi bagian tak terpisahkan dari gaya hidup anak muda.",
      author: "Caroline Susanto",
      role: "Chief Marketing Officer",
      companyOrContext: "Kopi Kenangan Bangsa",
      metricHighlight: "Testimoni Klien Utama",
    }),
    createClosingSlide('creat_agency_s12', PALETTES.cyberDark, {
      title: "Mari Ciptakan Karya Ikonik Anda Berikutnya",
      message: "Ceritakan tantangan merek Anda kepada kami. Mari bersama-sama merancang kampanye visual yang tidak hanya indah dipandang, tetapi juga mengukir sejarah industri.",
      contact: {
        "email": "hello@nexus-creative.agency",
        "website": "https://nexus-creative.agency/credentials"
},
    })
  ],
};
