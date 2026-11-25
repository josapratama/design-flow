import React, { useState } from "react";
import { useTranslation } from "../../../i18n/PolyglotContext";
import { Palette } from "lucide-react";
import { Slide } from "../../../types";

interface SlideGlobalColorReplaceSectionProps {
  activeSlide: Slide;
  onReplaceColorInProject?: (fromColor: string, toColor: string) => number;
  showToast: (msg: string) => void;
}

export const SlideGlobalColorReplaceSection: React.FC<SlideGlobalColorReplaceSectionProps> = ({
  activeSlide,
  onReplaceColorInProject,
  showToast,
}) => {
  const { t } = useTranslation();
  const [globalColorFrom, setGlobalColorFrom] = useState("");
  const [globalColorTo, setGlobalColorTo] = useState("#6366f1");

  const documentColors = React.useMemo(() => {
    const set = new Set<string>();
    if (activeSlide.background && activeSlide.background.startsWith("#")) {
      set.add(activeSlide.background.toLowerCase());
    }
    activeSlide.elements.forEach((el) => {
      if (el.fill && el.fill.startsWith("#")) set.add(el.fill.toLowerCase());
      if (el.color && el.color.startsWith("#")) set.add(el.color.toLowerCase());
      if (el.stroke && el.stroke.startsWith("#"))
        set.add(el.stroke.toLowerCase());
    });
    return Array.from(set).slice(0, 10);
  }, [activeSlide]);

  if (!onReplaceColorInProject || documentColors.length === 0) {
    return null;
  }

  return (
    <details className="group border border-slate-200 dark:border-slate-800/80 rounded-xl bg-slate-50 dark:bg-slate-950/40 overflow-hidden">
      <summary className="px-2.5 py-2 cursor-pointer flex items-center justify-between text-[10px] font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 select-none">
        <span className="flex items-center gap-1.5">
          <Palette className="w-3.5 h-3.5 text-cyan-500 dark:text-cyan-400" />
          <span>{t("inspector.replaceColor")}</span>
        </span>
        <span className="text-slate-400 dark:text-slate-500 text-[10px] group-open:rotate-180 transition-transform">
          ▼
        </span>
      </summary>
      <div className="p-2.5 pt-1 border-t border-slate-200 dark:border-slate-800/60 space-y-2">
        <div>
          <span className="text-[9px] text-slate-500 dark:text-slate-400 block mb-1">
            {t("inspector.selectSourceColor")}
          </span>
          <div className="flex items-center gap-1 flex-wrap">
            {documentColors.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setGlobalColorFrom(c)}
                className={`w-4 h-4 rounded-full border transition-all ${
                  (globalColorFrom || documentColors[0]) === c
                    ? "border-cyan-500 scale-125 ring-1 ring-cyan-500/50"
                    : "border-slate-300 dark:border-slate-700/80 hover:scale-110"
                }`}
                style={{ backgroundColor: c }}
              />
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2 pt-1">
          <div className="flex-1">
            <span className="text-[9px] text-slate-500 dark:text-slate-400 block mb-1">
              {t("inspector.replaceWith")}
            </span>
            <div className="flex items-center gap-1.5 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg px-2 py-1">
              <input
                type="color"
                value={globalColorTo}
                onChange={(e) => setGlobalColorTo(e.target.value)}
                className="w-5 h-5 rounded cursor-pointer border-0 bg-transparent shrink-0"
              />
              <input
                type="text"
                value={globalColorTo}
                onChange={(e) => setGlobalColorTo(e.target.value)}
                className="w-full bg-transparent text-[10px] font-mono text-slate-800 dark:text-slate-200 outline-none uppercase"
              />
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              const from = globalColorFrom || documentColors[0];
              if (!from || !globalColorTo) return;
              const count = onReplaceColorInProject(from, globalColorTo);
              showToast(t("inspector.colorReplacedCount", { count }));
            }}
            className="self-end px-3 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white font-medium text-xs shadow-sm transition-colors"
          >
            {t("common.apply")}
          </button>
        </div>
      </div>
    </details>
  );
};
