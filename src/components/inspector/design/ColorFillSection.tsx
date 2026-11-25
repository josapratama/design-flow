import React from "react";
import { useTranslation } from "../../../i18n/PolyglotContext";
import { Sparkles } from "lucide-react";
import { DesignElement, Slide } from "../../../types";
import { evaluateContrast } from "../../../utils/colorContrast";
import { CanvaColorPicker } from "../../common/CanvaColorPicker";

interface ColorFillSectionProps {
  element: DesignElement;
  activeSlide: Slide;
  handleChange: (field: keyof DesignElement, val: any) => void;
  handleEyeDropper: (field: "fill" | "color" | "stroke") => void;
  documentColors: string[];
  colorHarmonies: any;
  showToast: (msg: string) => void;
}

export const ColorFillSection: React.FC<ColorFillSectionProps> = ({
  element,
  activeSlide,
  handleChange,
  handleEyeDropper,
  documentColors = [],
  colorHarmonies,
  showToast,
}) => {
  const { t } = useTranslation();
  const effectiveBg =
    element.fill &&
    element.fill !== "transparent" &&
    !element.fill.startsWith("rgba")
      ? element.fill
      : activeSlide.background || "#0f172a";
  const contrast = evaluateContrast(element.color || "#ffffff", effectiveBg);

  const opacityPercent = Math.round(
    (element.opacity !== undefined ? element.opacity : 1) * 100,
  );

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
          {t("inspector.visualAppearance") || "Warna & Tampilan Visual"}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2">
        {/* Fill Color */}
        <div>
          <label className="text-[10px] text-slate-500 dark:text-slate-400 font-medium block mb-1">
            {t("inspector.fillColor") || "Warna Isi (Fill)"}
          </label>
          <CanvaColorPicker
            value={element.fill || "transparent"}
            onChange={(c) => handleChange("fill", c)}
            documentColors={documentColors}
            allowTransparent={true}
            label={t("inspector.fillColor") || "Warna Isi (Fill)"}
            showToast={showToast}
          />
        </div>

        {/* Text Color */}
        <div>
          <div className="flex items-center justify-between mb-1">
            <label className="text-[10px] text-slate-500 dark:text-slate-400 font-medium">
              {t("inspector.textColor") || "Warna Teks"}
            </label>
            <span
              className={`text-[8px] px-1 py-0.2 rounded border font-mono font-bold ${
                contrast.level === "AAA" || contrast.level === "AA"
                  ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/30"
                  : "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/30"
              }`}
              title={`Kontras WCAG: ${contrast.ratio}:1 (${contrast.label})`}
            >
              {contrast.level}
            </span>
          </div>
          <CanvaColorPicker
            value={element.color || "#ffffff"}
            onChange={(c) => handleChange("color", c)}
            documentColors={documentColors}
            allowTransparent={false}
            label={t("inspector.textColor") || "Warna Teks"}
            showToast={showToast}
          />
        </div>
      </div>

      {/* Document Colors Palette Quick Row if available */}
      {documentColors && documentColors.length > 0 && (
        <div className="space-y-1">
          <span className="text-[10px] text-slate-500 dark:text-slate-400 font-medium">
            {t("inspector.documentColors") || "Warna Dokumen"}
          </span>
          <div className="flex items-center gap-1.5 flex-wrap">
            {documentColors.slice(0, 10).map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => {
                  if (element.type === "heading" || element.type === "text") {
                    handleChange("color", c);
                  } else {
                    handleChange("fill", c);
                  }
                }}
                title={c}
                className="w-5 h-5 rounded-md border border-slate-300 dark:border-slate-700 hover:scale-110 transition-transform shadow-xs"
                style={{ backgroundColor: c }}
              />
            ))}
          </div>
        </div>
      )}

      {/* Preset Gradien Modern */}
      <details className="group border border-slate-200 dark:border-slate-800/80 rounded-xl bg-slate-50/60 dark:bg-slate-950/40 overflow-hidden">
        <summary className="px-3 py-2 cursor-pointer flex items-center justify-between text-[11px] font-medium text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-slate-100 select-none">
          <span className="flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-indigo-500" />
            <span>
              {t("inspector.elementGradientPresets") || "Preset Gradien Elemen"}
            </span>
          </span>
          <span className="text-slate-400 text-[10px] group-open:rotate-180 transition-transform">
            ▼
          </span>
        </summary>
        <div className="p-2.5 pt-1 border-t border-slate-200 dark:border-slate-800 grid grid-cols-4 gap-1.5">
          {[
            {
              name: "Midnight Violet",
              bg: "linear-gradient(135deg, #1e1b4b 0%, #312e81 100%)",
            },
            {
              name: "Electric Indigo",
              bg: "linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)",
            },
            {
              name: "Cyber Cyan",
              bg: "linear-gradient(135deg, #0284c7 0%, #06b6d4 100%)",
            },
            {
              name: "Aurora Emerald",
              bg: "linear-gradient(135deg, #047857 0%, #10b981 100%)",
            },
            {
              name: "Sunset Crimson",
              bg: "linear-gradient(135deg, #be123c 0%, #f97316 100%)",
            },
            {
              name: "Cosmic Magenta",
              bg: "linear-gradient(135deg, #831843 0%, #db2777 100%)",
            },
            {
              name: "Deep Slate",
              bg: "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)",
            },
            {
              name: "Dark Glass",
              bg: "linear-gradient(135deg, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0.03) 100%)",
            },
          ].map((g) => (
            <button
              key={g.name}
              type="button"
              onClick={() => handleChange("fill", g.bg)}
              title={g.name}
              className={`h-5 rounded border transition-all ${
                element.fill === g.bg
                  ? "border-indigo-500 scale-105 ring-1 ring-indigo-400"
                  : "border-slate-300 dark:border-slate-800 hover:scale-105"
              }`}
              style={{ background: g.bg }}
            />
          ))}
        </div>
      </details>

      {/* Opacity Slider dengan User Input Persentase */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between text-[11px] font-medium text-slate-700 dark:text-slate-300">
          <span>{t("inspector.opacity") || "Opasitas (Transparansi)"}</span>
          <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded px-1.5 py-0.5">
            <input
              type="number"
              min={0}
              max={100}
              value={opacityPercent}
              onChange={(e) => {
                const val = Math.min(
                  100,
                  Math.max(0, parseInt(e.target.value, 10) || 0),
                );
                handleChange("opacity", val / 100);
              }}
              className="w-8 bg-transparent text-slate-900 dark:text-slate-100 text-right font-mono text-[11px] outline-none"
            />
            <span className="font-mono text-slate-400 text-[10px]">%</span>
          </div>
        </div>
        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={element.opacity !== undefined ? element.opacity : 1}
          onChange={(e) => handleChange("opacity", Number(e.target.value))}
          className="w-full accent-indigo-600 dark:accent-indigo-500 h-1.5 bg-slate-200 dark:bg-slate-800 rounded-lg cursor-pointer"
        />
      </div>
    </div>
  );
};
