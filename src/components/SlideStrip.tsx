import React, { useState } from "react";
import { useTranslation } from "../i18n/PolyglotContext";
import { Slide, SlideTransitionIn } from "../types";
import { getSlideBackground } from "../utils/slideStyle";
import { ElementRenderer } from "./ElementRenderer";
import {
  Plus,
  Copy,
  Trash2,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  LayoutGrid,
  FileText,
  ChevronDown,
  ChevronUp,
  Sparkles,
  Check,
} from "lucide-react";

// Thumbnail viewport bounds (in CSS px) used to cull elements that are clipped
// out of the small SlideStrip thumbnail. Keep in sync with the thumbnail
// container's h-12 (height) and the w-36 card (width upper bound).
const THUMB_VIEW_H = 48;
const THUMB_VIEW_W = 144;

interface SlideStripProps {
  slides: Slide[];
  activeSlideId: string;
  onSelectSlide: (slideId: string) => void;
  onAddSlide: () => void;
  onAddSlideAfter?: (slideId: string) => void;
  onDuplicateSlide: (slideId: string) => void;
  onDeleteSlide: (slideId: string) => void;
  onReorderSlide: (
    slideId: string,
    direction: "left" | "right" | "start" | "end",
  ) => void;
  onMoveSlideToIndex?: (slideId: string, targetIndex: number) => void;
  onMoveMultipleSlidesToIndex?: (slideIds: string[], targetIndex: number) => void;
  onUpdateSlideTransition?: (
    slideId: string,
    transitionIn: SlideTransitionIn,
    applyToAll?: boolean,
  ) => void;
  onUpdateSlideTitle?: (slideId: string, newTitle: string) => void;
  onOpenSlideSorter?: () => void;
  onGenerateAgendaSlide?: () => void;
  onDeleteMultipleSlides?: (slideIds: string[]) => void;
  onDuplicateMultipleSlides?: (slideIds: string[]) => void;
}

