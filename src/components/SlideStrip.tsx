import React, { useState, useRef } from "react";
import { createPortal } from "react-dom";
import { useTranslation } from "../i18n/PolyglotContext";
import { Slide, SlideTransitionIn, SlideTransitionOut } from "../types";
import { getSlideBackground } from "../utils/slideStyle";
import {
  resolveSlideTransitions,
  TRANSITION_IN_OPTIONS,
  TRANSITION_OUT_OPTIONS,
} from "../utils/slideTransitionUtils";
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
  AlertCircle,
  Zap,
  X,
} from "lucide-react";

// Thumbnail viewport bounds (in CSS px) used to cull elements that are clipped
// out of the small SlideStrip thumbnail. Keep in sync with the thumbnail
// container's h-12 (height) and the w-36 card (width upper bound).
const THUMB_VIEW_H = 48;
const THUMB_VIEW_W = 144;

export const TRANSITION_PRESET_PACKS = [
  {
    id: "fade-pack",
    name: "Fade Elegan (In + Out)",
    icon: "✦",
    in: "fade" as SlideTransitionIn,
    out: "fade-out" as SlideTransitionOut,
    desc: "Memudar halus saat masuk dan keluar",
  },
  {
    id: "slide-pack",
    name: "Geser Horisontal (In + Out)",
    icon: "➜",
    in: "slide-right" as SlideTransitionIn,
    out: "slide-left-out" as SlideTransitionOut,
    desc: "Meluncur masuk dari kanan & keluar ke kiri",
  },
  {
    id: "zoom-pack",
    name: "Zoom Sinematik (In + Out)",
    icon: "🔍",
    in: "zoom" as SlideTransitionIn,
    out: "zoom-out" as SlideTransitionOut,
    desc: "Membesar saat masuk & mengecil saat keluar",
  },
  {
    id: "cube-pack",
    name: "3D Flip Cube (In + Out)",
    icon: "🧊",
    in: "flip-cube" as SlideTransitionIn,
    out: "flip-cube-out" as SlideTransitionOut,
    desc: "Efek putar 3D dinamis kubus",
  },
  {
    id: "blur-pack",
    name: "Cinematic Focus Blur",
    icon: "🎬",
    in: "blur-fade" as SlideTransitionIn,
    out: "blur-fade-out" as SlideTransitionOut,
    desc: "Fokus dari buram lalu memudar",
  },
  {
    id: "cut-pack",
    name: "Hapus Semua (Instan Cut)",
    icon: "✕",
    in: "none" as SlideTransitionIn,
    out: "none" as SlideTransitionOut,
    desc: "Ganti slide langsung tanpa animasi",
  },
];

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
  onUpdateSlideFullTransition?: (
    slideId: string,
    updates: Partial<Slide>,
    applyToAll?: boolean,
  ) => void;
  onUpdateSlideTitle?: (slideId: string, newTitle: string) => void;
  onUpdateSlideNotes?: (slideId: string, notes: string) => void;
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
  onUpdateSlideFullTransition,
  onUpdateSlideTitle,
  onUpdateSlideNotes,
  onOpenSlideSorter,
  onGenerateAgendaSlide,
  onDeleteMultipleSlides,
  onDuplicateMultipleSlides,
}) => {
  const { t } = useTranslation();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [editingSlideId, setEditingSlideId] = useState<string | null>(null);
  const [tempTitle, setTempTitle] = useState("");
  const [notesEditorSlideId, setNotesEditorSlideId] = useState<string | null>(null);
  const [tempNotes, setTempNotes] = useState("");
  const [draggedSlideId, setDraggedSlideId] = useState<string | null>(null);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);
  const [selectedSlideIds, setSelectedSlideIds] = useState<string[]>([]);
  const [transitionPopoverSlideId, setTransitionPopoverSlideId] = useState<string | null>(null);
  const [popoverTab, setPopoverTab] = useState<"in" | "out" | "preset">("in");
  const [applyToAllTransitions, setApplyToAllTransitions] = useState(false);
  const [hoveredPreviewSlideId, setHoveredPreviewSlideId] = useState<string | null>(null);
  const [popoverAnchorRect, setPopoverAnchorRect] = useState<DOMRect | null>(null);
  const [previewAnchorRect, setPreviewAnchorRect] = useState<DOMRect | null>(null);
  const hoverPreviewTimerRef = useRef<NodeJS.Timeout | null>(null);
  const stripScrollRef = useRef<HTMLDivElement | null>(null);
  const openScrollLeftRef = useRef<number>(0);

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

  const incompleteSlidesCount = slides.filter((s) => {
    const { effectiveIn, effectiveOut } = resolveSlideTransitions(s);
    return effectiveIn === "none" || effectiveOut === "none";
  }).length;

  // Close transition popover and notes editor when clicking anywhere outside
  React.useEffect(() => {
    if (!transitionPopoverSlideId && !notesEditorSlideId) return;

    const handleGlobalClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target?.closest?.(".df-popover-portal") ||
        target?.closest?.(".df-popover-trigger")
      ) {
        return;
      }
      setTransitionPopoverSlideId(null);
      setNotesEditorSlideId(null);
      setPopoverAnchorRect(null);
    };

    const timer = setTimeout(() => {
      window.addEventListener("click", handleGlobalClick);
    }, 60);

    return () => {
      clearTimeout(timer);
      window.removeEventListener("click", handleGlobalClick);
    };
  }, [transitionPopoverSlideId, notesEditorSlideId]);

  // Global Alt+N shortcut to toggle speaker notes for the active slide
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.altKey && (e.key === "n" || e.key === "N")) {
        const target = e.target as HTMLElement | null;
        if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable)) {
          return;
        }
        e.preventDefault();
        if (notesEditorSlideId) {
          setNotesEditorSlideId(null);
          setPopoverAnchorRect(null);
          return;
        }
        const activeSlide = slides.find((s) => s.id === activeSlideId);
        if (activeSlide) {
          setNotesEditorSlideId(activeSlide.id);
          setTempNotes(activeSlide.notes || "");
          const activeCardEl = document.querySelector(`[data-slide-id="${activeSlide.id}"]`);
          if (activeCardEl && !isCollapsed) {
            const cardRect = activeCardEl.getBoundingClientRect();
            setPopoverAnchorRect(cardRect);
          } else {
            const bottomOffset = isCollapsed ? 48 : 110;
            setPopoverAnchorRect({
              left: 24,
              top: window.innerHeight - bottomOffset - 40,
              bottom: window.innerHeight - bottomOffset,
              right: 324,
              width: 300,
              height: 40,
              x: 24,
              y: window.innerHeight - bottomOffset - 40,
              toJSON: () => ({}),
            });
          }
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeSlideId, slides, notesEditorSlideId, isCollapsed]);

  const activeTransitionSlide = slides.find((s) => s.id === transitionPopoverSlideId);
  const activeTransitionIndex = slides.findIndex((s) => s.id === transitionPopoverSlideId);
  const activeTransitionResolved = activeTransitionSlide
    ? resolveSlideTransitions(activeTransitionSlide)
    : { effectiveIn: "none" as SlideTransitionIn, effectiveOut: "none" as SlideTransitionOut };
  const activeHasIn = activeTransitionResolved.effectiveIn !== "none";
  const activeHasOut = activeTransitionResolved.effectiveOut !== "none";
  const activeHasTransition = activeHasIn || activeHasOut;
  const activeTransInShort =
    TRANSITION_IN_OPTIONS.find((o) => o.value === activeTransitionResolved.effectiveIn)?.label.replace(/\s*\(.*?\)/, "") ||
    activeTransitionResolved.effectiveIn;
  const activeTransOutShort =
    TRANSITION_OUT_OPTIONS.find((o) => o.value === activeTransitionResolved.effectiveOut)?.label.replace(/\s*\(.*?\)/, "") ||
    activeTransitionResolved.effectiveOut;

  const activeNotesSlide = slides.find((s) => s.id === notesEditorSlideId);
  const activeNotesIndex = slides.findIndex((s) => s.id === notesEditorSlideId);

  const activePreviewSlide = slides.find((s) => s.id === hoveredPreviewSlideId);
  const activePreviewIndex = slides.findIndex((s) => s.id === hoveredPreviewSlideId);

  // If collapsed, show a sleek mini status bar
  // Keyboard navigation & actions for SlideStrip multi-selection
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName?.toLowerCase();
      const isInput = tag === "input" || tag === "textarea" || (e.target as HTMLElement)?.isContentEditable;
      if (isInput) return;

      // F2: Rename active slide or single selected slide
      if (e.key === "F2") {
        e.preventDefault();
        const targetId = selectedSlideIds.length === 1 ? selectedSlideIds[0] : activeSlideId;
        const targetSlide = slides.find((s) => s.id === targetId);
        if (targetSlide) {
          setEditingSlideId(targetSlide.id);
          setTempTitle(targetSlide.title);
        }
        return;
      }

      // Escape to clear multi-selection
      if (e.key === "Escape" && selectedSlideIds.length > 0) {
        setSelectedSlideIds([]);
        return;
      }

      // Ctrl+D / Cmd+D: duplicate multiple selected slides
      if ((e.ctrlKey || e.metaKey) && !e.shiftKey && e.key.toLowerCase() === "d") {
        if (selectedSlideIds.length > 0) {
          e.preventDefault();
          e.stopPropagation();
          if (onDuplicateMultipleSlides) {
            onDuplicateMultipleSlides(selectedSlideIds);
          } else {
            selectedSlideIds.forEach((id) => onDuplicateSlide(id));
          }
          return;
        }
      }

      // Delete / Backspace: delete multiple selected slides
      if ((e.key === "Delete" || e.key === "Backspace") && selectedSlideIds.length > 0) {
        e.preventDefault();
        e.stopPropagation();
        if (onDeleteMultipleSlides) {
          onDeleteMultipleSlides(selectedSlideIds);
          setSelectedSlideIds([]);
        }
        return;
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [
    selectedSlideIds,
    activeSlideId,
    slides,
    onDuplicateMultipleSlides,
    onDuplicateSlide,
    onDeleteMultipleSlides,
  ]);

  if (isCollapsed) {
    return (
      <div className="h-9 bg-white/95 dark:bg-slate-950/90 border-t border-slate-200 dark:border-slate-800/80 px-3 sm:px-4 flex items-center justify-between select-none shrink-0 z-10 backdrop-blur-md">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsCollapsed(false)}
            title={t("slideStrip.expand")}
            className="p-1 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white rounded-lg flex items-center gap-1 text-xs transition-colors cursor-pointer"
          >
            <ChevronUp className="w-3.5 h-3.5 text-indigo-500 dark:text-indigo-400" />
            <span className="font-semibold text-slate-700 dark:text-slate-300 hidden sm:inline">
              Slide
            </span>
          </button>
          <span className="text-[11px] font-mono text-indigo-600 dark:text-indigo-400 font-semibold px-2 py-0.5 rounded bg-indigo-500/10 border border-indigo-500/20">
            {activeIndex + 1} / {slides.length}
          </span>
          <span className="text-xs text-slate-700 dark:text-slate-300 font-medium truncate max-w-[180px] sm:max-w-xs">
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
            className="p-1 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-30 text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white rounded-lg cursor-pointer"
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
            className="p-1 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-30 text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white rounded-lg cursor-pointer"
          >
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
          <div className="h-3 w-[1px] bg-slate-200 dark:bg-slate-800 mx-1" />
          <button
            onClick={onAddSlide}
            title={t("slideStrip.addSlide")}
            className="px-2 py-0.5 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white text-[11px] font-medium flex items-center gap-1 cursor-pointer"
          >
            <Plus className="w-3 h-3 text-indigo-500 dark:text-indigo-400" />
            <span className="hidden sm:inline">{t("slideStrip.add")}</span>
          </button>
          {onOpenSlideSorter && (
            <button
              onClick={onOpenSlideSorter}
              title={t("slideStrip.openSorter")}
              className="p-1 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white rounded-lg cursor-pointer"
            >
              <LayoutGrid className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div
      ref={stripScrollRef}
      onScroll={(e) => {
        if (hoveredPreviewSlideId) setHoveredPreviewSlideId(null);
        const currentScroll = e.currentTarget.scrollLeft;
        if (Math.abs(currentScroll - openScrollLeftRef.current) > 50) {
          if (transitionPopoverSlideId) {
            setTransitionPopoverSlideId(null);
            setPopoverAnchorRect(null);
          }
          if (notesEditorSlideId) {
            setNotesEditorSlideId(null);
            setPopoverAnchorRect(null);
          }
        }
      }}
      className="h-[136px] bg-slate-50/95 dark:bg-slate-950/95 border-t border-slate-200 dark:border-slate-800/80 px-3 sm:px-4 py-2 flex items-center gap-2.5 overflow-x-auto overflow-y-hidden select-none shrink-0 z-30 backdrop-blur-md relative group/strip transition-all"
    >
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
              title={t("slideStrip.cancelMultiSelectTooltip")}
              className="px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white font-medium transition-colors flex items-center gap-1"
            >
              <span>✕</span>
              <span className="hidden sm:inline text-[11px]">{t("slideStrip.cancelMultiSelectBtn")}</span>
            </button>
          </div>
        </div>
      )}
      {slides.map((slide, index) => {
        const isActive = index === (activeIndex !== -1 ? activeIndex : 0);
        const isMultiSelected = selectedSlideIds.includes(slide.id);
        const slideW = slide.width || 1920;
        const slideH = slide.height || 1080;
        const cardInnerW = 160;
        const thumbBoxH = 58;
        const scaleFactor = Math.min(cardInnerW / slideW, thumbBoxH / slideH);
        const scaledW = Math.round(slideW * scaleFactor);
        const scaledH = Math.round(slideH * scaleFactor);
        const offsetX = Math.max(0, Math.round((cardInnerW - scaledW) / 2));
        const offsetY = Math.max(0, Math.round((thumbBoxH - scaledH) / 2));

        // Transition detection & human-readable labels (In & Out separation)
        const { effectiveIn, effectiveOut } = resolveSlideTransitions(slide);
        const hasIn = effectiveIn !== "none";
        const hasOut = effectiveOut !== "none";
        const hasBoth = hasIn && hasOut;
        const hasTransition = hasIn || hasOut;

        const inOpt = TRANSITION_IN_OPTIONS.find((o) => o.value === effectiveIn);
        const outOpt = TRANSITION_OUT_OPTIONS.find((o) => o.value === effectiveOut);

        const transInLabel = hasIn
          ? (inOpt?.label.split(" ")[0] || effectiveIn.split("-").map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" "))
          : "Tanpa In";
        const transOutLabel = hasOut
          ? (outOpt?.label.split(" ")[0] || effectiveOut.split("-").map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" "))
          : "Tanpa Out";

        const transInShort = hasIn
          ? (inOpt?.label.split(" ")[0] || effectiveIn.replace("-", " "))
          : "—";
        const transOutShort = hasOut
          ? (outOpt?.label.split(" ")[0] || effectiveOut.replace("-", " "))
          : "—";

        const transitionTooltip = [
          `Status Transisi Slide #${index + 1} (${slide.title}):`,
          `• 📥 Masuk (In): ${hasIn ? `${inOpt?.label || effectiveIn} (${slide.transitionInDuration || 0.35}s)` : "❌ Belum Diatur (Tanpa Efek / Cut)"}`,
          `• 📤 Keluar (Out): ${hasOut ? `${outOpt?.label || effectiveOut} (${slide.transitionOutDuration || 0.3}s)` : "❌ Belum Diatur (Tanpa Efek / Cut)"}`,
          hasBoth
            ? "✓ Transisi Masuk & Keluar Lengkap"
            : hasIn
              ? "⚠️ Hanya Transisi Masuk yang aktif (Transisi Keluar belum diatur)"
              : hasOut
                ? "⚠️ Hanya Transisi Keluar yang aktif (Transisi Masuk belum diatur)"
                : "⚠️ Slide ini belum memiliki efek transisi sama sekali (Cut Instan)",
          "👉 Klik untuk ubah / lengkapi transisi",
        ].join("\n");

        return (
          <div
            key={slide.id}
            data-slide-id={slide.id}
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
            onMouseEnter={(e) => {
              if (transitionPopoverSlideId || notesEditorSlideId) return;
              const card = e.currentTarget;
              if (hoverPreviewTimerRef.current) clearTimeout(hoverPreviewTimerRef.current);
              hoverPreviewTimerRef.current = setTimeout(() => {
                setHoveredPreviewSlideId(slide.id);
                setPreviewAnchorRect(card.getBoundingClientRect());
              }, 450);
            }}
            onMouseLeave={() => {
              if (hoverPreviewTimerRef.current) clearTimeout(hoverPreviewTimerRef.current);
              setHoveredPreviewSlideId(null);
              setPreviewAnchorRect(null);
            }}
            className={`df-slide-card group relative h-[116px] w-44 rounded-xl border-2 transition-all cursor-grab active:cursor-grabbing flex flex-col justify-between p-1.5 shrink-0 overflow-hidden ${dragOverIndex === index && draggedSlideId !== slide.id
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
                    className="text-[10px] font-semibold text-slate-800 dark:text-slate-200 truncate max-w-[76px] hover:text-indigo-600 dark:hover:text-white cursor-text"
                  >
                    {slide.title}
                  </span>
                )}
              </div>

              {/* Status Icons: Transition Popover Trigger, Direct 1-Click Clear, & Notes Editor */}
              <div className="flex items-center gap-1 shrink-0 relative">
                <div className="flex items-center gap-0.5">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      const card = (e.currentTarget.closest(".df-slide-card") as HTMLElement) || e.currentTarget;
                      const rect = card.getBoundingClientRect();
                      if (stripScrollRef.current) {
                        openScrollLeftRef.current = stripScrollRef.current.scrollLeft;
                      }
                      setNotesEditorSlideId(null);
                      setHoveredPreviewSlideId(null);
                      if (transitionPopoverSlideId === slide.id) {
                        setTransitionPopoverSlideId(null);
                        setPopoverAnchorRect(null);
                      } else {
                        setTransitionPopoverSlideId(slide.id);
                        setPopoverAnchorRect(rect);
                      }
                    }}
                    title={transitionTooltip}
                    className={`df-popover-trigger inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[8px] font-bold transition-all cursor-pointer hover:scale-102 active:scale-95 shrink-0 ${hasBoth
                      ? "bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 border border-indigo-500/30 hover:bg-indigo-500/25"
                      : hasIn
                        ? "bg-blue-500/15 text-blue-600 dark:text-blue-400 border border-blue-500/30 hover:bg-blue-500/25"
                        : hasOut
                          ? "bg-purple-500/15 text-purple-600 dark:text-purple-400 border border-purple-500/30 hover:bg-purple-500/25"
                          : "text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700/60 hover:text-indigo-600 hover:border-indigo-400"
                      }`}
                  >
                    {hasBoth ? (
                      <>
                        <span className="text-indigo-500 text-[9px]">✦</span>
                        <span className="truncate max-w-[34px]" title={t("slideStrip.transitionInTooltip", { name: transInShort })}>In:{transInShort}</span>
                        <span className="opacity-30">|</span>
                        <span className="truncate max-w-[34px]" title={t("slideStrip.transitionOutTooltip", { name: transOutShort })}>Out:{transOutShort}</span>
                      </>
                    ) : hasIn ? (
                      <>
                        <span className="text-blue-500 font-extrabold text-[8px]">📥</span>
                        <span className="truncate max-w-[40px]" title={t("slideStrip.transitionInTooltip", { name: transInShort })}>In:{transInShort}</span>
                        <span className="text-amber-500/80 dark:text-amber-400/80 font-normal text-[7px]" title={t("slideStrip.transitionOutNotSet")}>| Out:—</span>
                      </>
                    ) : hasOut ? (
                      <>
                        <span className="text-amber-500/80 dark:text-amber-400/80 font-normal text-[7px]" title={t("slideStrip.transitionInNotSet")}>In:— |</span>
                        <span className="text-purple-500 font-extrabold text-[8px]">📤</span>
                        <span className="truncate max-w-[40px]" title={t("slideStrip.transitionOutTooltip", { name: transOutShort })}>Out:{transOutShort}</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-2.5 h-2.5 text-indigo-400" />
                        <span>+ {t("slideStrip.addTransitionShort")}</span>
                      </>
                    )}
                  </button>

                  {/* Direct 1-Click Clear / Delete Transition Button */}
                  {hasTransition && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        if (onUpdateSlideFullTransition) {
                          onUpdateSlideFullTransition(slide.id, {
                            transition: "none",
                            transitionIn: "none",
                            transitionOut: "none",
                          });
                        } else if (onUpdateSlideTransition) {
                          onUpdateSlideTransition(slide.id, "none");
                        }
                      }}
                      title={t("slideStrip.clearTransitionTooltip")}
                      className="p-0.5 rounded hover:bg-rose-500/20 text-slate-400 hover:text-rose-500 transition-colors shrink-0"
                    >
                      <X className="w-2.5 h-2.5" />
                    </button>
                  )}

                  {/* Interactive Speaker Notes Button */}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      const card = (e.currentTarget.closest(".df-slide-card") as HTMLElement) || e.currentTarget;
                      const rect = card.getBoundingClientRect();
                      if (stripScrollRef.current) {
                        openScrollLeftRef.current = stripScrollRef.current.scrollLeft;
                      }
                      setTransitionPopoverSlideId(null);
                      setHoveredPreviewSlideId(null);
                      if (notesEditorSlideId === slide.id) {
                        setNotesEditorSlideId(null);
                        setPopoverAnchorRect(null);
                      } else {
                        setNotesEditorSlideId(slide.id);
                        setTempNotes(slide.notes || "");
                        setPopoverAnchorRect(rect);
                      }
                    }}
                    title={
                      slide.notes && slide.notes.trim()
                        ? `${t("slideStrip.speakerNotesTitle")}: "${slide.notes.slice(0, 60)}..." (${t("slideStrip.clickToEdit")}) • Alt+N`
                        : `${t("slideStrip.addSpeakerNotes")} • Alt+N`
                    }
                    className={`df-popover-trigger p-0.5 rounded transition-all shrink-0 ${slide.notes && slide.notes.trim()
                      ? "text-amber-500 hover:text-amber-400 bg-amber-500/10 hover:bg-amber-500/20 ring-1 ring-amber-500/30"
                      : "text-slate-400 hover:text-amber-500 hover:bg-slate-800 opacity-60 hover:opacity-100"
                      }`}
                  >
                    <FileText className="w-2.5 h-2.5" />
                  </button>
                </div>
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

            {/* Micro Details Row: Ratio, In/Out Transition Status & Element Count */}
            <div className="flex items-center justify-between text-[8px] text-slate-500 dark:text-slate-400 font-mono z-10 pointer-events-none">
              <span>{slide.presetName || "16:9"}</span>
              <span
                className={`font-semibold flex items-center gap-0.5 ${hasBoth
                  ? "text-indigo-600 dark:text-indigo-400"
                  : hasIn
                    ? "text-blue-600 dark:text-blue-400"
                    : hasOut
                      ? "text-purple-600 dark:text-purple-400"
                      : "text-amber-500/80 dark:text-amber-400/80"
                  }`}
                title={transitionTooltip}
              >
                {hasBoth ? (
                  <>📥 {transInShort} · 📤 {transOutShort}</>
                ) : hasIn ? (
                  <>📥 {transInShort} · <span className="opacity-60 text-amber-500">📤 —</span></>
                ) : hasOut ? (
                  <><span className="opacity-60 text-amber-500">📥 —</span> · 📤 {transOutShort}</>
                ) : (
                  <span className="opacity-70 text-amber-500 dark:text-amber-400">Tanpa In & Out</span>
                )}
              </span>
              <span>{slide.elements.length} el</span>
            </div>

            {/* Contextual Action Overlay on Hover (Light & Dark Mode) */}
            <div className="df-slide-action-pill absolute top-5 right-1 opacity-0 group-hover:opacity-100 flex items-center gap-0.5 p-0.5 rounded-lg bg-white/95 dark:bg-slate-950/95 border border-slate-200 dark:border-slate-800 shadow-xl backdrop-blur-md transition-all z-20">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  const card = (e.currentTarget.closest(".df-slide-card") as HTMLElement) || e.currentTarget;
                  const rect = card.getBoundingClientRect();
                  if (stripScrollRef.current) {
                    openScrollLeftRef.current = stripScrollRef.current.scrollLeft;
                  }
                  setNotesEditorSlideId(null);
                  setHoveredPreviewSlideId(null);
                  if (transitionPopoverSlideId === slide.id) {
                    setTransitionPopoverSlideId(null);
                    setPopoverAnchorRect(null);
                  } else {
                    setTransitionPopoverSlideId(slide.id);
                    setPopoverAnchorRect(rect);
                  }
                }}
                title={hasTransition ? t("slideStrip.editTransitionTooltip") : t("slideStrip.addTransitionTooltip")}
                className="df-popover-trigger p-1 hover:bg-indigo-50 dark:hover:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 rounded transition-colors"
              >
                <Sparkles className="w-3 h-3" />
              </button>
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
          className="h-[114px] w-20 rounded-xl border border-dashed border-indigo-500/40 hover:border-indigo-400 bg-indigo-500/5 hover:bg-indigo-500/15 text-indigo-400 hover:text-indigo-300 flex flex-col items-center justify-center gap-1.5 transition-all group shrink-0"
        >
          <div className="p-1.5 rounded-lg bg-indigo-500/20 group-hover:scale-110 transition-transform">
            <Plus className="w-4 h-4 text-indigo-300" />
          </div>
          <span className="text-[10px] font-semibold text-slate-300 group-hover:text-white">{t("slideStrip.newSlide")}</span>
        </button>

        <div className="grid grid-cols-2 gap-1.5 h-[114px] w-[114px] shrink-0">
          {onUpdateSlideFullTransition && (
            <button
              onClick={() => {
                onUpdateSlideFullTransition(
                  activeSlideId,
                  {
                    transition: "fade",
                    transitionIn: "fade",
                    transitionOut: "fade-out",
                  },
                  true
                );
              }}
              title={
                incompleteSlidesCount > 0
                  ? `${incompleteSlidesCount} slide belum memiliki transisi Masuk atau Keluar lengkap. Klik untuk pasang Transisi Fade lembut (In & Out) ke semua slide sekaligus.`
                  : "Pasang Transisi Fade (In & Out) seragam ke semua slide sekaligus."
              }
              className={`h-[54px] w-[54px] rounded-xl border flex flex-col items-center justify-center gap-0.5 transition-all shadow-xs group ${incompleteSlidesCount > 0
                ? "border-amber-500/40 bg-amber-500/10 hover:bg-amber-500/20 text-amber-600 dark:text-amber-400"
                : "border-indigo-500/30 bg-indigo-950/30 hover:bg-indigo-900/50 text-indigo-400"
                }`}
            >
              <Zap className="w-3.5 h-3.5 group-hover:scale-110 transition-transform" />
              <span className="text-[7.5px] font-bold leading-tight">
                {incompleteSlidesCount > 0 ? "Fix Trans" : "All Fade"}
              </span>
            </button>
          )}

          {onGenerateAgendaSlide && (
            <button
              onClick={onGenerateAgendaSlide}
              title="Buat Slide Agenda Otomatis dari Judul Materi"
              className="h-[54px] w-[54px] rounded-xl border border-indigo-500/30 bg-indigo-950/40 hover:bg-indigo-900/60 hover:border-indigo-400 text-indigo-300 hover:text-white flex flex-col items-center justify-center gap-0.5 transition-all shadow-xs"
            >
              <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
              <span className="text-[8.5px] font-bold">Agenda</span>
            </button>
          )}

          {onOpenSlideSorter && (
            <button
              onClick={onOpenSlideSorter}
              title={t("slideStrip.openSorter")}
              className="h-[54px] w-[54px] rounded-xl border border-slate-800 bg-slate-900/60 hover:bg-slate-800 hover:border-slate-700 text-slate-400 hover:text-white flex flex-col items-center justify-center gap-0.5 transition-all"
            >
              <LayoutGrid className="w-3.5 h-3.5 text-indigo-400" />
              <span className="text-[9px] font-medium">{t("slideStrip.grid")}</span>
            </button>
          )}

          <button
            onClick={() => setIsCollapsed(true)}
            title={t("slideStrip.collapse")}
            className="h-[54px] w-[54px] rounded-xl border border-slate-800 bg-slate-900/60 hover:bg-slate-800 hover:border-slate-700 text-slate-500 hover:text-slate-300 flex flex-col items-center justify-center gap-0.5 transition-all"
          >
            <ChevronDown className="w-3.5 h-3.5" />
            <span className="text-[9px]">{t("common.close")}</span>
          </button>
        </div>
      </div>

      {/* Root Fixed-Positioned Transition Popover (Rendered in document.body via Portal to escape all overflow clipping) */}
      {typeof document !== "undefined" &&
        activeTransitionSlide &&
        transitionPopoverSlideId &&
        popoverAnchorRect &&
        createPortal(
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              position: "fixed",
              left: `${Math.max(8, Math.min(window.innerWidth - 272, popoverAnchorRect.left))}px`,
              bottom: `${Math.max(10, window.innerHeight - popoverAnchorRect.top + 8)}px`,
              zIndex: 99999,
            }}
            className="df-popover-portal w-64 max-w-[calc(100vw-16px)] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-2xl p-2.5 text-left animate-in zoom-in-95 duration-150 backdrop-blur-md"
          >
            {/* Header with Title & Current Status */}
            <div className="flex items-center justify-between pb-1.5 mb-2 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-indigo-500" />
                <span className="text-[11px] font-bold text-slate-800 dark:text-slate-100">
                  Transisi Slide #{activeTransitionIndex + 1}
                </span>
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => {
                    if (onUpdateSlideFullTransition) {
                      onUpdateSlideFullTransition(
                        activeTransitionSlide.id,
                        {
                          transition: "fade",
                          transitionIn: "fade",
                          transitionOut: "fade-out",
                        },
                        applyToAllTransitions
                      );
                    }
                  }}
                  title="Pasang Fade Elegan Cepat (In & Out)"
                  className="px-1.5 py-0.5 rounded bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-100 dark:hover:bg-indigo-900/60 text-[8.5px] font-semibold transition-colors"
                >
                  ⚡ Fade
                </button>
                {activeHasTransition && (
                  <button
                    type="button"
                    onClick={() => {
                      if (onUpdateSlideFullTransition) {
                        onUpdateSlideFullTransition(
                          activeTransitionSlide.id,
                          {
                            transition: "none",
                            transitionIn: "none",
                            transitionOut: "none",
                          },
                          applyToAllTransitions
                        );
                      }
                    }}
                    title={t("slideStrip.clearTransitionTooltip")}
                    className="px-1.5 py-0.5 rounded bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 hover:bg-rose-100 dark:hover:bg-rose-900/60 text-[8.5px] font-semibold transition-colors"
                  >
                    ✕ {t("slideStrip.deleteTransition")}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => {
                    setTransitionPopoverSlideId(null);
                    setPopoverAnchorRect(null);
                  }}
                  className="p-0.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-200"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            </div>

            {/* Status Summary Banner */}
            <div className="mb-2 p-1.5 rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/60 text-[9px] flex items-center justify-between">
              <div className="flex items-center gap-1">
                <span className="font-semibold text-slate-500 dark:text-slate-400">Status:</span>
                <span className={activeHasIn ? "text-blue-600 dark:text-blue-400 font-bold" : "text-amber-500 font-medium"}>
                  IN: {activeHasIn ? activeTransInShort : "Kosong"}
                </span>
                <span className="text-slate-300 dark:text-slate-600">|</span>
                <span className={activeHasOut ? "text-purple-600 dark:text-purple-400 font-bold" : "text-amber-500 font-medium"}>
                  OUT: {activeHasOut ? activeTransOutShort : "Kosong"}
                </span>
              </div>
            </div>

            {/* Popover Navigation Tabs */}
            <div className="grid grid-cols-3 gap-1 p-0.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-[10px] font-semibold mb-2">
              <button
                type="button"
                onClick={() => setPopoverTab("in")}
                className={`py-1 rounded-md transition-all flex items-center justify-center gap-1 ${popoverTab === "in"
                  ? "bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-sm"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                  }`}
              >
                <span>📥 Masuk</span>
                {activeHasIn && <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />}
              </button>
              <button
                type="button"
                onClick={() => setPopoverTab("out")}
                className={`py-1 rounded-md transition-all flex items-center justify-center gap-1 ${popoverTab === "out"
                  ? "bg-white dark:bg-slate-900 text-purple-600 dark:text-purple-400 shadow-sm"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                  }`}
              >
                <span>📤 Keluar</span>
                {activeHasOut && <span className="w-1.5 h-1.5 rounded-full bg-purple-500" />}
              </button>
              <button
                type="button"
                onClick={() => setPopoverTab("preset")}
                className={`py-1 rounded-md transition-all flex items-center justify-center gap-1 ${popoverTab === "preset"
                  ? "bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-sm"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                  }`}
              >
                <span>⚡ Paket</span>
              </button>
            </div>

            {/* Tab 1: Transisi Masuk (In) */}
            {popoverTab === "in" && (
              <div className="space-y-0.5 max-h-44 overflow-y-auto pr-0.5">
                <div className="text-[8px] font-bold text-slate-400 uppercase tracking-wider px-1 pb-1">
                  Pilih Efek Masuk (Entrance):
                </div>
                {TRANSITION_IN_OPTIONS.map((opt) => {
                  const isSelected = activeTransitionResolved.effectiveIn === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => {
                        if (onUpdateSlideFullTransition) {
                          onUpdateSlideFullTransition(
                            activeTransitionSlide.id,
                            { transition: opt.value, transitionIn: opt.value },
                            applyToAllTransitions
                          );
                        } else if (onUpdateSlideTransition) {
                          onUpdateSlideTransition(activeTransitionSlide.id, opt.value, applyToAllTransitions);
                        }
                      }}
                      className={`w-full flex items-center justify-between px-2 py-1 rounded-lg text-[10px] font-medium transition-colors ${isSelected
                        ? "bg-blue-600 text-white font-semibold"
                        : "text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                        }`}
                    >
                      <span className="truncate">{opt.label}</span>
                      {isSelected && <Check className="w-3 h-3 text-white shrink-0 ml-1" />}
                    </button>
                  );
                })}
              </div>
            )}

            {/* Tab 2: Transisi Keluar (Out) */}
            {popoverTab === "out" && (
              <div className="space-y-0.5 max-h-44 overflow-y-auto pr-0.5">
                <div className="text-[8px] font-bold text-slate-400 uppercase tracking-wider px-1 pb-1">
                  Pilih Efek Keluar (Exit):
                </div>
                {TRANSITION_OUT_OPTIONS.map((opt) => {
                  const isSelected = activeTransitionResolved.effectiveOut === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => {
                        if (onUpdateSlideFullTransition) {
                          onUpdateSlideFullTransition(
                            activeTransitionSlide.id,
                            { transitionOut: opt.value },
                            applyToAllTransitions
                          );
                        }
                      }}
                      className={`w-full flex items-center justify-between px-2 py-1 rounded-lg text-[10px] font-medium transition-colors ${isSelected
                        ? "bg-purple-600 text-white font-semibold"
                        : "text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                        }`}
                    >
                      <span className="truncate">{opt.label}</span>
                      {isSelected && <Check className="w-3 h-3 text-white shrink-0 ml-1" />}
                    </button>
                  );
                })}
              </div>
            )}

            {/* Tab 3: Paket Preset Pasangan Lengkap */}
            {popoverTab === "preset" && (
              <div className="space-y-1 max-h-44 overflow-y-auto pr-0.5">
                <div className="text-[8px] font-bold text-slate-400 uppercase tracking-wider px-1 pb-0.5">
                  Pasang Sepasang In & Out Sekaligus:
                </div>
                {TRANSITION_PRESET_PACKS.map((pack) => {
                  const isMatch = activeTransitionResolved.effectiveIn === pack.in && activeTransitionResolved.effectiveOut === pack.out;
                  return (
                    <button
                      key={pack.id}
                      type="button"
                      onClick={() => {
                        if (onUpdateSlideFullTransition) {
                          onUpdateSlideFullTransition(
                            activeTransitionSlide.id,
                            {
                              transition: pack.in,
                              transitionIn: pack.in,
                              transitionOut: pack.out,
                            },
                            applyToAllTransitions
                          );
                        } else if (onUpdateSlideTransition) {
                          onUpdateSlideTransition(activeTransitionSlide.id, pack.in, applyToAllTransitions);
                        }
                      }}
                      className={`w-full text-left p-1.5 rounded-lg border transition-all ${isMatch
                        ? "bg-indigo-50 dark:bg-indigo-950/40 border-indigo-500/50 text-indigo-700 dark:text-indigo-300 font-semibold"
                        : "bg-slate-50/50 dark:bg-slate-800/40 border-slate-200/60 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-700"
                        }`}
                    >
                      <div className="flex items-center justify-between text-[10px]">
                        <span className="flex items-center gap-1 font-bold">
                          <span>{pack.icon}</span>
                          <span>{pack.name}</span>
                        </span>
                        {isMatch && <Check className="w-3 h-3 text-indigo-600 dark:text-indigo-400" />}
                      </div>
                      <p className="text-[8px] text-slate-500 dark:text-slate-400 mt-0.5">
                        {pack.desc}
                      </p>
                    </button>
                  );
                })}
              </div>
            )}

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
              <button
                type="button"
                onClick={() => {
                  setTransitionPopoverSlideId(null);
                  setPopoverAnchorRect(null);
                }}
                className="px-2 py-0.5 rounded bg-indigo-600 hover:bg-indigo-500 text-white text-[9px] font-bold transition-all"
              >
                Tutup
              </button>
            </div>
          </div>,
          document.body
        )}

      {/* Root Fixed-Positioned Speaker Notes Editor Popover */}
      {typeof document !== "undefined" &&
        activeNotesSlide &&
        notesEditorSlideId &&
        popoverAnchorRect &&
        createPortal(
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              position: "fixed",
              left: `${Math.max(8, Math.min(window.innerWidth - 300, popoverAnchorRect.left))}px`,
              bottom: `${Math.max(10, window.innerHeight - popoverAnchorRect.top + 8)}px`,
              zIndex: 99999,
            }}
            className="df-popover-portal w-72 max-w-[calc(100vw-16px)] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-2xl p-2.5 text-left animate-in zoom-in-95 duration-150 backdrop-blur-md"
          >
            <div className="flex items-center justify-between pb-1.5 mb-2 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5 text-amber-500" />
                <span className="text-[11px] font-bold text-slate-800 dark:text-slate-100">
                  {t("slideStrip.speakerNotesTitle")} · {t("slideStrip.slideNumber", { index: activeNotesIndex + 1 })}
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-600 dark:text-amber-400 font-semibold">
                  {tempNotes.trim() ? t("slideStrip.wordsCount", { count: tempNotes.trim().split(/\s+/).length }) : t("slideStrip.empty")}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setNotesEditorSlideId(null);
                    setPopoverAnchorRect(null);
                  }}
                  className="p-0.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-200"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <textarea
              autoFocus
              value={tempNotes}
              onChange={(e) => setTempNotes(e.target.value)}
              onKeyDown={(e) => {
                if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
                  e.preventDefault();
                  if (onUpdateSlideNotes) {
                    onUpdateSlideNotes(activeNotesSlide.id, tempNotes.trim());
                  }
                  setNotesEditorSlideId(null);
                  setPopoverAnchorRect(null);
                } else if (e.key === "Escape") {
                  e.preventDefault();
                  setNotesEditorSlideId(null);
                  setPopoverAnchorRect(null);
                }
              }}
              placeholder={t("slideStrip.notesPlaceholder")}
              rows={4}
              className="w-full text-xs p-2 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-1 focus:ring-amber-500 resize-none font-sans"
            />

            <div className="mt-2 flex items-center justify-between gap-1.5">
              {activeNotesSlide.notes && activeNotesSlide.notes.trim() ? (
                <button
                  type="button"
                  onClick={() => {
                    if (onUpdateSlideNotes) {
                      onUpdateSlideNotes(activeNotesSlide.id, "");
                    }
                    setTempNotes("");
                    setNotesEditorSlideId(null);
                    setPopoverAnchorRect(null);
                  }}
                  className="px-2 py-1 rounded bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 hover:bg-rose-100 text-[10px] font-semibold transition-colors"
                >
                  {t("slideStrip.deleteNotes")}
                </button>
              ) : (
                <div />
              )}

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setNotesEditorSlideId(null);
                    setPopoverAnchorRect(null);
                  }}
                  className="px-2.5 py-1 rounded bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-[10px] font-semibold transition-colors"
                >
                  {t("common.cancel")}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (onUpdateSlideNotes) {
                      onUpdateSlideNotes(activeNotesSlide.id, tempNotes.trim());
                    }
                    setNotesEditorSlideId(null);
                    setPopoverAnchorRect(null);
                  }}
                  className="px-3 py-1 rounded bg-amber-500 hover:bg-amber-600 text-slate-950 text-[10px] font-bold shadow-sm transition-colors flex items-center gap-1"
                >
                  <span>{t("slideStrip.saveNotes")}</span>
                  <kbd className="text-[9px] font-mono px-1 py-0.2 bg-amber-600/30 text-amber-950 rounded">
                    Ctrl+↵
                  </kbd>
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}

      {/* Root Fixed-Positioned Magnifier Hover Zoom Preview */}
      {typeof document !== "undefined" &&
        activePreviewSlide &&
        hoveredPreviewSlideId &&
        previewAnchorRect &&
        !transitionPopoverSlideId &&
        !notesEditorSlideId &&
        !draggedSlideId &&
        createPortal(
          <div
            style={{
              position: "fixed",
              left: `${Math.max(8, Math.min(window.innerWidth - 272, previewAnchorRect.left + previewAnchorRect.width / 2 - 128))}px`,
              bottom: `${Math.max(10, window.innerHeight - previewAnchorRect.top + 8)}px`,
              zIndex: 99998,
            }}
            className="df-popover-portal w-64 max-w-[calc(100vw-16px)] bg-slate-900/95 text-slate-100 rounded-xl shadow-2xl border border-slate-700/80 p-2 pointer-events-none select-none backdrop-blur-md animate-in zoom-in-95 fade-in duration-150"
          >
            {/* Preview Header */}
            <div className="flex items-center justify-between pb-1 mb-1.5 border-b border-slate-800 text-[10px]">
              <div className="flex items-center gap-1.5 truncate">
                <span className="font-mono font-bold px-1 py-0.5 rounded bg-indigo-600 text-white text-[9px]">
                  #{activePreviewIndex + 1}
                </span>
                <span className="font-bold text-slate-200 truncate max-w-[140px]">
                  {activePreviewSlide.title}
                </span>
              </div>
              <span className="text-[9px] text-slate-400 font-medium shrink-0">
                {activePreviewSlide.elements.length} el
              </span>
            </div>

            {/* Scaled Preview Canvas */}
            <div
              className="relative w-full rounded-lg overflow-hidden border border-slate-800 shadow-inner bg-slate-950 flex items-center justify-center"
              style={{ height: "135px" }}
            >
              <div
                style={{
                  position: "absolute",
                  left: "50%",
                  top: "50%",
                  width: `${activePreviewSlide.width || 1920}px`,
                  height: `${activePreviewSlide.height || 1080}px`,
                  transform: `translate(-50%, -50%) scale(${240 / (activePreviewSlide.width || 1920)})`,
                  transformOrigin: "center center",
                  background: getSlideBackground(activePreviewSlide),
                }}
              >
                {activePreviewSlide.elements.map((el) => {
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
                        transform: [
                          el.rotation ? `rotate(${el.rotation}deg)` : "",
                          el.flipX ? "scaleX(-1)" : "",
                          el.flipY ? "scaleY(-1)" : "",
                        ]
                          .filter(Boolean)
                          .join(" ") || undefined,
                        opacity: el.opacity !== undefined ? el.opacity : 1,
                      }}
                    >
                      <ElementRenderer
                        element={el}
                        isSelected={false}
                        isThumbnail={true}
                      />
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Notes Peek (if available) */}
            {activePreviewSlide.notes && activePreviewSlide.notes.trim() && (
              <div className="mt-1.5 pt-1.5 border-t border-slate-800/80 flex items-start gap-1 text-[9.5px] text-amber-300/90 leading-tight">
                <FileText className="w-3 h-3 text-amber-400 shrink-0 mt-0.5" />
                <span className="italic truncate">{activePreviewSlide.notes}</span>
              </div>
            )}
          </div>,
          document.body
        )}
    </div>
  );
};
