import React, { useState, useRef, useEffect, useCallback } from "react";
import { useTranslation } from "../../i18n/PolyglotContext";
import { Pipette, Plus, Check, X, Sparkles, Ban } from "lucide-react";
import { getColorName } from "../../utils/colorNames";
import { soundEffects } from "../../utils/audioEffects";

interface CanvaColorPickerProps {
  value: string; // e.g. '#6366f1', 'transparent', or linear-gradient(...)
  onChange: (color: string) => void;
  documentColors?: string[];
  imageColors?: string[];
  allowTransparent?: boolean;
  label?: string;
  showToast?: (msg: string) => void;
}

// ── Color Conversion Math (HSV <-> HEX) ──────────────────────────────────────
function hexToHsv(hex: string): { h: number; s: number; v: number } {
  let clean = hex.replace("#", "").trim();
  if (clean.length === 3) {
    clean = clean.split("").map((c) => c + c).join("");
  }
  if (clean.length !== 6) {
    return { h: 235, s: 59, v: 95 }; // Default to indigo
  }
  const r = parseInt(clean.slice(0, 2), 16) / 255;
  const g = parseInt(clean.slice(2, 4), 16) / 255;
  const b = parseInt(clean.slice(4, 6), 16) / 255;

  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const d = max - min;
  let h = 0;
  const s = max === 0 ? 0 : d / max;
  const v = max;

  if (max !== min) {
    switch (max) {
      case r:
        h = (g - b) / d + (g < b ? 6 : 0);
        break;
      case g:
        h = (b - r) / d + 2;
        break;
      case b:
        h = (r - g) / d + 4;
        break;
    }
    h /= 6;
  }
  return {
    h: Math.round(h * 360),
    s: Math.round(s * 100),
    v: Math.round(v * 100),
  };
}

