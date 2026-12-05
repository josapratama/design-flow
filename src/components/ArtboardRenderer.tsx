import React, { forwardRef, useState } from "react";
import { DesignElement, Slide } from "../types";
import { ElementRenderer } from "./ElementRenderer";
import { TransformHandles } from "./TransformHandles";
import { SpacingIndicators } from "./SpacingIndicators";
import { getSlideBackground } from "../utils/slideStyle";
import { getFontFamilyStyle } from "../utils/fontLoader";
import { InlineTextEditor } from "./InlineTextEditor";
import { soundEffects } from "../utils/audioEffects";

interface ArtboardRendererProps {
  slide: Slide;
  scale: number;
  snapToGrid?: boolean;
  gridSize?: number;
  userGuides?: { id: string; type: "x" | "y"; pos: number }[];
  selectedElementIds: string[];
  selectedElements: DesignElement[];
  onSelectElement: (elementId: string, multiSelect: boolean) => void;
  onUpdateElement: (elementId: string, updates: Partial<DesignElement>) => void;
  onUpdateElementLive: (
    elementId: string,
    updates: Partial<DesignElement>,
  ) => void;
  onMoveSelectedLive: (
    deltaX: number,
    deltaY: number,
    basePositions: Map<string, { x: number; y: number }>,
  ) => void;
  onCommitHistory: () => void;
  onDuplicateSelected?: () => void;
  onContextMenuElement?: (e: React.MouseEvent, element: DesignElement) => void;
  slideNumberInfo?: {
    current: number;
    total: number;
    show: boolean;
    format?: "current_total" | "current";
    position?: "bottom-right" | "bottom-left" | "top-right" | "bottom-center";
    skipCover?: boolean;
  };
  onExplodeElement?: (
    elementId: string,
    replacementElements: DesignElement[],
  ) => void;
  allSlides?: Slide[];
  onNavigateSlide?: (slideId: string) => void;
  lockedElements?: Record<string, { userId: string; username: string }>;
}

export const ArtboardRenderer = forwardRef<
  HTMLDivElement,
  ArtboardRendererProps
