import React, { useState, useRef, useEffect, Suspense } from "react";
import { useDesignStore } from "./state/useDesignStore";
import { Navbar } from "./components/Navbar";
import { SidebarPalette } from "./components/SidebarPalette";
import { CanvasViewport } from "./components/CanvasViewport";
import { PropertyInspector } from "./components/PropertyInspector";
import { SlideStrip } from "./components/SlideStrip";
import { getSharedProject } from "./utils/apiClient";
import { loadCollabComments } from "./utils/collabComments";
import { detachSymbolPatch, resetOverridesPatch } from "./utils/symbols";
import { CodeEditorDrawer } from "./components/CodeEditorDrawer";
const ExportModal = React.lazy(() =>
  import("./components/ExportModal").then((m) => ({ default: m.ExportModal })),
);
const PresenterModal = React.lazy(() =>
  import("./components/PresenterModal").then((m) => ({ default: m.PresenterModal })),
);
const TemplatesModal = React.lazy(() =>
  import("./components/TemplatesModal").then((m) => ({ default: m.TemplatesModal })),
);
const SlideSorterModal = React.lazy(() =>
  import("./components/SlideSorterModal").then((m) => ({ default: m.SlideSorterModal })),
);
const DeckStatsModal = React.lazy(() =>
  import("./components/DeckStatsModal").then((m) => ({ default: m.DeckStatsModal })),
);
const VersionHistoryModal = React.lazy(() =>
  import("./components/VersionHistoryModal").then((m) => ({ default: m.VersionHistoryModal })),
);
const CloudSyncModal = React.lazy(() =>
  import("./components/CloudSyncModal").then((m) => ({ default: m.CloudSyncModal })),
);
const AIGeneratorModal = React.lazy(() =>
  import("./components/AIGeneratorModal").then((m) => ({ default: m.AIGeneratorModal })),
);
const BrandKitModal = React.lazy(() =>
  import("./components/BrandKitModal").then((m) => ({ default: m.BrandKitModal })),
);
const CollabCommentsDrawer = React.lazy(() =>
  import("./components/CollabCommentsDrawer").then((m) => ({
    default: m.CollabCommentsDrawer,
  })),
);
import { Toolbar } from "./components/Toolbar";
import { QuickCommandPalette } from "./components/QuickCommandPalette";
import { ContextMenu } from "./components/ContextMenu";
import { ShortcutsModal } from "./components/ShortcutsModal";
import { FindReplaceModal } from "./components/FindReplaceModal";
import { DesignElement, Slide, DesignProject } from "./types";
import { preloadCoreFonts } from "./utils/fontLoader";
import { initSavedBrandFonts } from "./utils/brandKit";
import { AudienceScreen } from "./components/AudienceScreen";
import { PresenterMobileRemote } from "./components/presenter/PresenterMobileRemote";
import { renderElementJSX } from "./engine/tailwind-exporter";
import {
  copyElementStyle,
  pasteElementStyle,
  hasCopiedStyle,
} from "./utils/styleClipboard";
import {
  Layers,
  Sliders,
  X,
  AlignLeft,
  AlignCenter,
  AlignRight,
  AlignStartVertical,
  AlignCenterVertical,
  AlignEndVertical,
  AlignHorizontalDistributeCenter,
  AlignVerticalDistributeCenter,
  Group,
  Trash2,
} from "lucide-react";
import { soundEffects } from "./utils/audioEffects";
import confetti from "canvas-confetti";
import { applyAutoLayout, AutoLayoutConfig } from "./utils/autoLayout";
import { useCollaboration } from "./hooks/useCollaboration";
import { CollabCursors } from "./components/CollabCursors";
import { beautifyText } from "./utils/smartTypography";
import { useTranslation } from "./i18n/PolyglotContext";
import { explodeCompound } from "./utils/componentExploder";

