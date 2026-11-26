import React, { useRef, useState, useEffect } from "react";
import { DesignElement, Slide } from "../types";
import { ArtboardRenderer } from "./ArtboardRenderer";

interface CanvasViewportProps {
  slide: Slide;
  scale: number;
  panX: number;
  panY: number;
  showGrid: boolean;
  showRulers?: boolean;
  showSafeMargin?: boolean;
  snapToGrid?: boolean;
  gridSize?: number;
  selectedElementIds: string[];
  selectedElements: DesignElement[];
  artboardRef: React.RefObject<HTMLDivElement | null>;
  onPanChange: (panX: number, panY: number) => void;
  onScaleChange: (scale: number) => void;
  onSelectElement: (elementId: string, multiSelect: boolean) => void;
  onSelectMultipleElements: (elementIds: string[]) => void;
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
  onContextMenuCanvas?: (e: React.MouseEvent) => void;
  /** Called with artboard-space coordinates on every mouse move (for collaboration cursor sync) */
  onCursorMove?: (x: number, y: number) => void;
  /** Called when the cursor leaves the viewport */
  onCursorLeave?: () => void;
  slideNumberInfo?: {
    current: number;
    total: number;
    show: boolean;
    format?: "current_total" | "current";
    position?: "bottom-right" | "bottom-left" | "top-right" | "bottom-center";
    skipCover?: boolean;
  };
  allSlides?: Slide[];
  onExplodeElement?: (
    elementId: string,
    replacementElements: DesignElement[],
  ) => void;
  onNavigateSlide?: (slideId: string) => void;
}