export const SlideStrip: React.FC<SlideStripProps> = ({
  slides,
  activeSlideId,
  onSelectSlide,
  onAddSlide,
  onAddSlideAfter,
  onDuplicateSlide,
  onDeleteSlide,
  onReorderSlide,
  onMoveSlideToIndex,
  onMoveMultipleSlidesToIndex,
  onUpdateSlideTransition,
  onUpdateSlideTitle,
  onOpenSlideSorter,
  onGenerateAgendaSlide,
  onDeleteMultipleSlides,
  onDuplicateMultipleSlides,
}) => {
  const { t } = useTranslation();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [editingSlideId, setEditingSlideId] = useState<string | null>(null);
  const [tempTitle, setTempTitle] = useState("");
  const [draggedSlideId, setDraggedSlideId] = useState<string | null>(null);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);
  const [selectedSlideIds, setSelectedSlideIds] = useState<string[]>([]);
  const [transitionPopoverSlideId, setTransitionPopoverSlideId] = useState<string | null>(null);
  const [applyToAllTransitions, setApplyToAllTransitions] = useState(false);

  const QUICK_TRANSITIONS: { id: SlideTransitionIn; label: string; icon: string }[] = [
    { id: "none", label: "Tanpa Efek (Cut)", icon: "○" },
    { id: "fade", label: "Fade Lembut", icon: "✦" },
    { id: "slide-left", label: "Slide dari Kanan", icon: "←" },
    { id: "slide-right", label: "Slide dari Kiri", icon: "→" },
    { id: "slide-up", label: "Slide dari Bawah", icon: "↑" },
    { id: "zoom", label: "Zoom In", icon: "⊕" },
    { id: "flip-cube", label: "Balik 3D (Cube)", icon: "↻" },
  ];

  const activeIndex = slides.findIndex((s) => s.id === activeSlideId);
  const activeSlide = slides[activeIndex] || slides[0];

  // Close transition popover when clicking anywhere else
  React.useEffect(() => {
    const handleGlobalClick = () => {
      setTransitionPopoverSlideId(null);
    };
    if (transitionPopoverSlideId) {
      window.addEventListener("click", handleGlobalClick);
    }
    return () => window.removeEventListener("click", handleGlobalClick);
  }, [transitionPopoverSlideId]);

  // If collapsed, show a sleek mini status bar
  // Escape to clear multi-selection
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && selectedSlideIds.length > 0) {
        setSelectedSlideIds([]);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedSlideIds.length]);

  if (isCollapsed) {
    return (
      <div className="h-9 bg-slate-950/90 border-t border-slate-800/80 px-3 sm:px-4 flex items-center justify-between select-none shrink-0 z-10 backdrop-blur-md">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsCollapsed(false)}
            title={t("slideStrip.expand")}
            className="p-1 hover:bg-slate-800 text-slate-400 hover:text-white rounded-lg flex items-center gap-1 text-xs transition-colors"
          >
            <ChevronUp className="w-3.5 h-3.5 text-indigo-400" />
            <span className="font-semibold text-slate-300 hidden sm:inline">
              Slide
            </span>
          </button>
          <span className="text-[11px] font-mono text-indigo-400 font-semibold px-2 py-0.5 rounded bg-indigo-500/10 border border-indigo-500/20">
            {activeIndex + 1} / {slides.length}
          </span>
          <span className="text-xs text-slate-300 font-medium truncate max-w-[180px] sm:max-w-xs">
            {activeSlide?.title}
          </span>
        </div>

        <div className="flex items-center gap-1">
          <button
            onClick={() => {
              if (activeIndex > 0) onSelectSlide(slides[activeIndex - 1].id);
            }}
            disabled={activeIndex === 0}
            title={t("slideStrip.prevSlide")}
            className="p-1 hover:bg-slate-800 disabled:opacity-30 text-slate-400 hover:text-white rounded-lg"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => {
              if (activeIndex < slides.length - 1)
                onSelectSlide(slides[activeIndex + 1].id);
            }}
            disabled={activeIndex === slides.length - 1}
            title={t("slideStrip.nextSlide")}
            className="p-1 hover:bg-slate-800 disabled:opacity-30 text-slate-400 hover:text-white rounded-lg"
          >
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
          <div className="h-3 w-[1px] bg-slate-800 mx-1" />
          <button
            onClick={onAddSlide}
            title={t("slideStrip.addSlide")}
            className="px-2 py-0.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-[11px] font-medium flex items-center gap-1"
          >
            <Plus className="w-3 h-3 text-indigo-400" />
            <span className="hidden sm:inline">{t("slideStrip.add")}</span>
          </button>
          {onOpenSlideSorter && (
            <button
              onClick={onOpenSlideSorter}
              title={t("slideStrip.openSorter")}
              className="p-1 hover:bg-slate-800 text-slate-400 hover:text-white rounded-lg"
            >
              <LayoutGrid className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="h-32 bg-slate-50/90 dark:bg-slate-950/90 border-t border-slate-200 dark:border-slate-800/80 px-3 sm:px-4 py-2 flex items-center gap-2.5 overflow-x-auto select-none shrink-0 z-10 backdrop-blur-md relative group/strip transition-all">
      {selectedSlideIds.length > 0 && (
        <div className="absolute bottom-full left-0 right-0 mb-1 mx-2 p-2 bg-cyan-950 border border-cyan-500/50 rounded-xl flex items-center justify-between gap-2 text-xs shadow-lg z-20">
          <span className="text-cyan-300 font-semibold">
            {selectedSlideIds.length} {t("slideStrip.selectedSlides")}
          </span>
          <div className="flex items-center gap-1">
            <button
              onClick={() => {
                if (onDuplicateMultipleSlides) {
                  onDuplicateMultipleSlides(selectedSlideIds);
                } else {
                  selectedSlideIds.forEach((id) => onDuplicateSlide(id));
                }
                setSelectedSlideIds([]);
              }}
              className="px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 font-medium transition-colors"
            >
              {t("common.duplicate")}
            </button>
            <button
              onClick={() => {
                if (onDeleteMultipleSlides) {
                  onDeleteMultipleSlides(selectedSlideIds);
                } else {
                  selectedSlideIds.forEach((id) => onDeleteSlide(id));
                }
                setSelectedSlideIds([]);
              }}
              className="px-2 py-1 rounded bg-rose-900/60 hover:bg-rose-800 text-rose-300 font-medium transition-colors"
            >
              {t("common.delete")}
            </button>
            <button
              onClick={() => setSelectedSlideIds([])}
              title="Batal seleksi ganda (Esc)"
              className="px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white font-medium transition-colors flex items-center gap-1"
            >
              <span>✕</span>
              <span className="hidden sm:inline text-[11px]">Batal (Esc)</span>
            </button>
          </div>
        </div>
      )}
      {slides.map((slide, index) => {
        const isActive = index === (activeIndex !== -1 ? activeIndex : 0);
        const isMultiSelected = selectedSlideIds.includes(slide.id);
        const slideW = slide.width || 1920;
        const slideH = slide.height || 1080;
        const cardInnerW = 146;
        const thumbBoxH = 68;
        const scaleFactor = Math.min(cardInnerW / slideW, thumbBoxH / slideH);
        const scaledW = Math.round(slideW * scaleFactor);
        const scaledH = Math.round(slideH * scaleFactor);
        const offsetX = Math.max(0, Math.round((cardInnerW - scaledW) / 2));
        const offsetY = Math.max(0, Math.round((thumbBoxH - scaledH) / 2));

        // Transition detection & human-readable labels
        const hasTransition = Boolean(
          (slide.transitionIn && slide.transitionIn !== "none") ||
          (slide.transitionOut && slide.transitionOut !== "none") ||
          (slide.transition && slide.transition !== "none")
        );
        const rawTransIn = slide.transitionIn || slide.transition || "none";
        const rawTransOut = slide.transitionOut || "none";
        const transInLabel =
          rawTransIn !== "none"
            ? rawTransIn
                .split("-")
                .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
                .join(" ")
            : "";
        const transOutLabel =
          rawTransOut !== "none"
            ? rawTransOut
                .split("-")
                .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
                .join(" ")
            : "";

        const transitionTooltip = hasTransition
          ? `Transisi Aktif: Masuk [${transInLabel || "Aktif"}]${
              transOutLabel ? `, Keluar [${transOutLabel}]` : ""
            }`
          : "Slide ini belum memiliki efek transisi";

        return (
          <div
            key={slide.id}
            draggable={!editingSlideId}
            onDragStart={(e) => {
              e.dataTransfer.setData("text/plain", slide.id);
              setDraggedSlideId(slide.id);
            }}
            onDragEnd={() => {
              setDraggedSlideId(null);
              setDragOverIndex(null);
            }}
            onDragOver={(e) => {
              e.preventDefault();
              if (dragOverIndex !== index) {
                setDragOverIndex(index);
              }
            }}
            onDragLeave={() => {
              if (dragOverIndex === index) {
                setDragOverIndex(null);
              }
            }}
            onDrop={(e) => {
              e.preventDefault();
              const sourceId =
                e.dataTransfer.getData("text/plain") || draggedSlideId;
              if (sourceId) {
                if (e.altKey) {
                  // Alt + Drag: Clone / Duplicate slide to target position
                  onDuplicateSlide(sourceId);
                } else if (sourceId !== slide.id) {
                  if (
                    selectedSlideIds.includes(sourceId) &&
                    selectedSlideIds.length > 1 &&
                    onMoveMultipleSlidesToIndex
                  ) {
                    onMoveMultipleSlidesToIndex(selectedSlideIds, index);
                  } else if (onMoveSlideToIndex) {
                    onMoveSlideToIndex(sourceId, index);
                  }
                }
              }
              setDraggedSlideId(null);
              setDragOverIndex(null);
            }}
            onClick={(e) => {
              if (e.shiftKey) {
                setSelectedSlideIds((prev) => {
                  const isAlreadySelected = prev.includes(slide.id);
                  return isAlreadySelected
                    ? prev.filter((id) => id !== slide.id)
                    : [...prev, slide.id];
                });
              } else {
                setSelectedSlideIds([]);
                onSelectSlide(slide.id);
              }
            }}
            className={`group relative h-[122px] w-40 rounded-xl border-2 transition-all cursor-grab active:cursor-grabbing flex flex-col justify-between p-1.5 shrink-0 overflow-hidden ${
              dragOverIndex === index && draggedSlideId !== slide.id
                ? "border-indigo-400 ring-2 ring-indigo-500/50 scale-105 bg-indigo-950/40"
                : isMultiSelected && isActive
                  ? "border-cyan-500 dark:border-cyan-400 ring-2 ring-cyan-500/80 bg-cyan-50/80 dark:bg-slate-900 shadow-lg shadow-cyan-500/20"
                  : isMultiSelected
                    ? "border-cyan-500/90 dark:border-cyan-400/90 border-dashed ring-1 ring-cyan-500/40 bg-cyan-50/50 dark:bg-slate-900/90"
                    : isActive
                      ? "border-indigo-500 bg-white dark:bg-slate-900 shadow-lg shadow-indigo-600/15 dark:shadow-indigo-600/20 ring-1 ring-indigo-500/50"
                      : "border-slate-200 dark:border-slate-800/90 bg-white/80 dark:bg-slate-900/60 hover:border-slate-300 dark:hover:border-slate-700"
            }`}
          >
            {/* Multi-Selection Checkmark Badge */}
            {isMultiSelected && (
              <div
                title={t("slideStrip.slideSelected")}
                className="absolute top-1.5 right-1.5 z-30 flex items-center justify-center w-4 h-4 rounded-full bg-cyan-500 text-white font-black text-[9px] shadow-md ring-2 ring-white dark:ring-slate-950 animate-in zoom-in-75 duration-100"
              >
                ✓
              </div>
            )}
            {/* Slide Header: Index + Editable Title */}
            <div className="flex items-center justify-between z-10 w-full gap-1">
              <div className="flex items-center gap-1 min-w-0">
                <span
                  className={`text-[9px] font-bold px-1 py-0.2 rounded font-mono ${isActive ? "bg-indigo-600 text-white" : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-transparent"}`}
                >
                  {index + 1}
                </span>
                {editingSlideId === slide.id ? (
                  <input
                    autoFocus
                    type="text"
                    value={tempTitle}
                    onChange={(e) => setTempTitle(e.target.value)}
                    onBlur={() => {
                      if (tempTitle.trim() && onUpdateSlideTitle) {
                        onUpdateSlideTitle(slide.id, tempTitle.trim());
                      }
                      setEditingSlideId(null);
                    }}
                    onKeyDown={(e) => {
                      e.stopPropagation();
                      if (e.key === "Enter") {
                        if (tempTitle.trim() && onUpdateSlideTitle) {
                          onUpdateSlideTitle(slide.id, tempTitle.trim());
                        }
                        setEditingSlideId(null);
                      } else if (e.key === "Escape") {
                        setEditingSlideId(null);
                      }
                    }}
                    onClick={(e) => e.stopPropagation()}
                    className="text-[10px] font-semibold bg-white dark:bg-slate-800 border border-indigo-500 rounded px-1 text-slate-900 dark:text-white outline-none w-20"
                  />
                ) : (
                  <span
                    onDoubleClick={(e) => {
                      e.stopPropagation();
                      setEditingSlideId(slide.id);
                      setTempTitle(slide.title);
                    }}
                    title={t("slideStrip.renameHint")}
                    className="text-[10px] font-medium text-slate-800 dark:text-slate-300 truncate max-w-[70px] hover:text-indigo-600 dark:hover:text-white"
                  >
                    {slide.title}
                  </span>
                )}
              </div>

              {/* Status Icons: Transition Popover Trigger & Notes */}
              <div className="flex items-center gap-1 shrink-0 relative">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setTransitionPopoverSlideId(
                      transitionPopoverSlideId === slide.id ? null : slide.id
                    );
                  }}
                  title="Klik untuk ubah efek transisi slide ini dengan cepat"
                  className={`inline-flex items-center gap-0.5 px-1.5 py-0.2 rounded text-[8px] font-bold transition-all cursor-pointer hover:scale-105 active:scale-95 shrink-0 ${
                    hasTransition
                      ? "bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 border border-indigo-500/30 hover:bg-indigo-500/25"
                      : "text-slate-400 dark:text-slate-500 bg-slate-100 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800/80 hover:text-slate-600 dark:hover:text-slate-300"
                  }`}
                >
                  {hasTransition ? `✦ ${transInLabel || "Aktif"}` : "○ No Trans"}
                </button>

                {/* Quick Transition Picker Popover */}
                {transitionPopoverSlideId === slide.id && (
                  <div
                    onClick={(e) => e.stopPropagation()}
                    className="absolute bottom-full mb-1.5 right-0 w-44 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-2xl p-2 z-50 text-left animate-in zoom-in-95 duration-150 backdrop-blur-md"
                  >
                    <div className="flex items-center justify-between pb-1.5 mb-1.5 border-b border-slate-100 dark:border-slate-800 text-[10px] font-bold text-slate-700 dark:text-slate-200">
                      <span className="flex items-center gap-1">
                        <Sparkles className="w-3 h-3 text-indigo-500" />
                        <span>{t("slideStrip.slideTransition")}</span>
                      </span>
                      <span className="text-[9px] font-mono text-slate-400">
                        #{index + 1}
                      </span>
                    </div>

                    <div className="space-y-0.5 max-h-40 overflow-y-auto pr-0.5">
                      {QUICK_TRANSITIONS.map((opt) => {
                        const isCurSelected =
                          (slide.transitionIn || slide.transition || "none") ===
                          opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => {
                              if (onUpdateSlideTransition) {
                                onUpdateSlideTransition(
                                  slide.id,
                                  opt.id,
                                  applyToAllTransitions
                                );
                              }
                              setTransitionPopoverSlideId(null);
                            }}
                            className={`w-full flex items-center justify-between px-2 py-1 rounded-lg text-[10px] font-medium transition-colors ${
                              isCurSelected
                                ? "bg-indigo-600 text-white font-semibold"
                                : "text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                            }`}
                          >
                            <span className="flex items-center gap-1.5 truncate">
                              <span className="text-xs">{opt.icon}</span>
                              <span>{opt.label}</span>
                            </span>
                            {isCurSelected && (
                              <Check className="w-3 h-3 text-white shrink-0" />
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {/* Apply to All Slides Option */}
                    <div className="mt-2 pt-1.5 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                      <label className="flex items-center gap-1.5 text-[9px] font-medium text-slate-600 dark:text-slate-400 cursor-pointer select-none">
                        <input
                          type="checkbox"
                          checked={applyToAllTransitions}
                          onChange={(e) =>
                            setApplyToAllTransitions(e.target.checked)
                          }
                          className="w-3 h-3 rounded accent-indigo-600 text-indigo-600 cursor-pointer"
                        />
                        <span>{t("slideStrip.applyToAll")}</span>
                      </label>
                    </div>
                  </div>
                )}

                {slide.notes && slide.notes.trim() ? (
                  <span
                    title={t("slideStrip.hasNotes")}
                    className="text-amber-500 dark:text-amber-400 p-0.5 shrink-0"
                  >
                    <FileText className="w-2.5 h-2.5" />
                  </span>
                ) : null}
              </div>
            </div>

            {/* Scaled Mini Visual Canvas Thumbnail */}
            <div
              className="relative w-full rounded-md overflow-hidden border border-slate-800/80 my-0.5 pointer-events-none select-none shrink-0 shadow-inner bg-slate-950 df-export-static"
              style={{
                height: `${thumbBoxH}px`,
              }}
            >
              <div
                style={{
                  position: "absolute",
                  left: `${offsetX}px`,
                  top: `${offsetY}px`,
                  width: `${slideW}px`,
                  height: `${slideH}px`,
                  transform: `scale(${scaleFactor})`,
                  transformOrigin: "top left",
                  background: getSlideBackground(slide),
                  boxShadow: "0 0 0 1px rgba(255, 255, 255, 0.12), 0 2px 8px rgba(0, 0, 0, 0.6)",
                }}
              >
                {slide.wallpaperBlur && slide.wallpaperBlur > 0 && (
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      backdropFilter: `blur(${slide.wallpaperBlur}px)`,
                      WebkitBackdropFilter: `blur(${slide.wallpaperBlur}px)`,
                      pointerEvents: "none",
                    }}
                  />
                )}
                {slide.elements.map((el) => {
                  if (el.hidden) return null;
                  return (
                    <div
                      key={el.id}
                      style={{
                        position: "absolute",
                        left: `${el.x}px`,
                        top: `${el.y}px`,
                        width: `${el.width}px`,
                        height: `${el.height}px`,
                        zIndex: el.zIndex,
                        transform:
                          [
                            el.rotation ? `rotate(${el.rotation}deg)` : "",
                            el.flipX ? "scaleX(-1)" : "",
                            el.flipY ? "scaleY(-1)" : "",
                          ]
                            .filter(Boolean)
                            .join(" ") || undefined,
                        opacity: el.opacity !== undefined ? el.opacity : 1,
                      }}
                    >
                      <ElementRenderer element={el} isSelected={false} isThumbnail={true} />
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Micro Details Row: Ratio, Transition Status & Element Count */}
            <div className="flex items-center justify-between text-[8px] text-slate-500 dark:text-slate-400 font-mono z-10 pointer-events-none">
              <span>{slide.presetName || "16:9"}</span>
              {hasTransition ? (
                <span
                  className="text-indigo-600 dark:text-indigo-400 font-bold flex items-center gap-0.5"
                  title={transitionTooltip}
                >
                  ✦ {transInLabel || "Transisi"}
                </span>
              ) : (
                <span className="text-slate-400 dark:text-slate-500 opacity-60">
                  {t("slideStrip.noTransition")}
                </span>
              )}
              <span>{slide.elements.length} el</span>
            </div>

            {/* Contextual Action Overlay on Hover (4 Icon Actions in Light & Dark Mode) */}
            <div className="df-slide-action-pill absolute top-5 right-1 opacity-0 group-hover:opacity-100 flex items-center gap-0.5 p-0.5 rounded-lg bg-white/95 dark:bg-slate-950/95 border border-slate-200 dark:border-slate-800 shadow-xl backdrop-blur-md transition-all z-20">
              {onAddSlideAfter && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onAddSlideAfter(slide.id);
                  }}
                  title={t("slideStrip.insertSlideAfter")}
                  className="p-1 hover:bg-indigo-50 dark:hover:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 rounded transition-colors"
                >
                  <Plus className="w-3 h-3" />
                </button>
              )}
              {index > 0 && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onReorderSlide(slide.id, "left");
                  }}
                  title={t("slideStrip.moveLeft")}
                  className="p-1 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white rounded transition-colors"
                >
                  <ChevronLeft className="w-3 h-3" />
                </button>
              )}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onDuplicateSlide(slide.id);
                }}
                title={t("slideStrip.duplicateSlide")}
                className="p-1 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white rounded transition-colors"
              >
                <Copy className="w-3 h-3" />
              </button>
              {slides.length > 1 && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onDeleteSlide(slide.id);
                  }}
                  title={t("slideStrip.deleteSlide")}
                  className="df-delete-btn p-1 hover:bg-rose-100 dark:hover:bg-rose-500/20 text-slate-500 dark:text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 rounded transition-colors"
                >
                  <Trash2 className="w-3 h-3" />
                </button>
              )}
              {index < slides.length - 1 && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onReorderSlide(slide.id, "right");
                  }}
                  title={t("slideStrip.moveRight")}
                  className="p-1 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white rounded transition-colors"
                >
                  <ChevronRight className="w-3 h-3" />
                </button>
              )}
            </div>
          </div>
        );
      })}

      {/* Action Controls Column: Add Slide & Quick Tools */}
      <div className="flex items-center gap-1.5 shrink-0 pl-1">
        <button
          onClick={onAddSlide}
          title={t("slideStrip.addSlide")}
          className="h-28 w-20 rounded-xl border border-dashed border-indigo-500/40 hover:border-indigo-400 bg-indigo-500/5 hover:bg-indigo-500/15 text-indigo-400 hover:text-indigo-300 flex flex-col items-center justify-center gap-1.5 transition-all group"
        >
          <div className="p-1.5 rounded-lg bg-indigo-500/20 group-hover:scale-110 transition-transform">
            <Plus className="w-4 h-4 text-indigo-300" />
          </div>
          <span className="text-[10px] font-semibold text-slate-300 group-hover:text-white">{t("slideStrip.newSlide")}</span>
        </button>

        <div className="flex flex-col gap-1.5 h-28 justify-center">
          {onGenerateAgendaSlide && (
            <button
              onClick={onGenerateAgendaSlide}
              title="Buat Slide Agenda Otomatis dari Judul Materi"
              className="h-[50px] w-12 rounded-xl border border-indigo-500/30 bg-indigo-950/40 hover:bg-indigo-900/60 hover:border-indigo-400 text-indigo-300 hover:text-white flex flex-col items-center justify-center gap-0.5 transition-all shadow-xs"
            >
              <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
              <span className="text-[8.5px] font-bold">Agenda</span>
            </button>
          )}

          {onOpenSlideSorter && (
            <button
              onClick={onOpenSlideSorter}
              title={t("slideStrip.openSorter")}
              className="h-[50px] w-12 rounded-xl border border-slate-800 bg-slate-900/60 hover:bg-slate-800 hover:border-slate-700 text-slate-400 hover:text-white flex flex-col items-center justify-center gap-0.5 transition-all"
            >
              <LayoutGrid className="w-3.5 h-3.5 text-indigo-400" />
              <span className="text-[9px] font-medium">{t("slideStrip.grid")}</span>
            </button>
          )}

          <button
            onClick={() => setIsCollapsed(true)}
            title={t("slideStrip.collapse")}
            className="h-[50px] w-12 rounded-xl border border-slate-800 bg-slate-900/60 hover:bg-slate-800 hover:border-slate-700 text-slate-500 hover:text-slate-300 flex flex-col items-center justify-center gap-0.5 transition-all"
          >
            <ChevronDown className="w-3.5 h-3.5" />
            <span className="text-[9px]">{t("common.close")}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
