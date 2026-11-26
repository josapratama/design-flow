import React, { useState, useMemo } from "react";
import { useTranslation } from "../../../i18n/PolyglotContext";
import {
  Palette,
  SunMoon,
  Image as ImageIcon,
  Upload,
  Sparkles,
  Wand2,
  CheckCircle2,
  Compass,
} from "lucide-react";
import { Slide, DesignElement } from "../../../types";
import {
  extractPaletteFromImage,
  ExtractedPalette,
} from "../../../utils/paletteExtractor";
import { evaluateContrast } from "../../../utils/colorContrast";
import { CanvaColorPicker } from "../../common/CanvaColorPicker";

interface SlideBackgroundSectionProps {
  activeSlide: Slide;
  onUpdateSlide: (slideId: string, updates: Partial<Slide>) => void;
  onUpdateSlideElements?: (slideId: string, elements: DesignElement[]) => void;
  onApplySlideTheme?: (theme: {
    background: string;
    primaryAccent: string;
    cardFill: string;
    textColor: string;
  }) => void;
  onInvertSlideTheme?: () => void;
  onHarmonizeContrastAllSlides?: () => number;
  showToast: (msg: string) => void;
}

const BG_SWATCHES = [
  { name: "Dark Slate", color: "#090d16" },
  { name: "Navy Indigo", color: "#0f172a" },
  { name: "Cyberpunk", color: "#0e0b1f" },
  { name: "Deep Emerald", color: "#041d15" },
  { name: "Warm Crimson", color: "#1a0d15" },
  { name: "Pure Black", color: "#000000" },
  { name: "Minimal White", color: "#ffffff" },
  { name: "Soft Gray", color: "#f8fafc" },
];

const GRADIENT_SWATCHES = [
  {
    name: "Midnight Violet",
    bg: "linear-gradient(135deg, #090d16 0%, #1e1b4b 100%)",
  },
  {
    name: "Deep Ocean",
    bg: "linear-gradient(135deg, #020617 0%, #0c4a6e 100%)",
  },
  {
    name: "Cyberpunk Glow",
    bg: "linear-gradient(135deg, #0e0b1f 0%, #3b0764 100%)",
  },
  {
    name: "Sunset Crimson",
    bg: "linear-gradient(135deg, #180512 0%, #4c0519 100%)",
  },
  {
    name: "Aurora Emerald",
    bg: "linear-gradient(135deg, #021a12 0%, #064e3b 100%)",
  },
  {
    name: "Slate Modern",
    bg: "linear-gradient(135deg, #0f172a 0%, #334155 100%)",
  },
  {
    name: "Mesh Sunset Aura",
    bg: "radial-gradient(at 0% 0%, #4338ca 0px, transparent 50%), radial-gradient(at 100% 0%, #ec4899 0px, transparent 50%), radial-gradient(at 100% 100%, #f59e0b 0px, transparent 50%), #0f172a",
  },
  {
    name: "Mesh Cosmic Cyber",
    bg: "radial-gradient(at 20% 20%, #7c3aed 0px, transparent 50%), radial-gradient(at 80% 80%, #06b6d4 0px, transparent 50%), radial-gradient(at 50% 100%, #ec4899 0px, transparent 50%), #030712",
  },
  {
    name: "Mesh Aurora Borealis",
    bg: "radial-gradient(at 0% 100%, #10b981 0px, transparent 50%), radial-gradient(at 100% 0%, #3b82f6 0px, transparent 50%), radial-gradient(at 50% 50%, #6366f1 0px, transparent 50%), #022c22",
  },
  {
    name: "Mesh Velvet Dusk",
    bg: "radial-gradient(at 10% 90%, #e11d48 0px, transparent 50%), radial-gradient(at 90% 10%, #6366f1 0px, transparent 50%), #09090b",
  },
  {
    name: "Mesh Emerald Glow",
    bg: "radial-gradient(at 0% 0%, #059669 0px, transparent 50%), radial-gradient(at 100% 100%, #0284c7 0px, transparent 50%), #021a12",
  },
  {
    name: "Mesh Neon Electric",
    bg: "radial-gradient(at 100% 0%, #3b82f6 0px, transparent 50%), radial-gradient(at 0% 100%, #8b5cf6 0px, transparent 50%), radial-gradient(at 50% 50%, #06b6d4 0px, transparent 40%), #030712",
  },
];

