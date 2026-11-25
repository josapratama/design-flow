import React, { useState, useMemo } from 'react';
import {
  Type, Quote, List, Hash, Minus, Plus,
  Square, Circle, Triangle, Star, Hexagon,
  MoveRight, MoveLeft, MoveUp, MoveDown,
  Heart, Diamond, MessageSquare, Sparkles,
  Search, Check, Code, Shield, Cloud,
  Droplet, Sun, Tag, Award, Zap,
  CheckCircle2, AlertCircle, Clock,
  ArrowRightLeft, CornerDownRight, GitFork,
  RefreshCw, Spline, HelpCircle, Columns,
  Bookmark, Ticket, Layers, Flame,
  FileCode2, CheckSquare, ListOrdered,
} from 'lucide-react';
import { DesignElement } from '../../types';
import { createBaseElement } from './sidebarUtils';
import { SidebarSmartBlocksTab } from './SidebarSmartBlocksTab';

interface SidebarElementsTabProps {
  onAddElement: (element: DesignElement) => void;
  onAddElements: (elements: DesignElement[]) => void;
}

interface CatalogElement {
  id: string;
  category: 'text' | 'shapes' | 'lines' | 'badges';
  name: string;
  sub: string;
  icon: React.ElementType;
  color?: string;
  action: () => void;
}

