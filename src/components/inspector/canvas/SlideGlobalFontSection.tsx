import React, { useState } from "react";
import { Type, Sparkles, Check } from "lucide-react";
import { Slide } from "../../../types";
import { soundEffects } from "../../../utils/audioEffects";

interface SlideGlobalFontSectionProps {
  slides?: Slide[];
  onApplyFontToActiveSlide?: (fontFamily: string) => void;
  onApplyFontToAllSlides?: (fontFamily: string) => void;
  showToast: (msg: string) => void;
}

export const CURATED_GLOBAL_FONTS = [
  {
    id: "sans",
    name: "Modern Clean",
    label: "Inter / Sans",
    family: "sans",
    preview: "Aa Bb 123",
  },
  {
    id: "poppins",
    name: "Tech & Startup",
    label: "Poppins",
    family: "poppins",
    preview: "Aa Bb 123",
  },
  {
    id: "serif",
    name: "Editorial & Luxury",
    label: "Playfair / Serif",
    family: "serif",
    preview: "Aa Bb 123",
  },
  {
    id: "mono",
    name: "Developer & Terminal",
    label: "Fira Code / Mono",
    family: "mono",
    preview: "Aa Bb 123",
  },
  {
    id: "plus-jakarta-sans",
    name: "Modern Product",
    label: "Jakarta Sans",
    family: "plus-jakarta-sans",
    preview: "Aa Bb 123",
  },
  {
    id: "montserrat",
    name: "Bold Punchy",
    label: "Montserrat",
    family: "montserrat",
    preview: "Aa Bb 123",
  },
];

export const SlideGlobalFontSection: React.FC<SlideGlobalFontSectionProps> = ({
  slides,
  onApplyFontToActiveSlide,
  onApplyFontToAllSlides,
  showToast,
}) => {
  const [selectedFont, setSelectedFont] = useState<string>("sans");

  const handleApplySlide = (fontFamily: string, fontName: string) => {
    soundEffects.playClick();
    setSelectedFont(fontFamily);
    if (onApplyFontToActiveSlide) {
      onApplyFontToActiveSlide(fontFamily);
      showToast(`✓ Font ${fontName} diterapkan ke Slide Ini`);
    }
  };

  const handleApplyAll = (fontFamily: string, fontName: string) => {
    soundEffects.playClick();
    setSelectedFont(fontFamily);
    if (onApplyFontToAllSlides) {
      onApplyFontToAllSlides(fontFamily);
      const count = slides ? slides.length : 1;
      showToast(`✓ Font ${fontName} diterapkan ke seluruh ${count} Slide proyek`);
    }
  };

  return (
    <div className="p-4 border-b border-slate-200 dark:border-slate-800 space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <Type className="w-3.5 h-3.5 text-indigo-500" />
          <span className="text-[11px] font-bold tracking-wider text-slate-500 dark:text-slate-400 uppercase">
            Tipografi Global 1-Klik
          </span>
        </div>
        <span className="text-[10px] font-medium text-slate-400 bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded">
          Seragamkan Font
        </span>
      </div>

      <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
        Ganti tipografi seluruh slide dalam satu klik untuk gaya visual yang konsisten dan profesional.
      </p>

      <div className="grid grid-cols-2 gap-2">
        {CURATED_GLOBAL_FONTS.map((f) => {
          const isSelected = selectedFont === f.family;
          return (
            <div
              key={f.id}
              className={`p-2 rounded-xl border transition-all text-left flex flex-col justify-between ${
                isSelected
                  ? "bg-indigo-50/50 dark:bg-indigo-950/30 border-indigo-500 ring-1 ring-indigo-500"
                  : "bg-slate-50/80 dark:bg-slate-950/40 border-slate-200 dark:border-slate-800 hover:border-indigo-400/50"
              }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold text-slate-800 dark:text-slate-200 truncate">
                    {f.name}
                  </span>
                  {isSelected && <Check className="w-3 h-3 text-indigo-500 shrink-0" />}
                </div>
                <span className="text-[10px] text-slate-400 block truncate font-mono">
                  {f.label}
                </span>
              </div>

              <div className="flex items-center gap-1 mt-2 pt-1.5 border-t border-slate-200/60 dark:border-slate-800/60">
                <button
                  type="button"
                  onClick={() => handleApplySlide(f.family, f.name)}
                  className="flex-1 py-1 text-[9.5px] font-semibold rounded bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-indigo-600 hover:text-white dark:hover:bg-indigo-600 transition-colors text-slate-700 dark:text-slate-200 text-center cursor-pointer shadow-xs"
                >
                  Slide Ini
                </button>
                <button
                  type="button"
                  onClick={() => handleApplyAll(f.family, f.name)}
                  className="flex-1 py-1 text-[9.5px] font-semibold rounded bg-indigo-600 text-white hover:bg-indigo-500 transition-colors text-center cursor-pointer shadow-xs"
                >
                  Semua
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
