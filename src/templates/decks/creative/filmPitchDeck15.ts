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

export const filmPitchDeck15: TemplateDefinition = {
  id: "creat_film_pitch_deck_15",
  name: "Pitch Deck Film Sinematik & Produksi Serial TV (15 Slide)",
  category: "graphic",
  description: "Format pitch deck perfilman 15 slide: logline, sinopsis cerita, moodboard visual sinematografi, profil karakter tokoh, estimasi anggaran, dan rencana distribusi festival.",
  icon: "Film",
  badge: "15 Slide • Pitch Deck Film",
  slides: [
    createCoverSlide('creat_film_p_s1', PALETTES.cyberDark, {
      kicker: "Feature Film Production Pitch Deck • 2026",
      title: "Kabut Lembah Sunyi: A Neo-Noir Psychological Thriller",
      subtitle: "Kisah Penyelidikan Detektif Menelusuri Misteri Hilangnya Penjaga Danau Kawah Kematian di Tengah Punggung Gunung Berapi Jawa",
      author: "Tim Sutradara & Produser Film",
      institutionOrRole: "Sinema Nusantara Pictures",
      badgeText: "15 Slide • Pitch Deck Film",
    }),
    createAgendaSlide('creat_film_p_s2', PALETTES.cyberDark, {
      title: 'Struktur Agenda & Pembahasan',
      subtitle: 'Ikhtisar topik utama yang dipaparkan secara berurutan',
      items: [
        { number: '01', title: 'Latar Belakang & Tantangan', desc: 'Identifikasi pokok masalah dan urgensi pemecahan.' },
        { number: '02', title: 'Pilar Solusi & Metodologi', desc: 'Kerangka kerja terintegrasi dan keunggulan teknologi.' },
        { number: '03', title: 'Metrik & Bukti Kinerja', desc: 'Hasil pengujian empiris dan pencapaian terukur.' },
        { number: '04', title: 'Rencana Eksekusi & Penutup', desc: 'Jadwal kerja, kesimpulan, dan tanya jawab.' },
      ],
    }),
    createProblemSlide('creat_film_p_s3', PALETTES.cyberDark, {
      title: 'Tantangan Utama & Rumusan Masalah',
      leadText: 'Faktor pembatas efisiensi dan hambatan di lapangan',
      cards: [
        {
                "tag": "Monoton",
                "title": "Kejenuhan Horor Formulaik Murahan",
                "desc": "Pasar bioskop jenuh dengan film horor jumpscare tanpa kedalaman cerita dan estetika.",
                "metric": "Pasar Jenuh"
        },
        {
                "tag": "Naskah",
                "title": "Ketiadaan Thriller Atmosferik Lokal",
                "desc": "Minimnya karya misteri psikologis berlatar mitologi dan lanskap alam nusantara yang kuat.",
                "metric": "Celah Pasar"
        },
        {
                "tag": "Global",
                "title": "Potensi Ekspor Festival Film Dunia",
                "desc": "Festival internasional Cannes dan Sundance mendambakan narasi orisinil bercita rasa lokal kuat.",
                "metric": "Potensi Festival"
        }
],
    }),
    createSolutionSlide('creat_film_p_s4', PALETTES.cyberDark, {
      title: 'Pilar Solusi & Nilai Tambah',
      leadText: 'Pendekatan strategis yang menjawab kebutuhan pengguna secara tuntas',
      pillars: [
        {
                "tag": "Atmosfer",
                "title": "Sinematografi Format Lebar 2.39:1",
                "desc": "Visual kabut belerang dingin, pencahayaan remang alami obor, dan palet warna murung.",
                "highlight": "Visual Sinematik 4K"
        },
        {
                "tag": "Misteri",
                "title": "Plot Twist Berlapis Tanpa Tebak",
                "desc": "Naskah peraih penghargaan lab penulisan skenario yang memikat penonton hingga detik akhir.",
                "highlight": "Skenario Pemenang Lab"
        },
        {
                "tag": "Audio",
                "title": "Tata Suara Musik Gamelan Kontemporer",
                "desc": "Perpaduan bebunyian gamelan perunggu mistis dengan dengungan synthesizer analog modern.",
                "highlight": "Dolby Atmos Sound"
        }
],
    }),
    createPipelineSlide('creat_film_p_s5', PALETTES.cyberDark, {
      title: 'Arsitektur Alur Kerja & Proses',
      leadText: 'Tahapan sistematis dari masukan awal hingga output terverifikasi',
      steps: [
        {
                "step": "1",
                "title": "Pengembangan Skenario",
                "desc": "Penyempurnaan draf final skenario bersama konsultan cerita internasional ternama.",
                "techBadge": "Draft 5 Final"
        },
        {
                "step": "2",
                "title": "Audisi Aktor Utama",
                "desc": "Pemilihan pemeran peraih Piala Citra untuk menghidupkan karakter detektif berkonflik batin.",
                "techBadge": "Lead Casting"
        },
        {
                "step": "3",
                "title": "Produksi Syuting Lapangan",
                "desc": "Jadwal 32 hari syuting di kawasan kawah belerang dan hutan pinus Jawa Timur.",
                "techBadge": "32 Hari Syuting"
        },
        {
                "step": "4",
                "title": "Pasca-Produksi & Grading",
                "desc": "Penyelarasan warna di studio pascaproduksi Bangkok dan tata suara Dolby Atmos.",
                "techBadge": "Post-Production"
        }
],
    }),
    createMetricsSlide('creat_film_p_s6', PALETTES.cyberDark, {
      title: 'Pencapaian Kunci & Hasil Pengukuran',
      subtitle: 'Validasi keberhasilan berbasis data kuantitatif',
      metrics: [
        {
                "value": "Rp 6.5M",
                "label": "Estimasi Anggaran Produksi Total",
                "trend": "Efisiensi Tinggi",
                "desc": "Telah mengamankan 45% pendanaan dari dana hibah festival film Eropa dan investor swasta."
        },
        {
                "value": "1.2 Juta",
                "label": "Target Penonton Bioskop Nasional",
                "trend": "Prospek Box Office",
                "desc": "Didukung kampanye pemasaran digital misteri viral dan penayangan di 300 layar bioskop."
        },
        {
                "value": "A-List",
                "label": "Target Seleksi Festival Dunia",
                "trend": "Rotterdam & Busan",
                "desc": "Masuk dalam seleksi resmi kompetisi festival film internasional sebelum tayang bioskop."
        }
],
    }),
    createComparisonSlide('creat_film_p_s7', PALETTES.cyberDark, {
      title: 'Analisis Komparatif Solusi',
      leftTitle: "Film Komersial Cepat Saji (Fast Production)",
      leftBadge: "Metode Lama",
      leftPoints: ["Naskah ditulis terburu-buru dalam 2 minggu tanpa pendalaman karakter tokoh.","Pencahayaan terang benderang datar menyerupai sinetron televisi harian.","Karakter datar hitam-putih yang tidak memicu empati emosional penonton."],
      rightTitle: "Kabut Lembah Sunyi (Karya Sinema Murni)",
      rightBadge: "Solusi Kami",
      rightPoints: ["Penyusunan naskah riset mendalam selama 18 bulan mengeksplorasi trauma manusia.","Komposisi gambar puitis yang memanfaatkan keindahan alam kawah vulkanik nusantara.","Akting intens memukau yang berpeluang besar memenangkan penghargaan aktor terbaik."],
    }),
    createTimelineSlide('creat_film_p_s8', PALETTES.cyberDark, {
      title: 'Peta Jalan & Jadwal Eksekusi',
      leadText: 'Rencana kerja bertahap untuk menjaga ketepatan waktu luaran',
      phases: [
        {
                "phase": "Pra-Produksi",
                "period": "Bulan 1-3",
                "title": "Pengecekan Lokasi & Latihan Akting",
                "deliverables": "Izin lokasi kawah, pembangunan set gubuk penjaga, dan pembacaan naskah aktor.",
                "status": "Berjalan"
        },
        {
                "phase": "Produksi",
                "period": "Bulan 4-5",
                "title": "Pengambilan Gambar Utama (Shooting)",
                "deliverables": "32 hari syuting kamera Arri Alexa LF dengan lensa anamorfik vintage.",
                "status": "Dipersiapkan"
        },
        {
                "phase": "Pasca",
                "period": "Bulan 6-8",
                "title": "Editing, Musik, & Penataan Warna",
                "deliverables": "Draf film terkunci, rekaman orkestra gamelan, dan mastering DCP bioskop.",
                "status": "Direncanakan"
        }
],
    }),
    createTeamSlide('creat_film_p_s9', PALETTES.cyberDark, {
      title: 'Tim Pengembang & Kepemimpinan Proyek',
      subtitle: 'Sinergi keahlian lintas fungsi yang menjamin kualitas eksekusi',
      members: [
        {
                "name": "Bayu Wicaksono",
                "role": "Sutradara & Penulis Skenario",
                "background": "Alumni Festival Film Busan, sutradara film pendek peraih penghargaan internasional.",
                "tag": "Sutradara"
        },
        {
                "name": "Mira Lesmana Putra",
                "role": "Produser Eksekutif",
                "background": "Produser berpengalaman memproduksi 8 film layar lebar peraih box office nasional.",
                "tag": "Produser"
        },
        {
                "name": "Angga Pratama, I.C.S.",
                "role": "Director of Photography",
                "background": "Sinematografer berbakat dengan gaya pencahayaan alami remang yang puitis.",
                "tag": "Kamera"
        }
],
    }),
    createQuoteSlide('creat_film_p_s10', PALETTES.cyberDark, {
      quote: "Sebuah cerita thriller yang tidak hanya mendebarkan urat nadi penonton, tetapi juga menyelami relung terdalam jiwa manusia yang terluka di tengah kesunyian alam.",
      author: "Bayu Wicaksono",
      role: "Sutradara",
      companyOrContext: "Sinema Nusantara Pictures",
      metricHighlight: "Visi Sutradara Film",
    }),
    createProblemSlide('creat_film_p_s13', PALETTES.cyberDark, {
      title: 'Manajemen Risiko & Mitigasi Kendala',
      leadText: 'Identifikasi potensi risiko dan prosedur antisipasi terstruktur',
      cards: [
        { tag: 'Operasional', title: 'Kesiapan Infrastruktur & Sistem', desc: 'Pemeliharaan berkala dan sistem cadangan otomatis mencegah kegagalan fatal.', metric: 'Uptime 99.9%' },
        { tag: 'Keamanan', title: 'Perlindungan Data & Enkripsi', desc: 'Penerapan standar enkripsi AES-256 dan protokol otentikasi multi-faktor.', metric: 'AES-256 Ready' },
        { tag: 'Adopsi', title: 'Pendampingan Pengguna', desc: 'Modul panduan mandiri dan dukungan pelanggan responsif 24/7.', metric: 'NPS Score 78' },
      ],
    }),
    createSolutionSlide('creat_film_p_s14', PALETTES.cyberDark, {
      title: 'Visi Jangka Panjang & Skalabilitas Masa Depan',
      leadText: 'Arah ekspansi dan inovasi berkelanjutan untuk pertumbuhan jangka panjang',
      pillars: [
        { tag: 'Ekspansi', title: 'Perluasan Jaringan & Ekosistem', desc: 'Menghubungkan lebih banyak pemangku kepentingan dalam satu platform terpadu.', highlight: 'Integrasi Global' },
        { tag: 'Otomasi', title: 'Penerapan Pembelajaran Mesin', desc: 'Pemanfaatan data historis untuk memprediksi tren dan efisiensi biaya.', highlight: 'Otomasi Cerdas' },
        { tag: 'Berkelanjutan', title: 'Standar Mutu Berkelanjutan', desc: 'Kepatuhan pada prinsip tata kelola yang ramah lingkungan dan transparan.', highlight: 'Standar ESG' },
      ],
    }),
    createClosingSlide('creat_film_p_s15', PALETTES.cyberDark, {
      title: "Mari Wujudkan Karya Sinema Abadi Bersama",
      message: "Kami mengundang mitra ko-produser dan investor film untuk menjadi bagian dari perjalanan karya sinema yang akan mengharumkan nama bangsa di panggung dunia.",
      contact: {
        "email": "production@sinemanusantara.id",
        "website": "https://sinemanusantara.id/kabut"
},
    })
  ],
};
