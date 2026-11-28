import React from 'react';
import { Download, Loader2, Zap, Sparkles, Printer, Layout, FileText } from 'lucide-react';
import { DesignProject, Slide } from '../../types';
import { useTranslation } from '../../i18n/PolyglotContext';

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
  const { t } = useTranslation();

  return (
    <div className="space-y-4">
      {/* PDF Layout Selector: Presentation (16:9) vs Handout (A4 + Notes) */}
      {onPdfLayoutChange && (
        <div className="space-y-1.5">
          <label className="text-[11px] font-semibold text-slate-800 dark:text-slate-300 flex items-center justify-between">
            <span>{t("exportModal.pdf.layoutLabel")}</span>
            <span className="text-[10px] text-indigo-600 dark:text-indigo-400 font-medium">
              {pdfLayout === 'handout'
                ? t("exportModal.pdf.layoutHandoutBadge")
                : pdfLayout === 'grid_2'
                ? t("exportModal.pdf.layoutGrid2Badge")
                : pdfLayout === 'grid_4'
                ? t("exportModal.pdf.layoutGrid4Badge")
                : pdfLayout === 'grid_6'
                ? t("exportModal.pdf.layoutGrid6Badge")
                : t("exportModal.pdf.layoutPresentationBadge")}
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
                <span>{t("exportModal.pdf.layoutPresentation")}</span>
              </div>
              <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">
                {t("exportModal.pdf.layoutPresentationDesc")}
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
                <span>{t("exportModal.pdf.layoutHandout")}</span>
              </div>
              <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">
                {t("exportModal.pdf.layoutHandoutDesc")}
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
                <span>{t("exportModal.pdf.layoutGrid2")}</span>
              </div>
              <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">
                {t("exportModal.pdf.layoutGrid2Desc")}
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
                <span>{t("exportModal.pdf.layoutGrid4")}</span>
              </div>
              <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">
                {t("exportModal.pdf.layoutGrid4Desc")}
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
                <span>{t("exportModal.pdf.layoutGrid6")}</span>
              </div>
              <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">
                {t("exportModal.pdf.layoutGrid6Desc")}
              </div>
            </button>
          </div>
        </div>
      )}

      <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
        {t("exportModal.pdf.scopeDesc")}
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
          <div className="font-bold text-xs">{t("exportModal.common.allSlides")}</div>
          <div className="text-[10px] text-slate-500 dark:text-slate-400">{t("exportModal.common.pagesCount", { count: project.slides.length })}</div>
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
          <div className="font-bold text-xs truncate">{t("exportModal.common.activeSlide")}</div>
          <div className="text-[10px] text-slate-500 dark:text-slate-400 truncate">{t("exportModal.pdf.activeOnly")}</div>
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
          <div className="font-bold text-xs truncate">{t("exportModal.common.customRange")}</div>
          <div className="text-[10px] text-slate-500 dark:text-slate-400 truncate">{t("exportModal.pdf.customExample")}</div>
        </button>
      </div>

      {pdfScope === 'custom' && (
        <div className="p-3 bg-slate-50 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 rounded-xl space-y-1.5 animate-in fade-in duration-150">
          <label className="text-[11px] font-medium text-slate-700 dark:text-slate-300 block">
            {t("exportModal.common.customRangeLabel")}
          </label>
          <input
            type="text"
            value={customRange}
            onChange={(e) => onCustomRangeChange?.(e.target.value)}
            placeholder={t("exportModal.common.customRangePlaceholder", { count: project.slides.length })}
            className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-800 focus:border-indigo-500 rounded-lg px-2.5 py-1.5 text-xs text-slate-900 dark:text-white font-mono outline-none"
          />
          <p className="text-[10px] text-slate-500 dark:text-slate-400">
            {t("exportModal.common.customRangeHelp")}
          </p>
        </div>
      )}

      {/* PDF Quality & Compression Selector */}
      {onPdfQualityChange && (
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-[11px] font-semibold text-slate-800 dark:text-slate-300 flex items-center gap-1.5">
              <span>{t("exportModal.pdf.qualityLabel")}</span>
            </label>
            <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-medium">
              {pdfQuality === 'balanced'
                ? t("exportModal.pdf.qualityBalancedBadge")
                : pdfQuality === 'high'
                ? t("exportModal.pdf.qualityHighBadge")
                : t("exportModal.pdf.qualityLosslessBadge")}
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
                <span>{t("exportModal.pdf.qualityBalanced")}</span>
              </div>
              <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">
                {t("exportModal.pdf.qualityBalancedDesc")}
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
                <span>{t("exportModal.pdf.qualityHigh")}</span>
              </div>
              <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">
                {t("exportModal.pdf.qualityHighDesc")}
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
                <span>{t("exportModal.pdf.qualityLossless")}</span>
              </div>
              <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">
                {t("exportModal.pdf.qualityLosslessDesc")}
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
              <span>{t("exportModal.pdf.watermarkTitle")}</span>
            </span>
            {watermarkText && (
              <button
                type="button"
                onClick={() => onWatermarkChange("")}
                className="text-[10px] text-slate-500 dark:text-slate-400 hover:text-rose-500 dark:hover:text-rose-400 transition-colors"
              >
                {t("exportModal.common.watermarkRemove")}
              </button>
            )}
          </div>
          <input
            type="text"
            value={watermarkText}
            onChange={(e) => onWatermarkChange(e.target.value)}
            placeholder={t("exportModal.common.watermarkPlaceholder")}
            className="w-full bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-800 focus:border-indigo-500 rounded-lg px-2.5 py-1.5 text-xs text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 outline-none transition-colors"
          />
          <div className="flex flex-wrap items-center gap-1.5 text-[10px] text-slate-500 dark:text-slate-400">
            <span>{t("exportModal.common.watermarkPresets")}</span>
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
            ? (exportProgress || t("exportModal.pdf.exporting"))
            : pdfScope === 'active'
            ? t("exportModal.pdf.exportActive")
            : pdfScope === 'custom'
            ? t("exportModal.pdf.exportCustom", { range: customRange || 'Kustom' })
            : t("exportModal.pdf.exportAll", { count: project.slides.length })}
        </span>
      </button>
    </div>
  );
};
