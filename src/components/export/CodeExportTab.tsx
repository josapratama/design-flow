import React from 'react';
import { Download, Code2, Check } from 'lucide-react';
import { DesignProject, Slide } from '../../types';
import { useTranslation } from '../../i18n/PolyglotContext';

interface CodeExportTabProps {
  project: DesignProject;
  activeSlide: Slide;
  codeScope: 'active' | 'deck';
  tailwindCode: string;
  copiedCode: boolean;
  onCodeScopeChange: (scope: 'active' | 'deck') => void;
  onDownloadCode: () => void;
  onCopyCode: () => void;
}

export const CodeExportTab: React.FC<CodeExportTabProps> = ({
  project,
  activeSlide,
  codeScope,
  tailwindCode,
  copiedCode,
  onCodeScopeChange,
  onDownloadCode,
  onCopyCode,
}) => {
  const { t } = useTranslation();

  return (
    <div className="space-y-3">
      {/* Code Scope Selector */}
      <div className="grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => onCodeScopeChange('active')}
          className={`p-2.5 rounded-xl border text-left transition-all ${
            codeScope === 'active'
              ? 'bg-indigo-50 dark:bg-indigo-600/20 border-indigo-500 text-indigo-950 dark:text-white shadow-xs font-semibold'
              : 'bg-slate-50 hover:bg-slate-100 dark:bg-slate-950 dark:hover:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <div className="font-bold text-xs truncate">{t("exportModal.code.activeOnly")}</div>
          <div className="text-[10px] text-slate-500 dark:text-slate-400 truncate">{t("exportModal.code.activeComponent", { title: activeSlide.title })}</div>
        </button>

        <button
          type="button"
          onClick={() => onCodeScopeChange('deck')}
          className={`p-2.5 rounded-xl border text-left transition-all ${
            codeScope === 'deck'
              ? 'bg-indigo-50 dark:bg-indigo-600/20 border-indigo-500 text-indigo-950 dark:text-white shadow-xs font-semibold'
              : 'bg-slate-50 hover:bg-slate-100 dark:bg-slate-950 dark:hover:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <div className="font-bold text-xs">{t("exportModal.code.allDeck", { count: project.slides.length })}</div>
          <div className="text-[10px] text-slate-500 dark:text-slate-400">{t("exportModal.code.allDeckDesc")}</div>
        </button>
      </div>

      <div className="flex items-center justify-between pt-1">
        <span className="text-xs text-slate-500 dark:text-slate-400">
          {t("exportModal.code.readyLabel")}
        </span>
        <div className="flex items-center gap-2">
          <button
            onClick={onDownloadCode}
            title={t("exportModal.code.downloadComponentTooltip")}
            className="px-3 py-1 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-lg shadow-indigo-600/20 active:scale-95"
          >
            <Download className="w-3.5 h-3.5" />
            <span>{codeScope === 'deck' ? t("exportModal.code.downloadDeck") : t("exportModal.code.downloadSlide")}</span>
          </button>
          <button
            onClick={onCopyCode}
            className="px-3 py-1 bg-slate-200 hover:bg-slate-300 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors border border-slate-300 dark:border-transparent"
          >
            {copiedCode ? <Check className="w-3.5 h-3.5 text-emerald-500 dark:text-emerald-400" /> : <Code2 className="w-3.5 h-3.5" />}
            <span>{copiedCode ? t("exportModal.common.copiedClipboard") : t("exportModal.code.copyCode")}</span>
          </button>
        </div>
      </div>

      {/* Code Box with Gutter Line Numbers */}
      <div className="max-h-60 overflow-y-auto bg-slate-950 rounded-xl border border-slate-800 text-xs font-mono flex">
        <div className="w-10 py-3 pr-2 text-right bg-slate-950/90 text-slate-600 select-none border-r border-slate-800/80 shrink-0 leading-5 pointer-events-none">
          {tailwindCode.split('\n').map((_, idx) => (
            <div key={idx} className="text-[10px]">{idx + 1}</div>
          ))}
        </div>
        <pre className="p-3 pl-3 text-emerald-400 overflow-x-auto flex-1 leading-5 select-text font-mono">
          {tailwindCode}
        </pre>
      </div>
    </div>
  );
};
