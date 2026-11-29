import React, { useState } from "react";
import { useTranslation } from "../../../i18n/PolyglotContext";
import { Palette, Sparkles, Check, Layers } from "lucide-react";
import { Slide } from "../../../types";
import { CanvaColorPicker } from "../../common/CanvaColorPicker";
import { soundEffects } from "../../../utils/audioEffects";

export interface DesignerPalette {
  id: string;
  name: string;
  accent: string;
  bg: string;
  theme: {
    background: string;
    primaryAccent: string;
    cardFill: string;
    textColor: string;
  };
}

export const DESIGNER_HARMONY_PALETTES: DesignerPalette[] = [
  {
    id: "cyberpunk",
    name: "Cyberpunk Neon",
    accent: "#8b5cf6",
    bg: "#0e0b1f",
    theme: {
      background: "#0e0b1f",
      primaryAccent: "#8b5cf6",
      cardFill: "#1a1338",
      textColor: "#cbd5e1",
    },
  },
  {
    id: "emerald",
    name: "Emerald Tech",
    accent: "#10b981",
    bg: "#031a14",
    theme: {
      background: "#031a14",
      primaryAccent: "#10b981",
      cardFill: "#063328",
      textColor: "#a7f3d0",
    },
  },
  {
    id: "obsidian",
    name: "Deep Obsidian",
    accent: "#6366f1",
    bg: "#0a0a0c",
    theme: {
      background: "#0a0a0c",
      primaryAccent: "#6366f1",
      cardFill: "#18181b",
      textColor: "#cbd5e1",
    },
  },
  {
    id: "terracotta",
    name: "Warm Sand",
    accent: "#b45309",
    bg: "#fdfbf7",
    theme: {
      background: "#fdfbf7",
      primaryAccent: "#b45309",
      cardFill: "#f4eee5",
      textColor: "#44403c",
    },
  },
  {
    id: "sapphire",
    name: "Royal Sapphire",
    accent: "#38bdf8",
    bg: "#030f26",
    theme: {
      background: "#030f26",
      primaryAccent: "#38bdf8",
      cardFill: "#0b214a",
      textColor: "#bae6fd",
    },
  },
  {
    id: "crimson",
    name: "Sunset Crimson",
    accent: "#f43f5e",
    bg: "#170a0e",
    theme: {
      background: "#170a0e",
      primaryAccent: "#f43f5e",
      cardFill: "#2e121c",
      textColor: "#fecdd3",
    },
  },
];

interface SlideGlobalColorReplaceSectionProps {
  activeSlide: Slide;
  slides?: Slide[];
  onApplySlideTheme?: (theme: {
    background: string;
    primaryAccent: string;
    cardFill: string;
    textColor: string;
  }) => void;
  onApplyThemeToAllSlides?: (theme: {
    background: string;
    primaryAccent: string;
    cardFill: string;
    textColor: string;
  }) => void;
  onReplaceColorInProject?: (fromColor: string, toColor: string) => number;
  showToast: (msg: string) => void;
}

