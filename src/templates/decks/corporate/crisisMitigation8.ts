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

export const crisisMitigation8: TemplateDefinition = {
  id: "corp_crisis_mitigation_8",
  name: "Komunikasi Krisis & Rencana Kontinjensi BCP (8 Slide)",
  category: "slide",
  description: "Format rencana penanganan krisis 8 slide: protokol kesiapsiagaan darurat, struktur war room komunikasi media, langkah perbaikan, dan pemulihan reputasi.",
  icon: "AlertCircle",
  badge: "8 Slide • Manajemen Krisis",
  slides: [
    createCoverSlide('corp_crisis__s1', PALETTES.academicBurgundy, {
      kicker: "Business Continuity & Crisis Response Plan • 2026",
      title: "Protokol Tanggap Darurat & Komunikasi Krisis Perusahaan",
      subtitle: "Pedoman Standar Penanganan Insiden Operasional, Perlindungan Reputasi Publik, dan Kelangsungan Bisnis Tanpa Hambatan",
      author: "Tim Komite Manajemen Krisis Terpadu",
      institutionOrRole: "PT Citra Bahari Nusantara Tbk.",
      badgeText: "8 Slide • Manajemen Krisis",
    }),
    createAgendaSlide('corp_crisis__s2', PALETTES.academicBurgundy, {
      title: 'Struktur Agenda & Pembahasan',
      subtitle: 'Ikhtisar topik utama yang dipaparkan secara berurutan',
      items: [
        { number: '01', title: 'Latar Belakang & Tantangan', desc: 'Identifikasi pokok masalah dan urgensi pemecahan.' },
        { number: '02', title: 'Pilar Solusi & Metodologi', desc: 'Kerangka kerja terintegrasi dan keunggulan teknologi.' },
        { number: '03', title: 'Metrik & Bukti Kinerja', desc: 'Hasil pengujian empiris dan pencapaian terukur.' },
        { number: '04', title: 'Rencana Eksekusi & Penutup', desc: 'Jadwal kerja, kesimpulan, dan tanya jawab.' },
      ],
    }),
    createProblemSlide('corp_crisis__s3', PALETTES.academicBurgundy, {
      title: 'Tantangan Utama & Rumusan Masalah',
      leadText: 'Faktor pembatas efisiensi dan hambatan di lapangan',
      cards: [
        {
                "tag": "Insiden",
                "title": "Gangguan Layanan Sistem Mendadak",
                "desc": "Pemadaman sistem telekomunikasi atau kebocoran data yang memicu kepanikan nasabah.",
                "metric": "Waktu Tanggap Kritis"
        },
        {
                "tag": "Viral",
                "title": "Penyebaran Berita Hoaks di Media Sosial",
                "desc": "Informasi salah yang beredar cepat di Twitter/TikTok sebelum perusahaan memberi klarifikasi.",
                "metric": "Viral dlm 30 Menit"
        },
        {
                "tag": "Regulator",
                "title": "Ancaman Sanksi Pembekuan Izin Operasi",
                "desc": "Keterlambatan penyampaian laporan resmi ke otoritas pemerintah berisiko penalti berat.",
                "metric": "Risiko Denda Izin"
        }
],
    }),
    createSolutionSlide('corp_crisis__s4', PALETTES.academicBurgundy, {
      title: 'Pilar Solusi & Nilai Tambah',
      leadText: 'Pendekatan strategis yang menjawab kebutuhan pengguna secara tuntas',
      pillars: [
        {
                "tag": "War Room",
                "title": "Pusat Komando Terpadu 24/7",
                "desc": "Aktivasi ruang kendali darurat dalam 15 menit pasca-insiden untuk koordinasi lintas direksi.",
                "highlight": "Aktivasi <15 Menit"
        },
        {
                "tag": "Satu Suara",
                "title": "Juru Bicara Resmi Tunggal",
                "desc": "Seluruh pernyataan media dan rilis resmi disalurkan melalui juru bicara terlatih.",
                "highlight": "Pesan Selaras"
        },
        {
                "tag": "Transparan",
                "title": "Pembaruan Berkala Setiap Jam",
                "desc": "Memberikan transparansi langkah penanganan kepada pelanggan dan regulator secara jujur.",
                "highlight": "Komunikasi Terbuka"
        }
],
    }),
    createPipelineSlide('corp_crisis__s5', PALETTES.academicBurgundy, {
      title: 'Arsitektur Alur Kerja & Proses',
      leadText: 'Tahapan sistematis dari masukan awal hingga output terverifikasi',
      steps: [
        {
                "step": "1",
                "title": "Verifikasi Fakta Lapangan",
                "desc": "Mengumpulkan kronologi kejadian akurat dari tim teknis di lokasi sebelum berbicara ke publik.",
                "techBadge": "Fact Gathering"
        },
        {
                "step": "2",
                "title": "Penyusunan Pernyataan Sikap",
                "desc": "Menyiapkan rilis pers dengan empati, permohonan maaf, dan penjelasan langkah perbaikan.",
                "techBadge": "Holding Statement"
        },
        {
                "step": "3",
                "title": "Koordinasi dengan Regulator",
                "desc": "Menghubungi kementerian dan lembaga terkait untuk menyampaikan laporan awal resmi.",
                "techBadge": "Regulator Brief"
        },
        {
                "step": "4",
                "title": "Konferensi Pers Terjadwal",
                "desc": "Menjawab pertanyaan media massa secara terbuka dengan data yang dapat diverifikasi.",
                "techBadge": "Press Briefing"
        }
],
    }),
    createMetricsSlide('corp_crisis__s6', PALETTES.academicBurgundy, {
      title: 'Pencapaian Kunci & Hasil Pengukuran',
      subtitle: 'Validasi keberhasilan berbasis data kuantitatif',
      metrics: [
        {
                "value": "<15 Menit",
                "label": "Waktu Respons Pernyataan Awal",
                "trend": "Standar Emas Krisis",
                "desc": "Mencegah spekulasi liar dengan merilis pernyataan konfirmasi awal secara cepat."
        },
        {
                "value": "100%",
                "label": "Penyelesaian Klaim Kompensasi",
                "trend": "Hak Pelanggan Terlindungi",
                "desc": "Pemberian ganti rugi otomatis kepada seluruh pelanggan yang terdampak gangguan layanan."
        },
        {
                "value": "88%",
                "label": "Pemulihan Sentimen Positif Publik",
                "trend": "Survei Pasca Krisis",
                "desc": "Masyarakat mengapresiasi kejujuran dan tanggung jawab penuh yang ditunjukkan korporasi."
        }
],
    }),
    createComparisonSlide('corp_crisis__s7', PALETTES.academicBurgundy, {
      title: 'Analisis Komparatif Solusi',
      leftTitle: "Kesalahan Klasik (Membisu & Menolak Bersalah)",
      leftBadge: "Metode Lama",
      leftPoints: ["Menghindari wartawan dan mematikan telepon saat krisis terjadi.","Menyalahkan pihak lain atau faktor cuaca tanpa rasa empati kepada korban terdampak.","Memberikan keterangan berbeda-beda antar pejabat perusahaan yang membingungkan publik."],
      rightTitle: "Protokol Kami (Tanggung Jawab & Empati Penuh)",
      rightBadge: "Solusi Kami",
      rightPoints: ["Langsung hadir di hadapan media mengakui insiden dan menyampaikan duka mendalam.","Menjelaskan secara transparan penyebab teknis dan tindakan mitigasi permanen yang diambil.","Memastikan seluruh kompensasi dan hak-hak korban diselesaikan tanpa birokrasi berbelit."],
    }),
    createTimelineSlide('corp_crisis__s8', PALETTES.academicBurgundy, {
      title: 'Peta Jalan & Jadwal Eksekusi',
      leadText: 'Rencana kerja bertahap untuk menjaga ketepatan waktu luaran',
      phases: [
        {
                "phase": "Jam 0 - 2",
                "period": "Tanggap Cepat",
                "title": "Penahanan Dampak & Pernyataan Sikap",
                "deliverables": "Rilis pers holding statement dan penghentian sistem yang bermasalah.",
                "status": "Fase Kritis"
        },
        {
                "phase": "Jam 3 - 24",
                "period": "Investigasi",
                "title": "Penyelidikan Teknis & Konferensi Pers",
                "deliverables": "Pemaparan hasil investigasi awal dan pendampingan korban terdampak.",
                "status": "Transparansi"
        },
        {
                "phase": "Hari 2 - 7",
                "period": "Pemulihan",
                "title": "Penyelesaian Ganti Rugi & Evaluasi",
                "deliverables": "Penyaluran kompensasi dan audit menyeluruh sistem operasional.",
                "status": "Pemulihan"
        }
],
    }),
    createClosingSlide('corp_crisis__s8', PALETTES.academicBurgundy, {
      title: "Kesiapsiagaan Menjaga Kepercayaan Publik",
      message: "Protokol krisis ini wajib dipahami dan disimulasikan secara berkala oleh seluruh jajaran pimpinan cabang di seluruh Indonesia.",
      contact: {
        "email": "crisis-center@citrabahari.co.id",
        "website": "https://citrabahari.co.id/crisis-protocol"
},
    })
  ],
};
