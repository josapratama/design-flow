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

const p = PALETTES.cleanMinimalDark;

export const accessibilityAudit10: TemplateDefinition = {
  id: "uiux_accessibility_audit_10",
  name: "Audit Aksesibilitas Web WCAG 2.1 Level AA (10 Slide)",
  category: "uiux",
  description: "Format presentasi audit aksesibilitas digital 10 slide: kepatuhan 4 prinsip POUR, pengujian screen reader NVDA/VoiceOver, navigasi fokus keyboard, dan rencana remediasi.",
  icon: "CheckCircle2",
  badge: "10 Slide • Aksesibilitas Web",
  slides: [
    createCoverSlide('uiux_accessi_s1', PALETTES.cleanMinimalDark, {
      kicker: "Digital Accessibility (A11y) Audit Report • 2026",
      title: "Aksesibilitas Digital untuk Semua: Audit Kepatuhan WCAG 2.1 Level AA",
      subtitle: "Evaluasi Komprehensif Antarmuka Portal Publik untuk Memastikan Kemudahan Akses bagi Penyandang Disabilitas",
      author: "Tim Konsultan Aksesibilitas Digital Inklusif",
      institutionOrRole: "Lembaga Standarisasi Teknologi Inklusif",
      badgeText: "10 Slide • Aksesibilitas Web",
    }),
    createAgendaSlide('uiux_accessi_s2', PALETTES.cleanMinimalDark, {
      title: 'Struktur Agenda & Pembahasan',
      subtitle: 'Ikhtisar topik utama yang dipaparkan secara berurutan',
      items: [
        { number: '01', title: 'Latar Belakang & Tantangan', desc: 'Identifikasi pokok masalah dan urgensi pemecahan.' },
        { number: '02', title: 'Pilar Solusi & Metodologi', desc: 'Kerangka kerja terintegrasi dan keunggulan teknologi.' },
        { number: '03', title: 'Metrik & Bukti Kinerja', desc: 'Hasil pengujian empiris dan pencapaian terukur.' },
        { number: '04', title: 'Rencana Eksekusi & Penutup', desc: 'Jadwal kerja, kesimpulan, dan tanya jawab.' },
      ],
    }),
    createProblemSlide('uiux_accessi_s3', PALETTES.cleanMinimalDark, {
      title: 'Tantangan Utama & Rumusan Masalah',
      leadText: 'Faktor pembatas efisiensi dan hambatan di lapangan',
      cards: [
        {
                "tag": "Visual",
                "title": "Teks Kontras Rendah Sulit Dibaca",
                "desc": "Warna teks abu-abu terang di atas latar putih menyulitkan pengguna lanjut usia.",
                "metric": "Gagal Rasio 4.5:1"
        },
        {
                "tag": "Keyboard",
                "title": "Jebakan Fokus Keyboard (Trap)",
                "desc": "Pengguna tanpa mouse terjebak di dalam jendela dialog pop-up tanpa bisa keluar.",
                "metric": "Keyboard Trap"
        },
        {
                "tag": "Screen Reader",
                "title": "Tombol Ikon Tanpa Label Teks",
                "desc": "Pembaca layar hanya melafalkan kata tombol tanpa menjelaskan fungsi aksi tombol.",
                "metric": "Label Tidak Ada"
        }
],
    }),
    createSolutionSlide('uiux_accessi_s4', PALETTES.cleanMinimalDark, {
      title: 'Pilar Solusi & Nilai Tambah',
      leadText: 'Pendekatan strategis yang menjawab kebutuhan pengguna secara tuntas',
      pillars: [
        {
                "tag": "Perceivable",
                "title": "Dapat Dilihat & Didengar Jelas",
                "desc": "Penyediaan teks alternatif deskriptif untuk setiap gambar dan rasio kontras warna tinggi.",
                "highlight": "Alt Text & Kontras"
        },
        {
                "tag": "Operable",
                "title": "Dapat Dioperasikan Seluruh Perangkat",
                "desc": "Seluruh tautan dan formulir dapat diakses penuh hanya dengan menggunakan tombol keyboard Tab.",
                "highlight": "100% Keyboard Nav"
        },
        {
                "tag": "Robust",
                "title": "Kompatibel dengan Teknologi Asistif",
                "desc": "Penggunaan semantik HTML5 baku dan atribut ARIA yang dikenali pembaca layar.",
                "highlight": "Dukungan NVDA & JAWS"
        }
],
    }),
    createPipelineSlide('uiux_accessi_s5', PALETTES.cleanMinimalDark, {
      title: 'Arsitektur Alur Kerja & Proses',
      leadText: 'Tahapan sistematis dari masukan awal hingga output terverifikasi',
      steps: [
        {
                "step": "1",
                "title": "Pemindaian Otomatis",
                "desc": "Audit kode secara otomatis memakai axe-core untuk menemukan 40% pelanggaran umum.",
                "techBadge": "axe-core CLI"
        },
        {
                "step": "2",
                "title": "Pengujian Manual Keyboard",
                "desc": "Menjelajahi seluruh alur transaksi hanya dengan menggunakan tombol keyboard dan Tab.",
                "techBadge": "Keyboard Only"
        },
        {
                "step": "3",
                "title": "Uji Pembaca Layar",
                "desc": "Mendengarkan pelafalan navigasi menggunakan screen reader NVDA, VoiceOver, dan TalkBack.",
                "techBadge": "Screen Readers"
        },
        {
                "step": "4",
                "title": "Penyusunan Kode Perbaikan",
                "desc": "Menyediakan contoh potongan kode HTML/CSS perbaikan yang langsung siap di-merge.",
                "techBadge": "Remediation PR"
        }
],
    }),
    createMetricsSlide('uiux_accessi_s6', PALETTES.cleanMinimalDark, {
      title: 'Pencapaian Kunci & Hasil Pengukuran',
      subtitle: 'Validasi keberhasilan berbasis data kuantitatif',
      metrics: [
        {
                "value": "100%",
                "label": "Kepatuhan WCAG 2.1 Level AA",
                "trend": "Pasca Remediasi",
                "desc": "Portal resmi telah memenuhi seluruh 50 kriteria keberhasilan standar internasional."
        },
        {
                "value": "2.5 Juta",
                "label": "Masyarakat Disabilitas Terlayani",
                "trend": "Inklusi Penuh",
                "desc": "Memberikan kesetaraan akses layanan publik digital bagi penyandang disabilitas di tanah air."
        },
        {
                "value": "Zero",
                "label": "Risiko Gugatan Hukum Aksesibilitas",
                "trend": "Standar Internasional",
                "desc": "Memenuhi amanat Undang-Undang Penyandang Disabilitas dan konvensi hak asasi PBB."
        }
],
    }),
    createComparisonSlide('uiux_accessi_s7', PALETTES.cleanMinimalDark, {
      title: 'Analisis Komparatif Solusi',
      leftTitle: "Kondisi Sebelum Audit",
      leftBadge: "Metode Lama",
      leftPoints: ["Gambar grafik banner informasi tidak memiliki deskripsi alt text sama sekali.","Indikator fokus garis biru dihilangkan dengan kode CSS outline: none.","Formulir input tidak memiliki tag label resmi sehingga membingungkan pembaca layar."],
      rightTitle: "Kondisi Setelah Perbaikan Selesai",
      rightBadge: "Solusi Kami",
      rightPoints: ["Setiap elemen visual informatif memiliki deskripsi teks alternatif yang jelas.","Indikator fokus keyboard tampak menonjol dan kontras saat pengguna menekan tombol Tab.","Seluruh input formulir terhubung dengan label resmi dan pesan validasi error yang bersuara."],
    }),
    createTimelineSlide('uiux_accessi_s8', PALETTES.cleanMinimalDark, {
      title: 'Peta Jalan & Jadwal Eksekusi',
      leadText: 'Rencana kerja bertahap untuk menjaga ketepatan waktu luaran',
      phases: [
        {
                "phase": "Audit Awal",
                "period": "Minggu 1",
                "title": "Pemindaian & Pengujian Manual",
                "deliverables": "Laporan matriks pelanggaran kriteria WCAG dan daftar isu kritis.",
                "status": "Selesai"
        },
        {
                "phase": "Perbaikan",
                "period": "Minggu 2-3",
                "title": "Remediasi Kode & Perbaikan CSS",
                "deliverables": "Pembaruan komponen tombol, modal dialog, dan kontras warna teks.",
                "status": "Selesai"
        },
        {
                "phase": "Verifikasi",
                "period": "Minggu 4",
                "title": "Uji Coba Bersama Pengguna Netra",
                "deliverables": "Sesi verifikasi langsung bersama perwakilan asosiasi penyandang disabilitas.",
                "status": "Selesai"
        }
],
    }),
    createTeamSlide('uiux_accessi_s9', PALETTES.cleanMinimalDark, {
      title: 'Tim Pengembang & Kepemimpinan Proyek',
      subtitle: 'Sinergi keahlian lintas fungsi yang menjamin kualitas eksekusi',
      members: [
        {
                "name": "Rian Ardiansyah, CPACC",
                "role": "Certified Accessibility Specialist",
                "background": "Pakar standarisasi aksesibilitas internasional bersertifikasi IAAP.",
                "tag": "Auditor Utama"
        },
        {
                "name": "Siti Nurhaliza",
                "role": "Assistive Tech Evaluator",
                "background": "Spesialis pengujian teknologi asistif dan penavigasi screen reader berpengalaman.",
                "tag": "Evaluator"
        },
        {
                "name": "Bambang Trianto",
                "role": "Frontend Remediation Engineer",
                "background": "Ahli HTML semantik, aksesibilitas ARIA, dan performa web ramah pengguna.",
                "tag": "Engineer"
        }
],
    }),
    createQuoteSlide('uiux_accessi_s10', PALETTES.cleanMinimalDark, {
      quote: "Kekuatan web terletak pada universalitasnya. Akses oleh setiap orang tanpa memandang kemampuan fisik atau disabilitas adalah aspek esensial dari hak asasi manusia.",
      author: "Sir Tim Berners-Lee",
      role: "Pencipta World Wide Web",
      companyOrContext: "W3C Consortium",
      metricHighlight: "Amanat Aksesibilitas Web",
    }),
    createClosingSlide('uiux_accessi_s11', PALETTES.cleanMinimalDark, {
      title: "Mewujudkan Dunia Digital yang Inklusif",
      message: "Aksesibilitas bukan proyek sekali selesai, melainkan komitmen berkelanjutan. Jadikan pengujian aksesibilitas bagian tak terpisahkan dari setiap siklus pengembangan produk.",
      contact: {
        "email": "audit@inklusif.org",
        "website": "https://inklusif.org/wcag"
},
    })
  ],
};
