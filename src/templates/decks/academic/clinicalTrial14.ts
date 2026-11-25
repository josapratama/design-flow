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

export const clinicalTrial14: TemplateDefinition = {
  id: "acad_clinical_trial_14",
  name: "Protokol Uji Klinis & Penelitian Medis (14 Slide)",
  category: "slide",
  description: "Format laporan uji klinis 14 slide: metodologi double-blind randomized control trial (RCT), demografi pasien, kurva survival, dan efek samping.",
  icon: "Activity",
  badge: "14 Slide • Medis Klinis",
  slides: [
    createCoverSlide('acad_clinica_s1', PALETTES.academicBurgundy, {
      kicker: "Laporan Hasil Uji Klinis Fase III • Kemenkes RI",
      title: "Efikasi dan Keamanan Terapi Adjuvan Baru pada Pasien Kanker Payudara Metastatik",
      subtitle: "Studi multisenter acak tersamar ganda tersertifikasi Good Clinical Practice (GCP)",
      author: "Tim Peneliti Konsorsium Onkologi Nasional",
      institutionOrRole: "Pusat Kanker Nasional RS Kanker Dharmais",
      badgeText: "14 Slide • Medis Klinis",
    }),
    createAgendaSlide('acad_clinica_s2', PALETTES.academicBurgundy, {
      title: 'Struktur Agenda & Pembahasan',
      subtitle: 'Ikhtisar topik utama yang dipaparkan secara berurutan',
      items: [
        { number: '01', title: 'Latar Belakang & Tantangan', desc: 'Identifikasi pokok masalah dan urgensi pemecahan.' },
        { number: '02', title: 'Pilar Solusi & Metodologi', desc: 'Kerangka kerja terintegrasi dan keunggulan teknologi.' },
        { number: '03', title: 'Metrik & Bukti Kinerja', desc: 'Hasil pengujian empiris dan pencapaian terukur.' },
        { number: '04', title: 'Rencana Eksekusi & Penutup', desc: 'Jadwal kerja, kesimpulan, dan tanya jawab.' },
      ],
    }),
    createProblemSlide('acad_clinica_s3', PALETTES.academicBurgundy, {
      title: 'Tantangan Utama & Rumusan Masalah',
      leadText: 'Faktor pembatas efisiensi dan hambatan di lapangan',
      cards: [
        {
                "tag": "Resistensi",
                "title": "Resistensi Kemoterapi Standar",
                "desc": "48% pasien mengalami kekambuhan akibat mutasi sel tumor yang kebal obat.",
                "metric": "Kekambuhan 48%"
        },
        {
                "tag": "Toksisitas",
                "title": "Efek Samping Berat Kemoterapi",
                "desc": "Toksisitas sumsum tulang memaksa penghentian siklus pengobatan dini pada 22% pasien.",
                "metric": "Drop-out 22%"
        },
        {
                "tag": "Biaya",
                "title": "Obat Impor Sangat Mahal",
                "desc": "Harga terapi target lini pertama impor mencapai Rp 35 Juta per siklus infus.",
                "metric": "Rp 35 Jt/Siklus"
        }
],
    }),
    createSolutionSlide('acad_clinica_s4', PALETTES.academicBurgundy, {
      title: 'Pilar Solusi & Nilai Tambah',
      leadText: 'Pendekatan strategis yang menjawab kebutuhan pengguna secara tuntas',
      pillars: [
        {
                "tag": "Target",
                "title": "Inhibitor Molekuler Selektif",
                "desc": "Menghambat jalur sinyal pertumbuhan tumor tanpa merusak sel tubuh yang sehat.",
                "highlight": "Toksisitas -65%"
        },
        {
                "tag": "Sintesis",
                "title": "Kemandirian Bahan Baku Lokal",
                "desc": "Disintesis menggunakan bahan baku fitofarmaka hayati asli Indonesia.",
                "highlight": "TKDN Bahan 82%"
        },
        {
                "tag": "Survival",
                "title": "Peningkatan Harapan Hidup",
                "desc": "Memperpanjang kesintasan bebas progresi (PFS) rata-rata 14.8 bulan lebih lama.",
                "highlight": "PFS +14.8 Bulan"
        }
],
    }),
    createPipelineSlide('acad_clinica_s5', PALETTES.academicBurgundy, {
      title: 'Arsitektur Alur Kerja & Proses',
      leadText: 'Tahapan sistematis dari masukan awal hingga output terverifikasi',
      steps: [
        {
                "step": "1",
                "title": "Skrining Pasien",
                "desc": "Perekrutan 840 pasien memenuhi kriteria inklusi di 8 rumah sakit rujukan.",
                "techBadge": "N=840 Pasien"
        },
        {
                "step": "2",
                "title": "Randomisasi Acak",
                "desc": "Pembagian rasio 1:1 antara kelompok terapi usulan dan plasebo kontrol.",
                "techBadge": "Double-Blind"
        },
        {
                "step": "3",
                "title": "Pemberian Terapi",
                "desc": "Siklus terapi selama 24 minggu dengan pemantauan biomarker darah rutin.",
                "techBadge": "24 Minggu"
        },
        {
                "step": "4",
                "title": "Analisis Statistik",
                "desc": "Penghitungan hazard ratio dan uji signifikansi kurva Kaplan-Meier.",
                "techBadge": "Kaplan-Meier"
        }
],
    }),
    createMetricsSlide('acad_clinica_s6', PALETTES.academicBurgundy, {
      title: 'Pencapaian Kunci & Hasil Pengukuran',
      subtitle: 'Validasi keberhasilan berbasis data kuantitatif',
      metrics: [
        {
                "value": "74.2%",
                "label": "Tingkat Respon Objektif (ORR)",
                "trend": "+28% vs Standar",
                "desc": "Pengecilan ukuran tumor terverifikasi pemindaian CT scan berkala."
        },
        {
                "value": "18.4 Bln",
                "label": "Median Kesintasan Bebas Kanker",
                "trend": "Signifikan (p<0.001)",
                "desc": "Pasien bertahan hidup tanpa perburukan kondisi jauh lebih lama."
        },
        {
                "value": "<5%",
                "label": "Insiden Efek Samping Tingkat 3/4",
                "trend": "Sangat Ditoleransi",
                "desc": "Mayoritas pasien dapat menjalani aktivitas harian dengan kualitas hidup baik."
        }
],
    }),
    createComparisonSlide('acad_clinica_s7', PALETTES.academicBurgundy, {
      title: 'Analisis Komparatif Solusi',
      leftTitle: "Regimen Standar Kemoterapi",
      leftBadge: "Metode Lama",
      leftPoints: ["Median kelangsungan hidup bebas progresi hanya 8.6 bulan.","Tingkat kerontokan rambut dan mual muntah berat dialami 85% pasien.","Biaya pengobatan tahunan membebani anggaran BPJS Kesehatan."],
      rightTitle: "Regimen Terapi Baru (OncoShield)",
      rightBadge: "Solusi Kami",
      rightPoints: ["Median kelangsungan hidup melonjak hingga 18.4 bulan.","Efek mual dan lemas berkurang drastis sehingga pasien tetap bugar.","Harga produksi lokal 60% lebih terjangkau untuk subsidi nasional."],
    }),
    createTimelineSlide('acad_clinica_s8', PALETTES.academicBurgundy, {
      title: 'Peta Jalan & Jadwal Eksekusi',
      leadText: 'Rencana kerja bertahap untuk menjaga ketepatan waktu luaran',
      phases: [
        {
                "phase": "Fase I",
                "period": "2023",
                "title": "Uji Keamanan Dosis",
                "deliverables": "Penetapan batas dosis aman maksimum pada 30 sukarelawan.",
                "status": "Selesai"
        },
        {
                "phase": "Fase II",
                "period": "2024",
                "title": "Uji Efikasi Awal",
                "deliverables": "Pembuktian pengecilan massa tumor pada 150 pasien.",
                "status": "Selesai"
        },
        {
                "phase": "Fase III",
                "period": "2025-2026",
                "title": "Uji Acak Komparatif",
                "deliverables": "Uji multisenter pada 840 pasien dengan hasil signifikan.",
                "status": "Selesai"
        },
        {
                "phase": "Fase IV",
                "period": "2027+",
                "title": "Izin Edar BPOM & Surveilans",
                "deliverables": "Pendaftaran izin edar resmi dan pemantauan pasca-pemasaran.",
                "status": "Proses Izin"
        }
],
    }),
    createTeamSlide('acad_clinica_s9', PALETTES.academicBurgundy, {
      title: 'Tim Pengembang & Kepemimpinan Proyek',
      subtitle: 'Sinergi keahlian lintas fungsi yang menjamin kualitas eksekusi',
      members: [
        {
                "name": "Dr. dr. Aryo Tejo, Sp.B(K)Onk.",
                "role": "Peneliti Utama (Principal Investigator)",
                "background": "Dokter Konsultan Bedah Onkologi terkemuka dengan 50+ publikasi internasional.",
                "tag": "Ketua Peneliti"
        },
        {
                "name": "Prof. Dr. apt. Endang Susilowati",
                "role": "Pakar Farmakologi Klinis",
                "background": "Ahli farmakokinetik molekuler dan formulasi obat hayati.",
                "tag": "Farmakologi"
        },
        {
                "name": "Dr. Tri Wibowo, M.Kes.",
                "role": "Biostatistisi Medis",
                "background": "Spesialis metodologi uji klinis dan pemodelan statistik kesintasan.",
                "tag": "Statistika Medis"
        }
],
    }),
    createQuoteSlide('acad_clinica_s10', PALETTES.academicBurgundy, {
      quote: "Hasil uji klinis ini membuka babak baru dalam penanganan kanker payudara di tanah air dengan obat hasil riset anak bangsa yang berkelas dunia.",
      author: "Prof. Dr. dr. Soeharto",
      role: "Ketua Dewan Etik Penelitian Medis",
      companyOrContext: "Kementerian Kesehatan Republik Indonesia",
      metricHighlight: "Rekomendasi Fast-Track BPOM",
    }),
    createProblemSlide('acad_clinica_s13', PALETTES.academicBurgundy, {
      title: 'Manajemen Risiko & Mitigasi Kendala',
      leadText: 'Identifikasi potensi risiko dan prosedur antisipasi terstruktur',
      cards: [
        { tag: 'Operasional', title: 'Kesiapan Infrastruktur & Sistem', desc: 'Pemeliharaan berkala dan sistem cadangan otomatis mencegah kegagalan fatal.', metric: 'Uptime 99.9%' },
        { tag: 'Keamanan', title: 'Perlindungan Data & Enkripsi', desc: 'Penerapan standar enkripsi AES-256 dan protokol otentikasi multi-faktor.', metric: 'AES-256 Ready' },
        { tag: 'Adopsi', title: 'Pendampingan Pengguna', desc: 'Modul panduan mandiri dan dukungan pelanggan responsif 24/7.', metric: 'NPS Score 78' },
      ],
    }),
    createClosingSlide('acad_clinica_s14', PALETTES.academicBurgundy, {
      title: "Terima Kasih Kepada Seluruh Pasien & Tenaga Medis",
      message: "Penelitian ini didedikasikan bagi para pejuang kanker di seluruh pelosok negeri. Semoga terapi ini segera dapat diakses luas oleh masyarakat.",
      contact: {
        "email": "clinical-trial@dharmais.go.id",
        "website": "https://kankernasional.go.id"
},
    })
  ],
};
