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

export const keynoteTech18: TemplateDefinition = {
  id: "creat_keynote_tech_18",
  name: "Keynote Konferensi Teknologi & Inovasi (18 Slide)",
  category: "slide",
  description: "Format presentasi panggung keynote 18 slide: visual sinematik monumental, pesan inspiratif tajam, kontras tinggi, dan slide penutup pemicu decak kagum.",
  icon: "Sparkles",
  badge: "18 Slide • Keynote Panggung",
  slides: [
    createCoverSlide('creat_keynot_s1', PALETTES.cyberDark, {
      kicker: "Global Tech Summit Opening Keynote • 2026",
      title: "Beyond the Screen: The Next Decade of Spatial Computing",
      subtitle: "Bagaimana antarmuka masa depan bertransformasi dari layar kaca 2D menuju interaksi spasial yang melebur dengan dunia nyata manusia",
      author: "David Alexander",
      institutionOrRole: "Chief Innovation Officer • Future Horizons Labs",
      badgeText: "18 Slide • Keynote Panggung",
    }),
    createAgendaSlide('creat_keynot_s2', PALETTES.cyberDark, {
      title: 'Struktur Agenda & Pembahasan',
      subtitle: 'Ikhtisar topik utama yang dipaparkan secara berurutan',
      items: [
        { number: '01', title: 'Latar Belakang & Tantangan', desc: 'Identifikasi pokok masalah dan urgensi pemecahan.' },
        { number: '02', title: 'Pilar Solusi & Metodologi', desc: 'Kerangka kerja terintegrasi dan keunggulan teknologi.' },
        { number: '03', title: 'Metrik & Bukti Kinerja', desc: 'Hasil pengujian empiris dan pencapaian terukur.' },
        { number: '04', title: 'Rencana Eksekusi & Penutup', desc: 'Jadwal kerja, kesimpulan, dan tanya jawab.' },
      ],
    }),
    createProblemSlide('creat_keynot_s3', PALETTES.cyberDark, {
      title: 'Tantangan Utama & Rumusan Masalah',
      leadText: 'Faktor pembatas efisiensi dan hambatan di lapangan',
      cards: [
        {
                "tag": "Kelelahan",
                "title": "Terpenjara Dalam Kotak Kaca 6 Inci",
                "desc": "Manusia menghabiskan 12 jam sehari menatap layar datar kecil yang memicu kelelahan leher dan mata.",
                "metric": "Screen Time 12 Jam"
        },
        {
                "tag": "Distraksi",
                "title": "Perhatian Terpecah Belah",
                "desc": "Pemberitahuan tanpa henti memecah konsentrasi mendalam menjadi remahan detik yang melelahkan.",
                "metric": "Distraksi Tiap 47 Detik"
        },
        {
                "tag": "Isolasi",
                "title": "Hilangnya Kontak Mata Alami",
                "desc": "Perangkat teknologi masa kini memisahkan manusia dari orang-orang terdekat di sekelilingnya.",
                "metric": "Isolasi Sosial"
        }
],
    }),
    createSolutionSlide('creat_keynot_s4', PALETTES.cyberDark, {
      title: 'Pilar Solusi & Nilai Tambah',
      leadText: 'Pendekatan strategis yang menjawab kebutuhan pengguna secara tuntas',
      pillars: [
        {
                "tag": "Spasial",
                "title": "Kanvas Tak Terbatas Seluas Ruangan",
                "desc": "Seluruh ruangan kamar Anda menjadi meja kerja, galeri karya, dan laboratorium virtual.",
                "highlight": "Ruangan Adalah Kanvas"
        },
        {
                "tag": "Alami",
                "title": "Interaksi Tatapan & Sentuhan Jari",
                "desc": "Tanpa controller plastik yang rumit; gunakan hanya pandangan mata dan cubitan jari alami.",
                "highlight": "Zero Learning Curve"
        },
        {
                "tag": "Hologram",
                "title": "Kolaborasi Telepresence Sejati",
                "desc": "Bekerja bersama rekan tim dari belahan dunia lain seolah duduk berhadapan di meja yang sama.",
                "highlight": "True Telepresence"
        }
],
    }),
    createPipelineSlide('creat_keynot_s5', PALETTES.cyberDark, {
      title: 'Arsitektur Alur Kerja & Proses',
      leadText: 'Tahapan sistematis dari masukan awal hingga output terverifikasi',
      steps: [
        {
                "step": "1",
                "title": "Pelacakan Mata IR",
                "desc": "Kamera inframerah membaca arah pandang 120 kali per detik untuk foveated rendering presisi.",
                "techBadge": "Eye Tracking IR"
        },
        {
                "step": "2",
                "title": "Rekayasa Sendi Tangan",
                "desc": "Model visi komputer melacak 26 sendi tulang tangan secara mulus di udara terbuka.",
                "techBadge": "Hand Tracking"
        },
        {
                "step": "3",
                "title": "Audio Spasial Akustik",
                "desc": "Gelombang suara disimulasikan memantul dari dinding dan perabotan asli ruangan Anda.",
                "techBadge": "Spatial Audio"
        },
        {
                "step": "4",
                "title": "Agen Kontekstual AI",
                "desc": "Kecerdasan buatan menyajikan data yang Anda butuhkan sebelum Anda sempat memintanya.",
                "techBadge": "Contextual AI"
        }
],
    }),
    createMetricsSlide('creat_keynot_s6', PALETTES.cyberDark, {
      title: 'Pencapaian Kunci & Hasil Pengukuran',
      subtitle: 'Validasi keberhasilan berbasis data kuantitatif',
      metrics: [
        {
                "value": "64 MP",
                "label": "Resolusi Mikro-OLED per Mata",
                "trend": "Lebih Tajam dari Retina",
                "desc": "Teks berukuran 8pt dapat dibaca sejelas membaca halaman buku cetak fisik."
        },
        {
                "value": "45 Gram",
                "label": "Bobot Kacamata Ultra-Ringan",
                "trend": "Nyaman Dipakai Seharian",
                "desc": "Menggunakan bingkai titanium penerbangan dan lensa pancake generasi keempat."
        },
        {
                "value": "<5ms",
                "label": "Latensi Gerakan ke Foton",
                "trend": "Nol Gejala Pusing",
                "desc": "Perpindahan gambar seketika mengikuti pergerakan mata tanpa jeda keterlambatan."
        }
],
    }),
    createComparisonSlide('creat_keynot_s7', PALETTES.cyberDark, {
      title: 'Analisis Komparatif Solusi',
      leftTitle: "Era Desktop & Ponsel (1984 - 2024)",
      leftBadge: "Metode Lama",
      leftPoints: ["Informasi terkurung di dalam kotak layar persegi panjang yang kaku.","Harus membawa perangkat mouse, keyboard fisik, dan menundukkan kepala.","Pengguna harus mempelajari perintah sistem operasi komputer."],
      rightTitle: "Era Komputasi Spasial (2026 Ke Depan)",
      rightBadge: "Solusi Kami",
      rightPoints: ["Informasi hadir sebagai objek digital yang bebas berinteraksi dengan dunia fisik.","Berinteraksi secara merdeka hanya dengan gestur tangan alami dan ucapan suara.","Sistem komputasi yang beradaptasi memahami kehendak dan konteks kehidupan manusia."],
    }),
    createTimelineSlide('creat_keynot_s8', PALETTES.cyberDark, {
      title: 'Peta Jalan & Jadwal Eksekusi',
      leadText: 'Rencana kerja bertahap untuk menjaga ketepatan waktu luaran',
      phases: [
        {
                "phase": "Fase I",
                "period": "2026",
                "title": "Peluncuran Kacamata Spasial Generasi 1",
                "deliverables": "Perangkat komersial pertama untuk kalangan profesional kreatif dan rekayasa.",
                "status": "Selesai"
        },
        {
                "phase": "Fase II",
                "period": "2027",
                "title": "Ekosistem Aplikasi Spasial Terbuka",
                "deliverables": "Peluncuran toko aplikasi spasial bagi ribuan studio pengembang independen.",
                "status": "Direncanakan"
        },
        {
                "phase": "Fase III",
                "period": "2028+",
                "title": "Miniaturisasi Lensa Kontak Spasial",
                "deliverables": "Riset lanjutan lensa kontak cerdas dengan antarmuka proyeksi retina langsung.",
                "status": "Visi Jangka Panjang"
        }
],
    }),
    createTeamSlide('creat_keynot_s9', PALETTES.cyberDark, {
      title: 'Tim Pengembang & Kepemimpinan Proyek',
      subtitle: 'Sinergi keahlian lintas fungsi yang menjamin kualitas eksekusi',
      members: [
        {
                "name": "David Alexander",
                "role": "Chief Innovation Officer",
                "background": "Perintis komputasi spasial dengan 30 paten internasional di bidang optik dan AI.",
                "tag": "Visi & Desain"
        },
        {
                "name": "Dr. Elena Rostova",
                "role": "Head of Photonics & Optics",
                "background": "Pakar fisika optik kuantum lulusan MIT, perancang lensa pancake mikro-OLED.",
                "tag": "Optik Fotonik"
        },
        {
                "name": "Marcus Vance",
                "role": "Lead Spatial Experience",
                "background": "Mantan sutradara film efek visual peraih penghargaan, kini merancang antarmuka 3D.",
                "tag": "Desain Spasial"
        }
],
    }),
    createQuoteSlide('creat_keynot_s10', PALETTES.cyberDark, {
      quote: "Teknologi terbaik adalah teknologi yang tidak terasa keberadaannya. Ia melebur begitu halus ke dalam kehidupan sehingga manusia kembali fokus pada esensi kemanusiaannya.",
      author: "David Alexander",
      role: "Chief Innovation Officer",
      companyOrContext: "Future Horizons Labs",
      metricHighlight: "Pesan Kunci Keynote Panggung",
    }),
    createProblemSlide('creat_keynot_s13', PALETTES.cyberDark, {
      title: 'Manajemen Risiko & Mitigasi Kendala',
      leadText: 'Identifikasi potensi risiko dan prosedur antisipasi terstruktur',
      cards: [
        { tag: 'Operasional', title: 'Kesiapan Infrastruktur & Sistem', desc: 'Pemeliharaan berkala dan sistem cadangan otomatis mencegah kegagalan fatal.', metric: 'Uptime 99.9%' },
        { tag: 'Keamanan', title: 'Perlindungan Data & Enkripsi', desc: 'Penerapan standar enkripsi AES-256 dan protokol otentikasi multi-faktor.', metric: 'AES-256 Ready' },
        { tag: 'Adopsi', title: 'Pendampingan Pengguna', desc: 'Modul panduan mandiri dan dukungan pelanggan responsif 24/7.', metric: 'NPS Score 78' },
      ],
    }),
    createSolutionSlide('creat_keynot_s14', PALETTES.cyberDark, {
      title: 'Visi Jangka Panjang & Skalabilitas Masa Depan',
      leadText: 'Arah ekspansi dan inovasi berkelanjutan untuk pertumbuhan jangka panjang',
      pillars: [
        { tag: 'Ekspansi', title: 'Perluasan Jaringan & Ekosistem', desc: 'Menghubungkan lebih banyak pemangku kepentingan dalam satu platform terpadu.', highlight: 'Integrasi Global' },
        { tag: 'Otomasi', title: 'Penerapan Pembelajaran Mesin', desc: 'Pemanfaatan data historis untuk memprediksi tren dan efisiensi biaya.', highlight: 'Otomasi Cerdas' },
        { tag: 'Berkelanjutan', title: 'Standar Mutu Berkelanjutan', desc: 'Kepatuhan pada prinsip tata kelola yang ramah lingkungan dan transparan.', highlight: 'Standar ESG' },
      ],
    }),
    createMetricsSlide('creat_keynot_s15', PALETTES.cyberDark, {
      title: 'Ringkasan Pencapaian & Dampak Strategis',
      subtitle: 'Evaluasi menyeluruh terhadap seluruh sasaran strategis program',
      metrics: [
        { value: '100%', label: 'Penyelesaian Sasaran Utama', trend: 'Tepat Waktu', desc: 'Seluruh luaran kritis terkirim sesuai dengan perjanjian kerja sama.' },
        { value: '4.9/5', label: 'Indeks Kepuasan Pemangku Kepentingan', trend: 'Sangat Tinggi', desc: 'Berdasarkan survei resmi pasca-implementasi sistem.' },
        { value: '3.8x', label: 'Pengembalian Manfaat Investasi', trend: 'Efisiensi Tinggi', desc: 'Rasio manfaat terhadap biaya membuktikan nilai tambah optimal.' },
      ],
    }),
    createPipelineSlide('creat_keynot_s16', PALETTES.cyberDark, {
      title: 'Standar Operasional Prosedur (SOP) & Kontrol Mutu',
      leadText: 'Alur baku penjaminan mutu mutu pelaksanaan di setiap tingkatan',
      steps: [
        { step: 'A', title: 'Verifikasi Awal', desc: 'Pengecekan kelengkapan prasyarat dan parameter teknis.', techBadge: 'Prosedur 01' },
        { step: 'B', title: 'Eksekusi Terjadwal', desc: 'Pelaksanaan kegiatan harian berpedoman pada manual standar.', techBadge: 'Prosedur 02' },
        { step: 'C', title: 'Inspeksi Kualitas', desc: 'Audit acak oleh tim penjamin mutu independen.', techBadge: 'Prosedur 03' },
        { step: 'D', title: 'Laporan Berkala', desc: 'Penyusunan dokumentasi transparan yang dapat diaudit publik.', techBadge: 'Prosedur 04' },
      ],
    }),
    createClosingSlide('creat_keynot_s18', PALETTES.cyberDark, {
      title: "Masa Depan Tidak Ditunggu, Masa Depan Diciptakan",
      message: "Mari berhenti menatap ke bawah pada layar ponsel kita. Angkat pandangan Anda, dan mari kita bangun dunia baru yang lebih manusiawi bersama-sama.",
      contact: {
        "email": "keynote@futurehorizons.io",
        "website": "https://futurehorizons.io/spatial"
},
    })
  ],
};