function hsvToHex(h: number, s: number, v: number): string {
  const hNorm = ((h % 360) + 360) % 360;
  const sNorm = Math.max(0, Math.min(100, s)) / 100;
  const vNorm = Math.max(0, Math.min(100, v)) / 100;

  const c = vNorm * sNorm;
  const x = c * (1 - Math.abs(((hNorm / 60) % 2) - 1));
  const m = vNorm - c;

  let r = 0,
    g = 0,
    b = 0;
  if (hNorm < 60) {
    r = c;
    g = x;
    b = 0;
  } else if (hNorm < 120) {
    r = x;
    g = c;
    b = 0;
  } else if (hNorm < 180) {
    r = 0;
    g = c;
    b = x;
  } else if (hNorm < 240) {
    r = 0;
    g = x;
    b = c;
  } else if (hNorm < 300) {
    r = x;
    g = 0;
    b = c;
  } else {
    r = c;
    g = 0;
    b = x;
  }

  const toHex = (n: number) => {
    const val = Math.round((n + m) * 255);
    return Math.max(0, Math.min(255, val)).toString(16).padStart(2, "0");
  };

  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

// ── Canva Popular Color Swatches ─────────────────────────────────────────────
const CANVA_NEUTRALS = [
  "#000000",
  "#1e293b",
  "#475569",
  "#94a3b8",
  "#cbd5e1",
  "#f1f5f9",
  "#ffffff",
];

const CANVA_PALETTE = [
  "#ef4444", // Red
  "#f97316", // Orange
  "#f59e0b", // Amber
  "#eab308", // Yellow
  "#84cc16", // Lime
  "#10b981", // Emerald
  "#06b6d4", // Cyan
  "#0284c7", // Sky
  "#3b82f6", // Blue
  "#6366f1", // Indigo
  "#8b5cf6", // Purple
  "#ec4899", // Pink
];

const CANVA_GRADIENTS = [
  "linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)",
  "linear-gradient(135deg, #0284c7 0%, #06b6d4 100%)",
  "linear-gradient(135deg, #047857 0%, #10b981 100%)",
  "linear-gradient(135deg, #be123c 0%, #f97316 100%)",
  "linear-gradient(135deg, #831843 0%, #db2777 100%)",
  "linear-gradient(135deg, #0f172a 0%, #334155 100%)",
];

export interface CanvaSpectrumPickerProps {
  value: string;
  onChange: (hex: string) => void;
  onClose?: () => void;
  showToast?: (msg: string) => void;
  label?: string;
  allowTransparent?: boolean;
}

export const CanvaSpectrumPicker: React.FC<CanvaSpectrumPickerProps> = ({
  value,
  onChange,
  onClose,
  showToast,
  label,
  allowTransparent = false,
}) => {
  const { t } = useTranslation();
  const isTransparent = value === "transparent" || !value;
  const initialHsv = hexToHsv(value?.startsWith("#") ? value : "#6366f1");
  const [hue, setHue] = useState(initialHsv.h);
  const [sat, setSat] = useState(initialHsv.s);
  const [val, setVal] = useState(initialHsv.v);
  const [hexInput, setHexInput] = useState(
    value?.startsWith("#") ? value : "#6366f1"
  );
  const spectrumRef = useRef<HTMLDivElement>(null);
  const isDraggingRef = useRef(false);

  useEffect(() => {
    if (value && value.startsWith("#")) {
      setHexInput(value);
      const hsv = hexToHsv(value);
      setHue(hsv.h);
      setSat(hsv.s);
      setVal(hsv.v);
    }
  }, [value]);

  const handleSpectrumMove = useCallback(
    (e: MouseEvent | React.MouseEvent) => {
      if (!spectrumRef.current) return;
      const rect = spectrumRef.current.getBoundingClientRect();
      const x = Math.max(0, Math.min(rect.width, e.clientX - rect.left));
      const y = Math.max(0, Math.min(rect.height, e.clientY - rect.top));

      const newSat = Math.round((x / rect.width) * 100);
      const newVal = Math.round(100 - (y / rect.height) * 100);

      setSat(newSat);
      setVal(newVal);

      const newHex = hsvToHex(hue, newSat, newVal);
      setHexInput(newHex);
      onChange(newHex);
    },
    [hue, onChange]
  );

  const handleSpectrumMouseDown = (e: React.MouseEvent) => {
    isDraggingRef.current = true;
    handleSpectrumMove(e);

    const onMouseMove = (ev: MouseEvent) => {
      if (isDraggingRef.current) handleSpectrumMove(ev);
    };
    const onMouseUp = () => {
      isDraggingRef.current = false;
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);
  };

  const handleHueChange = (newHue: number) => {
    setHue(newHue);
    const newHex = hsvToHex(newHue, sat, val);
    setHexInput(newHex);
    onChange(newHex);
  };

  const handleHexSubmit = (text: string) => {
    let clean = text.trim();
    if (!clean.startsWith("#")) clean = "#" + clean;
    setHexInput(clean);
    if (/^#[0-9A-Fa-f]{6}$/.test(clean) || /^#[0-9A-Fa-f]{3}$/.test(clean)) {
      onChange(clean);
      const hsv = hexToHsv(clean);
      setHue(hsv.h);
      setSat(hsv.s);
      setVal(hsv.v);
    }
  };

  const handleNativeEyeDropper = async () => {
    if ("EyeDropper" in window) {
      try {
        showToast?.(
          t("inspector.eyedropperActiveToast") ||
            "💡 Arahkan kursor dan klik pada bagian kanvas untuk mengambil warna."
        );
        const eyeDropper = new (window as any).EyeDropper();
        const res = await eyeDropper.open();
        if (res?.sRGBHex) {
          const sampled = res.sRGBHex;
          soundEffects.playClick();
          onChange(sampled);
          setHexInput(sampled);
          const hsv = hexToHsv(sampled);
          setHue(hsv.h);
          setSat(hsv.s);
          setVal(hsv.v);
          showToast?.(
            `${t("inspector.colorSampledToast") || "Warna berhasil diambil"}: ${sampled}`
          );
        }
      } catch {
        // User cancelled sampling
      }
    } else {
      showToast?.("Pipet warna didukung di browser berbasis Chromium.");
    }
  };

  return (
    <div className="w-full bg-slate-50 dark:bg-slate-950 border border-indigo-200 dark:border-indigo-900/60 rounded-xl p-3 space-y-2.5 shadow-sm select-none animate-in fade-in duration-150">
      {/* Header */}
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold text-slate-800 dark:text-slate-100 flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-indigo-500" />
          <span>{label || "Spektrum Warna Kustom"}</span>
        </span>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-700 dark:hover:text-white transition-colors"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* 2D Canvas HSV Saturation / Value Box */}
      <div
        ref={spectrumRef}
        onMouseDown={handleSpectrumMouseDown}
        className="w-full h-28 rounded-lg relative cursor-crosshair overflow-hidden shadow-inner select-none border border-slate-200 dark:border-slate-800"
        style={{ backgroundColor: `hsl(${hue}, 100%, 50%)` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-white to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent" />
        <div
          className="absolute w-3.5 h-3.5 rounded-full border-2 border-white shadow-md pointer-events-none -translate-x-1/2 -translate-y-1/2 ring-1 ring-black/20"
          style={{
            left: `${sat}%`,
            top: `${100 - val}%`,
            backgroundColor: hsvToHex(hue, sat, val),
          }}
        />
      </div>

      {/* Rainbow Hue Slider */}
      <div>
        <input
          type="range"
          min="0"
          max="360"
          value={hue}
          onChange={(e) => handleHueChange(Number(e.target.value))}
          className="w-full h-2.5 rounded-lg appearance-none cursor-pointer"
          style={{
            background:
              "linear-gradient(to right, #ff0000 0%, #ffff00 17%, #00ff00 33%, #00ffff 50%, #0000ff 67%, #ff00ff 83%, #ff0000 100%)",
          }}
        />
      </div>

      {/* Hex Input & Eyedropper & Transparent Button */}
      <div className="flex items-center gap-1.5 pt-0.5">
        <div className="flex-1 flex items-center gap-1.5 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-800 rounded-lg px-2 py-1 focus-within:border-indigo-500 shadow-2xs">
          <span className="text-slate-400 font-mono text-xs">#</span>
          <input
            type="text"
            value={hexInput.replace("#", "")}
            onChange={(e) => handleHexSubmit(e.target.value)}
            placeholder="6366F1"
            maxLength={6}
            className="w-full bg-transparent font-mono text-xs text-slate-900 dark:text-slate-100 uppercase outline-none"
          />
        </div>

        <button
          type="button"
          onClick={handleNativeEyeDropper}
          title="Ambil warna dari layar"
          className="p-1.5 rounded-lg border border-slate-300 dark:border-slate-800 bg-white dark:bg-slate-900 hover:bg-indigo-50 dark:hover:bg-indigo-950/40 text-slate-600 dark:text-slate-300 hover:text-indigo-600 transition-colors shadow-2xs"
        >
          <Pipette className="w-3.5 h-3.5" />
        </button>

        {allowTransparent && (
          <button
            type="button"
            onClick={() => {
              onChange("transparent");
              onClose?.();
            }}
            title="Transparan (Tanpa Warna)"
            className={`px-2 py-1 rounded-lg border text-[10px] font-semibold transition-all flex items-center gap-1 ${
              isTransparent
                ? "bg-rose-50 dark:bg-rose-950/40 border-rose-300 dark:border-rose-800 text-rose-600 dark:text-rose-400"
                : "bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:text-rose-500"
            }`}
          >
            <Ban className="w-3 h-3" />
            <span>Transparan</span>
          </button>
        )}
      </div>
    </div>
  );
};

export const CanvaColorPicker: React.FC<CanvaColorPickerProps> = ({
  value,
  onChange,
  documentColors = [],
  imageColors = [],
  allowTransparent = true,
  label,
  showToast,
}) => {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const [showSpectrum, setShowSpectrum] = useState(false);
  const [hexInput, setHexInput] = useState(value || "#6366f1");

  const isGradient = value && value.includes("gradient");
  const isTransparent = value === "transparent" || !value;

  // HSV State
  const initialHsv = hexToHsv(value?.startsWith("#") ? value : "#6366f1");
  const [hue, setHue] = useState(initialHsv.h);
  const [sat, setSat] = useState(initialHsv.s);
  const [val, setVal] = useState(initialHsv.v);

  const spectrumRef = useRef<HTMLDivElement>(null);
  const isDraggingRef = useRef(false);
  const popoverRef = useRef<HTMLDivElement>(null);
  const [alignRight, setAlignRight] = useState(false);

  // Sync internal hex state when external value changes
  useEffect(() => {
    if (value && value.startsWith("#")) {
      setHexInput(value);
      const hsv = hexToHsv(value);
      setHue(hsv.h);
      setSat(hsv.s);
      setVal(hsv.v);
    }
  }, [value]);

  // Check alignment to prevent clipping on right side of container
  useEffect(() => {
    if (isOpen && popoverRef.current) {
      const rect = popoverRef.current.getBoundingClientRect();
      if (rect.left > 100 || rect.left + 288 > window.innerWidth) {
        setAlignRight(true);
      } else {
        setAlignRight(false);
      }
    }
  }, [isOpen]);

  // Close popover when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        popoverRef.current &&
        !popoverRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  // Handle Drag on 2D Saturation / Value Box
  const handleSpectrumMove = useCallback(
    (e: MouseEvent | React.MouseEvent) => {
      if (!spectrumRef.current) return;
      const rect = spectrumRef.current.getBoundingClientRect();
      const x = Math.max(0, Math.min(rect.width, e.clientX - rect.left));
      const y = Math.max(0, Math.min(rect.height, e.clientY - rect.top));

      const newSat = Math.round((x / rect.width) * 100);
      const newVal = Math.round(100 - (y / rect.height) * 100);

      setSat(newSat);
      setVal(newVal);

      const newHex = hsvToHex(hue, newSat, newVal);
      setHexInput(newHex);
      onChange(newHex);
    },
    [hue, onChange],
  );

  const handleSpectrumMouseDown = (e: React.MouseEvent) => {
    isDraggingRef.current = true;
    handleSpectrumMove(e);

    const onMouseMove = (ev: MouseEvent) => {
      if (isDraggingRef.current) {
        handleSpectrumMove(ev);
      }
    };
    const onMouseUp = () => {
      isDraggingRef.current = false;
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);
  };

  // Handle Hue Slider Change
  const handleHueChange = (newHue: number) => {
    setHue(newHue);
    const newHex = hsvToHex(newHue, sat, val);
    setHexInput(newHex);
    onChange(newHex);
  };

  // Handle Hex Input Text Edit
  const handleHexSubmit = (text: string) => {
    let clean = text.trim();
    if (!clean.startsWith("#")) clean = "#" + clean;
    setHexInput(clean);
    if (/^#[0-9A-Fa-f]{6}$/.test(clean) || /^#[0-9A-Fa-f]{3}$/.test(clean)) {
      onChange(clean);
      const hsv = hexToHsv(clean);
      setHue(hsv.h);
      setSat(hsv.s);
      setVal(hsv.v);
    }
  };

  // Native Browser Eyedropper API
  const handleNativeEyeDropper = async () => {
    if ("EyeDropper" in window) {
      try {
        showToast?.(
          t("inspector.eyedropperActiveToast") ||
            "💡 Arahkan kursor dan klik pada bagian kanvas untuk mengambil warna.",
        );
        const eyeDropper = new (window as any).EyeDropper();
        const res = await eyeDropper.open();
        if (res?.sRGBHex) {
          const sampled = res.sRGBHex;
          onChange(sampled);
          setHexInput(sampled);
          const hsv = hexToHsv(sampled);
          setHue(hsv.h);
          setSat(hsv.s);
          setVal(hsv.v);
          showToast?.(
            `${t("inspector.colorSampledToast") || "Warna berhasil diambil"}: ${sampled}`,
          );
        }
      } catch {
        // User cancelled sampling (e.g. pressed Escape)
      }
    } else {
      showToast?.("Pipet warna didukung di Chrome, Edge, atau Opera.");
    }
  };

  const previewColorName = isTransparent
    ? "Transparan"
    : isGradient
    ? "Gradasi"
    : `${getColorName(value)} (${value})`;

  return (
    <div className="relative" ref={popoverRef}>
      {/* Clickable Swatch Trigger Button (Canva Style) */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        title={label || "Pilih Warna"}
        className={`w-full flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg border transition-all text-left ${
          isOpen
            ? "border-indigo-500 ring-2 ring-indigo-500/20 bg-white dark:bg-slate-900 shadow-sm"
            : "border-slate-300 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 hover:border-slate-400 dark:hover:border-slate-700"
        }`}
      >
        <div className="flex items-center gap-2 truncate">
          {/* Color preview box */}
          <div
            className="w-5 h-5 rounded-md border border-slate-300 dark:border-slate-700 shadow-xs shrink-0"
            style={{
              backgroundColor: isTransparent ? "transparent" : value,
              backgroundImage: isTransparent
                ? "linear-gradient(45deg, #cbd5e1 25%, transparent 25%), linear-gradient(-45deg, #cbd5e1 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #cbd5e1 75%), linear-gradient(-45deg, transparent 75%, #cbd5e1 75%)"
                : isGradient
                ? value
                : undefined,
              backgroundSize: "6px 6px",
            }}
          />
          <span className="text-[11px] font-mono font-medium text-slate-800 dark:text-slate-200 truncate">
            {isTransparent ? "Transparan" : isGradient ? "Gradasi" : value}
          </span>
        </div>
        <span className="text-[10px] text-slate-400">▼</span>
      </button>

      {/* In-Flow Canva-Style Drawer (Pas 100% lebar kontainer, tidak akan pernah terpotong) */}
      {isOpen && (
        <div className="mt-2 w-full bg-white dark:bg-slate-900 rounded-xl shadow-md border border-slate-200 dark:border-slate-800 p-3 space-y-3 text-slate-800 dark:text-slate-200 animate-in fade-in duration-150">
          {/* Header with Title and Close Button */}
          <div className="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-slate-800">
            <span className="text-xs font-bold text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-indigo-500" />
              <span>{label || "Pilih Warna (Canva Style)"}</span>
            </span>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-600 dark:hover:text-white"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Hex Input & Eyedropper & Custom Color Accordion Toggle */}
          <div className="space-y-2">
            <div className="flex items-center gap-1.5">
              <div className="flex-1 flex items-center gap-1.5 bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-lg px-2 py-1 focus-within:border-indigo-500">
                <span className="text-slate-400 font-mono text-xs">#</span>
                <input
                  type="text"
                  value={hexInput.replace("#", "")}
                  onChange={(e) => handleHexSubmit(e.target.value)}
                  placeholder="6366F1"
                  maxLength={6}
                  className="w-full bg-transparent font-mono text-xs text-slate-900 dark:text-slate-100 uppercase outline-none"
                />
              </div>

              {/* Pipet Eyedropper Button */}
              <button
                type="button"
                onClick={handleNativeEyeDropper}
                title="Ambil warna dari layar"
                className="p-1.5 rounded-lg border border-slate-300 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 hover:bg-indigo-50 dark:hover:bg-indigo-950/40 text-slate-600 dark:text-slate-300 hover:text-indigo-600 transition-colors"
              >
                <Pipette className="w-4 h-4" />
              </button>

              {/* Toggle 2D Spectrum Box */}
              <button
                type="button"
                onClick={() => setShowSpectrum(!showSpectrum)}
                title="Sesuaikan saturasi & kecerahan"
                className={`flex items-center gap-1 px-2 py-1.5 rounded-lg border text-[11px] font-semibold transition-all ${
                  showSpectrum
                    ? "bg-indigo-600 text-white border-indigo-500 shadow-xs"
                    : "border-slate-300 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-700 dark:text-slate-300 hover:border-indigo-400"
                }`}
              >
                <Plus className="w-3 h-3" />
                <span>Kustom</span>
              </button>
            </div>

            {/* Expandable 2D Saturation / Value Box + Rainbow Hue Slider */}
            {showSpectrum && (
              <div className="p-2.5 bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800 space-y-2.5 animate-in fade-in duration-100">
                {/* 2D Gradient Spectrum Canvas */}
                <div
                  ref={spectrumRef}
                  onMouseDown={handleSpectrumMouseDown}
                  className="w-full h-32 rounded-lg relative cursor-crosshair overflow-hidden shadow-inner select-none"
                  style={{
                    backgroundColor: `hsl(${hue}, 100%, 50%)`,
                  }}
                >
                  {/* White-to-transparent horizontal gradient */}
                  <div className="absolute inset-0 bg-gradient-to-r from-white to-transparent" />
                  {/* Black-to-transparent vertical gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent" />

                  {/* Movable Cursor Pin */}
                  <div
                    className="absolute w-3.5 h-3.5 rounded-full border-2 border-white shadow-md pointer-events-none -translate-x-1/2 -translate-y-1/2"
                    style={{
                      left: `${sat}%`,
                      top: `${100 - val}%`,
                      backgroundColor: hsvToHex(hue, sat, val),
                    }}
                  />
                </div>

                {/* Rainbow Hue Slider */}
                <div className="space-y-1">
                  <input
                    type="range"
                    min="0"
                    max="360"
                    value={hue}
                    onChange={(e) => handleHueChange(Number(e.target.value))}
                    className="w-full h-3 rounded-lg appearance-none cursor-pointer"
                    style={{
                      background:
                        "linear-gradient(to right, #ff0000 0%, #ffff00 17%, #00ff00 33%, #00ffff 50%, #0000ff 67%, #ff00ff 83%, #ff0000 100%)",
                    }}
                  />
                </div>
              </div>
            )}
          </div>

          {/* Section: Warna dari Gambar/Wallpaper (Canva Photo Colors) */}
          {imageColors && imageColors.length > 0 && (
            <div className="space-y-1.5 pt-1 border-t border-slate-100 dark:border-slate-800">
              <div className="flex items-center justify-between text-[10px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                <span className="flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-amber-500" />
                  <span>Warna dari Gambar</span>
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
                      onChange(c);
                      setHexInput(c);
                    }}
                    title={`Ekstrak gambar: ${c}`}
                    className={`w-5 h-5 rounded-md border transition-all hover:scale-110 shadow-xs relative ${
                      value === c
                        ? "border-amber-500 ring-2 ring-amber-500/40 scale-110"
                        : "border-slate-200 dark:border-slate-700"
                    }`}
                    style={{ backgroundColor: c }}
                  >
                    {value === c && (
                      <Check className="w-3 h-3 text-white absolute inset-0 m-auto drop-shadow-sm" />
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Section: Warna Dokumen (Document Colors) */}
          {documentColors && documentColors.length > 0 && (
            <div className="space-y-1.5 pt-1 border-t border-slate-100 dark:border-slate-800">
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
                      onChange(c);
                      setHexInput(c);
                    }}
                    title={c}
                    className={`w-5 h-5 rounded-md border transition-all hover:scale-110 shadow-xs relative ${
                      value === c
                        ? "border-indigo-500 ring-2 ring-indigo-500/40 scale-110"
                        : "border-slate-200 dark:border-slate-700"
                    }`}
                    style={{ backgroundColor: c }}
                  >
                    {value === c && (
                      <Check className="w-3 h-3 text-white absolute inset-0 m-auto drop-shadow-sm" />
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Section: Warna Standar / Populer (Canva Solid Colors) */}
          <div className="space-y-1.5 pt-1 border-t border-slate-100 dark:border-slate-800">
            <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
              {t("colorPicker.canvaStandardColors") || "Warna Standar Canva"}
            </span>

            {/* Neutrals Row */}
            <div className="flex items-center gap-1.5 flex-wrap">
              {CANVA_NEUTRALS.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => {
                    onChange(c);
                    setHexInput(c);
                  }}
                  title={c}
                  className={`w-5 h-5 rounded-md border transition-all hover:scale-110 shadow-xs relative ${
                    value === c
                      ? "border-indigo-500 ring-2 ring-indigo-500/40 scale-110"
                      : "border-slate-300 dark:border-slate-700"
                  }`}
                  style={{ backgroundColor: c }}
                >
                  {value === c && (
                    <Check
                      className={`w-3 h-3 absolute inset-0 m-auto drop-shadow-sm ${
                        c === "#ffffff" ? "text-slate-900" : "text-white"
                      }`}
                    />
                  )}
                </button>
              ))}
            </div>

            {/* Vibrant Palette Row */}
            <div className="grid grid-cols-6 gap-1.5 pt-1">
              {CANVA_PALETTE.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => {
                    onChange(c);
                    setHexInput(c);
                  }}
                  title={c}
                  className={`h-5 rounded-md border transition-all hover:scale-110 shadow-xs relative ${
                    value === c
                      ? "border-indigo-500 ring-2 ring-indigo-500/40 scale-105"
                      : "border-slate-200 dark:border-slate-700"
                  }`}
                  style={{ backgroundColor: c }}
                >
                  {value === c && (
                    <Check className="w-3 h-3 text-white absolute inset-0 m-auto drop-shadow-sm" />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Section: Gradien Populer */}
          <div className="space-y-1.5 pt-1 border-t border-slate-100 dark:border-slate-800">
            <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
              {t("colorPicker.popularGradients") || "Gradien Populer"}
            </span>
            <div className="grid grid-cols-6 gap-1.5">
              {CANVA_GRADIENTS.map((g, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => onChange(g)}
                  className={`h-5 rounded-md border transition-all hover:scale-110 shadow-xs relative ${
                    value === g
                      ? "border-indigo-500 ring-2 ring-indigo-500/40 scale-105"
                      : "border-slate-200 dark:border-slate-700"
                  }`}
                  style={{ background: g }}
                />
              ))}
            </div>
          </div>

          {/* Section: Transparan (Tanpa Warna) */}
          {allowTransparent && (
            <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
              <button
                type="button"
                onClick={() => {
                  onChange("transparent");
                  setIsOpen(false);
                }}
                className={`w-full flex items-center justify-center gap-2 py-1.5 rounded-lg border text-xs font-semibold transition-all ${
                  isTransparent
                    ? "bg-rose-50 dark:bg-rose-950/40 border-rose-300 dark:border-rose-800 text-rose-600 dark:text-rose-400 shadow-xs font-bold"
                    : "bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:text-rose-500 hover:border-rose-300"
                }`}
              >
                <Ban className="w-3.5 h-3.5" />
                <span>{t("colorPicker.transparentNoColor") || "Transparan (Tanpa Warna)"}</span>
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
