import React from 'react';
import { Sparkles, Download, Archive, Loader2 } from 'lucide-react';
import { DesignProject, Slide } from '../../types';
import { useTranslation } from '../../i18n/PolyglotContext';

interface HtmlExportTabProps {
  project: DesignProject;
  activeSlide?: Slide;
  htmlScope?: 'all' | 'active' | 'custom';
  customRange?: string;
  isExporting: boolean;
  exportProgress?: string;
  onHtmlScopeChange?: (scope: 'all' | 'active' | 'custom') => void;
  onCustomRangeChange?: (range: string) => void;
  onDownloadHtml: () => void;
  onDownloadZip: () => void;
}

export const HtmlExportTab: React.FC<HtmlExportTabProps> = ({
  project,
  activeSlide,
  htmlScope = 'all',
  customRange = '1',
  isExporting,
  exportProgress,
  onHtmlScopeChange,
  onCustomRangeChange,
  onDownloadHtml,
  onDownloadZip,
}) => {
  const { t } = useTranslation();

  return (
    <div className="space-y-4">
      <div className="p-4 bg-indigo-500/10 border border-indigo-500/20 rounded-xl flex items-start gap-3">
        <Sparkles className="w-5 h-5 text-indigo-500 dark:text-indigo-400 shrink-0 mt-0.5" />
        <div className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
          <strong className="text-slate-900 dark:text-white block mb-0.5">{t("exportModal.html.bannerTitle")}</strong>
          {t("exportModal.html.bannerDesc")}
        </div>
      </div>

      {/* Scope Selector */}
      {onHtmlScopeChange && (
        <div className="space-y-2">
          <label className="text-[10px] text-slate-500 dark:text-slate-400 font-semibold uppercase tracking-wider block">
            {t("exportModal.html.scopeLabel")}
          </label>
          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={() => onHtmlScopeChange('all')}
              className={`p-2.5 rounded-xl border text-left transition-all ${
                htmlScope === 'all'
                  ? 'bg-indigo-50 dark:bg-indigo-600/20 border-indigo-500 text-indigo-950 dark:text-white shadow-xs font-semibold'
                  : 'bg-slate-50 hover:bg-slate-100 dark:bg-slate-950 dark:hover:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <div className="font-bold text-xs">{t("exportModal.common.allSlides")}</div>
              <div className="text-[10px] text-slate-500 dark:text-slate-400">{t("exportModal.common.slidesCount", { count: project.slides.length })}</div>
            </button>

            <button
              type="button"
              onClick={() => onHtmlScopeChange('active')}
              className={`p-2.5 rounded-xl border text-left transition-all ${
                htmlScope === 'active'
                  ? 'bg-indigo-50 dark:bg-indigo-600/20 border-indigo-500 text-indigo-950 dark:text-white shadow-xs font-semibold'
                  : 'bg-slate-50 hover:bg-slate-100 dark:bg-slate-950 dark:hover:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <div className="font-bold text-xs truncate">{t("exportModal.common.activeSlide")}</div>
              <div className="text-[10px] text-slate-500 dark:text-slate-400 truncate">{activeSlide?.title || t("exportModal.common.thisSlide")}</div>
            </button>

            <button
              type="button"
              onClick={() => onHtmlScopeChange('custom')}
              className={`p-2.5 rounded-xl border text-left transition-all ${
                htmlScope === 'custom'
                  ? 'bg-indigo-50 dark:bg-indigo-600/20 border-indigo-500 text-indigo-950 dark:text-white shadow-xs font-semibold'
                  : 'bg-slate-50 hover:bg-slate-100 dark:bg-slate-950 dark:hover:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <div className="font-bold text-xs truncate">{t("exportModal.common.customRange")}</div>
              <div className="text-[10px] text-slate-500 dark:text-slate-400 truncate">Kustom (1-3, 5)</div>
            </button>
          </div>

          {htmlScope === 'custom' && (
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

      <div className="text-xs text-slate-600 dark:text-slate-400 space-y-1">
        <p>{t("exportModal.html.featurePresenter")}</p>
        <p>{t("exportModal.html.featureFullscreen")}</p>
        <p>{t("exportModal.html.featureScale")}</p>
      </div>

      {isExporting && exportProgress && (
        <div className="flex items-center gap-2 p-2 bg-indigo-500/10 border border-indigo-500/20 rounded-lg text-xs text-indigo-700 dark:text-indigo-300 animate-pulse">
          <Loader2 className="w-4 h-4 animate-spin" />
          <span>{exportProgress}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
        <button
          onClick={onDownloadHtml}
          disabled={isExporting}
          className="py-3 px-4 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-semibold rounded-xl text-xs flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/30 transition-all active:scale-[0.98]"
        >
          <Download className="w-4 h-4" />
          <span>{t("exportModal.html.downloadHtml")}</span>
        </button>

        <button
          onClick={onDownloadZip}
          disabled={isExporting}
          className="py-3 px-4 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 hover:border-indigo-500/60 border border-slate-300 dark:border-slate-700 disabled:opacity-50 text-slate-800 dark:text-white font-semibold rounded-xl text-xs flex items-center justify-center gap-2 shadow-sm transition-all active:scale-[0.98]"
        >
          <Archive className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
          <span>{t("exportModal.html.downloadZip")}</span>
        </button>
      </div>
    </div>
  );
};