export default function App() {
  const { t } = useTranslation();
  // If URL has ?mode=audience, render clean secondary projector screen
  if (
    typeof window !== "undefined" &&
    window.location.search.includes("mode=audience")
  ) {
    return <AudienceScreen />;
  }

  // If URL has ?remote=1, render dedicated mobile smartphone controller
  if (
    typeof window !== "undefined" &&
    window.location.search.includes("remote=1")
  ) {
    return <PresenterMobileRemote />;
  }

  const {
    project,
    setProject,
    activeSlide,
    selectedElements,
    undo,
    redo,
    canUndo,
    canRedo,
    addElement,
    addElements,
    updateElement,
    updateSelectedElements,
    updateElementLive,
    moveSelectedElementsLive,
    commitHistory,
    updateSlideSettings,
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
    propagateSymbolUpdate,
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
    saveProjectToFile,
    loadProjectData,
    lastSaved,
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
    updateActiveSlideElements,
    generateAgendaSlide,
    invertSelection,
    toggleLockSelected,
    toggleHideSelected,
    beautifyActiveSlideTypography,
    beautifyAllSlidesTypography,
  } = useDesignStore();

  const [isCodeDrawerOpen, setIsCodeDrawerOpen] = useState(false);
  const [isPresenterOpen, setIsPresenterOpen] = useState(false);
  const [presenterStartFromFirst, setPresenterStartFromFirst] = useState(false);
  const [isExportOpen, setIsExportOpen] = useState(false);
  const [isTemplatesOpen, setIsTemplatesOpen] = useState(false);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [isShortcutsOpen, setIsShortcutsOpen] = useState(false);
  const [isFindReplaceOpen, setIsFindReplaceOpen] = useState(false);
  const [isSlideSorterOpen, setIsSlideSorterOpen] = useState(false);
  const [isStatsOpen, setIsStatsOpen] = useState(false);
  const [isVersionHistoryOpen, setIsVersionHistoryOpen] = useState(false);
  const [isCloudSyncOpen, setIsCloudSyncOpen] = useState(false);
  const [isAIGeneratorOpen, setIsAIGeneratorOpen] = useState(false);
  const [aiUndoSnapshot, setAiUndoSnapshot] = useState<typeof project | null>(null);
  const [isBrandKitOpen, setIsBrandKitOpen] = useState(false);
  const [brandKitUndoSnapshot, setBrandKitUndoSnapshot] = useState<typeof project | null>(null);
  const [isCommentsOpen, setIsCommentsOpen] = useState(false);
  const [commentPinsVersion, setCommentPinsVersion] = useState(0);
  const [isPickingCommentPin, setIsPickingCommentPin] = useState(false);
  const [pickedCommentPin, setPickedCommentPin] = useState<{ x: number; y: number } | null>(null);
  const [focusedCommentId, setFocusedCommentId] = useState<string | null>(null);
  const [templateHubTab, setTemplateHubTab] = useState<'studio' | 'marketplace'>('studio');
  const [showSafeMargin, setShowSafeMargin] = useState(false);

  // Collaboration — connect to the active project's collab room.
  // cloudProjectId is set when the user saves/loads from cloud.
  const [cloudProjectId, setCloudProjectId] = useState<string | null>(null);
  const unresolvedSlideComments = React.useMemo(() => {
    void commentPinsVersion;
    return loadCollabComments(cloudProjectId || project.id).filter(
      (c) => c.slideId === project.activeSlideId && !c.resolved,
    );
  }, [cloudProjectId, project.id, project.activeSlideId, commentPinsVersion]);
  const {
    cursors: collabCursors,
    peerCount,
    isConnected: isCollabConnected,
    lockedElements,
    sendCursor,
    sendCursorLeave,
    sendCommentEvent,
    onCommentEvent,
  } = useCollaboration(cloudProjectId);
  const [isZenMode, setIsZenMode] = useState(false);
  const [isMobileLeftOpen, setIsMobileLeftOpen] = useState(false);
  const [isMobileRightOpen, setIsMobileRightOpen] = useState(false);
  const [bridgeNotice, setBridgeNotice] = useState<string | null>(null);

  // Floating Context Menu State
  const [contextMenu, setContextMenu] = useState<{
    x: number;
    y: number;
    element: DesignElement | null;
  } | null>(null);

  // Hidden file input for Replace Image action from Context Menu
  const replaceImageTargetIdRef = useRef<string | null>(null);
  const replaceImageFileInputRef = useRef<HTMLInputElement | null>(null);

  const handleTriggerReplaceImage = (element: DesignElement) => {
    replaceImageTargetIdRef.current = element.id;
    if (replaceImageFileInputRef.current) {
      replaceImageFileInputRef.current.value = "";
      replaceImageFileInputRef.current.click();
    }
  };

  const handleReplaceImageFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    const targetId = replaceImageTargetIdRef.current;
    if (!file || !targetId) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const dataUrl = ev.target?.result as string;
      if (dataUrl) {
        updateElement(targetId, { imageUrl: dataUrl });
        setBridgeNotice("🖼️ " + t("notifications.imageUpdated"));
        confetti({ particleCount: 25, spread: 45, origin: { y: 0.7 } });
      }
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  const artboardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    preloadCoreFonts();
    initSavedBrandFonts();
  }, []);

  const selectedElement =
    selectedElements.length > 0 ? selectedElements[0] : null;

  const handleExplodeElement = React.useCallback(
    (element: DesignElement) => {
      const replacements = explodeCompound(element);
      if (!replacements || replacements.length === 0) return;
      commitHistory();
      const idx = activeSlide.elements.findIndex((el) => el.id === element.id);
      if (idx === -1) return;
      const newElements = [...activeSlide.elements];
      newElements.splice(idx, 1, ...replacements);
      updateSlideSettings(activeSlide.id, { elements: newElements });
      setProject((prev) => ({
        ...prev,
        selectedElementIds: replacements.map((r) => r.id),
      }));
      soundEffects.playClick();
      setBridgeNotice("✓ Komponen berhasil dipecah ke elemen asli!");
    },
    [activeSlide, commitHistory, updateSlideSettings, setProject],
  );

  // Group-aware element selection helper
  const handleSelectElementWithGroup = React.useCallback(
    (elementId: string, multi: boolean) => {
      if (!elementId) {
        setProject((prev) => ({ ...prev, selectedElementIds: [] }));
        return;
      }
      const targetEl = activeSlide.elements.find((el) => el.id === elementId);
      const groupMemberIds = targetEl?.groupId
        ? activeSlide.elements
          .filter((el) => el.groupId === targetEl.groupId)
          .map((el) => el.id)
        : [elementId];

      setProject((prev) => {
        if (multi) {
          const alreadySelected = groupMemberIds.every((id) =>
            prev.selectedElementIds.includes(id),
          );
          const newIds = alreadySelected
            ? prev.selectedElementIds.filter(
              (id) => !groupMemberIds.includes(id),
            )
            : [...new Set([...prev.selectedElementIds, ...groupMemberIds])];
          return { ...prev, selectedElementIds: newIds };
        } else {
          return { ...prev, selectedElementIds: groupMemberIds };
        }
      });
    },
    [activeSlide],
  );

  // Zoom To Fit calculation
  const handleZoomToFit = React.useCallback(
    (targetSlide?: Slide) => {
      const mainEl = document.querySelector("main");
      const slideToFit = targetSlide || activeSlide;
      if (!mainEl || !slideToFit) return;
      const padding = 120;
      const availW = mainEl.clientWidth - padding;
      const availH = mainEl.clientHeight - padding;
      const fitScale = Math.min(
        availW / (slideToFit.width || 1920),
        availH / (slideToFit.height || 1080),
        1.2,
      );
      const roundedScale = Math.max(0.15, Number(fitScale.toFixed(2)));
      const panX = Math.round(
        (mainEl.clientWidth - (slideToFit.width || 1920) * roundedScale) / 2,
      );
      const panY = Math.round(
        (mainEl.clientHeight - (slideToFit.height || 1080) * roundedScale) / 2,
      );
      setProject((prev) => ({ ...prev, scale: roundedScale, panX, panY }));
    },
    [activeSlide, setProject],
  );

  // Zoom to selected elements (Figma Shift+2 behavior)
  const handleZoomToSelection = React.useCallback(() => {
    const mainEl = document.querySelector("main");
    if (!mainEl || !activeSlide || project.selectedElementIds.length === 0)
      return;
    const selectedElements = activeSlide.elements.filter((el) =>
      project.selectedElementIds.includes(el.id),
    );
    if (selectedElements.length === 0) return;

    let minX = Infinity;
    let minY = Infinity;
    let maxX = -Infinity;
    let maxY = -Infinity;

    selectedElements.forEach((el) => {
      minX = Math.min(minX, el.x);
      minY = Math.min(minY, el.y);
      maxX = Math.max(maxX, el.x + el.width);
      maxY = Math.max(maxY, el.y + el.height);
    });

    const selW = Math.max(maxX - minX, 50);
    const selH = Math.max(maxY - minY, 50);
    const padding = 140;
    const availW = Math.max(mainEl.clientWidth - padding, 100);
    const availH = Math.max(mainEl.clientHeight - padding, 100);

    const fitScale = Math.min(availW / selW, availH / selH, 2.5);
    const roundedScale = Math.max(0.2, Number(fitScale.toFixed(2)));

    const centerX = minX + selW / 2;
    const centerY = minY + selH / 2;

    const panX = Math.round(mainEl.clientWidth / 2 - centerX * roundedScale);
    const panY = Math.round(mainEl.clientHeight / 2 - centerY * roundedScale);

    setProject((prev) => ({ ...prev, scale: roundedScale, panX, panY }));
  }, [activeSlide, project.selectedElementIds, setProject]);

  // Copy active artboard PNG to clipboard (Ctrl+Shift+C)
  const handleCopyArtboardToClipboard = React.useCallback(async () => {
    if (!artboardRef.current) return;
    // Lazy-load the export engine (html-to-image, jsPDF) only when needed.
    const { copyArtboardToClipboard } = await import("./engine/canvas-exporter");
    const success = await copyArtboardToClipboard(artboardRef.current);
    if (success) {
      confetti({ particleCount: 50, spread: 50, origin: { y: 0.7 } });
    }
  }, [artboardRef]);

  // Global Keyboard Shortcuts (Figma / Canva style)
  useEffect(() => {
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

      // 0. Quick Command Bar: Ctrl+K / Cmd+K
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsCommandPaletteOpen((prev) => !prev);
        return;
      }

      // 0.1 Zoom to Fit: Ctrl+0 / Cmd+0
      if ((e.ctrlKey || e.metaKey) && e.key === "0") {
        e.preventDefault();
        handleZoomToFit();
        return;
      }

      // 0.12 Zoom to Fit alias: Shift+1 (Figma convention)
      if (
        e.shiftKey &&
        (e.key === "1" || e.key === "!") &&
        !e.ctrlKey &&
        !e.metaKey
      ) {
        e.preventDefault();
        handleZoomToFit();
        return;
      }

      // 0.13 Zoom to 100%: Shift+0 (Figma convention)
      if (
        e.shiftKey &&
        (e.key === "0" || e.key === ")") &&
        !e.ctrlKey &&
        !e.metaKey
      ) {
        e.preventDefault();
        setProject((prev) => ({
          ...prev,
          scale: 1,
          panX: Math.round(
            (document.querySelector("main")?.clientWidth || 800) / 2 -
            (prev.slides.find((s) => s.id === prev.activeSlideId)?.width ||
              1920) /
            2,
          ),
          panY: Math.round(
            (document.querySelector("main")?.clientHeight || 600) / 2 -
            (prev.slides.find((s) => s.id === prev.activeSlideId)?.height ||
              1080) /
            2,
          ),
        }));
        return;
      }

      // 0.15 Zoom to Selection: Shift+2
      if (
        e.shiftKey &&
        (e.key === "2" || e.key === "@") &&
        !e.ctrlKey &&
        !e.metaKey
      ) {
        e.preventDefault();
        handleZoomToSelection();
        return;
      }

      // 0.2 Select All: Ctrl+A / Cmd+A
      if ((e.ctrlKey || e.metaKey) && !e.shiftKey && e.key.toLowerCase() === "a") {
        e.preventDefault();
        selectAllElements();
        return;
      }

      // 0.20 Fast Animation / Transition cycle: Alt+A
      if (e.altKey && !e.ctrlKey && !e.metaKey && e.key.toLowerCase() === "a") {
        e.preventDefault();
        const ANIM_LIST = ['none', 'fade-in', 'slide-up', 'zoom-in', 'rotate-in', 'shimmer', 'bounce-in', 'float-levitate'];
        const TRANS_LIST = ['fade', 'slide', 'slide-vertical', 'zoom', 'flip-cube', 'blur-fade'];

        if (project.selectedElementIds.length > 0) {
          const firstSelected = activeSlide.elements.find(el => project.selectedElementIds.includes(el.id));
          const curAnim = firstSelected?.animation || 'none';
          const nextIdx = (ANIM_LIST.indexOf(curAnim) + 1) % ANIM_LIST.length;
          const nextAnim = ANIM_LIST[nextIdx];

          setProject(prev => ({
            ...prev,
            slides: prev.slides.map(s =>
              s.id === prev.activeSlideId
                ? {
                    ...s,
                    elements: s.elements.map(el =>
                      prev.selectedElementIds.includes(el.id)
                        ? { ...el, animation: nextAnim as any }
                        : el
                    ),
                  }
                : s
            ),
          }));
          soundEffects.playClick();
          setBridgeNotice(`✨ Animasi Elemen: ${nextAnim} (Alt+A)`);
        } else {
          const curTrans = activeSlide.transitionIn || 'fade';
          const nextIdx = (TRANS_LIST.indexOf(curTrans) + 1) % TRANS_LIST.length;
          const nextTrans = TRANS_LIST[nextIdx];

          setProject(prev => ({
            ...prev,
            slides: prev.slides.map(s =>
              s.id === prev.activeSlideId
                ? { ...s, transition: nextTrans as any, transitionIn: nextTrans as any }
                : s
            ),
          }));
          soundEffects.playClick();
          setBridgeNotice(`🎬 Transisi Slide: ${nextTrans} (Alt+A)`);
        }
        return;
      }

      // 0.21 Invert Selection: Ctrl+Shift+I / Cmd+Shift+I
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === "i") {
        e.preventDefault();
        invertSelection();
        soundEffects.playClick();
        return;
      }

      // 0.22 Batch Lock / Unlock: Ctrl+Shift+L / Cmd+Shift+L
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === "l") {
        e.preventDefault();
        toggleLockSelected();
        soundEffects.playClick();
        return;
      }

      // 0.23 Batch Hide / Unhide: Ctrl+Shift+H / Cmd+Shift+H
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === "h") {
        e.preventDefault();
        toggleHideSelected();
        soundEffects.playClick();
        return;
      }

      // 0.3 Deselect All: Escape
      if (e.key === "Escape") {
        e.preventDefault();
        deselectAllElements();
        return;
      }

      // 0.4 Toggle Rulers: Shift+R
      if (
        e.shiftKey &&
        e.key.toLowerCase() === "r" &&
        !e.ctrlKey &&
        !e.metaKey
      ) {
        e.preventDefault();
        setProject((prev) => ({
          ...prev,
          showRulers: prev.showRulers === false ? true : false,
        }));
        return;
      }

      // 0.5 Shortcuts Help Modal: ? or Ctrl+/
      if (e.key === "?" || ((e.ctrlKey || e.metaKey) && e.key === "/")) {
        e.preventDefault();
        setIsShortcutsOpen((prev) => !prev);
        return;
      }

      // 0.6 Presenter Slideshow: F5 (from slide 1) or Shift+F5 (from current slide)
      if (e.key === "F5") {
        e.preventDefault();
        setPresenterStartFromFirst(!e.shiftKey);
        setIsPresenterOpen(true);
        return;
      }

      // 0.7 Export Dialog: Ctrl+E / Cmd+E
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "e") {
        e.preventDefault();
        setIsExportOpen(true);
        return;
      }

      // 0.8 Find & Replace Dialog: Ctrl+H / Cmd+H
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "h") {
        e.preventDefault();
        setIsFindReplaceOpen(true);
        return;
      }

      // 0.90 Layout Auto-Fix: Alt+Shift+F
      if (e.altKey && e.shiftKey && e.key.toLowerCase() === "f") {
        e.preventDefault();
        soundEffects.playClick();
        const count = applyLayoutAutoFixToActiveSlide();
        setBridgeNotice(
          count > 0
            ? `✓ Berhasil merapikan ${count} penyesuaian tata letak otomatis (Alt+Shift+F)`
            : `✓ Tata letak slide sudah optimal dan rapi`,
        );
        return;
      }

      // 0.9 Zen / Focus Canvas Mode: Shift+F
      if (
        e.shiftKey &&
        e.key.toLowerCase() === "f" &&
        !e.ctrlKey &&
        !e.metaKey &&
        !e.altKey
      ) {
        e.preventDefault();
        setIsZenMode((prev) => !prev);
        return;
      }

      // 0.95 Slide Sorter Grid View: Alt+S
      if (e.altKey && e.key.toLowerCase() === "s") {
        e.preventDefault();
        setIsSlideSorterOpen((prev) => !prev);
        return;
      }

      // 1. Delete / Backspace
      if (e.key === "Delete" || e.key === "Backspace") {
        if (project.selectedElementIds.length > 0) {
          e.preventDefault();
          deleteSelectedElements();
        }
      }

      // 2. Undo: Ctrl+Z / Cmd+Z
      if (
        (e.ctrlKey || e.metaKey) &&
        e.key.toLowerCase() === "z" &&
        !e.shiftKey
      ) {
        e.preventDefault();
        undo();
      }

      // 3. Redo: Ctrl+Y or Ctrl+Shift+Z
      if (
        ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "y") ||
        ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === "z")
      ) {
        e.preventDefault();
        redo();
      }

      // 4. Duplicate Slide: Ctrl+Shift+D / Cmd+Shift+D
      if (
        (e.ctrlKey || e.metaKey) &&
        e.shiftKey &&
        e.key.toLowerCase() === "d"
      ) {
        e.preventDefault();
        if (activeSlide) duplicateSlide(activeSlide.id);
        return;
      }

      // 4.1 Duplicate Element or Slide: Ctrl+D / Cmd+D (without Shift)
      if (
        (e.ctrlKey || e.metaKey) &&
        !e.shiftKey &&
        e.key.toLowerCase() === "d"
      ) {
        e.preventDefault();
        if (project.selectedElementIds.length > 0) {
          duplicateSelectedElements();
        } else if (activeSlide) {
          duplicateSlide(activeSlide.id);
        }
      }

      // 5. Copy: Ctrl+C / Cmd+C
      if (
        (e.ctrlKey || e.metaKey) &&
        e.key.toLowerCase() === "c" &&
        !e.shiftKey
      ) {
        if (project.selectedElementIds.length > 0) {
          copySelectedElements();
        }
      }

      // 5.1 Copy Artboard PNG to Clipboard: Ctrl+Shift+C / Cmd+Shift+C
      if (
        (e.ctrlKey || e.metaKey) &&
        e.shiftKey &&
        e.key.toLowerCase() === "c"
      ) {
        e.preventDefault();
        handleCopyArtboardToClipboard();
        return;
      }

      // 6. Paste: Ctrl+V / Cmd+V
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "v") {
        e.preventDefault();
        pasteElements();
      }

      // 6.1 Group: Ctrl+G (without Shift)
      if (
        (e.ctrlKey || e.metaKey) &&
        e.key.toLowerCase() === "g" &&
        !e.shiftKey
      ) {
        e.preventDefault();
        groupSelectedElements();
      }

      // 6.2 Ungroup: Ctrl+Shift+G
      if (
        (e.ctrlKey || e.metaKey) &&
        e.key.toLowerCase() === "g" &&
        e.shiftKey
      ) {
        e.preventDefault();
        ungroupSelectedElements();
      }

      // 6.3 Safe Margins Toggle: Shift+M
      if (
        e.shiftKey &&
        e.key.toLowerCase() === "m" &&
        !e.ctrlKey &&
        !e.metaKey
      ) {
        e.preventDefault();
        setShowSafeMargin((prev) => !prev);
      }

      // 6.4 Reorder Slide Position: Ctrl+Shift+Up/Down/Left/Right
      if (
        (e.ctrlKey || e.metaKey) &&
        e.shiftKey &&
        (e.key === "ArrowUp" || e.key === "ArrowDown" || e.key === "ArrowLeft" || e.key === "ArrowRight")
      ) {
        e.preventDefault();
        if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
          reorderSlide(project.activeSlideId, "left");
        } else {
          reorderSlide(project.activeSlideId, "right");
        }
        return;
      }

      // 6.5 Layer Reordering: Ctrl+[ (down), Ctrl+] (up), Ctrl+Shift+[ (back), Ctrl+Shift+] (front)
      if (
        (e.ctrlKey || e.metaKey) &&
        (e.key === "[" || e.key === "]" || e.key === "{" || e.key === "}")
      ) {
        if (project.selectedElementIds.length > 0) {
          e.preventDefault();
          if (e.shiftKey) {
            if (e.key === "]" || e.key === "}") {
              reorderSelectedElement("front");
            } else {
              reorderSelectedElement("back");
            }
          } else {
            if (e.key === "]" || e.key === "}") {
              reorderSelectedElement("up");
            } else {
              reorderSelectedElement("down");
            }
          }
          return;
        }
      }

      // 6.6 Lock / Unlock Elements: Ctrl+L
      if (
        (e.ctrlKey || e.metaKey) &&
        !e.shiftKey &&
        e.key.toLowerCase() === "l"
      ) {
        if (project.selectedElementIds.length > 0) {
          e.preventDefault();
          project.selectedElementIds.forEach((id) => toggleLockElement(id));
          return;
        }
      }

      // 6.7 Canvas Zoom Shortcuts: Ctrl + Plus, Ctrl + Minus, Ctrl + 0 (Reset/Fit)
      if (
        (e.ctrlKey || e.metaKey) &&
        (e.key === "=" || e.key === "+")
      ) {
        e.preventDefault();
        setProject((prev) => ({
          ...prev,
          scale: Number(Math.min(3.0, (prev.scale || 1) + 0.1).toFixed(2)),
        }));
        return;
      }

      if (
        (e.ctrlKey || e.metaKey) &&
        (e.key === "-" || e.key === "_")
      ) {
        e.preventDefault();
        setProject((prev) => ({
          ...prev,
          scale: Number(Math.max(0.15, (prev.scale || 1) - 0.1).toFixed(2)),
        }));
        return;
      }

      if (
        (e.ctrlKey || e.metaKey) &&
        e.key === "0"
      ) {
        e.preventDefault();
        handleZoomToFit();
        return;
      }

      // 6.8 Toggle Zen Mode (Distraction-Free Mode): Ctrl + Shift + F or Shift + F
      if (
        ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === "f") ||
        (e.shiftKey && !e.ctrlKey && !e.metaKey && e.key.toLowerCase() === "f")
      ) {
        e.preventDefault();
        setIsZenMode((prev) => !prev);
        return;
      }

      // 7. Arrow Key Nudge (when elements selected) or Slide Navigation (when canvas idle)
      if (project.selectedElementIds.length > 0) {
        const step = e.shiftKey ? 10 : 1;
        if (e.key === "ArrowLeft") {
          e.preventDefault();
          nudgeSelectedElements(-step, 0);
        } else if (e.key === "ArrowRight") {
          e.preventDefault();
          nudgeSelectedElements(step, 0);
        } else if (e.key === "ArrowUp") {
          e.preventDefault();
          nudgeSelectedElements(0, -step);
        } else if (e.key === "ArrowDown") {
          e.preventDefault();
          nudgeSelectedElements(0, step);
        }
      } else {
        const currentIdx = project.slides.findIndex(
          (s) => s.id === project.activeSlideId,
        );
        if (e.key === "ArrowLeft" || e.key === "PageUp") {
          if (currentIdx > 0) {
            e.preventDefault();
            setProject((prev) => ({
              ...prev,
              activeSlideId: prev.slides[currentIdx - 1].id,
              selectedElementIds: [],
            }));
          }
        } else if (e.key === "ArrowRight" || e.key === "PageDown") {
          if (currentIdx < project.slides.length - 1) {
            e.preventDefault();
            setProject((prev) => ({
              ...prev,
              activeSlideId: prev.slides[currentIdx + 1].id,
              selectedElementIds: [],
            }));
          }
        } else if (e.key === "Home") {
          if (project.slides.length > 0 && currentIdx !== 0) {
            e.preventDefault();
            setProject((prev) => ({
              ...prev,
              activeSlideId: prev.slides[0].id,
              selectedElementIds: [],
            }));
          }
        } else if (e.key === "End") {
          if (
            project.slides.length > 0 &&
            currentIdx !== project.slides.length - 1
          ) {
            e.preventDefault();
            setProject((prev) => ({
              ...prev,
              activeSlideId: prev.slides[prev.slides.length - 1].id,
              selectedElementIds: [],
            }));
          }
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [
    project.selectedElementIds,
    deleteSelectedElements,
    undo,
    redo,
    duplicateSelectedElements,
    copySelectedElements,
    pasteElements,
    groupSelectedElements,
    ungroupSelectedElements,
    ungroupGroup,
    ungroupElementById,
    nudgeSelectedElements,
    selectAllElements,
    deselectAllElements,
    reorderSelectedElement,
    toggleLockElement,
    invertSelection,
    toggleLockSelected,
    toggleHideSelected,
    reorderSlide,
    project.activeSlideId,
  ]);

  // Integration Bridge: Auto-import project from GuidePath via URL Hash (#import_base64=...) or postMessage
  useEffect(() => {
    // 1. Handle postMessage from external parent or window opener (GuidePath)
    const handleBridgeMessage = (event: MessageEvent) => {
      if (
        event.data &&
        event.data.type === "LOAD_DESIGNFLOW_PROJECT" &&
        event.data.project
      ) {
        try {
          loadProjectData(event.data.project);
          setBridgeNotice(
            "🎓 Proyek Sidang dari GuidePath berhasil dimuat ke kanvas!",
          );
          confetti({ particleCount: 60, spread: 70, origin: { y: 0.15 } });
        } catch (err) {
          console.warn("Gagal memuat proyek dari bridge:", err);
        }
      }
    };
    window.addEventListener("message", handleBridgeMessage);

    // Notify window.opener if opened directly in popup
    if (window.opener) {
      try {
        window.opener.postMessage({ type: "DESIGNFLOW_READY" }, "*");
      } catch { }
    }

    // 2. Handle URL Hash bridge (#import_base64=...)
    if (typeof window !== "undefined" && window.location.hash) {
      const hash = window.location.hash;
      if (hash.includes("import_base64=")) {
        try {
          const rawB64 = hash.split("import_base64=")[1];
          if (rawB64) {
            const jsonStr = decodeURIComponent(escape(atob(rawB64)));
            const parsed = JSON.parse(jsonStr);
            if (parsed && parsed.slides && Array.isArray(parsed.slides)) {
              loadProjectData(parsed);
              setBridgeNotice(
                "🎓 Proyek Sidang dari GuidePath berhasil dimuat!",
              );
              confetti({ particleCount: 70, spread: 80, origin: { y: 0.15 } });
              // Clean URL hash so user refresh won't overwrite current state
              window.history.replaceState(null, "", window.location.pathname);
            }
          }
        } catch (err) {
          console.warn("Gagal mendekode import_base64:", err);
        }
      }
    }

    return () => {
      window.removeEventListener("message", handleBridgeMessage);
    };
  }, [loadProjectData]);

  // Handle ?shareId= query param — load a shared cloud project on first visit
  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const shareId = params.get("shareId");
    if (!shareId) return;

    // Remove param immediately so refresh doesn't re-load
    const cleanUrl =
      window.location.pathname +
      (params.toString().replace(`shareId=${shareId}`, "").replace(/^&/, "")
        ? `?${params.toString().replace(`shareId=${shareId}`, "").replace(/^&/, "")}`
        : "");
    window.history.replaceState(null, "", cleanUrl);

    getSharedProject(shareId)
      .then((data: any) => {
        if (data?.slides && Array.isArray(data.slides)) {
          loadProjectData(data as any);
          setBridgeNotice(
            `🔗 Proyek bersama "${data.title ?? "Shared"}" berhasil dimuat!`,
          );
          confetti({ particleCount: 60, spread: 70, origin: { y: 0.15 } });
        }
      })
      .catch((err: any) => {
        const isNetwork =
          err?.message === "Failed to fetch" ||
          err?.message?.includes("ERR_CONNECTION_REFUSED");
        if (!isNetwork) {
          // Only show notice for non-network errors (e.g. 404 not found)
          setBridgeNotice(
            "⚠️ Link berbagi tidak valid atau proyek tidak ditemukan.",
          );
        }
        // If server is simply offline, we stay silent — no distracting banner
      });
  }, []); // run once on mount

  // Auto-dismiss bridge notification after 5 seconds
  useEffect(() => {
    if (!bridgeNotice) return;
    const timer = setTimeout(() => setBridgeNotice(null), 5000);
    return () => clearTimeout(timer);
  }, [bridgeNotice]);

  // Autosave & Crash Recovery State
  const [recoverableSession, setRecoverableSession] = useState<{
    project: DesignProject;
    savedAt: string;
  } | null>(null);

  // Check for auto-saved backup on initial mount ONLY if it truly differs from the loaded project (real crash recovery)
  useEffect(() => {
    try {
      if (typeof window === "undefined") return;
      if (sessionStorage.getItem("designflow_dismissed_backup") === "true") return;

      const raw = localStorage.getItem("designflow_autosave_backup");
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed?.project?.slides?.length && parsed?.savedAt) {
          const backupProj: DesignProject = parsed.project;

          // Check if backup has real, meaningful differences from the currently active project
          const isDifferentFromCurrent = () => {
            if (!project || !project.slides || project.slides.length === 0) return true;
            if (backupProj.slides.length !== project.slides.length) return true;
            if (backupProj.title !== project.title) return true;

            const backupElemCount = backupProj.slides.reduce((acc, s) => acc + (s.elements?.length || 0), 0);
            const curElemCount = project.slides.reduce((acc, s) => acc + (s.elements?.length || 0), 0);
            if (backupElemCount !== curElemCount) return true;

            return JSON.stringify(backupProj.slides) !== JSON.stringify(project.slides);
          };

          if (isDifferentFromCurrent()) {
            const timeStr = new Date(parsed.savedAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
            setRecoverableSession({ project: backupProj, savedAt: timeStr });
          } else {
            // Workspace already has these exact contents. Clean up redundant backup so it doesn't pop up again.
            localStorage.removeItem("designflow_autosave_backup");
          }
        }
      }
    } catch (e) {
      console.warn("Gagal membaca backup autosave:", e);
    }
  }, []);

  // Debounced autosave project state every 2.5 seconds of inactivity
  useEffect(() => {
    if (!project || !project.slides || project.slides.length === 0) return;
    const timer = setTimeout(() => {
      try {
        const payload = JSON.stringify({
          project,
          savedAt: new Date().toISOString(),
        });
        localStorage.setItem("designflow_autosave_backup", payload);
      } catch (e) {
        console.warn("Autosave storage quota exceeded or unavailable:", e);
      }
    }, 2500);
    return () => clearTimeout(timer);
  }, [project]);

  return (
    <div className="flex flex-col w-screen h-screen overflow-hidden bg-slate-950 text-slate-100 font-sans relative">
      {/* Crash Recovery / Session Restore Banner */}
      {recoverableSession && (
        <div className="absolute top-14 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-indigo-950/95 border border-indigo-500/50 text-indigo-100 shadow-2xl backdrop-blur-xl animate-in fade-in slide-in-from-top-4 duration-200">
          <div className="flex items-center gap-2 text-xs">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span>
              {t("sessionRecovery.draftFound", { time: recoverableSession.savedAt })}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                loadProjectData(recoverableSession.project);
                setRecoverableSession(null);
                try {
                  localStorage.removeItem("designflow_autosave_backup");
                } catch {}
                setBridgeNotice(t("sessionRecovery.restoredSuccess"));
                confetti({ particleCount: 50, spread: 60, origin: { y: 0.2 } });
              }}
              className="px-3 py-1 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-semibold shadow-xs transition-all"
            >
              {t("sessionRecovery.restoreBtn")}
            </button>
            <button
              type="button"
              onClick={() => {
                setRecoverableSession(null);
                try {
                  localStorage.removeItem("designflow_autosave_backup");
                  sessionStorage.setItem("designflow_dismissed_backup", "true");
                } catch {}
              }}
              className="px-2.5 py-1 text-xs text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
            >
              {t("sessionRecovery.dismissBtn")}
            </button>
          </div>
        </div>
      )}

      {/* GuidePath Bridge Import Banner */}
      {bridgeNotice && (
        <div className="absolute top-14 left-1/2 -translate-x-1/2 z-50 px-4 py-2 bg-indigo-600/95 border border-indigo-400 text-white rounded-xl shadow-2xl backdrop-blur-md flex items-center gap-2 animate-in fade-in slide-in-from-top-2 duration-200">
          <span className="text-base">🎓</span>
          <span className="text-xs font-semibold">{bridgeNotice}</span>
          <button
            type="button"
            onClick={() => setBridgeNotice(null)}
            className="ml-2 text-indigo-200 hover:text-white p-0.5 rounded transition-colors"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Top Navbar */}
      <Navbar
        title={project.title}
        mode={project.mode}
        canUndo={canUndo}
        canRedo={canRedo}
        isCodeOpen={isCodeDrawerOpen}
        onTitleChange={(title) => setProject((prev) => ({ ...prev, title }))}
        onModeChange={(mode) => setProject((prev) => ({ ...prev, mode }))}
        onUndo={undo}
        onRedo={redo}
        onToggleCode={() => setIsCodeDrawerOpen(!isCodeDrawerOpen)}
        onOpenTemplates={() => setIsTemplatesOpen(true)}
        onOpenPresenter={() => setIsPresenterOpen(true)}
        onOpenExport={() => setIsExportOpen(true)}
        onOpenShortcuts={() => setIsShortcutsOpen(true)}
        onOpenFindReplace={() => setIsFindReplaceOpen(true)}
        onOpenStats={() => setIsStatsOpen(true)}
        onOpenVersionHistory={() => setIsVersionHistoryOpen(true)}
        onOpenCloudSync={() => setIsCloudSyncOpen(true)}
        onOpenAIGenerator={() => setIsAIGeneratorOpen(true)}
        onOpenBrandKit={() => setIsBrandKitOpen(true)}
        onOpenComments={() => setIsCommentsOpen(true)}
        unresolvedCommentsCount={unresolvedSlideComments.length}
        collabPeerCount={peerCount}
        isCollabConnected={isCollabConnected}
        onImportSvg={(elements) => {
          setProject((prev) => ({
            ...prev,
            slides: prev.slides.map((s) =>
              s.id === prev.activeSlideId
                ? { ...s, elements: [...s.elements, ...elements] }
                : s,
            ),
            selectedElementIds: elements.map((e) => e.id),
          }));
          setBridgeNotice(`🧩 ${elements.length} elemen SVG berhasil diimpor ke kanvas.`);
        }}
        onBatchImportImages={(newSlides) => {
          commitHistory();
          setProject((prev) => ({
            ...prev,
            slides: [...prev.slides, ...newSlides],
            activeSlideId: newSlides[0]?.id || prev.activeSlideId,
            selectedElementIds: [],
          }));
          confetti({ particleCount: 40, spread: 50, origin: { y: 0.7 } });
          setBridgeNotice(`🖼️ ${newSlides.length} slide gambar berhasil ditambahkan ke dek!`);
        }}
        onOpenMarketplace={() => {
          setTemplateHubTab('marketplace');
          setIsTemplatesOpen(true);
        }}
        onResetProject={resetProjectToDefault}
        onSaveProject={saveProjectToFile}
        onLoadProject={loadProjectData}
        lastSaved={lastSaved}
        onToggleMobileLeft={() => {
          setIsMobileLeftOpen((prev) => !prev);
          setIsMobileRightOpen(false);
        }}
        onToggleMobileRight={() => {
          setIsMobileRightOpen((prev) => !prev);
          setIsMobileLeftOpen(false);
        }}
        isMobileLeftOpen={isMobileLeftOpen}
        isMobileRightOpen={isMobileRightOpen}
      />

      {/* Main Workspace Workspace */}
      <div className="flex-1 flex overflow-hidden relative">
        {/* Mobile Backdrop Overlay */}
        {(isMobileLeftOpen || isMobileRightOpen) && (
          <div
            onClick={() => {
              setIsMobileLeftOpen(false);
              setIsMobileRightOpen(false);
            }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-30 lg:hidden"
          />
        )}

        {/* Left Elements Palette (Includes Smart Blocks, Media & Layers) */}
        {!isZenMode && (
          <div
            className={`${isMobileLeftOpen
              ? "fixed inset-y-0 left-0 z-40 shadow-2xl flex animate-in slide-in-from-left duration-200"
              : "hidden lg:flex"
              } shrink-0 relative`}
          >
            <SidebarPalette
              mode={project.mode}
              activeSlide={activeSlide}
              selectedElementIds={project.selectedElementIds}
              onSelectElement={handleSelectElementWithGroup}
              onSelectMultipleElements={(ids) => {
                setProject((prev) => ({ ...prev, selectedElementIds: ids }));
              }}
              onToggleLock={toggleLockElement}
              onToggleHide={toggleHideElement}
              onDeleteElement={deleteElementById}
              onReorderElement={reorderSelectedElement}
              onGroupSelected={groupSelectedElements}
              onUngroupSelected={ungroupSelectedElements}
              onUngroupGroup={ungroupGroup}
              onUngroupElement={ungroupElementById}
              onAddElement={(el) => {
                addElement(el);
                if (window.innerWidth < 1024) setIsMobileLeftOpen(false);
              }}
              onAddElements={(els) => {
                addElements(els);
                if (window.innerWidth < 1024) setIsMobileLeftOpen(false);
              }}
            />
            {isMobileLeftOpen && (
              <button
                onClick={() => setIsMobileLeftOpen(false)}
                className="absolute top-3 right-3 p-1.5 rounded-lg bg-slate-800 text-slate-300 lg:hidden z-50 hover:text-white"
                title="Tutup Palet"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        )}

        {/* Center Visual Canvas */}
        <main className="flex-1 relative overflow-hidden bg-slate-950">
          <CanvasViewport
            slide={activeSlide}
            scale={project.scale}
            panX={project.panX}
            panY={project.panY}
            showGrid={project.showGrid}
            showRulers={project.showRulers !== false}
            showSafeMargin={showSafeMargin}
            snapToGrid={project.snapToGrid}
            gridSize={project.gridSize}
            lockedElements={lockedElements}
            selectedElementIds={project.selectedElementIds}
            selectedElements={selectedElements}
            artboardRef={artboardRef}
            onPanChange={(panX, panY) =>
              setProject((prev) => ({ ...prev, panX, panY }))
            }
            onScaleChange={(scale) =>
              setProject((prev) => ({ ...prev, scale }))
            }
            onSelectElement={handleSelectElementWithGroup}
            onSelectMultipleElements={(ids) => {
              setProject((prev) => ({ ...prev, selectedElementIds: ids }));
            }}
            onUpdateElement={updateElement}
            onUpdateElementLive={updateElementLive}
            onMoveSelectedLive={moveSelectedElementsLive}
            onCursorMove={sendCursor}
            onCursorLeave={sendCursorLeave}
            commentPins={
              isCommentsOpen
                ? unresolvedSlideComments.map((c) => ({
                    id: c.id,
                    x: c.x,
                    y: c.y,
                    author: c.author,
                    text: c.text,
                  }))
                : undefined
            }
            onClickCommentPin={(pinId) => {
              setFocusedCommentId(pinId);
              setIsCommentsOpen(true);
            }}
            isPickingPin={isPickingCommentPin}
            onPickPinPosition={(x, y) => {
              setPickedCommentPin({ x, y });
              setIsPickingCommentPin(false);
            }}
            pendingPinPos={pickedCommentPin}
            onCommitHistory={commitHistory}
            onDuplicateSelected={duplicateSelectedElements}
            onExplodeElement={(elementId, replacementElements) => {
              commitHistory();
              const idx = activeSlide.elements.findIndex((el) => el.id === elementId);
              if (idx === -1) return;
              const newElements = [...activeSlide.elements];
              newElements.splice(idx, 1, ...replacementElements);
              updateSlideSettings(activeSlide.id, { elements: newElements });
              setProject((prev) => ({
                ...prev,
                selectedElementIds: replacementElements.map((r) => r.id),
              }));
              soundEffects.playClick();
              setBridgeNotice("✓ Komponen berhasil dipecah ke elemen asli!");
            }}
            slideNumberInfo={{
              current: Math.max(1, project.slides.findIndex((s) => s.id === project.activeSlideId) + 1),
              total: Math.max(1, project.slides.length),
              show: project.showSlideNumbers ?? false,
              format: project.slideNumberFormat ?? "current_total",
              position: project.slideNumberPosition ?? "bottom-right",
              skipCover: project.skipCoverSlideNumber ?? true,
            }}
            allSlides={project.slides}
            onNavigateSlide={(slideId) =>
              setProject((prev) => ({
                ...prev,
                activeSlideId: slideId,
                selectedElementIds: [],
              }))
            }
            onContextMenuElement={(e, el) => {
              setContextMenu({ x: e.clientX, y: e.clientY, element: el });
            }}
            onContextMenuCanvas={(e) => {
              setContextMenu({ x: e.clientX, y: e.clientY, element: null });
            }}
          />

          {/* Floating Mini Alignment & Quick Action Bar for Multi-Selection */}
          {selectedElements.length >= 2 && (
            <div className="absolute top-4 left-1/2 -translate-x-1/2 z-30 bg-slate-900/90 backdrop-blur-xl border border-slate-700/80 rounded-2xl p-1.5 shadow-2xl flex items-center gap-1 text-slate-300 animate-in fade-in slide-in-from-top-2 duration-150 select-none">
              <div className="px-2 py-1 text-[11px] font-bold text-indigo-400 border-r border-slate-800 flex items-center gap-1.5 shrink-0">
                <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
                <span>{selectedElements.length} Elemen</span>
              </div>

              {/* Align Buttons */}
              <button
                onClick={() => {
                  soundEffects.playClick();
                  alignSelectedElement("left");
                }}
                title="Rata Kiri"
                className="p-1.5 hover:bg-slate-800 hover:text-white rounded-lg transition-colors cursor-pointer"
              >
                <AlignLeft className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => {
                  soundEffects.playClick();
                  alignSelectedElement("center");
                }}
                title="Rata Tengah Horizontal"
                className="p-1.5 hover:bg-slate-800 hover:text-white rounded-lg transition-colors cursor-pointer"
              >
                <AlignCenter className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => {
                  soundEffects.playClick();
                  alignSelectedElement("right");
                }}
                title="Rata Kanan"
                className="p-1.5 hover:bg-slate-800 hover:text-white rounded-lg transition-colors cursor-pointer"
              >
                <AlignRight className="w-3.5 h-3.5" />
              </button>
              <div className="w-px h-4 bg-slate-800 mx-0.5" />
              <button
                onClick={() => {
                  soundEffects.playClick();
                  alignSelectedElement("top");
                }}
                title="Rata Atas"
                className="p-1.5 hover:bg-slate-800 hover:text-white rounded-lg transition-colors cursor-pointer"
              >
                <AlignStartVertical className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => {
                  soundEffects.playClick();
                  alignSelectedElement("middle");
                }}
                title="Rata Tengah Vertikal"
                className="p-1.5 hover:bg-slate-800 hover:text-white rounded-lg transition-colors cursor-pointer"
              >
                <AlignCenterVertical className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => {
                  soundEffects.playClick();
                  alignSelectedElement("bottom");
                }}
                title="Rata Bawah"
                className="p-1.5 hover:bg-slate-800 hover:text-white rounded-lg transition-colors cursor-pointer"
              >
                <AlignEndVertical className="w-3.5 h-3.5" />
              </button>
              <div className="w-px h-4 bg-slate-800 mx-0.5" />
              {/* Distribute Buttons */}
              <button
                onClick={() => {
                  soundEffects.playClick();
                  distributeSelectedElements("horizontal");
                }}
                title="Bagi Jarak Horizontal Rata"
                className="p-1.5 hover:bg-slate-800 hover:text-white rounded-lg transition-colors cursor-pointer"
              >
                <AlignHorizontalDistributeCenter className="w-3.5 h-3.5 text-cyan-400" />
              </button>
              <button
                onClick={() => {
                  soundEffects.playClick();
                  distributeSelectedElements("vertical");
                }}
                title="Bagi Jarak Vertikal Rata"
                className="p-1.5 hover:bg-slate-800 hover:text-white rounded-lg transition-colors cursor-pointer"
              >
                <AlignVerticalDistributeCenter className="w-3.5 h-3.5 text-cyan-400" />
              </button>
              <div className="w-px h-4 bg-slate-800 mx-0.5" />
              {/* Group & Delete */}
              <button
                onClick={() => {
                  soundEffects.playClick();
                  groupSelectedElements();
                }}
                title="Gabungkan Menjadi Grup (Ctrl+G)"
                className="px-2 py-1 hover:bg-slate-800 hover:text-white rounded-lg text-xs font-semibold flex items-center gap-1 transition-colors text-indigo-300 cursor-pointer"
              >
                <Group className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Grup</span>
              </button>
              <button
                onClick={() => {
                  soundEffects.playClick();
                  deleteSelectedElements();
                }}
                title="Hapus Semua Terpilih (Del)"
                className="p-1.5 hover:bg-rose-500/20 text-rose-400 hover:text-rose-300 rounded-lg transition-colors cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          {/* Floating Canvas Controls Toolbar (Zoom, Grid, Quick Actions) */}
          <Toolbar
            scale={project.scale}
            showGrid={project.showGrid}
            snapToGrid={project.snapToGrid}
            gridSize={project.gridSize || 20}
            onSetGridSize={(size) =>
              setProject((prev) => ({ ...prev, gridSize: size }))
            }
            showRulers={project.showRulers !== false}
            showSafeMargin={showSafeMargin}
            isZenMode={isZenMode}
            hasSelectedElements={project.selectedElementIds.length > 0}
            selectedCount={project.selectedElementIds.length}
            isGrouped={Boolean(selectedElement?.groupId)}
            canUndo={canUndo}
            canRedo={canRedo}
            onUndo={undo}
            onRedo={redo}
            onZoomIn={() =>
              setProject((prev) => ({
                ...prev,
                scale: Math.min(3.0, Number((prev.scale + 0.1).toFixed(2))),
              }))
            }
            onZoomOut={() =>
              setProject((prev) => ({
                ...prev,
                scale: Math.max(0.15, Number((prev.scale - 0.1).toFixed(2))),
              }))
            }
            onResetZoom={handleZoomToFit}
            onZoomToSelection={handleZoomToSelection}
            onSetScale={(scale) => setProject((prev) => ({ ...prev, scale }))}
            onToggleGrid={() =>
              setProject((prev) => ({ ...prev, showGrid: !prev.showGrid }))
            }
            onToggleSnapToGrid={() =>
              setProject((prev) => ({ ...prev, snapToGrid: !prev.snapToGrid }))
            }
            onToggleRulers={() =>
              setProject((prev) => ({
                ...prev,
                showRulers: prev.showRulers === false ? true : false,
              }))
            }
            onToggleSafeMargin={() => setShowSafeMargin((prev) => !prev)}
            onToggleZenMode={() => setIsZenMode((prev) => !prev)}
            onOpenSlideSorter={() => setIsSlideSorterOpen(true)}
            onGroup={groupSelectedElements}
            onUngroup={ungroupSelectedElements}
            onTidyUp={tidyUpSelectedElements}
            onArrangeGrid={(cols) => {
              const selected = activeSlide.elements.filter((el) =>
                project.selectedElementIds.includes(el.id) && !el.locked,
              );
              if (selected.length < 2) return;
              commitHistory();
              const gap = 24;
              const startX = Math.min(...selected.map((el) => el.x));
              const startY = Math.min(...selected.map((el) => el.y));
              const ordered = [...selected].sort((a, b) => a.y - b.y || a.x - b.x);
              const colWidths: number[] = Array(cols).fill(0);
              const rowCount = Math.ceil(ordered.length / cols);
              const rowHeights: number[] = Array(rowCount).fill(0);
              ordered.forEach((el, idx) => {
                const c = idx % cols;
                const r = Math.floor(idx / cols);
                colWidths[c] = Math.max(colWidths[c], el.width);
                rowHeights[r] = Math.max(rowHeights[r], el.height);
              });
              const posMap = new Map<string, { x: number; y: number }>();
              ordered.forEach((el, idx) => {
                const c = idx % cols;
                const r = Math.floor(idx / cols);
                const x =
                  startX +
                  colWidths.slice(0, c).reduce((acc, w) => acc + w + gap, 0);
                const y =
                  startY +
                  rowHeights.slice(0, r).reduce((acc, h) => acc + h + gap, 0);
                posMap.set(el.id, { x: Math.round(x), y: Math.round(y) });
              });
              setProject((prev) => ({
                ...prev,
                slides: prev.slides.map((s) =>
                  s.id === prev.activeSlideId
                    ? {
                        ...s,
                        elements: s.elements.map((el) => {
                          const pos = posMap.get(el.id);
                          return pos ? { ...el, x: pos.x, y: pos.y } : el;
                        }),
                      }
                    : s,
                ),
              }));
              setBridgeNotice(`📐 ${ordered.length} elemen disusun menjadi grid ${cols} kolom.`);
            }}
            onAlign={alignSelectedElement}
            onDistribute={distributeSelectedElements}
            onInvertSelection={invertSelection}
            onToggleLockSelected={toggleLockSelected}
            onToggleHideSelected={toggleHideSelected}
            onBeautifyTypography={() => {
              const changed = beautifyActiveSlideTypography();
              if (changed > 0) {
                confetti({ particleCount: 40, spread: 45, origin: { y: 0.8 } });
                setBridgeNotice(`✨ Berhasil merapikan tipografi pada ${changed} elemen teks!`);
              } else {
                setBridgeNotice("Tipografi slide sudah rapi dan profesional.");
              }
            }}
            onDeleteSelected={deleteSelectedElements}
            onDuplicateSelected={duplicateSelectedElements}
          />

          {/* Real-time Collaboration Cursors */}
          <CollabCursors
            cursors={collabCursors}
            scale={project.scale}
            panX={project.panX}
            panY={project.panY}
          />

          {/* Collaboration Peer Count Badge */}
          {isCollabConnected && peerCount > 1 && (
            <div
              data-export-ignore="true"
              className="absolute top-3 right-3 z-30 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-[10px] font-semibold shadow-lg backdrop-blur-sm pointer-events-none"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>{peerCount} kolaborator aktif</span>
            </div>
          )}
        </main>

        {/* Right Property Inspector with Visual Icon Picker & Style Controls */}
        {!isZenMode && (
          <div
            className={`${isMobileRightOpen
              ? "fixed inset-y-0 right-0 z-40 shadow-2xl flex animate-in slide-in-from-right duration-200"
              : "hidden lg:flex"
              } shrink-0 relative`}
          >
            <PropertyInspector
              element={selectedElement}
              activeSlide={activeSlide}
              slides={project.slides}
              selectedCount={project.selectedElementIds.length}
              project={project}
              onUpdateSlideNumberSettings={updateSlideNumberSettings}
              onApplyFontPairingToActiveSlide={applyFontPairingToActiveSlide}
              onApplyFontPairingToAllSlides={applyFontPairingToAllSlides}
              onUpdateElement={updateElement}
              onUpdateSlide={updateSlideSettings}
              onDelete={deleteSelectedElements}
              onDuplicate={duplicateSelectedElements}
              onReorder={reorderSelectedElement}
              onAlignElement={alignSelectedElement}
              onAlignElementXY={alignSelectedElementXY}
              onDistributeElements={distributeSelectedElements}
              onTidyUpElements={tidyUpSelectedElements}
              onBatchUpdateElements={updateSelectedElements}
              onApplySlideTheme={applyThemeToActiveSlide}
              onApplyThemeToAllSlides={applyThemeToAllSlides}
              onApplyFontToActiveSlide={applyFontToActiveSlide}
              onApplyFontToAllSlides={applyFontToAllSlides}
              onAutoFixActiveSlide={applyLayoutAutoFixToActiveSlide}
              onAutoFixAllSlides={applyLayoutAutoFixToAllSlides}
              onInvertSlideTheme={invertActiveSlideTheme}
              onHarmonizeContrastAllSlides={harmonizeContrastAllSlides}
              onApplyAutoLayout={(config: AutoLayoutConfig) => {
                if (selectedElements.length < 2) return;
                const updated = applyAutoLayout(selectedElements, config);
                updated.forEach((el) =>
                  updateElement(el.id, { x: el.x, y: el.y }),
                );
                commitHistory();
              }}
              onToggleLock={toggleLockElement}
              onToggleHide={toggleHideElement}
              onGroup={groupSelectedElements}
              onUngroup={ungroupSelectedElements}
              onMakeSymbol={() => {
                if (!selectedElement) return;
                const { genGroupId } = window as any;
                // Use crypto.randomUUID if available, else fallback
                const symbolId =
                  typeof crypto !== "undefined" && crypto.randomUUID
                    ? `sym_${crypto.randomUUID().slice(0, 8)}`
                    : `sym_${Date.now().toString(36)}`;
                updateElement(selectedElement.id, { symbolId, isMaster: true });
              }}
              onPropagateSymbol={() => {
                if (selectedElement?.symbolId) {
                  propagateSymbolUpdate(selectedElement.id);
                }
              }}
              onDetachSymbol={() => {
                if (!selectedElement) return;
                updateElement(selectedElement.id, detachSymbolPatch());
              }}
              onResetSymbolOverrides={() => {
                if (!selectedElement?.symbolId) return;
                const master = activeSlide.elements.find(
                  (el) =>
                    el.symbolId === selectedElement.symbolId && el.isMaster,
                );
                if (!master) return;
                updateElement(selectedElement.id, resetOverridesPatch(master));
              }}
              onReplaceColorInProject={replaceColorInProject}
              onUpdateSlideElements={updateActiveSlideElements}
              onExplodeElement={(elementId, replacementElements) => {
                commitHistory();
                const idx = activeSlide.elements.findIndex((el) => el.id === elementId);
                if (idx === -1) return;
                const newElements = [...activeSlide.elements];
                newElements.splice(idx, 1, ...replacementElements);
                updateSlideSettings(activeSlide.id, { elements: newElements });
                setProject((prev) => ({
                  ...prev,
                  selectedElementIds: replacementElements.map((r) => r.id),
                }));
              }}
            />
            {isMobileRightOpen && (
              <button
                onClick={() => setIsMobileRightOpen(false)}
                className="absolute top-3 right-3 p-1.5 rounded-lg bg-slate-800 text-slate-300 lg:hidden z-50 hover:text-white"
                title="Tutup Pengaturan"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        )}

        {/* Bi-Directional Code Drawer */}
        <CodeEditorDrawer
          isOpen={isCodeDrawerOpen}
          project={project}
          onClose={() => setIsCodeDrawerOpen(false)}
          onApplyCode={(updates) => {
            setProject((prev) => ({ ...prev, ...updates }));
          }}
        />
      </div>

      {/* Bottom Slide Strip for Presentation Mode with Mini Visual Thumbnails */}
      {project.mode === "slide" && (
        <SlideStrip
          slides={project.slides}
          activeSlideId={project.activeSlideId}
          onSelectSlide={(slideId) =>
            setProject((prev) => ({
              ...prev,
              activeSlideId: slideId,
              selectedElementIds: [],
            }))
          }
          onAddSlide={addSlide}
          onAddSlideAfter={addSlideAfter}
          onDuplicateSlide={duplicateSlide}
          onDeleteSlide={deleteSlide}
          onDeleteMultipleSlides={deleteSlides}
          onDuplicateMultipleSlides={duplicateSlides}
          onReorderSlide={reorderSlide}
          onMoveSlideToIndex={moveSlideToIndex}
          onMoveMultipleSlidesToIndex={moveMultipleSlidesToIndex}
          onUpdateSlideTransition={(slideId, transitionIn, applyToAll) => {
            if (applyToAll) {
              batchUpdateSlideTransitions(transitionIn);
            } else {
              updateSlideSettings(slideId, { transition: transitionIn, transitionIn });
            }
          }}
          onUpdateSlideFullTransition={(slideId, updates, applyToAll) => {
            if (applyToAll) {
              commitHistory();
              setProject((prev) => ({
                ...prev,
                slides: prev.slides.map((s) => ({ ...s, ...updates })),
              }));
            } else {
              updateSlideSettings(slideId, updates);
            }
          }}
          onUpdateSlideTitle={(slideId, title) =>
            updateSlideSettings(slideId, { title })
          }
          onUpdateSlideNotes={(slideId, notes) =>
            updateSlideSettings(slideId, { notes })
          }
          onOpenSlideSorter={() => setIsSlideSorterOpen(true)}
          onGenerateAgendaSlide={() => {
            soundEffects.playClick();
            const agenda = generateAgendaSlide();
            setBridgeNotice(`✓ Slide Agenda berhasil dibuat (${agenda.title})`);
          }}
        />
      )}

      {/* Quick Command Palette (Ctrl+K) */}
      <QuickCommandPalette
        isOpen={isCommandPaletteOpen}
        slideWidth={activeSlide.width}
        slideHeight={activeSlide.height}
        onClose={() => setIsCommandPaletteOpen(false)}
        onAddElement={addElement}
        onAddElements={addElements}
        onOpenPresenter={() => setIsPresenterOpen(true)}
        onOpenExport={() => setIsExportOpen(true)}
        onOpenTemplates={() => setIsTemplatesOpen(true)}
        onOpenFindReplace={() => setIsFindReplaceOpen(true)}
        onDuplicateActiveSlide={() => duplicateSlide(project.activeSlideId)}
        onCopyArtboardImage={handleCopyArtboardToClipboard}
        onInvertSlideTheme={invertActiveSlideTheme}
        onAutoFixLayout={() => {
          const fixed = applyLayoutAutoFixToActiveSlide();
          if (fixed > 0) {
            setBridgeNotice(`✓ Berhasil merapikan ${fixed} penyesuaian tata letak slide`);
          } else {
            setBridgeNotice(`✓ Tata letak slide sudah optimal dan rapi`);
          }
        }}
        onOpenSlideSorter={() => setIsSlideSorterOpen(true)}
        onOpenCodeEditor={() => setIsCodeDrawerOpen(true)}
        onOpenStats={() => setIsStatsOpen(true)}
        onSaveProject={saveProjectToFile}
        onSetSlideTransition={(eff, applyAll) => {
          if (applyAll) {
            const currentTrans = activeSlide.transitionIn || 'fade';
            setProject(prev => ({
              ...prev,
              slides: prev.slides.map(s => ({
                ...s,
                transition: currentTrans as any,
                transitionIn: currentTrans as any,
              })),
            }));
            setBridgeNotice(`✓ Efek transisi diterapkan ke seluruh ${project.slides.length} slide`);
          } else {
            setProject(prev => ({
              ...prev,
              slides: prev.slides.map(s =>
                s.id === prev.activeSlideId
                  ? { ...s, transition: eff as any, transitionIn: eff as any }
                  : s
              ),
            }));
            setBridgeNotice(`✓ Efek transisi slide diubah ke: ${eff}`);
          }
          soundEffects.playClick();
          setIsCommandPaletteOpen(false);
        }}
        onSetElementAnimation={(anim) => {
          if (project.selectedElementIds.length > 0) {
            setProject(prev => ({
              ...prev,
              slides: prev.slides.map(s =>
                s.id === prev.activeSlideId
                  ? {
                      ...s,
                      elements: s.elements.map(el =>
                        prev.selectedElementIds.includes(el.id)
                          ? { ...el, animation: anim as any }
                          : el
                      ),
                    }
                  : s
              ),
            }));
            setBridgeNotice(`✓ Animasi diubah ke: ${anim} (${project.selectedElementIds.length} elemen)`);
          } else {
            setProject(prev => ({
              ...prev,
              slides: prev.slides.map(s =>
                s.id === prev.activeSlideId
                  ? {
                      ...s,
                      elements: s.elements.map(el => ({ ...el, animation: anim as any })),
                    }
                  : s
              ),
            }));
            setBridgeNotice(`✓ Animasi diubah ke: ${anim} (seluruh elemen slide)`);
          }
          soundEffects.playClick();
          setIsCommandPaletteOpen(false);
        }}
        elements={activeSlide.elements}
        onSelectElement={(id) => {
          handleSelectElementWithGroup(id, false);
          setIsCommandPaletteOpen(false);
        }}
      />

      {/* Floating Right-Click Context Menu */}
      {contextMenu && (
        <ContextMenu
          x={contextMenu.x}
          y={contextMenu.y}
          element={contextMenu.element}
          selectedCount={project.selectedElementIds.length}
          onClose={() => setContextMenu(null)}
          onCopy={copySelectedElements}
          onPaste={pasteElements}
          onDuplicate={duplicateSelectedElements}
          onGroup={groupSelectedElements}
          onUngroup={ungroupSelectedElements}
          onReorder={reorderSelectedElement}
          onToggleLock={toggleLockElement}
          onToggleHide={toggleHideElement}
          onDelete={deleteSelectedElements}
          onSelectAll={selectAllElements}
          onExplodeElement={handleExplodeElement}
          onOpenCommandPalette={() => setIsCommandPaletteOpen(true)}
          onAddSlide={addSlide}
          onAddSlideAfter={() => addSlideAfter(project.activeSlideId)}
          onDuplicateSlide={() => duplicateSlide(project.activeSlideId)}
          onToggleSafeMargin={() => setShowSafeMargin((prev) => !prev)}
          onAlign={alignSelectedElement}
          onDistribute={distributeSelectedElements}
          onFlip={(dir) => {
            if (selectedElement) {
              updateElement(selectedElement.id, {
                [dir === "horizontal" ? "flipX" : "flipY"]:
                  dir === "horizontal"
                    ? !selectedElement.flipX
                    : !selectedElement.flipY,
              });
            }
          }}
          onZoomToSelection={handleZoomToSelection}
          onZoomToFit={handleZoomToFit}
          onCopyArtboardImage={handleCopyArtboardToClipboard}
          onOpenSlideSorter={() => setIsSlideSorterOpen(true)}
          onOpenCodeEditor={() => setIsCodeDrawerOpen(true)}
          onOpenExport={() => setIsExportOpen(true)}
          onInvertSlideTheme={invertActiveSlideTheme}
          onCopyStyle={() => {
            if (contextMenu.element) {
              copyElementStyle(contextMenu.element);
              confetti({ particleCount: 25, spread: 45, origin: { y: 0.7 } });
            }
          }}
          onPasteStyle={() => {
            if (contextMenu.element) {
              pasteElementStyle(contextMenu.element.id, updateElement);
              confetti({ particleCount: 35, spread: 55, origin: { y: 0.7 } });
            }
          }}
          hasCopiedStyle={hasCopiedStyle()}
          onBeautifyTypographyElement={(el) => {
            if (el.content) {
              const beautified = beautifyText(el.content);
              updateElement(el.id, { content: beautified });
              confetti({ particleCount: 30, spread: 45, origin: { y: 0.7 } });
              setBridgeNotice("✨ " + t("notifications.typographyBeautified"));
            }
          }}
          onReplaceImage={handleTriggerReplaceImage}
          onCopyJSX={() => {
            if (contextMenu.element) {
              const jsx = renderElementJSX(contextMenu.element);
              navigator.clipboard.writeText(jsx);
              confetti({ particleCount: 30, spread: 50, origin: { y: 0.7 } });
            }
          }}
        />
      )}

      {/* Modals */}
      {isPresenterOpen && (
        <Suspense fallback={null}>
          <PresenterModal
            project={project}
            slides={project.slides}
            projectTitle={project.title}
            initialSlideIndex={
              presenterStartFromFirst
                ? 0
                : Math.max(
                    0,
                    project.slides.findIndex(
                      (s) => s.id === project.activeSlideId,
                    ),
                  )
            }
            onUpdateSlideNotes={(slideId, notes) =>
              updateSlideSettings(slideId, { notes })
            }
            onClose={() => setIsPresenterOpen(false)}
          />
        </Suspense>
      )}

      {isExportOpen && (
        <Suspense fallback={null}>
          <ExportModal
            project={project}
            activeSlide={activeSlide}
            artboardRef={artboardRef}
            onClose={() => setIsExportOpen(false)}
            onLoadProject={loadProjectData}
          />
        </Suspense>
      )}

      {isTemplatesOpen && (
        <Suspense fallback={null}>
          <TemplatesModal
            initialTab={templateHubTab}
            onSelectTemplate={(tmpl) => {
              loadTemplate(tmpl);
              requestAnimationFrame(() => {
                handleZoomToFit(tmpl.slides[0]);
              });
            }}
            onAppendTemplate={appendTemplateSlides}
            onInsertSingleSlide={(slide, tmplName) => {
              const added = insertSingleSlide(slide, tmplName);
              requestAnimationFrame(() => {
                handleZoomToFit(added);
              });
            }}
            currentSlideCount={project.slides.length}
            currentProject={project}
            showToast={(msg) => setBridgeNotice(msg)}
            onClose={() => {
              setIsTemplatesOpen(false);
              setTemplateHubTab('studio');
            }}
          />
        </Suspense>
      )}

      {/* Keyboard Shortcuts Cheat Sheet Modal */}
      <ShortcutsModal
        isOpen={isShortcutsOpen}
        onClose={() => setIsShortcutsOpen(false)}
      />

      {/* Global Find and Replace Modal */}
      <FindReplaceModal
        isOpen={isFindReplaceOpen}
        slides={project.slides}
        activeSlideId={project.activeSlideId}
        onClose={() => setIsFindReplaceOpen(false)}
        onReplaceAll={replaceTextInElements}
        onReplaceSingle={replaceSingleText}
        onSelectSlide={(slideId, matchedElementIds) => {
          setProject((prev) => ({
            ...prev,
            activeSlideId: slideId,
            selectedElementIds: matchedElementIds && matchedElementIds.length > 0 ? matchedElementIds : [],
          }));
          if (matchedElementIds && matchedElementIds.length > 0) {
            requestAnimationFrame(() => {
              handleZoomToSelection();
            });
          }
        }}
      />

      {/* Visual Slide Sorter / Light Table Modal (Alt+S) */}
      {isSlideSorterOpen && (
        <Suspense fallback={null}>
          <SlideSorterModal
            isOpen={isSlideSorterOpen}
            slides={project.slides}
            activeSlideId={project.activeSlideId}
            onClose={() => setIsSlideSorterOpen(false)}
            onSelectSlide={(slideId) =>
              setProject((prev) => ({
                ...prev,
                activeSlideId: slideId,
                selectedElementIds: [],
              }))
            }
            onAddSlide={addSlide}
            onDuplicateSlide={duplicateSlide}
            onDeleteSlide={deleteSlide}
            onDeleteMultipleSlides={deleteSlides}
            onDuplicateMultipleSlides={duplicateSlides}
            onReorderSlide={reorderSlide}
            onMoveSlideToIndex={moveSlideToIndex}
            onUpdateSlideTitle={(slideId, title) =>
              updateSlideSettings(slideId, { title })
            }
            onReverseSlides={reverseSlidesOrder}
            onBatchUpdateTransitions={batchUpdateSlideTransitions}
            onBatchUpdateTransitionsForSlides={(slideIds, transition) =>
              batchUpdateSlideTransitions(transition, slideIds)
            }
            onUpdateSlideTransition={(slideId, transitionIn) =>
              updateSlideSettings(slideId, { transition: transitionIn, transitionIn })
            }
            onUpdateSlideFullTransition={(slideId, updates, applyToAll) => {
              if (applyToAll) {
                commitHistory();
                setProject((prev) => ({
                  ...prev,
                  slides: prev.slides.map((s) => ({ ...s, ...updates })),
                }));
              } else {
                updateSlideSettings(slideId, updates);
              }
            }}
          />
        </Suspense>
      )}

      {/* Presentation Deck Stats & Pacing Inspector */}
      {isStatsOpen && (
        <Suspense fallback={null}>
          <DeckStatsModal
            isOpen={isStatsOpen}
            project={project}
            onClose={() => setIsStatsOpen(false)}
            onSelectSlide={(slideId) =>
              setProject((prev) => ({
                ...prev,
                activeSlideId: slideId,
                selectedElementIds: [],
              }))
            }
          />
        </Suspense>
      )}

      {/* Project Version History & Snapshots Modal */}
      {isVersionHistoryOpen && (
        <Suspense fallback={null}>
          <VersionHistoryModal
            project={project}
            cloudProjectId={cloudProjectId}
            onRestoreVersion={(restoredSlides) => {
              setProject((prev) => ({
                ...prev,
                slides: restoredSlides,
                activeSlideId: restoredSlides[0]?.id || prev.activeSlideId,
                selectedElementIds: [],
              }));
            }}
            onClose={() => setIsVersionHistoryOpen(false)}
          />
        </Suspense>
      )}

      {/* Cloud Sync Modal */}
      {isCloudSyncOpen && (
        <Suspense fallback={null}>
          <CloudSyncModal
            isOpen={isCloudSyncOpen}
            onClose={() => setIsCloudSyncOpen(false)}
            currentProject={project}
            onLoadProject={loadProjectData}
            onCloudProjectIdChange={setCloudProjectId}
            showToast={(msg) => setBridgeNotice(msg)}
          />
        </Suspense>
      )}

      {/* AI Deck Generator Modal */}
      {isAIGeneratorOpen && (
        <Suspense fallback={null}>
          <AIGeneratorModal
            isOpen={isAIGeneratorOpen}
            onClose={() => setIsAIGeneratorOpen(false)}
            onApplyProject={(generated) => {
              commitHistory();
              setAiUndoSnapshot(project);
              loadProjectData(generated);
            }}
            onAppendSlides={(newSlides) => {
              if (newSlides.length === 0) return;
              commitHistory();
              setAiUndoSnapshot(project);
              setProject((prev) => ({
                ...prev,
                slides: [...prev.slides, ...newSlides],
                activeSlideId: newSlides[0].id,
              }));
            }}
            canUndoGenerate={Boolean(aiUndoSnapshot)}
            onUndoGenerate={() => {
              if (!aiUndoSnapshot) return;
              commitHistory();
              loadProjectData(aiUndoSnapshot);
              setAiUndoSnapshot(null);
              setBridgeNotice("↩️ Hasil AI Deck dibatalkan.");
            }}
            showToast={(msg) => setBridgeNotice(msg)}
          />
        </Suspense>
      )}

      {/* Brand Kit Modal */}
      {isBrandKitOpen && (
        <Suspense fallback={null}>
          <BrandKitModal
            isOpen={isBrandKitOpen}
            onClose={() => setIsBrandKitOpen(false)}
            currentProject={project}
            onApplyProject={(updated) => {
              commitHistory();
              setBrandKitUndoSnapshot(project);
              setProject(updated);
            }}
            canUndoApply={Boolean(brandKitUndoSnapshot)}
            onUndoApply={() => {
              if (!brandKitUndoSnapshot) return;
              commitHistory();
              setProject(brandKitUndoSnapshot);
              setBrandKitUndoSnapshot(null);
              setBridgeNotice("↩️ Perubahan Brand Kit dibatalkan.");
            }}
            showToast={(msg) => setBridgeNotice(msg)}
          />
        </Suspense>
      )}

      {/* Collab Comments Drawer */}
      {isCommentsOpen && (
        <Suspense fallback={null}>
          <CollabCommentsDrawer
            isOpen={isCommentsOpen}
            onClose={() => {
              setIsCommentsOpen(false);
              setIsPickingCommentPin(false);
              setPickedCommentPin(null);
              setFocusedCommentId(null);
            }}
            projectId={cloudProjectId || project.id}
            activeSlideId={project.activeSlideId}
            selectedElementId={project.selectedElementIds[0]}
            defaultPosition={
              selectedElements[0]
                ? {
                    x: Math.round(selectedElements[0].x + selectedElements[0].width / 2),
                    y: Math.round(selectedElements[0].y),
                  }
                : undefined
            }
            onSelectElement={(elId) =>
              setProject((prev) => ({ ...prev, selectedElementIds: [elId] }))
            }
            onCommentsChange={() => setCommentPinsVersion((v) => v + 1)}
            peerCount={peerCount}
            isConnected={isCollabConnected}
            sendCommentEvent={sendCommentEvent}
            onCommentEvent={onCommentEvent}
            isPickingPin={isPickingCommentPin}
            onTogglePickPin={() => setIsPickingCommentPin((v) => !v)}
            pickedPinPos={pickedCommentPin}
            onClearPickedPin={() => {
              setPickedCommentPin(null);
              setIsPickingCommentPin(false);
            }}
            focusedCommentId={focusedCommentId}
          />
        </Suspense>
      )}
      {/* Hidden file input for Replace Image from Context Menu */}
      <input
        type="file"
        ref={replaceImageFileInputRef}
        onChange={handleReplaceImageFileChange}
        accept="image/*"
        className="hidden"
      />
    </div>
  );
}
