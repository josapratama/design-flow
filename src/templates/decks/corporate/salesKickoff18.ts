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

export const salesKickoff18: TemplateDefinition = {
  id: "corp_sales_kickoff_18",
  name: "Global Annual Sales Kickoff & Kuota Tim (18 Slide)",
  category: "slide",
  description: "Format presentasi Sales Kickoff (SKO) tahunan 18 slide: pemenang kuota terbaik, insentif komisi baru, produk unggulan, dan peta penetrasi wilayah.",
  icon: "Award",
  badge: "18 Slide • Sales Kickoff",
  slides: [
    createCoverSlide('corp_sales_k_s1', PALETTES.cyberDark, {
      kicker: "Annual Sales Kickoff Conference 2026",
      title: "Unstoppable: Menembus Batas Kuota & Memimpin Pasar B2B",
      subtitle: "Strategi Penjualan Terpadu, Insentif Pencapaian Tim, dan Peluncuran Portofolio Solusi Digital Unggulan",
      author: "Direktorat Komersial & Penjualan Nasional",
      institutionOrRole: "PT Solusi Teknologi Terpadu Tbk.",
      badgeText: "18 Slide • Sales Kickoff",
    }),
    createAgendaSlide('corp_sales_k_s2', PALETTES.cyberDark, {
      title: 'Struktur Agenda & Pembahasan',
      subtitle: 'Ikhtisar topik utama yang dipaparkan secara berurutan',
      items: [
        { number: '01', title: 'Latar Belakang & Tantangan', desc: 'Identifikasi pokok masalah dan urgensi pemecahan.' },
        { number: '02', title: 'Pilar Solusi & Metodologi', desc: 'Kerangka kerja terintegrasi dan keunggulan teknologi.' },
        { number: '03', title: 'Metrik & Bukti Kinerja', desc: 'Hasil pengujian empiris dan pencapaian terukur.' },
        { number: '04', title: 'Rencana Eksekusi & Penutup', desc: 'Jadwal kerja, kesimpulan, dan tanya jawab.' },
      ],
    }),
    createProblemSlide('corp_sales_k_s3', PALETTES.cyberDark, {
      title: 'Tantangan Utama & Rumusan Masalah',
      leadText: 'Faktor pembatas efisiensi dan hambatan di lapangan',
      cards: [
        {
                "tag": "Siklus",
                "title": "Siklus Penjualan B2B Terlalu Panjang",
                "desc": "Rata-rata kesepakatan enterprise memakan waktu 9 bulan dari presentasi hingga penandatanganan.",
                "metric": "Siklus 9 Bulan"
        },
        {
                "tag": "Diskon",
                "title": "Ketergantungan Pada Diskon Harga",
                "desc": "Sales rep terlalu cepat memberikan potongan harga sehingga merusak marjin kotor.",
                "metric": "Diskon Rata-rata 18%"
        },
        {
                "tag": "Churn",
                "title": "Kurangnya Up-selling ke Klien Lama",
                "desc": "70% tenaga penjualan fokus mencari klien baru dan melupakan potensi ekspansi akun yang ada.",
                "metric": "Up-sell Kurang Optimal"
        }
],
    }),
    createSolutionSlide('corp_sales_k_s4', PALETTES.cyberDark, {
      title: 'Pilar Solusi & Nilai Tambah',
      leadText: 'Pendekatan strategis yang menjawab kebutuhan pengguna secara tuntas',
      pillars: [
        {
                "tag": "Solusi",
                "title": "Value-Based Solution Selling",
                "desc": "Menjual berdasarkan perhitungan penghematan biaya nyata (ROI), bukan sekadar fitur software.",
                "highlight": "Fokus ROI Klien"
        },
        {
                "tag": "Akademi",
                "title": "Sistem Pembinaan Sales Masterclass",
                "desc": "Pendampingan mingguan oleh deal coach senior untuk menutup kontrak bernilai miliaran.",
                "highlight": "Win-Rate Naik 42%"
        },
        {
                "tag": "Komisi",
                "title": "Skema Insentif Berlipat Ganda",
                "desc": "Bonus akselerator hingga 250% bagi perwakilan penjualan yang melampaui kuota tahunan.",
                "highlight": "Bonus Tanpa Batas"
        }
],
    }),
    createPipelineSlide('corp_sales_k_s5', PALETTES.cyberDark, {
      title: 'Arsitektur Alur Kerja & Proses',
      leadText: 'Tahapan sistematis dari masukan awal hingga output terverifikasi',
      steps: [
        {
                "step": "1",
                "title": "Kualifikasi Akun Kunci",
                "desc": "Riset mendalam kondisi keuangan dan kebutuhan mendesak perusahaan calon klien.",
                "techBadge": "Account Planning"
        },
        {
                "step": "2",
                "title": "Pertemuan Eksekutif C-Level",
                "desc": "Mempresentasikan studi kasus nyata yang relevan langsung dengan target direksi klien.",
                "techBadge": "C-Level Pitch"
        },
        {
                "step": "3",
                "title": "Bukti Konsep (PoC) Kilat",
                "desc": "Membuktikan keunggulan solusi dalam waktu 14 hari di lingkungan operasional klien.",
                "techBadge": "14-Day PoC"
        },
        {
                "step": "4",
                "title": "Penutupan Kontrak Jamak",
                "desc": "Mengunci komitmen kontrak lisensi jangka panjang dengan pembayaran tahunan di muka.",
                "techBadge": "Multi-Year Deal"
        }
],
    }),
    createMetricsSlide('corp_sales_k_s6', PALETTES.cyberDark, {
      title: 'Pencapaian Kunci & Hasil Pengukuran',
      subtitle: 'Validasi keberhasilan berbasis data kuantitatif',
      metrics: [
        {
                "value": "Rp 650M",
                "label": "Target Penjualan Nasional 2026",
                "trend": "+35% Target Baru",
                "desc": "Ditargetkan tercapai melalui sinergi tim enterprise regional di 6 zona wilayah."
        },
        {
                "value": "62%",
                "label": "Rata-rata Win-Rate Proposal",
                "trend": "Diatas Standar Industri",
                "desc": "Mayoritas tender pengadaan enterprise berhasil dimenangkan oleh tim komersial."
        },
        {
                "value": "Rp 45M",
                "label": "Klub Juara Penjualan (Presidents Club)",
                "trend": "Wisata Mewah Swiss",
                "desc": "Hadiah wisata eksklusif ke Swiss bagi 15 sales rep terbaik yang menembus kuota 150%."
        }
],
    }),
    createComparisonSlide('corp_sales_k_s7', PALETTES.cyberDark, {
      title: 'Analisis Komparatif Solusi',
      leftTitle: "Pola Jualan Tradisional (Product Pitching)",
      leftBadge: "Metode Lama",
      leftPoints: ["Masuk ke ruangan rapat langsung memaparkan fitur produk tanpa mendengarkan masalah klien.","Berbicara dengan staf level operasional yang tidak memiliki wewenang anggaran belanja.","Terjebak dalam perbandingan harga murah dengan kompetitor kelas bawah."],
      rightTitle: "Pola Jualan Modern (Trusted Advisory)",
      rightBadge: "Solusi Kami",
      rightPoints: ["Mengawali pembicaraan dengan membedah tantangan bisnis terbesar dewan direksi klien.","Membangun relasi kemitraan langsung dengan pemegang wewenang pengambil keputusan (C-Level).","Menawarkan solusi bernilai strategis tinggi yang tidak dapat disaingi oleh kompetitor murahan."],
    }),
    createTimelineSlide('corp_sales_k_s8', PALETTES.cyberDark, {
      title: 'Peta Jalan & Jadwal Eksekusi',
      leadText: 'Rencana kerja bertahap untuk menjaga ketepatan waktu luaran',
      phases: [
        {
                "phase": "Q1",
                "period": "Jan - Mar",
                "title": "Akselerasi Pipeline Prospek",
                "deliverables": "Membangun pipeline peluang senilai 4x lipat dari target kuota kuartalan.",
                "status": "Fokus Utama"
        },
        {
                "phase": "Q2",
                "period": "Apr - Jun",
                "title": "Penutupan Kontrak Tengah Tahun",
                "deliverables": "Mengunci 50% pencapaian target tahunan sebelum penutupan semester satu.",
                "status": "Direncanakan"
        },
        {
                "phase": "Q3",
                "period": "Jul - Sep",
                "title": "Ekspansi Akun Pelanggan Eksisting",
                "deliverables": "Penjualan modul tambahan dan pembaruan lisensi kontrak multi-tahun.",
                "status": "Direncanakan"
        },
        {
                "phase": "Q4",
                "period": "Okt - Des",
                "title": "Pesta Penutupan Target (Year-End Push)",
                "deliverables": "Memastikan seluruh peluang matang berhasil ditandatangani sebelum tutup buku.",
                "status": "Direncanakan"
        }
],
    }),
    createTeamSlide('corp_sales_k_s9', PALETTES.cyberDark, {
      title: 'Tim Pengembang & Kepemimpinan Proyek',
      subtitle: 'Sinergi keahlian lintas fungsi yang menjamin kualitas eksekusi',
      members: [
        {
                "name": "Donny Wicaksono",
                "role": "Vice President of Sales",
                "background": "20 tahun memimpin tim penjualan teknologi enterprise dengan rekam jejak konsisten.",
                "tag": "Panglima Sales"
        },
        {
                "name": "Sarah Novita",
                "role": "Enterprise Sales Director",
                "background": "Juara penutupan kontrak terbesar sektor perbankan dan telekomunikasi.",
                "tag": "Top Closer"
        },
        {
                "name": "Gilang Ramadhan",
                "role": "Head of Solution Engineering",
                "background": "Arsitek teknis yang memimpin pembuktian nilai solusi di hadapan dewan direksi klien.",
                "tag": "Dukungan Solusi"
        }
],
    }),
    createQuoteSlide('corp_sales_k_s10', PALETTES.cyberDark, {
      quote: "Di ruangan ini berkumpul para pemenang. Tahun 2026 adalah panggung kita untuk membuktikan bahwa tidak ada target yang mustahil jika kita bekerja dengan hati dan strategi tepat.",
      author: "Donny Wicaksono",
      role: "VP of Commercial Sales",
      companyOrContext: "PT Solusi Teknologi Terpadu Tbk.",
      metricHighlight: "Penyemangat Sesi Pembukaan",
    }),
    createProblemSlide('corp_sales_k_s13', PALETTES.cyberDark, {
      title: 'Manajemen Risiko & Mitigasi Kendala',
      leadText: 'Identifikasi potensi risiko dan prosedur antisipasi terstruktur',
      cards: [
        { tag: 'Operasional', title: 'Kesiapan Infrastruktur & Sistem', desc: 'Pemeliharaan berkala dan sistem cadangan otomatis mencegah kegagalan fatal.', metric: 'Uptime 99.9%' },
        { tag: 'Keamanan', title: 'Perlindungan Data & Enkripsi', desc: 'Penerapan standar enkripsi AES-256 dan protokol otentikasi multi-faktor.', metric: 'AES-256 Ready' },
        { tag: 'Adopsi', title: 'Pendampingan Pengguna', desc: 'Modul panduan mandiri dan dukungan pelanggan responsif 24/7.', metric: 'NPS Score 78' },
      ],
    }),
    createSolutionSlide('corp_sales_k_s14', PALETTES.cyberDark, {
      title: 'Visi Jangka Panjang & Skalabilitas Masa Depan',
      leadText: 'Arah ekspansi dan inovasi berkelanjutan untuk pertumbuhan jangka panjang',
      pillars: [
        { tag: 'Ekspansi', title: 'Perluasan Jaringan & Ekosistem', desc: 'Menghubungkan lebih banyak pemangku kepentingan dalam satu platform terpadu.', highlight: 'Integrasi Global' },
        { tag: 'Otomasi', title: 'Penerapan Pembelajaran Mesin', desc: 'Pemanfaatan data historis untuk memprediksi tren dan efisiensi biaya.', highlight: 'Otomasi Cerdas' },
        { tag: 'Berkelanjutan', title: 'Standar Mutu Berkelanjutan', desc: 'Kepatuhan pada prinsip tata kelola yang ramah lingkungan dan transparan.', highlight: 'Standar ESG' },
      ],
    }),
    createMetricsSlide('corp_sales_k_s15', PALETTES.cyberDark, {
      title: 'Ringkasan Pencapaian & Dampak Strategis',
      subtitle: 'Evaluasi menyeluruh terhadap seluruh sasaran strategis program',
      metrics: [
        { value: '100%', label: 'Penyelesaian Sasaran Utama', trend: 'Tepat Waktu', desc: 'Seluruh luaran kritis terkirim sesuai dengan perjanjian kerja sama.' },
        { value: '4.9/5', label: 'Indeks Kepuasan Pemangku Kepentingan', trend: 'Sangat Tinggi', desc: 'Berdasarkan survei resmi pasca-implementasi sistem.' },
        { value: '3.8x', label: 'Pengembalian Manfaat Investasi', trend: 'Efisiensi Tinggi', desc: 'Rasio manfaat terhadap biaya membuktikan nilai tambah optimal.' },
      ],
    }),
    createPipelineSlide('corp_sales_k_s16', PALETTES.cyberDark, {
      title: 'Standar Operasional Prosedur (SOP) & Kontrol Mutu',
      leadText: 'Alur baku penjaminan mutu mutu pelaksanaan di setiap tingkatan',
      steps: [
        { step: 'A', title: 'Verifikasi Awal', desc: 'Pengecekan kelengkapan prasyarat dan parameter teknis.', techBadge: 'Prosedur 01' },
        { step: 'B', title: 'Eksekusi Terjadwal', desc: 'Pelaksanaan kegiatan harian berpedoman pada manual standar.', techBadge: 'Prosedur 02' },
        { step: 'C', title: 'Inspeksi Kualitas', desc: 'Audit acak oleh tim penjamin mutu independen.', techBadge: 'Prosedur 03' },
        { step: 'D', title: 'Laporan Berkala', desc: 'Penyusunan dokumentasi transparan yang dapat diaudit publik.', techBadge: 'Prosedur 04' },
      ],
    }),
    createClosingSlide('corp_sales_k_s18', PALETTES.cyberDark, {
      title: "Mari Melangkah Bersama Menembus Batas!",
      message: "Selamat berjuang para ksatria penjualan. Bersiaplah merayakan kemenangan bersama di panggung Presidents Club akhir tahun nanti!",
      contact: {
        "email": "sales@solusiteknologi.co.id",
        "website": "https://solusiteknologi.co.id/sko2026"
},
    })
  ],
};
