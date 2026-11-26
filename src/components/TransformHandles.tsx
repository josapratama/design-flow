import React, { useState, useRef } from "react";
import { Copy, Lock, Unlock, Download, Sparkles } from "lucide-react";
import { DesignElement } from "../types";
import { soundEffects } from "../utils/audioEffects";
import { useTranslation } from "../i18n/PolyglotContext";
import { isExplodable, explodeCompound } from "../utils/componentExploder";

interface TransformHandlesProps {
  element: DesignElement;
  scale: number;
  snapToGrid?: boolean;
  gridSize?: number;
  userGuides?: { id: string; type: "x" | "y"; pos: number }[];
  artboardWidth?: number;
  artboardHeight?: number;
  selectedElements: DesignElement[];
  allElements?: DesignElement[];
  onUpdateLive: (updates: Partial<DesignElement>) => void;
  onMoveSelectedLive: (
    deltaX: number,
    deltaY: number,
    basePositions: Map<string, { x: number; y: number }>,
  ) => void;
  onCommitHistory: () => void;
  onDuplicateSelected?: () => void;
  onExplodeElement?: (
    elementId: string,
    replacementElements: DesignElement[],
  ) => void;
  onGuideLinesChange?: (
    guides: {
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
    } | null,
  ) => void;
}

