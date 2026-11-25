import React from 'react';
import { Download, Loader2 } from 'lucide-react';
import { DesignProject, Slide } from '../../types';

interface PdfExportTabProps {
  project: DesignProject;
  activeSlide: Slide;
  pdfScope: 'all' | 'active' | 'custom';
  customRange?: string;
  watermarkText?: string;
  isExporting: boolean;
  exportProgress: string;
  onPdfScopeChange: (scope: 'all' | 'active' | 'custom') => void;
  onCustomRangeChange?: (range: string) => void;
  onWatermarkChange?: (text: string) => void;
  onExport: () => void;
}

export const PdfExportTab: React.FC<PdfExportTabProps> = ({
  project,
  activeSlide,
  pdfScope,
  customRange = '1',
  watermarkText = '',
  isExporting,
  exportProgress,
  onPdfScopeChange,
  onCustomRangeChange,
  onWatermarkChange,
  onExport,
}) => {
  return (
    <div className="space-y-4">
      <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
        Pilih cakupan dokumen PDF yang ingin Anda cetak:
      </p>

      {/* PDF Scope Selector */}
      <div className="grid grid-cols-3 gap-2">
        <button
          type="button"
          onClick={() => onPdfScopeChange('all')}
          className={`p-2.5 rounded-xl border text-left transition-all ${
            pdfScope === 'all'
              ? 'bg-indigo-50 dark:bg-indigo-600/20 border-indigo-500 text-indigo-950 dark:text-white shadow-xs font-semibold'
              : 'bg-slate-50 hover:bg-slate-100 dark:bg-slate-950 dark:hover:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <div className="font-bold text-xs">Semua Slide</div>
          <div className="text-[10px] text-slate-500 dark:text-slate-400">{project.slides.length} halaman</div>
        </button>

        <button
          type="button"
          onClick={() => onPdfScopeChange('active')}
          className={`p-2.5 rounded-xl border text-left transition-all ${
            pdfScope === 'active'
              ? 'bg-indigo-50 dark:bg-indigo-600/20 border-indigo-500 text-indigo-950 dark:text-white shadow-xs font-semibold'
              : 'bg-slate-50 hover:bg-slate-100 dark:bg-slate-950 dark:hover:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <div className="font-bold text-xs truncate">Slide Aktif</div>
          <div className="text-[10px] text-slate-500 dark:text-slate-400 truncate">Halaman ini saja</div>
        </button>

        <button
          type="button"
          onClick={() => onPdfScopeChange('custom')}
          className={`p-2.5 rounded-xl border text-left transition-all ${
            pdfScope === 'custom'
              ? 'bg-indigo-50 dark:bg-indigo-600/20 border-indigo-500 text-indigo-950 dark:text-white shadow-xs font-semibold'
              : 'bg-slate-50 hover:bg-slate-100 dark:bg-slate-950 dark:hover:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <div className="font-bold text-xs truncate">Pilih Rentang</div>
          <div className="text-[10px] text-slate-500 dark:text-slate-400 truncate">Kustom (misal: 1-3)</div>
        </button>
      </div>

      {pdfScope === 'custom' && (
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
          <p className="text-[10px] text-slate-500 dark:text-slate-400">
            Format: <code className="text-indigo-600 dark:text-indigo-400 font-bold">1-3, 5</code> akan mengekspor slide 1, 2, 3, dan 5.
          </p>
        </div>
      )}

      {/* Watermark Protection Option */}
      {onWatermarkChange && (
        <div className="p-3 bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-xl space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-slate-800 dark:text-slate-300 flex items-center gap-1.5">
              <span>🛡️ Watermark / Cap Air Transparan Dokumen</span>
            </span>
            {watermarkText && (
              <button
                type="button"
                onClick={() => onWatermarkChange("")}
                className="text-[10px] text-slate-500 dark:text-slate-400 hover:text-rose-500 dark:hover:text-rose-400 transition-colors"
              >
                Hapus Cap
              </button>
            )}
          </div>
          <input
            type="text"
            value={watermarkText}
            onChange={(e) => onWatermarkChange(e.target.value)}
            placeholder="Contoh: DRAFT, CONFIDENTIAL, RAHASIA (Opsional)"
            className="w-full bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-800 focus:border-indigo-500 rounded-lg px-2.5 py-1.5 text-xs text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 outline-none transition-colors"
          />
          <div className="flex flex-wrap items-center gap-1.5 text-[10px] text-slate-500 dark:text-slate-400">
            <span>Preset:</span>
            {["DRAFT", "CONFIDENTIAL", "INTERNAL ONLY", "PROPOSAL"].map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => onWatermarkChange(preset)}
                className="px-1.5 py-0.5 rounded bg-slate-200 hover:bg-slate-300 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-mono transition-colors text-[9px]"
              >
                {preset}
              </button>
            ))}
          </div>
        </div>
      )}

      <button
        onClick={onExport}
        disabled={isExporting}
        className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-semibold rounded-xl text-sm flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/30 transition-all active:scale-[0.98]"
      >
        {isExporting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
        <span>
          {isExporting
            ? (exportProgress || 'Menyusun Dokumen PDF...')
            : pdfScope === 'active'
            ? 'Unduh PDF (1 Halaman Slide Ini)'
            : pdfScope === 'custom'
            ? `Unduh Dokumen PDF (Rentang: ${customRange || 'Kustom'})`
            : `Unduh Dokumen PDF (${project.slides.length} Halaman)`}
        </span>
      </button>
    </div>
  );
};