const HARMONIC_THEMES = [
  {
    name: "Midnight",
    background: "linear-gradient(135deg, #090d16 0%, #1e1b4b 100%)",
    primaryAccent: "#6366f1",
    cardFill: "rgba(30, 27, 75, 0.7)",
    textColor: "#cbd5e1",
    dot: "#6366f1",
  },
  {
    name: "Cyberpunk",
    background: "linear-gradient(135deg, #0e0b1f 0%, #3b0764 100%)",
    primaryAccent: "#d946ef",
    cardFill: "rgba(59, 7, 100, 0.7)",
    textColor: "#e2e8f0",
    dot: "#d946ef",
  },
  {
    name: "Deep Emerald",
    background: "linear-gradient(135deg, #021a12 0%, #064e3b 100%)",
    primaryAccent: "#10b981",
    cardFill: "rgba(6, 78, 59, 0.7)",
    textColor: "#a7f3d0",
    dot: "#10b981",
  },
  {
    name: "Sunset Warm",
    background: "linear-gradient(135deg, #180512 0%, #4c0519 100%)",
    primaryAccent: "#f43f5e",
    cardFill: "rgba(76, 5, 25, 0.7)",
    textColor: "#fecdd3",
    dot: "#f43f5e",
  },
];

const WALLPAPER_PRESETS = [
  {
    name: "Mesh Glow",
    url: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1920&q=80",
  },
  {
    name: "Cyber Wave",
    url: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=1920&q=80",
  },
  {
    name: "Deep Tech Glow",
    url: "https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?w=1920&q=80",
  },
  {
    name: "Minimal Arch",
    url: "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=1920&q=80",
  },
  {
    name: "Dark Aurora",
    url: "https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=1920&q=80",
  },
  {
    name: "Obsidian Flow",
    url: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1920&q=80&sat=-100",
  },
  {
    name: "Warm Sunset Mist",
    url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1920&q=80",
  },
  {
    name: "Studio Minimal",
    url: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1920&q=80",
  },
];

