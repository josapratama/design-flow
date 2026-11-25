import React from 'react';
import { Sparkles, Download, Loader2 } from 'lucide-react';
import { DesignProject, Slide } from '../../types';

interface PptxExportTabProps {
  project: DesignProject;
  activeSlide?: Slide;
  pptxScope?: 'all' | 'active' | 'custom';
  customRange?: string;
  isExporting: boolean;
  exportProgress: string;
  onPptxScopeChange?: (scope: 'all' | 'active' | 'custom') => void;
  onCustomRangeChange?: (range: string) => void;
  onExport: () => void;
}

export const PptxExportTab: React.FC<PptxExportTabProps> = ({
  project,
  activeSlide,
  pptxScope = 'all',
  customRange = '1',
  isExporting,
  exportProgress,
  onPptxScopeChange,
  onCustomRangeChange,
  onExport,
}) => {
  return (
    <div className="space-y-4">
      <div className="p-3 bg-indigo-500/10 border border-indigo-500/20 rounded-xl flex items-start gap-3">
        <Sparkles className="w-5 h-5 text-indigo-500 dark:text-indigo-400 shrink-0 mt-0.5" />
        <div className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
          <strong className="text-slate-900 dark:text-white block mb-0.5">Format Asli PowerPoint Microsoft (.pptx)</strong>
          Diekspor sebagai bentuk shape, teks, gambar, dan kotak asli yang dapat diedit kembali di MS PowerPoint, Google Slides, maupun Keynote.
        </div>
      </div>

      {/* Scope Selector */}
      {onPptxScopeChange && (
        <div className="space-y-2">
          <label className="text-[10px] text-slate-500 dark:text-slate-400 font-semibold uppercase tracking-wider block">
            Cakupan Slide yang Diekspor
          </label>
          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={() => onPptxScopeChange('all')}
              className={`p-2.5 rounded-xl border text-left transition-all ${
                pptxScope === 'all'
                  ? 'bg-indigo-50 dark:bg-indigo-600/20 border-indigo-500 text-indigo-950 dark:text-white shadow-xs font-semibold'
                  : 'bg-slate-50 hover:bg-slate-100 dark:bg-slate-950 dark:hover:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <div className="font-bold text-xs">Semua Slide</div>
              <div className="text-[10px] text-slate-500 dark:text-slate-400">{project.slides.length} slide</div>
            </button>

            <button
              type="button"
              onClick={() => onPptxScopeChange('active')}
              className={`p-2.5 rounded-xl border text-left transition-all ${
                pptxScope === 'active'
                  ? 'bg-indigo-50 dark:bg-indigo-600/20 border-indigo-500 text-indigo-950 dark:text-white shadow-xs font-semibold'
                  : 'bg-slate-50 hover:bg-slate-100 dark:bg-slate-950 dark:hover:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <div className="font-bold text-xs truncate">Slide Aktif</div>
              <div className="text-[10px] text-slate-500 dark:text-slate-400 truncate">{activeSlide?.title || 'Slide Ini'}</div>
            </button>

            <button
              type="button"
              onClick={() => onPptxScopeChange('custom')}
              className={`p-2.5 rounded-xl border text-left transition-all ${
                pptxScope === 'custom'
                  ? 'bg-indigo-50 dark:bg-indigo-600/20 border-indigo-500 text-indigo-950 dark:text-white shadow-xs font-semibold'
                  : 'bg-slate-50 hover:bg-slate-100 dark:bg-slate-950 dark:hover:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <div className="font-bold text-xs truncate">Pilih Rentang</div>
              <div className="text-[10px] text-slate-500 dark:text-slate-400 truncate">Kustom (1-3, 5)</div>
            </button>
          </div>

          {pptxScope === 'custom' && (
            <div className="p-3 bg-slate-50 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 rounded-xl space-y-1.5 animate-in fade-in duration-150">
              <label className="text-[11px] font-medium text-slate-700 dark:text-slate-300 block">
                Ketik nomor atau rentang slide (pisahkan dengan koma):
              </label>
              <input
                type="text"
                value={customRange}
                onChange={(e) => onCustomRangeChange?.(e.target.value)}
                placeholder={`cth: 1-3, 5 (Maksimal: ${project.slides.length})`}
                className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-800 focus:border-indigo-500 rounded-lg px-2.5 py-1.5 text-xs text-slate-900 dark:text-white font-mono outline-none"
              />
            </div>
          )}
        </div>
      )}

      <div className="text-xs text-slate-600 dark:text-slate-400 space-y-1">
        <p>• Resolusi: 16:9 Widescreen (1920x1080)</p>
        <p>• Catatan Pembicara: Ikut disertakan di setiap slide</p>
      </div>

      <button
        onClick={onExport}
        disabled={isExporting}
        className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-semibold rounded-xl text-sm flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/30 transition-all active:scale-[0.98]"
      >
        {isExporting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
        <span>
          {isExporting
            ? (exportProgress || 'Menyusun Berkas PPTX...')
            : pptxScope === 'active'
            ? 'Unduh PPTX (1 Slide Ini)'
            : pptxScope === 'custom'
            ? `Unduh PPTX (Rentang: ${customRange || 'Kustom'})`
            : `Unduh PowerPoint (${project.slides.length} Slide)`}
        </span>
      </button>
    </div>
  );
};