>(
  (
    {
      slide,
      scale,
      snapToGrid = true,
      gridSize = 20,
      userGuides = [],
      selectedElementIds,
      selectedElements,
      onSelectElement,
      onUpdateElement,
      onUpdateElementLive,
      onMoveSelectedLive,
      onCommitHistory,
      onDuplicateSelected,
      onExplodeElement,
      onContextMenuElement,
      slideNumberInfo,
      allSlides,
      onNavigateSlide,
      lockedElements,
    },
    ref,
  ) => {
    const [editingElementId, setEditingElementId] = useState<string | null>(
      null,
    );
    const [guideLines, setGuideLines] = useState<{
      x?: number;
      y?: number;
      isElementSnap?: boolean;
      labelX?: string;
      labelY?: string;
      equidistant?: {
        axis: "x" | "y";
        gap: number;
        gap1Box: { x: number; y: number; w: number; h: number };
        gap2Box: { x: number; y: number; w: number; h: number };
      };
    } | null>(null);

    return (
      <div
        ref={ref}
        id={`artboard-${slide.id}`}
        className="relative shadow-2xl transition-shadow duration-300 rounded-sm select-none"
        style={{
          width: `${slide.width}px`,
          height: `${slide.height}px`,
          background: slide.wallpaperBlur ? (slide.background || '#0f172a') : getSlideBackground(slide),
          boxShadow:
            "0 25px 50px -12px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(255, 255, 255, 0.05)",
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) {
            onSelectElement("", false);
            setEditingElementId(null);
          }
        }}
      >
        {/* Blurred Wallpaper Glassmorphism Background Layer */}
        {slide.wallpaper && slide.wallpaperBlur !== undefined && slide.wallpaperBlur > 0 && (
          <div
            className="absolute inset-0 pointer-events-none overflow-hidden rounded-sm z-0"
            style={{
              backgroundImage: `url('${slide.wallpaper}')`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              filter: `blur(${slide.wallpaperBlur}px)`,
              transform: 'scale(1.08)',
            }}
          >
            {slide.wallpaperOverlay !== undefined && slide.wallpaperOverlay > 0 && (
              <div
                className="absolute inset-0"
                style={{ backgroundColor: `rgba(0, 0, 0, ${slide.wallpaperOverlay})` }}
              />
            )}
          </div>
        )}
        {/* Smart Magnetic Guide Lines & Real-Time Alignment Badges */}
        {guideLines?.x !== undefined && (
          <div
            className={`absolute top-0 bottom-0 pointer-events-none z-40 border-l-2 border-dashed ${
              guideLines.isElementSnap
                ? "border-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.9)]"
                : "border-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.8)]"
            }`}
            data-export-ignore="true"
            style={{ left: `${guideLines.x}px` }}
          >
            {guideLines.labelX && (
              <span
                className={`absolute top-3 left-2 px-2 py-0.5 rounded text-[9px] font-mono font-bold whitespace-nowrap shadow-xl border backdrop-blur-md ${
                  guideLines.isElementSnap
                    ? "bg-cyan-950/90 text-cyan-300 border-cyan-500/50"
                    : "bg-rose-950/90 text-rose-300 border-rose-500/50"
                }`}
              >
                {guideLines.labelX}
              </span>
            )}
          </div>
        )}
        {guideLines?.y !== undefined && (
          <div
            className={`absolute left-0 right-0 pointer-events-none z-40 border-t-2 border-dashed ${
              guideLines.isElementSnap
                ? "border-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.9)]"
                : "border-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.8)]"
            }`}
            data-export-ignore="true"
            style={{ top: `${guideLines.y}px` }}
          >
            {guideLines.labelY && (
              <span
                className={`absolute left-3 top-2 px-2 py-0.5 rounded text-[9px] font-mono font-bold whitespace-nowrap shadow-xl border backdrop-blur-md ${
                  guideLines.isElementSnap
                    ? "bg-cyan-950/90 text-cyan-300 border-cyan-500/50"
                    : "bg-rose-950/90 text-rose-300 border-rose-500/50"
                }`}
              >
                {guideLines.labelY}
              </span>
            )}
          </div>
        )}

        {/* Smart Equidistant Spacing Indicators (Canva & Figma style equal gaps) */}
        {guideLines?.equidistant && (
          <div className="pointer-events-none z-40" data-export-ignore="true">
            {/* Gap 1 Box */}
            <div
              className="absolute bg-fuchsia-500/20 border-2 border-dashed border-fuchsia-400/80 rounded flex items-center justify-center shadow-[0_0_12px_rgba(217,70,239,0.35)]"
              style={{
                left: `${guideLines.equidistant.gap1Box.x}px`,
                top: `${guideLines.equidistant.gap1Box.y}px`,
                width: `${guideLines.equidistant.gap1Box.w}px`,
                height: `${guideLines.equidistant.gap1Box.h}px`,
              }}
            >
              <span className="px-1.5 py-0.5 rounded bg-fuchsia-950/90 text-fuchsia-300 font-mono text-[9px] font-extrabold border border-fuchsia-500/50 shadow-md whitespace-nowrap">
                {guideLines.equidistant.axis === "x" ? "↔" : "↕"} {guideLines.equidistant.gap}px
              </span>
            </div>

            {/* Gap 2 Box */}
            <div
              className="absolute bg-fuchsia-500/20 border-2 border-dashed border-fuchsia-400/80 rounded flex items-center justify-center shadow-[0_0_12px_rgba(217,70,239,0.35)]"
              style={{
                left: `${guideLines.equidistant.gap2Box.x}px`,
                top: `${guideLines.equidistant.gap2Box.y}px`,
                width: `${guideLines.equidistant.gap2Box.w}px`,
                height: `${guideLines.equidistant.gap2Box.h}px`,
              }}
            >
              <span className="px-1.5 py-0.5 rounded bg-fuchsia-950/90 text-fuchsia-300 font-mono text-[9px] font-extrabold border border-fuchsia-500/50 shadow-md whitespace-nowrap">
                {guideLines.equidistant.axis === "x" ? "↔" : "↕"} {guideLines.equidistant.gap}px
              </span>
            </div>
          </div>
        )}

        {/* Render elements sorted by zIndex */}
        {slide.elements
          .slice()
          .sort((a, b) => a.zIndex - b.zIndex)
          .map((element) => {
            if (element.hidden) return null;
            const isSelected = selectedElementIds.includes(element.id);
            const isEditing = editingElementId === element.id;
            const isTextual = [
              "heading",
              "text",
              "quote",
              "button",
              "badge-shape",
            ].includes(element.type);

            return (
              <div
                key={element.id}
                data-element-id={element.id}
                className="absolute"
                style={{
                  left: `${element.x}px`,
                  top: `${element.y}px`,
                  width: `${element.width}px`,
                  height: `${element.height}px`,
                  zIndex: element.zIndex,
                  transform:
                    [
                      element.rotation ? `rotate(${element.rotation}deg)` : "",
                      element.flipX ? "scaleX(-1)" : "",
                      element.flipY ? "scaleY(-1)" : "",
                    ]
                      .filter(Boolean)
                      .join(" ") || undefined,
                  opacity: element.opacity !== undefined ? element.opacity : 1,
                  pointerEvents: element.locked ? "none" : "auto",
                }}
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectElement(
                    element.id,
                    e.shiftKey || e.metaKey || e.ctrlKey,
                  );
                }}
                onContextMenu={(e) => {
                  if (onContextMenuElement) {
                    e.preventDefault();
                    e.stopPropagation();
                    if (!selectedElementIds.includes(element.id)) {
                      onSelectElement(element.id, false);
                    }
                    onContextMenuElement(e, element);
                  }
                }}
                onDoubleClick={(e) => {
                  e.stopPropagation();
                  if (element.locked) return;
                  if (isTextual) {
                    setEditingElementId(element.id);
                  } else if (element.type === "toggle") {
                    soundEffects.playClick();
                    onUpdateElement(element.id, {
                      content: element.content === "off" ? "on" : "off",
                    });
                  } else if (element.type === "segmented-control") {
                    soundEffects.playClick();
                    const opts = (element.content || "Bulanan | Tahunan | Seumur Hidup")
                      .split("|")
                      .map((s) => s.trim())
                      .filter(Boolean);
                    const curIdx = opts.indexOf(element.value || opts[0]);
                    const nextOpt = opts[(curIdx + 1) % opts.length];
                    onUpdateElement(element.id, { value: nextOpt });
                  } else if (element.type === "code-tabs") {
                    soundEffects.playClick();
                    const langs = (element.subTitle || "TypeScript | Python | cURL")
                      .split("|")
                      .map((s) => s.trim())
                      .filter(Boolean);
                    const curIdx = langs.indexOf(element.value || langs[0]);
                    const nextLang = langs[(curIdx + 1) % langs.length];
                    onUpdateElement(element.id, { value: nextLang });
                  } else if (element.type === "slider") {
                    soundEffects.playClick();
                    const cur = parseInt(element.content || "65", 10) || 65;
                    const next = cur >= 90 ? "25" : cur >= 75 ? "90" : cur >= 50 ? "75" : "50";
                    onUpdateElement(element.id, { content: next });
                  } else if (element.type === "stepper") {
                    soundEffects.playClick();
                    const cur = parseInt(element.value || "2", 10) || 2;
                    const next = cur >= 4 ? "1" : String(cur + 1);
                    onUpdateElement(element.id, { value: next });
                  } else if (element.type === "radial-progress") {
                    soundEffects.playClick();
                    const cur = parseInt(element.content || "78", 10) || 78;
                    const steps = [25, 50, 75, 90, 100];
                    const nextIdx = (steps.findIndex((s) => s >= cur) + 1) % steps.length;
                    onUpdateElement(element.id, { content: String(steps[nextIdx]) });
                  } else if (element.type === "avatar-stack") {
                    soundEffects.playClick();
                    const presets = [
                      { content: "Alex | Maya | Budi | Sarah", value: "+5" },
                      { content: "Budi | Citra | Dani", value: "+2" },
                      { content: "Yoga | Putri | Reza | Nadia | Dimas", value: "+8" },
                      { content: "Rian | Dina", value: "+1" },
                    ];
                    const curContent = element.content || presets[0].content;
                    const curIdx = presets.findIndex((p) => p.content === curContent);
                    const nextPreset = presets[(curIdx + 1) % presets.length];
                    onUpdateElement(element.id, { content: nextPreset.content, value: nextPreset.value });
                  } else if (element.type === "rating") {
                    soundEffects.playClick();
                    const ratings = ["5.0", "4.8", "4.5", "4.0", "3.5"];
                    const cur = element.content || "4.9";
                    const nextIdx = (ratings.findIndex((r) => r === cur) + 1) % ratings.length;
                    onUpdateElement(element.id, { content: ratings[nextIdx] });
                  } else if (element.type === "accordion-item") {
                    soundEffects.playClick();
                    const nextVal = element.value === "closed" ? "open" : "closed";
                    onUpdateElement(element.id, { value: nextVal });
                  }
                }}
              >
                {/* Seamless WYSIWYG Inline Text Editor on Double-Click */}
                {isEditing ? (
                  <InlineTextEditor
                    element={element}
                    onSave={(newContent) => {
                      onUpdateElement(element.id, { content: newContent });
                      setEditingElementId(null);
                    }}
                    onCancel={() => {
                      setEditingElementId(null);
                    }}
                  />
                ) : (
                  <ElementRenderer element={element} isSelected={isSelected} />
                )}

                {/* Real-Time Collaborator Lock Badge */}
                {lockedElements?.[element.id] && (
                  <div
                    data-export-ignore="true"
                    className="absolute -top-5 left-0 px-1.5 py-0.5 rounded bg-amber-500 text-slate-950 text-[10px] font-bold shadow flex items-center gap-1 pointer-events-none whitespace-nowrap z-30"
                  >
                    <span>🔒 {lockedElements[element.id].username}</span>
                  </div>
                )}

                {/* Visual Prototyping Link Indicator Badge on Canvas */}
                {element.linkToSlideId && !isEditing && (() => {
                  const targetIndex = allSlides ? allSlides.findIndex((s) => s.id === element.linkToSlideId) : -1;
                  const targetSlide = targetIndex !== -1 && allSlides ? allSlides[targetIndex] : null;
                  const targetLabel = targetIndex !== -1 ? `Hal. ${targetIndex + 1}` : 'Target';
                  const titleHint = targetSlide?.title ? `Lompat ke Slide ${targetIndex + 1}: "${targetSlide.title}"` : 'Lompat ke Slide Tertaut';

                  return (
                    <button
                      type="button"
                      data-export-ignore="true"
                      onClick={(e) => {
                        e.stopPropagation();
                        if (onNavigateSlide && element.linkToSlideId) {
                          onNavigateSlide(element.linkToSlideId);
                          soundEffects.playClick();
                        }
                      }}
                      title={`${titleHint} (Klik untuk lompat)`}
                      className="absolute -top-3 -right-2 z-30 flex items-center gap-1 px-2 py-0.5 rounded-full bg-indigo-600 hover:bg-indigo-500 border border-indigo-400 text-white shadow-xl text-[10px] font-mono font-bold cursor-pointer select-none backdrop-blur-sm transition-all hover:scale-105 active:scale-95"
                    >
                      <span>🔗</span>
                      <span>{targetLabel}</span>
                    </button>
                  );
                })()}

                {/* External Web Link Indicator Badge on Canvas */}
                {element.linkUrl && !isEditing && (
                  <a
                    href={element.linkUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-export-ignore="true"
                    onClick={(e) => {
                      e.stopPropagation();
                      soundEffects.playClick();
                    }}
                    title={`Buka tautan web eksternal: ${element.linkUrl}`}
                    className={`absolute -top-3 z-30 flex items-center gap-1 px-2 py-0.5 rounded-full bg-cyan-600 hover:bg-cyan-500 border border-cyan-400 text-white shadow-xl text-[10px] font-mono font-bold cursor-pointer select-none backdrop-blur-sm transition-all hover:scale-105 active:scale-95 no-underline ${
                      element.linkToSlideId ? "-right-16" : "-right-2"
                    }`}
                  >
                    <span>🌐</span>
                    <span className="truncate max-w-[80px]">Web</span>
                  </a>
                )}

                {/* Animation Indicator Badge on Canvas */}
                {element.animation &&
                  element.animation !== "none" &&
                  !isEditing && (
                    <div
                      data-export-ignore="true"
                      title={`Animasi: ${element.animation} (${element.animationDuration || 0.6}s${element.animationDelay ? ` +${element.animationDelay}s delay` : ""})`}
                      className="absolute -top-2.5 left-1/2 -translate-x-1/2 z-30 flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-amber-500/90 border border-amber-400 text-slate-950 shadow-lg text-[9px] font-mono font-bold pointer-events-none select-none backdrop-blur-sm"
                    >
                      <span>⚡</span>
                      <span className="hidden sm:inline">
                        {element.animation}
                      </span>
                    </div>
                  )}

                {/* Show resize, drag and rotate handles if selected and not actively typing */}
                {isSelected && !isEditing && (
                  <TransformHandles
                    element={element}
                    scale={scale}
                    snapToGrid={snapToGrid}
                    gridSize={gridSize}
                    userGuides={userGuides}
                    artboardWidth={slide.width}
                    artboardHeight={slide.height}
                    selectedElements={selectedElements}
                    allElements={slide.elements}
                    onUpdateLive={(updates) =>
                      onUpdateElementLive(element.id, updates)
                    }
                    onMoveSelectedLive={onMoveSelectedLive}
                    onCommitHistory={onCommitHistory}
                    onDuplicateSelected={onDuplicateSelected}
                    onExplodeElement={onExplodeElement}
                    onGuideLinesChange={setGuideLines}
                  />
                )}
              </div>
            );
          })}

        {/* Figma-style gap badges between selected elements (auto-layout rhythm) */}
        {selectedElements.length >= 2 && (
          <SpacingIndicators elements={selectedElements} scale={scale} />
        )}

        {/* Collective Multi-Selection Bounding Box & Dimensions Pill */}
        {selectedElements.length >= 2 &&
          (() => {
            const minX = Math.min(...selectedElements.map((e) => e.x));
            const maxX = Math.max(
              ...selectedElements.map((e) => e.x + e.width),
            );
            const minY = Math.min(...selectedElements.map((e) => e.y));
            const maxY = Math.max(
              ...selectedElements.map((e) => e.y + e.height),
            );
            const width = maxX - minX;
            const height = maxY - minY;

            return (
              <div
                className="absolute pointer-events-none z-30 border border-indigo-500/70 border-dashed rounded"
                data-export-ignore="true"
                style={{
                  left: `${minX}px`,
                  top: `${minY}px`,
                  width: `${width}px`,
                  height: `${height}px`,
                }}
              >
                <div className="absolute -top-7 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded bg-indigo-600 text-white font-mono text-[10px] font-bold shadow-lg flex items-center gap-1.5 whitespace-nowrap">
                  <span>{selectedElements.length} elemen dipilih</span>
                  <span className="opacity-70">
                    ({Math.round(width)} × {Math.round(height)}px)
                  </span>
                </div>
              </div>
            );
          })()}

        {/* Dynamic Auto Slide Number Badge */}
        {slideNumberInfo?.show && !(slideNumberInfo.skipCover && slideNumberInfo.current === 1) && (
          <div
            data-slide-number="true"
            className={`absolute pointer-events-none select-none z-40 px-3 py-1 rounded-full text-xs font-semibold tracking-wider backdrop-blur-md shadow-sm border ${
              slideNumberInfo.position === "bottom-left"
                ? "bottom-6 left-6"
                : slideNumberInfo.position === "top-right"
                ? "top-6 right-6"
                : slideNumberInfo.position === "bottom-center"
                ? "bottom-6 left-1/2 -translate-x-1/2"
                : "bottom-6 right-6"
            }`}
            style={{
              backgroundColor: "rgba(15, 23, 42, 0.5)",
              borderColor: "rgba(255, 255, 255, 0.15)",
              color: "rgba(255, 255, 255, 0.9)",
              fontVariantNumeric: "tabular-nums",
            }}
          >
            {slideNumberInfo.format === "current"
              ? `${slideNumberInfo.current}`
              : `${slideNumberInfo.current} / ${slideNumberInfo.total}`}
          </div>
        )}
      </div>
    );
  },
);
