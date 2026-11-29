import React from 'react';
import { Sparkles, Download, Loader2, Layers, Check } from 'lucide-react';
import { DesignProject, Slide } from '../../types';
import { PptxExportMode } from '../../engine/pptx-exporter';
import { useTranslation } from '../../i18n/PolyglotContext';

interface PptxExportTabProps {
  project: DesignProject;
  activeSlide?: Slide;
  pptxScope?: 'all' | 'active' | 'custom';
  pptxMode?: PptxExportMode;
  customRange?: string;
  watermarkText?: string;
  isExporting: boolean;
  exportProgress: string;
  onPptxScopeChange?: (scope: 'all' | 'active' | 'custom') => void;
  onPptxModeChange?: (mode: PptxExportMode) => void;
  onCustomRangeChange?: (range: string) => void;
  onWatermarkChange?: (text: string) => void;
  onExport: () => void;
}

export const PptxExportTab: React.FC<PptxExportTabProps> = ({
  project,
  activeSlide,
  pptxScope = 'all',
  pptxMode = 'high_fidelity',
  customRange = '1',
  watermarkText = '',
  isExporting,
  exportProgress,
  onPptxScopeChange,
  onPptxModeChange,
  onCustomRangeChange,
  onWatermarkChange,
  onExport,
}) => {
  const { t } = useTranslation();

  const firstSlide = project.slides[0];
  const rawW = firstSlide?.width || 1920;
  const rawH = firstSlide?.height || 1080;
  const aspect = rawW / rawH;
  const isPortrait = rawH > rawW;
  const isSquare = Math.abs(aspect - 1) < 0.15;
  const isClassic = Math.abs(aspect - 4 / 3) < 0.1;

  const layoutBadgeText = isPortrait
    ? t("exportModal.pptx.layoutPortrait")
    : isSquare
      ? t("exportModal.pptx.layoutSquare")
      : isClassic
        ? t("exportModal.pptx.layoutClassic")
        : t("exportModal.pptx.layoutWidescreen");

  return (
    <div className="space-y-4">
      <div className="p-3 bg-indigo-500/10 border border-indigo-500/20 rounded-xl flex items-start gap-3">
        <Sparkles className="w-5 h-5 text-indigo-500 dark:text-indigo-400 shrink-0 mt-0.5" />
        <div className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
          <strong className="text-slate-900 dark:text-white block mb-0.5">{t("exportModal.pptx.bannerTitle")}</strong>
          {t("exportModal.pptx.bannerDesc")}
        </div>
      </div>

      {/* Auto-detected Canvas Layout Badge */}
      <div className="flex items-center justify-between px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs">
        <span className="text-slate-600 dark:text-slate-400 font-medium flex items-center gap-1.5">
          <span>📐</span>
          <span>{t("exportModal.pptx.detectedLayoutLabel")}:</span>
        </span>
        <span className="font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/60 px-2 py-0.5 rounded-md border border-indigo-200 dark:border-indigo-800/50">
          {layoutBadgeText}
        </span>
      </div>

      {/* Mode Selector */}
      {onPptxModeChange && (
        <div className="space-y-2">
          <label className="text-[10px] text-slate-500 dark:text-slate-400 font-semibold uppercase tracking-wider block">
            {t("exportModal.pptx.modeLabel")}
          </label>
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => onPptxModeChange('high_fidelity')}
              className={`p-3 rounded-xl border text-left transition-all relative ${
                pptxMode === 'high_fidelity'
                  ? 'bg-indigo-50 dark:bg-indigo-600/20 border-indigo-500 text-indigo-950 dark:text-white shadow-xs font-semibold'
                  : 'bg-slate-50 hover:bg-slate-100 dark:bg-slate-950 dark:hover:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-400'
              }`}
            >
              {pptxMode === 'high_fidelity' && (
                <span className="absolute top-2.5 right-2.5 w-4 h-4 rounded-full bg-indigo-600 text-white flex items-center justify-center">
                  <Check className="w-2.5 h-2.5" />
                </span>
              )}
              <div className="flex items-center gap-1.5 font-bold text-xs text-indigo-600 dark:text-indigo-400">
                <Sparkles className="w-4 h-4" />
                <span>{t("exportModal.pptx.modeHdTitle")}</span>
              </div>
              <div className="text-[10px] text-emerald-600 dark:text-emerald-400 font-medium mt-1">
                {t("exportModal.pptx.modeHdBadge")}
              </div>
              <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5 leading-normal">
                {t("exportModal.pptx.modeHdDesc")}
              </div>
            </button>

            <button
              type="button"
              onClick={() => onPptxModeChange('vector')}
              className={`p-3 rounded-xl border text-left transition-all relative ${
                pptxMode === 'vector'
                  ? 'bg-indigo-50 dark:bg-indigo-600/20 border-indigo-500 text-indigo-950 dark:text-white shadow-xs font-semibold'
                  : 'bg-slate-50 hover:bg-slate-100 dark:bg-slate-950 dark:hover:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-400'
              }`}
            >
              {pptxMode === 'vector' && (
                <span className="absolute top-2.5 right-2.5 w-4 h-4 rounded-full bg-indigo-600 text-white flex items-center justify-center">
                  <Check className="w-2.5 h-2.5" />
                </span>
              )}
              <div className="flex items-center gap-1.5 font-bold text-xs text-slate-800 dark:text-slate-200">
                <Layers className="w-4 h-4" />
                <span>{t("exportModal.pptx.modeVectorTitle")}</span>
              </div>
              <div className="text-[10px] text-slate-600 dark:text-slate-400 font-medium mt-1">
                {t("exportModal.pptx.modeVectorBadge")}
              </div>
              <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5 leading-normal">
                {t("exportModal.pptx.modeVectorDesc")}
              </div>
            </button>
          </div>
        </div>
      )}

      {/* Scope Selector */}
      {onPptxScopeChange && (
        <div className="space-y-2">
          <label className="text-[10px] text-slate-500 dark:text-slate-400 font-semibold uppercase tracking-wider block">
            {t("exportModal.pptx.scopeLabel")}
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
              <div className="font-bold text-xs">{t("exportModal.common.allSlides")}</div>
              <div className="text-[10px] text-slate-500 dark:text-slate-400">{t("exportModal.common.slidesCount", { count: project.slides.length })}</div>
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
              <div className="font-bold text-xs truncate">{t("exportModal.common.activeSlide")}</div>
              <div className="text-[10px] text-slate-500 dark:text-slate-400 truncate">{activeSlide?.title || t("exportModal.common.thisSlide")}</div>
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
              <div className="font-bold text-xs truncate">{t("exportModal.common.customRange")}</div>
              <div className="text-[10px] text-slate-500 dark:text-slate-400 truncate">{t("exportModal.pdf.customExample")}</div>
            </button>
          </div>

          {pptxScope === 'custom' && (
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
            </div>
          )}
        </div>
      )}

      {/* Watermark Protection Option */}
      {onWatermarkChange && (
        <div className="p-3 bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-xl space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-slate-800 dark:text-slate-300 flex items-center gap-1.5">
              <span>{t("exportModal.pptx.watermarkTitle")}</span>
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

      <div className="text-xs text-slate-600 dark:text-slate-400 space-y-1">
        <p>{t("exportModal.pptx.featureRes")}</p>
        <p>{t("exportModal.pptx.featureNotes")}</p>
      </div>

      <button
        onClick={onExport}
        disabled={isExporting}
        className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-semibold rounded-xl text-sm flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/30 transition-all active:scale-[0.98]"
      >
        {isExporting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
        <span>
          {isExporting
            ? (exportProgress || t("exportModal.pptx.exporting"))
            : pptxScope === 'active'
            ? t("exportModal.pptx.exportActive")
            : pptxScope === 'custom'
            ? t("exportModal.pptx.exportCustom", { range: customRange || t("exportModal.common.customRange") })
            : t("exportModal.pptx.exportAll", { count: project.slides.length })}
        </span>
      </button>
    </div>
  );
};