export const TransformHandles: React.FC<TransformHandlesProps> = ({
  element,
  scale,
  snapToGrid = true,
  gridSize = 20,
  userGuides = [],
  artboardWidth,
  artboardHeight,
  selectedElements,
  allElements = [],
  onUpdateLive,
  onMoveSelectedLive,
  onCommitHistory,
  onDuplicateSelected,
  onExplodeElement,
  onGuideLinesChange,
}) => {
  const { t } = useTranslation();
  const [isDragging, setIsDragging] = useState(false);
  const [isRotating, setIsRotating] = useState(false);
  const [isAltDuplicating, setIsAltDuplicating] = useState(false);
  const [resizingDims, setResizingDims] = useState<{
    w: number;
    h: number;
    x?: number;
    y?: number;
    isProportional?: boolean;
  } | null>(null);
  const hasPlayedSnap = useRef(false);

  // Keep latest selected elements available to drag handlers so Alt+drag
  // duplication (which updates the selection asynchronously) moves the freshly
  // duplicated elements rather than the stale originals.
  const selectedElementsRef = useRef(selectedElements);
  selectedElementsRef.current = selectedElements;

  const applySnap = (val: number): number => {
    if (!snapToGrid) return Math.round(val);
    return Math.round(val / gridSize) * gridSize;
  };

  // 1. Resize handler
  const handleResizePointerDown = (
    e: React.PointerEvent,
    direction: "nw" | "n" | "ne" | "e" | "se" | "s" | "sw" | "w",
  ) => {
    if (element.locked) return;
    e.stopPropagation();
    e.preventDefault();

    const startX = e.clientX;
    const startY = e.clientY;
    const initialWidth = element.width;
    const initialHeight = element.height;
    const initialX = element.x;
    const initialY = element.y;
    const initialRatio = initialWidth / initialHeight;
    const isCorner = ["nw", "ne", "se", "sw"].includes(direction);

    const handlePointerMove = (moveEvent: PointerEvent) => {
      const deltaX = (moveEvent.clientX - startX) / scale;
      const deltaY = (moveEvent.clientY - startY) / scale;

      let newWidth = initialWidth;
      let newHeight = initialHeight;
      let newX = initialX;
      let newY = initialY;

      if (direction.includes("e"))
        newWidth = Math.max(20, applySnap(initialWidth + deltaX));
      if (direction.includes("s"))
        newHeight = Math.max(20, applySnap(initialHeight + deltaY));
      if (direction.includes("w")) {
        const potentialWidth = initialWidth - deltaX;
        if (potentialWidth > 20) {
          newWidth = applySnap(potentialWidth);
          newX = snapToGrid
            ? Math.round((initialX + deltaX) / gridSize) * gridSize
            : Math.round(initialX + deltaX);
        }
      }
      if (direction.includes("n")) {
        const potentialHeight = initialHeight - deltaY;
        if (potentialHeight > 20) {
          newHeight = applySnap(potentialHeight);
          newY = snapToGrid
            ? Math.round((initialY + deltaY) / gridSize) * gridSize
            : Math.round(initialY + deltaY);
        }
      }

      // Proportional Aspect Ratio Lock on Corner Drag + Shift key (or auto-locked for images, avatars, qr-codes, circles)
      const isMediaLocked = ["image", "avatar", "qr-code", "circle"].includes(
        element.type,
      );
      const isProportional = isCorner && (moveEvent.shiftKey || isMediaLocked);

      if (isProportional) {
        if (Math.abs(deltaX) >= Math.abs(deltaY)) {
          newHeight = Math.max(20, Math.round(newWidth / initialRatio));
          if (direction.includes("n")) {
            newY = initialY + (initialHeight - newHeight);
          }
        } else {
          newWidth = Math.max(20, Math.round(newHeight * initialRatio));
          if (direction.includes("w")) {
            newX = initialX + (initialWidth - newWidth);
          }
        }
      }

      // --- Magnetic snap to sibling edges during resize ---
      if (snapToGrid) {
        const snapThreshold = 8 / scale;
        const siblings = allElements.filter(
          (s) => !s.hidden && s.id !== element.id,
        );

        if (direction.includes("e") || direction.includes("w")) {
          const curRight = newX + newWidth;
          for (const sib of siblings) {
            if (Math.abs(curRight - sib.x) < snapThreshold) {
              newWidth = sib.x - newX;
              break;
            }
            if (Math.abs(curRight - (sib.x + sib.width)) < snapThreshold) {
              newWidth = sib.x + sib.width - newX;
              break;
            }
            if (
              direction.includes("w") &&
              Math.abs(newX - sib.x) < snapThreshold
            ) {
              const diff = sib.x - newX;
              newX = sib.x;
              newWidth -= diff;
              break;
            }
            if (
              direction.includes("w") &&
              Math.abs(newX - (sib.x + sib.width)) < snapThreshold
            ) {
              const diff = sib.x + sib.width - newX;
              newX = sib.x + sib.width;
              newWidth -= diff;
              break;
            }
          }
        }
        if (direction.includes("s") || direction.includes("n")) {
          const curBottom = newY + newHeight;
          for (const sib of siblings) {
            if (Math.abs(curBottom - sib.y) < snapThreshold) {
              newHeight = sib.y - newY;
              break;
            }
            if (Math.abs(curBottom - (sib.y + sib.height)) < snapThreshold) {
              newHeight = sib.y + sib.height - newY;
              break;
            }
            if (
              direction.includes("n") &&
              Math.abs(newY - sib.y) < snapThreshold
            ) {
              const diff = sib.y - newY;
              newY = sib.y;
              newHeight -= diff;
              break;
            }
            if (
              direction.includes("n") &&
              Math.abs(newY - (sib.y + sib.height)) < snapThreshold
            ) {
              const diff = sib.y + sib.height - newY;
              newY = sib.y + sib.height;
              newHeight -= diff;
              break;
            }
          }
        }
        newWidth = Math.max(20, newWidth);
        newHeight = Math.max(20, newHeight);
      }
      // --- end snap ---

      setResizingDims({
        w: newWidth,
        h: newHeight,
        x: newX,
        y: newY,
        isProportional,
      });
      onUpdateLive({ width: newWidth, height: newHeight, x: newX, y: newY });
    };

    const handlePointerUp = () => {
      setResizingDims(null);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
      onCommitHistory();
    };

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerUp);
  };

  // 2. Drag element position (moves ALL selected elements together + Magnetic Center Guides)
  const handleDragPointerDown = (e: React.PointerEvent) => {
    if (isRotating || element.locked) return;
    e.stopPropagation();

    // Alt + Drag quick duplication (Figma / Illustrator style).
    // The store update that creates the duplicates is asynchronous, so the freshly
    // duplicated elements only become the active selection after a re-render.
    // Capturing base positions eagerly (now) would snapshot the ORIGINALS and the
    // drag would end up moving them instead of the copies. We therefore capture the
    // base positions lazily on the first pointermove, reading the latest selection
    // from selectedElementsRef.
    const isAltDuplicate = e.altKey && onDuplicateSelected;
    if (isAltDuplicate) {
      onDuplicateSelected();
      setIsAltDuplicating(true);
    }

    const startX = e.clientX;
    const startY = e.clientY;

    // Base positions of the elements being dragged, plus the sibling set used for
    // magnetic snapping. Eagerly initialized for normal drags; re-derived on the
    // first move for Alt-duplicate drags once the new selection is available.
    let basePositions = new Map<string, { x: number; y: number }>();
    let selectedIdSet = new Set<string>();
    let siblings = allElements.filter((s) => !s.hidden);
    let baseCaptured = false;

    // Bounding box of the WHOLE selection. Snapping uses this box so that
    // dragging several elements aligns the group (not just the primary one).
    let bx = element.x;
    let by = element.y;
    let bw = element.width;
    let bh = element.height;

    const captureBase = () => {
      baseCaptured = true;
      const current = selectedElementsRef.current;
      basePositions = new Map();
      selectedIdSet = new Set(current.map((s) => s.id));
      siblings = allElements.filter(
        (s) => !selectedIdSet.has(s.id) && !s.hidden,
      );
      current.forEach((el) => {
        basePositions.set(el.id, { x: el.x, y: el.y });
      });
      if (current.length > 0) {
        const minX = Math.min(...current.map((s) => s.x));
        const minY = Math.min(...current.map((s) => s.y));
        const maxX = Math.max(...current.map((s) => s.x + s.width));
        const maxY = Math.max(...current.map((s) => s.y + s.height));
        bx = minX;
        by = minY;
        bw = maxX - minX;
        bh = maxY - minY;
      }
    };

    if (!isAltDuplicate) captureBase();

    setIsDragging(true);

    const handlePointerMove = (moveEvent: PointerEvent) => {
      if (!baseCaptured) captureBase();
      const deltaX = (moveEvent.clientX - startX) / scale;
      const deltaY = (moveEvent.clientY - startY) / scale;

      let finalDeltaX = snapToGrid
        ? Math.round((bx + deltaX) / gridSize) * gridSize - bx
        : Math.round(deltaX);
      let finalDeltaY = snapToGrid
        ? Math.round((by + deltaY) / gridSize) * gridSize - by
        : Math.round(deltaY);

      const guides: {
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
      } = {};
      const snapThreshold = 7;

      // Sibling set for magnetic snapping is derived in captureBase() above.

      // 1. Magnetic Snapping on X Axis
      // 1a. Artboard Center X & Canvas Edges (Left & Right)
      if (artboardWidth) {
        const potentialCenterX = bx + finalDeltaX + bw / 2;
        const artboardMidX = Math.round(artboardWidth / 2);
        const curLeft = bx + finalDeltaX;
        const curRight = curLeft + bw;

        if (Math.abs(potentialCenterX - artboardMidX) <= 12) {
          finalDeltaX = Math.round(artboardMidX - bw / 2 - bx);
          guides.x = artboardMidX;
          guides.labelX = t("guides.slideCenter", { px: artboardMidX });
        } else if (Math.abs(curLeft) <= 8) {
          finalDeltaX = -bx;
          guides.x = 0;
          guides.labelX = t("guides.slideLeftEdge");
        } else if (Math.abs(curRight - artboardWidth) <= 8) {
          finalDeltaX = artboardWidth - bw - bx;
          guides.x = artboardWidth;
          guides.labelX = t("guides.slideRightEdge", { px: artboardWidth });
        }
      }

      // 1b. Sibling Elements X alignment (Left, Center, Right)
      if (guides.x === undefined) {
        const curLeft = bx + finalDeltaX;
        const curRight = curLeft + bw;
        const curMidX = curLeft + bw / 2;

        for (const sib of siblings) {
          const sibLeft = sib.x;
          const sibRight = sib.x + sib.width;
          const sibMidX = sib.x + sib.width / 2;

          if (Math.abs(curLeft - sibLeft) <= snapThreshold) {
            finalDeltaX = sibLeft - bx;
            guides.x = sibLeft;
            guides.isElementSnap = true;
            guides.labelX = t("guides.alignLeft", { px: Math.round(sibLeft) });
            break;
          } else if (Math.abs(curRight - sibRight) <= snapThreshold) {
            finalDeltaX = sibRight - bw - bx;
            guides.x = sibRight;
            guides.isElementSnap = true;
            guides.labelX = t("guides.alignRight", { px: Math.round(sibRight) });
            break;
          } else if (Math.abs(curMidX - sibMidX) <= snapThreshold) {
            finalDeltaX = Math.round(sibMidX - bw / 2 - bx);
            guides.x = sibMidX;
            guides.isElementSnap = true;
            guides.labelX = t("guides.alignCenter", { px: Math.round(sibMidX) });
            break;
          } else if (Math.abs(curLeft - sibRight) <= snapThreshold) {
            finalDeltaX = sibRight - bx;
            guides.x = sibRight;
            guides.isElementSnap = true;
            guides.labelX = t("guides.snapRight", { px: Math.round(sibRight) });
            break;
          } else if (Math.abs(curRight - sibLeft) <= snapThreshold) {
            finalDeltaX = sibLeft - bw - bx;
            guides.x = sibLeft;
            guides.isElementSnap = true;
            guides.labelX = t("guides.snapLeft", { px: Math.round(sibLeft) });
            break;
          }
        }
      }

      // 1c. Magnetic Snapping to User Custom Guidelines (X axis)
      if (guides.x === undefined && userGuides && userGuides.length > 0) {
        const curLeft = bx + finalDeltaX;
        const curRight = curLeft + bw;
        const curMidX = curLeft + bw / 2;

        for (const g of userGuides) {
          if (g.type !== "x") continue;
          if (Math.abs(curLeft - g.pos) <= snapThreshold) {
            finalDeltaX = g.pos - bx;
            guides.x = g.pos;
            guides.isElementSnap = true;
            guides.labelX = t("guides.guideX", { px: Math.round(g.pos) });
            break;
          } else if (Math.abs(curRight - g.pos) <= snapThreshold) {
            finalDeltaX = g.pos - bw - bx;
            guides.x = g.pos;
            guides.isElementSnap = true;
            guides.labelX = t("guides.guideX", { px: Math.round(g.pos) });
            break;
          } else if (Math.abs(curMidX - g.pos) <= snapThreshold) {
            finalDeltaX = Math.round(g.pos - bw / 2 - bx);
            guides.x = g.pos;
            guides.isElementSnap = true;
            guides.labelX = t("guides.guideX", { px: Math.round(g.pos) });
            break;
          }
        }
      }

      // 1d. Equidistant Spacing on X Axis (Smart Equal Spacing between Left & Right Siblings)
      if (guides.x === undefined && siblings.length >= 2) {
        const curLeft = bx + finalDeltaX;
        const curRight = curLeft + bw;
        const leftSiblings = siblings.filter((s) => s.x + s.width <= curLeft + 24);
        const rightSiblings = siblings.filter((s) => s.x >= curRight - 24);

        for (const lSib of leftSiblings) {
          const gapLeft = curLeft - (lSib.x + lSib.width);
          if (gapLeft < 6) continue;
          for (const rSib of rightSiblings) {
            const gapRight = rSib.x - curRight;
            if (gapRight < 6) continue;

            if (Math.abs(gapLeft - gapRight) <= snapThreshold) {
              const equalGap = Math.round((gapLeft + gapRight) / 2);
              finalDeltaX = Math.round(lSib.x + lSib.width + equalGap - bx);
              guides.x = Math.round(bx + finalDeltaX);
              guides.isElementSnap = true;
              guides.labelX = `↔ ${t("guides.equalGapX", { px: equalGap })} ↔`;
              guides.equidistant = {
                axis: "x",
                gap: equalGap,
                gap1Box: {
                  x: lSib.x + lSib.width,
                  y: Math.min(lSib.y, by + finalDeltaY),
                  w: equalGap,
                  h: Math.max(lSib.height, bh),
                },
                gap2Box: {
                  x: bx + finalDeltaX + bw,
                  y: Math.min(rSib.y, by + finalDeltaY),
                  w: equalGap,
                  h: Math.max(rSib.height, bh),
                },
              };
              break;
            }
          }
          if (guides.equidistant) break;
        }
      }

      // 2. Magnetic Snapping on Y Axis
      // 2a. Artboard Center Y & Canvas Edges (Top & Bottom)
      if (artboardHeight) {
        const potentialCenterY = by + finalDeltaY + bh / 2;
        const artboardMidY = Math.round(artboardHeight / 2);
        const curTop = by + finalDeltaY;
        const curBottom = curTop + bh;

        if (Math.abs(potentialCenterY - artboardMidY) <= 12) {
          finalDeltaY = Math.round(artboardMidY - bh / 2 - by);
          guides.y = artboardMidY;
          guides.labelY = t("guides.slideCenterY", { px: artboardMidY });
        } else if (Math.abs(curTop) <= 8) {
          finalDeltaY = -by;
          guides.y = 0;
          guides.labelY = t("guides.slideTopEdge");
        } else if (Math.abs(curBottom - artboardHeight) <= 8) {
          finalDeltaY = artboardHeight - bh - by;
          guides.y = artboardHeight;
          guides.labelY = t("guides.slideBottomEdge", { px: artboardHeight });
        }
      }

      // 2b. Sibling Elements Y alignment (Top, Center, Bottom)
      if (guides.y === undefined) {
        const curTop = by + finalDeltaY;
        const curBottom = curTop + bh;
        const curMidY = curTop + bh / 2;

        for (const sib of siblings) {
          const sibTop = sib.y;
          const sibBottom = sib.y + sib.height;
          const sibMidY = sib.y + sib.height / 2;

          if (Math.abs(curTop - sibTop) <= snapThreshold) {
            finalDeltaY = sibTop - by;
            guides.y = sibTop;
            guides.isElementSnap = true;
            guides.labelY = t("guides.alignTop", { px: Math.round(sibTop) });
            break;
          } else if (Math.abs(curBottom - sibBottom) <= snapThreshold) {
            finalDeltaY = sibBottom - bh - by;
            guides.y = sibBottom;
            guides.isElementSnap = true;
            guides.labelY = t("guides.alignBottom", { px: Math.round(sibBottom) });
            break;
          } else if (Math.abs(curMidY - sibMidY) <= snapThreshold) {
            finalDeltaY = Math.round(sibMidY - bh / 2 - by);
            guides.y = sibMidY;
            guides.isElementSnap = true;
            guides.labelY = t("guides.alignCenter", { px: Math.round(sibMidY) });
            break;
          } else if (Math.abs(curTop - sibBottom) <= snapThreshold) {
            finalDeltaY = sibBottom - by;
            guides.y = sibBottom;
            guides.isElementSnap = true;
            guides.labelY = t("guides.snapBottom", { px: Math.round(sibBottom) });
            break;
          } else if (Math.abs(curBottom - sibTop) <= snapThreshold) {
            finalDeltaY = sibTop - bh - by;
            guides.y = sibTop;
            guides.isElementSnap = true;
            guides.labelY = t("guides.snapTop", { px: Math.round(sibTop) });
            break;
          }
        }
      }

      // 2c. Magnetic Snapping to User Custom Guidelines (Y axis)
      if (guides.y === undefined && userGuides && userGuides.length > 0) {
        const curTop = by + finalDeltaY;
        const curBottom = curTop + bh;
        const curMidY = curTop + bh / 2;

        for (const g of userGuides) {
          if (g.type !== "y") continue;
          if (Math.abs(curTop - g.pos) <= snapThreshold) {
            finalDeltaY = g.pos - by;
            guides.y = g.pos;
            guides.isElementSnap = true;
            guides.labelY = t("guides.guideY", { px: Math.round(g.pos) });
            break;
          } else if (Math.abs(curBottom - g.pos) <= snapThreshold) {
            finalDeltaY = g.pos - bh - by;
            guides.y = g.pos;
            guides.isElementSnap = true;
            guides.labelY = t("guides.guideY", { px: Math.round(g.pos) });
            break;
          } else if (Math.abs(curMidY - g.pos) <= snapThreshold) {
            finalDeltaY = Math.round(g.pos - bh / 2 - by);
            guides.y = g.pos;
            guides.isElementSnap = true;
            guides.labelY = t("guides.guideY", { px: Math.round(g.pos) });
            break;
          }
        }
      }

      // 2d. Equidistant Spacing on Y Axis (Smart Equal Spacing between Top & Bottom Siblings)
      if (guides.y === undefined && siblings.length >= 2) {
        const curTop = by + finalDeltaY;
        const curBottom = curTop + bh;
        const topSiblings = siblings.filter((s) => s.y + s.height <= curTop + 24);
        const bottomSiblings = siblings.filter((s) => s.y >= curBottom - 24);

        for (const tSib of topSiblings) {
          const gapTop = curTop - (tSib.y + tSib.height);
          if (gapTop < 6) continue;
          for (const bSib of bottomSiblings) {
            const gapBottom = bSib.y - curBottom;
            if (gapBottom < 6) continue;

            if (Math.abs(gapTop - gapBottom) <= snapThreshold) {
              const equalGap = Math.round((gapTop + gapBottom) / 2);
              finalDeltaY = Math.round(tSib.y + tSib.height + equalGap - by);
              guides.y = Math.round(by + finalDeltaY);
              guides.isElementSnap = true;
              guides.labelY = `↕ ${t("guides.equalGapY", { px: equalGap })} ↕`;
              guides.equidistant = {
                axis: "y",
                gap: equalGap,
                gap1Box: {
                  x: Math.min(tSib.x, bx + finalDeltaX),
                  y: tSib.y + tSib.height,
                  w: Math.max(tSib.width, bw),
                  h: equalGap,
                },
                gap2Box: {
                  x: Math.min(bSib.x, bx + finalDeltaX),
                  y: by + finalDeltaY + bh,
                  w: Math.max(bSib.width, bw),
                  h: equalGap,
                },
              };
              break;
            }
          }
          if (guides.equidistant) break;
        }
      }

      // Play subtle snap sound when entering snap state
      const isSnapped = guides.x !== undefined || guides.y !== undefined;
      if (isSnapped && !hasPlayedSnap.current) {
        soundEffects.playSnapSound();
        hasPlayedSnap.current = true;
      } else if (!isSnapped) {
        hasPlayedSnap.current = false;
      }

      onGuideLinesChange?.(isSnapped ? guides : null);
      onMoveSelectedLive(finalDeltaX, finalDeltaY, basePositions);
    };

    const handlePointerUp = () => {
      setIsDragging(false);
      setIsAltDuplicating(false);
      hasPlayedSnap.current = false;
      onGuideLinesChange?.(null);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
      onCommitHistory();
    };

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerUp);
  };

  // 3. Rotation handle
  const handleRotatePointerDown = (e: React.PointerEvent) => {
    if (element.locked) return;
    e.stopPropagation();
    e.preventDefault();
    setIsRotating(true);

    const target = e.currentTarget.parentElement as HTMLElement;
    const rect = target.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const handlePointerMove = (moveEvent: PointerEvent) => {
      const mouseX = moveEvent.clientX;
      const mouseY = moveEvent.clientY;

      const rad = Math.atan2(mouseY - centerY, mouseX - centerX);
      let deg = Math.round((rad * 180) / Math.PI + 90);
      if (deg < 0) deg += 360;

      // Snap to 15 degrees if Shift is held
      if (moveEvent.shiftKey) {
        deg = Math.round(deg / 15) * 15;
      }

      onUpdateLive({ rotation: deg % 360 });
    };

    const handlePointerUp = () => {
      setIsRotating(false);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
      onCommitHistory();
    };

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerUp);
  };

  const handleSize = 9 / scale;
  const offset = -handleSize / 2;

  const handleStyle = (cursor: string) => ({
    width: `${handleSize}px`,
    height: `${handleSize}px`,
    cursor,
  });

  if (element.locked) {
    return (
      <div
        className="transform-handles absolute inset-0 pointer-events-auto border-2 border-dashed border-amber-500/80 rounded-[2px]"
        data-export-ignore="true"
        style={{
          outline: "1px solid rgba(245, 158, 11, 0.3)",
          cursor: "not-allowed",
        }}
      >
        <div
          className="absolute -top-7 left-0 px-2 py-0.5 text-[10px] font-mono text-amber-300 bg-amber-950/95 border border-amber-500/50 rounded shadow-lg pointer-events-none whitespace-nowrap flex items-center gap-1.5"
          data-export-ignore="true"
        >
          <span>🔒 Terkunci</span>
          <span className="text-amber-400/80 font-sans text-[9px]">
            (Buka kunci di panel untuk mengedit)
          </span>
        </div>
      </div>
    );
  }

  return (
    <div
      className="transform-handles absolute inset-0 pointer-events-auto border-2 border-indigo-500 rounded-[2px]"
      data-export-ignore="true"
      style={{
        outline: "1px solid rgba(99, 102, 241, 0.4)",
        cursor: isDragging ? "grabbing" : "grab",
      }}
      onPointerDown={handleDragPointerDown}
    >
      {/* Rotation Stalk and Handle */}
      <div
        className="absolute left-1/2 -top-6 -translate-x-1/2 flex flex-col items-center pointer-events-auto"
        data-export-ignore="true"
      >
        <div
          className="w-3.5 h-3.5 bg-white border-2 border-indigo-600 rounded-full shadow-md cursor-crosshair hover:scale-125 transition-transform"
          title="Putar Elemen (Tahan Shift untuk 15°)"
          onPointerDown={handleRotatePointerDown}
        />
        <div className="w-[1.5px] h-2.5 bg-indigo-500 pointer-events-none" />
      </div>

      {/* 8 Resize Handles */}
      <div
        className="absolute bg-white border-2 border-indigo-600 rounded-sm shadow-md"
        style={{
          ...handleStyle("nwse-resize"),
          top: `${offset}px`,
          left: `${offset}px`,
        }}
        onPointerDown={(e) => handleResizePointerDown(e, "nw")}
      />
      <div
        className="absolute bg-white border-2 border-indigo-600 rounded-sm shadow-md"
        style={{
          ...handleStyle("ns-resize"),
          top: `${offset}px`,
          left: "50%",
          transform: "translateX(-50%)",
        }}
        onPointerDown={(e) => handleResizePointerDown(e, "n")}
      />
      <div
        className="absolute bg-white border-2 border-indigo-600 rounded-sm shadow-md"
        style={{
          ...handleStyle("nesw-resize"),
          top: `${offset}px`,
          right: `${offset}px`,
        }}
        onPointerDown={(e) => handleResizePointerDown(e, "ne")}
      />
      <div
        className="absolute bg-white border-2 border-indigo-600 rounded-sm shadow-md"
        style={{
          ...handleStyle("ew-resize"),
          top: "50%",
          right: `${offset}px`,
          transform: "translateY(-50%)",
        }}
        onPointerDown={(e) => handleResizePointerDown(e, "e")}
      />
      <div
        className="absolute bg-white border-2 border-indigo-600 rounded-sm shadow-md"
        style={{
          ...handleStyle("nwse-resize"),
          bottom: `${offset}px`,
          right: `${offset}px`,
        }}
        onPointerDown={(e) => handleResizePointerDown(e, "se")}
      />
      <div
        className="absolute bg-white border-2 border-indigo-600 rounded-sm shadow-md"
        style={{
          ...handleStyle("ns-resize"),
          bottom: `${offset}px`,
          left: "50%",
          transform: "translateX(-50%)",
        }}
        onPointerDown={(e) => handleResizePointerDown(e, "s")}
      />
      <div
        className="absolute bg-white border-2 border-indigo-600 rounded-sm shadow-md"
        style={{
          ...handleStyle("nesw-resize"),
          bottom: `${offset}px`,
          left: `${offset}px`,
        }}
        onPointerDown={(e) => handleResizePointerDown(e, "sw")}
      />
      <div
        className="absolute bg-white border-2 border-indigo-600 rounded-sm shadow-md"
        style={{
          ...handleStyle("ew-resize"),
          top: "50%",
          left: `${offset}px`,
          transform: "translateY(-50%)",
        }}
        onPointerDown={(e) => handleResizePointerDown(e, "w")}
      />

      {/* Floating Coordinates, Live Resize Dimensions & Quick Action Toolbar */}
      <div
        className={`absolute -top-8 left-0 px-2 py-0.5 text-[10px] font-mono text-white rounded-lg shadow-lg pointer-events-auto whitespace-nowrap transition-all duration-75 flex items-center gap-2 select-none ${resizingDims
          ? "bg-amber-600 ring-2 ring-amber-400 scale-105 z-50 shadow-amber-500/30"
          : isDragging
            ? "bg-emerald-600 ring-1 ring-emerald-400"
            : "bg-slate-900/95 border border-slate-700/80 backdrop-blur-md"
          }`}
        data-export-ignore="true"
        onPointerDown={(e) => e.stopPropagation()}
      >
        {isDragging ? (
          <span className="flex items-center gap-1.5 font-mono text-[10px]">
            <span className="font-bold text-emerald-200">X: {Math.round(element.x)}</span>
            <span className="text-emerald-300/60">•</span>
            <span className="font-bold text-emerald-200">Y: {Math.round(element.y)}</span>
            <span className="text-emerald-300/60">•</span>
            <span>{element.width} × {element.height}</span>
          </span>
        ) : resizingDims ? (
          <span className="flex items-center gap-1.5 font-mono text-[10px]">
            <span className="font-bold text-amber-200">
              {Math.round(resizingDims.w)} × {Math.round(resizingDims.h)}
            </span>
            {resizingDims.isProportional && (
              <span className="px-1.5 py-0.2 rounded bg-amber-950/90 text-amber-300 font-bold text-[9px] border border-amber-400/50 shadow-xs">
                🔒 Rasio (Shift)
              </span>
            )}
            <span className="text-amber-300/60">•</span>
            <span>X: {Math.round(resizingDims.x ?? element.x)}</span>
            <span>Y: {Math.round(resizingDims.y ?? element.y)}</span>
          </span>
        ) : (
          <span>
            {element.width} × {element.height} px
          </span>
        )}
        {element.rotation ? (
          <span className="opacity-80">({element.rotation}°)</span>
        ) : null}
        {isAltDuplicating && (
          <span className="px-1 py-0.2 bg-emerald-400 text-slate-950 font-bold rounded text-[9px] animate-pulse">
            + Duplikat
          </span>
        )}
        {!isDragging && !resizingDims && (
          <div className="flex items-center gap-1 pl-1 border-l border-slate-700">
            {onExplodeElement && isExplodable(element.type, element) && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  soundEffects.playClick();
                  const replacements = explodeCompound(element);
                  if (replacements && replacements.length > 0) {
                    onExplodeElement(element.id, replacements);
                  }
                }}
                title="💥 Pisahkan Elemen (Ungroup / Explode ke elemen satuan yang bebas diedit)"
                className="px-1.5 py-0.5 rounded bg-gradient-to-r from-indigo-500/25 to-purple-500/25 hover:from-indigo-500/40 hover:to-purple-500/40 text-indigo-300 hover:text-white border border-indigo-400/40 text-[9.5px] font-bold flex items-center gap-1 transition-all cursor-pointer shadow-xs mr-0.5"
              >
                <span>💥</span>
                <span>Pisahkan</span>
              </button>
            )}
            {onDuplicateSelected && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onDuplicateSelected();
                }}
                title="Duplikat Elemen (Ctrl+D)"
                className="p-1 rounded hover:bg-slate-800 text-slate-300 hover:text-white transition-colors cursor-pointer"
              >
                <Copy className="w-3 h-3" />
              </button>
            )}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onUpdateLive({ locked: !element.locked });
                onCommitHistory();
              }}
              title={element.locked ? "Buka Kunci" : "Kunci Elemen (Ctrl+L)"}
              className={`p-1 rounded transition-colors cursor-pointer ${element.locked
                ? "text-amber-400 hover:bg-amber-950/60"
                : "text-slate-300 hover:bg-slate-800 hover:text-white"
                }`}
            >
              {element.locked ? (
                <Lock className="w-3 h-3 text-amber-400" />
              ) : (
                <Unlock className="w-3 h-3" />
              )}
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                import("../engine/canvas-exporter").then(({ exportElementToPng }) => {
                  exportElementToPng(
                    element.id,
                    element.name?.replace(/\s+/g, "-").toLowerCase() || "elemen-desain",
                  );
                });
              }}
              title="Unduh Elemen Ini sebagai PNG Transparan"
              className="p-1 rounded hover:bg-slate-800 text-slate-300 hover:text-emerald-400 transition-colors cursor-pointer"
            >
              <Download className="w-3 h-3" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
