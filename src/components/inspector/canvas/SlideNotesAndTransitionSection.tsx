import React, { useState } from "react";
import { useTranslation } from "../../../i18n/PolyglotContext";
import { StickyNote, Sparkles, LogIn, LogOut, Play, Square, Zap, CopyCheck, Clock, Layers } from "lucide-react";
import { Slide, SlideTransitionIn, SlideTransitionOut, DesignElement } from "../../../types";
import {
  TRANSITION_IN_OPTIONS,
  TRANSITION_OUT_OPTIONS,
  SCENARIO_PRESETS,
  getTransitionInClass,
  getTransitionOutClass,
  resolveSlideTransitions,
  getStaggeredElements,
} from "../../../utils/slideTransitionUtils";

interface SlideNotesAndTransitionSectionProps {
  activeSlide: Slide;
  onUpdateSlide: (slideId: string, updates: Partial<Slide>) => void;
  onApplyToAllSlides?: (updates: Partial<Slide>) => void;
  onUpdateSlideElements?: (slideId: string, elements: DesignElement[]) => void;
}

export const SlideNotesAndTransitionSection: React.FC<SlideNotesAndTransitionSectionProps> = ({
  activeSlide,
  onUpdateSlide,
  onApplyToAllSlides,
  onUpdateSlideElements,
}) => {
  const { t } = useTranslation();
  const [testingMode, setTestingMode] = useState<"none" | "in" | "out" | "full">("none");

  const notesText = (activeSlide.notes || "").trim();
  const words = notesText ? notesText.split(/\s+/).filter(Boolean).length : 0;
  const totalSec = Math.ceil((words / 130) * 60);
  const durationStr =
    totalSec < 60
      ? `${totalSec}d`
      : `${Math.floor(totalSec / 60)}m ${totalSec % 60}d`;

  const { effectiveIn, effectiveOut, inDuration, outDuration } = resolveSlideTransitions(activeSlide);

  // Play animation preview directly on the artboard
  const triggerArtboardAnimation = (animType: "in" | "out" | "full") => {
    const artboard = document.getElementById(`artboard-${activeSlide.id}`);
    if (!artboard) return;

    setTestingMode(animType);

    // Clean up any lingering animation classes
    const allAnimClasses = [
      "df-trans-fade-in",
      "df-trans-slide-right-in",
      "df-trans-slide-left-in",
      "df-trans-slide-up-in",
      "df-trans-slide-vertical",
      "df-trans-slide-down-in",
      "df-trans-zoom-in",
      "df-trans-flip-cube-in",
      "df-trans-flip-cube",
      "df-trans-blur-fade-in",
      "df-trans-blur-fade",
      "df-trans-fade-out",
      "df-trans-slide-left-out",
      "df-trans-slide-right-out",
      "df-trans-slide-up-out",
      "df-trans-slide-down-out",
      "df-trans-zoom-out",
      "df-trans-flip-cube-out",
      "df-trans-blur-fade-out",
      "animate-in",
      "fade-in",
      "zoom-in-90",
    ];

    artboard.classList.remove(...allAnimClasses);
    artboard.style.removeProperty("--df-trans-in-dur");
    artboard.style.removeProperty("--df-trans-out-dur");
    void artboard.offsetWidth; // force reflow

    if (animType === "in") {
      const inCls = getTransitionInClass(effectiveIn);
      if (inCls) {
        artboard.style.setProperty("--df-trans-in-dur", `${inDuration}s`);
        artboard.classList.add(inCls);
        setTimeout(() => {
          artboard.classList.remove(inCls);
          setTestingMode("none");
        }, inDuration * 1000 + 100);
      } else {
        setTestingMode("none");
      }
    } else if (animType === "out") {
      const outCls = getTransitionOutClass(effectiveOut);
      if (outCls) {
        artboard.style.setProperty("--df-trans-out-dur", `${outDuration}s`);
        artboard.classList.add(outCls);
        setTimeout(() => {
          artboard.classList.remove(outCls);
          setTestingMode("none");
        }, outDuration * 1000 + 100);
      } else {
        setTestingMode("none");
      }
    } else if (animType === "full") {
      const inCls = getTransitionInClass(effectiveIn);
      const outCls = getTransitionOutClass(effectiveOut);

      if (inCls) {
        artboard.style.setProperty("--df-trans-in-dur", `${inDuration}s`);
        artboard.classList.add(inCls);
      }

      const pauseTime = inCls ? inDuration * 1000 + 400 : 400;

      setTimeout(() => {
        if (inCls) artboard.classList.remove(inCls);
        if (outCls) {
          artboard.style.setProperty("--df-trans-out-dur", `${outDuration}s`);
          artboard.classList.add(outCls);
          setTimeout(() => {
            artboard.classList.remove(outCls);
            setTestingMode("none");
          }, outDuration * 1000 + 100);
        } else {
          setTestingMode("none");
        }
      }, pauseTime);
    }
  };

  const handleApplyPreset = (preset: typeof SCENARIO_PRESETS[0]) => {
    onUpdateSlide(activeSlide.id, {
      transitionIn: preset.transitionIn,
      transitionOut: preset.transitionOut,
      transition: preset.transitionIn,
      transitionInDuration: preset.inDuration,
      transitionOutDuration: preset.outDuration,
      transitionDuration: preset.inDuration,
    });
  };

  const handleApplyAll = () => {
    if (!onApplyToAllSlides) return;
    onApplyToAllSlides({
      transitionIn: effectiveIn,
      transitionOut: effectiveOut,
      transition: effectiveIn,
      transitionInDuration: inDuration,
      transitionOutDuration: outDuration,
      transitionDuration: inDuration,
    });
  };

  return (
    <>
      {/* Catatan Pembicara (Speaker Notes) with Pacing Estimator */}
      <div className="space-y-1.5 pt-2 border-t border-slate-200 dark:border-slate-800">
        <div className="flex items-center justify-between">
          <span className="text-[10px] text-slate-500 dark:text-slate-400 uppercase font-semibold flex items-center gap-1.5">
            <StickyNote className="w-3.5 h-3.5 text-amber-500 dark:text-amber-400" />
            <span>{t("inspector.speakerNotes") || "Catatan Pembicara"}</span>
          </span>
          {words > 0 && (
            <span
              title={t("inspector.speechPacingTooltip")}
              className="text-[9px] font-mono text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-500/10 px-1.5 py-0.5 rounded border border-indigo-200 dark:border-indigo-500/20"
            >
              {words} kata • ~{durationStr}
            </span>
          )}
        </div>
        <textarea
          rows={3}
          value={activeSlide.notes || ""}
          onChange={(e) =>
            onUpdateSlide(activeSlide.id, { notes: e.target.value })
          }
          placeholder={t("inspector.speakerNotesPlaceholder") || "Tulis catatan presentasi untuk slide ini..."}
          className="w-full bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg p-2 text-slate-900 dark:text-slate-200 placeholder:text-slate-400 outline-none focus:border-indigo-500 text-xs leading-relaxed"
        />
      </div>

      {/* ── EFISIENSI & FLEKSIBILITAS TRANSISI SLIDE (MASUK & KELUAR) ── */}
      <div className="space-y-3 pt-3 border-t border-slate-200 dark:border-slate-800">
        <div className="flex items-center justify-between">
          <span className="text-[10px] text-slate-500 dark:text-slate-400 uppercase font-semibold flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-indigo-500 dark:text-indigo-400" />
            <span>{t("inspector.slideTransition") || "Transisi Slide Presentasi"}</span>
          </span>

          {onApplyToAllSlides && (
            <button
              type="button"
              onClick={handleApplyAll}
              title="Terapkan transisi slide ini ke seluruh slide di deck presentasi"
              className="text-[9px] font-semibold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 flex items-center gap-1 bg-indigo-50 dark:bg-indigo-950/40 px-1.5 py-0.5 rounded border border-indigo-200 dark:border-indigo-800/60 transition-colors"
            >
              <CopyCheck className="w-3 h-3" />
              <span>Semua Slide</span>
            </button>
          )}
        </div>

        {/* 1. TRANSISI MASUK (ENTRANCE / IN) */}
        <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800/80 space-y-2">
          <div className="flex items-center justify-between text-[11px] font-semibold text-slate-700 dark:text-slate-300">
            <span className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400">
              <LogIn className="w-3.5 h-3.5" />
              <span>Transisi Masuk (Entrance)</span>
            </span>
            <span className="text-[10px] font-mono text-slate-400">
              {inDuration}s
            </span>
          </div>

          <select
            value={effectiveIn}
            onChange={(e) => {
              const val = e.target.value as SlideTransitionIn;
              onUpdateSlide(activeSlide.id, {
                transitionIn: val,
                transition: val, // keep legacy in sync
              });
            }}
            className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg px-2 py-1.5 text-slate-900 dark:text-slate-100 outline-none focus:border-indigo-500 text-xs transition-colors"
          >
            {TRANSITION_IN_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>

          {effectiveIn !== "none" && (
            <div className="flex items-center justify-between gap-2 pt-1 text-[10px]">
              <span className="text-slate-500 flex items-center gap-1">
                <Clock className="w-3 h-3" /> Durasi Masuk:
              </span>
              <div className="flex items-center gap-1">
                {[0.2, 0.35, 0.5, 0.8].map((dur) => (
                  <button
                    key={dur}
                    type="button"
                    onClick={() =>
                      onUpdateSlide(activeSlide.id, {
                        transitionInDuration: dur,
                        transitionDuration: dur,
                      })
                    }
                    className={`px-1.5 py-0.5 rounded text-[10px] font-mono transition-colors ${
                      inDuration === dur
                        ? "bg-emerald-600 text-white font-bold"
                        : "bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                    }`}
                  >
                    {dur}s
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* 2. TRANSISI KELUAR (EXIT / OUT) */}
        <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800/80 space-y-2">
          <div className="flex items-center justify-between text-[11px] font-semibold text-slate-700 dark:text-slate-300">
            <span className="flex items-center gap-1.5 text-rose-600 dark:text-rose-400">
              <LogOut className="w-3.5 h-3.5" />
              <span>Transisi Keluar (Exit)</span>
            </span>
            <span className="text-[10px] font-mono text-slate-400">
              {outDuration}s
            </span>
          </div>

          <select
            value={effectiveOut}
            onChange={(e) => {
              const val = e.target.value as SlideTransitionOut;
              onUpdateSlide(activeSlide.id, {
                transitionOut: val,
              });
            }}
            className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg px-2 py-1.5 text-slate-900 dark:text-slate-100 outline-none focus:border-indigo-500 text-xs transition-colors"
          >
            {TRANSITION_OUT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>

          {effectiveOut !== "none" && (
            <div className="flex items-center justify-between gap-2 pt-1 text-[10px]">
              <span className="text-slate-500 flex items-center gap-1">
                <Clock className="w-3 h-3" /> Durasi Keluar:
              </span>
              <div className="flex items-center gap-1">
                {[0.2, 0.3, 0.5, 0.7].map((dur) => (
                  <button
                    key={dur}
                    type="button"
                    onClick={() =>
                      onUpdateSlide(activeSlide.id, {
                        transitionOutDuration: dur,
                      })
                    }
                    className={`px-1.5 py-0.5 rounded text-[10px] font-mono transition-colors ${
                      outDuration === dur
                        ? "bg-rose-600 text-white font-bold"
                        : "bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                    }`}
                  >
                    {dur}s
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* 3. TOMBOL TES INTERAKTIF DI CANVAS */}
        <div className="space-y-1">
          <div className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 uppercase">
            Pratinjau Animasi di Kanvas:
          </div>
          <div className="grid grid-cols-3 gap-1">
            <button
              type="button"
              disabled={testingMode !== "none"}
              onClick={() => triggerArtboardAnimation("in")}
              title="Uji coba animasi transisi masuk pada kanvas slide ini"
              className={`py-1.5 px-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-1 transition-all ${
                testingMode === "in"
                  ? "bg-emerald-600 text-white shadow-xs"
                  : "bg-slate-100 dark:bg-slate-800/80 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 text-slate-700 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 border border-slate-200 dark:border-slate-800"
              }`}
            >
              <Play className="w-3 h-3 fill-current" />
              <span>Masuk</span>
            </button>

            <button
              type="button"
              disabled={testingMode !== "none"}
              onClick={() => triggerArtboardAnimation("out")}
              title="Uji coba animasi transisi keluar pada kanvas slide ini"
              className={`py-1.5 px-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-1 transition-all ${
                testingMode === "out"
                  ? "bg-rose-600 text-white shadow-xs"
                  : "bg-slate-100 dark:bg-slate-800/80 hover:bg-rose-50 dark:hover:bg-rose-950/40 text-slate-700 dark:text-slate-300 hover:text-rose-600 dark:hover:text-rose-400 border border-slate-200 dark:border-slate-800"
              }`}
            >
              <Square className="w-3 h-3 fill-current" />
              <span>Keluar</span>
            </button>

            <button
              type="button"
              disabled={testingMode !== "none"}
              onClick={() => triggerArtboardAnimation("full")}
              title="Uji coba rangkaian lengkap: Masuk ➜ Jeda ➜ Keluar"
              className={`py-1.5 px-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-1 transition-all ${
                testingMode === "full"
                  ? "bg-indigo-600 text-white shadow-xs"
                  : "bg-indigo-50 dark:bg-indigo-950/40 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-800/60"
              }`}
            >
              <Zap className="w-3 h-3" />
              <span>Penuh</span>
            </button>
          </div>
        </div>

        {/* 4. PRESET SKENARIO POPULER */}
        <div className="space-y-1.5 pt-1">
          <div className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 uppercase">
            Preset Skenario Populer:
          </div>
          <div className="grid grid-cols-1 gap-1">
            {SCENARIO_PRESETS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => handleApplyPreset(preset)}
                className="w-full text-left p-1.5 rounded-lg bg-white dark:bg-slate-900 hover:bg-indigo-50 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 hover:border-indigo-300 dark:hover:border-indigo-500/50 transition-all flex items-center justify-between text-[11px] group"
              >
                <div className="truncate pr-2">
                  <div className="font-semibold text-slate-800 dark:text-slate-200 group-hover:text-indigo-600 dark:group-hover:text-white truncate">
                    {preset.name}
                  </div>
                  <div className="text-[10px] text-slate-400 truncate">
                    {preset.description}
                  </div>
                </div>
                <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 shrink-0">
                  {preset.badge}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* 5. ANIMASI ELEMEN BERTAHAP (STAGGERED ENTRANCE) */}
        <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800/80 space-y-2">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-indigo-600 dark:text-indigo-400 text-[11px] font-semibold">
              <Layers className="w-3.5 h-3.5" />
              <span>Animasi Elemen Bertahap</span>
            </span>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={activeSlide.staggerAnimation || false}
                onChange={(e) =>
                  onUpdateSlide(activeSlide.id, {
                    staggerAnimation: e.target.checked,
                  })
                }
                className="sr-only peer"
              />
              <div className="w-7 h-4 bg-slate-300 peer-focus:outline-none rounded-full peer dark:bg-slate-800 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-3 after:w-3 after:transition-all peer-checked:bg-indigo-600" />
            </label>
          </div>

          <div className="text-[10px] text-slate-500 dark:text-slate-400">
            {activeSlide.staggerAnimation
              ? "Elemen slide akan muncul satu per satu secara berurutan saat presentasi dimulai."
              : "Aktifkan agar elemen tidak muncul serentak (barengan), melainkan bertahap satu per satu."}
          </div>

          {activeSlide.staggerAnimation && (
            <div className="space-y-2 pt-1 border-t border-slate-200/60 dark:border-slate-800/60">
              {/* Urutan Bertahap */}
              <div className="flex items-center justify-between text-[10px]">
                <span className="text-slate-500">Arah Urutan:</span>
                <select
                  value={activeSlide.staggerOrder || "top-down"}
                  onChange={(e) =>
                    onUpdateSlide(activeSlide.id, {
                      staggerOrder: e.target.value as any,
                    })
                  }
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded px-1.5 py-0.5 text-slate-900 dark:text-slate-200 text-[10px] outline-none"
                >
                  <option value="top-down">Atas ke Bawah ⬇</option>
                  <option value="left-right">Kiri ke Kanan ➜</option>
                  <option value="layer">Urutan Layer (Z-Index)</option>
                </select>
              </div>

              {/* Jeda Antar Elemen */}
              <div className="flex items-center justify-between text-[10px]">
                <span className="text-slate-500">Jeda Antar Elemen:</span>
                <div className="flex items-center gap-1">
                  {[0.1, 0.15, 0.2, 0.3].map((delay) => (
                    <button
                      key={delay}
                      type="button"
                      onClick={() =>
                        onUpdateSlide(activeSlide.id, {
                          staggerDelay: delay,
                        })
                      }
                      className={`px-1.5 py-0.5 rounded text-[10px] font-mono transition-colors ${
                        (activeSlide.staggerDelay || 0.15) === delay
                          ? "bg-indigo-600 text-white font-bold"
                          : "bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                      }`}
                    >
                      {delay}s
                    </button>
                  ))}
                </div>
              </div>

              {/* Tombol Terapkan ke Elemen Langsung */}
              {onUpdateSlideElements && (
                <button
                  type="button"
                  onClick={() => {
                    const staggered = getStaggeredElements(
                      activeSlide.elements,
                      activeSlide.staggerOrder || "top-down",
                      activeSlide.staggerDelay || 0.15
                    );
                    onUpdateSlideElements(activeSlide.id, staggered);
                  }}
                  title="Simpan nilai delay bertahap ke masing-masing elemen agar bisa diatur individual"
                  className="w-full py-1 px-2 rounded-lg bg-indigo-50 dark:bg-indigo-950/40 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 border border-indigo-200 dark:border-indigo-800/60 text-indigo-600 dark:text-indigo-300 text-[10px] font-semibold flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Sparkles className="w-3 h-3" />
                  <span>Terapkan Delay ke Elemen Slide</span>
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </>
  );
};
