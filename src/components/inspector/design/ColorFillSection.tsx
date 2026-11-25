import React, { useState } from "react";
import { useTranslation } from "../../../i18n/PolyglotContext";
import { Sparkles, Sliders } from "lucide-react";
import { DesignElement, Slide } from "../../../types";
import { evaluateContrast } from "../../../utils/colorContrast";
import { getColorName } from "../../../utils/colorNames";
import { CanvaSpectrumPicker } from "../../common/CanvaColorPicker";

interface ColorFillSectionProps {
  element: DesignElement;
  activeSlide: Slide;
  handleChange: (field: keyof DesignElement, val: any) => void;
  handleEyeDropper: (field: "fill" | "color" | "stroke") => void;
  documentColors: string[];
  imageColors?: string[];
  colorHarmonies: any;
  showToast: (msg: string) => void;
}

const QUICK_FILL_COLORS = [
  "#4f46e5",
  "#0284c7",
  "#059669",
  "#e11d48",
  "#d97706",
  "#1e293b",
  "transparent",
];

const QUICK_TEXT_COLORS = [
  "#ffffff",
  "#f8fafc",
  "#cbd5e1",
  "#94a3b8",
  "#6366f1",
  "#38bdf8",
  "#34d399",
];

export const ColorFillSection: React.FC<ColorFillSectionProps> = ({
  element,
  activeSlide,
  handleChange,
  handleEyeDropper,
  documentColors = [],
  imageColors = [],
  colorHarmonies,
  showToast,
}) => {
  const { t } = useTranslation();
  const [activeSpectrumField, setActiveSpectrumField] = useState<"fill" | "color" | null>(null);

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

  const isFillTransparent = element.fill === "transparent" || !element.fill;
  const isFillGradient = element.fill && element.fill.includes("gradient");

  return (
    <div className="space-y-3.5">
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
          {t("inspector.visualAppearance") || "Warna & Tampilan Visual"}
        </span>
      </div>

      {/* Grid 2 Kolom: Warna Isi & Warna Teks (Bersih, Rapi & Tidak Terpotong) */}
      <div className="grid grid-cols-2 gap-2">
        {/* Kolom 1: Warna Isi (Fill) */}
        <div>
          <label className="text-[10px] text-slate-500 dark:text-slate-400 font-medium block mb-1">
            {t("inspector.fillColor") || "Warna Isi (Fill)"}
          </label>

          {/* Kotak Kartu Pratinjau Warna Isi */}
          <button
            type="button"
            onClick={() =>
              setActiveSpectrumField(activeSpectrumField === "fill" ? null : "fill")
            }
            title="Klik untuk membuka spektrum warna kustom"
            className={`w-full flex items-center justify-between gap-1.5 p-1.5 rounded-lg border text-left transition-all ${
              activeSpectrumField === "fill"
                ? "border-indigo-500 ring-2 ring-indigo-500/20 bg-white dark:bg-slate-900 shadow-xs"
                : "border-slate-300 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 hover:border-slate-400 dark:hover:border-slate-700"
            }`}
          >
            <div className="flex items-center gap-1.5 truncate">
              <div
                className="w-5 h-5 rounded-md border border-slate-300 dark:border-slate-700 shadow-2xs shrink-0"
                style={{
                  backgroundColor: isFillTransparent ? "transparent" : element.fill,
                  backgroundImage: isFillTransparent
                    ? "linear-gradient(45deg, #cbd5e1 25%, transparent 25%), linear-gradient(-45deg, #cbd5e1 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #cbd5e1 75%), linear-gradient(-45deg, transparent 75%, #cbd5e1 75%)"
                    : isFillGradient
                    ? element.fill
                    : undefined,
                  backgroundSize: "6px 6px",
                }}
              />
              <span className="text-[11px] font-mono text-slate-800 dark:text-slate-200 truncate">
                {isFillTransparent
                  ? "Transparan"
                  : isFillGradient
                  ? "Gradasi"
                  : element.fill}
              </span>
            </div>
            <Sliders className="w-3 h-3 text-slate-400 shrink-0" />
          </button>

          {/* Quick Swatches Baris Warna Isi */}
          <div className="flex items-center gap-1 mt-1.5 flex-wrap">
            {QUICK_FILL_COLORS.map((sw) => (
              <button
                key={sw}
                type="button"
                onClick={() => handleChange("fill", sw)}
                title={
                  sw === "transparent"
                    ? "Transparan (Tanpa Isi)"
                    : `Pilih warna ${getColorName(sw)} (${sw})`
                }
                className={`w-4 h-4 rounded border transition-all ${
                  element.fill === sw
                    ? "border-indigo-500 scale-110 shadow-xs ring-1 ring-indigo-400"
                    : "border-slate-300 dark:border-slate-700 hover:scale-105"
                }`}
                style={{
                  backgroundColor: sw === "transparent" ? "transparent" : sw,
                  backgroundImage:
                    sw === "transparent"
                      ? "linear-gradient(45deg, #cbd5e1 25%, transparent 25%), linear-gradient(-45deg, #cbd5e1 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #cbd5e1 75%), linear-gradient(-45deg, transparent 75%, #cbd5e1 75%)"
                      : undefined,
                  backgroundSize: "6px 6px",
                }}
              />
            ))}
          </div>
        </div>

        {/* Kolom 2: Warna Teks */}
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

          {/* Kotak Kartu Pratinjau Warna Teks */}
          <button
            type="button"
            onClick={() =>
              setActiveSpectrumField(activeSpectrumField === "color" ? null : "color")
            }
            title="Klik untuk membuka spektrum warna kustom"
            className={`w-full flex items-center justify-between gap-1.5 p-1.5 rounded-lg border text-left transition-all ${
              activeSpectrumField === "color"
                ? "border-indigo-500 ring-2 ring-indigo-500/20 bg-white dark:bg-slate-900 shadow-xs"
                : "border-slate-300 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 hover:border-slate-400 dark:hover:border-slate-700"
            }`}
          >
            <div className="flex items-center gap-1.5 truncate">
              <div
                className="w-5 h-5 rounded-md border border-slate-300 dark:border-slate-700 shadow-2xs shrink-0"
                style={{ backgroundColor: element.color || "#ffffff" }}
              />
              <span className="text-[11px] font-mono text-slate-800 dark:text-slate-200 truncate">
                {element.color || "#ffffff"}
              </span>
            </div>
            <Sliders className="w-3 h-3 text-slate-400 shrink-0" />
          </button>

          {/* Quick Swatches Baris Warna Teks */}
          <div className="flex items-center gap-1 mt-1.5 flex-wrap">
            {QUICK_TEXT_COLORS.map((sw) => (
              <button
                key={sw}
                type="button"
                onClick={() => handleChange("color", sw)}
                title={`Pilih warna teks ${getColorName(sw)} (${sw})`}
                className={`w-4 h-4 rounded border transition-all ${
                  element.color === sw
                    ? "border-indigo-500 scale-110 shadow-xs ring-1 ring-indigo-400"
                    : "border-slate-300 dark:border-slate-700 hover:scale-105"
                }`}
                style={{ backgroundColor: sw }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Panel Spektrum Warna Canva In-Line (Pas 100% selebar container, TIDAK PERNAH TERPOTONG!) */}
      {activeSpectrumField && (
        <CanvaSpectrumPicker
          value={
            activeSpectrumField === "fill"
              ? element.fill || "transparent"
              : element.color || "#ffffff"
          }
          onChange={(newColor) => handleChange(activeSpectrumField, newColor)}
          onClose={() => setActiveSpectrumField(null)}
          label={
            activeSpectrumField === "fill"
              ? "Spektrum Warna Isi (Fill)"
              : "Spektrum Warna Teks"
          }
          allowTransparent={activeSpectrumField === "fill"}
          showToast={showToast}
        />
      )}

      {/* Image / Wallpaper Extracted Colors Palette Row */}
      {imageColors && imageColors.length > 0 && (
        <div className="space-y-1.5 pt-1 border-t border-slate-200/80 dark:border-slate-800/80">
          <div className="flex items-center justify-between text-[10px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
            <span className="flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-amber-500" />
              <span>Warna Gambar/Wallpaper</span>
            </span>
            <span className="font-mono text-amber-500 font-bold">
              {imageColors.length}
            </span>
          </div>
          <div className="flex items-center gap-1.5 flex-wrap">
            {imageColors.slice(0, 10).map((c) => (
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
                title={`Ekstrak gambar: ${c}`}
                className="w-5 h-5 rounded-md border border-amber-500/50 hover:scale-110 transition-transform shadow-2xs hover:border-amber-400"
                style={{ backgroundColor: c }}
              />
            ))}
          </div>
        </div>
      )}

      {/* Document Colors Palette Quick Row */}
      {documentColors && documentColors.length > 0 && (
        <div className="space-y-1.5 pt-1 border-t border-slate-200/80 dark:border-slate-800/80">
          <div className="flex items-center justify-between text-[10px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
            <span>{t("inspector.documentColors") || "Warna Dokumen"}</span>
            <span className="font-mono text-indigo-500 font-bold">
              {documentColors.length}
            </span>
          </div>
          <div className="flex items-center gap-1.5 flex-wrap">
            {documentColors.slice(0, 14).map((c) => (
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
                className="w-5 h-5 rounded-md border border-slate-300 dark:border-slate-700 hover:scale-110 transition-transform shadow-2xs"
                style={{ backgroundColor: c }}
              />
            ))}
          </div>
        </div>
      )}

      {/* Preset Gradien Elemen */}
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
