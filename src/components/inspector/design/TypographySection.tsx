import React from "react";
import { useTranslation } from "../../../i18n/PolyglotContext";
import {
  Sparkles,
  Bold,
  Italic,
  Underline,
  Strikethrough,
  AlignLeft,
  AlignCenter,
  AlignRight,
} from "lucide-react";
import { DesignElement, Slide } from "../../../types";
import { POPULAR_FONTS, getFontFamilyStyle } from "../../../utils/fontLoader";
import { evaluateContrast } from "../../../utils/colorContrast";

interface TypographySectionProps {
  element: DesignElement;
  activeSlide?: Slide;
  handleChange: (field: keyof DesignElement, val: any) => void;
  handleAutoContrast: () => void;
  fontFilterCategory: "all" | "Sans Serif" | "Serif" | "Monospace" | "Display";
  setFontFilterCategory: (
    cat: "all" | "Sans Serif" | "Serif" | "Monospace" | "Display",
  ) => void;
}

export const TypographySection: React.FC<TypographySectionProps> = ({
  element,
  activeSlide,
  handleChange,
  handleAutoContrast,
  fontFilterCategory,
  setFontFilterCategory,
}) => {
  const { t } = useTranslation();
  const isTextual =
    element.fontSize !== undefined ||
    ["heading", "text", "quote", "button", "card"].includes(element.type);

  if (!isTextual) return null;

  const effectiveBg =
    element.fill &&
    element.fill !== "transparent" &&
    !element.fill.startsWith("rgba")
      ? element.fill
      : activeSlide?.background || "#0f172a";
  const contrast = evaluateContrast(element.color || "#ffffff", effectiveBg);

  const fontSize = element.fontSize || 16;
  const letterSpacing = element.letterSpacing !== undefined ? element.letterSpacing : 0;
  const lineHeight = element.lineHeight !== undefined ? element.lineHeight : 1.35;

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
          {t("inspector.typography") || "Tipografi"}
        </span>
        <div className="flex items-center gap-1.5">
          <span
            className={`text-[8px] px-1.5 py-0.5 rounded border font-mono font-bold ${
              contrast.level === "AAA" || contrast.level === "AA"
                ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/30"
                : "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/30"
            }`}
            title={`Rasio Kontras: ${contrast.ratio}:1 (${contrast.label})`}
          >
            WCAG {contrast.level} ({contrast.ratio}:1)
          </span>
          <button
            type="button"
            onClick={handleAutoContrast}
            title={t("inspector.autoContrastTooltip") || "Sesuaikan kontras otomatis"}
            className="text-[10px] text-indigo-600 dark:text-cyan-400 hover:underline font-semibold flex items-center gap-1"
          >
            <Sparkles className="w-3 h-3" />
            <span>Auto</span>
          </button>
        </div>
      </div>

      <div className="space-y-3">
        {/* Font Family Picker */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-[11px] font-medium text-slate-700 dark:text-slate-300">
            <span>Font Family</span>
            <span className="text-[9px] text-indigo-600 dark:text-indigo-400 font-medium">
              Google Fonts Live
            </span>
          </div>

          <div className="flex items-center gap-1 overflow-x-auto pb-0.5 no-scrollbar">
            {[
              { id: "all", label: "Semua" },
              { id: "Sans Serif", label: "Sans" },
              { id: "Serif", label: "Serif" },
              { id: "Monospace", label: "Mono" },
              { id: "Display", label: "Display" },
            ].map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setFontFilterCategory(cat.id as any)}
                className={`px-2 py-0.5 rounded text-[10px] font-semibold transition-colors ${
                  fontFilterCategory === cat.id
                    ? "bg-indigo-600 text-white"
                    : "bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <select
            value={element.fontFamily || "sans"}
            onChange={(e) => handleChange("fontFamily", e.target.value)}
            className="w-full bg-slate-100 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-lg px-2.5 py-1.5 text-slate-900 dark:text-slate-100 outline-none focus:border-indigo-500 text-xs font-medium cursor-pointer"
          >
            {(fontFilterCategory === "all" ||
              fontFilterCategory === "Sans Serif") && (
              <optgroup label="Sistem Dasar">
                <option value="sans">Sans (Inter / Default)</option>
                {fontFilterCategory === "all" && (
                  <option value="serif">Serif (Playfair Display)</option>
                )}
                {fontFilterCategory === "all" && (
                  <option value="mono">Monospace (Fira Code)</option>
                )}
              </optgroup>
            )}
            {(fontFilterCategory === "all" ||
              fontFilterCategory === "Sans Serif") && (
              <optgroup label="Google Fonts — Sans Serif">
                {POPULAR_FONTS.filter((f) => f.category === "Sans Serif").map(
                  (f) => (
                    <option key={f.id} value={f.id}>
                      {f.name}
                    </option>
                  ),
                )}
              </optgroup>
            )}
            {(fontFilterCategory === "all" ||
              fontFilterCategory === "Serif") && (
              <optgroup label="Google Fonts — Serif">
                {POPULAR_FONTS.filter((f) => f.category === "Serif").map((f) => (
                  <option key={f.id} value={f.id}>
                    {f.name}
                  </option>
                ))}
              </optgroup>
            )}
            {(fontFilterCategory === "all" ||
              fontFilterCategory === "Monospace") && (
              <optgroup label="Google Fonts — Monospace">
                {POPULAR_FONTS.filter((f) => f.category === "Monospace").map(
                  (f) => (
                    <option key={f.id} value={f.id}>
                      {f.name}
                    </option>
                  ),
                )}
              </optgroup>
            )}
            {(fontFilterCategory === "all" ||
              fontFilterCategory === "Display") && (
              <optgroup label="Google Fonts — Display & Headline">
                {POPULAR_FONTS.filter((f) => f.category === "Display").map(
                  (f) => (
                    <option key={f.id} value={f.id}>
                      {f.name}
                    </option>
                  ),
                )}
              </optgroup>
            )}
          </select>
        </div>

        {/* Live Typography Preview Card */}
        <div className="p-2 bg-slate-50 dark:bg-slate-950/80 rounded-lg border border-slate-200 dark:border-slate-800/80 space-y-1">
          <div className="flex items-center justify-between text-[10px]">
            <span className="text-slate-500 dark:text-slate-400 font-medium">
              {t("inspector.typographyPreview") || "Pratinjau Tipografi"}
            </span>
            <span className="text-[9px] px-1.5 py-0.5 rounded bg-indigo-500/10 text-indigo-600 dark:text-indigo-300 font-mono font-semibold">
              {POPULAR_FONTS.find(
                (f) =>
                  f.id === element.fontFamily ||
                  f.name.toLowerCase() === element.fontFamily?.toLowerCase(),
              )?.name ||
                (element.fontFamily === "serif"
                  ? "Serif (Playfair Display)"
                  : element.fontFamily === "mono"
                  ? "Monospace (Fira Code)"
                  : "Inter (Sans)")}
            </span>
          </div>
          <div
            className="text-xs text-slate-800 dark:text-slate-200 py-1 px-2 bg-white dark:bg-slate-900/60 rounded border border-slate-200 dark:border-slate-800/60 overflow-hidden text-ellipsis whitespace-nowrap shadow-xs"
            style={{ fontFamily: getFontFamilyStyle(element.fontFamily) }}
          >
            Ag The quick brown fox jumps 123
          </div>
        </div>

        {/* Ukuran Font dengan Slider & User Input */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-[11px] font-medium text-slate-700 dark:text-slate-300">
            <div className="flex items-center gap-1.5">
              <span>{t("inspector.fontSize") || "Ukuran Font"}</span>
              <button
                type="button"
                onClick={() => handleChange("autoFitText", !element.autoFitText)}
                className={`px-1.5 py-0.5 rounded text-[8.5px] font-bold border transition-all ${
                  element.autoFitText
                    ? "bg-indigo-600 text-white border-indigo-500 shadow-xs"
                    : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border-slate-300 dark:border-slate-700 hover:text-slate-900 dark:hover:text-white"
                }`}
                title={t("inspector.autoFitTextTooltip") || "Sesuaikan ukuran font otomatis agar muat di dalam batas elemen tanpa terpotong"}
              >
                {t("inspector.autoFitText") || "Auto-Fit"}
              </button>
            </div>
            <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded px-1.5 py-0.5">
              <input
                type="number"
                min={8}
                max={200}
                value={fontSize}
                onChange={(e) =>
                  handleChange(
                    "fontSize",
                    Math.max(8, parseInt(e.target.value, 10) || 16),
                  )
                }
                className="w-10 bg-transparent text-slate-900 dark:text-slate-100 text-right font-mono text-[11px] outline-none"
              />
              <span className="font-mono text-slate-400 text-[10px]">px</span>
            </div>
          </div>
          <input
            type="range"
            min={10}
            max={96}
            step={1}
            value={Math.min(96, Math.max(10, fontSize))}
            onChange={(e) =>
              handleChange("fontSize", parseInt(e.target.value, 10))
            }
            className="w-full accent-indigo-600 dark:accent-indigo-500 h-1.5 bg-slate-200 dark:bg-slate-800 rounded-lg cursor-pointer"
          />
        </div>

        {/* Ketebalan & Gaya Format Bar */}
        <div className="grid grid-cols-2 gap-2">
          <div>
            <label className="text-[10px] text-slate-500 dark:text-slate-400 block mb-1 font-medium">
              {t("inspector.fontWeight") || "Ketebalan"}
            </label>
            <select
              value={element.fontWeight || "normal"}
              onChange={(e) => handleChange("fontWeight", e.target.value)}
              className="w-full bg-slate-100 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-lg px-2 py-1.5 text-slate-900 dark:text-slate-100 outline-none focus:border-indigo-500 text-xs font-medium cursor-pointer"
            >
              <option value="normal">Reguler (400)</option>
              <option value="medium">Medium (500)</option>
              <option value="semibold">Semibold (600)</option>
              <option value="bold">Tebal (700)</option>
              <option value="extrabold">Ekstra Tebal (800)</option>
            </select>
          </div>

          <div>
            <label className="text-[10px] text-slate-500 dark:text-slate-400 block mb-1 font-medium">
              {t("inspector.fontStyle") || "Gaya Huruf"}
            </label>
            <div className="grid grid-cols-3 bg-slate-100 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-lg p-0.5">
              <button
                type="button"
                onClick={() =>
                  handleChange(
                    "fontWeight",
                    element.fontWeight === "bold" ? "normal" : "bold",
                  )
                }
                title={t("inspector.bold") || "Tebal"}
                className={`py-1 rounded flex justify-center items-center transition-colors ${
                  element.fontWeight === "bold" ||
                  element.fontWeight === "extrabold"
                    ? "bg-indigo-600 text-white shadow-xs"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                <Bold className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() =>
                  handleChange(
                    "fontStyle",
                    element.fontStyle === "italic" ? "normal" : "italic",
                  )
                }
                title={t("inspector.italic") || "Miring"}
                className={`py-1 rounded flex justify-center items-center transition-colors ${
                  element.fontStyle === "italic"
                    ? "bg-indigo-600 text-white shadow-xs"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                <Italic className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() =>
                  handleChange(
                    "textDecoration",
                    element.textDecoration === "underline"
                      ? "none"
                      : "underline",
                  )
                }
                title={t("inspector.underline") || "Garis Bawah"}
                className={`py-1 rounded flex justify-center items-center transition-colors ${
                  element.textDecoration === "underline"
                    ? "bg-indigo-600 text-white shadow-xs"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                <Underline className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Perataan Teks (Alignment) */}
        <div className="space-y-1">
          <label className="text-[10px] text-slate-500 dark:text-slate-400 block font-medium">
            {t("inspector.textAlign") || "Perataan Teks"}
          </label>
          <div className="grid grid-cols-3 gap-1 bg-slate-100 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-lg p-0.5">
            {[
              { id: "left", title: t("inspector.alignLeft") || "Rata Kiri", icon: AlignLeft },
              { id: "center", title: t("inspector.alignCenter") || "Rata Tengah", icon: AlignCenter },
              { id: "right", title: t("inspector.alignRight") || "Rata Kanan", icon: AlignRight },
            ].map((item) => {
              const Icon = item.icon;
              const isActive = (element.textAlign || "left") === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleChange("textAlign", item.id)}
                  title={item.title}
                  className={`py-1 rounded flex justify-center items-center transition-colors ${
                    isActive
                      ? "bg-indigo-600 text-white shadow-xs"
                      : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                </button>
              );
            })}
          </div>
        </div>

        {/* Transformasi Huruf (Text Transform) */}
        <div className="space-y-1">
          <div className="flex items-center justify-between text-[10px] text-slate-500 dark:text-slate-400 font-medium">
            <span>{t("inspector.textTransform") || "Kapitalisasi"}</span>
            <span className="font-mono text-[9px] text-indigo-500 dark:text-indigo-400 font-bold uppercase">
              {element.textTransform || "none"}
            </span>
          </div>
          <div className="grid grid-cols-4 gap-1 bg-slate-100 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-lg p-0.5">
            {[
              { id: "none", label: "Aa", desc: t("inspector.textTransformNone") || "Sesuai teks asli" },
              { id: "uppercase", label: "AA", desc: t("inspector.textTransformUpper") || "UPPERCASE" },
              { id: "lowercase", label: "aa", desc: t("inspector.textTransformLower") || "lowercase" },
              { id: "capitalize", label: "Ab", desc: t("inspector.textTransformTitle") || "Capitalize (Title Case)" },
            ].map((opt) => {
              const active = (element.textTransform || "none") === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handleChange("textTransform", opt.id)}
                  title={opt.desc}
                  className={`py-1 rounded text-[11px] font-mono font-bold transition-all ${
                    active
                      ? "bg-indigo-600 text-white shadow-xs"
                      : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Spasi Huruf & Tinggi Baris Slider */}
        <div className="grid grid-cols-2 gap-3 pt-1">
          {/* Letter Spacing */}
          <div className="space-y-1">
            <div className="flex items-center justify-between text-[10px] text-slate-600 dark:text-slate-400 font-medium">
              <span>{t("inspector.letterSpacing") || "Spasi Huruf"}</span>
              <span className="font-mono text-slate-800 dark:text-slate-200">
                {letterSpacing}px
              </span>
            </div>
            <input
              type="range"
              min={-2}
              max={10}
              step={0.5}
              value={letterSpacing}
              onChange={(e) =>
                handleChange("letterSpacing", parseFloat(e.target.value))
              }
              className="w-full accent-indigo-600 dark:accent-indigo-500 h-1.5 bg-slate-200 dark:bg-slate-800 rounded-lg cursor-pointer"
            />
          </div>

          {/* Line Height */}
          <div className="space-y-1">
            <div className="flex items-center justify-between text-[10px] text-slate-600 dark:text-slate-400 font-medium">
              <span>{t("inspector.lineHeight") || "Tinggi Baris"}</span>
              <span className="font-mono text-slate-800 dark:text-slate-200">
                {lineHeight}
              </span>
            </div>
            <input
              type="range"
              min={1.0}
              max={2.4}
              step={0.05}
              value={lineHeight}
              onChange={(e) =>
                handleChange("lineHeight", parseFloat(e.target.value))
              }
              className="w-full accent-indigo-600 dark:accent-indigo-500 h-1.5 bg-slate-200 dark:bg-slate-800 rounded-lg cursor-pointer"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
