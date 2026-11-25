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

export const musicFestivalProposal10: TemplateDefinition = {
  id: "creat_music_festival_10",
  name: "Proposal Sponsor Festival Musik & Seni Budaya (10 Slide)",
  category: "graphic",
  description: "Format proposal sponsor festival 10 slide: susunan penampil musisi, profil demografi penonton, paket aktivasi merek, dan jangkauan tayangan media.",
  icon: "Music",
  badge: "10 Slide • Festival Sponsor",
  slides: [
    createCoverSlide('creat_music__s1', PALETTES.cyberDark, {
      kicker: "Music & Cultural Festival Sponsorship Deck • 2026",
      title: "Irama Nusantara Fest: Menghubungkan Musik, Seni & Generasi Kreatif",
      subtitle: "Festival Musik Terbuka 3 Hari Menampilkan 60 Penampil Lintas Aliran, 4 Panggung Mega Spektakuler, dan 85,000 Penikmat Musik",
      author: "Tim Promotor Irama Nusantara",
      institutionOrRole: "Nusantara Fest Entertainment Group",
      badgeText: "10 Slide • Festival Sponsor",
    }),
    createAgendaSlide('creat_music__s2', PALETTES.cyberDark, {
      title: 'Struktur Agenda & Pembahasan',
      subtitle: 'Ikhtisar topik utama yang dipaparkan secara berurutan',
      items: [
        { number: '01', title: 'Latar Belakang & Tantangan', desc: 'Identifikasi pokok masalah dan urgensi pemecahan.' },
        { number: '02', title: 'Pilar Solusi & Metodologi', desc: 'Kerangka kerja terintegrasi dan keunggulan teknologi.' },
        { number: '03', title: 'Metrik & Bukti Kinerja', desc: 'Hasil pengujian empiris dan pencapaian terukur.' },
        { number: '04', title: 'Rencana Eksekusi & Penutup', desc: 'Jadwal kerja, kesimpulan, dan tanya jawab.' },
      ],
    }),
    createProblemSlide('creat_music__s3', PALETTES.cyberDark, {
      title: 'Tantangan Utama & Rumusan Masalah',
      leadText: 'Faktor pembatas efisiensi dan hambatan di lapangan',
      cards: [
        {
                "tag": "Jenuh",
                "title": "Festival Musik Generik Membosankan",
                "desc": "Banyak konser musik hanya mengandalkan daftar artis yang sama tanpa konsep pengalaman unik.",
                "metric": "Festival Monoton"
        },
        {
                "tag": "Merek",
                "title": "Aktivasi Sponsor Kaku & Diabaikan",
                "desc": "Stan sponsor berbentuk tenda kotak putih standar sering dilewati penonton tanpa interaksi.",
                "metric": "Stan Sponsor Dilewati"
        },
        {
                "tag": "Sampah",
                "title": "Masalah Tumpukan Sampah Plastik",
                "desc": "Konser musik konvensional meninggalkan tumpukan berton-ton sampah gelas plastik sekali pakai.",
                "metric": "Sampah Konser Masif"
        }
],
    }),
    createSolutionSlide('creat_music__s4', PALETTES.cyberDark, {
      title: 'Pilar Solusi & Nilai Tambah',
      leadText: 'Pendekatan strategis yang menjawab kebutuhan pengguna secara tuntas',
      pillars: [
        {
                "tag": "Kurasi",
                "title": "Lineup Ekseptional 60 Musisi",
                "desc": "Memadukan legenda musik nusantara, musisi indie tanah air, dan penampil tamu internasional.",
                "highlight": "60 Musisi Ternama"
        },
        {
                "tag": "Imersif",
                "title": "Instalasi Seni Interaktif Khusus",
                "desc": "Setiap area panggung dirancang sebagai pengalaman visual artistik yang instagramable memikat.",
                "highlight": "4 Panggung Tematik"
        },
        {
                "tag": "Hijau",
                "title": "Festival Bebas Sampah (Zero-Waste)",
                "desc": "Penggunaan gelas sewa isi ulang dan stasiun daur ulang sampah terkelola bekerja sama dengan aktivis.",
                "highlight": "Zero-Waste Festival"
        }
],
    }),
    createPipelineSlide('creat_music__s5', PALETTES.cyberDark, {
      title: 'Arsitektur Alur Kerja & Proses',
      leadText: 'Tahapan sistematis dari masukan awal hingga output terverifikasi',
      steps: [
        {
                "step": "1",
                "title": "Aktivasi Booth Kustom",
                "desc": "Merancang zona pengalaman sponsor yang melebur alami dengan tema festival musik.",
                "techBadge": "Custom Booth"
        },
        {
                "step": "2",
                "title": "Integrasi Gelang RFID",
                "desc": "Penonton bertransaksi makanan dan mengikuti undian sponsor hanya dengan tap gelang pintar.",
                "techBadge": "RFID Wristband"
        },
        {
                "step": "3",
                "title": "Sorotan Layar Panggung",
                "desc": "Penayangan video bumper sponsor di layar LED raksasa saat jeda pergantian artis utama.",
                "techBadge": "Mainstage LED"
        },
        {
                "step": "4",
                "title": "Laporan Pasca-Acara Lengkap",
                "desc": "Penyampaian data analitik jangkauan media sosial dan impresi langsung ke brand mitra.",
                "techBadge": "ROI Analytics"
        }
],
    }),
    createMetricsSlide('creat_music__s6', PALETTES.cyberDark, {
      title: 'Pencapaian Kunci & Hasil Pengukuran',
      subtitle: 'Validasi keberhasilan berbasis data kuantitatif',
      metrics: [
        {
                "value": "85,000",
                "label": "Target Kehadiran Penonton",
                "trend": "Tiket Early Bird Habis",
                "desc": "Didominasi generasi muda usia 18-35 tahun dengan daya beli belanja gaya hidup tinggi."
        },
        {
                "value": "120 Juta",
                "label": "Total Impresi Media Sosial",
                "trend": "Tagar Trending No. 1",
                "desc": "Jangkauan publikasi masif melalui kolaborasi dengan 150 pembuat konten gaya hidup terkemuka."
        },
        {
                "value": "4.8x",
                "label": "Estimasi Pengembalian Nilai Merek (Media Value)",
                "trend": "Kemitraan Bernilai Tinggi",
                "desc": "Nilai publisitas media terverifikasi melampaui biaya paket sponsorship yang diinvestasikan."
        }
],
    }),
    createComparisonSlide('creat_music__s7', PALETTES.cyberDark, {
      title: 'Analisis Komparatif Solusi',
      leftTitle: "Sponsorship Konser Musik Konvensional",
      leftBadge: "Metode Lama",
      leftPoints: ["Logo merek hanya dicetak kecil di sudut bawah poster spanduk pinggir jalan.","Hanya diberi ruang tenda kecil di sudut belakang yang jarang dilewati kerumunan penonton.","Tidak ada data analitik terukur mengenai berapa banyak orang yang benar-benar melihat produk."],
      rightTitle: "Kemitraan Irama Nusantara Fest",
      rightBadge: "Solusi Kami",
      rightPoints: ["Merek Anda menjadi bagian dari nama panggung utama yang diabadikan di jutaan video ponsel penonton.","Aktivasi pengalaman imersif yang membuat penonton rela antre untuk mencoba produk Anda.","Laporan analitik lengkap pasca-acara yang merinci impresi dan data prospek pelanggan potensial."],
    }),
    createTimelineSlide('creat_music__s8', PALETTES.cyberDark, {
      title: 'Peta Jalan & Jadwal Eksekusi',
      leadText: 'Rencana kerja bertahap untuk menjaga ketepatan waktu luaran',
      phases: [
        {
                "phase": "Paket Platinum",
                "period": "Utama",
                "title": "Hak Penamaan Panggung Utama",
                "deliverables": "Eksklusivitas kategori industri, stan zona VIP 200m2, dan 100 tiket akses VIP.",
                "status": "Tersedia 1"
        },
        {
                "phase": "Paket Gold",
                "period": "Pendamping",
                "title": "Zona Aktivasi Pengalaman Khusus",
                "deliverables": "Stan interaktif 100m2, penayangan iklan LED layar, dan 50 tiket festival.",
                "status": "Tersedia 3"
        },
        {
                "phase": "Paket Silver",
                "period": "Ritel",
                "title": "Kemitraan Makanan & Minuman Resmi",
                "deliverables": "Hak penjualan eksklusif di area pujasera kuliner dan promosi di media sosial.",
                "status": "Tersedia 5"
        }
],
    }),
    createTeamSlide('creat_music__s9', PALETTES.cyberDark, {
      title: 'Tim Pengembang & Kepemimpinan Proyek',
      subtitle: 'Sinergi keahlian lintas fungsi yang menjamin kualitas eksekusi',
      members: [
        {
                "name": "Reza Rahardian Putra",
                "role": "Festival Director & Promotor",
                "background": "Berpengalaman 12 tahun mempromosikan festival musik tahunan terbesar di Indonesia.",
                "tag": "Direktur Festival"
        },
        {
                "name": "Melati Suryani",
                "role": "Head of Brand Partnerships",
                "background": "Mantan pimpinan kemitraan sponsor merek multinasional di industri hiburan hiburan.",
                "tag": "Kemitraan Sponsor"
        },
        {
                "name": "Dion Permadi",
                "role": "Creative Stage Designer",
                "background": "Perancang panggung spektakuler konser musik internasional dengan tata cahaya magis.",
                "tag": "Desain Panggung"
        }
],
    }),
    createQuoteSlide('creat_music__s10', PALETTES.cyberDark, {
      quote: "Festival ini adalah titik temu paling bertenaga antara budaya, musik, dan generasi muda. Merek Anda tidak hanya hadir, tetapi dirayakan bersama ribuan penonton.",
      author: "Reza Rahardian Putra",
      role: "Festival Director",
      companyOrContext: "Nusantara Fest Entertainment",
      metricHighlight: "Peluang Kemitraan Terbaik",
    }),
    createClosingSlide('creat_music__s11', PALETTES.cyberDark, {
      title: "Mari Rayakan Musik & Kembangkan Merek Anda",
      message: "Amankan paket kemitraan eksklusif untuk merek Anda hari ini sebelum kategori industri Anda diambil oleh kompetitor usaha lainnya.",
      contact: {
        "email": "sponsor@iramanusantara.fest",
        "website": "https://iramanusantara.fest/sponsor"
},
    })
  ],
};