export const SidebarElementsTab: React.FC<SidebarElementsTabProps> = ({
  onAddElement,
  onAddElements,
}) => {
  const [section, setSection] = useState<'all' | 'text' | 'shapes' | 'lines' | 'badges' | 'blocks'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // ── 100 DESIGN ELEMENTS CATALOG ─────────────────────────────────────────────
  const catalog = useMemo<CatalogElement[]>(() => [
    // ══════════════════════════════════════════════════════════════════════════
    // 1. TYPOGRAPHY & TEXT PRESETS (1 - 25)
    // ══════════════════════════════════════════════════════════════════════════
    {
      id: 'text-hero-display',
      category: 'text',
      name: 'Hero Display 64px',
      sub: 'Headline visual pembuka presentasi',
      icon: Hash,
      color: '#818cf8',
      action: () => onAddElement(createBaseElement('heading', 'Hero Display', 780, 85, {
        content: 'INOVASI TEKNOLOGI MASA DEPAN',
        fontSize: 60, fontWeight: 'extrabold', color: '#ffffff', letterSpacing: -1,
      })),
    },
    {
      id: 'text-h1',
      category: 'text',
      name: 'Judul Utama (H1)',
      sub: '48px bold — tajuk slide utama',
      icon: Hash,
      color: '#6366f1',
      action: () => onAddElement(createBaseElement('heading', 'Judul H1', 640, 72, {
        content: 'Arsitektur Sistem & Metodologi',
        fontSize: 48, fontWeight: 'bold', color: '#ffffff',
      })),
    },
    {
      id: 'text-h2',
      category: 'text',
      name: 'Sub-Judul (H2)',
      sub: '32px semibold — topik pembahasan',
      icon: Type,
      color: '#a855f7',
      action: () => onAddElement(createBaseElement('heading', 'Sub-Judul H2', 520, 52, {
        content: 'Pendekatan Komprehensif Berbasis Data',
        fontSize: 32, fontWeight: 'semibold', color: '#cbd5e1',
      })),
    },
    {
      id: 'text-h3',
      category: 'text',
      name: 'Heading Bagian (H3)',
      sub: '24px medium — sub-bab naskah',
      icon: Type,
      color: '#38bdf8',
      action: () => onAddElement(createBaseElement('heading', 'Heading H3', 440, 42, {
        content: 'Parameter Evaluasi Kinerja',
        fontSize: 24, fontWeight: 'medium', color: '#94a3b8',
      })),
    },
    {
      id: 'text-h4',
      category: 'text',
      name: 'Subheading Ringkas (H4)',
      sub: '20px semibold — label pengantar',
      icon: Type,
      color: '#2dd4bf',
      action: () => onAddElement(createBaseElement('heading', 'Subheading H4', 380, 36, {
        content: 'Rincian Implementasi Modul',
        fontSize: 20, fontWeight: 'semibold', color: '#cbd5e1',
      })),
    },
    {
      id: 'text-kicker',
      category: 'text',
      name: 'Kicker / Overline Tag',
      sub: '12px uppercase tracking-wider',
      icon: Tag,
      color: '#f59e0b',
      action: () => onAddElement(createBaseElement('text', 'Kicker Overline', 300, 26, {
        content: 'BAB III — METODE PENELITIAN',
        fontSize: 12, fontWeight: 'bold', color: '#f59e0b',
      })),
    },
    {
      id: 'text-lead-para',
      category: 'text',
      name: 'Lead Paragraph (Pengantar)',
      sub: '20px text-slate-300 — narasi pengantar',
      icon: Type,
      color: '#e2e8f0',
      action: () => onAddElement(createBaseElement('text', 'Lead Paragraph', 620, 95, {
        content: 'Penelitian ini bertujuan untuk merancang bangun sistem pengarsipan digital berbasis web dengan integrasi OCR cerdas guna meningkatkan efisiensi tata kelola dokumen.',
        fontSize: 20, color: '#e2e8f0', lineHeight: 1.6,
      })),
    },
    {
      id: 'text-paragraph',
      category: 'text',
      name: 'Paragraf Standar (Body)',
      sub: '16px reguler — teks deskripsi',
      icon: Type,
      color: '#94a3b8',
      action: () => onAddElement(createBaseElement('text', 'Paragraf Standar', 520, 90, {
        content: 'Berdasarkan pengujian komparatif, alur kerja baru berhasil memangkas durasi pencarian arsip hingga 65% dibandingkan metode konvensional.',
        fontSize: 16, color: '#cbd5e1', lineHeight: 1.7,
      })),
    },
    {
      id: 'text-compact',
      category: 'text',
      name: 'Paragraf Kompak (14px)',
      sub: '14px — ideal untuk kartu ringkasan',
      icon: Type,
      color: '#64748b',
      action: () => onAddElement(createBaseElement('text', 'Paragraf Kompak', 400, 70, {
        content: 'Pencadangan berkala dilakukan setiap 24 jam dengan enkripsi AES-256 untuk memastikan keutuhan berkas.',
        fontSize: 14, color: '#94a3b8', lineHeight: 1.6,
      })),
    },
    {
      id: 'text-caption',
      category: 'text',
      name: 'Caption / Sumber Data',
      sub: '12px italic — atribusi & sumber',
      icon: Type,
      color: '#64748b',
      action: () => onAddElement(createBaseElement('text', 'Caption Sumber', 340, 28, {
        content: 'Sumber: Laporan Audit Sistem Informasi & Dokumentasi (2025)',
        fontSize: 12, color: '#64748b',
      })),
    },
    {
      id: 'text-footnote',
      category: 'text',
      name: 'Catatan Kaki (Footnote)',
      sub: '10px monospace — rujukan teknis',
      icon: Hash,
      color: '#475569',
      action: () => onAddElement(createBaseElement('text', 'Catatan Kaki', 400, 24, {
        content: '[1] Diukur menggunakan standar pengujian ISO/IEC 25010 pada server staging.',
        fontSize: 10, color: '#64748b',
      })),
    },
    {
      id: 'text-code-block',
      category: 'text',
      name: 'Kode Monospace Snippet',
      sub: 'Terminal font dengan background gelap',
      icon: Code,
      color: '#10b981',
      action: () => onAddElement(createBaseElement('text', 'Kode Snippet', 480, 110, {
        content: 'const ocrEngine = new TesseractWorker();\nconst text = await ocrEngine.recognize(file);\nconsole.log(`Success: ${text.length} chars`);',
        fontSize: 14, color: '#34d399', fill: '#0f172a', stroke: '#1e293b', strokeWidth: 1, borderRadius: 10,
      })),
    },
    {
      id: 'text-quote',
      category: 'text',
      name: 'Kutipan / Blockquote',
      sub: 'Garis aksen samping + kutipan tokoh',
      icon: Quote,
      color: '#f43f5e',
      action: () => onAddElement(createBaseElement('quote', 'Kutipan Tokoh', 540, 115, {
        content: 'Simplicity is about subtracting the obvious and adding the meaningful.',
        subTitle: 'John Maeda — The Laws of Simplicity',
        fontSize: 20, color: '#f1f5f9',
      })),
    },
    {
      id: 'text-pull-quote',
      category: 'text',
      name: 'Pull Quote Rata Tengah',
      sub: 'Kutipan besar 26px diapit garis',
      icon: Quote,
      color: '#ec4899',
      action: () => onAddElement(createBaseElement('text', 'Pull Quote', 600, 120, {
        content: '“Transformasi digital bukan sekadar mengganti kertas dengan layar, melainkan merekayasa ulang kecepatan pengambilan keputusan.”',
        fontSize: 22, color: '#f8fafc', textAlign: 'center', lineHeight: 1.5,
      })),
    },
    {
      id: 'text-stat-number',
      category: 'text',
      name: 'Angka Statistik Raksasa',
      sub: 'Nilai metrik besar 72px + keterangan',
      icon: Zap,
      color: '#38bdf8',
      action: () => onAddElement(createBaseElement('text', 'Angka Statistik', 260, 120, {
        content: '99.9%',
        fontSize: 72, fontWeight: 'extrabold', color: '#38bdf8',
      })),
    },
    {
      id: 'text-gradient',
      category: 'text',
      name: 'Heading Gradien Estetik',
      sub: 'Teks tebal modern dengan aksen warna',
      icon: Sparkles,
      color: '#c084fc',
      action: () => onAddElement(createBaseElement('heading', 'Gradien Heading', 580, 68, {
        content: 'Generasi Baru Desain Interaktif',
        fontSize: 42, fontWeight: 'extrabold', color: '#c084fc',
      })),
    },
    {
      id: 'text-highlight',
      category: 'text',
      name: 'Teks Stabilo / Marker Highlight',
      sub: 'Aksen blok warna menarik perhatian',
      icon: Tag,
      color: '#fbbf24',
      action: () => onAddElement(createBaseElement('text', 'Teks Stabilo', 440, 48, {
        content: '★ REKOMENDASI UTAMA DEWAN PENGUJI',
        fontSize: 16, fontWeight: 'bold', color: '#0f172a', fill: '#fbbf24', borderRadius: 8, textAlign: 'center',
      })),
    },
    {
      id: 'text-2col',
      category: 'text',
      name: 'Teks 2 Kolom Komparasi',
      sub: 'Dua narasi sisi kiri dan kanan',
      icon: Columns,
      color: '#94a3b8',
      action: () => onAddElement(createBaseElement('text', 'Teks 2 Kolom', 640, 100, {
        content: 'KOLOM KIRI: Analisis kebutuhan fungsional sistem mencakup autentikasi multi-peran.\n\nKOLOM KANAN: Kebutuhan non-fungsional memastikan latensi respons di bawah 200 milidetik.',
        fontSize: 15, color: '#cbd5e1', lineHeight: 1.6,
      })),
    },
    {
      id: 'text-3col',
      category: 'text',
      name: 'Teks 3 Pilar Strategis',
      sub: 'Tiga poin penjelas ringkas',
      icon: Columns,
      color: '#818cf8',
      action: () => onAddElement(createBaseElement('text', '3 Pilar Teks', 700, 85, {
        content: '01. Kecepatan (Akurasi Tinggi)  |  02. Keamanan (Enkripsi Berlapis)  |  03. Skalabilitas (Cloud Native)',
        fontSize: 14, fontWeight: 'semibold', color: '#a5b4fc', textAlign: 'center',
      })),
    },
    {
      id: 'text-bullet-list',
      category: 'text',
      name: 'Daftar Bullet (3 Poin)',
      sub: 'Poin naratif dengan jarak baris lapang',
      icon: List,
      color: '#e2e8f0',
      action: () => onAddElement(createBaseElement('text', 'Bullet List', 500, 115, {
        content: '• Poin pertama mengenai urgensi masalah di lapangan\n• Poin kedua tentang formulasi metodologi solusi\n• Poin ketiga pembuktian validasi empiris sistem',
        fontSize: 17, color: '#e2e8f0', lineHeight: 1.8,
      })),
    },
    {
      id: 'text-numbered-list',
      category: 'text',
      name: 'Daftar Berurutan (1, 2, 3)',
      sub: 'Langkah terstruktur dengan angka',
      icon: ListOrdered,
      color: '#60a5fa',
      action: () => onAddElement(createBaseElement('text', 'Numbered List', 500, 115, {
        content: '1. Tahap pengumpulan data primer dan studi literatur\n2. Perancangan diagram alir, use case, dan basis data\n3. Pengujian White-Box dan evaluasi kepuasan pengguna',
        fontSize: 17, color: '#e2e8f0', lineHeight: 1.8,
      })),
    },
    {
      id: 'text-checklist',
      category: 'text',
      name: 'Daftar Checklist (Centang)',
      sub: 'Daftar verifikasi fitur yang selesai',
      icon: CheckSquare,
      color: '#10b981',
      action: () => onAddElement(createBaseElement('text', 'Checklist', 480, 115, {
        content: '✓ Normalisasi basis data hingga bentuk 3NF selesai\n✓ Endpoint REST API terverifikasi dengan Postman\n✓ Pengujian unit test mencapai 100% statement coverage',
        fontSize: 16, color: '#6ee7b7', lineHeight: 1.8,
      })),
    },
    {
      id: 'text-definition',
      category: 'text',
      name: 'Daftar Definisi Istilah',
      sub: 'Format Istilah : Penjelasan teknis',
      icon: FileCode2,
      color: '#f59e0b',
      action: () => onAddElement(createBaseElement('text', 'Definisi Istilah', 540, 95, {
        content: 'OCR (Optical Character Recognition) : Teknologi ekstraksi teks dari gambar pindaian.\n\nFull-Text Search : Algoritma indeks pencarian kata kunci cepat pada dokumen besar.',
        fontSize: 14, color: '#cbd5e1', lineHeight: 1.6,
      })),
    },
    {
      id: 'text-epigraph',
      category: 'text',
      name: 'Slogan / Motto Tagline',
      sub: 'Tagline motivasional ringkas',
      icon: Sparkles,
      color: '#f43f5e',
      action: () => onAddElement(createBaseElement('text', 'Tagline Slogan', 480, 40, {
        content: '“Presisi Tanpa Kompromi, Inovasi Tanpa Batas”',
        fontSize: 18, fontWeight: 'bold', color: '#f43f5e', textAlign: 'center',
      })),
    },
    {
      id: 'text-key-value',
      category: 'text',
      name: 'Status Kunci-Nilai (Key-Value)',
      sub: 'Baris ringkas metadata proyek',
      icon: Tag,
      color: '#38bdf8',
      action: () => onAddElement(createBaseElement('text', 'Key-Value Metadata', 420, 32, {
        content: 'Versi: 2.5.0  •  Lisensi: MIT  •  Status: Produksi Siap',
        fontSize: 13, fontWeight: 'medium', color: '#94a3b8',
      })),
    },

    // ══════════════════════════════════════════════════════════════════════════
    // 2. GEOMETRIC & CUSTOM SHAPES (26 - 60)
    // ══════════════════════════════════════════════════════════════════════════
    {
      id: 'shape-rect-std',
      category: 'shapes',
      name: 'Kotak Standar (12px)',
      sub: 'Dasar card / panel konten',
      icon: Square,
      color: '#6366f1',
      action: () => onAddElement(createBaseElement('rect', 'Kotak Standar', 260, 170, { fill: '#1e293b', borderRadius: 12, shadow: 'sm' })),
    },
    {
      id: 'shape-rect-round',
      category: 'shapes',
      name: 'Kotak Rounded Halus (24px)',
      sub: 'Sudut membulat modern',
      icon: Square,
      color: '#8b5cf6',
      action: () => onAddElement(createBaseElement('rect', 'Rounded Card', 280, 180, { fill: '#1e293b', borderRadius: 24, stroke: '#334155', strokeWidth: 1.5, shadow: 'md' })),
    },
    {
      id: 'shape-pill',
      category: 'shapes',
      name: 'Kapsul / Pill Box',
      sub: 'Bentuk kapsul bulat lonjong',
      icon: Square,
      color: '#06b6d4',
      action: () => onAddElement(createBaseElement('rect', 'Pill Kapsul', 220, 60, { fill: '#0f172a', stroke: '#0284c7', strokeWidth: 2, borderRadius: 9999 })),
    },
    {
      id: 'shape-squircle',
      category: 'shapes',
      name: 'Squircle (Apple Style)',
      sub: 'Kotak lengkung super-elips',
      icon: Square,
      color: '#10b981',
      action: () => onAddElement(createBaseElement('rect', 'Squircle', 180, 180, { fill: '#1e293b', borderRadius: 40, shadow: 'lg' })),
    },
    {
      id: 'shape-circle',
      category: 'shapes',
      name: 'Lingkaran Sempurna',
      sub: 'Bentuk bulat 1:1',
      icon: Circle,
      color: '#6366f1',
      action: () => onAddElement(createBaseElement('circle', 'Lingkaran', 150, 150, { fill: '#312e81' })),
    },
    {
      id: 'shape-ellipse',
      category: 'shapes',
      name: 'Elips / Lonjong Horisontal',
      sub: 'Bentuk oval lebar',
      icon: Circle,
      color: '#3b82f6',
      action: () => onAddElement(createBaseElement('circle', 'Elips Oval', 240, 130, { fill: '#1e3a8a' })),
    },
    {
      id: 'shape-triangle-up',
      category: 'shapes',
      name: 'Segitiga Atas',
      sub: 'Segitiga penunjuk atas',
      icon: Triangle,
      color: '#f59e0b',
      action: () => onAddElement(createBaseElement('triangle', 'Segitiga Atas', 130, 130, { fill: '#f59e0b' })),
    },
    {
      id: 'shape-triangle-down',
      category: 'shapes',
      name: 'Segitiga Bawah',
      sub: 'Segitiga penunjuk bawah',
      icon: Triangle,
      color: '#f97316',
      action: () => onAddElement(createBaseElement('triangle', 'Segitiga Bawah', 130, 130, { fill: '#ea580c', rotation: 180 })),
    },
    {
      id: 'shape-triangle-right',
      category: 'shapes',
      name: 'Segitiga Play (Kanan)',
      sub: 'Ikon tombol play',
      icon: Triangle,
      color: '#10b981',
      action: () => onAddElement(createBaseElement('triangle', 'Segitiga Kanan', 130, 130, { fill: '#10b981', rotation: 90 })),
    },
    {
      id: 'shape-triangle-left',
      category: 'shapes',
      name: 'Segitiga Balik (Kiri)',
      sub: 'Penunjuk arah kiri',
      icon: Triangle,
      color: '#06b6d4',
      action: () => onAddElement(createBaseElement('triangle', 'Segitiga Kiri', 130, 130, { fill: '#06b6d4', rotation: 270 })),
    },
    {
      id: 'shape-hexagon',
      category: 'shapes',
      name: 'Hexagon (Segi Enam)',
      sub: 'Bentuk heksagonal modern',
      icon: Hexagon,
      color: '#8b5cf6',
      action: () => onAddElement(createBaseElement('hexagon', 'Hexagon', 150, 140, { fill: '#7c3aed' })),
    },
    {
      id: 'shape-octagon',
      category: 'shapes',
      name: 'Octagon (Segi Delapan)',
      sub: 'Bentuk stop / oktagonal',
      icon: Hexagon,
      color: '#ef4444',
      action: () => onAddElement(createBaseElement('hexagon', 'Octagon', 150, 150, { fill: '#dc2626' })),
    },
    {
      id: 'shape-pentagon',
      category: 'shapes',
      name: 'Pentagon (Segi Lima)',
      sub: 'Bentuk arsitektur segi lima',
      icon: Hexagon,
      color: '#38bdf8',
      action: () => onAddElement(createBaseElement('hexagon', 'Pentagon', 140, 140, { fill: '#0284c7' })),
    },
    {
      id: 'shape-star-4',
      category: 'shapes',
      name: 'Bintang 4-Point (Sparkle)',
      sub: 'Efek kilau 4 sudut AI',
      icon: Sparkles,
      color: '#fbbf24',
      action: () => onAddElement(createBaseElement('star', 'Bintang 4', 120, 120, { fill: '#fbbf24' })),
    },
    {
      id: 'shape-star-5',
      category: 'shapes',
      name: 'Bintang 5-Point (Klasik)',
      sub: 'Simbol rating dan favorit',
      icon: Star,
      color: '#f59e0b',
      action: () => onAddElement(createBaseElement('star', 'Bintang 5', 130, 130, { fill: '#f59e0b' })),
    },
    {
      id: 'shape-diamond',
      category: 'shapes',
      name: 'Diamond / Belah Ketupat',
      sub: 'Simbol keputusan diagram alir',
      icon: Diamond,
      color: '#06b6d4',
      action: () => onAddElement(createBaseElement('diamond', 'Diamond', 140, 140, { fill: '#0891b2' })),
    },
    {
      id: 'shape-heart',
      category: 'shapes',
      name: 'Bentuk Hati (Love)',
      sub: 'Simbol apresiasi & kesehatan',
      icon: Heart,
      color: '#f43f5e',
      action: () => onAddElement(createBaseElement('heart', 'Hati', 130, 120, { fill: '#e11d48' })),
    },
    {
      id: 'shape-cloud',
      category: 'shapes',
      name: 'Bentuk Awan (Cloud)',
      sub: 'Representasi komputasi awan',
      icon: Cloud,
      color: '#60a5fa',
      action: () => onAddElement(createBaseElement('rect', 'Awan', 200, 110, { fill: '#1e3a8a', borderRadius: 30, stroke: '#3b82f6', strokeWidth: 2 })),
    },
    {
      id: 'shape-shield',
      category: 'shapes',
      name: 'Perisai / Shield Keamanan',
      sub: 'Simbol perlindungan data',
      icon: Shield,
      color: '#10b981',
      action: () => onAddElement(createBaseElement('card', 'Perisai', 140, 160, { fill: '#064e3b', stroke: '#10b981', strokeWidth: 2, borderRadius: 20 })),
    },
    {
      id: 'shape-teardrop',
      category: 'shapes',
      name: 'Tetesan Air (Droplet)',
      sub: 'Simbol fluida / indikator',
      icon: Droplet,
      color: '#06b6d4',
      action: () => onAddElement(createBaseElement('circle', 'Tetesan', 120, 140, { fill: '#0284c7' })),
    },
    {
      id: 'shape-sun',
      category: 'shapes',
      name: 'Matahari / Sunburst Ring',
      sub: 'Aksen energi & optimisme',
      icon: Sun,
      color: '#fbbf24',
      action: () => onAddElement(createBaseElement('star', 'Sunburst', 140, 140, { fill: '#d97706' })),
    },
    {
      id: 'shape-cross',
      category: 'shapes',
      name: 'Palang Medis (+) Cross',
      sub: 'Simbol kesehatan / pertolongan',
      icon: Plus,
      color: '#f43f5e',
      action: () => onAddElement(createBaseElement('card', 'Palang Medis', 120, 120, { content: '+', fontSize: 64, fontWeight: 'bold', fill: '#881337', color: '#fda4af', textAlign: 'center' })),
    },
    {
      id: 'shape-ring',
      category: 'shapes',
      name: 'Cincin / Donat Berlubang',
      sub: 'Border ring tanpa isi',
      icon: Circle,
      color: '#6366f1',
      action: () => onAddElement(createBaseElement('circle', 'Cincin Ring', 140, 140, { fill: 'transparent', stroke: '#6366f1', strokeWidth: 8 })),
    },
    {
      id: 'shape-speech-rect',
      category: 'shapes',
      name: 'Balon Pesan Persegi',
      sub: 'Kotak dialog narasi teks',
      icon: MessageSquare,
      color: '#a855f7',
      action: () => onAddElement(createBaseElement('speech-bubble', 'Balon Pesan', 240, 130, { content: 'Gagasan pokok sistem!', fill: '#1e293b', stroke: '#6366f1', strokeWidth: 2 })),
    },
    {
      id: 'shape-card-bordered',
      category: 'shapes',
      name: 'Kartu Bergaris Aksen Kiri',
      sub: 'Border tebal penegas topik',
      icon: Square,
      color: '#6366f1',
      action: () => onAddElement(createBaseElement('card', 'Kartu Aksen', 360, 200, { content: 'FOKUS RISET\n\nPeningkatan throughput pemrosesan dokumen.', fill: '#1e293b', stroke: '#6366f1', strokeWidth: 3, borderRadius: 16 })),
    },
    {
      id: 'shape-ticket',
      category: 'shapes',
      name: 'Kupon / Tiket Bertakik',
      sub: 'Bentuk voucer atau lisensi',
      icon: Ticket,
      color: '#f59e0b',
      action: () => onAddElement(createBaseElement('card', 'Tiket Voucher', 280, 130, { content: 'VOUCHER: DISKON-50\nBerlaku s.d. Akhir Bulan', fill: '#78350f', stroke: '#d97706', strokeWidth: 1.5, borderRadius: 14 })),
    },
    {
      id: 'shape-bookmark',
      category: 'shapes',
      name: 'Pita Pembatas (Bookmark)',
      sub: 'Penanda halaman penting',
      icon: Bookmark,
      color: '#f43f5e',
      action: () => onAddElement(createBaseElement('card', 'Bookmark', 100, 160, { content: '★ BAB I', fontSize: 12, fontWeight: 'bold', fill: '#be123c', color: '#ffffff', borderRadius: 8 })),
    },
    {
      id: 'shape-parallelogram',
      category: 'shapes',
      name: 'Jajar Genjang (Data Flow)',
      sub: 'Simbol Input/Output diagram',
      icon: Square,
      color: '#10b981',
      action: () => onAddElement(createBaseElement('rect', 'Jajar Genjang', 220, 100, { fill: '#064e3b', stroke: '#10b981', strokeWidth: 2, borderRadius: 6 })),
    },
    {
      id: 'shape-trapezoid',
      category: 'shapes',
      name: 'Trapesium Simetris',
      sub: 'Bentuk piramida terpangkas',
      icon: Triangle,
      color: '#f59e0b',
      action: () => onAddElement(createBaseElement('triangle', 'Trapesium', 220, 110, { fill: '#b45309' })),
    },
    {
      id: 'shape-semicircle',
      category: 'shapes',
      name: 'Setengah Lingkaran (Dome)',
      sub: 'Bentuk kubah atas',
      icon: Circle,
      color: '#8b5cf6',
      action: () => onAddElement(createBaseElement('circle', 'Kubah Dome', 200, 100, { fill: '#5b21b6' })),
    },
    {
      id: 'shape-card-glass',
      category: 'shapes',
      name: 'Panel Kaca (Glassmorphism)',
      sub: 'Efek transparan kabut modern',
      icon: Layers,
      color: '#38bdf8',
      action: () => onAddElement(createBaseElement('card', 'Glass Card', 360, 220, { fill: 'rgba(30, 41, 59, 0.45)', stroke: 'rgba(255, 255, 255, 0.15)', strokeWidth: 1.5, borderRadius: 20, shadow: 'xl' })),
    },
    {
      id: 'shape-card-cyber',
      category: 'shapes',
      name: 'Panel Sudut Potong (Cyber)',
      sub: 'Gaya sudut tajam gaming/tech',
      icon: Square,
      color: '#06b6d4',
      action: () => onAddElement(createBaseElement('card', 'Cyber Panel', 340, 200, { fill: '#090d16', stroke: '#06b6d4', strokeWidth: 2, borderRadius: 4, shadow: 'lg' })),
    },
    {
      id: 'shape-card-neumorphic',
      category: 'shapes',
      name: 'Panel Neumorphic Timbul',
      sub: 'Efek emboss timbul elegan',
      icon: Square,
      color: '#64748b',
      action: () => onAddElement(createBaseElement('card', 'Neumorphic', 320, 190, { fill: '#1e293b', shadow: '2xl', borderRadius: 24 })),
    },
    {
      id: 'shape-badge-pill',
      category: 'shapes',
      name: 'Badge Pill Rounded',
      sub: 'Label status kapsul kecil',
      icon: Tag,
      color: '#34d399',
      action: () => onAddElement(createBaseElement('badge-shape', 'Pill Badge', 130, 32, { content: '● AKTIF', fill: '#064e3b', color: '#34d399', borderRadius: 9999 })),
    },
    {
      id: 'shape-tag-oval',
      category: 'shapes',
      name: 'Tag Diskon Oval',
      sub: 'Penanda harga spesial',
      icon: Tag,
      color: '#f43f5e',
      action: () => onAddElement(createBaseElement('badge-shape', 'Tag Oval', 140, 36, { content: 'HEMAT 50%', fill: '#9f1239', color: '#fecdd3', borderRadius: 9999 })),
    },

    // ══════════════════════════════════════════════════════════════════════════
    // 3. LINES, ARROWS & CONNECTORS (61 - 80)
    // ══════════════════════════════════════════════════════════════════════════
    {
      id: 'line-solid-h',
      category: 'lines',
      name: 'Garis Pembatas Horisontal',
      sub: 'Pemisah bagian 400x4',
      icon: Minus,
      color: '#64748b',
      action: () => onAddElement(createBaseElement('line', 'Garis Horisontal', 400, 4, { fill: '#475569' })),
    },
    {
      id: 'line-solid-v',
      category: 'lines',
      name: 'Garis Pembatas Vertikal',
      sub: 'Pemisah antar-kolom 4x300',
      icon: Minus,
      color: '#64748b',
      action: () => onAddElement(createBaseElement('line', 'Garis Vertikal', 4, 300, { fill: '#475569' })),
    },
    {
      id: 'line-dashed',
      category: 'lines',
      name: 'Garis Putus-Putus (Dashed)',
      sub: 'Koneksi alur non-permanen',
      icon: Minus,
      color: '#94a3b8',
      action: () => onAddElement(createBaseElement('line', 'Garis Putus', 380, 4, { fill: '#64748b', strokeDash: 'dashed' })),
    },
    {
      id: 'line-dotted',
      category: 'lines',
      name: 'Garis Titik-Titik (Dotted)',
      sub: 'Koneksi halus antar-komponen',
      icon: Minus,
      color: '#94a3b8',
      action: () => onAddElement(createBaseElement('line', 'Garis Titik', 380, 4, { fill: '#64748b', strokeDash: 'dotted' })),
    },
    {
      id: 'line-neon-cyan',
      category: 'lines',
      name: 'Garis Neon Cyan Bercahaya',
      sub: 'Aksen garis futuristik glowing',
      icon: Minus,
      color: '#06b6d4',
      action: () => onAddElement(createBaseElement('line', 'Garis Neon', 420, 6, { fill: '#06b6d4', shadow: 'lg' })),
    },
    {
      id: 'line-thick-divider',
      category: 'lines',
      name: 'Pemisah Tebal Membulat',
      sub: 'Bar tebal 500x8 rounded pill',
      icon: Minus,
      color: '#6366f1',
      action: () => onAddElement(createBaseElement('line', 'Pemisah Tebal', 500, 8, { fill: '#6366f1', borderRadius: 9999 })),
    },
    {
      id: 'line-double-rule',
      category: 'lines',
      name: 'Garis Ganda Formal',
      sub: 'Dua garis sejajar dokumen resmi',
      icon: Minus,
      color: '#cbd5e1',
      action: () => onAddElement(createBaseElement('line', 'Garis Ganda', 450, 10, { fill: '#475569' })),
    },
    {
      id: 'arrow-right',
      category: 'lines',
      name: 'Panah Kanan (Next Step)',
      sub: 'Alur proses menuju tahap berikutnya',
      icon: MoveRight,
      color: '#06b6d4',
      action: () => onAddElement(createBaseElement('arrow', 'Panah Kanan', 180, 60, { fill: '#06b6d4' })),
    },
    {
      id: 'arrow-left',
      category: 'lines',
      name: 'Panah Kiri (Previous)',
      sub: 'Arah balik atau umpan balik',
      icon: MoveLeft,
      color: '#8b5cf6',
      action: () => onAddElement(createBaseElement('arrow', 'Panah Kiri', 180, 60, { fill: '#8b5cf6', rotation: 180 })),
    },
    {
      id: 'arrow-down',
      category: 'lines',
      name: 'Panah Bawah (Flowchart)',
      sub: 'Alur diagram menurun',
      icon: MoveDown,
      color: '#10b981',
      action: () => onAddElement(createBaseElement('arrow', 'Panah Bawah', 60, 180, { fill: '#10b981', rotation: 90 })),
    },
    {
      id: 'arrow-up',
      category: 'lines',
      name: 'Panah Atas (Growth)',
      sub: 'Indikasi tren peningkatan',
      icon: MoveUp,
      color: '#f59e0b',
      action: () => onAddElement(createBaseElement('arrow', 'Panah Atas', 60, 180, { fill: '#f59e0b', rotation: 270 })),
    },
    {
      id: 'arrow-double-ended',
      category: 'lines',
      name: 'Panah Dua Arah (Sinkronisasi)',
      sub: 'Komunikasi dua arah bolak-balik',
      icon: ArrowRightLeft,
      color: '#38bdf8',
      action: () => onAddElement(createBaseElement('arrow', 'Panah Dua Arah', 220, 60, { fill: '#38bdf8' })),
    },
    {
      id: 'arrow-curved',
      category: 'lines',
      name: 'Panah Melengkung (Curved)',
      sub: 'Transisi melengkung halus',
      icon: Spline,
      color: '#ec4899',
      action: () => onAddElement(createBaseElement('arrow', 'Panah Melengkung', 160, 100, { fill: '#ec4899' })),
    },
    {
      id: 'arrow-elbow',
      category: 'lines',
      name: 'Konektor Siku 90° (Elbow)',
      sub: 'Jalur koneksi belok siku-siku',
      icon: CornerDownRight,
      color: '#f59e0b',
      action: () => onAddElement(createBaseElement('line', 'Konektor Siku', 180, 120, { fill: '#d97706' })),
    },
    {
      id: 'arrow-fork',
      category: 'lines',
      name: 'Panah Cabang Dua (Fork)',
      sub: 'Pemisahan satu alur jadi dua',
      icon: GitFork,
      color: '#a855f7',
      action: () => onAddElement(createBaseElement('arrow', 'Panah Cabang', 180, 140, { fill: '#9333ea' })),
    },
    {
      id: 'arrow-cycle-loop',
      category: 'lines',
      name: 'Panah Siklus Berulang (Loop)',
      sub: 'Iterasi continuous improvement',
      icon: RefreshCw,
      color: '#10b981',
      action: () => onAddElement(createBaseElement('circle', 'Siklus Loop', 160, 160, { fill: 'transparent', stroke: '#10b981', strokeWidth: 4 })),
    },
    {
      id: 'arrow-chevron',
      category: 'lines',
      name: 'Chevron Panah Cepat',
      sub: 'Simbol maju cepat modern',
      icon: MoveRight,
      color: '#6366f1',
      action: () => onAddElement(createBaseElement('arrow', 'Chevron Cepat', 140, 50, { fill: '#4f46e5' })),
    },
    {
      id: 'line-wavy',
      category: 'lines',
      name: 'Garis Gelombang (Wave)',
      sub: 'Aksen dekoratif sinusoidal',
      icon: Spline,
      color: '#f43f5e',
      action: () => onAddElement(createBaseElement('line', 'Garis Gelombang', 360, 12, { fill: '#f43f5e' })),
    },
    {
      id: 'line-curly-bracket',
      category: 'lines',
      name: 'Kurung Kurawal Pengelompok ({ )',
      sub: 'Menghubungkan beberapa item',
      icon: HelpCircle,
      color: '#a5b4fc',
      action: () => onAddElement(createBaseElement('text', 'Kurung Kurawal', 80, 240, { content: '}', fontSize: 160, color: '#6366f1', textAlign: 'center' })),
    },
    {
      id: 'line-axis-grid',
      category: 'lines',
      name: 'Sumbu Koordinat (X & Y Axis)',
      sub: 'Garis salib penanda kuadran',
      icon: Plus,
      color: '#475569',
      action: () => onAddElement(createBaseElement('line', 'Sumbu Axis', 320, 320, { fill: '#334155' })),
    },

    // ══════════════════════════════════════════════════════════════════════════
    // 4. BADGES, TAGS & VISUAL ACCENTS (81 - 100)
    // ══════════════════════════════════════════════════════════════════════════
    {
      id: 'badge-status-online',
      category: 'badges',
      name: 'Status: Aktif / Online (Hijau)',
      sub: 'Indikator ketersediaan server',
      icon: CheckCircle2,
      color: '#10b981',
      action: () => onAddElement(createBaseElement('badge-shape', 'Status Online', 140, 34, { content: '● AKTIF 99.9%', fill: '#064e3b', color: '#34d399', borderRadius: 9999 })),
    },
    {
      id: 'badge-status-pending',
      category: 'badges',
      name: 'Status: Menunggu / Pending',
      sub: 'Indikator proses berjalan',
      icon: Clock,
      color: '#f59e0b',
      action: () => onAddElement(createBaseElement('badge-shape', 'Status Pending', 150, 34, { content: '⏳ MENUNGGU', fill: '#78350f', color: '#fcd34d', borderRadius: 9999 })),
    },
    {
      id: 'badge-status-error',
      category: 'badges',
      name: 'Status: Kritis / Error (Merah)',
      sub: 'Peringatan kegagalan proses',
      icon: AlertCircle,
      color: '#ef4444',
      action: () => onAddElement(createBaseElement('badge-shape', 'Status Error', 140, 34, { content: '✕ KRITIS', fill: '#7f1d1d', color: '#fca5a5', borderRadius: 9999 })),
    },
    {
      id: 'badge-pro-gold',
      category: 'badges',
      name: 'Pill Emas PRO MEMBER ★',
      sub: 'Label tingkat premium gold',
      icon: Award,
      color: '#fbbf24',
      action: () => onAddElement(createBaseElement('badge-shape', 'Badge Pro', 140, 34, { content: '★ PRO STUDIO', fill: '#713f12', color: '#fde047', stroke: '#eab308', strokeWidth: 1.5, borderRadius: 9999 })),
    },
    {
      id: 'badge-new-purple',
      category: 'badges',
      name: 'Pill Ungu FITUR BARU ✨',
      sub: 'Penanda perilisan teranyar',
      icon: Sparkles,
      color: '#c084fc',
      action: () => onAddElement(createBaseElement('badge-shape', 'Badge Baru', 130, 34, { content: '✨ BARU', fill: '#581c87', color: '#e9d5ff', borderRadius: 9999 })),
    },
    {
      id: 'badge-beta-cyan',
      category: 'badges',
      name: 'Pill Biru BETA PREVIEW ⚡',
      sub: 'Fitur eksperimental tahap uji',
      icon: Zap,
      color: '#38bdf8',
      action: () => onAddElement(createBaseElement('badge-shape', 'Badge Beta', 140, 34, { content: '⚡ BETA v2', fill: '#0c4a6e', color: '#7dd3fc', borderRadius: 9999 })),
    },
    {
      id: 'badge-verified-check',
      category: 'badges',
      name: 'Badge Terverifikasi (Check)',
      sub: 'Label validitas riset teruji',
      icon: Check,
      color: '#38bdf8',
      action: () => onAddElement(createBaseElement('badge-shape', 'Badge Verified', 160, 34, { content: '✓ TERVERIFIKASI', fill: '#172554', color: '#93c5fd', stroke: '#3b82f6', strokeWidth: 1.5, borderRadius: 9999 })),
    },
    {
      id: 'badge-step-01',
      category: 'badges',
      name: 'Nomor Langkah #01 Lingkaran',
      sub: 'Indikator tahap 1',
      icon: Hash,
      color: '#6366f1',
      action: () => onAddElement(createBaseElement('circle', 'Langkah 01', 50, 50, { content: '1', fontSize: 22, fontWeight: 'bold', fill: '#4f46e5', color: '#ffffff', textAlign: 'center' })),
    },
    {
      id: 'badge-step-02',
      category: 'badges',
      name: 'Nomor Langkah #02 Lingkaran',
      sub: 'Indikator tahap 2',
      icon: Hash,
      color: '#8b5cf6',
      action: () => onAddElement(createBaseElement('circle', 'Langkah 02', 50, 50, { content: '2', fontSize: 22, fontWeight: 'bold', fill: '#7c3aed', color: '#ffffff', textAlign: 'center' })),
    },
    {
      id: 'badge-step-03',
      category: 'badges',
      name: 'Nomor Langkah #03 Lingkaran',
      sub: 'Indikator tahap 3',
      icon: Hash,
      color: '#ec4899',
      action: () => onAddElement(createBaseElement('circle', 'Langkah 03', 50, 50, { content: '3', fontSize: 22, fontWeight: 'bold', fill: '#db2777', color: '#ffffff', textAlign: 'center' })),
    },
    {
      id: 'badge-step-04',
      category: 'badges',
      name: 'Nomor Langkah #04 Lingkaran',
      sub: 'Indikator tahap 4',
      icon: Hash,
      color: '#10b981',
      action: () => onAddElement(createBaseElement('circle', 'Langkah 04', 50, 50, { content: '4', fontSize: 22, fontWeight: 'bold', fill: '#059669', color: '#ffffff', textAlign: 'center' })),
    },
    {
      id: 'badge-discount-ribbon',
      category: 'badges',
      name: 'Pita Diskon Merah',
      sub: 'Label potongan harga heboh',
      icon: Tag,
      color: '#f43f5e',
      action: () => onAddElement(createBaseElement('badge-shape', 'Pita Diskon', 140, 36, { content: 'DISKON 70%', fill: '#e11d48', color: '#ffffff', borderRadius: 8 })),
    },
    {
      id: 'badge-outline-tag',
      category: 'badges',
      name: 'Tag Garis Tipis (Outline)',
      sub: 'Label kategori minimalis',
      icon: Tag,
      color: '#94a3b8',
      action: () => onAddElement(createBaseElement('badge-shape', 'Tag Outline', 120, 32, { content: '#Teknologi', fill: 'transparent', stroke: '#475569', strokeWidth: 1.5, color: '#cbd5e1', borderRadius: 9999 })),
    },
    {
      id: 'badge-pulsing-dot',
      category: 'badges',
      name: 'Glow Dot Marker',
      sub: 'Titik denyut live indicator',
      icon: Circle,
      color: '#34d399',
      action: () => onAddElement(createBaseElement('circle', 'Glow Dot', 20, 20, { fill: '#10b981', stroke: '#34d399', strokeWidth: 3 })),
    },
    {
      id: 'badge-stamp-confidential',
      category: 'badges',
      name: 'Stempel Merah RAHASIA',
      sub: 'Stempel dokumen CONFIDENTIAL',
      icon: Shield,
      color: '#ef4444',
      action: () => onAddElement(createBaseElement('card', 'Stempel Rahasia', 220, 60, { content: 'RAHASIA / DOKUMEN INTERNAL', fontSize: 13, fontWeight: 'extrabold', fill: '#450a0a', stroke: '#dc2626', strokeWidth: 2, color: '#fca5a5', textAlign: 'center', borderRadius: 8, rotation: -6 })),
    },
    {
      id: 'badge-stamp-approved',
      category: 'badges',
      name: 'Stempel Hijau DISETUJUI',
      sub: 'Stempel ACC pembimbing / review',
      icon: CheckCircle2,
      color: '#10b981',
      action: () => onAddElement(createBaseElement('card', 'Stempel Disetujui', 200, 60, { content: '✓ DISETUJUI DOSEN', fontSize: 14, fontWeight: 'extrabold', fill: '#052e16', stroke: '#16a34a', strokeWidth: 2, color: '#86efac', textAlign: 'center', borderRadius: 8, rotation: 4 })),
    },
    {
      id: 'badge-stamp-draft',
      category: 'badges',
      name: 'Stempel Abu-Abu KONSEP DRAFT',
      sub: 'Watermark draf sementara',
      icon: FileCode2,
      color: '#94a3b8',
      action: () => onAddElement(createBaseElement('card', 'Stempel Draft', 200, 55, { content: 'DRAFT — REVISI II', fontSize: 13, fontWeight: 'bold', fill: '#1e293b', stroke: '#475569', strokeWidth: 1.5, color: '#94a3b8', textAlign: 'center', borderRadius: 6 })),
    },
    {
      id: 'badge-dot-grid',
      category: 'badges',
      name: 'Pola Dot Grid Tile',
      sub: 'Dekorasi latar belakang titik-titik',
      icon: GitFork,
      color: '#475569',
      action: () => onAddElement(createBaseElement('card', 'Pola Dot Grid', 200, 140, { content: '• • • • • • • •\n• • • • • • • •\n• • • • • • • •\n• • • • • • • •', fontSize: 18, color: '#475569', fill: 'transparent', textAlign: 'center' })),
    },
    {
      id: 'badge-accent-blur-orb',
      category: 'badges',
      name: 'Glowing Blur Orb (Ungu)',
      sub: 'Aksen pencahayaan atmosferik slide',
      icon: Sparkles,
      color: '#a855f7',
      action: () => onAddElement(createBaseElement('circle', 'Blur Orb Ungu', 260, 260, { fill: 'rgba(168, 85, 247, 0.25)', shadow: '2xl' })),
    },
    {
      id: 'badge-accent-blur-cyan',
      category: 'badges',
      name: 'Glowing Blur Orb (Cyan)',
      sub: 'Aksen cahaya neon teknologi',
      icon: Sparkles,
      color: '#06b6d4',
      action: () => onAddElement(createBaseElement('circle', 'Blur Orb Cyan', 260, 260, { fill: 'rgba(6, 182, 212, 0.25)', shadow: '2xl' })),
    },
  ], [onAddElement]);

  // Filter items by section and search query
  const filteredItems = useMemo(() => {
    return catalog.filter((item) => {
      const matchSection = section === 'all' || item.category === section;
      const matchQuery =
        !searchQuery.trim() ||
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.sub.toLowerCase().includes(searchQuery.toLowerCase());
      return matchSection && matchQuery;
    });
  }, [catalog, section, searchQuery]);

  return (
    <div className="space-y-3">
      {/* Search Input */}
      <div className="relative">
        <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-500" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Cari dari 100+ elemen..."
          className="w-full bg-slate-900 border border-slate-800 focus:border-indigo-500 rounded-xl pl-8 pr-3 py-1.5 text-[11px] text-slate-200 placeholder-slate-500 outline-none transition-colors"
        />
        {searchQuery && (
          <button
            onClick={() => setSearchQuery('')}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 text-[10px]"
          >
            ✕
          </button>
        )}
      </div>

      {/* Sub-navigation Category Filter Pills */}
      <div className="flex items-center gap-1 overflow-x-auto pb-1 scrollbar-none text-[10px]">
        {[
          { id: 'all', label: 'Semua (100)' },
          { id: 'text', label: 'Teks (25)' },
          { id: 'shapes', label: 'Bentuk (35)' },
          { id: 'lines', label: 'Garis (20)' },
          { id: 'badges', label: 'Badge (20)' },
          { id: 'blocks', label: 'Blok AI ✨' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setSection(tab.id as any)}
            className={`px-2.5 py-1 rounded-lg font-semibold shrink-0 transition-colors ${
              section === tab.id
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'bg-slate-900/80 text-slate-400 hover:text-slate-200 hover:bg-slate-800'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* ── SMART BLOCKS TAB ── */}
      {section === 'blocks' ? (
        <SidebarSmartBlocksTab onAddElement={onAddElement} onAddElements={onAddElements} />
      ) : (
        /* ── ELEMENTS GRID LIST ── */
        <div className="space-y-1.5">
          <div className="text-[10px] text-slate-500 px-1 flex items-center justify-between">
            <span>Menampilkan {filteredItems.length} elemen</span>
            <span className="text-[9px] font-mono text-indigo-400">Klik untuk menambahkan</span>
          </div>

          <div className="grid grid-cols-1 gap-1.5 max-h-[calc(100vh-270px)] overflow-y-auto pr-0.5">
            {filteredItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={item.action}
                  className="w-full text-left p-2 rounded-xl bg-slate-900/60 hover:bg-slate-800/90 border border-slate-800/80 hover:border-indigo-500/60 transition-all flex items-center gap-2.5 group active:scale-[0.99]"
                >
                  <div
                    className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0 transition-transform group-hover:scale-105"
                    style={{
                      backgroundColor: `${item.color || '#6366f1'}18`,
                      color: item.color || '#818cf8',
                    }}
                  >
                    <Icon className="w-3.5 h-3.5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="font-semibold text-slate-200 text-[11px] truncate group-hover:text-white">
                      {item.name}
                    </div>
                    <div className="text-[9px] text-slate-500 truncate group-hover:text-slate-400">
                      {item.sub}
                    </div>
                  </div>
                  <span className="text-slate-600 group-hover:text-indigo-400 text-xs transition-colors shrink-0 font-mono">
                    +
                  </span>
                </button>
              );
            })}
          </div>

          {filteredItems.length === 0 && (
            <div className="py-8 text-center text-slate-500 text-xs">
              Tidak ada elemen yang cocok dengan kata kunci "{searchQuery}".
            </div>
          )}
        </div>
      )}
    </div>
  );
};