export const SlideGlobalColorReplaceSection: React.FC<SlideGlobalColorReplaceSectionProps> = ({
  activeSlide,
  slides,
  onApplySlideTheme,
  onApplyThemeToAllSlides,
  onReplaceColorInProject,
  showToast,
}) => {
  const { t } = useTranslation();
  const [globalColorFrom, setGlobalColorFrom] = useState("");
  const [globalColorTo, setGlobalColorTo] = useState("#6366f1");
  const [selectedPaletteId, setSelectedPaletteId] = useState<string | null>(null);

  const documentColors = React.useMemo(() => {
    const set = new Set<string>();
    const addColor = (c?: string) => {
      if (c && c.startsWith("#")) {
        const trimmed = c.trim().toLowerCase();
        const normalized = /^#[0-9a-f]{3}$/i.test(trimmed)
          ? `#${trimmed[1]}${trimmed[1]}${trimmed[2]}${trimmed[2]}${trimmed[3]}${trimmed[3]}`
          : trimmed;
        set.add(normalized);
      }
    };

    // 1. Prioritize active slide
    addColor(activeSlide.background);
    activeSlide.elements.forEach((el) => {
      addColor(el.fill);
      addColor(el.color);
      addColor(el.stroke);
    });

    // 2. Scan remaining slides in project for global palette
    if (slides && Array.isArray(slides)) {
      slides.forEach((s) => {
        if (s.id !== activeSlide.id) {
          addColor(s.background);
          s.elements.forEach((el) => {
            addColor(el.fill);
            addColor(el.color);
            addColor(el.stroke);
          });
        }
      });
    }

    return Array.from(set).slice(0, 12);
  }, [activeSlide, slides]);

  return (
    <div className="space-y-3">
      {/* 1. Designer Color Harmony Presets */}
      {(onApplySlideTheme || onApplyThemeToAllSlides) && (
        <details className="group border border-slate-200 dark:border-slate-800/80 rounded-xl bg-slate-50 dark:bg-slate-950/40 overflow-hidden" open>
          <summary className="px-2.5 py-2 cursor-pointer flex items-center justify-between text-[10px] font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 select-none">
            <span className="flex items-center gap-1.5 font-semibold text-indigo-600 dark:text-indigo-400">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Harmoni Warna Desainer 1-Klik</span>
            </span>
            <span className="text-slate-400 dark:text-slate-500 text-[10px] group-open:rotate-180 transition-transform">
              ▼
            </span>
          </summary>
          <div className="p-2.5 pt-1 border-t border-slate-200 dark:border-slate-800/60 space-y-2">
            <div className="grid grid-cols-2 gap-1.5">
              {DESIGNER_HARMONY_PALETTES.map((p) => {
                const isSelected = selectedPaletteId === p.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setSelectedPaletteId(p.id)}
                    className={`p-2 rounded-lg border text-left transition-all relative ${
                      isSelected
                        ? "border-indigo-500 bg-indigo-50 dark:bg-indigo-950/40 shadow-xs"
                        : "border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-300 dark:hover:border-slate-700"
                    }`}
                  >
                    <div className="flex items-center gap-1.5 mb-1.5">
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-black/20 shrink-0 shadow-xs"
                        style={{ backgroundColor: p.accent }}
                      />
                      <span
                        className="w-3 h-3 rounded-full border border-black/20 shrink-0 opacity-80"
                        style={{ backgroundColor: p.bg }}
                      />
                      <span className="text-[10px] font-bold text-slate-800 dark:text-slate-200 truncate">
                        {p.name}
                      </span>
                    </div>

                    <div className="flex items-center gap-1">
                      {onApplySlideTheme && (
                        <span
                          onClick={(e) => {
                            e.stopPropagation();
                            soundEffects.playClick();
                            onApplySlideTheme(p.theme);
                            setSelectedPaletteId(p.id);
                            showToast(`✓ Palet "${p.name}" diterapkan ke slide ini`);
                          }}
                          className="px-1.5 py-0.5 rounded text-[9px] font-medium bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 transition-colors cursor-pointer"
                          title="Terapkan ke slide aktif"
                        >
                          Slide Ini
                        </span>
                      )}
                      {onApplyThemeToAllSlides && (
                        <span
                          onClick={(e) => {
                            e.stopPropagation();
                            soundEffects.playClick();
                            onApplyThemeToAllSlides(p.theme);
                            setSelectedPaletteId(p.id);
                            showToast(`✓ Palet "${p.name}" diterapkan ke seluruh ${slides?.length || "semua"} slide!`);
                          }}
                          className="px-1.5 py-0.5 rounded text-[9px] font-semibold bg-indigo-600 hover:bg-indigo-500 text-white transition-colors cursor-pointer"
                          title="Terapkan ke seluruh slide proyek"
                        >
                          Semua Slide
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </details>
      )}

      {/* 2. Custom Single-Color Replacer across Project */}
      {onReplaceColorInProject && documentColors.length > 0 && (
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
                <CanvaColorPicker
                  value={globalColorTo}
                  onChange={(c) => setGlobalColorTo(c)}
                  documentColors={documentColors}
                  allowTransparent={false}
                  label={t("inspector.replaceWith") || "Warna Baru"}
                  showToast={showToast}
                />
              </div>
              <button
                type="button"
                onClick={() => {
                  const from = globalColorFrom || documentColors[0];
                  if (!from || !globalColorTo) return;
                  const count = onReplaceColorInProject(from, globalColorTo);
                  showToast(t("inspector.colorReplacedCount", { count }));
                }}
                className="self-end px-3 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white font-medium text-xs shadow-sm transition-colors cursor-pointer"
              >
                {t("common.apply")}
              </button>
            </div>
          </div>
        </details>
      )}
    </div>
  );
};
