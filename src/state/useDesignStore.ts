import { useState, useCallback, useRef, useEffect } from "react";
import {
  DesignElement,
  DesignMode,
  DesignProject,
  PRESET_SIZES,
  Slide,
} from "../types";
import { TEMPLATES } from "../templates/template-library";
import {
  genElementId,
  genSlideId,
  genGroupId,
  genProjectId,
} from "../utils/id";
import { computeSymbolPropagation } from "../utils/symbols";
import { autoFixSlide, autoFixAllSlides } from "../utils/layoutLinter";
import { evaluateContrast } from "../utils/colorContrast";
import { generateSmartAgendaSlide } from "../utils/agendaGenerator";
import {
  beautifySlideTypography,
  beautifyProjectTypography,
} from "../utils/smartTypography";

const AUTOSAVE_STORAGE_KEY = "designflow_project_state_v1";
const UNDO_STORAGE_KEY = "designflow_undo_history_v1";

function persistUndoHistory(past: Slide[][], future: Slide[][]) {
  try {
    // Keep only the last 10 snapshots in sessionStorage to stay within quota.
    sessionStorage.setItem(
      UNDO_STORAGE_KEY,
      JSON.stringify({ past: past.slice(-10), future: future.slice(-10) }),
    );
  } catch {
    // Quota exceeded or sessionStorage unavailable — silently skip
  }
}

function loadUndoHistory(): { past: Slide[][]; future: Slide[][] } | null {
  try {
    const saved = sessionStorage.getItem(UNDO_STORAGE_KEY);
    if (saved) return JSON.parse(saved);
  } catch {
    // Invalid JSON or unavailable
  }
  return null;
}

function sanitizeProject(proj: DesignProject): DesignProject {
  if (!proj || !Array.isArray(proj.slides) || proj.slides.length === 0) {
    return proj;
  }
  const seenSlideIds = new Set<string>();
  let hasDuplicate = false;

  const sanitizedSlides = proj.slides.map((s) => {
    let slideId = s.id;
    if (!slideId || seenSlideIds.has(slideId)) {
      hasDuplicate = true;
      slideId = genSlideId();
    }
    seenSlideIds.add(slideId);
    return slideId === s.id ? s : { ...s, id: slideId };
  });

  if (!hasDuplicate) {
    return proj;
  }

  const activeSlideValid = sanitizedSlides.some((s) => s.id === proj.activeSlideId);
  return {
    ...proj,
    slides: sanitizedSlides,
    activeSlideId: activeSlideValid ? proj.activeSlideId : sanitizedSlides[0].id,
  };
}

function getInitialProject(): DesignProject {
  const initialTemplate = TEMPLATES[0]; // Academic Thesis template as default
  try {
    const saved = localStorage.getItem(AUTOSAVE_STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed && Array.isArray(parsed.slides) && parsed.slides.length > 0) {
        return sanitizeProject(parsed);
      }
    }
  } catch (err) {
    console.warn("Failed to parse autosaved project from localStorage", err);
  }
  return sanitizeProject({
    id: "proj_1",
    title: "Naskah Presentasi Sidang Skripsi",
    mode: "slide",
    slides: JSON.parse(JSON.stringify(initialTemplate.slides)),
    activeSlideId: initialTemplate.slides[0].id,
    selectedElementIds: [],
    scale: 0.55,
    panX: 40,
    panY: 30,
    showGrid: true,
    snapToGrid: true,
    gridSize: 20,
    showRulers: true,
    showSlideNumbers: false,
    slideNumberFormat: "current_total",
    slideNumberPosition: "bottom-right",
    skipCoverSlideNumber: true,
  });
}

