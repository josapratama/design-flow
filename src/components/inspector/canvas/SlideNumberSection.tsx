import React from "react";
import { Hash, AlignLeft, AlignRight, AlignCenter, ArrowUpRight } from "lucide-react";
import { DesignProject } from "../../../types";
import { soundEffects } from "../../../utils/audioEffects";

interface SlideNumberSectionProps {
  project: DesignProject;
  currentSlideIndex?: number;
  totalSlides?: number;
  onUpdateSlideNumberSettings?: (
    settings: Partial<
      Pick<
        DesignProject,
        | "showSlideNumbers"
        | "slideNumberFormat"
        | "slideNumberPosition"
        | "skipCoverSlideNumber"
      >
    >,
  ) => void;
  showToast: (msg: string) => void;
}

export const SlideNumberSection: React.FC<SlideNumberSectionProps> = ({
  project,
  currentSlideIndex = 0,
  totalSlides = 1,
  onUpdateSlideNumberSettings,
  showToast,
}) => {
  const showNumbers = project.showSlideNumbers ?? false;
  const format = project.slideNumberFormat ?? "current_total";
  const position = project.slideNumberPosition ?? "bottom-right";
  const skipCover = project.skipCoverSlideNumber ?? true;

  const currentDisplayNum = currentSlideIndex + 1;
  const previewText =
    format === "current"
      ? `${currentDisplayNum}`
      : `${currentDisplayNum} / ${totalSlides}`;

  const handleToggle = () => {
    soundEffects.playClick();
    const nextVal = !showNumbers;
    onUpdateSlideNumberSettings?.({ showSlideNumbers: nextVal });
    showToast(
      nextVal
        ? "✓ Nomor slide otomatis diaktifkan"
        : "Nomor slide otomatis disembunyikan",
    );
  };

  const handleFormatChange = (newFormat: "current_total" | "current") => {
    soundEffects.playClick();
    onUpdateSlideNumberSettings?.({ slideNumberFormat: newFormat });
  };

  const handlePositionChange = (
    newPos: "bottom-right" | "bottom-left" | "top-right" | "bottom-center",
  ) => {
    soundEffects.playClick();
    onUpdateSlideNumberSettings?.({ slideNumberPosition: newPos });
  };

  const handleSkipCoverToggle = () => {
    soundEffects.playClick();
    onUpdateSlideNumberSettings?.({ skipCoverSlideNumber: !skipCover });
  };

  return (
    <div className="p-4 border-b border-slate-200 dark:border-slate-800 space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <Hash className="w-3.5 h-3.5 text-indigo-500" />
          <span className="text-[11px] font-bold tracking-wider text-slate-500 dark:text-slate-400 uppercase">
            Nomor Halaman Slide
          </span>
        </div>
        <button
          type="button"
          onClick={handleToggle}
          className={`relative inline-flex h-4 w-8 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
            showNumbers ? "bg-indigo-600" : "bg-slate-300 dark:bg-slate-700"
          }`}
        >
          <span
            className={`pointer-events-none inline-block h-3 w-3 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
              showNumbers ? "translate-x-4" : "translate-x-0"
            }`}
          />
        </button>
      </div>

      <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
        Tampilkan penomoran halaman otomatis secara seragam pada seluruh kanvas slide saat presentasi & ekspor.
      </p>

      {showNumbers && (
        <div className="space-y-3 pt-1 animate-in fade-in duration-200">
          {/* Format Selector */}
          <div>
            <label className="text-[10px] font-semibold text-slate-600 dark:text-slate-300 block mb-1">
              Format Tampilan
            </label>
            <div className="grid grid-cols-2 gap-1.5 bg-slate-100 dark:bg-slate-900/60 p-1 rounded-lg border border-slate-200/60 dark:border-slate-800/60">
              <button
                type="button"
                onClick={() => handleFormatChange("current_total")}
                className={`py-1 px-2 text-[10px] font-medium rounded transition-all text-center ${
                  format === "current_total"
                    ? "bg-white dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 font-bold shadow-xs border border-slate-200/80 dark:border-slate-700/80"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
                }`}
              >
                Lengkap ({previewText})
              </button>
              <button
                type="button"
                onClick={() => handleFormatChange("current")}
                className={`py-1 px-2 text-[10px] font-medium rounded transition-all text-center ${
                  format === "current"
                    ? "bg-white dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 font-bold shadow-xs border border-slate-200/80 dark:border-slate-700/80"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
                }`}
              >
                Angka Saja ({currentDisplayNum})
              </button>
            </div>
          </div>

          {/* Position Selector */}
          <div>
            <label className="text-[10px] font-semibold text-slate-600 dark:text-slate-300 block mb-1">
              Posisi Penempatan
            </label>
            <div className="grid grid-cols-4 gap-1">
              <button
                type="button"
                onClick={() => handlePositionChange("bottom-left")}
                title="Kiri Bawah"
                className={`py-1.5 flex flex-col items-center justify-center rounded border transition-colors ${
                  position === "bottom-left"
                    ? "bg-indigo-50 dark:bg-indigo-950/40 border-indigo-500 text-indigo-600 dark:text-indigo-400 font-bold"
                    : "border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/60"
                }`}
              >
                <AlignLeft className="w-3.5 h-3.5 mb-0.5" />
                <span className="text-[9px]">Kiri Bwh</span>
              </button>
              <button
                type="button"
                onClick={() => handlePositionChange("bottom-center")}
                title="Tengah Bawah"
                className={`py-1.5 flex flex-col items-center justify-center rounded border transition-colors ${
                  position === "bottom-center"
                    ? "bg-indigo-50 dark:bg-indigo-950/40 border-indigo-500 text-indigo-600 dark:text-indigo-400 font-bold"
                    : "border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/60"
                }`}
              >
                <AlignCenter className="w-3.5 h-3.5 mb-0.5" />
                <span className="text-[9px]">Tengah</span>
              </button>
              <button
                type="button"
                onClick={() => handlePositionChange("bottom-right")}
                title="Kanan Bawah"
                className={`py-1.5 flex flex-col items-center justify-center rounded border transition-colors ${
                  position === "bottom-right"
                    ? "bg-indigo-50 dark:bg-indigo-950/40 border-indigo-500 text-indigo-600 dark:text-indigo-400 font-bold"
                    : "border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/60"
                }`}
              >
                <AlignRight className="w-3.5 h-3.5 mb-0.5" />
                <span className="text-[9px]">Kanan Bwh</span>
              </button>
              <button
                type="button"
                onClick={() => handlePositionChange("top-right")}
                title="Kanan Atas"
                className={`py-1.5 flex flex-col items-center justify-center rounded border transition-colors ${
                  position === "top-right"
                    ? "bg-indigo-50 dark:bg-indigo-950/40 border-indigo-500 text-indigo-600 dark:text-indigo-400 font-bold"
                    : "border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/60"
                }`}
              >
                <ArrowUpRight className="w-3.5 h-3.5 mb-0.5" />
                <span className="text-[9px]">Kanan Atas</span>
              </button>
            </div>
          </div>

          {/* Skip Cover Option */}
          <label className="flex items-center gap-2 cursor-pointer pt-1">
            <input
              type="checkbox"
              checked={skipCover}
              onChange={handleSkipCoverToggle}
              className="rounded border-slate-300 dark:border-slate-700 text-indigo-600 focus:ring-indigo-500 w-3.5 h-3.5"
            />
            <span className="text-[10px] text-slate-600 dark:text-slate-300 select-none">
              Sembunyikan nomor pada Cover / Slide pertama
            </span>
          </label>
        </div>
      )}
    </div>
  );
};
