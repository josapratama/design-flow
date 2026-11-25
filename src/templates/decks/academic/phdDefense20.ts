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

const p = PALETTES.academicBurgundy;

export const phdDefense20: TemplateDefinition = {
  id: "acad_phd_defense_20",
  name: "Disertasi Doktor & Ujian Terbuka Promosi (20 Slide)",
  category: "slide",
  description: "Format 20 slide komprehensif ujian terbuka promosi doktor: pembuktian teorema, kontribusi kebaruan, uji ketahanan, dan luaran paten.",
  icon: "Award",
  badge: "20 Slide • Disertasi",
  slides: [
    createCoverSlide('acad_phd_def_s1', PALETTES.academicBurgundy, {
      kicker: "Ujian Promosi Terbuka Doktor Ilmu Rekayasa",
      title: "Model Optimasi Kriptografi Pasca-Kuantum pada Jaringan Sensor Nirkabel",
      subtitle: "Analisis ketahanan algoritma berbasis kisi (lattice) terhadap serangan kuantum pada mikrokontroler berdaya rendah",
      author: "Promovendus: Dr. Ir. Dimas Setiawan, M.T.",
      institutionOrRole: "Sekolah Teknik Elektro & Informatika • Institut Teknologi Bandung",
      badgeText: "20 Slide • Disertasi",
    }),
    createAgendaSlide('acad_phd_def_s2', PALETTES.academicBurgundy, {
      title: 'Struktur Agenda & Pembahasan',
      subtitle: 'Ikhtisar topik utama yang dipaparkan secara berurutan',
      items: [
        { number: '01', title: 'Latar Belakang & Tantangan', desc: 'Identifikasi pokok masalah dan urgensi pemecahan.' },
        { number: '02', title: 'Pilar Solusi & Metodologi', desc: 'Kerangka kerja terintegrasi dan keunggulan teknologi.' },
        { number: '03', title: 'Metrik & Bukti Kinerja', desc: 'Hasil pengujian empiris dan pencapaian terukur.' },
        { number: '04', title: 'Rencana Eksekusi & Penutup', desc: 'Jadwal kerja, kesimpulan, dan tanya jawab.' },
      ],
    }),
    createProblemSlide('acad_phd_def_s3', PALETTES.academicBurgundy, {
      title: 'Tantangan Utama & Rumusan Masalah',
      leadText: 'Faktor pembatas efisiensi dan hambatan di lapangan',
      cards: [
        {
                "tag": "Ancaman Kuantum",
                "title": "Kerentanan Enkripsi Kunci Publik",
                "desc": "Algoritma Shor pada komputer kuantum akan mematahkan RSA dan ECC.",
                "metric": "Patah dlm <10m"
        },
        {
                "tag": "Keterbatasan IoT",
                "title": "Memori Sensor Sangat Terbatas",
                "desc": "Node mikrokontroler sensor pertanian hanya memiliki RAM 32KB.",
                "metric": "RAM <32KB"
        },
        {
                "tag": "Overhead Jaringan",
                "title": "Ukuran Kunci Standar Terlalu Besar",
                "desc": "Kunci enkripsi kuantum standar memerlukan transmisi bandwidth 12x lebih boros.",
                "metric": "Overhead 12x"
        }
],
    }),
    createSolutionSlide('acad_phd_def_s4', PALETTES.academicBurgundy, {
      title: 'Pilar Solusi & Nilai Tambah',
      leadText: 'Pendekatan strategis yang menjawab kebutuhan pengguna secara tuntas',
      pillars: [
        {
                "tag": "Kisi Aljabar",
                "title": "Lightweight Module-LWE",
                "desc": "Formulasi matematis kisi yang memangkas ukuran kunci publik sebesar 68%.",
                "highlight": "Kunci -68% Lebih Padat"
        },
        {
                "tag": "Akselerasi",
                "title": "Instruksi Mikro NTT Cepat",
                "desc": "Akselerasi transformasi perkalian polinomial pada prosesor ARM Cortex-M.",
                "highlight": "Waktu Enkripsi 1.2ms"
        },
        {
                "tag": "Keamanan Fisik",
                "title": "Constant-Time Implementation",
                "desc": "Kekebalan terhadap serangan analisis konsumsi daya listrik (side-channel).",
                "highlight": "Side-Channel Proof"
        }
],
    }),
    createPipelineSlide('acad_phd_def_s5', PALETTES.academicBurgundy, {
      title: 'Arsitektur Alur Kerja & Proses',
      leadText: 'Tahapan sistematis dari masukan awal hingga output terverifikasi',
      steps: [
        {
                "step": "1",
                "title": "Formulasi Teorema",
                "desc": "Reduksi matematis masalah Learning With Errors ke kisi terpendek berbobot.",
                "techBadge": "Algebraic Lattice"
        },
        {
                "step": "2",
                "title": "Desain Protokol KEM",
                "desc": "Penyusunan mekanisme Key Encapsulation Mechanism ringkas untuk sensor.",
                "techBadge": "KEM Protocol"
        },
        {
                "step": "3",
                "title": "Uji Eksperimen Lapangan",
                "desc": "Penyebaran pada 500 node sensor radio LoRaWAN di perkebunan cerdas.",
                "techBadge": "Hardware Testbed"
        },
        {
                "step": "4",
                "title": "Simulasi Serangan",
                "desc": "Pengujian ketahanan terhadap simulator kuantum berkapasitas ribuan qubit.",
                "techBadge": "Quantum Sim"
        }
],
    }),
    createMetricsSlide('acad_phd_def_s6', PALETTES.academicBurgundy, {
      title: 'Pencapaian Kunci & Hasil Pengukuran',
      subtitle: 'Validasi keberhasilan berbasis data kuantitatif',
      metrics: [
        {
                "value": "1.2ms",
                "label": "Waktu Enkripsi Node",
                "trend": "7x Lebih Cepat",
                "desc": "Dapat berjalan mulus pada frekuensi prosesor mikrokontroler 80 MHz."
        },
        {
                "value": "620 B",
                "label": "Ukuran Kunci Publik",
                "trend": "Terendah di Dunia",
                "desc": "Cukup ditransmisikan dalam 1 paket data radio tanpa fragmentasi."
        },
        {
                "value": "128-bit",
                "label": "Tingkat Keamanan Kuantum",
                "trend": "Standar NIST Level 1",
                "desc": "Tahan terhadap serangan algoritma pemfaktoran komputer kuantum masa depan."
        }
],
    }),
    createComparisonSlide('acad_phd_def_s7', PALETTES.academicBurgundy, {
      title: 'Analisis Komparatif Solusi',
      leftTitle: "Kyber-512 Standar NIST",
      leftBadge: "Metode Lama",
      leftPoints: ["Ukuran ciphertext 768 byte memerlukan 3 paket radio terpisah.","Menguras daya baterai sensor hingga 18% per hari kerja.","Rentan terhadap serangan analisis fluktuasi daya listrik (SPA)."],
      rightTitle: "NanoLattice (Karya Disertasi)",
      rightBadge: "Solusi Kami",
      rightPoints: ["Ukuran ciphertext dipadatkan menjadi 420 byte dalam 1 paket tunggal.","Konsumsi energi terpangkas 74%, memperpanjang usia baterai hingga 3 tahun.","Terbukti tahan uji differential power analysis (DPA) di laboratorium."],
    }),
    createTimelineSlide('acad_phd_def_s8', PALETTES.academicBurgundy, {
      title: 'Peta Jalan & Jadwal Eksekusi',
      leadText: 'Rencana kerja bertahap untuk menjaga ketepatan waktu luaran',
      phases: [
        {
                "phase": "Tahun 1",
                "period": "Riset Dasar",
                "title": "Konstruksi Teori Matematika",
                "deliverables": "Pembuktian matematis batas bawah keamanan kisi aljabar.",
                "status": "Selesai"
        },
        {
                "phase": "Tahun 2",
                "period": "Rekayasa",
                "title": "Pustaka C Embedded Bebas Alokasi",
                "deliverables": "Pustaka open-source tanpa alokasi memori dinamis.",
                "status": "Selesai"
        },
        {
                "phase": "Tahun 3",
                "period": "Validasi",
                "title": "Benchmarking 500 Node Sensor",
                "deliverables": "Pengujian ketahanan operasional 100 hari cuaca ekstrem.",
                "status": "Selesai"
        },
        {
                "phase": "Tahun 4",
                "period": "Publikasi",
                "title": "2 Jurnal IEEE Q1 & Paten Terdaftar",
                "deliverables": "Artikel di IEEE TIFS dan sertifikat paten Kemenkumham RI.",
                "status": "Selesai"
        }
],
    }),
    createTeamSlide('acad_phd_def_s9', PALETTES.academicBurgundy, {
      title: 'Tim Pengembang & Kepemimpinan Proyek',
      subtitle: 'Sinergi keahlian lintas fungsi yang menjamin kualitas eksekusi',
      members: [
        {
                "name": "Prof. Dr. Ir. Antonius Wijaya",
                "role": "Promotor Utama",
                "background": "Guru Besar Kriptografi dan Teori Informasi Berreputasi Internasional.",
                "tag": "Promotor"
        },
        {
                "name": "Dr. Eng. Siti Nurhaliza",
                "role": "Ko-Promotor I",
                "background": "Spesialis Keamanan Siber Perangkat Terbenam dan Arsitektur IoT.",
                "tag": "Ko-Promotor"
        },
        {
                "name": "Prof. Kenji Takahashi, Ph.D.",
                "role": "Penguji Eksternal Tamu",
                "background": "Pakar Keamanan Informasi dari Tokyo Institute of Technology.",
                "tag": "Penguji Luar"
        }
],
    }),
    createQuoteSlide('acad_phd_def_s10', PALETTES.academicBurgundy, {
      quote: "Karya disertasi ini berhasil memecahkan tantangan mendasar keamanan siber kuantum dengan menghadirkan efisiensi luar biasa pada perangkat berdaya rendah.",
      author: "Prof. Kenji Takahashi, Ph.D.",
      role: "Guru Besar Tamu",
      companyOrContext: "Tokyo Institute of Technology",
      metricHighlight: "Predikat Yudisium Summa Cum Laude",
    }),
    createProblemSlide('acad_phd_def_s13', PALETTES.academicBurgundy, {
      title: 'Manajemen Risiko & Mitigasi Kendala',
      leadText: 'Identifikasi potensi risiko dan prosedur antisipasi terstruktur',
      cards: [
        { tag: 'Operasional', title: 'Kesiapan Infrastruktur & Sistem', desc: 'Pemeliharaan berkala dan sistem cadangan otomatis mencegah kegagalan fatal.', metric: 'Uptime 99.9%' },
        { tag: 'Keamanan', title: 'Perlindungan Data & Enkripsi', desc: 'Penerapan standar enkripsi AES-256 dan protokol otentikasi multi-faktor.', metric: 'AES-256 Ready' },
        { tag: 'Adopsi', title: 'Pendampingan Pengguna', desc: 'Modul panduan mandiri dan dukungan pelanggan responsif 24/7.', metric: 'NPS Score 78' },
      ],
    }),
    createSolutionSlide('acad_phd_def_s14', PALETTES.academicBurgundy, {
      title: 'Visi Jangka Panjang & Skalabilitas Masa Depan',
      leadText: 'Arah ekspansi dan inovasi berkelanjutan untuk pertumbuhan jangka panjang',
      pillars: [
        { tag: 'Ekspansi', title: 'Perluasan Jaringan & Ekosistem', desc: 'Menghubungkan lebih banyak pemangku kepentingan dalam satu platform terpadu.', highlight: 'Integrasi Global' },
        { tag: 'Otomasi', title: 'Penerapan Pembelajaran Mesin', desc: 'Pemanfaatan data historis untuk memprediksi tren dan efisiensi biaya.', highlight: 'Otomasi Cerdas' },
        { tag: 'Berkelanjutan', title: 'Standar Mutu Berkelanjutan', desc: 'Kepatuhan pada prinsip tata kelola yang ramah lingkungan dan transparan.', highlight: 'Standar ESG' },
      ],
    }),
    createMetricsSlide('acad_phd_def_s15', PALETTES.academicBurgundy, {
      title: 'Ringkasan Pencapaian & Dampak Strategis',
      subtitle: 'Evaluasi menyeluruh terhadap seluruh sasaran strategis program',
      metrics: [
        { value: '100%', label: 'Penyelesaian Sasaran Utama', trend: 'Tepat Waktu', desc: 'Seluruh luaran kritis terkirim sesuai dengan perjanjian kerja sama.' },
        { value: '4.9/5', label: 'Indeks Kepuasan Pemangku Kepentingan', trend: 'Sangat Tinggi', desc: 'Berdasarkan survei resmi pasca-implementasi sistem.' },
        { value: '3.8x', label: 'Pengembalian Manfaat Investasi', trend: 'Efisiensi Tinggi', desc: 'Rasio manfaat terhadap biaya membuktikan nilai tambah optimal.' },
      ],
    }),
    createPipelineSlide('acad_phd_def_s16', PALETTES.academicBurgundy, {
      title: 'Standar Operasional Prosedur (SOP) & Kontrol Mutu',
      leadText: 'Alur baku penjaminan mutu mutu pelaksanaan di setiap tingkatan',
      steps: [
        { step: 'A', title: 'Verifikasi Awal', desc: 'Pengecekan kelengkapan prasyarat dan parameter teknis.', techBadge: 'Prosedur 01' },
        { step: 'B', title: 'Eksekusi Terjadwal', desc: 'Pelaksanaan kegiatan harian berpedoman pada manual standar.', techBadge: 'Prosedur 02' },
        { step: 'C', title: 'Inspeksi Kualitas', desc: 'Audit acak oleh tim penjamin mutu independen.', techBadge: 'Prosedur 03' },
        { step: 'D', title: 'Laporan Berkala', desc: 'Penyusunan dokumentasi transparan yang dapat diaudit publik.', techBadge: 'Prosedur 04' },
      ],
    }),
    createTimelineSlide('acad_phd_def_s17', PALETTES.academicBurgundy, {
      title: 'Peta Jalan Strategis Multi-Tahun',
      leadText: 'Tahapan pencapaian jangka panjang menuju kepemimpinan industri',
      phases: [
        { phase: 'Tahun 1', period: 'Konsolidasi', title: 'Pondasi & Sistem Inti', deliverables: 'Implementasi arsitektur dasar dan standarisasi proses.', status: 'Selesai' },
        { phase: 'Tahun 2', period: 'Ekspansi', title: 'Peningkatan Skala', deliverables: 'Perluasan cakupan operasional dan kemitraan strategis.', status: 'Berjalan' },
        { phase: 'Tahun 3', period: 'Inovasi', title: 'Diferensiasi Kompetitif', deliverables: 'Peluncuran inovasi generasi baru yang memimpin pasar.', status: 'Direncanakan' },
        { phase: 'Tahun 4', period: 'Keberlanjutan', title: 'Kepemimpinan Global', deliverables: 'Replikasi model ke pasar regional dan internasional.', status: 'Visi Masa Depan' },
      ],
    }),
    createClosingSlide('acad_phd_def_s20', PALETTES.academicBurgundy, {
      title: "Terima Kasih Kepada Dewan Promotor & Tamu Undangan",
      message: "Demikian pemaparan hasil riset disertasi ini. Semoga kontribusi ilmiah ini dapat memperkuat kedaulatan keamanan data nasional.",
      contact: {
        "email": "dimas.setiawan@itb.ac.id",
        "website": "https://nanolattice.id"
},
    })
  ],
};
