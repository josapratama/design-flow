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

const p = PALETTES.editorialLight;

export const lectureSeries12: TemplateDefinition = {
  id: "acad_lecture_series_12",
  name: "Materi Kuliah & Modul Pembelajaran Interaktif (12 Slide)",
  category: "slide",
  description: "Template 12 slide untuk materi dosen dan dosen tamu: konsep kunci, analogi visual, studi kasus industri, dan sesi diskusi interaktif.",
  icon: "GraduationCap",
  badge: "12 Slide • Modul Kuliah",
  slides: [
    createCoverSlide('acad_lecture_s1', PALETTES.editorialLight, {
      kicker: "Mata Kuliah: Sistem Terdistribusi • Pertemuan 07",
      title: "Konsensus Terdistribusi: Memahami Algoritma Raft",
      subtitle: "Bagaimana ratusan server di seluruh dunia menyepakati satu kebenaran data tanpa single point of failure",
      author: "Bambang Kusuma, Ph.D.",
      institutionOrRole: "Departemen Ilmu Komputer • Fakultas Sains & Teknologi",
      badgeText: "12 Slide • Modul Kuliah",
    }),
    createAgendaSlide('acad_lecture_s2', PALETTES.editorialLight, {
      title: 'Struktur Agenda & Pembahasan',
      subtitle: 'Ikhtisar topik utama yang dipaparkan secara berurutan',
      items: [
        { number: '01', title: 'Latar Belakang & Tantangan', desc: 'Identifikasi pokok masalah dan urgensi pemecahan.' },
        { number: '02', title: 'Pilar Solusi & Metodologi', desc: 'Kerangka kerja terintegrasi dan keunggulan teknologi.' },
        { number: '03', title: 'Metrik & Bukti Kinerja', desc: 'Hasil pengujian empiris dan pencapaian terukur.' },
        { number: '04', title: 'Rencana Eksekusi & Penutup', desc: 'Jadwal kerja, kesimpulan, dan tanya jawab.' },
      ],
    }),
    createProblemSlide('acad_lecture_s3', PALETTES.editorialLight, {
      title: 'Tantangan Utama & Rumusan Masalah',
      leadText: 'Faktor pembatas efisiensi dan hambatan di lapangan',
      cards: [
        {
                "tag": "Partisi",
                "title": "Kerusakan Kabel Jaringan",
                "desc": "Kabel serat optik bawah laut putus memisahkan cluster server menjadi dua kubu.",
                "metric": "Network Partition"
        },
        {
                "tag": "Split-Brain",
                "title": "Dua Pemimpin Bersamaan",
                "desc": "Dua server sama-sama merasa menjadi ketua dan menerima transaksi ganda.",
                "metric": "Duplikasi Saldo"
        },
        {
                "tag": "Abstraksi",
                "title": "Paxos Terlalu Rumit Dipahami",
                "desc": "Algoritma Paxos klasik sangat sulit diimplementasikan tanpa celah fatal.",
                "metric": "Tinggi Risiko Bug"
        }
],
    }),
    createSolutionSlide('acad_lecture_s4', PALETTES.editorialLight, {
      title: 'Pilar Solusi & Nilai Tambah',
      leadText: 'Pendekatan strategis yang menjawab kebutuhan pengguna secara tuntas',
      pillars: [
        {
                "tag": "Dekomposisi",
                "title": "3 Sub-Masalah Terpisah",
                "desc": "Raft membagi konsensus menjadi: Pemilihan Pemimpin, Replikasi Catatan, dan Keamanan.",
                "highlight": "Mudah Dipahami"
        },
        {
                "tag": "Kuorum",
                "title": "Mayoritas Sederhana (N/2 + 1)",
                "desc": "Sebuah perubahan data sah jika telah disetujui lebih dari separuh jumlah server.",
                "highlight": "Toleransi N/2 Mati"
        },
        {
                "tag": "Invarian",
                "title": "Log Matching Property",
                "desc": "Jaminan bahwa catatan transaksi pada index yang sama selalu identik.",
                "highlight": "Strict Consistency"
        }
],
    }),
    createPipelineSlide('acad_lecture_s5', PALETTES.editorialLight, {
      title: 'Arsitektur Alur Kerja & Proses',
      leadText: 'Tahapan sistematis dari masukan awal hingga output terverifikasi',
      steps: [
        {
                "step": "1",
                "title": "Detak Jantung (Heartbeat)",
                "desc": "Node pengikut (Follower) rutin mendengarkan pesan dari Pemimpin (Leader).",
                "techBadge": "150-300ms Timer"
        },
        {
                "step": "2",
                "title": "Pemilihan Pemimpin",
                "desc": "Jika Leader padam, Follower berubah status menjadi Kandidat dan meminta suara.",
                "techBadge": "Vote Request"
        },
        {
                "step": "3",
                "title": "Penyebaran Catatan",
                "desc": "Leader baru menerima instruksi dari klien dan menyebarkannya ke seluruh server.",
                "techBadge": "AppendEntries"
        },
        {
                "step": "4",
                "title": "Eksekusi Transaksi",
                "desc": "Setelah mayoritas menyimpan catatan, perubahan resmi diterapkan ke database.",
                "techBadge": "Commit State"
        }
],
    }),
    createMetricsSlide('acad_lecture_s6', PALETTES.editorialLight, {
      title: 'Pencapaian Kunci & Hasil Pengukuran',
      subtitle: 'Validasi keberhasilan berbasis data kuantitatif',
      metrics: [
        {
                "value": "3 / 5",
                "label": "Toleransi Kerusakan Server",
                "trend": "Cluster Tetap Jalan",
                "desc": "Bahkan jika 2 dari 5 server terbakar, transaksi perbankan tetap aman dan lancar."
        },
        {
                "value": "<50ms",
                "label": "Waktu Suksesi Pemimpin Baru",
                "trend": "Seketika",
                "desc": "Perpindahan ketua baru terjadi begitu cepat tanpa memutus sesi pengguna aplikasi."
        },
        {
                "value": "100%",
                "label": "Jaminan Keutuhan Data",
                "trend": "Zero Data Loss",
                "desc": "Tidak ada transaksi yang hilang atau bertabrakan dalam kondisi apapun."
        }
],
    }),
    createComparisonSlide('acad_lecture_s7', PALETTES.editorialLight, {
      title: 'Analisis Komparatif Solusi',
      leftTitle: "Paxos Klasik (Leslie Lamport)",
      leftBadge: "Metode Lama",
      leftPoints: ["Sangat teoretis dan tidak memiliki konsep peran pemimpin eksplisit.","Hampir tidak ada dua implementasi komersial Paxos yang sama persis.","Sulit diajarkan kepada mahasiswa sarjana tanpa memicu kebingungan."],
      rightTitle: "Raft (Ongaro & Ousterhout)",
      rightBadge: "Solusi Kami",
      rightPoints: ["Memiliki alur status formal yang jelas: Follower -> Candidate -> Leader.","Dapat ditulis dalam sekitar 500 baris kode bersih yang mudah diuji.","Dipakai sebagai fondasi cloud modern: etcd, Kubernetes, dan Docker Swarm."],
    }),
    createTimelineSlide('acad_lecture_s8', PALETTES.editorialLight, {
      title: 'Peta Jalan & Jadwal Eksekusi',
      leadText: 'Rencana kerja bertahap untuk menjaga ketepatan waktu luaran',
      phases: [
        {
                "phase": "Bagian 1",
                "period": "20 Menit",
                "title": "Pengantar Masalah Konsensus",
                "deliverables": "Analogi para jenderal Bizantium dan bahaya split-brain.",
                "status": "Selesai"
        },
        {
                "phase": "Bagian 2",
                "period": "35 Menit",
                "title": "Pembedahan Alur Algoritma Raft",
                "deliverables": "Simulasi interaktif perpindahan pesan AppendEntries.",
                "status": "Inti Materi"
        },
        {
                "phase": "Bagian 3",
                "period": "25 Menit",
                "title": "Studi Kasus Kubernetes etcd",
                "deliverables": "Bagaimana cluster K8s menyimpan state ribuan kontainer.",
                "status": "Aplikasi Nyata"
        },
        {
                "phase": "Bagian 4",
                "period": "15 Menit",
                "title": "Tanya Jawab & Kuis Kelas",
                "deliverables": "Pemecahan studi kasus partisi jaringan 3 node vs 2 node.",
                "status": "Diskusi"
        }
],
    }),
    createTeamSlide('acad_lecture_s9', PALETTES.editorialLight, {
      title: 'Tim Pengembang & Kepemimpinan Proyek',
      subtitle: 'Sinergi keahlian lintas fungsi yang menjamin kualitas eksekusi',
      members: [
        {
                "name": "Bambang Kusuma, Ph.D.",
                "role": "Dosen Pengampu Mata Kuliah",
                "background": "Riset komputasi awan dan sistem database terdistribusi skala tinggi.",
                "tag": "Dosen Utama"
        },
        {
                "name": "Aditya Pratama, S.Kom.",
                "role": "Asisten Laboratorium",
                "background": "Membimbing praktikum pemrograman jaringan terdistribusi bahasa Go.",
                "tag": "Asisten Lab"
        },
        {
                "name": "Nadia Safitri, S.Kom.",
                "role": "Koordinator Penilaian Tugas",
                "background": "Penanggung jawab evaluasi tugas besar simulasi cluster server.",
                "tag": "Korektor"
        }
],
    }),
    createQuoteSlide('acad_lecture_s10', PALETTES.editorialLight, {
      quote: "Pondasi internet modern bukanlah server berharga miliaran rupiah, melainkan algoritma cerdas yang membuat server murah bekerja bersama secara sempurna.",
      author: "Prof. John Ousterhout",
      role: "Pencipta Algoritma Raft",
      companyOrContext: "Stanford University",
      metricHighlight: "Prinsip Rekayasa Perangkat Lunak",
    }),
    createClosingSlide('acad_lecture_s12', PALETTES.editorialLight, {
      title: "Tugas Praktikum & Bacaan Minggu Depan",
      message: "Unduh starter code simulasi di Google Classroom dan selesaikan tantangan penanganan partisi jaringan sebelum pertemuan berikutnya.",
      contact: {
        "email": "bambang.kusuma@univ.ac.id",
        "website": "https://cs.univ.ac.id/distributed-systems"
},
    })
  ],
};
