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

export const creativeMasterclass20: TemplateDefinition = {
  id: "creat_masterclass_workshop_20",
  name: "Presentasi Masterclass & Workshop Intensif (20 Slide)",
  category: "slide",
  description: "Format pemaparan masterclass edukasi 20 slide: silabus kurikulum intensif, studi kasus langkah demi langkah, lembar kerja peserta, dan sesi tanya jawab kuratorial.",
  icon: "BookOpen",
  badge: "20 Slide • Masterclass",
  slides: [
    createCoverSlide('creat_master_s1', PALETTES.amberWarmth, {
      kicker: "Intensive Masterclass Series • 2026",
      title: "The Art of Visual Storytelling: Mengubah Gagasan Kompleks Menjadi Narasi Memukau",
      subtitle: "Workshop Praktis 3 Hari Merancang Presentasi yang Menghipnotis Panggung, Memenangkan Pendanaan, dan Menggerakkan Audiens",
      author: "Fajar Nugroho, M.Ds.",
      institutionOrRole: "Akademi Komunikasi Visual Nusantara",
      badgeText: "20 Slide • Masterclass",
    }),
    createAgendaSlide('creat_master_s2', PALETTES.amberWarmth, {
      title: 'Struktur Agenda & Pembahasan',
      subtitle: 'Ikhtisar topik utama yang dipaparkan secara berurutan',
      items: [
        { number: '01', title: 'Latar Belakang & Tantangan', desc: 'Identifikasi pokok masalah dan urgensi pemecahan.' },
        { number: '02', title: 'Pilar Solusi & Metodologi', desc: 'Kerangka kerja terintegrasi dan keunggulan teknologi.' },
        { number: '03', title: 'Metrik & Bukti Kinerja', desc: 'Hasil pengujian empiris dan pencapaian terukur.' },
        { number: '04', title: 'Rencana Eksekusi & Penutup', desc: 'Jadwal kerja, kesimpulan, dan tanya jawab.' },
      ],
    }),
    createProblemSlide('creat_master_s3', PALETTES.amberWarmth, {
      title: 'Tantangan Utama & Rumusan Masalah',
      leadText: 'Faktor pembatas efisiensi dan hambatan di lapangan',
      cards: [
        {
                "tag": "Slide Teks",
                "title": "Tumpukan Paragraf Teks Menjemukan",
                "desc": "Slide dipenuhi kalimat panjang kecil yang membuat audiens sibuk membaca daripada mendengarkan.",
                "metric": "Kelelahan Visual"
        },
        {
                "tag": "Monoton",
                "title": "Gaya Presentasi Monoton & Datar",
                "desc": "Penyampaian tanpa dinamika emosional membuat peserta mengantuk dalam 15 menit pertama.",
                "metric": "Hilang Fokus dlm 15m"
        },
        {
                "tag": "Nol Tindakan",
                "title": "Audiens Lupa Begitu Sesi Berakhir",
                "desc": "Tidak ada pesan kunci yang membekas di benak peserta setelah meninggalkan ruangan seminar.",
                "metric": "Nol Aksi Nyata"
        }
],
    }),
    createSolutionSlide('creat_master_s4', PALETTES.amberWarmth, {
      title: 'Pilar Solusi & Nilai Tambah',
      leadText: 'Pendekatan strategis yang menjawab kebutuhan pengguna secara tuntas',
      pillars: [
        {
                "tag": "Struktur",
                "title": "Busur Dramatis Tiga Babak",
                "desc": "Menyusun alur presentasi layaknya film bioskop: Tantangan -> Perjuangan -> Resolusi Kemenangan.",
                "highlight": "Struktur 3 Babak"
        },
        {
                "tag": "Piksel",
                "title": "Satu Ide Kunci per Lembar Slide",
                "desc": "Membebaskan slide dari kekacauan informasi agar fokus audiens tertuju penuh pada pembicara.",
                "highlight": "Prinsip 1 Ide 1 Slide"
        },
        {
                "tag": "Retorika",
                "title": "Kekuatan Emosional & Humor Cerdas",
                "desc": "Menggunakan metafora visual dan analogi kehidupan sehari-hari yang mudah diingat seumur hidup.",
                "highlight": "Retorika Memikat"
        }
],
    }),
    createPipelineSlide('creat_master_s5', PALETTES.amberWarmth, {
      title: 'Arsitektur Alur Kerja & Proses',
      leadText: 'Tahapan sistematis dari masukan awal hingga output terverifikasi',
      steps: [
        {
                "step": "1",
                "title": "Menemukan Pahlawan Cerita",
                "desc": "Menempatkan audiens sebagai sang pahlawan dan ide Anda sebagai pedang penolongnya.",
                "techBadge": "Hero Journey"
        },
        {
                "step": "2",
                "title": "Penyusunan Papan Cerita",
                "desc": "Menggambar alur emosional di atas kertas sticky notes sebelum membuka piranti lunak slide.",
                "techBadge": "Analog Storyboard"
        },
        {
                "step": "3",
                "title": "Penyederhanaan Visual Radikal",
                "desc": "Menghapus 50% elemen yang tidak perlu dan memperbesar ukuran huruf judul secara dramatis.",
                "techBadge": "Ruthless Editing"
        },
        {
                "step": "4",
                "title": "Latihan Olah Vokal & Panggung",
                "desc": "Mengatur tempo pernapasan, kontak mata, dan jeda hening dramatis di titik-titik krusial.",
                "techBadge": "Stage Presence"
        }
],
    }),
    createMetricsSlide('creat_master_s6', PALETTES.amberWarmth, {
      title: 'Pencapaian Kunci & Hasil Pengukuran',
      subtitle: 'Validasi keberhasilan berbasis data kuantitatif',
      metrics: [
        {
                "value": "1,800+",
                "label": "Alumni Profesional & Eksekutif",
                "trend": "Telah Dilatih",
                "desc": "Meliputi para pendiri startup, direktur korporasi, aktivis sosial, dan dosen universitas."
        },
        {
                "value": "98%",
                "label": "Tingkat Rekomendasi Peserta",
                "trend": "Net Promoter Score 94",
                "desc": "Peserta menilai materi masterclass ini memberikan transformasi nyata dalam karier profesional mereka."
        },
        {
                "value": "$45M+",
                "label": "Total Pendanaan Berhasil Dimenangkan",
                "trend": "Oleh Para Alumni",
                "desc": "Berkat kemampuan mempresentasikan ide secara meyakinkan di hadapan para investor global."
        }
],
    }),
    createComparisonSlide('creat_master_s7', PALETTES.amberWarmth, {
      title: 'Analisis Komparatif Solusi',
      leftTitle: "Presentasi Konvensional (Slide Peluru Bullet Points)",
      leftBadge: "Metode Lama",
      leftPoints: ["Membaca teks dari layar proyektor dengan membelakangi audiens.","Slide penuh diagram rumit dengan ukuran huruf 10pt yang mustahil terbaca dari kursi belakang.","Audiens pulang dengan rasa pusing dan lupa apa pesan utama yang ingin disampaikan."],
      rightTitle: "Presentasi Visual Storytelling (Gaya Masterclass)",
      rightBadge: "Solusi Kami",
      rightPoints: ["Slide bertindak sebagai latar panggung visual yang memperkuat kata-kata pembicara.","Menggunakan foto emosional berdampak tinggi dan angka statistik raksasa yang berbicara.","Audiens terinspirasi, tergerak emosinya, dan siap mengambil tindakan nyata pasca sesi berakhir."],
    }),
    createTimelineSlide('creat_master_s8', PALETTES.amberWarmth, {
      title: 'Peta Jalan & Jadwal Eksekusi',
      leadText: 'Rencana kerja bertahap untuk menjaga ketepatan waktu luaran',
      phases: [
        {
                "phase": "Hari 1",
                "period": "Pondasi",
                "title": "Psikologi Narasi & Busur Cerita",
                "deliverables": "Menyusun kerangka naskah presentasi 10 menit menggunakan kanvas cerita.",
                "status": "Selesai"
        },
        {
                "phase": "Hari 2",
                "period": "Desain",
                "title": "Master Desain Visual & Tipografi",
                "deliverables": "Merombak slide lama menjadi tata letak visual modern berkelas panggung dunia.",
                "status": "Selesai"
        },
        {
                "phase": "Hari 3",
                "period": "Panggung",
                "title": "Simulasi Panggung & Evaluasi Langsung",
                "deliverables": "Maju ke panggung di hadapan panel ahli dan menerima rekaman kritik konstruktif.",
                "status": "Selesai"
        }
],
    }),
    createTeamSlide('creat_master_s9', PALETTES.amberWarmth, {
      title: 'Tim Pengembang & Kepemimpinan Proyek',
      subtitle: 'Sinergi keahlian lintas fungsi yang menjamin kualitas eksekusi',
      members: [
        {
                "name": "Fajar Nugroho, M.Ds.",
                "role": "Masterclass Lead Instructor",
                "background": "Pelatih presentasi eksekutif dan pembicara TEDx dengan pengalaman melatih 15 tahun.",
                "tag": "Instruktur Utama"
        },
        {
                "name": "Ratu Permatasari",
                "role": "Visual Design Coach",
                "background": "Spesialis tipografi panggung dan perancangan grafis komunikasi informasi publik.",
                "tag": "Pelatih Desain"
        },
        {
                "name": "Bagas Wicaksana",
                "role": "Speech & Stage Coach",
                "background": "Aktor teater profesional dan pelatih olah vokal pembicara publik terkemuka.",
                "tag": "Pelatih Panggung"
        }
],
    }),
    createQuoteSlide('creat_master_s10', PALETTES.amberWarmth, {
      quote: "Slide Anda bukanlah dokumen laporan yang dicetak di layar. Slide Anda adalah karya seni visual yang bertugas membuka hati audiens agar pikiran mereka siap menerima ide Anda.",
      author: "Fajar Nugroho, M.Ds.",
      role: "Masterclass Lead Instructor",
      companyOrContext: "Akademi Komunikasi Visual Nusantara",
      metricHighlight: "Kunci Presentasi Menghipnotis",
    }),
    createProblemSlide('creat_master_s13', PALETTES.amberWarmth, {
      title: 'Manajemen Risiko & Mitigasi Kendala',
      leadText: 'Identifikasi potensi risiko dan prosedur antisipasi terstruktur',
      cards: [
        { tag: 'Operasional', title: 'Kesiapan Infrastruktur & Sistem', desc: 'Pemeliharaan berkala dan sistem cadangan otomatis mencegah kegagalan fatal.', metric: 'Uptime 99.9%' },
        { tag: 'Keamanan', title: 'Perlindungan Data & Enkripsi', desc: 'Penerapan standar enkripsi AES-256 dan protokol otentikasi multi-faktor.', metric: 'AES-256 Ready' },
        { tag: 'Adopsi', title: 'Pendampingan Pengguna', desc: 'Modul panduan mandiri dan dukungan pelanggan responsif 24/7.', metric: 'NPS Score 78' },
      ],
    }),
    createSolutionSlide('creat_master_s14', PALETTES.amberWarmth, {
      title: 'Visi Jangka Panjang & Skalabilitas Masa Depan',
      leadText: 'Arah ekspansi dan inovasi berkelanjutan untuk pertumbuhan jangka panjang',
      pillars: [
        { tag: 'Ekspansi', title: 'Perluasan Jaringan & Ekosistem', desc: 'Menghubungkan lebih banyak pemangku kepentingan dalam satu platform terpadu.', highlight: 'Integrasi Global' },
        { tag: 'Otomasi', title: 'Penerapan Pembelajaran Mesin', desc: 'Pemanfaatan data historis untuk memprediksi tren dan efisiensi biaya.', highlight: 'Otomasi Cerdas' },
        { tag: 'Berkelanjutan', title: 'Standar Mutu Berkelanjutan', desc: 'Kepatuhan pada prinsip tata kelola yang ramah lingkungan dan transparan.', highlight: 'Standar ESG' },
      ],
    }),
    createMetricsSlide('creat_master_s15', PALETTES.amberWarmth, {
      title: 'Ringkasan Pencapaian & Dampak Strategis',
      subtitle: 'Evaluasi menyeluruh terhadap seluruh sasaran strategis program',
      metrics: [
        { value: '100%', label: 'Penyelesaian Sasaran Utama', trend: 'Tepat Waktu', desc: 'Seluruh luaran kritis terkirim sesuai dengan perjanjian kerja sama.' },
        { value: '4.9/5', label: 'Indeks Kepuasan Pemangku Kepentingan', trend: 'Sangat Tinggi', desc: 'Berdasarkan survei resmi pasca-implementasi sistem.' },
        { value: '3.8x', label: 'Pengembalian Manfaat Investasi', trend: 'Efisiensi Tinggi', desc: 'Rasio manfaat terhadap biaya membuktikan nilai tambah optimal.' },
      ],
    }),
    createPipelineSlide('creat_master_s16', PALETTES.amberWarmth, {
      title: 'Standar Operasional Prosedur (SOP) & Kontrol Mutu',
      leadText: 'Alur baku penjaminan mutu mutu pelaksanaan di setiap tingkatan',
      steps: [
        { step: 'A', title: 'Verifikasi Awal', desc: 'Pengecekan kelengkapan prasyarat dan parameter teknis.', techBadge: 'Prosedur 01' },
        { step: 'B', title: 'Eksekusi Terjadwal', desc: 'Pelaksanaan kegiatan harian berpedoman pada manual standar.', techBadge: 'Prosedur 02' },
        { step: 'C', title: 'Inspeksi Kualitas', desc: 'Audit acak oleh tim penjamin mutu independen.', techBadge: 'Prosedur 03' },
        { step: 'D', title: 'Laporan Berkala', desc: 'Penyusunan dokumentasi transparan yang dapat diaudit publik.', techBadge: 'Prosedur 04' },
      ],
    }),
    createTimelineSlide('creat_master_s17', PALETTES.amberWarmth, {
      title: 'Peta Jalan Strategis Multi-Tahun',
      leadText: 'Tahapan pencapaian jangka panjang menuju kepemimpinan industri',
      phases: [
        { phase: 'Tahun 1', period: 'Konsolidasi', title: 'Pondasi & Sistem Inti', deliverables: 'Implementasi arsitektur dasar dan standarisasi proses.', status: 'Selesai' },
        { phase: 'Tahun 2', period: 'Ekspansi', title: 'Peningkatan Skala', deliverables: 'Perluasan cakupan operasional dan kemitraan strategis.', status: 'Berjalan' },
        { phase: 'Tahun 3', period: 'Inovasi', title: 'Diferensiasi Kompetitif', deliverables: 'Peluncuran inovasi generasi baru yang memimpin pasar.', status: 'Direncanakan' },
        { phase: 'Tahun 4', period: 'Keberlanjutan', title: 'Kepemimpinan Global', deliverables: 'Replikasi model ke pasar regional dan internasional.', status: 'Visi Masa Depan' },
      ],
    }),
    createClosingSlide('creat_master_s20', PALETTES.amberWarmth, {
      title: "Selamat Berkarya & Kuasai Panggung Anda!",
      message: "Ingatlah bahwa ide paling brilian di dunia tidak akan pernah terwujud jika Anda tidak mampu menceritakannya dengan cara yang membuat orang lain peduli.",
      contact: {
        "email": "masterclass@ceritavisual.id",
        "website": "https://ceritavisual.id/masterclass"
},
    })
  ],
};
