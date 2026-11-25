import React from 'react';
import { Download, Loader2 } from 'lucide-react';
import { DesignProject, Slide } from '../../types';

interface PdfExportTabProps {
  project: DesignProject;
  activeSlide: Slide;
  pdfScope: 'all' | 'active' | 'custom';
  customRange?: string;
  isExporting: boolean;
  exportProgress: string;
  onPdfScopeChange: (scope: 'all' | 'active' | 'custom') => void;
  onCustomRangeChange?: (range: string) => void;
  onExport: () => void;
}

export const PdfExportTab: React.FC<PdfExportTabProps> = ({
  project,
  activeSlide,
  pdfScope,
  customRange = '1',
  isExporting,
  exportProgress,
  onPdfScopeChange,
  onCustomRangeChange,
  onExport,
}) => {
  return (
    <div className="space-y-4">
      <p className="text-xs text-slate-400 leading-relaxed">
        Pilih cakupan dokumen PDF yang ingin Anda cetak:
      </p>

      {/* PDF Scope Selector */}
      <div className="grid grid-cols-3 gap-2">
        <button
          type="button"
          onClick={() => onPdfScopeChange('all')}
          className={`p-2.5 rounded-xl border text-left transition-all ${
            pdfScope === 'all'
              ? 'bg-indigo-600/20 border-indigo-500 text-white shadow-sm'
              : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
          }`}
        >
          <div className="font-bold text-xs">Semua Slide</div>
          <div className="text-[10px] text-slate-500">{project.slides.length} halaman</div>
        </button>

        <button
          type="button"
          onClick={() => onPdfScopeChange('active')}
          className={`p-2.5 rounded-xl border text-left transition-all ${
            pdfScope === 'active'
              ? 'bg-indigo-600/20 border-indigo-500 text-white shadow-sm'
              : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
          }`}
        >
          <div className="font-bold text-xs truncate">Slide Aktif</div>
          <div className="text-[10px] text-slate-500 truncate">Halaman ini saja</div>
        </button>

        <button
          type="button"
          onClick={() => onPdfScopeChange('custom')}
          className={`p-2.5 rounded-xl border text-left transition-all ${
            pdfScope === 'custom'
              ? 'bg-indigo-600/20 border-indigo-500 text-white shadow-sm'
              : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
          }`}
        >
          <div className="font-bold text-xs truncate">Pilih Rentang</div>
          <div className="text-[10px] text-slate-500 truncate">Kustom (misal: 1-3)</div>
        </button>
      </div>

      {pdfScope === 'custom' && (
        <div className="p-3 bg-slate-950/80 border border-slate-800 rounded-xl space-y-1.5 animate-in fade-in duration-150">
          <label className="text-[11px] font-medium text-slate-300 block">
            Ketik nomor atau rentang slide (pisahkan dengan koma):
          </label>
          <input
            type="text"
            value={customRange}
            onChange={(e) => onCustomRangeChange?.(e.target.value)}
            placeholder={`cth: 1-3, 5 (Maksimal: ${project.slides.length})`}
            className="w-full bg-slate-900 border border-slate-800 focus:border-indigo-500 rounded-lg px-2.5 py-1.5 text-xs text-white font-mono outline-none"
          />
          <p className="text-[10px] text-slate-500">
            Format: <code className="text-indigo-400">1-3, 5</code> akan mengekspor slide 1, 2, 3, dan 5.
          </p>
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
