import React from "react";
import { useTranslation } from "../../../i18n/PolyglotContext";
import { Maximize2 } from "lucide-react";
import { Slide, PRESET_SIZES, DesignElement } from "../../../types";

interface SlideDimensionsSectionProps {
  activeSlide: Slide;
  onUpdateSlide: (slideId: string, updates: Partial<Slide>) => void;
  onUpdateSlideElements?: (slideId: string, elements: DesignElement[]) => void;
  showToast: (msg: string) => void;
}

export const SlideDimensionsSection: React.FC<SlideDimensionsSectionProps> = ({
  activeSlide,

  onUpdateSlide,
  onUpdateSlideElements,
  showToast,
}) => {
  const { t } = useTranslation();
  const handleAutoFitAndRescale = () => {
    if (!onUpdateSlideElements || activeSlide.elements.length === 0) return;

    let minX = Infinity;
    let minY = Infinity;
    let maxX = -Infinity;
    let maxY = -Infinity;

    activeSlide.elements.forEach((el) => {
      minX = Math.min(minX, el.x);
      minY = Math.min(minY, el.y);
      maxX = Math.max(maxX, el.x + el.width);
      maxY = Math.max(maxY, el.y + el.height);
    });

    const bboxW = Math.max(maxX - minX, 20);
    const bboxH = Math.max(maxY - minY, 20);

    const targetW = activeSlide.width * 0.88;
    const targetH = activeSlide.height * 0.88;

    const scale = Math.min(targetW / bboxW, targetH / bboxH);
    const scaledBboxW = bboxW * scale;
    const scaledBboxH = bboxH * scale;

    const offsetX = Math.round((activeSlide.width - scaledBboxW) / 2);
    const offsetY = Math.round((activeSlide.height - scaledBboxH) / 2);

    const rescaled = activeSlide.elements.map((el) => {
      const relX = el.x - minX;
      const relY = el.y - minY;
      return {
        ...el,
        x: Math.round(offsetX + relX * scale),
        y: Math.round(offsetY + relY * scale),
        width: Math.max(16, Math.round(el.width * scale)),
        height: Math.max(16, Math.round(el.height * scale)),
        fontSize: el.fontSize ? Math.max(9, Math.round(el.fontSize * scale)) : undefined,
        strokeWidth: el.strokeWidth ? Math.max(1, Math.round(el.strokeWidth * scale)) : undefined,
        borderRadius: el.borderRadius ? Math.round(el.borderRadius * scale) : undefined,
      };
    });

    onUpdateSlideElements(activeSlide.id, rescaled);
    showToast(t("inspector.rescaleSuccess"));
  };

  return (
    <>
      {/* Judul Slide */}
      <div className="space-y-1.5">
        <label className="text-[10px] text-slate-500 dark:text-slate-400 uppercase font-semibold">
          {t("inspector.slideTitle")}
        </label>
        <input
          type="text"
          value={activeSlide.title}
          onChange={(e) =>
            onUpdateSlide(activeSlide.id, { title: e.target.value })
          }
          className="w-full bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg px-2.5 py-1.5 text-slate-900 dark:text-slate-200 outline-none focus:border-indigo-500 text-xs font-medium"
        />
      </div>

      {/* Preset Ukuran Artboard */}
      <div className="space-y-1.5">
        <label className="text-[10px] text-slate-500 dark:text-slate-400 uppercase font-semibold">
          {t("inspector.presetArtboard")}
        </label>
        <select
          value={activeSlide.presetName}
          onChange={(e) => {
            const preset = PRESET_SIZES.find((p) => p.name === e.target.value);
            if (preset) {
              onUpdateSlide(activeSlide.id, {
                presetName: preset.name,
                width: preset.width,
                height: preset.height,
              });
            }
          }}
          className="w-full bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg px-2.5 py-1.5 text-slate-900 dark:text-slate-200 outline-none focus:border-indigo-500 text-xs"
        >
          {PRESET_SIZES.map((p) => (
            <option key={p.name} value={p.name}>
              {p.name} ({p.width}×{p.height})
            </option>
          ))}
        </select>
      </div>

      {/* Dimensi Custom */}
      <div className="grid grid-cols-2 gap-2">
        <div>
          <label className="text-[10px] text-slate-500 dark:text-slate-400 block mb-1">
            {t("inspector.width")}
          </label>
          <input
            type="number"
            value={activeSlide.width}
            onChange={(e) =>
              onUpdateSlide(activeSlide.id, {
                width: Math.max(100, Number(e.target.value)),
              })
            }
            className="w-full bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg px-2.5 py-1.5 text-slate-900 dark:text-slate-200 outline-none focus:border-indigo-500 font-mono text-xs"
          />
        </div>
        <div>
          <label className="text-[10px] text-slate-500 dark:text-slate-400 block mb-1">
            {t("inspector.height")}
          </label>
          <input
            type="number"
            value={activeSlide.height}
            onChange={(e) =>
              onUpdateSlide(activeSlide.id, {
                height: Math.max(100, Number(e.target.value)),
              })
            }
            className="w-full bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg px-2.5 py-1.5 text-slate-900 dark:text-slate-200 outline-none focus:border-indigo-500 font-mono text-xs"
          />
        </div>
      </div>
      {activeSlide.elements.length > 0 && (
        <div className="space-y-1.5">
          <p className="text-[10px] text-amber-600 dark:text-amber-400 font-medium leading-tight flex items-start gap-1">
            <span>⚠️</span>
            <span>
              {t("inspector.rescaleWarning")}
            </span>
          </p>
          <button
            type="button"
            onClick={handleAutoFitAndRescale}
            title={t("inspector.rescaleElementsTooltip")}
            className="w-full py-2 px-2.5 bg-indigo-50 hover:bg-indigo-100 dark:bg-indigo-600/20 dark:hover:bg-indigo-600/35 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-500/30 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-all shadow-xs active:scale-95"
          >
            <Maximize2 className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
            <span>{t("inspector.autoFitRescale")}</span>
          </button>
        </div>
      )}
    </>
  );
};