export function useDesignStore() {
  const [project, setProject] = useState<DesignProject>(getInitialProject);
  const [lastSaved, setLastSaved] = useState<Date | null>(() => new Date());

  // Debounced Auto-Save to localStorage
  useEffect(() => {
    const handler = setTimeout(() => {
      try {
        localStorage.setItem(AUTOSAVE_STORAGE_KEY, JSON.stringify(project));
        setLastSaved(new Date());
      } catch (e) {
        console.warn("LocalStorage autosave failed:", e);
      }
    }, 600);

    return () => clearTimeout(handler);
  }, [project]);

  // History Stack for Undo/Redo
  const pastRef = useRef<Slide[][]>([]);
  const futureRef = useRef<Slide[][]>([]);

  // Internal Clipboard for Cross-Slide Copy & Paste
  const clipboardRef = useRef<DesignElement[]>([]);

  // Restore undo/redo history from sessionStorage on mount (crash / refresh recovery)
  useEffect(() => {
    const loaded = loadUndoHistory();
    if (loaded) {
      pastRef.current = loaded.past || [];
      futureRef.current = loaded.future || [];
    }
  }, []);

  const pushHistory = useCallback((currentSlides: Slide[]) => {
    pastRef.current.push(JSON.parse(JSON.stringify(currentSlides)));
    if (pastRef.current.length > 35) pastRef.current.shift();
    futureRef.current = [];
    persistUndoHistory(pastRef.current, futureRef.current);
  }, []);

  const undo = useCallback(() => {
    if (pastRef.current.length === 0) return;
    const previous = pastRef.current.pop()!;
    futureRef.current.push(JSON.parse(JSON.stringify(project.slides)));
    persistUndoHistory(pastRef.current, futureRef.current);
    setProject((prev) => ({
      ...prev,
      slides: previous,
      selectedElementIds: [],
    }));
  }, [project.slides]);

  const redo = useCallback(() => {
    if (futureRef.current.length === 0) return;
    const next = futureRef.current.pop()!;
    pastRef.current.push(JSON.parse(JSON.stringify(project.slides)));
    persistUndoHistory(pastRef.current, futureRef.current);
    setProject((prev) => ({
      ...prev,
      slides: next,
      selectedElementIds: [],
    }));
  }, [project.slides]);

  // Current active slide helper
  const activeSlide =
    project.slides.find((s) => s.id === project.activeSlideId) ||
    project.slides[0];

  // Selected element helper
  const selectedElements =
    activeSlide?.elements.filter((el) =>
      project.selectedElementIds.includes(el.id),
    ) || [];

  const updateActiveSlide = useCallback(
    (updater: (slide: Slide) => Slide) => {
      setProject((prev) => {
        pushHistory(prev.slides);
        const newSlides = prev.slides.map((s) =>
          s.id === prev.activeSlideId ? updater(s) : s,
        );
        return { ...prev, slides: newSlides };
      });
    },
    [pushHistory],
  );

  const updateSlideSettings = useCallback(
    (slideId: string, updates: Partial<Slide>) => {
      setProject((prev) => {
        pushHistory(prev.slides);
        const newSlides = prev.slides.map((s) =>
          s.id === slideId ? { ...s, ...updates } : s,
        );
        return { ...prev, slides: newSlides };
      });
    },
    [pushHistory],
  );

  // Update elements array on a specific slide — used by Magic Contrast Harmonizer
  // and other tools that need to bulk-replace all elements atomically with a single
  // undo entry. Using updateSlideSettings for elements is incorrect because it
  // bypasses the element-specific history logic.
  const updateActiveSlideElements = useCallback(
    (slideId: string, elements: DesignElement[]) => {
      setProject((prev) => {
        pushHistory(prev.slides);
        const newSlides = prev.slides.map((s) =>
          s.id === slideId ? { ...s, elements } : s,
        );
        return { ...prev, slides: newSlides };
      });
    },
    [pushHistory],
  );

  const addElement = useCallback(
    (element: DesignElement) => {
      updateActiveSlide((slide) => {
        const highestZ = slide.elements.reduce(
          (max, el) => Math.max(max, el.zIndex || 0),
          0,
        );
        const elementWithZ = {
          ...element,
          zIndex:
            element.zIndex && element.zIndex > highestZ
              ? element.zIndex
              : highestZ + 1,
        };
        return {
          ...slide,
          elements: [...slide.elements, elementWithZ],
        };
      });
      setProject((prev) => ({ ...prev, selectedElementIds: [element.id] }));
    },
    [updateActiveSlide],
  );

  const addElements = useCallback(
    (elements: DesignElement[]) => {
      updateActiveSlide((slide) => ({
        ...slide,
        elements: [...slide.elements, ...elements],
      }));
      setProject((prev) => ({
        ...prev,
        selectedElementIds: elements.map((e) => e.id),
      }));
    },
    [updateActiveSlide],
  );

  // Update element with history tracking
  const updateElement = useCallback(
    (elementId: string, updates: Partial<DesignElement>) => {
      updateActiveSlide((slide) => ({
        ...slide,
        elements: slide.elements.map((el) =>
          el.id === elementId ? { ...el, ...updates } : el,
        ),
      }));
    },
    [updateActiveSlide],
  );

  // When a master symbol instance is edited, propagate visual property changes
  // to all linked instances (same symbolId) across the active slide.
  const propagateSymbolUpdate = useCallback(
    (masterId: string) => {
      if (!activeSlide) return;
      const master = activeSlide.elements.find((el) => el.id === masterId);
      if (!master || !master.symbolId) return;
      updateActiveSlide((slide) => ({
        ...slide,
        elements: slide.elements.map((el) => {
          if (el.symbolId === master.symbolId && el.id !== masterId) {
            // Per-instance patch: properties the instance overrides are kept.
            return { ...el, ...computeSymbolPropagation(master, el) };
          }
          return el;
        }),
      }));
    },
    [activeSlide, updateActiveSlide],
  );

  // Update multiple selected elements in a single history transaction
  const updateSelectedElements = useCallback(
    (updater: (el: DesignElement) => Partial<DesignElement>) => {
      updateActiveSlide((slide) => ({
        ...slide,
        elements: slide.elements.map((el) => {
          if (project.selectedElementIds.includes(el.id)) {
            return { ...el, ...updater(el) };
          }
          return el;
        }),
      }));
    },
    [project.selectedElementIds, updateActiveSlide],
  );

  // Live update without pushing to history (used while dragging, rotating, resizing)
  const updateElementLive = useCallback(
    (elementId: string, updates: Partial<DesignElement>) => {
      setProject((prev) => {
        const newSlides = prev.slides.map((s) => {
          if (s.id !== prev.activeSlideId) return s;
          return {
            ...s,
            elements: s.elements.map((el) =>
              el.id === elementId ? { ...el, ...updates } : el,
            ),
          };
        });
        return { ...prev, slides: newSlides };
      });
    },
    [],
  );

  // Move multiple selected elements simultaneously during drag
  const moveSelectedElementsLive = useCallback(
    (
      deltaX: number,
      deltaY: number,
      basePositions: Map<string, { x: number; y: number }>,
    ) => {
      setProject((prev) => {
        const newSlides = prev.slides.map((s) => {
          if (s.id !== prev.activeSlideId) return s;
          return {
            ...s,
            elements: s.elements.map((el) => {
              const base = basePositions.get(el.id);
              if (base) {
                return { ...el, x: base.x + deltaX, y: base.y + deltaY };
              }
              return el;
            }),
          };
        });
        return { ...prev, slides: newSlides };
      });
    },
    [],
  );

  // Explicit history snapshot commit when mouse interaction finishes
  const commitHistory = useCallback(() => {
    pushHistory(project.slides);
  }, [project.slides, pushHistory]);

  const deleteSelectedElements = useCallback(() => {
    if (project.selectedElementIds.length === 0) return;
    updateActiveSlide((slide) => ({
      ...slide,
      elements: slide.elements.filter(
        (el) => !project.selectedElementIds.includes(el.id) || el.locked,
      ),
    }));
    setProject((prev) => ({
      ...prev,
      selectedElementIds: prev.selectedElementIds.filter((id) => {
        const found = activeSlide?.elements.find((el) => el.id === id);
        return found?.locked;
      }),
    }));
  }, [project.selectedElementIds, activeSlide, updateActiveSlide]);

  const deleteElementById = useCallback(
    (elementId: string) => {
      updateActiveSlide((slide) => ({
        ...slide,
        elements: slide.elements.filter(
          (el) => el.id !== elementId || el.locked,
        ),
      }));
      setProject((prev) => ({
        ...prev,
        selectedElementIds: prev.selectedElementIds.filter(
          (id) => id !== elementId,
        ),
      }));
    },
    [updateActiveSlide],
  );

  const toggleLockElement = useCallback(
    (elementId: string) => {
      updateActiveSlide((slide) => {
        const isMulti =
          project.selectedElementIds.includes(elementId) &&
          project.selectedElementIds.length > 1;
        const targetEl = slide.elements.find((el) => el.id === elementId);
        const targetState = targetEl ? !targetEl.locked : true;

        return {
          ...slide,
          elements: slide.elements.map((el) => {
            if (isMulti) {
              return project.selectedElementIds.includes(el.id)
                ? { ...el, locked: targetState }
                : el;
            }
            return el.id === elementId ? { ...el, locked: !el.locked } : el;
          }),
        };
      });
    },
    [project.selectedElementIds, updateActiveSlide],
  );

  const toggleHideElement = useCallback(
    (elementId: string) => {
      updateActiveSlide((slide) => {
        const isMulti =
          project.selectedElementIds.includes(elementId) &&
          project.selectedElementIds.length > 1;
        const targetEl = slide.elements.find((el) => el.id === elementId);
        const targetState = targetEl ? !targetEl.hidden : true;

        return {
          ...slide,
          elements: slide.elements.map((el) => {
            if (isMulti) {
              return project.selectedElementIds.includes(el.id)
                ? { ...el, hidden: targetState }
                : el;
            }
            return el.id === elementId ? { ...el, hidden: !el.hidden } : el;
          }),
        };
      });
    },
    [project.selectedElementIds, updateActiveSlide],
  );

  const lastDuplicateRef = useRef<{
    sourceMap: Map<string, { x: number; y: number }>;
    createdIds: string[];
    lastOffset: { dx: number; dy: number };
  } | null>(null);

  const duplicateSelectedElements = useCallback(() => {
    if (project.selectedElementIds.length === 0 || !activeSlide) return;
    const duplicated: DesignElement[] = [];
    const newSelectedIds: string[] = [];

    let offset = { dx: 30, dy: 30 };
    const prev = lastDuplicateRef.current;

    // Check if the current selection consists entirely of the items created in the last duplicate
    if (
      prev &&
      prev.createdIds.length === project.selectedElementIds.length &&
      prev.createdIds.every((id) => project.selectedElementIds.includes(id))
    ) {
      // Find if user moved the items since they were created (Smart Duplication Pattern)
      let calculatedDx: number | null = null;
      let calculatedDy: number | null = null;

      for (const id of prev.createdIds) {
        const curEl = activeSlide.elements.find((e) => e.id === id);
        const origBase = prev.sourceMap.get(id);
        if (curEl && origBase) {
          const dx = curEl.x - origBase.x;
          const dy = curEl.y - origBase.y;
          if (dx !== 0 || dy !== 0) {
            calculatedDx = dx;
            calculatedDy = dy;
            break;
          }
        }
      }

      if (calculatedDx !== null && calculatedDy !== null) {
        offset = { dx: calculatedDx, dy: calculatedDy };
      } else {
        offset = prev.lastOffset;
      }
    }

    const nextSourceMap = new Map<string, { x: number; y: number }>();

    activeSlide.elements.forEach((el) => {
      if (project.selectedElementIds.includes(el.id)) {
        const newId = genElementId();
        const clone: DesignElement = {
          ...JSON.parse(JSON.stringify(el)),
          id: newId,
          name: `${el.name}_copy`,
          x: el.x + offset.dx,
          y: el.y + offset.dy,
          zIndex: activeSlide.elements.length + duplicated.length + 1,
          // A copy of a master is an INSTANCE, never a second master.
          ...(el.symbolId ? { isMaster: false } : {}),
        };
        duplicated.push(clone);
        newSelectedIds.push(newId);
        nextSourceMap.set(newId, { x: el.x, y: el.y });
      }
    });

    lastDuplicateRef.current = {
      sourceMap: nextSourceMap,
      createdIds: newSelectedIds,
      lastOffset: offset,
    };

    updateActiveSlide((slide) => ({
      ...slide,
      elements: [...slide.elements, ...duplicated],
    }));
    setProject((prev) => ({ ...prev, selectedElementIds: newSelectedIds }));
  }, [activeSlide, project.selectedElementIds, updateActiveSlide]);

  // Copy elements to clipboard (supports cross-slide paste)
  const copySelectedElements = useCallback(() => {
    if (project.selectedElementIds.length === 0 || !activeSlide) return;
    const targets = activeSlide.elements.filter((el) =>
      project.selectedElementIds.includes(el.id),
    );
    clipboardRef.current = JSON.parse(JSON.stringify(targets));
  }, [activeSlide, project.selectedElementIds]);

  // Paste elements from clipboard onto the active slide
  const pasteElements = useCallback(() => {
    if (clipboardRef.current.length === 0 || !activeSlide) return;
    const newElements: DesignElement[] = [];
    const newSelectedIds: string[] = [];

    clipboardRef.current.forEach((el, idx) => {
      const newId = genElementId();
      const clone: DesignElement = {
        ...JSON.parse(JSON.stringify(el)),
        id: newId,
        x: el.x + 25,
        y: el.y + 25,
        zIndex: activeSlide.elements.length + idx + 1,
        ...(el.symbolId ? { isMaster: false } : {}),
      };
      newElements.push(clone);
      newSelectedIds.push(newId);
    });

    // Offset clipboard items so repeated pastes cascade down
    clipboardRef.current = clipboardRef.current.map((el) => ({
      ...el,
      x: el.x + 20,
      y: el.y + 20,
    }));

    addElements(newElements);
    setProject((prev) => ({ ...prev, selectedElementIds: newSelectedIds }));
  }, [activeSlide, addElements]);

  // Group selected elements into a single cohesive group
  const groupSelectedElements = useCallback(() => {
    if (project.selectedElementIds.length < 2 || !activeSlide) return;
    const newGroupId = genGroupId();
    updateActiveSlide((slide) => ({
      ...slide,
      elements: slide.elements.map((el) =>
        project.selectedElementIds.includes(el.id)
          ? { ...el, groupId: newGroupId }
          : el,
      ),
    }));
  }, [activeSlide, project.selectedElementIds, updateActiveSlide]);

  // Ungroup selected elements
  const ungroupSelectedElements = useCallback(() => {
    if (project.selectedElementIds.length === 0 || !activeSlide) return;
    updateActiveSlide((slide) => ({
      ...slide,
      elements: slide.elements.map((el) =>
        project.selectedElementIds.includes(el.id)
          ? { ...el, groupId: undefined }
          : el,
      ),
    }));
  }, [activeSlide, project.selectedElementIds, updateActiveSlide]);

  // Ungroup an entire group by its groupId
  const ungroupGroup = useCallback(
    (groupId: string) => {
      if (!groupId || !activeSlide) return;
      updateActiveSlide((slide) => ({
        ...slide,
        elements: slide.elements.map((el) =>
          el.groupId === groupId ? { ...el, groupId: undefined } : el,
        ),
      }));
    },
    [activeSlide, updateActiveSlide],
  );

  // Remove a single element from its group
  const ungroupElementById = useCallback(
    (elementId: string) => {
      if (!elementId || !activeSlide) return;
      updateActiveSlide((slide) => ({
        ...slide,
        elements: slide.elements.map((el) =>
          el.id === elementId ? { ...el, groupId: undefined } : el,
        ),
      }));
    },
    [activeSlide, updateActiveSlide],
  );

  const nudgeSelectedElements = useCallback(
    (deltaX: number, deltaY: number) => {
      if (project.selectedElementIds.length === 0) return;
      updateActiveSlide((slide) => ({
        ...slide,
        elements: slide.elements.map((el) =>
          project.selectedElementIds.includes(el.id)
            ? { ...el, x: el.x + deltaX, y: el.y + deltaY }
            : el,
        ),
      }));
    },
    [project.selectedElementIds, updateActiveSlide],
  );

  const alignSelectedElement = useCallback(
    (alignment: "left" | "center" | "right" | "top" | "middle" | "bottom") => {
      if (project.selectedElementIds.length === 0 || !activeSlide) return;
      const selected = activeSlide.elements.filter((el) =>
        project.selectedElementIds.includes(el.id),
      );
      if (selected.length === 0) return;

      if (selected.length === 1) {
        // Single element: align relative to canvas / artboard
        const targetEl = selected[0];
        let newX = targetEl.x;
        let newY = targetEl.y;

        switch (alignment) {
          case "left":
            newX = 0;
            break;
          case "center":
            newX = Math.round((activeSlide.width - targetEl.width) / 2);
            break;
          case "right":
            newX = activeSlide.width - targetEl.width;
            break;
          case "top":
            newY = 0;
            break;
          case "middle":
            newY = Math.round((activeSlide.height - targetEl.height) / 2);
            break;
          case "bottom":
            newY = activeSlide.height - targetEl.height;
            break;
        }

        updateElement(targetEl.id, { x: newX, y: newY });
      } else {
        // Multi-element: align relative to selection bounding box
        const minX = Math.min(...selected.map((el) => el.x));
        const maxX = Math.max(...selected.map((el) => el.x + el.width));
        const minY = Math.min(...selected.map((el) => el.y));
        const maxY = Math.max(...selected.map((el) => el.y + el.height));
        const midX = (minX + maxX) / 2;
        const midY = (minY + maxY) / 2;

        updateActiveSlide((slide) => ({
          ...slide,
          elements: slide.elements.map((el) => {
            if (!project.selectedElementIds.includes(el.id)) return el;
            let newX = el.x;
            let newY = el.y;

            switch (alignment) {
              case "left":
                newX = minX;
                break;
              case "center":
                newX = Math.round(midX - el.width / 2);
                break;
              case "right":
                newX = maxX - el.width;
                break;
              case "top":
                newY = minY;
                break;
              case "middle":
                newY = Math.round(midY - el.height / 2);
                break;
              case "bottom":
                newY = maxY - el.height;
                break;
            }

            return { ...el, x: newX, y: newY };
          }),
        }));
      }
    },
    [activeSlide, project.selectedElementIds, updateActiveSlide, updateElement],
  );

  // Align selected elements to both horizontal center AND vertical middle in a
  // single history transaction — prevents the double undo-entry that occurs when
  // callers invoke alignSelectedElement('center') followed immediately by
  // alignSelectedElement('middle').
  const alignSelectedElementXY = useCallback(() => {
    if (project.selectedElementIds.length === 0 || !activeSlide) return;
    const selected = activeSlide.elements.filter((el) =>
      project.selectedElementIds.includes(el.id),
    );
    if (selected.length === 0) return;

    updateActiveSlide((slide) => ({
      ...slide,
      elements: slide.elements.map((el) => {
        if (!project.selectedElementIds.includes(el.id)) return el;
        return {
          ...el,
          x: Math.round((activeSlide.width - el.width) / 2),
          y: Math.round((activeSlide.height - el.height) / 2),
        };
      }),
    }));
  }, [activeSlide, project.selectedElementIds, updateActiveSlide]);

  // Select / Deselect all selectable elements
  const selectAllElements = useCallback(() => {
    if (!activeSlide) return;
    const selectableIds = activeSlide.elements
      .filter((el) => !el.locked && !el.hidden)
      .map((el) => el.id);
    setProject((prev) => ({ ...prev, selectedElementIds: selectableIds }));
  }, [activeSlide]);

  const deselectAllElements = useCallback(() => {
    setProject((prev) => ({ ...prev, selectedElementIds: [] }));
  }, []);

  // Distribute spacing evenly horizontally or vertically (for 3+ elements)
  const distributeSelectedElements = useCallback(
    (direction: "horizontal" | "vertical") => {
      if (project.selectedElementIds.length < 3 || !activeSlide) return;
      const selected = activeSlide.elements.filter((el) =>
        project.selectedElementIds.includes(el.id),
      );

      if (selected.length < 3) return;

      if (direction === "horizontal") {
        selected.sort((a, b) => a.x - b.x);
        const minX = selected[0].x;
        const lastEl = selected[selected.length - 1];
        const maxX = lastEl.x + lastEl.width;
        const totalWidths = selected.reduce((sum, el) => sum + el.width, 0);
        const totalSpacing = maxX - minX - totalWidths;
        const gap = totalSpacing / (selected.length - 1);

        let currentX = minX;
        updateActiveSlide((slide) => {
          const posMap = new Map<string, number>();
          selected.forEach((el) => {
            posMap.set(el.id, Math.round(currentX));
            currentX += el.width + gap;
          });

          return {
            ...slide,
            elements: slide.elements.map((el) => {
              if (posMap.has(el.id)) {
                return { ...el, x: posMap.get(el.id)! };
              }
              return el;
            }),
          };
        });
      } else {
        selected.sort((a, b) => a.y - b.y);
        const minY = selected[0].y;
        const lastEl = selected[selected.length - 1];
        const maxY = lastEl.y + lastEl.height;
        const totalHeights = selected.reduce((sum, el) => sum + el.height, 0);
        const totalSpacing = maxY - minY - totalHeights;
        const gap = totalSpacing / (selected.length - 1);

        let currentY = minY;
        updateActiveSlide((slide) => {
          const posMap = new Map<string, number>();
          selected.forEach((el) => {
            posMap.set(el.id, Math.round(currentY));
            currentY += el.height + gap;
          });

          return {
            ...slide,
            elements: slide.elements.map((el) => {
              if (posMap.has(el.id)) {
                return { ...el, y: posMap.get(el.id)! };
              }
              return el;
            }),
          };
        });
      }
    },
    [activeSlide, project.selectedElementIds, updateActiveSlide],
  );

  // Smart Tidy Up: automatically arranges 2+ selected elements into an evenly-spaced row, column, or grid
  const tidyUpSelectedElements = useCallback(
    (gap: number = 24) => {
      if (project.selectedElementIds.length < 2 || !activeSlide) return;
      const selected = activeSlide.elements.filter((el) =>
        project.selectedElementIds.includes(el.id),
      );
      if (selected.length < 2) return;

      const count = selected.length;
      const minX = Math.min(...selected.map((e) => e.x));
      const minY = Math.min(...selected.map((e) => e.y));
      const maxX = Math.max(...selected.map((e) => e.x + e.width));
      const maxY = Math.max(...selected.map((e) => e.y + e.height));
      const spanX = maxX - minX;
      const spanY = maxY - minY;

      updateActiveSlide((slide) => {
        const updates = new Map<string, { x: number; y: number }>();

        // Check if grid (e.g. 4, 6, 8, 9 items with both spanX and spanY large)
        const isGrid = count >= 4 && spanX > 250 && spanY > 200;

        if (isGrid) {
          const cols =
            count === 4 ? 2 : count === 6 ? 3 : Math.ceil(Math.sqrt(count));
          const sorted = [...selected].sort((a, b) => {
            const rowDiff = Math.round(a.y / 80) - Math.round(b.y / 80);
            return rowDiff !== 0 ? rowDiff : a.x - b.x;
          });

          const maxW = Math.max(...selected.map((e) => e.width));
          const maxH = Math.max(...selected.map((e) => e.height));

          sorted.forEach((el, idx) => {
            const col = idx % cols;
            const row = Math.floor(idx / cols);
            updates.set(el.id, {
              x: Math.round(minX + col * (maxW + gap)),
              y: Math.round(minY + row * (maxH + gap)),
            });
          });
        } else if (spanX >= spanY) {
          // Horizontal row
          const sorted = [...selected].sort((a, b) => a.x - b.x);
          let currX = minX;
          const avgY = Math.round(
            selected.reduce((sum, e) => sum + e.y, 0) / count,
          );
          sorted.forEach((el) => {
            updates.set(el.id, { x: Math.round(currX), y: avgY });
            currX += el.width + gap;
          });
        } else {
          // Vertical column
          const sorted = [...selected].sort((a, b) => a.y - b.y);
          let currY = minY;
          const avgX = Math.round(
            selected.reduce((sum, e) => sum + e.x, 0) / count,
          );
          sorted.forEach((el) => {
            updates.set(el.id, { x: avgX, y: Math.round(currY) });
            currY += el.height + gap;
          });
        }

        return {
          ...slide,
          elements: slide.elements.map((el) => {
            if (updates.has(el.id)) {
              const pos = updates.get(el.id)!;
              return { ...el, x: pos.x, y: pos.y };
            }
            return el;
          }),
        };
      });
    },
    [activeSlide, project.selectedElementIds, updateActiveSlide],
  );

  const reorderSelectedElement = useCallback(
    (direction: "front" | "back" | "up" | "down", elementId?: string) => {
      const targetId =
        elementId ||
        (project.selectedElementIds.length > 0
          ? project.selectedElementIds[0]
          : null);
      if (!targetId) return;

      updateActiveSlide((slide) => {
        const elements = [...slide.elements];
        const index = elements.findIndex((el) => el.id === targetId);
        if (index === -1) return slide;

        const [removed] = elements.splice(index, 1);
        if (direction === "front") {
          elements.push(removed);
        } else if (direction === "back") {
          elements.unshift(removed);
        } else if (direction === "up") {
          elements.splice(Math.min(elements.length, index + 1), 0, removed);
        } else if (direction === "down") {
          elements.splice(Math.max(0, index - 1), 0, removed);
        }

        // Reassign sequential zIndexes
        elements.forEach((el, idx) => {
          el.zIndex = idx + 1;
        });

        return { ...slide, elements };
      });
    },
    [project.selectedElementIds, updateActiveSlide],
  );

  // Slide Management
  const addSlide = useCallback(
    (presetName?: string) => {
      const preset =
        PRESET_SIZES.find((p) => p.name === presetName) || PRESET_SIZES[0];
      const newSlide: Slide = {
        id: genSlideId(),
        title: `Slide ${project.slides.length + 1}`,
        background: project.mode === "slide" ? "#0f172a" : "#ffffff",
        elements: [],
        width: preset.width,
        height: preset.height,
        presetName: preset.name,
      };

      setProject((prev) => {
        pushHistory(prev.slides);
        return {
          ...prev,
          slides: [...prev.slides, newSlide],
          activeSlideId: newSlide.id,
          selectedElementIds: [],
        };
      });
    },
    [project.mode, project.slides.length, pushHistory],
  );

  const addSlideAfter = useCallback(
    (targetSlideId: string, presetName?: string) => {
      const targetIndex = project.slides.findIndex((s) => s.id === targetSlideId);
      const referenceSlide = targetIndex !== -1 ? project.slides[targetIndex] : null;
      const preset =
        PRESET_SIZES.find((p) => p.name === presetName) ||
        (referenceSlide?.presetName ? PRESET_SIZES.find((p) => p.name === referenceSlide.presetName) : null) ||
        PRESET_SIZES[0];
      const newSlide: Slide = {
        id: genSlideId(),
        title: `Slide ${project.slides.length + 1}`,
        background: referenceSlide?.background || (project.mode === "slide" ? "#0f172a" : "#ffffff"),
        elements: [],
        width: referenceSlide?.width || preset.width,
        height: referenceSlide?.height || preset.height,
        presetName: referenceSlide?.presetName || preset.name,
      };

      setProject((prev) => {
        pushHistory(prev.slides);
        const newSlides = [...prev.slides];
        const insertIdx = targetIndex !== -1 ? targetIndex + 1 : newSlides.length;
        newSlides.splice(insertIdx, 0, newSlide);
        return {
          ...prev,
          slides: newSlides,
          activeSlideId: newSlide.id,
          selectedElementIds: [],
        };
      });
    },
    [project.mode, project.slides, pushHistory],
  );

  const duplicateSlide = useCallback(
    (slideId: string) => {
      const target = project.slides.find((s) => s.id === slideId);
      if (!target) return;

      const clone: Slide = {
        ...JSON.parse(JSON.stringify(target)),
        id: genSlideId(),
        title: `${target.title} (Salinan)`,
        elements: target.elements.map((el) => ({
          ...el,
          id: genElementId(),
        })),
      };

      setProject((prev) => {
        pushHistory(prev.slides);
        const index = prev.slides.findIndex((s) => s.id === slideId);
        const newSlides = [...prev.slides];
        newSlides.splice(index + 1, 0, clone);
        return {
          ...prev,
          slides: newSlides,
          activeSlideId: clone.id,
          selectedElementIds: [],
        };
      });
    },
    [project.slides, pushHistory],
  );

  const deleteSlide = useCallback(
    (slideId: string) => {
      if (project.slides.length <= 1) return; // Keep at least one slide

      setProject((prev) => {
        pushHistory(prev.slides);
        const filtered = prev.slides.filter((s) => s.id !== slideId);
        const nextActiveId =
          prev.activeSlideId === slideId ? filtered[0].id : prev.activeSlideId;
        return {
          ...prev,
          slides: filtered,
          activeSlideId: nextActiveId,
          selectedElementIds: [],
        };
      });
    },
    [project.slides.length, pushHistory],
  );

  /** Delete many slides in ONE history entry; always keeps at least one slide. */
  const deleteSlides = useCallback(
    (slideIds: string[]) => {
      if (slideIds.length === 0) return;
      setProject((prev) => {
        const ids = new Set(slideIds);
        let filtered = prev.slides.filter((s) => !ids.has(s.id));
        if (filtered.length === prev.slides.length) return prev;
        // Never leave the deck empty: keep the first slide that was selected.
        if (filtered.length === 0) filtered = [prev.slides[0]];
        pushHistory(prev.slides);
        const nextActiveId = filtered.some((s) => s.id === prev.activeSlideId)
          ? prev.activeSlideId
          : filtered[0].id;
        return {
          ...prev,
          slides: filtered,
          activeSlideId: nextActiveId,
          selectedElementIds: [],
        };
      });
    },
    [pushHistory],
  );

  /** Duplicate many slides in ONE history entry, each copy placed after its source. */
  const duplicateSlides = useCallback(
    (slideIds: string[]) => {
      if (slideIds.length === 0) return;
      setProject((prev) => {
        const ids = new Set(slideIds);
        const next: Slide[] = [];
        let lastCloneId = prev.activeSlideId;
        for (const s of prev.slides) {
          next.push(s);
          if (ids.has(s.id)) {
            const clone: Slide = {
              ...JSON.parse(JSON.stringify(s)),
              id: genSlideId(),
              title: `${s.title} (Salinan)`,
              elements: s.elements.map((el) => ({ ...el, id: genElementId() })),
            };
            lastCloneId = clone.id;
            next.push(clone);
          }
        }
        if (next.length === prev.slides.length) return prev;
        pushHistory(prev.slides);
        return {
          ...prev,
          slides: next,
          activeSlideId: lastCloneId,
          selectedElementIds: [],
        };
      });
    },
    [pushHistory],
  );

  const reorderSlide = useCallback(
    (slideId: string, direction: "left" | "right" | "start" | "end") => {
      setProject((prev) => {
        const index = prev.slides.findIndex((s) => s.id === slideId);
        if (index === -1) return prev;

        let targetIndex = index;
        if (direction === "left") targetIndex = index - 1;
        else if (direction === "right") targetIndex = index + 1;
        else if (direction === "start") targetIndex = 0;
        else if (direction === "end") targetIndex = prev.slides.length - 1;

        if (
          targetIndex < 0 ||
          targetIndex >= prev.slides.length ||
          targetIndex === index
        )
          return prev;

        pushHistory(prev.slides);
        const newSlides = [...prev.slides];
        const [moved] = newSlides.splice(index, 1);
        newSlides.splice(targetIndex, 0, moved);

        return {
          ...prev,
          slides: newSlides,
          activeSlideId: moved.id,
        };
      });
    },
    [pushHistory],
  );

  const moveSlideToIndex = useCallback(
    (slideId: string, targetIndex: number) => {
      setProject((prev) => {
        const index = prev.slides.findIndex((s) => s.id === slideId);
        if (index === -1) return prev;
        if (
          targetIndex < 0 ||
          targetIndex >= prev.slides.length ||
          targetIndex === index
        )
          return prev;

        pushHistory(prev.slides);
        const newSlides = [...prev.slides];
        const [moved] = newSlides.splice(index, 1);
        newSlides.splice(targetIndex, 0, moved);

        return {
          ...prev,
          slides: newSlides,
          activeSlideId: moved.id,
        };
      });
    },
    [pushHistory],
  );

  const moveMultipleSlidesToIndex = useCallback(
    (slideIds: string[], targetIndex: number) => {
      if (!slideIds.length) return;
      setProject((prev) => {
        const idSet = new Set(slideIds);
        const movingSlides = prev.slides.filter((s) => idSet.has(s.id));
        if (!movingSlides.length) return prev;

        const clampedTarget = Math.max(0, Math.min(targetIndex, prev.slides.length - 1));
        const targetRefSlide = prev.slides[clampedTarget];

        pushHistory(prev.slides);
        const remaining = prev.slides.filter((s) => !idSet.has(s.id));

        let insertIndex = remaining.length;
        if (targetRefSlide && !idSet.has(targetRefSlide.id)) {
          const idx = remaining.findIndex((s) => s.id === targetRefSlide.id);
          if (idx !== -1) {
            insertIndex = targetIndex > prev.slides.indexOf(targetRefSlide) ? idx + 1 : idx;
          }
        } else {
          insertIndex = Math.min(clampedTarget, remaining.length);
        }

        const newSlides = [
          ...remaining.slice(0, insertIndex),
          ...movingSlides,
          ...remaining.slice(insertIndex),
        ];

        return {
          ...prev,
          slides: newSlides,
          activeSlideId: movingSlides[0].id,
        };
      });
    },
    [pushHistory],
  );

  const reverseSlidesOrder = useCallback(() => {
    setProject((prev) => {
      if (prev.slides.length <= 1) return prev;
      pushHistory(prev.slides);
      return {
        ...prev,
        slides: [...prev.slides].reverse(),
      };
    });
  }, [pushHistory]);

  // Load a complete template
  const loadTemplate = useCallback(
    (template: (typeof TEMPLATES)[0]) => {
      pushHistory(project.slides);
      const cloned = JSON.parse(JSON.stringify(template.slides));
      const seen = new Set<string>();
      const sanitized = cloned.map((s: Slide) => {
        let slideId = s.id;
        if (!slideId || seen.has(slideId)) {
          slideId = genSlideId();
        }
        seen.add(slideId);
        return { ...s, id: slideId };
      });

      setProject((prev) => ({
        ...prev,
        mode: template.category,
        slides: sanitized,
        activeSlideId: sanitized[0]?.id || "",
        selectedElementIds: [],
      }));
    },
    [project.slides, pushHistory],
  );

  // Append template slides to the current project without losing existing work
  const appendTemplateSlides = useCallback(
    (template: (typeof TEMPLATES)[0]) => {
      pushHistory(project.slides);

      // Deep clone template slides and assign brand new unique IDs to slides and elements
      const newSlides: Slide[] = template.slides.map((s, sIndex) => {
        const newSlideId = genSlideId();
        return {
          ...JSON.parse(JSON.stringify(s)),
          id: newSlideId,
          title: `${s.title} (${template.name})`,
          elements: s.elements.map((el) => ({
            ...JSON.parse(JSON.stringify(el)),
            id: genElementId(),
          })),
        };
      });

      setProject((prev) => {
        const combined = [...prev.slides, ...newSlides];
        return {
          ...prev,
          slides: combined,
          activeSlideId: newSlides[0]?.id || prev.activeSlideId,
          selectedElementIds: [],
        };
      });
    },
    [project.slides, pushHistory],
  );

  // Insert a single slide from a template into the project right after the active slide
  const insertSingleSlide = useCallback(
    (slide: Slide, templateName?: string): Slide => {
      pushHistory(project.slides);
      const newSlideId = genSlideId();
      const clonedSlide: Slide = {
        ...JSON.parse(JSON.stringify(slide)),
        id: newSlideId,
        title: templateName ? `${slide.title} (${templateName})` : slide.title,
        elements: slide.elements.map((el) => ({
          ...JSON.parse(JSON.stringify(el)),
          id: genElementId(),
        })),
      };

      setProject((prev) => {
        const curIdx = prev.slides.findIndex((s) => s.id === prev.activeSlideId);
        const insertIdx = curIdx !== -1 ? curIdx + 1 : prev.slides.length;
        const newSlides = [...prev.slides];
        newSlides.splice(insertIdx, 0, clonedSlide);
        return {
          ...prev,
          slides: newSlides,
          activeSlideId: newSlideId,
          selectedElementIds: [],
        };
      });
      return clonedSlide;
    },
    [project.slides, pushHistory],
  );

  // Generate an automated Table of Contents / Agenda slide from all slides in the project
  const generateAgendaSlide = useCallback((): Slide => {
    pushHistory(project.slides);
    const agendaSlide = generateSmartAgendaSlide(project);
    setProject((prev) => {
      const curIdx = prev.slides.findIndex((s) => s.id === prev.activeSlideId);
      const insertIdx = curIdx !== -1 ? curIdx + 1 : Math.min(1, prev.slides.length);
      const newSlides = [...prev.slides];
      newSlides.splice(insertIdx, 0, agendaSlide);
      return {
        ...prev,
        slides: newSlides,
        activeSlideId: agendaSlide.id,
        selectedElementIds: [],
      };
    });
    return agendaSlide;
  }, [project, pushHistory]);

  // Save project as JSON file
  const saveProjectToFile = useCallback(() => {
    const jsonString = `data:text/json;charset=utf-8,${encodeURIComponent(
      JSON.stringify(project, null, 2),
    )}`;
    const downloadAnchor = document.createElement("a");
    downloadAnchor.setAttribute("href", jsonString);
    downloadAnchor.setAttribute(
      "download",
      `${(project.title || "presentasi").toLowerCase().replace(/[^a-z0-9]/g, "_")}.designflow.json`,
    );
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  }, [project]);

  // Load project from parsed JSON
  const loadProjectData = useCallback(
    (importedProject: DesignProject) => {
      const sanitized = sanitizeProject(importedProject);
      pushHistory(project.slides);
      setProject((prev) => ({
        ...sanitized,
        activeSlideId: sanitized.slides[0]?.id || prev.activeSlideId,
        scale: prev.scale,
        panX: prev.panX,
        panY: prev.panY,
      }));
    },
    [project.slides, pushHistory],
  );

  // Global Find and Replace across elements and slide meta
  const replaceTextInElements = useCallback(
    (
      findText: string,
      replaceText: string,
      scope: "active" | "all" = "active",
      matchCase: boolean = false,
      wholeWord: boolean = false,
      useRegex: boolean = false,
    ): number => {
      if (!findText) return 0;
      pushHistory(project.slides);

      let replaceCount = 0;
      const flags = matchCase ? "g" : "gi";
      let regex: RegExp;
      try {
        if (useRegex) {
          regex = new RegExp(findText, flags);
        } else {
          const escapedFind = findText.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
          const pattern = wholeWord ? `\\b${escapedFind}\\b` : escapedFind;
          regex = new RegExp(pattern, flags);
        }
      } catch {
        return 0;
      }

      const replaceInField = (val?: string): string | undefined => {
        if (!val) return val;
        const matches = val.match(regex);
        if (matches && matches.length > 0) {
          replaceCount += matches.length;
          return val.replace(regex, replaceText);
        }
        return val;
      };

      const newSlides = project.slides.map((slide) => {
        if (scope === "active" && slide.id !== project.activeSlideId)
          return slide;

        let slideTitle = slide.title;
        let slideNotes = slide.notes;

        if (slideTitle) slideTitle = replaceInField(slideTitle) || slideTitle;
        if (slideNotes) slideNotes = replaceInField(slideNotes);

        const newElements = slide.elements.map((el) => {
          let updated = { ...el };
          let changed = false;

          const replaceInElField = (val?: string): string | undefined => {
            if (!val) return val;
            const matches = val.match(regex);
            if (matches && matches.length > 0) {
              replaceCount += matches.length;
              changed = true;
              return val.replace(regex, replaceText);
            }
            return val;
          };

          if (updated.content)
            updated.content = replaceInElField(updated.content);
          if (updated.subTitle)
            updated.subTitle = replaceInElField(updated.subTitle);
          if (updated.badgeText)
            updated.badgeText = replaceInElField(updated.badgeText);
          if (updated.placeholder)
            updated.placeholder = replaceInElField(updated.placeholder);
          if (updated.value)
            updated.value = replaceInElField(updated.value);
          if (updated.chartData && Array.isArray(updated.chartData)) {
            let chartChanged = false;
            const newChartData = updated.chartData.map((item) => {
              if (item.label) {
                const matches = item.label.match(regex);
                if (matches && matches.length > 0) {
                  replaceCount += matches.length;
                  changed = true;
                  chartChanged = true;
                  return { ...item, label: item.label.replace(regex, replaceText) };
                }
              }
              return item;
            });
            if (chartChanged) {
              updated.chartData = newChartData;
            }
          }

          return changed ? updated : el;
        });

        return {
          ...slide,
          title: slideTitle,
          notes: slideNotes,
          elements: newElements,
        };
      });

      if (replaceCount > 0) {
        setProject((prev) => ({ ...prev, slides: newSlides }));
      }

      return replaceCount;
    },
    [project.slides, project.activeSlideId, pushHistory],
  );

  // Replace single occurrence in a specific element or slide meta
  const replaceSingleText = useCallback(
    (
      findText: string,
      replaceText: string,
      slideId: string,
      elementId: string | null = null,
      matchCase: boolean = false,
      wholeWord: boolean = false,
      useRegex: boolean = false,
    ): boolean => {
      if (!findText) return false;
      pushHistory(project.slides);

      const flags = matchCase ? "" : "i"; // single match
      let regex: RegExp;
      try {
        if (useRegex) {
          regex = new RegExp(findText, flags);
        } else {
          const escapedFind = findText.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
          const pattern = wholeWord ? `\\b${escapedFind}\\b` : escapedFind;
          regex = new RegExp(pattern, flags);
        }
      } catch {
        return false;
      }

      let replaced = false;

      const newSlides = project.slides.map((slide) => {
        if (slide.id !== slideId || replaced) return slide;

        // If targeting slide meta (no elementId or '__slide_meta__')
        if (!elementId || elementId === "__slide_meta__") {
          if (slide.title && regex.test(slide.title)) {
            replaced = true;
            return { ...slide, title: slide.title.replace(regex, replaceText) };
          }
          if (slide.notes && regex.test(slide.notes)) {
            replaced = true;
            return { ...slide, notes: slide.notes.replace(regex, replaceText) };
          }
          return slide;
        }

        // Targeting specific element
        const newElements = slide.elements.map((el) => {
          if (el.id !== elementId || replaced) return el;
          const updated = { ...el };

          const replaceFirst = (val?: string): string | undefined => {
            if (!val || replaced) return val;
            if (regex.test(val)) {
              replaced = true;
              return val.replace(regex, replaceText);
            }
            return val;
          };

          if (updated.content) updated.content = replaceFirst(updated.content);
          if (!replaced && updated.subTitle) updated.subTitle = replaceFirst(updated.subTitle);
          if (!replaced && updated.badgeText) updated.badgeText = replaceFirst(updated.badgeText);
          if (!replaced && updated.placeholder) updated.placeholder = replaceFirst(updated.placeholder);
          if (!replaced && updated.value) updated.value = replaceFirst(updated.value);
          if (!replaced && updated.chartData && Array.isArray(updated.chartData)) {
            let chartChanged = false;
            const newChartData = updated.chartData.map((item) => {
              if (!replaced && item.label && regex.test(item.label)) {
                replaced = true;
                chartChanged = true;
                return { ...item, label: item.label.replace(regex, replaceText) };
              }
              return item;
            });
            if (chartChanged) {
              updated.chartData = newChartData;
            }
          }

          return replaced ? updated : el;
        });

        return { ...slide, elements: newElements };
      });

      if (replaced) {
        setProject((prev) => ({ ...prev, slides: newSlides }));
      }

      return replaced;
    },
    [project.slides, pushHistory],
  );

  // Reset to clean initial default project
  const resetProjectToDefault = useCallback(() => {
    const initialTemplate = TEMPLATES[0];
    localStorage.removeItem(AUTOSAVE_STORAGE_KEY);
    sessionStorage.removeItem(UNDO_STORAGE_KEY);
    pastRef.current = [];
    futureRef.current = [];
    pushHistory(project.slides);
    setProject({
      id: genProjectId(),
      title: "Naskah Presentasi Sidang Skripsi",
      mode: "slide",
      slides: JSON.parse(JSON.stringify(initialTemplate.slides)),
      activeSlideId: initialTemplate.slides[0].id,
      selectedElementIds: [],
      scale: 0.55,
      panX: 40,
      panY: 30,
      showGrid: true,
      snapToGrid: true,
      gridSize: 20,
      showRulers: true,
    });
  }, [project.slides, pushHistory]);

  // Apply a unified color theme to the active slide and all its elements
  const applyThemeToActiveSlide = useCallback(
    (theme: {
      background: string;
      primaryAccent: string;
      cardFill: string;
      textColor: string;
    }) => {
      pushHistory(project.slides);
      setProject((prev) => {
        const newSlides = prev.slides.map((slide) => {
          if (slide.id !== prev.activeSlideId) return slide;
          const newElements = slide.elements.map((el) => {
            const updated = { ...el };
            if (
              ["button", "metric-card", "badge-shape", "chart"].includes(
                el.type,
              )
            ) {
              updated.fill = theme.primaryAccent;
            } else if (["card", "rect"].includes(el.type)) {
              updated.fill = theme.cardFill;
            }
            if (["heading"].includes(el.type)) {
              updated.color = "#ffffff";
            } else if (["text", "quote"].includes(el.type)) {
              updated.color = theme.textColor;
            }
            return updated;
          });
          return {
            ...slide,
            background: theme.background,
            elements: newElements,
          };
        });
        return { ...prev, slides: newSlides };
      });
    },
    [project.slides, pushHistory],
  );

  // Apply a unified color theme across ALL slides in the project
  const applyThemeToAllSlides = useCallback(
    (theme: {
      background: string;
      primaryAccent: string;
      cardFill: string;
      textColor: string;
    }) => {
      pushHistory(project.slides);
      setProject((prev) => {
        const newSlides = prev.slides.map((slide) => {
          const newElements = slide.elements.map((el) => {
            const updated = { ...el };
            if (
              ["button", "metric-card", "badge-shape", "chart"].includes(
                el.type,
              )
            ) {
              updated.fill = theme.primaryAccent;
            } else if (["card", "rect"].includes(el.type)) {
              updated.fill = theme.cardFill;
            }
            if (["heading"].includes(el.type)) {
              updated.color =
                theme.textColor.startsWith("#f") ||
                  theme.textColor.startsWith("#a") ||
                  theme.textColor.startsWith("#b") ||
                  theme.textColor.startsWith("#c") ||
                  theme.textColor === "#ffffff"
                  ? "#ffffff"
                  : "#0f172a";
            } else if (["text", "quote"].includes(el.type)) {
              updated.color = theme.textColor;
            }
            return updated;
          });
          return {
            ...slide,
            background: theme.background,
            elements: newElements,
          };
        });
        return { ...prev, slides: newSlides };
      });
    },
    [project.slides, pushHistory],
  );

  // Apply a unified font family across all textual elements on the active slide
  const applyFontToActiveSlide = useCallback(
    (fontFamily: string) => {
      pushHistory(project.slides);
      setProject((prev) => {
        const slide = prev.slides.find((s) => s.id === prev.activeSlideId);
        if (!slide) return prev;
        const newElements = slide.elements.map((el) => {
          if (["heading", "text", "quote", "button", "badge-shape", "metric-card"].includes(el.type)) {
            return { ...el, fontFamily };
          }
          return el;
        });
        const newSlides = prev.slides.map((s) =>
          s.id === prev.activeSlideId ? { ...s, elements: newElements } : s,
        );
        return { ...prev, slides: newSlides };
      });
    },
    [project.slides, pushHistory],
  );

  // Apply a unified font family across ALL slides in the project
  const applyFontToAllSlides = useCallback(
    (fontFamily: string) => {
      pushHistory(project.slides);
      setProject((prev) => {
        const newSlides = prev.slides.map((slide) => {
          const newElements = slide.elements.map((el) => {
            if (["heading", "text", "quote", "button", "badge-shape", "metric-card"].includes(el.type)) {
              return { ...el, fontFamily };
            }
            return el;
          });
          return { ...slide, elements: newElements };
        });
        return { ...prev, slides: newSlides };
      });
    },
    [project.slides, pushHistory],
  );

  // Update slide numbering settings (format, position, cover exclusion)
  const updateSlideNumberSettings = useCallback(
    (
      settings: Partial<
        Pick<
          DesignProject,
          | "showSlideNumbers"
          | "slideNumberFormat"
          | "slideNumberPosition"
          | "skipCoverSlideNumber"
        >
      >,
    ) => {
      setProject((prev) => ({
        ...prev,
        ...settings,
      }));
    },
    [],
  );

  // Apply curated font pairing to all slides
  const applyFontPairingToAllSlides = useCallback(
    (headingFont: string, bodyFont: string): number => {
      pushHistory(project.slides);
      let count = 0;
      setProject((prev) => {
        const newSlides = prev.slides.map((slide) => {
          const newElements = slide.elements.map((el) => {
            if (
              [
                "heading",
                "text",
                "quote",
                "button",
                "badge-shape",
                "metric-card",
              ].includes(el.type)
            ) {
              count++;
              const isHeading =
                el.type === "heading" ||
                (el.fontSize !== undefined && el.fontSize >= 28);
              return { ...el, fontFamily: isHeading ? headingFont : bodyFont };
            }
            return el;
          });
          return { ...slide, elements: newElements };
        });
        return { ...prev, slides: newSlides };
      });
      return count;
    },
    [project.slides, pushHistory],
  );

  // Apply curated font pairing to active slide
  const applyFontPairingToActiveSlide = useCallback(
    (headingFont: string, bodyFont: string): number => {
      pushHistory(project.slides);
      let count = 0;
      setProject((prev) => {
        const newSlides = prev.slides.map((slide) => {
          if (slide.id !== prev.activeSlideId) return slide;
          const newElements = slide.elements.map((el) => {
            if (
              [
                "heading",
                "text",
                "quote",
                "button",
                "badge-shape",
                "metric-card",
              ].includes(el.type)
            ) {
              count++;
              const isHeading =
                el.type === "heading" ||
                (el.fontSize !== undefined && el.fontSize >= 28);
              return { ...el, fontFamily: isHeading ? headingFont : bodyFont };
            }
            return el;
          });
          return { ...slide, elements: newElements };
        });
        return { ...prev, slides: newSlides };
      });
      return count;
    },
    [project.slides, pushHistory],
  );

  // Auto-fix layout issues on the active slide
  const applyLayoutAutoFixToActiveSlide = useCallback((): number => {
    pushHistory(project.slides);
    let count = 0;
    setProject((prev) => {
      const slide = prev.slides.find((s) => s.id === prev.activeSlideId);
      if (!slide) return prev;
      const validSlideIds = new Set(prev.slides.map((s) => s.id));
      const { fixedSlide, fixCount } = autoFixSlide(slide, validSlideIds);
      count = fixCount;
      const newSlides = prev.slides.map((s) =>
        s.id === prev.activeSlideId ? fixedSlide : s,
      );
      return { ...prev, slides: newSlides };
    });
    return count;
  }, [project.slides, pushHistory]);

  // Harmonize color contrast across ALL slides in the project (WCAG AA/AAA compliance)
  const harmonizeContrastAllSlides = useCallback((): number => {
    pushHistory(project.slides);
    let totalFixed = 0;
    const textTypes = new Set([
      "heading",
      "text",
      "quote",
      "button",
      "card",
      "rect",
      "badge-shape",
    ]);

    const updatedSlides = project.slides.map((slide) => {
      const slideBgHex = slide.background?.startsWith("#")
        ? slide.background
        : "#0f172a";

      let slideHasFix = false;
      const updatedElements = slide.elements.map((el) => {
        if (el.hidden || !textTypes.has(el.type)) return el;
        const effectiveBg =
          el.fill && el.fill.startsWith("#") && el.fill !== "transparent"
            ? el.fill
            : slideBgHex;
        const textColor =
          el.color && el.color.startsWith("#") ? el.color : "#ffffff";
        const score = evaluateContrast(textColor, effectiveBg);
        if (!score.isGood) {
          totalFixed++;
          slideHasFix = true;
          return {
            ...el,
            color:
              score.recommendedColor === "#ffffff" ? "#f8fafc" : "#0f172a",
          };
        }
        return el;
      });

      return slideHasFix ? { ...slide, elements: updatedElements } : slide;
    });

    if (totalFixed > 0) {
      setProject((prev) => ({ ...prev, slides: updatedSlides }));
    }
    return totalFixed;
  }, [project.slides, pushHistory]);

  // Auto-fix layout issues across ALL slides in the project
  const applyLayoutAutoFixToAllSlides = useCallback((): number => {
    pushHistory(project.slides);
    let count = 0;
    setProject((prev) => {
      const { fixedSlides, totalFixed } = autoFixAllSlides(prev.slides);
      count = totalFixed;
      return { ...prev, slides: fixedSlides };
    });
    return count;
  }, [project.slides, pushHistory]);

  // Invert Selection: Select all visible unlocked elements on the active slide not currently selected
  const invertSelection = useCallback(() => {
    if (!activeSlide) return;
    const currentSelected = new Set(project.selectedElementIds);
    const inverted = activeSlide.elements
      .filter((el) => !currentSelected.has(el.id) && !el.hidden)
      .map((el) => el.id);
    setProject((prev) => ({ ...prev, selectedElementIds: inverted }));
  }, [activeSlide, project.selectedElementIds]);

  // Batch toggle lock on all selected elements
  const toggleLockSelected = useCallback(() => {
    if (project.selectedElementIds.length === 0 || !activeSlide) return;
    pushHistory(project.slides);
    const selected = activeSlide.elements.filter((el) =>
      project.selectedElementIds.includes(el.id),
    );
    const allLocked = selected.every((el) => el.locked);
    const targetState = !allLocked;

    updateActiveSlide((slide) => ({
      ...slide,
      elements: slide.elements.map((el) => {
        if (project.selectedElementIds.includes(el.id)) {
          return { ...el, locked: targetState };
        }
        return el;
      }),
    }));
  }, [project.selectedElementIds, activeSlide, pushHistory, updateActiveSlide]);

  // Batch toggle hide on all selected elements
  const toggleHideSelected = useCallback(() => {
    if (project.selectedElementIds.length === 0 || !activeSlide) return;
    pushHistory(project.slides);
    const selected = activeSlide.elements.filter((el) =>
      project.selectedElementIds.includes(el.id),
    );
    const allHidden = selected.every((el) => el.hidden);
    const targetState = !allHidden;

    updateActiveSlide((slide) => ({
      ...slide,
      elements: slide.elements.map((el) => {
        if (project.selectedElementIds.includes(el.id)) {
          return { ...el, hidden: targetState };
        }
        return el;
      }),
    }));
  }, [project.selectedElementIds, activeSlide, pushHistory, updateActiveSlide]);

  // Beautify typography on the active slide
  const beautifyActiveSlideTypography = useCallback((): number => {
    pushHistory(project.slides);
    let count = 0;
    setProject((prev) => {
      const slide = prev.slides.find((s) => s.id === prev.activeSlideId);
      if (!slide) return prev;
      const { slide: fixed, changedCount } = beautifySlideTypography(slide);
      count = changedCount;
      const newSlides = prev.slides.map((s) =>
        s.id === prev.activeSlideId ? fixed : s,
      );
      return { ...prev, slides: newSlides };
    });
    return count;
  }, [project.slides, pushHistory]);

  // Beautify typography across all slides in the project
  const beautifyAllSlidesTypography = useCallback((): number => {
    pushHistory(project.slides);
    let count = 0;
    setProject((prev) => {
      const { project: fixedProject, totalChanged } = beautifyProjectTypography(prev);
      count = totalChanged;
      return fixedProject;
    });
    return count;
  }, [project.slides, pushHistory]);

  // Invert active slide background & element colors (Dark ⇄ Light)
  const invertActiveSlideTheme = useCallback(() => {
    if (!activeSlide) return;
    pushHistory(project.slides);

    const isCurrentlyDark =
      activeSlide.background.startsWith("#0") ||
      activeSlide.background.startsWith("#1") ||
      activeSlide.background.includes("#090d16") ||
      activeSlide.background.includes("#0f172a");

    const newBg = isCurrentlyDark ? "#f8fafc" : "#090d16";

    const newElements = activeSlide.elements.map((el) => {
      let updated = { ...el };

      if (isCurrentlyDark) {
        if (
          !el.color ||
          el.color.startsWith("#f") ||
          el.color.startsWith("#e") ||
          el.color === "#ffffff"
        ) {
          updated.color = "#0f172a";
        } else if (el.color === "#94a3b8" || el.color === "#cbd5e1") {
          updated.color = "#475569";
        }
        if (
          el.fill &&
          (el.fill.startsWith("#0") ||
            el.fill.startsWith("#1") ||
            el.fill.startsWith("rgba(30") ||
            el.fill.startsWith("rgba(59"))
        ) {
          updated.fill = "#ffffff";
          updated.stroke = "#cbd5e1";
        }
      } else {
        if (
          !el.color ||
          el.color.startsWith("#0") ||
          el.color.startsWith("#1") ||
          el.color === "#0f172a"
        ) {
          updated.color = "#f8fafc";
        } else if (el.color === "#475569" || el.color === "#64748b") {
          updated.color = "#94a3b8";
        }
        if (el.fill && (el.fill.startsWith("#f") || el.fill === "#ffffff")) {
          updated.fill = "#131b2e";
          updated.stroke = "#1e293b";
        }
      }

      return updated;
    });

    updateActiveSlide((slide) => ({
      ...slide,
      background: newBg,
      elements: newElements,
    }));
  }, [activeSlide, project.slides, pushHistory, updateActiveSlide]);

  // Global Replace Color across all slides and elements
  const replaceColorInProject = useCallback(
    (fromColor: string, toColor: string) => {
      if (!fromColor || !toColor) return 0;
      pushHistory(project.slides);

      const normalizeHex = (c: string): string => {
        const trimmed = c.trim().toLowerCase();
        if (/^#[0-9a-f]{3}$/i.test(trimmed)) {
          return `#${trimmed[1]}${trimmed[1]}${trimmed[2]}${trimmed[2]}${trimmed[3]}${trimmed[3]}`;
        }
        return trimmed;
      };

      const targetFrom = normalizeHex(fromColor);
      let changedCount = 0;

      setProject((prev) => ({
        ...prev,
        slides: prev.slides.map((slide) => ({
          ...slide,
          background:
            normalizeHex(slide.background) === targetFrom
              ? (changedCount++, toColor)
              : slide.background,
          elements: slide.elements.map((el) => {
            const updated = { ...el };
            if (el.fill && normalizeHex(el.fill) === targetFrom) {
              updated.fill = toColor;
              changedCount++;
            }
            if (el.color && normalizeHex(el.color) === targetFrom) {
              updated.color = toColor;
              changedCount++;
            }
            if (el.stroke && normalizeHex(el.stroke) === targetFrom) {
              updated.stroke = toColor;
              changedCount++;
            }
            return updated;
          }),
        })),
      }));

      return changedCount;
    },
    [project.slides, pushHistory],
  );

  // Batch Update Transitions across all slides or target slides
  const batchUpdateSlideTransitions = useCallback(
    (
      transition: Slide["transition"] | Partial<Slide>,
      targetSlideIds?: string[],
    ) => {
      pushHistory(project.slides);
      setProject((prev) => {
        const idSet = targetSlideIds && targetSlideIds.length > 0 ? new Set(targetSlideIds) : null;
        return {
          ...prev,
          slides: prev.slides.map((s) => {
            if (idSet && !idSet.has(s.id)) return s;
            if (typeof transition === "object" && transition !== null) {
              return { ...s, ...transition };
            }
            return { ...s, transition, transitionIn: transition as any };
          }),
        };
      });
    },
    [project.slides, pushHistory],
  );

  return {
    project,
    setProject,
    lastSaved,
    activeSlide,
    selectedElements,
    undo,
    redo,
    canUndo: pastRef.current.length > 0,
    canRedo: futureRef.current.length > 0,
    addElement,
    addElements,
    updateElement,
    propagateSymbolUpdate,
    updateSelectedElements,
    updateElementLive,
    moveSelectedElementsLive,
    commitHistory,
    updateSlideSettings,
    updateActiveSlideElements,
    deleteSelectedElements,
    deleteElementById,
    toggleLockElement,
    toggleHideElement,
    duplicateSelectedElements,
    copySelectedElements,
    pasteElements,
    groupSelectedElements,
    ungroupSelectedElements,
    ungroupGroup,
    ungroupElementById,
    nudgeSelectedElements,
    alignSelectedElement,
    alignSelectedElementXY,
    distributeSelectedElements,
    tidyUpSelectedElements,
    selectAllElements,
    deselectAllElements,
    reorderSelectedElement,
    addSlide,
    addSlideAfter,
    duplicateSlide,
    deleteSlide,
    deleteSlides,
    duplicateSlides,
    reorderSlide,
    moveSlideToIndex,
    moveMultipleSlidesToIndex,
    reverseSlidesOrder,
    loadTemplate,
    appendTemplateSlides,
    insertSingleSlide,
    generateAgendaSlide,
    saveProjectToFile,
    loadProjectData,
    replaceTextInElements,
    replaceSingleText,
    replaceColorInProject,
    batchUpdateSlideTransitions,
    resetProjectToDefault,
    applyThemeToActiveSlide,
    applyThemeToAllSlides,
    applyFontToActiveSlide,
    applyFontToAllSlides,
    updateSlideNumberSettings,
    applyFontPairingToActiveSlide,
    applyFontPairingToAllSlides,
    applyLayoutAutoFixToActiveSlide,
    applyLayoutAutoFixToAllSlides,
    harmonizeContrastAllSlides,
    invertActiveSlideTheme,
    invertSelection,
    toggleLockSelected,
    toggleHideSelected,
    beautifyActiveSlideTypography,
    beautifyAllSlidesTypography,
  };
}
