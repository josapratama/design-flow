import React, { useState } from 'react';
import { Sparkles, Search, X } from 'lucide-react';
import confetti from 'canvas-confetti';
import { DesignElement } from '../../types';
import { SMART_BLOCKS } from '../../templates/smart-blocks';
import { createBaseElement } from './sidebarUtils';

interface SidebarSmartBlocksTabProps {
  onAddElement: (element: DesignElement) => void;
  onAddElements: (elements: DesignElement[]) => void;
}

export const SidebarSmartBlocksTab: React.FC<SidebarSmartBlocksTabProps> = ({
  onAddElement,
  onAddElements,
}) => {
  const [aiTopic, setAiTopic] = useState('');
  const [isAiGenerating, setIsAiGenerating] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredBlocks = SMART_BLOCKS.filter(b => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return b.name.toLowerCase().includes(q) || b.description.toLowerCase().includes(q);
  });

  const handleGenerateFromTopic = () => {
    if (!aiTopic.trim()) return;
    setIsAiGenerating(true);
    const topic = aiTopic.trim();
    const lower = topic.toLowerCase();

    let elements: DesignElement[] = [];

    // 1. Pricing / Subscription Tiers Layout
    if (lower.includes('harga') || lower.includes('paket') || lower.includes('pricing') || lower.includes('tier') || lower.includes('langganan')) {
      elements = [
        createBaseElement('text', 'Tag Pricing', 280, 32, {
          x: 120,
          y: 90,
          content: 'PILIHAN PAKET & INVESTASI',
          fontSize: 14,
          fontWeight: 'bold',
          color: '#38bdf8',
        }),
        createBaseElement('heading', 'Judul Pricing', 1200, 60, {
          x: 120,
          y: 125,
          content: topic,
          fontSize: 40,
          fontWeight: 'extrabold',
          color: '#ffffff',
        }),
        createBaseElement('text', 'Sub Judul Pricing', 900, 40, {
          x: 120,
          y: 190,
          content: 'Pilih paket yang paling adaptif dan efisien untuk mendukung akselerasi proyek Anda.',
          fontSize: 16,
          color: '#94a3b8',
        }),
        // Tier 1: Starter
        createBaseElement('card', 'Paket Starter', 380, 360, {
          x: 120,
          y: 245,
          content: 'STARTER PLAN\n\nRp 0 / bln\n\n• Akses 5 kanvas aktif\n• Template dasar siap pakai\n• Ekspor WebM & PNG 720p\n• Komunitas support Discord',
          fill: '#1e293b',
          stroke: '#334155',
          strokeWidth: 1.5,
          borderRadius: 16,
          shadow: 'md',
        }),
        createBaseElement('button', 'CTA Starter', 320, 44, {
          x: 150,
          y: 540,
          content: 'Mulai Gratis',
          fill: '#334155',
          color: '#f8fafc',
          borderRadius: 10,
        }),
        // Tier 2: Pro (Featured)
        createBaseElement('card', 'Paket Pro', 380, 380, {
          x: 530,
          y: 235,
          content: 'PRO STUDIO ★\n\nRp 149.000 / bln\n\n• Kanvas tak terbatas & Smart Layout\n• Ekspor Video WebM 4K & PPTX Asli\n• Kolaborasi Realtime WebRTC\n• Cloud Sync & Simbol Dinamis',
          fill: '#0f172a',
          stroke: '#6366f1',
          strokeWidth: 2.5,
          borderRadius: 16,
          shadow: 'xl',
        }),
        createBaseElement('button', 'CTA Pro', 320, 48, {
          x: 560,
          y: 540,
          content: 'Pilih Pro Studio →',
          fill: '#6366f1',
          color: '#ffffff',
          borderRadius: 10,
          shadow: 'lg',
        }),
        // Tier 3: Enterprise
        createBaseElement('card', 'Paket Enterprise', 380, 360, {
          x: 940,
          y: 245,
          content: 'ENTERPRISE\n\nCustom / Tim\n\n• Dedicated Server & Custom Domain\n• Single Sign-On (SSO) & Audit Log\n• SLA Uptime 99.9% Bergaransi\n• Akses API & Integrasi Eksklusif',
          fill: '#1e293b',
          stroke: '#334155',
          strokeWidth: 1.5,
          borderRadius: 16,
          shadow: 'md',
        }),
        createBaseElement('button', 'CTA Enterprise', 320, 44, {
          x: 970,
          y: 540,
          content: 'Hubungi Sales',
          fill: '#334155',
          color: '#f8fafc',
          borderRadius: 10,
        }),
      ];
    }
    // 2. Timeline / Roadmap Layout
    else if (lower.includes('timeline') || lower.includes('roadmap') || lower.includes('tahapan') || lower.includes('fase') || lower.includes('langkah')) {
      elements = [
        createBaseElement('text', 'Tag Roadmap', 280, 32, {
          x: 120,
          y: 100,
          content: 'STRATEGI & RENCANA EKSEKUSI',
          fontSize: 14,
          fontWeight: 'bold',
          color: '#a855f7',
        }),
        createBaseElement('heading', 'Judul Roadmap', 1200, 60, {
          x: 120,
          y: 135,
          content: topic,
          fontSize: 40,
          fontWeight: 'extrabold',
          color: '#ffffff',
        }),
        createBaseElement('text', 'Deskripsi Roadmap', 900, 40, {
          x: 120,
          y: 200,
          content: 'Milestone pencapaian terstruktur dari tahap konseptual hingga adopsi skala penuh.',
          fontSize: 16,
          color: '#94a3b8',
        }),
        createBaseElement('card', 'Fase 1', 280, 240, {
          x: 120,
          y: 270,
          content: 'FASE 01\nInisiasi & Riset\n\n• Pengumpulan data primer\n• Wawancara stakeholder\n• Penetapan baseline target',
          fill: '#1e293b',
          stroke: '#6366f1',
          strokeWidth: 2,
          borderRadius: 14,
        }),
        createBaseElement('card', 'Fase 2', 280, 240, {
          x: 430,
          y: 270,
          content: 'FASE 02\nDesain & Validasi\n\n• Desain arsitektur sistem\n• Prototipe interaktif\n• Uji kegunaan berulang',
          fill: '#1e293b',
          stroke: '#8b5cf6',
          strokeWidth: 2,
          borderRadius: 14,
        }),
        createBaseElement('card', 'Fase 3', 280, 240, {
          x: 740,
          y: 270,
          content: 'FASE 03\nImplementasi & Uji\n\n• Integrasi backend & API\n• White-box & Black-box testing\n• Pelatihan tim operasional',
          fill: '#1e293b',
          stroke: '#ec4899',
          strokeWidth: 2,
          borderRadius: 14,
        }),
        createBaseElement('card', 'Fase 4', 280, 240, {
          x: 1050,
          y: 270,
          content: 'FASE 04\nPeluncuran & Review\n\n• Rollout produksi publik\n• Monitoring performa 24/7\n• Evaluasi pencapaian KPI',
          fill: '#1e293b',
          stroke: '#10b981',
          strokeWidth: 2,
          borderRadius: 14,
        }),
      ];
    }
    // 3. KPI / Metrics / Statistik Dashboard
    else if (lower.includes('kpi') || lower.includes('metrik') || lower.includes('statistik') || lower.includes('performa') || lower.includes('dashboard')) {
      elements = [
        createBaseElement('text', 'Tag KPI', 280, 32, {
          x: 120,
          y: 100,
          content: 'INDIKATOR KINERJA UTAMA',
          fontSize: 14,
          fontWeight: 'bold',
          color: '#10b981',
        }),
        createBaseElement('heading', 'Judul KPI', 1200, 60, {
          x: 120,
          y: 135,
          content: topic,
          fontSize: 40,
          fontWeight: 'extrabold',
          color: '#ffffff',
        }),
        createBaseElement('metric-card', 'Metric 1', 380, 150, {
          x: 120,
          y: 220,
          content: '+142%',
          subTitle: 'Pertumbuhan Efisiensi Alur Kerja',
          fill: '#0f172a',
          color: '#10b981',
          borderRadius: 16,
          stroke: '#059669',
          strokeWidth: 1.5,
        }),
        createBaseElement('metric-card', 'Metric 2', 380, 150, {
          x: 530,
          y: 220,
          content: '99.98%',
          subTitle: 'Keandalan Ketersediaan Sistem',
          fill: '#0f172a',
          color: '#38bdf8',
          borderRadius: 16,
          stroke: '#0284c7',
          strokeWidth: 1.5,
        }),
        createBaseElement('metric-card', 'Metric 3', 380, 150, {
          x: 940,
          y: 220,
          content: '4.95 / 5',
          subTitle: 'Skor Kepuasan Pengguna Akhir',
          fill: '#0f172a',
          color: '#f59e0b',
          borderRadius: 16,
          stroke: '#d97706',
          strokeWidth: 1.5,
        }),
        createBaseElement('card', 'Analisis Ringkas', 1200, 190, {
          x: 120,
          y: 400,
          content: 'Ringkasan Eksekutif Hasil Pengukuran:\n\nImplementasi strategi dan optimasi model berhasil melampaui seluruh target kuartalan. Peningkatan automasi workflow memangkas durasi pemrosesan hingga 58% dan menurunkan deviasi kesalahan ke angka mendekati nol.',
          fill: '#1e293b',
          stroke: '#334155',
          strokeWidth: 1.5,
          borderRadius: 16,
          shadow: 'lg',
        }),
      ];
    }
    // 4. Perbandingan / Komparasi / Before-After
    else if (lower.includes('banding') || lower.includes('komparasi') || lower.includes(' vs ') || lower.includes('versus') || lower.includes('sebelum')) {
      elements = [
        createBaseElement('text', 'Tag Komparasi', 280, 32, {
          x: 120,
          y: 100,
          content: 'ANALISIS KOMPARASI LANGSUNG',
          fontSize: 14,
          fontWeight: 'bold',
          color: '#f59e0b',
        }),
        createBaseElement('heading', 'Judul Komparasi', 1200, 60, {
          x: 120,
          y: 135,
          content: topic,
          fontSize: 40,
          fontWeight: 'extrabold',
          color: '#ffffff',
        }),
        createBaseElement('card', 'Sisi Konvensional', 580, 320, {
          x: 120,
          y: 220,
          content: 'PENDEKATAN KONVENSIONAL ✕\n\n• Proses manual membutuhkan waktu berhari-hari\n• Risiko inkonsistensi data tinggi\n• Fragmentasi format laporan yang sulit diaudit\n• Biaya operasional tinggi dengan skalabilitas rendah',
          fill: '#1e293b',
          stroke: '#ef4444',
          strokeWidth: 1.5,
          borderRadius: 16,
        }),
        createBaseElement('card', 'Sisi Modern', 580, 320, {
          x: 740,
          y: 220,
          content: 'PENDEKATAN TERINTEGRASI BARU ✓\n\n• Sinkronisasi otomatis dalam hitungan detik\n• Akurasi dan validitas terverifikasi 100%\n• Laporan standar industri yang siap diekspor multi-format\n• Efisiensi biaya hingga 70% dan adaptif terhadap skala tim',
          fill: '#0f172a',
          stroke: '#10b981',
          strokeWidth: 2,
          borderRadius: 16,
          shadow: 'xl',
        }),
      ];
    }
    // 5. Default Pillars Layout
    else {
      elements = [
        createBaseElement('text', 'Topik Tag', 240, 32, {
          x: 120,
          y: 120,
          content: 'IKHTISAR RISET & STRATEGI',
          fontSize: 14,
          fontWeight: 'bold',
          color: '#818cf8',
        }),
        createBaseElement('heading', 'Judul Slide', 1200, 70, {
          x: 120,
          y: 160,
          content: topic,
          fontSize: 44,
          fontWeight: 'extrabold',
          color: '#ffffff',
        }),
        createBaseElement('text', 'Deskripsi Topik', 900, 50, {
          x: 120,
          y: 235,
          content: `Analisis mendalam dan tinjauan komprehensif mengenai implementasi ${topic.toLowerCase()} untuk keunggulan operasional.`,
          fontSize: 18,
          color: '#94a3b8',
        }),
        createBaseElement('card', 'Pilar 1', 380, 220, {
          x: 120,
          y: 320,
          content: 'Fokus Utama 01\n\nOptimasi arsitektur sistem dan peningkatan efisiensi alur kerja data secara terukur.',
          fill: '#1e293b',
          stroke: '#4f46e5',
          strokeWidth: 1.5,
          borderRadius: 16,
          shadow: 'lg',
        }),
        createBaseElement('card', 'Pilar 2', 380, 220, {
          x: 530,
          y: 320,
          content: 'Fokus Utama 02\n\nIntegrasi model kecerdasan buatan dengan parameter adaptif dan keandalan tinggi.',
          fill: '#1e293b',
          stroke: '#06b6d4',
          strokeWidth: 1.5,
          borderRadius: 16,
          shadow: 'lg',
        }),
        createBaseElement('card', 'Pilar 3', 380, 220, {
          x: 940,
          y: 320,
          content: 'Fokus Utama 03\n\nValidasi empiris hasil evaluasi komparatif terhadap metrik standar industri.',
          fill: '#1e293b',
          stroke: '#10b981',
          strokeWidth: 1.5,
          borderRadius: 16,
          shadow: 'lg',
        }),
        createBaseElement('metric-card', 'Metrik Utama', 240, 100, {
          x: 120,
          y: 570,
          content: '99.2%',
          subTitle: 'Reliability Index',
          fill: '#0f172a',
          color: '#38bdf8',
          borderRadius: 12,
        }),
        createBaseElement('button', 'Tombol Aksi', 220, 50, {
          x: 390,
          y: 595,
          content: 'Pelajari Selengkapnya →',
          fill: '#4f46e5',
          color: '#ffffff',
          borderRadius: 12,
          shadow: 'md',
        }),
      ];
    }

    onAddElements(elements);
    confetti({ particleCount: 70, spread: 60, origin: { y: 0.6 } });
    setIsAiGenerating(false);
    setAiTopic('');
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-1.5 text-amber-400">
        <Sparkles className="w-4 h-4" />
        <span className="text-xs font-bold text-slate-100">AI Slide Drafter</span>
      </div>

      <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
        <label className="text-[10px] text-slate-400 font-medium block">
          Tulis topik atau judul presentasi:
        </label>
        <textarea
          rows={2}
          value={aiTopic}
          onChange={e => setAiTopic(e.target.value)}
          placeholder="cth: 'Arsitektur Microservices & Kubernetes', 'Pitch Deck Fintech Syariah'..."
          className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-xs text-slate-200 outline-none focus:border-indigo-500 resize-none font-medium"
        />
        <button
          onClick={handleGenerateFromTopic}
          disabled={!aiTopic.trim() || isAiGenerating}
          className="w-full py-2 bg-gradient-to-r from-indigo-600 via-indigo-500 to-violet-600 hover:from-indigo-500 hover:to-violet-500 disabled:opacity-50 text-white rounded-lg text-xs font-bold transition-all shadow-md shadow-indigo-600/20 flex items-center justify-center gap-1.5"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>{isAiGenerating ? 'Menyusun Layout...' : 'Susun Slide dengan AI'}</span>
        </button>
      </div>

      <div className="space-y-2 pt-2 border-t border-slate-800">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider block">
            Pustaka Blok Desain Cepat
          </span>
          <span className="text-[10px] text-slate-500 font-mono">
            {filteredBlocks.length} dari {SMART_BLOCKS.length}
          </span>
        </div>

        {/* Search input for Smart Blocks */}
        <div className="relative">
          <Search className="w-3.5 h-3.5 text-slate-500 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Cari blok (arsitektur, prioritas, timeline...)"
            className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-lg pl-8 pr-7 py-1.5 text-xs text-slate-200 outline-none transition-colors"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        <div className="space-y-2">
          {filteredBlocks.length > 0 ? (
            filteredBlocks.map(block => (
              <button
                key={block.id}
                onClick={() => {
                  const generated = block.generateElements(120, 120);
                  onAddElements(generated);
                  confetti({ particleCount: 30, spread: 45, origin: { y: 0.7 } });
                }}
                className="w-full p-2.5 rounded-xl bg-slate-900/50 hover:bg-slate-800 border border-slate-800 hover:border-indigo-500/50 text-left transition-all group"
              >
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-slate-200 text-xs group-hover:text-white">
                    {block.name}
                  </span>
                  <span className="text-[9px] px-1.5 py-0.5 rounded bg-slate-800 text-indigo-400 border border-indigo-500/20 font-mono">
                    Smart Block
                  </span>
                </div>
                <p className="text-[10px] text-slate-400 mt-0.5 leading-snug">
                  {block.description}
                </p>
              </button>
            ))
          ) : (
            <div className="p-4 text-center text-xs text-slate-500 bg-slate-950/40 rounded-xl border border-slate-800/60">
              Tidak ada blok yang cocok dengan kata kunci &quot;{searchQuery}&quot;.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