export const CanvasViewport: React.FC<CanvasViewportProps> = ({
  slide,
  scale,
  panX,
  panY,
  showGrid,
  showRulers = true,
  showSafeMargin = false,
  snapToGrid = true,
  gridSize = 20,
  selectedElementIds,
  selectedElements,
  artboardRef,
  onPanChange,
  onScaleChange,
  onSelectElement,
  onSelectMultipleElements,
  onUpdateElement,
  onUpdateElementLive,
  onMoveSelectedLive,
  onCommitHistory,
  onDuplicateSelected,
  onContextMenuElement,
  onContextMenuCanvas,
  onCursorMove,
  onCursorLeave,
  slideNumberInfo,
  allSlides,
  onExplodeElement,
  onNavigateSlide,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isPanning, setIsPanning] = useState(false);
  const [isSpaceDown, setIsSpaceDown] = useState(false);
  const [userGuides, setUserGuides] = useState<
    { id: string; type: "x" | "y"; pos: number }[]
  >([]);
  const [draggingGuide, setDraggingGuide] = useState<{
    id?: string;
    type: "x" | "y";
    pos: number;
    isNew: boolean;
  } | null>(null);

  // Drag guideline helper from rulers or existing guidelines
  const handleStartRulerDrag = (e: React.PointerEvent, spawnType: "x" | "y") => {
    e.preventDefault();
    e.stopPropagation();
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;

    const startClientX = e.clientX;
    const startClientY = e.clientY;
    let hasMoved = false;

    const handlePointerMove = (ev: PointerEvent) => {
      const dist = Math.hypot(ev.clientX - startClientX, ev.clientY - startClientY);
      if (dist > 3) {
        hasMoved = true;
        const curRect = containerRef.current?.getBoundingClientRect();
        if (!curRect) return;
        const curPos =
          spawnType === "x"
            ? Math.round((ev.clientX - curRect.left - panX) / scale)
            : Math.round((ev.clientY - curRect.top - panY) / scale);
        setDraggingGuide({
          type: spawnType,
          pos: curPos,
          isNew: true,
        });
      }
    };

    const handlePointerUp = (ev: PointerEvent) => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);

      const curRect = containerRef.current?.getBoundingClientRect();
      if (!curRect) {
        setDraggingGuide(null);
        return;
      }

      if (!hasMoved) {
        if (spawnType === "y") {
          const clickX = Math.round((ev.clientX - curRect.left - panX) / scale);
          if (clickX >= 0 && clickX <= slide.width) {
            setUserGuides((prev) => [
              ...prev,
              {
                id: `guide_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
                type: "x",
                pos: clickX,
              },
            ]);
          }
        } else {
          const clickY = Math.round((ev.clientY - curRect.top - panY) / scale);
          if (clickY >= 0 && clickY <= slide.height) {
            setUserGuides((prev) => [
              ...prev,
              {
                id: `guide_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
                type: "y",
                pos: clickY,
              },
            ]);
          }
        }
      } else {
        const finalPos =
          spawnType === "x"
            ? Math.round((ev.clientX - curRect.left - panX) / scale)
            : Math.round((ev.clientY - curRect.top - panY) / scale);

        const max = spawnType === "x" ? slide.width : slide.height;
        if (finalPos >= 0 && finalPos <= max) {
          setUserGuides((prev) => [
            ...prev,
            {
              id: `guide_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
              type: spawnType,
              pos: finalPos,
            },
          ]);
        }
      }
      setDraggingGuide(null);
    };

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerUp);
  };

  const handleStartGuideMove = (
    e: React.PointerEvent,
    guide: { id: string; type: "x" | "y"; pos: number },
  ) => {
    e.preventDefault();
    e.stopPropagation();

    setDraggingGuide({
      id: guide.id,
      type: guide.type,
      pos: guide.pos,
      isNew: false,
    });

    const handlePointerMove = (ev: PointerEvent) => {
      const curRect = containerRef.current?.getBoundingClientRect();
      if (!curRect) return;
      const curPos =
        guide.type === "x"
          ? Math.round((ev.clientX - curRect.left - panX) / scale)
          : Math.round((ev.clientY - curRect.top - panY) / scale);
      setDraggingGuide({
        id: guide.id,
        type: guide.type,
        pos: curPos,
        isNew: false,
      });
    };

    const handlePointerUp = (ev: PointerEvent) => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);

      const curRect = containerRef.current?.getBoundingClientRect();
      if (!curRect) {
        setDraggingGuide(null);
        return;
      }
      const finalPos =
        guide.type === "x"
          ? Math.round((ev.clientX - curRect.left - panX) / scale)
          : Math.round((ev.clientY - curRect.top - panY) / scale);

      const max = guide.type === "x" ? slide.width : slide.height;
      // If dragged out of artboard bounds (< -15 or > max + 15), remove guide
      if (finalPos < 0 || finalPos > max) {
        setUserGuides((prev) => prev.filter((g) => g.id !== guide.id));
      } else {
        setUserGuides((prev) =>
          prev.map((g) => (g.id === guide.id ? { ...g, pos: finalPos } : g)),
        );
      }
      setDraggingGuide(null);
    };

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerUp);
  };

  // Spacebar Hand Tool Listener
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.code === "Space" && !e.repeat) {
        setIsSpaceDown(true);
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      if (e.code === "Space") {
        setIsSpaceDown(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
    };
  }, []);

  // Marquee Selection Box State (Viewport Screen Coordinates)
  const [marquee, setMarquee] = useState<{
    containerStartX: number;
    containerStartY: number;
    containerCurrentX: number;
    containerCurrentY: number;
  } | null>(null);

  // Ruler cursor tracking indicator
  const [rulerMouse, setRulerMouse] = useState<{ x: number; y: number } | null>(null);

  // Stable refs for smooth, non-jittery 60/120fps panning & zooming
  const panRef = useRef({ x: panX, y: panY });
  panRef.current.x = panX;
  panRef.current.y = panY;
  const scaleRef = useRef(scale);
  scaleRef.current = scale;

  // Native Non-Passive Wheel & Touch Event Listeners (Prevents passive event error & enables touch pinch-to-zoom)
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const onWheelHandler = (e: WheelEvent) => {
      e.preventDefault();
      if (e.ctrlKey || e.metaKey) {
        const zoomFactor = e.deltaY < 0 ? 1.08 : 0.92;
        const newScale = Math.min(3.0, Math.max(0.15, scaleRef.current * zoomFactor));
        onScaleChange(Number(newScale.toFixed(2)));
      } else {
        panRef.current.x -= e.deltaX;
        panRef.current.y -= e.deltaY;
        onPanChange(panRef.current.x, panRef.current.y);
      }
    };

    let initialTouchDist = 0;
    let initialTouchScale = scaleRef.current;
    let initialTouchMidX = 0;
    let initialTouchMidY = 0;
    let initialTouchPanX = panRef.current.x;
    let initialTouchPanY = panRef.current.y;

    const onTouchStartHandler = (e: TouchEvent) => {
      if (e.touches.length === 2) {
        e.preventDefault();
        const t1 = e.touches[0];
        const t2 = e.touches[1];
        initialTouchDist = Math.hypot(
          t2.clientX - t1.clientX,
          t2.clientY - t1.clientY,
        );
        initialTouchScale = scaleRef.current;
        initialTouchMidX = (t1.clientX + t2.clientX) / 2;
        initialTouchMidY = (t1.clientY + t2.clientY) / 2;
        initialTouchPanX = panRef.current.x;
        initialTouchPanY = panRef.current.y;
      }
    };

    const onTouchMoveHandler = (e: TouchEvent) => {
      if (e.touches.length === 2) {
        e.preventDefault();
        const t1 = e.touches[0];
        const t2 = e.touches[1];
        const curDist = Math.hypot(
          t2.clientX - t1.clientX,
          t2.clientY - t1.clientY,
        );
        if (initialTouchDist > 0) {
          const ratio = curDist / initialTouchDist;
          const newScale = Math.min(
            3.0,
            Math.max(0.15, Number((initialTouchScale * ratio).toFixed(2))),
          );
          onScaleChange(newScale);

          const curMidX = (t1.clientX + t2.clientX) / 2;
          const curMidY = (t1.clientY + t2.clientY) / 2;
          onPanChange(
            initialTouchPanX + (curMidX - initialTouchMidX),
            initialTouchPanY + (curMidY - initialTouchMidY),
          );
        }
      }
    };

    const onTouchEndHandler = () => {
      initialTouchDist = 0;
    };

    container.addEventListener("wheel", onWheelHandler, { passive: false });
    container.addEventListener("touchstart", onTouchStartHandler, {
      passive: false,
    });
    container.addEventListener("touchmove", onTouchMoveHandler, {
      passive: false,
    });
    container.addEventListener("touchend", onTouchEndHandler);

    return () => {
      container.removeEventListener("wheel", onWheelHandler);
      container.removeEventListener("touchstart", onTouchStartHandler);
      container.removeEventListener("touchmove", onTouchMoveHandler);
      container.removeEventListener("touchend", onTouchEndHandler);
    };
  }, [onScaleChange, onPanChange]);

  // Pointer Down on canvas (Panning via Middle Click, Spacebar, or Marquee via Left Click)
  const handlePointerDown = (e: React.PointerEvent) => {
    // 1. Hand tool / Pan canvas: Middle-click (button 1), Spacebar held, or Alt key
    // Can be initiated from anywhere in the viewport (even over elements) for quick navigation
    if (isSpaceDown || e.button === 1 || e.altKey) {
      e.preventDefault();
      setIsPanning(true);

      const startX = e.clientX;
      const startY = e.clientY;
      const initialPanX = panX;
      const initialPanY = panY;

      const handlePointerMove = (moveEvent: PointerEvent) => {
        onPanChange(
          initialPanX + (moveEvent.clientX - startX),
          initialPanY + (moveEvent.clientY - startY),
        );
      };

      const handlePointerUp = () => {
        setIsPanning(false);
        window.removeEventListener("pointermove", handlePointerMove);
        window.removeEventListener("pointerup", handlePointerUp);
      };

      window.addEventListener("pointermove", handlePointerMove);
      window.addEventListener("pointerup", handlePointerUp);
      return;
    }

    const targetEl = e.target as HTMLElement;
    const isInsideElement = targetEl.closest("[data-element-id]") !== null;
    const isTransformHandle = targetEl.closest(".transform-handles") !== null;
    const isGuideline = targetEl.closest("[data-guideline]") !== null;
    const isBackground = !isInsideElement && !isTransformHandle && !isGuideline;
    if (!isBackground) return;

    // Left-click (0) on background -> Marquee Selection Box
    if (e.button === 0) {
      if (!containerRef.current || !artboardRef.current) return;
      const containerRect = containerRef.current.getBoundingClientRect();
      const startClientX = e.clientX;
      const startClientY = e.clientY;
      const startContainerX = e.clientX - containerRect.left;
      const startContainerY = e.clientY - containerRect.top;

      let isDragging = false;

      const handlePointerMove = (moveEvent: PointerEvent) => {
        const dist = Math.hypot(
          moveEvent.clientX - startClientX,
          moveEvent.clientY - startClientY,
        );
        if (!isDragging && dist > 3) {
          isDragging = true;
        }

        const curContainerX = moveEvent.clientX - containerRect.left;
        const curContainerY = moveEvent.clientY - containerRect.top;

        setMarquee({
          containerStartX: startContainerX,
          containerStartY: startContainerY,
          containerCurrentX: curContainerX,
          containerCurrentY: curContainerY,
        });

        // Find intersecting elements in artboard coordinate space
        if (artboardRef.current) {
          const artboardRect = artboardRef.current.getBoundingClientRect();
          const minClientX = Math.min(startClientX, moveEvent.clientX);
          const maxClientX = Math.max(startClientX, moveEvent.clientX);
          const minClientY = Math.min(startClientY, moveEvent.clientY);
          const maxClientY = Math.max(startClientY, moveEvent.clientY);

          const minArtboardX = (minClientX - artboardRect.left) / scale;
          const maxArtboardX = (maxClientX - artboardRect.left) / scale;
          const minArtboardY = (minClientY - artboardRect.top) / scale;
          const maxArtboardY = (maxClientY - artboardRect.top) / scale;

          const intersectingIds = slide.elements
            .filter((el) => {
              if (el.locked || el.hidden) return false;
              return (
                el.x + el.width >= minArtboardX &&
                el.x <= maxArtboardX &&
                el.y + el.height >= minArtboardY &&
                el.y <= maxArtboardY
              );
            })
            .map((el) => el.id);

          onSelectMultipleElements(intersectingIds);
        }
      };

      const handlePointerUp = () => {
        setMarquee(null);
        window.removeEventListener("pointermove", handlePointerMove);
        window.removeEventListener("pointerup", handlePointerUp);
        if (!isDragging) {
          onSelectElement("", false);
        }
      };

      window.addEventListener("pointermove", handlePointerMove);
      window.addEventListener("pointerup", handlePointerUp);
    }
  };

  return (
    <div
      ref={containerRef}
      className={`relative w-full h-full overflow-hidden select-none bg-slate-950 ${
        isPanning
          ? "cursor-grabbing"
          : isSpaceDown
            ? "cursor-grab"
            : "cursor-default"
      }`}
      onPointerDown={handlePointerDown}
      onMouseMove={(e) => {
        const rect = containerRef.current?.getBoundingClientRect();
        if (!rect) return;
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;
        setRulerMouse({ x: mouseX, y: mouseY });

        if (onCursorMove) {
          const artX = (mouseX - panX) / scale;
          const artY = (mouseY - panY) / scale;
          onCursorMove(Math.round(artX), Math.round(artY));
        }
      }}
      onMouseLeave={() => {
        setRulerMouse(null);
        onCursorLeave?.();
      }}
      onClick={(e) => {
        if (e.target === containerRef.current) {
          onSelectElement("", false);
        }
      }}
      onContextMenu={(e) => {
        if (
          e.target === containerRef.current ||
          e.target === artboardRef.current
        ) {
          e.preventDefault();
          onContextMenuCanvas?.(e);
        }
      }}
    >
      {/* Background Dot Grid */}
      {showGrid && (
        <div
          className="absolute inset-0 pointer-events-none opacity-25"
          style={{
            backgroundImage: `radial-gradient(circle, #64748b 1.2px, transparent 1.2px)`,
            backgroundSize: `${(gridSize || 20) * scale}px ${(gridSize || 20) * scale}px`,
            backgroundPosition: `${panX}px ${panY}px`,
          }}
        />
      )}

      {/* Scaled and Panned Workspace Canvas (hardware-accelerated, zero-jitter transform) */}
      <div
        className="absolute origin-top-left"
        style={{
          transform: `translate3d(${panX}px, ${panY}px, 0) scale(${scale})`,
          willChange: isPanning ? "transform" : "auto",
          width: `${slide.width}px`,
          height: `${slide.height}px`,
        }}
      >
        <ArtboardRenderer
          ref={artboardRef}
          slide={slide}
          scale={scale}
          snapToGrid={snapToGrid}
          gridSize={gridSize}
          userGuides={userGuides}
          selectedElementIds={selectedElementIds}
          selectedElements={selectedElements}
          onSelectElement={onSelectElement}
          onUpdateElement={onUpdateElement}
          onUpdateElementLive={onUpdateElementLive}
          onMoveSelectedLive={onMoveSelectedLive}
          onCommitHistory={onCommitHistory}
          onDuplicateSelected={onDuplicateSelected}
          onExplodeElement={onExplodeElement}
          onContextMenuElement={onContextMenuElement}
          slideNumberInfo={slideNumberInfo}
          allSlides={allSlides}
          onNavigateSlide={onNavigateSlide}
        />

        {/* User Custom Guidelines (Figma Style) */}
        {userGuides.map((g) => {
          if (draggingGuide?.id === g.id) return null;
          return (
            <div
              key={g.id}
              onPointerDown={(e) => handleStartGuideMove(e, g)}
              onDoubleClick={(e) => {
                e.stopPropagation();
                setUserGuides((prev) => prev.filter((item) => item.id !== g.id));
              }}
              title={`${g.type.toUpperCase()}: ${g.pos}px (Seret untuk memindahkan, klik 2x untuk hapus)`}
              className={`absolute pointer-events-auto z-40 group cursor-grab active:cursor-grabbing ${
                g.type === "x"
                  ? "top-0 bottom-0 border-l border-dashed border-sky-400 shadow-[0_0_8px_rgba(56,189,248,0.8)] hover:border-sky-300"
                  : "left-0 right-0 border-t border-dashed border-sky-400 shadow-[0_0_8px_rgba(56,189,248,0.8)] hover:border-sky-300"
              }`}
              data-export-ignore="true"
              style={
                g.type === "x" ? { left: `${g.pos}px` } : { top: `${g.pos}px` }
              }
            >
              <div
                className={`absolute px-1.5 py-0.5 rounded bg-sky-500 text-slate-950 font-mono text-[9px] font-bold shadow-md opacity-0 group-hover:opacity-100 transition-opacity select-none ${
                  g.type === "x"
                    ? "top-2 -translate-x-1/2"
                    : "left-2 -translate-y-1/2"
                }`}
              >
                {g.type.toUpperCase()}: {g.pos}px ✕
              </div>
            </div>
          );
        })}

        {/* Live Dragging Guideline Overlay */}
        {draggingGuide && (
          <div
            className={`absolute pointer-events-none z-50 ${
              draggingGuide.type === "x"
                ? "top-0 bottom-0 border-l-2 border-dashed border-cyan-300 shadow-[0_0_12px_rgba(6,182,212,0.9)]"
                : "left-0 right-0 border-t-2 border-dashed border-cyan-300 shadow-[0_0_12px_rgba(6,182,212,0.9)]"
            }`}
            data-export-ignore="true"
            style={
              draggingGuide.type === "x"
                ? { left: `${draggingGuide.pos}px` }
                : { top: `${draggingGuide.pos}px` }
            }
          >
            <div
              className={`absolute px-2 py-0.5 rounded-full font-mono text-[10px] font-bold shadow-lg flex items-center gap-1.5 backdrop-blur-md ${
                draggingGuide.pos < 0 ||
                draggingGuide.pos >
                  (draggingGuide.type === "x" ? slide.width : slide.height)
                  ? "bg-rose-500/95 text-white border border-rose-300"
                  : "bg-cyan-500 text-slate-950 border border-cyan-200"
              } ${
                draggingGuide.type === "x"
                  ? "top-4 -translate-x-1/2"
                  : "left-4 -translate-y-1/2"
              }`}
            >
              <span>
                {draggingGuide.type.toUpperCase()}: {Math.round(draggingGuide.pos)}px
              </span>
              {draggingGuide.pos < 0 ||
              draggingGuide.pos >
                (draggingGuide.type === "x" ? slide.width : slide.height) ? (
                <span className="text-[9px] font-semibold text-rose-100">
                  (Lepas untuk hapus)
                </span>
              ) : (
                <span className="text-[9px] font-semibold text-slate-800">
                  (Lepaskan di kanvas)
                </span>
              )}
            </div>
          </div>
        )}

        {/* Safe Margin (8% inset) */}
        {showSafeMargin && (
          <div
            className="absolute pointer-events-none border border-dashed border-emerald-500/60 rounded z-30 select-none shadow-[inset_0_0_20px_rgba(16,185,129,0.05)]"
            data-export-ignore="true"
            style={{
              left: `${slide.width * 0.08}px`,
              top: `${slide.height * 0.08}px`,
              width: `${slide.width * 0.84}px`,
              height: `${slide.height * 0.84}px`,
            }}
          >
            <span className="absolute top-2 right-2 text-[10px] font-mono text-emerald-400 font-semibold bg-slate-950/85 px-2 py-0.5 rounded border border-emerald-500/30">
              Safe Margin (84%)
            </span>
          </div>
        )}
      </div>

      {/* Marquee Selection Rectangle Overlay (Crisp Viewport-Level Canvas Box) */}
      {marquee && (
        <div
          className="absolute border border-indigo-400 bg-indigo-500/20 pointer-events-none z-50 rounded-sm shadow-sm"
          data-export-ignore="true"
          style={{
            left: `${Math.min(marquee.containerStartX, marquee.containerCurrentX)}px`,
            top: `${Math.min(marquee.containerStartY, marquee.containerCurrentY)}px`,
            width: `${Math.abs(marquee.containerCurrentX - marquee.containerStartX)}px`,
            height: `${Math.abs(marquee.containerCurrentY - marquee.containerStartY)}px`,
          }}
        />
      )}

      {/* Interactive Pixel Rulers (Top & Left) */}
      {showRulers &&
        (() => {
          const RULER_THICKNESS = 20; // 20px corresponds to w-5 and h-5
          // SVG coordinate offsets to perfectly align ruler with artboard (panX, panY)
          const artboardSvgX = panX - RULER_THICKNESS;
          const artboardSvgY = panY - RULER_THICKNESS;
          const artboardSvgW = slide.width * scale;
          const artboardSvgH = slide.height * scale;

          const tickStep = scale < 0.35 ? 200 : scale < 0.85 ? 100 : 50;
          const hTicks: { val: number; x: number; isTerminal?: boolean }[] = [];
          for (let val = 0; val <= slide.width; val += tickStep) {
            hTicks.push({ val, x: artboardSvgX + val * scale });
          }
          if (slide.width % tickStep !== 0) {
            hTicks.push({ val: slide.width, x: artboardSvgX + artboardSvgW, isTerminal: true });
          }

          const vTicks: { val: number; y: number; isTerminal?: boolean }[] = [];
          for (let val = 0; val <= slide.height; val += tickStep) {
            vTicks.push({ val, y: artboardSvgY + val * scale });
          }
          if (slide.height % tickStep !== 0) {
            vTicks.push({ val: slide.height, y: artboardSvgY + artboardSvgH, isTerminal: true });
          }

          return (
            <>
              {/* Top-Left Corner Block with Clear All Guides */}
              <div
                onClick={() => {
                  if (userGuides.length > 0) {
                    setUserGuides([]);
                  }
                }}
                title={
                  userGuides.length > 0
                    ? `Klik untuk bersihkan semua (${userGuides.length}) garis pandu`
                    : "Penggaris Piksel"
                }
                className={`absolute top-0 left-0 w-5 h-5 border-r border-b z-30 flex items-center justify-center text-[8px] font-mono font-bold select-none transition-colors ${
                  userGuides.length > 0
                    ? "bg-sky-600 border-sky-500 text-white cursor-pointer hover:bg-rose-600 hover:border-rose-500 shadow"
                    : "bg-slate-100 dark:bg-slate-950 border-slate-300 dark:border-slate-800 text-slate-500 dark:text-slate-400 pointer-events-none"
                }`}
                data-export-ignore="true"
              >
                {userGuides.length > 0 ? "✕" : "px"}
              </div>

              {/* Top Horizontal Ruler */}
              <div
                onPointerDown={(e) => handleStartRulerDrag(e, "y")}
                title="Seret ke bawah untuk membuat Garis Pandu Horisontal (Y), atau klik untuk Garis Pandu Vertikal (X)"
                className="absolute top-0 left-5 right-0 h-5 bg-white/95 dark:bg-slate-950/90 backdrop-blur-sm border-b border-slate-200 dark:border-slate-800/80 z-20 pointer-events-auto cursor-crosshair overflow-hidden select-none hover:bg-slate-50 dark:hover:bg-slate-900/90 transition-colors"
                data-export-ignore="true"
              >
                <svg className="w-full h-full pointer-events-none">
                  {/* Active Artboard Span Highlight Bar */}
                  <line
                    x1={artboardSvgX}
                    y1={19}
                    x2={artboardSvgX + artboardSvgW}
                    y2={19}
                    stroke="#6366f1"
                    strokeWidth={2.5}
                    strokeLinecap="round"
                  />
                  {/* Start bracket tick (0px) */}
                  <line
                    x1={artboardSvgX}
                    y1={8}
                    x2={artboardSvgX}
                    y2={20}
                    stroke="#818cf8"
                    strokeWidth={1.5}
                  />
                  {/* End bracket tick (width px) */}
                  <line
                    x1={artboardSvgX + artboardSvgW}
                    y1={8}
                    x2={artboardSvgX + artboardSvgW}
                    y2={20}
                    stroke="#818cf8"
                    strokeWidth={1.5}
                  />

                  {/* Mouse position tracking cursor */}
                  {rulerMouse && (
                    <line
                      x1={rulerMouse.x - RULER_THICKNESS}
                      y1={0}
                      x2={rulerMouse.x - RULER_THICKNESS}
                      y2={20}
                      stroke="#38bdf8"
                      strokeWidth={1.5}
                    />
                  )}

                  {hTicks.map(({ val, x, isTerminal }) => (
                    <g key={`${val}-${isTerminal ? "term" : "tick"}`} transform={`translate(${x}, 0)`}>
                      <line
                        x1={0}
                        y1={isTerminal || val === 0 ? 8 : 12}
                        x2={0}
                        y2={20}
                        stroke={isTerminal || val === 0 ? "#6366f1" : "rgba(148, 163, 184, 0.55)"}
                        strokeWidth={isTerminal || val === 0 ? 1.5 : 1}
                      />
                      <text
                        x={3}
                        y={10}
                        className={
                          isTerminal || val === 0
                            ? "fill-indigo-600 dark:fill-indigo-400 font-bold"
                            : "fill-slate-600 dark:fill-slate-400 font-normal"
                        }
                        fontSize={8}
                        fontFamily="monospace"
                        dominantBaseline="central"
                      >
                        {val}
                      </text>
                    </g>
                  ))}
                </svg>
              </div>

              {/* Left Vertical Ruler */}
              <div
                onPointerDown={(e) => handleStartRulerDrag(e, "x")}
                title="Seret ke kanan untuk membuat Garis Pandu Vertikal (X), atau klik untuk Garis Pandu Horisontal (Y)"
                className="absolute top-5 left-0 bottom-0 w-5 bg-white/95 dark:bg-slate-950/90 backdrop-blur-sm border-r border-slate-200 dark:border-slate-800/80 z-20 pointer-events-auto cursor-crosshair overflow-hidden select-none hover:bg-slate-50 dark:hover:bg-slate-900/90 transition-colors"
                data-export-ignore="true"
              >
                <svg className="w-full h-full pointer-events-none">
                  {/* Active Artboard Span Highlight Bar */}
                  <line
                    x1={19}
                    y1={artboardSvgY}
                    x2={19}
                    y2={artboardSvgY + artboardSvgH}
                    stroke="#6366f1"
                    strokeWidth={2.5}
                    strokeLinecap="round"
                  />
                  {/* Start bracket tick (0px) */}
                  <line
                    x1={12}
                    y1={artboardSvgY}
                    x2={20}
                    y2={artboardSvgY}
                    stroke="#6366f1"
                    strokeWidth={1.5}
                  />
                  {/* End bracket tick (height px) */}
                  <line
                    x1={12}
                    y1={artboardSvgY + artboardSvgH}
                    x2={20}
                    y2={artboardSvgY + artboardSvgH}
                    stroke="#6366f1"
                    strokeWidth={1.5}
                  />

                  {/* Mouse position tracking cursor */}
                  {rulerMouse && (
                    <line
                      x1={0}
                      y1={rulerMouse.y - RULER_THICKNESS}
                      x2={20}
                      y2={rulerMouse.y - RULER_THICKNESS}
                      stroke="#38bdf8"
                      strokeWidth={1.5}
                    />
                  )}

                  {vTicks.map(({ val, y, isTerminal }) => (
                    <g key={`${val}-${isTerminal ? "term" : "tick"}`} transform={`translate(0, ${y})`}>
                      <line
                        x1={isTerminal || val === 0 ? 12 : 15}
                        y1={0}
                        x2={20}
                        y2={0}
                        stroke={isTerminal || val === 0 ? "#6366f1" : "rgba(148, 163, 184, 0.55)"}
                        strokeWidth={isTerminal || val === 0 ? 1.5 : 1}
                      />
                      <text
                        x={3}
                        y={10.5}
                        className={
                          isTerminal || val === 0
                            ? "fill-indigo-600 dark:fill-indigo-400 font-bold"
                            : "fill-slate-600 dark:fill-slate-400 font-normal"
                        }
                        fontSize={8}
                        fontFamily="monospace"
                        textAnchor="start"
                        dominantBaseline="central"
                        transform="rotate(-90)"
                      >
                        {val}
                      </text>
                    </g>
                  ))}
                </svg>
              </div>
            </>
          );
        })()}
    </div>
  );
};
