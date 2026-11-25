import React from 'react';
import { Download, Loader2, Zap, Sparkles, Printer, Layout, FileText } from 'lucide-react';
import { DesignProject, Slide } from '../../types';

export type PdfQuality = 'balanced' | 'high' | 'uncompressed';
export type PdfLayout = 'presentation' | 'handout' | 'grid_2' | 'grid_4' | 'grid_6';

interface PdfExportTabProps {
  project: DesignProject;
  activeSlide: Slide;
  pdfScope: 'all' | 'active' | 'custom';
  pdfQuality?: PdfQuality;
  pdfLayout?: PdfLayout;
  customRange?: string;
  watermarkText?: string;
  isExporting: boolean;
  exportProgress: string;
  onPdfScopeChange: (scope: 'all' | 'active' | 'custom') => void;
  onPdfQualityChange?: (quality: PdfQuality) => void;
  onPdfLayoutChange?: (layout: PdfLayout) => void;
  onCustomRangeChange?: (range: string) => void;
  onWatermarkChange?: (text: string) => void;
  onExport: () => void;
}

export const PdfExportTab: React.FC<PdfExportTabProps> = ({
  project,
  activeSlide,
  pdfScope,
  pdfQuality = 'balanced',
  pdfLayout = 'presentation',
  customRange = '1',
  watermarkText = '',
  isExporting,
  exportProgress,
  onPdfScopeChange,
  onPdfQualityChange,
  onPdfLayoutChange,
  onCustomRangeChange,
  onWatermarkChange,
  onExport,
}) => {
  return (
    <div className="space-y-4">
      {/* PDF Layout Selector: Presentation (16:9) vs Handout (A4 + Notes) */}
      {onPdfLayoutChange && (
        <div className="space-y-1.5">
          <label className="text-[11px] font-semibold text-slate-800 dark:text-slate-300 flex items-center justify-between">
            <span>📐 Format Tata Letak PDF</span>
            <span className="text-[10px] text-indigo-600 dark:text-indigo-400 font-medium">
              {pdfLayout === 'handout'
                ? 'A4 Cetak + Catatan Pemateri'
                : pdfLayout === 'grid_2'
                ? 'A4 Kisi 2-Up + Ruang Catatan Audiens'
                : pdfLayout === 'grid_4'
                ? 'A4 Kisi 4-Up (2x2 Slide)'
                : pdfLayout === 'grid_6'
                ? 'A4 Kisi 6-Up (Ringkas 2x3)'
                : '16:9 Slide Penuh Layar'}
            </span>
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
            <button
              type="button"
              onClick={() => onPdfLayoutChange('presentation')}
              className={`p-2 rounded-xl border text-left transition-all ${
                pdfLayout === 'presentation'
                  ? 'bg-indigo-50 dark:bg-indigo-600/20 border-indigo-500 text-indigo-950 dark:text-white shadow-xs font-semibold'
                  : 'bg-slate-50 hover:bg-slate-100 dark:bg-slate-950 dark:hover:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-400'
              }`}
            >
              <div className="flex items-center gap-1.5 text-xs font-bold text-indigo-600 dark:text-indigo-400">
                <Layout className="w-3.5 h-3.5" />
                <span>Slide Penuh</span>
              </div>
              <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">
                16:9 proyektor
              </div>
            </button>

            <button
              type="button"
              onClick={() => onPdfLayoutChange('handout')}
              className={`p-2 rounded-xl border text-left transition-all ${
                pdfLayout === 'handout'
                  ? 'bg-indigo-50 dark:bg-indigo-600/20 border-indigo-500 text-indigo-950 dark:text-white shadow-xs font-semibold'
                  : 'bg-slate-50 hover:bg-slate-100 dark:bg-slate-950 dark:hover:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-400'
              }`}
            >
              <div className="flex items-center gap-1.5 text-xs font-bold text-indigo-600 dark:text-indigo-400">
                <FileText className="w-3.5 h-3.5" />
                <span>Handout 1-Up</span>
              </div>
              <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">
                A4 + Catatan
              </div>
            </button>

            <button
              type="button"
              onClick={() => onPdfLayoutChange('grid_2')}
              className={`p-2 rounded-xl border text-left transition-all ${
                pdfLayout === 'grid_2'
                  ? 'bg-indigo-50 dark:bg-indigo-600/20 border-indigo-500 text-indigo-950 dark:text-white shadow-xs font-semibold'
                  : 'bg-slate-50 hover:bg-slate-100 dark:bg-slate-950 dark:hover:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-400'
              }`}
            >
              <div className="flex items-center gap-1.5 text-xs font-bold text-indigo-600 dark:text-indigo-400">
                <Printer className="w-3.5 h-3.5" />
                <span>Kisi 2-Up</span>
              </div>
              <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">
                2 slide + garis memo
              </div>
            </button>

            <button
              type="button"
              onClick={() => onPdfLayoutChange('grid_4')}
              className={`p-2 rounded-xl border text-left transition-all ${
                pdfLayout === 'grid_4'
                  ? 'bg-indigo-50 dark:bg-indigo-600/20 border-indigo-500 text-indigo-950 dark:text-white shadow-xs font-semibold'
                  : 'bg-slate-50 hover:bg-slate-100 dark:bg-slate-950 dark:hover:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-400'
              }`}
            >
              <div className="flex items-center gap-1.5 text-xs font-bold text-indigo-600 dark:text-indigo-400">
                <Layout className="w-3.5 h-3.5" />
                <span>Kisi 4-Up</span>
              </div>
              <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">
                4 slide (2x2)
              </div>
            </button>

            <button
              type="button"
              onClick={() => onPdfLayoutChange('grid_6')}
              className={`p-2 rounded-xl border text-left transition-all ${
                pdfLayout === 'grid_6'
                  ? 'bg-indigo-50 dark:bg-indigo-600/20 border-indigo-500 text-indigo-950 dark:text-white shadow-xs font-semibold'
                  : 'bg-slate-50 hover:bg-slate-100 dark:bg-slate-950 dark:hover:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-400'
              }`}
            >
              <div className="flex items-center gap-1.5 text-xs font-bold text-indigo-600 dark:text-indigo-400">
                <FileText className="w-3.5 h-3.5" />
                <span>Kisi 6-Up</span>
              </div>
              <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">
                6 slide (2x3)
              </div>
            </button>
          </div>
        </div>
      )}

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

      {/* PDF Quality & Compression Selector */}
      {onPdfQualityChange && (
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-[11px] font-semibold text-slate-800 dark:text-slate-300 flex items-center gap-1.5">
              <span>⚡ Profil Kompresi & Ukuran File</span>
            </label>
            <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-medium">
              {pdfQuality === 'balanced'
                ? 'Hemat ~98% (Sekitar 3–5 MB)'
                : pdfQuality === 'high'
                ? 'HD Tajam (~8–12 MB)'
                : 'Ukuran Asli (>50 MB)'}
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={() => onPdfQualityChange('balanced')}
              className={`p-2.5 rounded-xl border text-left transition-all ${
                pdfQuality === 'balanced'
                  ? 'bg-emerald-50 dark:bg-emerald-600/20 border-emerald-500 text-emerald-950 dark:text-white shadow-xs font-semibold'
                  : 'bg-slate-50 hover:bg-slate-100 dark:bg-slate-950 dark:hover:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-400'
              }`}
            >
              <div className="flex items-center gap-1 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                <Zap className="w-3.5 h-3.5" />
                <span>Seimbang</span>
              </div>
              <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">
                ~3–5 MB (Disarankan)
              </div>
            </button>

            <button
              type="button"
              onClick={() => onPdfQualityChange('high')}
              className={`p-2.5 rounded-xl border text-left transition-all ${
                pdfQuality === 'high'
                  ? 'bg-indigo-50 dark:bg-indigo-600/20 border-indigo-500 text-indigo-950 dark:text-white shadow-xs font-semibold'
                  : 'bg-slate-50 hover:bg-slate-100 dark:bg-slate-950 dark:hover:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-400'
              }`}
            >
              <div className="flex items-center gap-1 text-xs font-bold text-indigo-600 dark:text-indigo-400">
                <Sparkles className="w-3.5 h-3.5" />
                <span>HD Tajam</span>
              </div>
              <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">
                ~8–12 MB (Proyektor)
              </div>
            </button>

            <button
              type="button"
              onClick={() => onPdfQualityChange('uncompressed')}
              className={`p-2.5 rounded-xl border text-left transition-all ${
                pdfQuality === 'uncompressed'
                  ? 'bg-amber-50 dark:bg-amber-600/20 border-amber-500 text-amber-950 dark:text-white shadow-xs font-semibold'
                  : 'bg-slate-50 hover:bg-slate-100 dark:bg-slate-950 dark:hover:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-400'
              }`}
            >
              <div className="flex items-center gap-1 text-xs font-bold text-amber-600 dark:text-amber-400">
                <Printer className="w-3.5 h-3.5" />
                <span>Lossless</span>
              </div>
              <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">
                Besar (Percetakan)
              </div>
            </button>
          </div>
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
