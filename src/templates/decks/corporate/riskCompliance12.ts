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

export const riskCompliance12: TemplateDefinition = {
  id: "corp_risk_compliance_12",
  name: "Manajemen Risiko & Kepatuhan Regulasi (12 Slide)",
  category: "slide",
  description: "Format presentasi manajemen risiko 12 slide: heat map risiko korporat, indikator KRI, rencana mitigasi kontinjensi, dan kepatuhan audit internal.",
  icon: "Shield",
  badge: "12 Slide • Risiko & Kepatuhan",
  slides: [
    createCoverSlide('corp_risk_co_s1', PALETTES.cleanMinimalDark, {
      kicker: "Enterprise Risk Management Committee Report • 2026",
      title: "Pengawasan Risiko Korporat & Ketahanan Operasional Terpadu",
      subtitle: "Pemetaan Profil Risiko Terkini, Pengujian Skenario Stres (Stress Testing), dan Penguatan Garis Pertahanan Internal",
      author: "Direktorat Kepatuhan & Manajemen Risiko",
      institutionOrRole: "PT Asuransi Sejahtera Utama Tbk.",
      badgeText: "12 Slide • Risiko & Kepatuhan",
    }),
    createAgendaSlide('corp_risk_co_s2', PALETTES.cleanMinimalDark, {
      title: 'Struktur Agenda & Pembahasan',
      subtitle: 'Ikhtisar topik utama yang dipaparkan secara berurutan',
      items: [
        { number: '01', title: 'Latar Belakang & Tantangan', desc: 'Identifikasi pokok masalah dan urgensi pemecahan.' },
        { number: '02', title: 'Pilar Solusi & Metodologi', desc: 'Kerangka kerja terintegrasi dan keunggulan teknologi.' },
        { number: '03', title: 'Metrik & Bukti Kinerja', desc: 'Hasil pengujian empiris dan pencapaian terukur.' },
        { number: '04', title: 'Rencana Eksekusi & Penutup', desc: 'Jadwal kerja, kesimpulan, dan tanya jawab.' },
      ],
    }),
    createProblemSlide('corp_risk_co_s3', PALETTES.cleanMinimalDark, {
      title: 'Tantangan Utama & Rumusan Masalah',
      leadText: 'Faktor pembatas efisiensi dan hambatan di lapangan',
      cards: [
        {
                "tag": "Siber",
                "title": "Peningkatan Serangan Phishing Finansial",
                "desc": "Upaya penerobosan rekening nasabah melalui modus rekayasa sosial naik 45%.",
                "metric": "Serangan +45%"
        },
        {
                "tag": "Investasi",
                "title": "Volatilitas Pasar Obligasi & Bunga",
                "desc": "Fluktuasi yield surat berharga negara memicu potensi penurunan nilai wajar aset.",
                "metric": "Volatilitas Yield"
        },
        {
                "tag": "Fraud",
                "title": "Klaim Asuransi Fiktif Sindikat",
                "desc": "Upaya manipulasi klaim kesehatan palsu dengan kwitansi rumah sakit abal-abal.",
                "metric": "Risiko Klaim Fiktif"
        }
],
    }),
    createSolutionSlide('corp_risk_co_s4', PALETTES.cleanMinimalDark, {
      title: 'Pilar Solusi & Nilai Tambah',
      leadText: 'Pendekatan strategis yang menjawab kebutuhan pengguna secara tuntas',
      pillars: [
        {
                "tag": "AI Defense",
                "title": "Deteksi Kecurangan Berbasis AI",
                "desc": "Menganalisis anomali klaim asuransi menggunakan pembelajaran mesin real-time.",
                "highlight": "Cegah Fraud Rp 45M"
        },
        {
                "tag": "3 Lines",
                "title": "Model Tiga Lini Pertahanan",
                "desc": "Pemisahan tegas wewenang operasional unit bisnis, fungsi kepatuhan, dan audit internal.",
                "highlight": "Struktur Tata Kelola"
        },
        {
                "tag": "BCP",
                "title": "Pusat Data Cadangan Aktif",
                "desc": "Pusat data cadangan otomatis mengambil alih transaksi dalam waktu <15 menit saat insiden.",
                "highlight": "RTO <15 Menit"
        }
],
    }),
    createPipelineSlide('corp_risk_co_s5', PALETTES.cleanMinimalDark, {
      title: 'Arsitektur Alur Kerja & Proses',
      leadText: 'Tahapan sistematis dari masukan awal hingga output terverifikasi',
      steps: [
        {
                "step": "1",
                "title": "Identifikasi Risiko Baru",
                "desc": "Lokakarya triwulanan bersama seluruh kepala divisi untuk mendata risiko baru.",
                "techBadge": "Risk Register"
        },
        {
                "step": "2",
                "title": "Penilaian Dampak & Peluang",
                "desc": "Pengelompokan risiko ke dalam matriks matriks 5x5 dan penentuan toleransi risiko.",
                "techBadge": "Heatmap 5x5"
        },
        {
                "step": "3",
                "title": "Rencana Mitigasi Aksi",
                "desc": "Penugasan risk owner untuk mengeksekusi kontrol pencegahan sebelum batas waktu.",
                "techBadge": "Action Tracker"
        },
        {
                "step": "4",
                "title": "Laporan Dewan Komisaris",
                "desc": "Penyampaian status indikator risiko utama (Key Risk Indicators) ke komite risiko.",
                "techBadge": "Board Reporting"
        }
],
    }),
    createMetricsSlide('corp_risk_co_s6', PALETTES.cleanMinimalDark, {
      title: 'Pencapaian Kunci & Hasil Pengukuran',
      subtitle: 'Validasi keberhasilan berbasis data kuantitatif',
      metrics: [
        {
                "value": "Zero",
                "label": "Insiden Kebocoran Data Nasabah",
                "trend": "Standar ISO 27001",
                "desc": "Seluruh data pribadi nasabah tersimpan dalam brankas terenkripsi dengan audit berkala."
        },
        {
                "value": "280%",
                "label": "Risk-Based Capital (RBC)",
                "trend": "Jauh di Atas Batas OJK",
                "desc": "Ketahanan modal solvabilitas perseroan lebih dari dua kali lipat syarat minimum regulator 120%."
        },
        {
                "value": "100%",
                "label": "Karyawan Lolos Uji Kepatuhan",
                "trend": "Pelatihan Wajib",
                "desc": "Seluruh staf menyelesaikan sertifikasi anti-suap dan perlindungan rahasia data perusahaan."
        }
],
    }),
    createComparisonSlide('corp_risk_co_s7', PALETTES.cleanMinimalDark, {
      title: 'Analisis Komparatif Solusi',
      leftTitle: "Pendekatan Reaktif (Mengatasi Setelah Masalah Muncul)",
      leftBadge: "Metode Lama",
      leftPoints: ["Baru bergerak ketika terjadi kerugian finansial atau teguran sanksi dari regulator.","Saling lempar tanggung jawab antar departemen saat terjadi insiden fraud internal.","Dokumentasi mitigasi hanya formalitas kertas yang tidak diuji coba dalam simulasi."],
      rightTitle: "Pendekatan Proaktif Enterprise Risk Management",
      rightBadge: "Solusi Kami",
      rightPoints: ["Memprediksi potensi krisis dan menyiapkan rencana kontinjensi sebelum risiko terjadi.","Setiap pimpinan unit bertanggung jawab penuh mengamankan lini kerjanya masing-masing.","Simulasi bencana darurat (BCP drill) diuji coba setiap semester untuk memastikan kesiapan sistem."],
    }),
    createTimelineSlide('corp_risk_co_s8', PALETTES.cleanMinimalDark, {
      title: 'Peta Jalan & Jadwal Eksekusi',
      leadText: 'Rencana kerja bertahap untuk menjaga ketepatan waktu luaran',
      phases: [
        {
                "phase": "Q1",
                "period": "Audit",
                "title": "Pemeriksaan Sistem Keamanan Informasi",
                "deliverables": "Penetration testing oleh konsultan independen internasional.",
                "status": "Selesai"
        },
        {
                "phase": "Q2",
                "period": "Stres Test",
                "title": "Simulasi Krisis Likuiditas Keuangan",
                "deliverables": "Uji ketahanan portofolio terhadap skenario krisis ekonomi global terburuk.",
                "status": "Selesai"
        },
        {
                "phase": "Q3",
                "period": "Simulasi BCP",
                "title": "Uji Coba Pemadaman Data Center",
                "deliverables": "Peralihan operasional ke disaster recovery center berjalan sukses dalam 8 menit.",
                "status": "Selesai"
        },
        {
                "phase": "Q4",
                "period": "Pembaruan",
                "title": "Pembaruan Matriks Kebijakan Risiko",
                "deliverables": "Penyelarasan pedoman manajemen risiko dengan regulasi perasuransian OJK terbaru.",
                "status": "Berjalan"
        }
],
    }),
    createTeamSlide('corp_risk_co_s9', PALETTES.cleanMinimalDark, {
      title: 'Tim Pengembang & Kepemimpinan Proyek',
      subtitle: 'Sinergi keahlian lintas fungsi yang menjamin kualitas eksekusi',
      members: [
        {
                "name": "Irwan Setiawan, S.E., CRM",
                "role": "Direktur Manajemen Risiko",
                "background": "20 tahun memimpin manajemen risiko perbankan dan asuransi jiwa nasional.",
                "tag": "Direktur Risiko"
        },
        {
                "name": "Ratna Dewi, CISA",
                "role": "Head of Information Security",
                "background": "Spesialis audit sistem informasi bersertifikasi CISA dan forensik siber.",
                "tag": "Keamanan Siber"
        },
        {
                "name": "Budi Raharjo, S.H.",
                "role": "Chief Compliance Officer",
                "background": "Ahli hukum regulasi keuangan dan hubungan kelembagaan dengan regulator OJK.",
                "tag": "Kepatuhan Hukum"
        }
],
    }),
    createQuoteSlide('corp_risk_co_s10', PALETTES.cleanMinimalDark, {
      quote: "Kunci ketenangan para nasabah kami adalah kepastian bahwa dana masa depan mereka dijaga dengan disiplin manajemen risiko terbaik tanpa kompromi.",
      author: "Irwan Setiawan, CRM",
      role: "Direktur Risiko",
      companyOrContext: "PT Asuransi Sejahtera Utama Tbk.",
      metricHighlight: "RBC 280% Sangat Sehat",
    }),
    createClosingSlide('corp_risk_co_s12', PALETTES.cleanMinimalDark, {
      title: "Menjaga Kepercayaan Publik dengan Integritas",
      message: "Manajemen risiko bukan penghambat bisnis, melainkan rem terbaik yang memungkinkan kendaraan perusahaan melaju kencang dengan aman.",
      contact: {
        "email": "risk@asuransisejahtera.co.id",
        "website": "https://asuransisejahtera.co.id/risk"
},
    })
  ],
};
