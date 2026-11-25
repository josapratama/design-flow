import React from "react";
import { useTranslation } from "../../../i18n/PolyglotContext";
import { Pipette, Sparkles } from "lucide-react";
import { DesignElement, Slide } from "../../../types";
import { evaluateContrast } from "../../../utils/colorContrast";
import { getColorName } from "../../../utils/colorNames";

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
  documentColors,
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

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
          {t("inspector.visualAppearance")}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2">
        {/* Fill Color */}
        <div>
          <div className="flex items-center justify-between mb-1">
            <label className="text-[10px] text-slate-500 font-medium">
              {t("inspector.fillColor")}
            </label>
            <button
              type="button"
              onClick={() => handleEyeDropper("fill")}
              title={t("inspector.eyedropperTooltip")}
              className="p-0.5 hover:bg-slate-800 text-slate-400 hover:text-indigo-400 rounded transition-colors"
            >
              <Pipette className="w-3 h-3" />
            </button>
          </div>
          <div className="flex items-center gap-2 bg-slate-950 border border-slate-800 rounded-lg px-2 py-1">
            <input
              type="color"
              value={
                element.fill && element.fill.startsWith("#")
                  ? element.fill
                  : "#1e293b"
              }
              onChange={(e) => handleChange("fill", e.target.value)}
              className="w-5 h-5 rounded cursor-pointer border-0 bg-transparent shrink-0"
            />
            <span className="text-[11px] font-mono text-slate-300 truncate">
              {element.fill
                ? element.fill.includes("gradient")
                  ? "Gradasi"
                  : `${getColorName(element.fill)} (${element.fill})`
                : "transparent"}
            </span>
          </div>

          <div className="flex items-center gap-1 mt-1.5 flex-wrap">
            {[
              "#4f46e5",
              "#0284c7",
              "#059669",
              "#e11d48",
              "#d97706",
              "#1e293b",
              "transparent",
            ].map((sw) => (
              <button
                key={sw}
                type="button"
                onClick={() => handleChange("fill", sw)}
                title={
                  sw === "transparent"
                    ? "Transparan (Tanpa Isi)"
                    : `Pilih warna ${getColorName(sw)} (${sw})`
                }
                className={`w-4 h-4 rounded-md border transition-all ${
                  element.fill === sw
                    ? "border-indigo-400 scale-110 shadow-sm ring-1 ring-indigo-400/40"
                    : "border-slate-700/80 hover:border-slate-500 hover:scale-105"
                }`}
                style={{
                  backgroundColor: sw === "transparent" ? "transparent" : sw,
                  backgroundImage:
                    sw === "transparent"
                      ? "linear-gradient(45deg, #334155 25%, transparent 25%), linear-gradient(-45deg, #334155 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #334155 75%), linear-gradient(-45deg, transparent 75%, #334155 75%)"
                      : undefined,
                  backgroundSize: "6px 6px",
                }}
              />
            ))}
          </div>
        </div>

        {/* Gradient Picker */}
        <details className="group col-span-2 border border-slate-800/60 rounded-lg overflow-hidden">
          <summary className="px-2.5 py-1.5 cursor-pointer flex items-center justify-between text-[10px] font-medium text-slate-400 hover:text-slate-200 select-none">
            <span>{t("inspector.gradient")}</span>
            <span className="text-slate-500 text-[10px] group-open:rotate-180 transition-transform">
              ▼
            </span>
          </summary>
          <div className="p-2 space-y-2 border-t border-slate-800/60">
            {/* Gradient type toggle */}
            <div className="flex gap-1">
              <button
                type="button"
                onClick={() =>
                  handleChange(
                    "fill",
                    `linear-gradient(135deg, ${element.fill?.includes("gradient") ? element.fill : "#6366f1"}, #06b6d4)`,
                  )
                }
                className="flex-1 py-1 rounded text-[10px] bg-slate-900 border border-slate-800 hover:border-indigo-500 text-slate-300"
              >
                Linear
              </button>
            </div>
            {/* Color stop 1 */}
            <div className="flex items-center gap-2">
              <input
                type="color"
                value="#6366f1"
                onChange={(e) => {
                  const stop2 =
                    element.fill
                      ?.match(/,\s*(#[0-9a-fA-F]+)/g)
                      ?.pop()
                      ?.replace(/,\s*#/, "") || "#06b6d4";
                  handleChange(
                    "fill",
                    `linear-gradient(135deg, ${e.target.value}, ${stop2})`,
                  );
                }}
                className="w-6 h-6 rounded cursor-pointer border-0 bg-transparent"
              />
              <span className="text-[10px] text-slate-400">{t("inspector.startColor")}</span>
            </div>
            {/* Color stop 2 */}
            <div className="flex items-center gap-2">
              <input
                type="color"
                value="#06b6d4"
                onChange={(e) => {
                  const stop1 =
                    element.fill?.match(
                      /linear-gradient\([^,]+,\s*(#[0-9a-fA-F]+)/,
                    )?.[1] || "#6366f1";
                  handleChange(
                    "fill",
                    `linear-gradient(135deg, ${stop1}, ${e.target.value})`,
                  );
                }}
                className="w-6 h-6 rounded cursor-pointer border-0 bg-transparent"
              />
              <span className="text-[10px] text-slate-400">{t("inspector.endColor")}</span>
            </div>
            {/* Angle slider */}
            <div className="flex items-center gap-2">
              <span className="text-[10px] text-slate-400 w-12">{t("inspector.angle")}</span>
              <input
                type="range"
                min="0"
                max="360"
                step="15"
                value={parseInt(
                  element.fill?.match(/linear-gradient\((\d+)deg/)?.[1] ??
                    "135",
                )}
                onChange={(e) => {
                  const stops = element.fill?.match(/#[0-9a-fA-F]{3,8}/g) || [
                    "#6366f1",
                    "#06b6d4",
                  ];
                  handleChange(
                    "fill",
                    `linear-gradient(${e.target.value}deg, ${stops[0]}, ${stops[1]})`,
                  );
                }}
                className="flex-1 accent-indigo-500"
              />
              <span className="text-[10px] font-mono text-slate-400 w-8">
                {element.fill?.match(/linear-gradient\((\d+)deg/)?.[1] || 135}°
              </span>
            </div>
          </div>
        </details>

        {/* Text Color */}
        <div>
          <div className="flex items-center justify-between mb-1">
            <div className="flex items-center gap-1">
              <label className="text-[10px] text-slate-500 font-medium">
                {t("inspector.textColor")}
              </label>
              <span
                className={`text-[8px] px-1 py-0.2 rounded border font-mono ${
                  contrast.level === "AAA" || contrast.level === "AA"
                    ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                    : "bg-amber-500/10 text-amber-400 border-amber-500/20"
                }`}
                title={`Kontras WCAG: ${contrast.ratio}:1 (${contrast.label})`}
              >
                {contrast.level}
              </span>
            </div>
            <button
              type="button"
              onClick={() => handleEyeDropper("color")}
              title={t("inspector.eyedropperTooltip")}
              className="p-0.5 hover:bg-slate-800 text-slate-400 hover:text-indigo-400 rounded transition-colors"
            >
              <Pipette className="w-3 h-3" />
            </button>
          </div>
          <div className="flex items-center gap-2 bg-slate-950 border border-slate-800 rounded-lg px-2 py-1">
            <input
              type="color"
              value={element.color || "#ffffff"}
              onChange={(e) => handleChange("color", e.target.value)}
              className="w-5 h-5 rounded cursor-pointer border-0 bg-transparent shrink-0"
            />
            <span className="text-[11px] font-mono text-slate-300 truncate">
              {element.color || "#ffffff"}
            </span>
          </div>

          <div className="flex items-center gap-1 mt-1.5 flex-wrap">
            {[
              "#ffffff",
              "#f8fafc",
              "#cbd5e1",
              "#94a3b8",
              "#6366f1",
              "#38bdf8",
              "#34d399",
            ].map((sw) => (
              <button
                key={sw}
                type="button"
                onClick={() => handleChange("color", sw)}
                title={`Pilih warna teks ${getColorName(sw)} (${sw})`}
                className={`w-4 h-4 rounded-md border transition-all ${
                  element.color === sw
                    ? "border-indigo-400 scale-110 shadow-sm ring-1 ring-indigo-400/40"
                    : "border-slate-700/80 hover:border-slate-500 hover:scale-105"
                }`}
                style={{ backgroundColor: sw }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Preset Gradien Modern */}
      <details className="group border border-slate-800/80 rounded-xl bg-slate-950/40 overflow-hidden">
        <summary className="px-2.5 py-1.5 cursor-pointer flex items-center justify-between text-[10px] font-medium text-slate-400 hover:text-slate-200 select-none">
          <span className="flex items-center gap-1.5">
            <Sparkles className="w-3 h-3 text-indigo-400" />
            <span>{t("inspector.elementGradientPresets")}</span>
          </span>
          <span className="text-slate-500 text-[10px] group-open:rotate-180 transition-transform">
            ▼
          </span>
        </summary>
        <div className="p-2 pt-1 border-t border-slate-800/60 grid grid-cols-4 gap-1.5">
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
                  ? "border-indigo-400 scale-105 ring-1 ring-indigo-400/50"
                  : "border-slate-800 hover:border-slate-600 hover:scale-105"
              }`}
              style={{ background: g.bg }}
            />
          ))}
        </div>
      </details>

      {/* Opacity Slider */}
      <div className="space-y-1">
        <div className="flex items-center justify-between text-[10px] text-slate-400">
          <span>{t("inspector.opacity")}</span>
          <span className="font-mono text-indigo-400">
            {Math.round(
              (element.opacity !== undefined ? element.opacity : 1) * 100,
            )}
            %
          </span>
        </div>
        <input
          type="range"
          min="0"
          max="1"
          step="0.05"
          value={element.opacity !== undefined ? element.opacity : 1}
          onChange={(e) => handleChange("opacity", Number(e.target.value))}
          className="w-full accent-indigo-500 cursor-pointer"
        />
      </div>
    </div>
  );
};
