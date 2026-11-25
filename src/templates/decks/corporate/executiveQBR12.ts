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

const p = PALETTES.corporateNavy;

export const executiveQBR12: TemplateDefinition = {
  id: "corp_executive_qbr_12",
  name: "Quarterly Business Review (QBR) & Target Kinerja (12 Slide)",
  category: "slide",
  description: "Format presentasi review triwulanan eksekutif 12 slide: perbandingan realisasi vs RKAP, analisis variansi biaya, dan komitmen target kuartal penutup.",
  icon: "PieChart",
  badge: "12 Slide • QBR Eksekutif",
  slides: [
    createCoverSlide('corp_executi_s1', PALETTES.corporateNavy, {
      kicker: "Quarterly Business Review • Q3 2026",
      title: "Evaluasi Kinerja Triwulan III & Akselerasi Target Penutupan Tahun",
      subtitle: "Realisasi Target Finansial, Utilisasi Lini Produksi, dan Rencana Aksi Mengunci Pencapaian RKAP",
      author: "Tim Perencanaan Strategis & Keuangan",
      institutionOrRole: "PT Cahaya Abadi Industri Tbk.",
      badgeText: "12 Slide • QBR Eksekutif",
    }),
    createAgendaSlide('corp_executi_s2', PALETTES.corporateNavy, {
      title: 'Struktur Agenda & Pembahasan',
      subtitle: 'Ikhtisar topik utama yang dipaparkan secara berurutan',
      items: [
        { number: '01', title: 'Latar Belakang & Tantangan', desc: 'Identifikasi pokok masalah dan urgensi pemecahan.' },
        { number: '02', title: 'Pilar Solusi & Metodologi', desc: 'Kerangka kerja terintegrasi dan keunggulan teknologi.' },
        { number: '03', title: 'Metrik & Bukti Kinerja', desc: 'Hasil pengujian empiris dan pencapaian terukur.' },
        { number: '04', title: 'Rencana Eksekusi & Penutup', desc: 'Jadwal kerja, kesimpulan, dan tanya jawab.' },
      ],
    }),
    createProblemSlide('corp_executi_s3', PALETTES.corporateNavy, {
      title: 'Tantangan Utama & Rumusan Masalah',
      leadText: 'Faktor pembatas efisiensi dan hambatan di lapangan',
      cards: [
        {
                "tag": "Energi",
                "title": "Kenaikan Tarif Dasar Listrik Industri",
                "desc": "Beban energi naik 8.2% menekan marjin laba kotor di pabrik Jawa Barat.",
                "metric": "Listrik +8.2%"
        },
        {
                "tag": "Waktu Tunggu",
                "title": "Keterlambatan Suku Cadang Mesin",
                "desc": "Waktu pengiriman suku cadang dari Eropa molor dari 14 hari menjadi 22 hari.",
                "metric": "Lead Time 22 Hari"
        },
        {
                "tag": "Kapasitas",
                "title": "Pelatihan Ulang Operator Mesin Baru",
                "desc": "35% teknisi memerlukan sertifikasi ulang untuk mengoperasikan lini CNC baru.",
                "metric": "35% Butuh Training"
        }
],
    }),
    createSolutionSlide('corp_executi_s4', PALETTES.corporateNavy, {
      title: 'Pilar Solusi & Nilai Tambah',
      leadText: 'Pendekatan strategis yang menjawab kebutuhan pengguna secara tuntas',
      pillars: [
        {
                "tag": "Konservasi",
                "title": "Program Audit Efisiensi Energi",
                "desc": "Penggantian motor kompresor inverter dan deteksi kebocoran pipa udara bertekanan.",
                "highlight": "Hemat Rp 420 Jt/Bln"
        },
        {
                "tag": "Stok Kritis",
                "title": "Buffer Cadangan Suku Cadang",
                "desc": "Menjaga pasokan suku cadang fast-moving untuk mencegah berhentinya lini perakitan.",
                "highlight": "Zero Line Stop"
        },
        {
                "tag": "Pelatihan",
                "title": "Akademi Teknisi Kilat",
                "desc": "Modul pelatihan kilat meluluskan 120 operator mesin bersertifikat dalam 3 minggu.",
                "highlight": "120 Teknisi Siap"
        }
],
    }),
    createPipelineSlide('corp_executi_s5', PALETTES.corporateNavy, {
      title: 'Arsitektur Alur Kerja & Proses',
      leadText: 'Tahapan sistematis dari masukan awal hingga output terverifikasi',
      steps: [
        {
                "step": "1",
                "title": "Pemeriksaan Target Q3",
                "desc": "Evaluasi realisasi pendapatan dan belanja modal terhadap pagu RKAP tahunan.",
                "techBadge": "Variance Analysis"
        },
        {
                "step": "2",
                "title": "Audit Performa Divisi",
                "desc": "Pemaparan pencapaian kuota masing-masing manajer divisi regional.",
                "techBadge": "Division Audit"
        },
        {
                "step": "3",
                "title": "Realokasi Belanja",
                "desc": "Pengalihan anggaran pos non-esensial untuk mendanai promosi akhir tahun.",
                "techBadge": "CapEx Rebalance"
        },
        {
                "step": "4",
                "title": "Pakta Komitmen Q4",
                "desc": "Penandatanganan kesepakatan target laba operasional bersama jajaran direksi.",
                "techBadge": "Action Commitment"
        }
],
    }),
    createMetricsSlide('corp_executi_s6', PALETTES.corporateNavy, {
      title: 'Pencapaian Kunci & Hasil Pengukuran',
      subtitle: 'Validasi keberhasilan berbasis data kuantitatif',
      metrics: [
        {
                "value": "Rp 1.25T",
                "label": "Pendapatan Kuartal III",
                "trend": "+14% vs Target",
                "desc": "Melampaui target anggaran kuartalan didorong lonjakan permintaan domestik."
        },
        {
                "value": "22.8%",
                "label": "Marjin EBITDA Konsolidasian",
                "trend": "+1.4% QoQ",
                "desc": "Disiplin biaya operasional berhasil melindungi margin laba perseroan."
        },
        {
                "value": "98.2%",
                "label": "Ketepatan Waktu Pengiriman",
                "trend": "Standar Emas",
                "desc": "Tingkat kepuasan distributor rekanan berada pada tingkat tertinggi."
        }
],
    }),
    createComparisonSlide('corp_executi_s7', PALETTES.corporateNavy, {
      title: 'Analisis Komparatif Solusi',
      leftTitle: "Realisasi Kuartal II Lalu",
      leftBadge: "Metode Lama",
      leftPoints: ["Pertumbuhan pendapatan melambat akibat libur panjang dan kendala stok.","Tingkat utilisasi mesin pabrik hanya mencapai 78% dari kapasitas terpasang.","Piutang berumur di atas 60 hari berada pada angka 4.2% dari total penjualan."],
      rightTitle: "Realisasi Kuartal III Saat Ini",
      rightBadge: "Solusi Kami",
      rightPoints: ["Pendapatan melonjak 18% QoQ dengan penambahan 40 distributor baru.","Utilisasi mesin pabrik terdongkrak menjadi 91% dengan pengaturan shift tertata.","Piutang bermasalah berhasil ditagih dan ditekan ke level 1.8% saja."],
    }),
    createTimelineSlide('corp_executi_s8', PALETTES.corporateNavy, {
      title: 'Peta Jalan & Jadwal Eksekusi',
      leadText: 'Rencana kerja bertahap untuk menjaga ketepatan waktu luaran',
      phases: [
        {
                "phase": "Bulan 10",
                "period": "Oktober",
                "title": "Promo Bundling Akhir Tahun",
                "deliverables": "Kampanye diskon kuantitas untuk mengunci pesanan distributor besar.",
                "status": "Berjalan"
        },
        {
                "phase": "Bulan 11",
                "period": "November",
                "title": "Operasi Produksi 3 Shift Penuh",
                "deliverables": "Memaksimalkan kapasitas gudang menghadapi lonjakan belanja tahun baru.",
                "status": "Dipersiapkan"
        },
        {
                "phase": "Bulan 12",
                "period": "Desember",
                "title": "Tutup Buku & Verifikasi Auditor",
                "deliverables": "Penyusunan draf laporan keuangan tahunan bersama akuntan publik.",
                "status": "Direncanakan"
        },
        {
                "phase": "Q1 2027",
                "period": "Januari",
                "title": "Sosialisasi Rencana Kerja 2027",
                "deliverables": "Penyampaian arahan strategis baru kepada seluruh kepala cabang nasional.",
                "status": "Direncanakan"
        }
],
    }),
    createTeamSlide('corp_executi_s9', PALETTES.corporateNavy, {
      title: 'Tim Pengembang & Kepemimpinan Proyek',
      subtitle: 'Sinergi keahlian lintas fungsi yang menjamin kualitas eksekusi',
      members: [
        {
                "name": "Hendra Gunawan, M.B.A.",
                "role": "Chief Operating Officer",
                "background": "Memimpin koordinasi 5 pabrik manufaktur dan 1,800 staf operasional.",
                "tag": "Operasional"
        },
        {
                "name": "Ratna Kusuma, Ak.",
                "role": "Head of Financial Planning",
                "background": "Spesialis analisis variansi biaya modal dan efisiensi arus kas korporat.",
                "tag": "Keuangan"
        },
        {
                "name": "Budi Santoso",
                "role": "Commercial Sales Director",
                "background": "Mengelola jejaring kemitraan dengan 250 distributor utama di 34 provinsi.",
                "tag": "Komersial"
        }
],
    }),
    createQuoteSlide('corp_executi_s10', PALETTES.corporateNavy, {
      quote: "Kedisiplinan eksekusi pada Kuartal III memberi kita landasan kokoh untuk melampaui seluruh target pendapatan tahun 2026 dengan margin terbaik.",
      author: "Ir. Handoko Wijaya",
      role: "Direktur Utama",
      companyOrContext: "PT Cahaya Abadi Industri Tbk.",
      metricHighlight: "Apresiasi Dewan Komisaris",
    }),
    createClosingSlide('corp_executi_s12', PALETTES.corporateNavy, {
      title: "Mari Kunci Target Kinerja Terbaik Tahun 2026",
      message: "Fokus penuh pada eksekusi pengiriman dan percepatan arus kas di kuartal penutup untuk memastikan pencapaian dividen maksimal bagi pemegang saham.",
      contact: {
        "email": "qbr@cahayaabadi.co.id",
        "website": "https://cahayaabadi.co.id/corporate"
},
    })
  ],
};
