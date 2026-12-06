import React, { useState, useEffect } from 'react';
import { Slide } from '../../types';
import { Award, Clock, Download, CheckCircle2, AlertTriangle, X, Play, Copy, Check } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useTranslation } from '../../i18n/PolyglotContext';

interface PresenterRehearsalModalProps {
  isOpen: boolean;
  onClose: () => void;
  slides: Slide[];
  slideDurations: Record<number, number>;
  totalSeconds: number;
  projectTitle: string;
}

export const PresenterRehearsalModal: React.FC<PresenterRehearsalModalProps> = ({
  isOpen,
  onClose,
  slides,
  slideDurations,
  totalSeconds,
  projectTitle,
}) => {
  const { t } = useTranslation();
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}m ${s.toString().padStart(2, '0')}d`;
  };

  // Calculate target seconds per slide based on note words
  const slideStats = slides.map((s, idx) => {
    const words = (s.notes || '').trim().split(/\s+/).filter(Boolean).length;
    const targetSec = Math.max(15, Math.ceil((words / 130) * 60) + 10);
    const actualSec = slideDurations[idx] || 0;
    const diff = actualSec - targetSec;

    let status: 'good' | 'fast' | 'slow' = 'good';
    if (actualSec === 0) {
      status = 'fast';
    } else if (diff > 15) {
      status = 'slow';
    } else if (diff < -15 && targetSec > 25) {
      status = 'fast';
    }

    return {
      index: idx + 1,
      title: s.title || `Slide ${idx + 1}`,
      targetSec,
      actualSec,
      status,
      diff,
    };
  });

  const totalTargetSec = slideStats.reduce((acc, s) => acc + s.targetSec, 0);

  const handleDownloadReport = () => {
    const lines = [
      `📊 LAPORAN HASIL LATIHAN PRESENTASI (REHEARSAL REPORT)`,
      `Proyek: ${projectTitle || 'Presentasi'}`,
      `Tanggal: ${new Date().toLocaleDateString('id-ID', { dateStyle: 'long', timeStyle: 'short' })}`,
      `Total Durasi Aktual: ${formatTime(totalSeconds)}`,
      `Total Target Estimasi: ${formatTime(totalTargetSec)}`,
      `Performa Keseluruhan: ${Math.abs(totalSeconds - totalTargetSec) <= 30 ? 'Sangat Presisi (On Target)' : totalSeconds > totalTargetSec ? 'Melebihi Waktu' : 'Lebih Cepat'}`,
      '',
      '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━',
      'RINCIAN DURASI PER SLIDE:',
      ...slideStats.map(
        (s) =>
          `[Slide ${s.index}] ${s.title}\n  - Aktual: ${formatTime(s.actualSec)} | Target: ${formatTime(s.targetSec)} | Status: ${
            s.status === 'good' ? 'Tepat Waktu' : s.status === 'slow' ? 'Terlalu Panjang' : 'Terlalu Singkat'
          }`
      ),
      '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━',
      'Catatan Evaluasi: Gunakan pacing santai ~130 kata per menit untuk artikulasi maksimal.',
    ];

    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `evaluasi_latihan_${(projectTitle || 'presentasi').toLowerCase().replace(/[^a-z0-9]/g, '_')}.txt`;
    a.click();
    URL.revokeObjectURL(url);
    confetti({ particleCount: 50, spread: 60, origin: { y: 0.7 } });
  };

  const handleCopyMarkdown = async () => {
    const mdLines = [
      `# 📊 ${t('presenter.rehearsalReport') || 'Laporan Hasil Latihan Presentasi'}`,
      `**Proyek**: ${projectTitle || 'Presentasi'}  `,
      `**Tanggal**: ${new Date().toLocaleDateString('id-ID', { dateStyle: 'long', timeStyle: 'short' })}  `,
      `**Total Durasi Aktual**: ${formatTime(totalSeconds)}  `,
      `**Total Target Estimasi**: ${formatTime(totalTargetSec)}  `,
      `**Performa**: ${Math.abs(totalSeconds - totalTargetSec) <= 30 ? 'Sangat Presisi (On Target)' : totalSeconds > totalTargetSec ? 'Melebihi Waktu' : 'Lebih Cepat'}  `,
      '',
      '| Slide | Judul | Aktual | Target | Status |',
      '| --- | --- | --- | --- | --- |',
      ...slideStats.map(s => `| ${s.index} | ${s.title} | ${formatTime(s.actualSec)} | ${formatTime(s.targetSec)} | ${s.status === 'good' ? '✅ Tepat Waktu' : s.status === 'slow' ? '⚠️ Over' : '⚡ Under'} |`),
    ];
    try {
      await navigator.clipboard.writeText(mdLines.join('\n'));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
      confetti({ particleCount: 35, spread: 50, origin: { y: 0.8 } });
    } catch {}
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-150">
      <div className="w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[85vh]">
        {/* Header */}
        <div className="p-5 border-b border-slate-800/80 flex items-center justify-between bg-slate-950/40">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <span>Evaluasi Pacing Latihan Presentasi</span>
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                  SELESAI
                </span>
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Perbandingan durasi bicara aktual Anda terhadap target ritme ideal presentasi.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white rounded-xl hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-5 overflow-y-auto space-y-4 flex-1">
          {/* Top Summary Cards */}
          <div className="grid grid-cols-3 gap-3">
            <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800/80">
              <div className="text-[11px] text-slate-400 font-medium">Waktu Latihan Aktual</div>
              <div className="text-xl font-bold font-mono text-white mt-1">{formatTime(totalSeconds)}</div>
            </div>
            <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800/80">
              <div className="text-[11px] text-slate-400 font-medium">Target Waktu Pacing</div>
              <div className="text-xl font-bold font-mono text-indigo-300 mt-1">{formatTime(totalTargetSec)}</div>
            </div>
            <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800/80">
              <div className="text-[11px] text-slate-400 font-medium">Akurasi Ritme</div>
              <div className="text-xl font-bold font-mono text-emerald-400 mt-1">
                {Math.abs(totalSeconds - totalTargetSec) <= 30
                  ? '98% (Tepat)'
                  : totalSeconds > totalTargetSec
                  ? `+${Math.round(totalSeconds - totalTargetSec)}s`
                  : `-${Math.round(totalTargetSec - totalSeconds)}s`}
              </div>
            </div>
          </div>

          {/* Slide Breakdown Table */}
          <div className="space-y-2">
            <div className="text-xs font-bold text-slate-300 flex items-center justify-between">
              <span>Rincian Waktu Per Halaman Slide:</span>
              <span className="text-[11px] text-slate-500 font-normal">
                {slides.length} slide tercatat
              </span>
            </div>

            <div className="divide-y divide-slate-800/60 border border-slate-800 rounded-2xl overflow-hidden bg-slate-950/60">
              {slideStats.map((stat) => (
                <div key={stat.index} className="p-3 flex items-center justify-between text-xs hover:bg-slate-800/30 transition-colors">
                  <div className="flex items-center gap-2.5">
                    <span className="w-6 h-6 rounded-lg bg-slate-800 text-slate-300 font-mono text-[11px] font-bold flex items-center justify-center">
                      {stat.index}
                    </span>
                    <span className="font-medium text-slate-200 max-w-[240px] truncate">
                      {stat.title}
                    </span>
                  </div>

                  <div className="flex items-center gap-4 font-mono text-[11px]">
                    <span className="text-slate-400">
                      Target: <span className="text-slate-200">{formatTime(stat.targetSec)}</span>
                    </span>
                    <span className="font-bold text-white">
                      Aktual: <span className={stat.status === 'slow' ? 'text-rose-400' : stat.status === 'fast' ? 'text-amber-400' : 'text-emerald-400'}>
                        {formatTime(stat.actualSec)}
                      </span>
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        stat.status === 'good'
                          ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                          : stat.status === 'slow'
                          ? 'bg-rose-500/15 text-rose-400 border border-rose-500/30'
                          : 'bg-amber-500/15 text-amber-400 border border-amber-500/30'
                      }`}
                    >
                      {stat.status === 'good' ? 'Tepat' : stat.status === 'slow' ? 'Over' : 'Under'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-800/80 bg-slate-950/60 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleDownloadReport}
              className="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-xl text-xs font-semibold flex items-center gap-2 transition-colors border border-slate-700/80"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{t('presenter.downloadReport') || 'Unduh Laporan (.txt)'}</span>
            </button>
            <button
              type="button"
              onClick={handleCopyMarkdown}
              className="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-xl text-xs font-semibold flex items-center gap-2 transition-colors border border-slate-700/80"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-indigo-400" />}
              <span>{copied ? (t('presenter.copiedMarkdown') || 'Tersalin!') : (t('presenter.copyMarkdown') || 'Salin Markdown')}</span>
            </button>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-semibold shadow-md shadow-indigo-600/30 transition-all ml-auto"
          >
            {t('common.close') || 'Selesai & Tutup'}
          </button>
        </div>
      </div>
    </div>
  );
};
