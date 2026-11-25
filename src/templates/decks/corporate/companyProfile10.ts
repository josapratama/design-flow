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

export const companyProfile10: TemplateDefinition = {
  id: "corp_company_profile_10",
  name: "Profil Korporasi & Portofolio Klien Multi-Nasional (10 Slide)",
  category: "slide",
  description: "Format profil perusahaan 10 slide elegan: sejarah perjalanan, jangkauan fasilitas, sertifikasi internasional, dan portofolio mitra klien terkemuka.",
  icon: "Building",
  badge: "10 Slide • Profil Korporasi",
  slides: [
    createCoverSlide('corp_company_s1', PALETTES.editorialLight, {
      kicker: "Official Corporate Profile 2026",
      title: "Mitra Terpercaya Membangun Kemajuan Industri Indonesia",
      subtitle: "Penyedia Solusi Rekayasa Infrastruktur, Pengolahan Energi, dan Manufaktur Presisi Terintegrasi Sejak Tahun 1988",
      author: "Corporate Communications & Public Relations",
      institutionOrRole: "PT Triputra Megah Karya Tbk.",
      badgeText: "10 Slide • Profil Korporasi",
    }),
    createAgendaSlide('corp_company_s2', PALETTES.editorialLight, {
      title: 'Struktur Agenda & Pembahasan',
      subtitle: 'Ikhtisar topik utama yang dipaparkan secara berurutan',
      items: [
        { number: '01', title: 'Latar Belakang & Tantangan', desc: 'Identifikasi pokok masalah dan urgensi pemecahan.' },
        { number: '02', title: 'Pilar Solusi & Metodologi', desc: 'Kerangka kerja terintegrasi dan keunggulan teknologi.' },
        { number: '03', title: 'Metrik & Bukti Kinerja', desc: 'Hasil pengujian empiris dan pencapaian terukur.' },
        { number: '04', title: 'Rencana Eksekusi & Penutup', desc: 'Jadwal kerja, kesimpulan, dan tanya jawab.' },
      ],
    }),
    createProblemSlide('corp_company_s3', PALETTES.editorialLight, {
      title: 'Tantangan Utama & Rumusan Masalah',
      leadText: 'Faktor pembatas efisiensi dan hambatan di lapangan',
      cards: [
        {
                "tag": "Kecepatan",
                "title": "Tuntutan Penyelesaian Proyek Kilat",
                "desc": "Klien korporat memerlukan mitra konstruksi yang mampu menyelesaikan pabrik tanpa keterlambatan.",
                "metric": "Tepat Waktu 99%"
        },
        {
                "tag": "Kualitas",
                "title": "Standar Mutu Rekayasa Ketat",
                "desc": "Proyek industri migas dan petrokimia memerlukan sertifikasi pengelasan dan bejana tekan kelas dunia.",
                "metric": "Standar ASME"
        },
        {
                "tag": "K3",
                "title": "Keselamatan Kerja Tanpa Kompromi",
                "desc": "Pemilik proyek multinasional hanya memilih kontraktor dengan catatan keselamatan nihil kecelakaan.",
                "metric": "Zero Fatality"
        }
],
    }),
    createSolutionSlide('corp_company_s4', PALETTES.editorialLight, {
      title: 'Pilar Solusi & Nilai Tambah',
      leadText: 'Pendekatan strategis yang menjawab kebutuhan pengguna secara tuntas',
      pillars: [
        {
                "tag": "Pengalaman",
                "title": "38 Tahun Rekam Jejak Teruji",
                "desc": "Telah sukses menyelesaikan lebih dari 450 proyek infrastruktur strategis di seluruh nusantara.",
                "highlight": "450+ Proyek Selesai"
        },
        {
                "tag": "Fasilitas",
                "title": "Bengkel Fabrikasi 25 Hektar",
                "desc": "Dilengkapi mesin pemotong laser tercanggih dan derek angkut berat kapasitas 150 ton.",
                "highlight": "Kapasitas 60,000 Ton/Thn"
        },
        {
                "tag": "SDM",
                "title": "2,400 Insinyur & Teknisi Ahli",
                "desc": "Tenaga kerja terdidik bersertifikasi internasional siap ditugaskan di lokasi terpencil.",
                "highlight": "Insinyur Tersertifikasi"
        }
],
    }),
    createPipelineSlide('corp_company_s5', PALETTES.editorialLight, {
      title: 'Arsitektur Alur Kerja & Proses',
      leadText: 'Tahapan sistematis dari masukan awal hingga output terverifikasi',
      steps: [
        {
                "step": "1",
                "title": "Konsultasi Rekayasa (FEED)",
                "desc": "Penyusunan desain teknis awal dan estimasi anggaran proyek secara terperinci.",
                "techBadge": "Front-End Design"
        },
        {
                "step": "2",
                "title": "Pengadaan Komponen Global",
                "desc": "Pengadaan material mutu tinggi dari pabrik baja bersertifikat di seluruh dunia.",
                "techBadge": "Global Sourcing"
        },
        {
                "step": "3",
                "title": "Fabrikasi Presisi",
                "desc": "Pengerjaan komponen modul jembatan dan tangki minyak di fasilitas bengkel tertutup.",
                "techBadge": "Precision Fab"
        },
        {
                "step": "4",
                "title": "Pemasangan di Lapangan",
                "desc": "Ereksi dan pemasangan modul di lokasi proyek dengan standar keselamatan tertinggi.",
                "techBadge": "Site Erection"
        }
],
    }),
    createMetricsSlide('corp_company_s6', PALETTES.editorialLight, {
      title: 'Pencapaian Kunci & Hasil Pengukuran',
      subtitle: 'Validasi keberhasilan berbasis data kuantitatif',
      metrics: [
        {
                "value": "38 Tahun",
                "label": "Pengalaman Dedikasi Industri",
                "trend": "Sejak 1988",
                "desc": "Tumbuh berkembang menjadi mitra strategis pemerintah dan korporasi swasta internasional."
        },
        {
                "value": "450+",
                "label": "Mega Proyek Selesai Sempurna",
                "trend": "100% On-Time Delivery",
                "desc": "Mencakup pembangunan kilang minyak, pabrik semen, jembatan bentang panjang, dan pembangkit listrik."
        },
        {
                "value": "ISO 45001",
                "label": "Standar Manajemen Keselamatan",
                "trend": "Sertifikasi Global",
                "desc": "Mencatatkan 18 juta jam kerja aman tanpa insiden fatal di berbagai proyek berisiko tinggi."
        }
],
    }),
    createComparisonSlide('corp_company_s7', PALETTES.editorialLight, {
      title: 'Analisis Komparatif Solusi',
      leftTitle: "Kontraktor Umum Biasa",
      leftBadge: "Metode Lama",
      leftPoints: ["Menyubkontrakkan pekerjaan utama ke pihak ketiga yang tidak terkontrol mutunya.","Sering mengalami keterlambatan jadwal penyelesaian berakibat klaim denda penalti.","Peralatan konstruksi sewaan yang rentan rusak di tengah pekerjaan kritis."],
      rightTitle: "PT Triputra Megah Karya Tbk.",
      rightBadge: "Solusi Kami",
      rightPoints: ["Memiliki fasilitas pabrikasi dan armada alat berat sendiri secara mandiri.","Jaminan garansi penyelesaian tepat waktu dengan cadangan sumber daya yang kuat.","Didukung insinyur tetap bersertifikasi yang menguasai teknologi pemodelan BIM 3D."],
    }),
    createTimelineSlide('corp_company_s8', PALETTES.editorialLight, {
      title: 'Peta Jalan & Jadwal Eksekusi',
      leadText: 'Rencana kerja bertahap untuk menjaga ketepatan waktu luaran',
      phases: [
        {
                "phase": "1988 - 2000",
                "period": "Pendirian",
                "title": "Pondasi Rekayasa Fabrikasi",
                "deliverables": "Memulai usaha sebagai bengkel fabrikasi tangki baja di Surabaya.",
                "status": "Selesai"
        },
        {
                "phase": "2001 - 2015",
                "period": "Ekspansi",
                "title": "Menembus Sektor Minyak & Gas",
                "deliverables": "Pengerjaan modul lepas pantai untuk klien migas multinasional.",
                "status": "Selesai"
        },
        {
                "phase": "2016 - 2025",
                "period": "Go-Public",
                "title": "Pencatatan Saham di Bursa Efek",
                "deliverables": "Menjadi perusahaan terbuka dengan tata kelola profesional dan neraca kokoh.",
                "status": "Selesai"
        },
        {
                "phase": "2026+",
                "period": "Hijau",
                "title": "Pelopor Konstruksi Energi Bersih",
                "deliverables": "Fokus pada fabrikasi menara turbin angin dan instalasi hidrogen hijau.",
                "status": "Visi Masa Depan"
        }
],
    }),
    createTeamSlide('corp_company_s9', PALETTES.editorialLight, {
      title: 'Tim Pengembang & Kepemimpinan Proyek',
      subtitle: 'Sinergi keahlian lintas fungsi yang menjamin kualitas eksekusi',
      members: [
        {
                "name": "Ir. Soetrisno Hartono",
                "role": "Pendiri & Komisaris Utama",
                "background": "Tokoh panutan industri rekayasa baja dengan pengalaman lebih dari 40 tahun.",
                "tag": "Pendiri"
        },
        {
                "name": "Ir. Michael Hartono, M.B.A.",
                "role": "Direktur Utama",
                "background": "Lulusan Teknik Mesin ITB dan MBA Stanford, memimpin digitalisasi perusahaan.",
                "tag": "Direktur Utama"
        },
        {
                "name": "Drs. Hendro Wibisono",
                "role": "Direktur Operasional Proyek",
                "background": "Berpengalaman mengomandani proyek konstruksi terpencil dari Aceh hingga Papua.",
                "tag": "Operasional"
        }
],
    }),
    createQuoteSlide('corp_company_s10', PALETTES.editorialLight, {
      quote: "Kredibilitas adalah aset termahal kami. Setiap jembatan yang kami bangun dan setiap kilang yang kami rakit adalah bukti nyata atas komitmen kami terhadap kualitas tanpa cela.",
      author: "Ir. Michael Hartono, M.B.A.",
      role: "Direktur Utama",
      companyOrContext: "PT Triputra Megah Karya Tbk.",
      metricHighlight: "Komitmen Kualitas Abadi",
    }),
    createClosingSlide('corp_company_s10', PALETTES.editorialLight, {
      title: "Mari Bangun Proyek Prestisius Anda Bersama Kami",
      message: "Hubungi tim ahli kami untuk mendiskusikan rencana konstruksi industri Anda berikutnya dengan standar rekayasa tertinggi.",
      contact: {
        "email": "info@triputramegah.co.id",
        "website": "https://triputramegah.co.id"
},
    })
  ],
};
