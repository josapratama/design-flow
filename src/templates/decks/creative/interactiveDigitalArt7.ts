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

const p = PALETTES.midnightPurple;

export const interactiveDigitalArt7: TemplateDefinition = {
  id: "creat_digital_art_7",
  name: "Konsep Kuratorial Instalasi Seni Digital Interaktif (7 Slide)",
  category: "graphic",
  description: "Format konsep kuratorial seni digital 7 slide: narasi filosofi karya seni media baru, spesifikasi sensor komputasi, tata letak spasial galeri, dan dokumentasi visual.",
  icon: "Eye",
  badge: "7 Slide • Seni Media Baru",
  slides: [
    createCoverSlide('creat_digita_s1', PALETTES.midnightPurple, {
      kicker: "Digital Media Art Curatorial Concept • 2026",
      title: "Gema Kosmos: Instalasi Seni Cahaya & Partikel Generatif",
      subtitle: "Pengalaman Imersif Spasial yang Menghubungkan Detak Jantung Pengunjung Galeri Menjadi Formasi Galaksi Bintang Digital",
      author: "Kolektif Seni Media Baru Lumina",
      institutionOrRole: "Pusat Eksperimen Seni & Teknologi",
      badgeText: "7 Slide • Seni Media Baru",
    }),
    createAgendaSlide('creat_digita_s2', PALETTES.midnightPurple, {
      title: 'Struktur Agenda & Pembahasan',
      subtitle: 'Ikhtisar topik utama yang dipaparkan secara berurutan',
      items: [
        { number: '01', title: 'Latar Belakang & Tantangan', desc: 'Identifikasi pokok masalah dan urgensi pemecahan.' },
        { number: '02', title: 'Pilar Solusi & Metodologi', desc: 'Kerangka kerja terintegrasi dan keunggulan teknologi.' },
        { number: '03', title: 'Metrik & Bukti Kinerja', desc: 'Hasil pengujian empiris dan pencapaian terukur.' },
        { number: '04', title: 'Rencana Eksekusi & Penutup', desc: 'Jadwal kerja, kesimpulan, dan tanya jawab.' },
      ],
    }),
    createProblemSlide('creat_digita_s3', PALETTES.midnightPurple, {
      title: 'Tantangan Utama & Rumusan Masalah',
      leadText: 'Faktor pembatas efisiensi dan hambatan di lapangan',
      cards: [
        {
                "tag": "Pasif",
                "title": "Kunjungan Galeri yang Pasif & Terpisah",
                "desc": "Pengunjung hanya melihat lukisan di dinding tanpa merasa menjadi bagian dari karya seni tersebut.",
                "metric": "Pengalaman Pasif"
        },
        {
                "tag": "Gawai",
                "title": "Terganggu oleh Notifikasi Ponsel",
                "desc": "Pengunjung tergesa-gesa mengambil foto selfie tanpa benar-benar meresapi makna karya seni.",
                "metric": "Distraksi Gawai"
        },
        {
                "tag": "Isolasi",
                "title": "Keterpisahan Manusia dengan Alam Semesta",
                "desc": "Kehidupan perkotaan modern membuat manusia lupa bahwa kita terbuat dari debu bintang kosmik.",
                "metric": "Krisis Keheningan"
        }
],
    }),
    createSolutionSlide('creat_digita_s4', PALETTES.midnightPurple, {
      title: 'Pilar Solusi & Nilai Tambah',
      leadText: 'Pendekatan strategis yang menjawab kebutuhan pengguna secara tuntas',
      pillars: [
        {
                "tag": "Biometrik",
                "title": "Sensor Detak Jantung Pengunjung",
                "desc": "Pengunjung meletakkan telapak tangan pada pilar sensor perunggu untuk memicu pusaran cahaya.",
                "highlight": "Sinkronisasi Detak Jantung"
        },
        {
                "tag": "Generatif",
                "title": "Simulasi Partikel Fisika Real-Time",
                "desc": "10 juta partikel cahaya bereaksi terhadap gerakan tubuh pengunjung menggunakan kode TouchDesigner.",
                "highlight": "10 Juta Partikel Cahaya"
        },
        {
                "tag": "Imersif",
                "title": "Audio 360 Derajat Binaural",
                "desc": "Komposisi musik frekuensi solfeggio yang menenangkan gelombang otak ke frekuensi gelombang alfa.",
                "highlight": "Relaksasi Gelombang Alfa"
        }
],
    }),
    createPipelineSlide('creat_digita_s5', PALETTES.midnightPurple, {
      title: 'Arsitektur Alur Kerja & Proses',
      leadText: 'Tahapan sistematis dari masukan awal hingga output terverifikasi',
      steps: [
        {
                "step": "1",
                "title": "Sentuhan Tangan Sensorik",
                "desc": "Pengunjung menyentuh bola perunggu di tengah ruangan gelap gulita yang hening.",
                "techBadge": "Biometric Sensor"
        },
        {
                "step": "2",
                "title": "Pembacaan Ritme Jantung",
                "desc": "Sensor membaca detak nadi dan frekuensi napas dalam waktu 5 detik pertama.",
                "techBadge": "Heart-Rate Sync"
        },
        {
                "step": "3",
                "title": "Pusaran Partikel Cahaya",
                "desc": "Proyektor laser 360 derajat memancarkan jutaan partikel bintang yang meledak mengikuti detak jantung.",
                "techBadge": "TouchDesigner 3D"
        },
        {
                "step": "4",
                "title": "Resonansi Bersama",
                "desc": "Ketika beberapa orang menyentuh sensor bersamaan, partikel cahaya mereka saling menyatu harmonis.",
                "techBadge": "Collective Resonance"
        }
],
    }),
    createMetricsSlide('creat_digita_s6', PALETTES.midnightPurple, {
      title: 'Pencapaian Kunci & Hasil Pengukuran',
      subtitle: 'Validasi keberhasilan berbasis data kuantitatif',
      metrics: [
        {
                "value": "10 Juta",
                "label": "Partikel Cahaya Disimulasikan Real-Time",
                "trend": "GPU NVIDIA H100",
                "desc": "Menghadirkan detail kehalusan visual kabut bintang tanpa jeda keterlambatan sedikit pun."
        },
        {
                "value": "45,000",
                "label": "Pengunjung Terhubung di Galeri",
                "trend": "Tiket Habis Terjual",
                "desc": "Banyak pengunjung mengaku merasakan kedamaian batin mendalam dan menitikkan air mata haru."
        },
        {
                "value": "60 bpm",
                "label": "Penurunan Rata-rata Detak Jantung",
                "trend": "Relaksasi Terbukti",
                "desc": "Sensor membuktikan pengunjung keluar dari ruangan instalasi dengan tingkat stres jauh lebih rendah."
        }
],
    }),
    createComparisonSlide('creat_digita_s7', PALETTES.midnightPurple, {
      title: 'Analisis Komparatif Solusi',
      leftTitle: "Pameran Foto Instagramable Biasa",
      leftBadge: "Metode Lama",
      leftPoints: ["Hanya berupa dinding mural dicat warna-warni yang ditujukan untuk berfoto selfie sekejap.","Tidak ada konsep filosofis yang mendalam dan tidak merespon kehadiran fisik pengunjung.","Ruangan bising dan penuh sesak dengan lampu sorot yang menyilaukan mata."],
      rightTitle: "Instalasi Imersif Gema Kosmos",
      rightBadge: "Solusi Kami",
      rightPoints: ["Ruang hening berkontemplasi di mana karya seni hidup dan bernapas bersama detak jantung Anda.","Menggabungkan sains kedokteran, fisika astronomi, dan keindahan seni rupa kontemporer.","Meninggalkan kesan batin yang tak terlupakan dan mempertemukan manusia dengan hakikat dirinya."],
    }),
    createClosingSlide('creat_digita_s7', PALETTES.midnightPurple, {
      title: "Kunjungi dan Rasakan Sendiri Pengalamannya",
      message: "Instalasi Gema Kosmos terbuka untuk umum setiap hari Selasa hingga Minggu. Reservasi tiket sesi hening dapat dilakukan melalui portal galeri kami.",
      contact: {
        "email": "curator@lumina-art.org",
        "website": "https://lumina-art.org/gemakosmos"
},
    })
  ],
};