export const SlideBackgroundSection: React.FC<SlideBackgroundSectionProps> = ({
  activeSlide,
  onUpdateSlide,
  onUpdateSlideElements,
  onApplySlideTheme,
  onInvertSlideTheme,
  onHarmonizeContrastAllSlides,
  showToast,
}) => {
  const { t } = useTranslation();
  const [extractedPalette, setExtractedPalette] =
    useState<ExtractedPalette | null>(null);
  const [isExtractingPalette, setIsExtractingPalette] = useState(false);

  const slideBgHex = activeSlide.background.startsWith("#")
    ? activeSlide.background
    : "#0f172a";

  const slideDocumentColors = useMemo(() => {
    const set = new Set<string>();
    if (activeSlide.background && activeSlide.background.startsWith("#")) {
      set.add(activeSlide.background);
    }
    activeSlide.elements?.forEach((el) => {
      if (el.fill && el.fill.startsWith("#") && el.fill !== "transparent") set.add(el.fill);
      if (el.color && el.color.startsWith("#")) set.add(el.color);
      if (el.stroke && el.stroke.startsWith("#")) set.add(el.stroke);
    });
    return Array.from(set);
  }, [activeSlide]);

  const textTypes = new Set([
    "heading",
    "text",
    "quote",
    "button",
    "card",
    "rect",
    "badge-shape",
    "table",
    "code-snippet",
    "timeline-item",
    "testimonial-card",
    "pricing-card",
    "metric-card",
    "chat-bubble",
    "countdown-timer",
    "cart-preview",
    "newsletter-box",
    "trust-badges",
    "feature-checklist",
    "crypto-card",
    "kanban-card",
  ]);
  const lowContrastElements = activeSlide.elements.filter((el) => {
    if (el.hidden || !textTypes.has(el.type)) return false;
    const effectiveBg =
      el.fill && el.fill.startsWith("#") && el.fill !== "transparent"
        ? el.fill
        : slideBgHex;
    const textColor =
      el.color && el.color.startsWith("#") ? el.color : "#ffffff";
    const score = evaluateContrast(textColor, effectiveBg);
    return !score.isGood;
  });

  const handleMagicHarmonize = () => {
    let fixedCount = 0;
    const nextElements = activeSlide.elements.map((el) => {
      if (el.hidden || !textTypes.has(el.type)) return el;
      const effectiveBg =
        el.fill && el.fill.startsWith("#") && el.fill !== "transparent"
          ? el.fill
          : slideBgHex;
      const textColor =
        el.color && el.color.startsWith("#") ? el.color : "#ffffff";
      const score = evaluateContrast(textColor, effectiveBg);
      if (!score.isGood) {
        fixedCount++;
        return {
          ...el,
          color:
            score.recommendedColor === "#ffffff" ? "#f8fafc" : "#0f172a",
        };
      }
      return el;
    });

    if (fixedCount > 0) {
      if (onUpdateSlideElements) {
        onUpdateSlideElements(activeSlide.id, nextElements);
      } else {
        onUpdateSlide(activeSlide.id, { elements: nextElements });
      }
      showToast(`Magic Contrast memperbaiki ${fixedCount} elemen!`);
    } else {
      showToast("Seluruh kontras teks sudah optimal (WCAG AA/AAA)!");
    }
  };

  return (
    <div className="space-y-2 pt-2 border-t border-slate-200 dark:border-slate-800">
      <span className="text-[10px] text-slate-500 dark:text-slate-400 uppercase font-semibold flex items-center gap-1.5">
        <Palette className="w-3.5 h-3.5 text-indigo-500 dark:text-indigo-400" />
        <span>{t("inspector.backgroundColor")}</span>
      </span>

      <CanvaColorPicker
        value={
          activeSlide.background.startsWith("#")
            ? activeSlide.background
            : "#090d16"
        }
        onChange={(newBg) =>
          onUpdateSlide(activeSlide.id, { background: newBg })
        }
        documentColors={slideDocumentColors}
        imageColors={extractedPalette?.swatches || []}
        allowTransparent={false}
        label={t("inspector.backgroundColor") || "Warna Latar"}
        showToast={showToast}
      />

      {/* Quick Palette Swatches */}
      <div className="flex items-center flex-wrap gap-2 pt-1">
        {BG_SWATCHES.map((swatch) => (
          <button
            key={swatch.color}
            onClick={() =>
              onUpdateSlide(activeSlide.id, { background: swatch.color })
            }
            title={swatch.name}
            className={`h-7 w-7 rounded-full border border-slate-300 dark:border-white/10 hover:scale-110 transition-transform shadow-md relative ${
              activeSlide.background === swatch.color
                ? "ring-2 ring-indigo-500 ring-offset-2 ring-offset-white dark:ring-offset-slate-900 scale-105"
                : ""
            }`}
            style={{ backgroundColor: swatch.color }}
          />
        ))}
      </div>

      {/* Modern Linear Gradients */}
      <div className="space-y-1.5 pt-2">
        <span className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider block">
          {t("inspector.modernGradients")}
        </span>
        <div className="grid grid-cols-3 gap-1.5">
          {GRADIENT_SWATCHES.map((grad) => (
            <button
              key={grad.name}
              onClick={() =>
                onUpdateSlide(activeSlide.id, { background: grad.bg })
              }
              title={grad.name}
              className={`h-8 rounded-lg border border-slate-700/80 hover:border-indigo-500/80 hover:scale-[1.02] transition-all text-[9px] font-semibold text-white/95 flex items-center justify-center shadow-sm truncate px-1 ${
                activeSlide.background === grad.bg
                  ? "ring-2 ring-indigo-500 border-indigo-400"
                  : ""
              }`}
              style={{ background: grad.bg }}
            >
              {grad.name.split(" ")[0]}
            </button>
          ))}
        </div>

        {/* Live Gradient Angle Controller */}
        {(() => {
          const isGradient = activeSlide.background?.startsWith("linear-gradient");
          if (!isGradient) return null;
          const match = activeSlide.background.match(/linear-gradient\((\d+)deg,\s*(.+)\)/);
          const currentAngle = match ? parseInt(match[1], 10) : 135;
          const currentStops = match ? match[2] : "";
          if (!currentStops) return null;

          return (
            <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2 mt-2">
              <div className="flex items-center justify-between text-[11px] font-medium text-slate-700 dark:text-slate-300">
                <span className="flex items-center gap-1.5">
                  <Compass className="w-3.5 h-3.5 text-indigo-500" />
                  <span>Arah Sudut Gradien</span>
                </span>
                <span className="font-mono text-indigo-600 dark:text-indigo-400 font-bold">{currentAngle}°</span>
              </div>
              <input
                type="range"
                min={0}
                max={360}
                step={15}
                value={currentAngle}
                onChange={(e) => {
                  const deg = parseInt(e.target.value, 10);
                  onUpdateSlide(activeSlide.id, {
                    background: `linear-gradient(${deg}deg, ${currentStops})`,
                  });
                }}
                className="w-full accent-indigo-600 h-1.5 bg-slate-200 dark:bg-slate-800 rounded-lg cursor-pointer"
              />
              <div className="grid grid-cols-4 gap-1 pt-0.5">
                {[0, 90, 135, 180].map((deg) => (
                  <button
                    key={deg}
                    type="button"
                    onClick={() => {
                      onUpdateSlide(activeSlide.id, {
                        background: `linear-gradient(${deg}deg, ${currentStops})`,
                      });
                    }}
                    className={`py-1 rounded text-[10px] font-mono border transition-all ${
                      currentAngle === deg
                        ? "bg-indigo-600 text-white border-indigo-600 font-bold"
                        : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                    }`}
                  >
                    {deg}°
                  </button>
                ))}
              </div>
            </div>
          );
        })()}
      </div>

      {/* Tema Palet Harmonis Slide (1-Klik) */}
      <div className="space-y-2 pt-2 border-t border-slate-800">
        <div className="flex items-center justify-between">
          <span className="text-[10px] text-slate-400 uppercase font-semibold block">
            {t("inspector.harmonicThemes")}
          </span>
          <span className="text-[9px] text-indigo-400 font-mono font-medium">
            {t("inspector.autoTheming")}
          </span>
        </div>
        <div className="grid grid-cols-2 gap-1.5">
          {HARMONIC_THEMES.map((theme) => (
            <button
              key={theme.name}
              onClick={() => {
                if (onApplySlideTheme) {
                  onApplySlideTheme(theme);
                } else {
                  onUpdateSlide(activeSlide.id, {
                    background: theme.background,
                  });
                }
              }}
              title={`${t("inspector.harmonicThemes")}: ${theme.name}`}
              className="p-2 rounded-lg bg-slate-950 border border-slate-800 hover:border-indigo-500 hover:scale-[1.02] flex items-center gap-2 group transition-all text-left shadow-sm"
            >
              <span
                className="w-3 h-3 rounded-full shrink-0 shadow"
                style={{ backgroundColor: theme.dot }}
              />
              <div className="truncate">
                <div className="text-[10px] font-bold text-slate-200 group-hover:text-white truncate">
                  {theme.name}
                </div>
                <div className="text-[9px] text-slate-500 truncate">
                  {t("inspector.harmonicThemes")}
                </div>
              </div>
            </button>
          ))}
        </div>
        {onInvertSlideTheme && (
          <button
            onClick={onInvertSlideTheme}
            title={t("inspector.invertTheme")}
            className="w-full mt-2 py-1.5 px-3 rounded-lg border border-slate-700 hover:border-indigo-500/60 bg-slate-900/60 hover:bg-indigo-950/20 text-slate-300 hover:text-white text-xs flex items-center justify-center gap-2 transition-colors active:scale-98"
          >
            <SunMoon className="w-3.5 h-3.5 text-amber-400" />
            <span>{t("inspector.invertTheme")}</span>
          </button>
        )}

        {/* 1-Click Magic Contrast & Readability Harmonizer */}
        <div className="p-2.5 rounded-xl bg-slate-950/80 border border-indigo-500/30 space-y-2 mt-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-indigo-300 flex items-center gap-1.5">
              <Wand2 className="w-3.5 h-3.5 text-indigo-400" />
              <span>{t("inspector.magicContrast")}</span>
            </span>
            <span
              className={`text-[9px] font-mono px-1.5 py-0.5 rounded font-semibold ${
                lowContrastElements.length === 0
                  ? "bg-emerald-500/15 text-emerald-300 border border-emerald-500/30"
                  : "bg-amber-500/20 text-amber-300 border border-amber-500/40"
              }`}
            >
              {lowContrastElements.length === 0
                ? "WCAG Optimal"
                : `${lowContrastElements.length} Fix`}
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
            <button
              type="button"
              onClick={handleMagicHarmonize}
              className="py-1.5 px-2 rounded-lg bg-gradient-to-r from-indigo-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 text-white text-[10px] font-semibold flex items-center justify-center gap-1 shadow-xs transition-all"
            >
              <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
              <span>Slide Ini ({lowContrastElements.length})</span>
            </button>
            {onHarmonizeContrastAllSlides && (
              <button
                type="button"
                onClick={() => {
                  const count = onHarmonizeContrastAllSlides();
                  if (count > 0) {
                    showToast(`✓ Berhasil memperbaiki ${count} teks kontras rendah di seluruh dek!`);
                  } else {
                    showToast("✓ Seluruh slide di dek sudah memiliki kontras optimal (WCAG)!");
                  }
                }}
                title="Pindai dan perbaiki kontras seluruh slide dalam dokumen sekaligus"
                className="py-1.5 px-2 rounded-lg bg-slate-900 hover:bg-slate-800 border border-indigo-500/40 hover:border-indigo-400 text-indigo-300 hover:text-white text-[10px] font-semibold flex items-center justify-center gap-1 shadow-xs transition-all"
              >
                <Sparkles className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                <span>Semua Slide (Dek)</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Wallpaper & Gambar Latar Slide */}
      <div className="space-y-2 pt-2 border-t border-slate-800">
        <div className="flex items-center justify-between">
          <span className="text-[10px] text-slate-500 uppercase font-semibold flex items-center gap-1.5">
            <ImageIcon className="w-3.5 h-3.5 text-indigo-400" />
            <span>{t("inspector.wallpaper")}</span>
          </span>
          {activeSlide.wallpaper && (
            <button
              onClick={() =>
                onUpdateSlide(activeSlide.id, { wallpaper: undefined })
              }
              className="text-[9px] text-rose-400 hover:underline"
            >
              {t("inspector.removeWallpaper")}
            </button>
          )}
        </div>

        {/* 4 Wallpaper Preset Thumbnails */}
        <div className="grid grid-cols-2 gap-1.5">
          {WALLPAPER_PRESETS.map((wp) => (
            <button
              key={wp.name}
              onClick={() =>
                onUpdateSlide(activeSlide.id, { wallpaper: wp.url })
              }
              className={`group relative h-12 rounded-lg overflow-hidden border transition-all text-left ${
                activeSlide.wallpaper === wp.url
                  ? "border-indigo-500 ring-2 ring-indigo-500/30"
                  : "border-slate-800 hover:border-slate-700"
              }`}
            >
              <img
                src={wp.url}
                alt={wp.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 to-transparent flex items-end p-1.5">
                <span className="text-[9px] font-semibold text-white/90 truncate">
                  {wp.name}
                </span>
              </div>
            </button>
          ))}
        </div>

        {/* Custom Image URL input and File Upload */}
        <div className="pt-1 flex flex-col gap-1.5">
          <input
            type="text"
            placeholder={t("inspector.wallpaperUrlPlaceholder")}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                const val = e.currentTarget.value.trim();
                if (val) {
                  onUpdateSlide(activeSlide.id, { wallpaper: val });
                  e.currentTarget.value = "";
                }
              }
            }}
            className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-slate-200 outline-none focus:border-indigo-500 text-[11px] font-mono placeholder:text-slate-600"
          />
          <label className="w-full py-1.5 px-2 bg-slate-800/80 hover:bg-slate-800 border border-slate-700/80 rounded-lg text-slate-300 hover:text-white text-[11px] flex items-center justify-center gap-1.5 cursor-pointer transition-colors">
            <Upload className="w-3.5 h-3.5 text-indigo-400" />
            <span>{t("inspector.uploadWallpaper")}</span>
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (!file) return;
                const reader = new FileReader();
                reader.onload = (ev) => {
                  const base64 = ev.target?.result as string;
                  if (base64) {
                    onUpdateSlide(activeSlide.id, { wallpaper: base64 });
                  }
                };
                reader.readAsDataURL(file);
              }}
            />
          </label>
        </div>

        {/* Wallpaper Dimmer / Dark Overlay Tint */}
        {activeSlide.wallpaper && (
          <div className="space-y-1.5 p-2 rounded-xl bg-slate-950/70 border border-slate-800 mt-2">
            <div className="flex items-center justify-between text-[11px]">
              <span className="text-slate-300 font-medium flex items-center gap-1.5">
                <SunMoon className="w-3.5 h-3.5 text-indigo-400" />
                <span>{t("inspector.dimmer")}</span>
              </span>
              <span className="font-mono text-indigo-400 font-bold">
                {Math.round((activeSlide.wallpaperOverlay ?? 0) * 100)}%
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={0.9}
              step={0.05}
              value={activeSlide.wallpaperOverlay ?? 0}
              onChange={(e) =>
                onUpdateSlide(activeSlide.id, {
                  wallpaperOverlay: parseFloat(e.target.value),
                })
              }
              className="w-full accent-indigo-500 h-1.5 bg-slate-800 rounded-lg cursor-pointer"
            />
            <div className="flex items-center justify-between gap-1 pt-0.5">
              {[
                { label: "0%", val: 0, title: "0%" },
                { label: "30%", val: 0.3, title: "30%" },
                { label: "50%", val: 0.5, title: "50%" },
                { label: "75%", val: 0.75, title: "75%" },
              ].map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() =>
                    onUpdateSlide(activeSlide.id, {
                      wallpaperOverlay: preset.val,
                    })
                  }
                  title={preset.title}
                  className={`px-2 py-0.5 rounded text-[10px] font-mono transition-colors ${
                    (activeSlide.wallpaperOverlay ?? 0) === preset.val
                      ? "bg-indigo-600 text-white font-bold"
                      : "bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-800"
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Wallpaper Blur / Glassmorphism Slider */}
        {activeSlide.wallpaper && (
          <div className="space-y-1.5 p-2 rounded-xl bg-slate-950/70 border border-slate-800 mt-2">
            <div className="flex items-center justify-between text-[11px]">
              <span className="text-slate-300 font-medium flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                <span>{t("inspector.blurGlass")}</span>
              </span>
              <span className="font-mono text-cyan-400 font-bold">
                {activeSlide.wallpaperBlur ?? 0}px
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={24}
              step={2}
              value={activeSlide.wallpaperBlur ?? 0}
              onChange={(e) =>
                onUpdateSlide(activeSlide.id, {
                  wallpaperBlur: parseInt(e.target.value, 10),
                })
              }
              className="w-full accent-cyan-500 h-1.5 bg-slate-800 rounded-lg cursor-pointer"
            />
            <div className="flex items-center justify-between gap-1 pt-0.5">
              {[
                { label: "0px", val: 0, title: "0px" },
                { label: "4px", val: 4, title: "4px" },
                { label: "10px", val: 10, title: "10px" },
                { label: "20px", val: 20, title: "20px" },
              ].map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() =>
                    onUpdateSlide(activeSlide.id, {
                      wallpaperBlur: preset.val,
                    })
                  }
                  title={preset.title}
                  className={`px-2 py-0.5 rounded text-[10px] font-mono transition-colors ${
                    (activeSlide.wallpaperBlur ?? 0) === preset.val
                      ? "bg-cyan-600 text-white font-bold"
                      : "bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-800"
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Smart Palette Extractor from Wallpaper Photo */}
        {activeSlide.wallpaper && (
          <div className="space-y-2 p-2.5 rounded-xl bg-slate-950/80 border border-slate-800 mt-2">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold text-slate-300 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
                <span>{t("inspector.extractPalette")}</span>
              </span>
              <button
                type="button"
                onClick={async () => {
                  setIsExtractingPalette(true);
                  try {
                    const pal = await extractPaletteFromImage(
                      activeSlide.wallpaper!,
                    );
                    setExtractedPalette(pal);
                  } finally {
                    setIsExtractingPalette(false);
                  }
                }}
                disabled={isExtractingPalette}
                className="px-2.5 py-1 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white rounded text-[10px] font-semibold transition-colors flex items-center gap-1 shadow-sm active:scale-95"
              >
                <Palette className="w-3 h-3" />
                <span>
                  {isExtractingPalette ? t("inspector.analyzing") : t("inspector.extractPaletteBtn")}
                </span>
              </button>
            </div>

            {extractedPalette && (
              <div className="space-y-2 pt-2 border-t border-slate-800/80">
                <span className="text-[9px] text-slate-400 block font-medium">
                  {t("inspector.dominantColorsHint")}
                </span>
                <div className="flex items-center gap-1.5">
                  {extractedPalette.swatches.map((color, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        onUpdateSlide(activeSlide.id, {
                          background: color,
                        });
                      }}
                      title={`${color}`}
                      className="w-7 h-7 rounded-lg border border-slate-700 cursor-pointer shadow-sm hover:scale-110 hover:ring-2 hover:ring-indigo-400 transition-all shrink-0"
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>

                {onApplySlideTheme && (
                  <button
                    type="button"
                    onClick={() => {
                      onApplySlideTheme({
                        background: extractedPalette.dominantDark,
                        primaryAccent: extractedPalette.primaryAccent,
                        cardFill: extractedPalette.swatches[1] || "#1e293b",
                        textColor: extractedPalette.lightTone,
                      });
                    }}
                    className="w-full py-1.5 bg-slate-800/90 hover:bg-slate-800 border border-slate-700 text-indigo-300 hover:text-white rounded-lg text-[10px] font-semibold flex items-center justify-center gap-1.5 transition-colors shadow-sm"
                  >
                    <Sparkles className="w-3 h-3 text-indigo-400" />
                    <span>{t("inspector.applyPhotoPalette")}</span>
                  </button>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
