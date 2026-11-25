import React, { useMemo } from "react";
import { ShieldAlert, ShieldCheck, Wand2, AlertTriangle, CheckCircle2 } from "lucide-react";
import { Slide } from "../../../types";
import { lintSlide, lintProject } from "../../../utils/layoutLinter";
import { soundEffects } from "../../../utils/audioEffects";

interface SlideLayoutLinterSectionProps {
  activeSlide: Slide;
  slides?: Slide[];
  onAutoFixActiveSlide?: () => number;
  onAutoFixAllSlides?: () => number;
  showToast: (msg: string) => void;
}

export const SlideLayoutLinterSection: React.FC<SlideLayoutLinterSectionProps> = ({
  activeSlide,
  slides,
  onAutoFixActiveSlide,
  onAutoFixAllSlides,
  showToast,
}) => {
  const currentSlideIssues = useMemo(() => lintSlide(activeSlide, slides), [activeSlide, slides]);
  const projectSummary = useMemo(
    () => (slides ? lintProject(slides) : { totalIssues: currentSlideIssues.length }),
    [slides, currentSlideIssues]
  );

  const handleFixSlide = () => {
    soundEffects.playClick();
    if (onAutoFixActiveSlide) {
      const fixed = onAutoFixActiveSlide();
      if (fixed > 0) {
        showToast(`✓ Berhasil merapikan ${fixed} penyesuaian tata letak pada Slide Ini`);
      } else {
        showToast(`✓ Tata letak slide sudah optimal dan rapi`);
      }
    }
  };

  const handleFixAll = () => {
    soundEffects.playClick();
    if (onAutoFixAllSlides) {
      const total = onAutoFixAllSlides();
      showToast(`✓ Berhasil merapikan total ${total} penyesuaian di seluruh slide proyek`);
    }
  };

  const hasIssues = currentSlideIssues.length > 0;

  return (
    <div className="p-4 border-b border-slate-200 dark:border-slate-800 space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          {hasIssues ? (
            <AlertTriangle className="w-3.5 h-3.5 text-amber-500" />
          ) : (
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
          )}
          <span className="text-[11px] font-bold tracking-wider text-slate-500 dark:text-slate-400 uppercase">
            Pemeriksa Tata Letak
          </span>
        </div>
        <span
          className={`text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 ${
            hasIssues
              ? "bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300 border border-amber-300 dark:border-amber-800"
              : "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800"
          }`}
        >
          {hasIssues ? `${currentSlideIssues.length} Isu Terdeteksi` : "Layout Rapi ✓"}
        </span>
      </div>

      <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
        Deteksi otomatis teks terpotong, elemen tumpang-tindih/tabrakan, dan elemen di luar batas kanvas.
      </p>

      {hasIssues ? (
        <div className="space-y-1.5 max-h-40 overflow-y-auto pr-1">
          {currentSlideIssues.slice(0, 4).map((issue) => (
            <div
              key={issue.id}
              className="p-2 rounded-lg bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/60 text-[10.5px]"
            >
              <div className="font-semibold text-amber-900 dark:text-amber-200 truncate">
                {issue.message}
              </div>
              <div className="text-[9.5px] text-amber-700/80 dark:text-amber-400/80 mt-0.5">
                💡 {issue.suggestion}
              </div>
            </div>
          ))}
          {currentSlideIssues.length > 4 && (
            <div className="text-[10px] text-center text-slate-400 font-medium pt-1">
              + {currentSlideIssues.length - 4} masalah lainnya
            </div>
          )}
        </div>
      ) : (
        <div className="p-2.5 rounded-xl bg-emerald-50/60 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/40 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
          <span className="text-[11px] font-medium text-emerald-800 dark:text-emerald-300">
            Tidak ada teks terpotong atau elemen bertabrakan pada slide ini.
          </span>
        </div>
      )}

      <div className="flex items-center gap-1.5 pt-1">
        <button
          type="button"
          onClick={handleFixSlide}
          className="flex-1 py-1.5 px-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-[11px] flex items-center justify-center gap-1.5 transition-colors cursor-pointer shadow-sm"
        >
          <Wand2 className="w-3.5 h-3.5" />
          <span>Rapikan Slide Ini</span>
        </button>
        <button
          type="button"
          onClick={handleFixAll}
          title="Rapikan seluruh slide dalam proyek"
          className="py-1.5 px-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-semibold text-[11px] border border-slate-200 dark:border-slate-700 transition-colors cursor-pointer"
        >
          Semua Slide
        </button>
      </div>
    </div>
  );
};
