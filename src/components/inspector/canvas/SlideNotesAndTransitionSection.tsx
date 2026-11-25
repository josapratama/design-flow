import React from "react";
import { useTranslation } from "../../../i18n/PolyglotContext";
import { StickyNote, Sparkles } from "lucide-react";
import { Slide } from "../../../types";

interface SlideNotesAndTransitionSectionProps {
  activeSlide: Slide;
  onUpdateSlide: (slideId: string, updates: Partial<Slide>) => void;
}

export const SlideNotesAndTransitionSection: React.FC<SlideNotesAndTransitionSectionProps> = ({
  activeSlide,
  onUpdateSlide,
}) => {
  const { t } = useTranslation();
  const notesText = (activeSlide.notes || "").trim();
  const words = notesText ? notesText.split(/\s+/).filter(Boolean).length : 0;
  const totalSec = Math.ceil((words / 130) * 60);
  const durationStr =
    totalSec < 60
      ? `${totalSec}d`
      : `${Math.floor(totalSec / 60)}m ${totalSec % 60}d`;

  return (
    <>
      {/* Catatan Pembicara (Speaker Notes) with Pacing Estimator */}
      <div className="space-y-1.5 pt-2 border-t border-slate-200 dark:border-slate-800">
        <div className="flex items-center justify-between">
          <span className="text-[10px] text-slate-500 dark:text-slate-400 uppercase font-semibold flex items-center gap-1.5">
            <StickyNote className="w-3.5 h-3.5 text-amber-500 dark:text-amber-400" />
            <span>{t("inspector.speakerNotes")}</span>
          </span>
          {words > 0 && (
            <span
              title={t("inspector.speechPacingTooltip")}
              className="text-[9px] font-mono text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-500/10 px-1.5 py-0.5 rounded border border-indigo-200 dark:border-indigo-500/20"
            >
              {words} kata • ~{durationStr}
            </span>
          )}
        </div>
        <textarea
          rows={4}
          value={activeSlide.notes || ""}
          onChange={(e) =>
            onUpdateSlide(activeSlide.id, { notes: e.target.value })
          }
          placeholder={t("inspector.speakerNotesPlaceholder")}
          className="w-full bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg p-2.5 text-slate-900 dark:text-slate-200 placeholder:text-slate-400 outline-none focus:border-indigo-500 text-xs leading-relaxed"
        />
      </div>

      {/* Efek Transisi Slide Saat Presentasi */}
      <div className="space-y-1.5 pt-2 border-t border-slate-200 dark:border-slate-800">
        <span className="text-[10px] text-slate-500 dark:text-slate-400 uppercase font-semibold flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-indigo-500 dark:text-indigo-400" />
          <span>{t("inspector.slideTransition")}</span>
        </span>
        <div className="flex items-center gap-2">
          <select
            value={activeSlide.transition || "fade"}
            onChange={(e) =>
              onUpdateSlide(activeSlide.id, {
                transition: e.target.value as any,
              })
            }
            className="flex-1 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg px-2.5 py-1.5 text-slate-900 dark:text-slate-200 outline-none focus:border-indigo-500 text-xs"
          >
            <option value="fade">Fade Lembut (Elegan & Bersih)</option>
            <option value="slide">Slide Horizontal (Geser Kanan)</option>
            <option value="slide-vertical">Slide Vertikal (Meluncur Naik)</option>
            <option value="zoom">Zoom Membesar (Dinamis)</option>
            <option value="flip-cube">Flip 3D (Modern)</option>
            <option value="blur-fade">Blur Focus (Sinematik)</option>
            <option value="none">Tanpa Efek (Instan)</option>
          </select>
          <button
            type="button"
            onClick={() => {
              const artboard = document.getElementById(
                `artboard-${activeSlide.id}`,
              );
              if (artboard) {
                const trans = activeSlide.transition || "fade";
                const cls =
                  trans === "slide-vertical"
                    ? "df-trans-slide-vertical"
                    : trans === "flip-cube"
                      ? "df-trans-flip-cube"
                      : trans === "blur-fade"
                        ? "df-trans-blur-fade"
                        : trans === "zoom"
                          ? "animate-in zoom-in-90 duration-300"
                          : "animate-in fade-in duration-300";
                artboard.classList.remove(
                  "animate-in",
                  "fade-in",
                  "zoom-in-90",
                  "df-trans-slide-vertical",
                  "df-trans-flip-cube",
                  "df-trans-blur-fade",
                );
                void artboard.offsetWidth;
                artboard.classList.add(...cls.split(" "));
                setTimeout(
                  () => artboard.classList.remove(...cls.split(" ")),
                  600,
                );
              }
            }}
            title={t("inspector.previewTransitionTooltip")}
            className="px-2.5 py-1.5 bg-indigo-600/20 hover:bg-indigo-600/30 border border-indigo-500/40 text-indigo-300 rounded-lg text-xs font-semibold shrink-0 transition-colors"
          >
            ▶ {t("inspector.testTransition")}
          </button>
        </div>
      </div>
    </>
  );
};
