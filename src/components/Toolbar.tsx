import React, { useState, useRef, useEffect } from 'react';
import { useTranslation } from '../i18n/PolyglotContext';
import {
  ZoomIn,
  ZoomOut,
  Maximize,
  Grid,
  Magnet,
  Ruler,
  Trash2,
  Copy,
  Shield,
  PanelLeftClose,
  Focus,
  LayoutGrid,
  Boxes,
  SlidersHorizontal,
  Check,
  Lock,
  EyeOff,
  Type,
  Sparkles,
  AlignLeft,
  AlignCenter,
  AlignRight,
  AlignStartVertical,
  AlignCenterVertical,
  AlignEndVertical,
  AlignHorizontalDistributeCenter,
  AlignVerticalDistributeCenter,
} from 'lucide-react';

interface ToolbarProps {
  scale: number;
  showGrid: boolean;
  gridSize?: number;
  onSetGridSize?: (size: number) => void;
  snapToGrid?: boolean;
  showRulers?: boolean;
  showSafeMargin?: boolean;
  isZenMode?: boolean;
  hasSelectedElements: boolean;
  selectedCount?: number;
  isGrouped?: boolean;
  canUndo?: boolean;
  canRedo?: boolean;
  onUndo?: () => void;
  onRedo?: () => void;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onResetZoom: () => void;
  onZoomToSelection?: () => void;
  onSetScale?: (scale: number) => void;
  onToggleGrid: () => void;
  onToggleSnapToGrid?: () => void;
  onToggleRulers?: () => void;
  onToggleSafeMargin?: () => void;
  onToggleZenMode?: () => void;
  onOpenSlideSorter?: () => void;
  onGroup?: () => void;
  onUngroup?: () => void;
  onTidyUp?: () => void;
  onArrangeGrid?: (cols: 2 | 3) => void;
  onInvertSelection?: () => void;
  onToggleLockSelected?: () => void;
  onToggleHideSelected?: () => void;
  onBeautifyTypography?: () => void;
  onAlign?: (alignment: "left" | "center" | "right" | "top" | "middle" | "bottom") => void;
  onDistribute?: (axis: "horizontal" | "vertical") => void;
  onDeleteSelected: () => void;
  onDuplicateSelected: () => void;
}

export const Toolbar: React.FC<ToolbarProps> = ({
  scale,
  showGrid,
  snapToGrid = false,
  gridSize = 20,
  onSetGridSize,
  showRulers = true,
  showSafeMargin = false,
  isZenMode = false,
  hasSelectedElements,
  selectedCount = 0,
  isGrouped = false,
  onZoomIn,
  onZoomOut,
  onResetZoom,
  onZoomToSelection,
  onSetScale,
  onToggleGrid,
  onToggleSnapToGrid,
  onToggleRulers,
  onToggleSafeMargin,
  onToggleZenMode,
  onOpenSlideSorter,
  onGroup,
  onUngroup,
  onTidyUp,
  onArrangeGrid,
  onInvertSelection,
  onToggleLockSelected,
  onToggleHideSelected,
  onBeautifyTypography,
  onAlign,
  onDistribute,
  onDeleteSelected,
  onDuplicateSelected,
}) => {
  const { t } = useTranslation();
  const [isToolbarCollapsed, setIsToolbarCollapsed] = useState(false);
  const [showZoomMenu, setShowZoomMenu] = useState(false);
  const [showViewMenu, setShowViewMenu] = useState(false);
  const zoomLevels = [0.25, 0.5, 0.75, 1.0, 1.25, 1.5, 2.0];
  const zoomMenuRef = useRef<HTMLDivElement>(null);
  const viewMenuRef = useRef<HTMLDivElement>(null);

  // Close menus on click outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (zoomMenuRef.current && !zoomMenuRef.current.contains(e.target as Node)) {
        setShowZoomMenu(false);
      }
      if (viewMenuRef.current && !viewMenuRef.current.contains(e.target as Node)) {
        setShowViewMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  if (isToolbarCollapsed) {
    return (
      <div className="absolute bottom-5 left-5 z-20 animate-in fade-in zoom-in-90 duration-150">
        <button
          onClick={() => setIsToolbarCollapsed(false)}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-950/80 border border-slate-800/90 shadow-2xl backdrop-blur-xl text-slate-300 hover:text-white text-xs font-mono transition-all hover:scale-105"
          title={t("toolbar.zoom")}
        >
          <Maximize className="w-3.5 h-3.5 text-indigo-400" />
          <span>{Math.round(scale * 100)}%</span>
        </button>
      </div>
    );
  }

  return (
    <div className="absolute bottom-5 left-5 flex items-center gap-1 bg-slate-900/90 border border-slate-800/90 p-1.5 rounded-2xl shadow-2xl backdrop-blur-xl select-none z-20 max-w-[calc(100vw-2.5rem)] transition-all">
      {/* 1. Zoom Controls Group */}
      <div className="flex items-center gap-0.5">
        <button
          onClick={onZoomOut}
          title={t("toolbar.zoomOut")}
          aria-label={t("toolbar.zoomOut") || "Perkecil Tampilan"}
          className="p-1.5 hover:bg-slate-800 text-slate-400 hover:text-white rounded-xl transition-colors"
        >
          <ZoomOut className="w-3.5 h-3.5" />
        </button>

        <div ref={zoomMenuRef} className="relative">
          <button
            onClick={() => {
              setShowZoomMenu(!showZoomMenu);
              setShowViewMenu(false);
            }}
            onDoubleClick={(e) => {
              e.stopPropagation();
              setShowZoomMenu(false);
              onResetZoom?.();
            }}
            title={t("toolbar.zoomPresetsWithFit")}
            aria-label={t("toolbar.zoomPresets") || "Pilihan Skala Zoom"}
            className="text-xs font-mono font-medium text-slate-300 px-2 py-1 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer select-none"
          >
            {Math.round(scale * 100)}%
          </button>

          {showZoomMenu && (
            <div className="absolute bottom-full mb-2 left-0 bg-slate-900 border border-slate-800 rounded-xl shadow-2xl p-1 z-30 flex flex-col gap-0.5 min-w-[130px] animate-in fade-in zoom-in-95 duration-100 backdrop-blur-xl">
              <div className="px-2 py-1 text-[10px] font-semibold text-slate-500 uppercase tracking-wider">
                {t("toolbar.zoomPresets")}
              </div>
              {zoomLevels.map(lvl => (
                <button
                  key={lvl}
                  onClick={() => {
                    onSetScale?.(lvl);
                    setShowZoomMenu(false);
                  }}
                  className={`px-2 py-1 text-left rounded-lg text-xs font-mono transition-colors flex items-center justify-between ${
                    Math.round(scale * 100) === Math.round(lvl * 100)
                      ? 'bg-indigo-600 text-white font-semibold'
                      : 'text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  <span>{Math.round(lvl * 100)}%</span>
                  {Math.round(scale * 100) === Math.round(lvl * 100) && <Check className="w-3 h-3" />}
                </button>
              ))}
              <div className="h-[1px] bg-slate-800 my-1" />
              <button
                onClick={() => {
                  onResetZoom();
                  setShowZoomMenu(false);
                }}
                className="px-2 py-1 text-left rounded-lg text-xs text-slate-300 hover:text-white hover:bg-slate-800 flex items-center justify-between"
              >
                <span>{t("toolbar.fitScreen")}</span>
                <kbd className="text-[10px] text-slate-500 font-mono">Ctrl+0</kbd>
              </button>
              {hasSelectedElements && onZoomToSelection && (
                <button
                  onClick={() => {
                    onZoomToSelection();
                    setShowZoomMenu(false);
                  }}
                  className="px-2 py-1 text-left rounded-lg text-xs text-indigo-300 hover:bg-slate-800 font-medium"
                >
                  {t("toolbar.focusSelection")}
                </button>
              )}
            </div>
          )}
        </div>

        <button
          onClick={onZoomIn}
          title={t("toolbar.zoomIn")}
          aria-label={t("toolbar.zoomIn") || "Perbesar Tampilan"}
          className="p-1.5 hover:bg-slate-800 text-slate-400 hover:text-white rounded-xl transition-colors"
        >
          <ZoomIn className="w-3.5 h-3.5" />
        </button>

        <button
          onClick={onResetZoom}
          title={t("toolbar.resetZoom")}
          aria-label={t("toolbar.resetZoom") || "Pas ke Layar"}
          className="p-1.5 hover:bg-slate-800 text-slate-400 hover:text-white rounded-xl transition-colors"
        >
          <Maximize className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="h-4 w-[1px] bg-slate-800 mx-1" />

      {/* 2. Consolidated View Options Popover (All auxiliary display controls into 1 neat menu) */}
      <div ref={viewMenuRef} className="relative">
        <button
          onClick={() => {
            setShowViewMenu(!showViewMenu);
            setShowZoomMenu(false);
          }}
          title={t("toolbar.viewOptionsTooltip")}
          aria-label={t("toolbar.viewOptions") || "Opsi Tampilan"}
          className={`px-2 py-1.5 rounded-xl text-xs font-medium flex items-center gap-1.5 transition-colors ${
            showViewMenu || showGrid || showSafeMargin || snapToGrid || isZenMode
              ? 'bg-slate-800 text-indigo-300'
              : 'text-slate-400 hover:text-white hover:bg-slate-800'
          }`}
        >
          <SlidersHorizontal className="w-3.5 h-3.5 text-indigo-400" />
          <span className="hidden sm:inline">{t("toolbar.viewOptions")}</span>
          {(showGrid || snapToGrid || showSafeMargin) && (
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
          )}
        </button>

        {showViewMenu && (
          <div className="absolute bottom-full mb-2 left-0 bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl p-2 z-30 flex flex-col gap-1 w-56 animate-in fade-in zoom-in-95 duration-100 backdrop-blur-xl">
            <div className="px-2 py-1 text-[10px] font-semibold text-slate-500 uppercase tracking-wider border-b border-slate-800/80 mb-1">
              {t("toolbar.visualGuides")}
            </div>

            {/* Grid Toggle */}
            <button
              onClick={onToggleGrid}
              className={`w-full px-2.5 py-1.5 text-left rounded-xl text-xs flex items-center justify-between transition-colors ${
                showGrid ? 'bg-indigo-600/15 text-indigo-300 font-semibold' : 'text-slate-300 hover:bg-slate-800'
              }`}
            >
              <div className="flex items-center gap-2">
                <Grid className="w-3.5 h-3.5" />
                <span>{t("toolbar.grid")}</span>
              </div>
              <span className={`text-[10px] px-1.5 py-0.5 rounded ${showGrid ? 'bg-indigo-600 text-white' : 'text-slate-500'}`}>
                {showGrid ? 'ON' : 'OFF'}
              </span>
            </button>

            {/* Snap To Grid Toggle */}
            {onToggleSnapToGrid && (
              <button
                onClick={onToggleSnapToGrid}
                className={`w-full px-2.5 py-1.5 text-left rounded-xl text-xs flex items-center justify-between transition-colors ${
                  snapToGrid ? 'bg-indigo-600/15 text-indigo-300 font-semibold' : 'text-slate-300 hover:bg-slate-800'
                }`}
              >
                <div className="flex items-center gap-2">
                  <Magnet className="w-3.5 h-3.5" />
                  <span>{t("toolbar.snapToGrid")}</span>
                </div>
                <span className={`text-[10px] px-1.5 py-0.5 rounded ${snapToGrid ? 'bg-indigo-600 text-white' : 'text-slate-500'}`}>
                  {snapToGrid ? 'ON' : 'OFF'}
                </span>
              </button>
            )}

            {/* Grid Density Selector */}
            <div className="pt-1.5 pb-1 px-1 border-t border-slate-100 dark:border-slate-800 space-y-1">
              <span className="text-[10px] text-slate-500 font-semibold block px-1.5">
                Kerapatan Grid
              </span>
              <div className="grid grid-cols-3 gap-1">
                {[10, 20, 40].map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => onSetGridSize && onSetGridSize(size)}
                    className={`py-1 rounded-lg text-[10px] font-mono font-medium transition-all ${
                      (gridSize || 20) === size
                        ? "bg-indigo-600 text-white font-bold shadow-xs"
                        : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                    }`}
                  >
                    {size}px
                  </button>
                ))}
              </div>
            </div>

            {/* Rulers Toggle */}
            {onToggleRulers && (
              <button
                onClick={onToggleRulers}
                className={`w-full px-2.5 py-1.5 text-left rounded-xl text-xs flex items-center justify-between transition-colors ${
                  showRulers ? 'bg-indigo-600/15 text-indigo-300 font-semibold' : 'text-slate-300 hover:bg-slate-800'
                }`}
              >
                <div className="flex items-center gap-2">
                  <Ruler className="w-3.5 h-3.5" />
                  <span>{t("toolbar.rulers")}</span>
                </div>
                <kbd className="text-[10px] text-slate-500 font-mono">Shift+R</kbd>
              </button>
            )}

            {/* Safe Margin Toggle */}
            {onToggleSafeMargin && (
              <button
                onClick={onToggleSafeMargin}
                className={`w-full px-2.5 py-1.5 text-left rounded-xl text-xs flex items-center justify-between transition-colors ${
                  showSafeMargin ? 'bg-emerald-600/15 text-emerald-300 font-semibold' : 'text-slate-300 hover:bg-slate-800'
                }`}
              >
                <div className="flex items-center gap-2">
                  <Shield className="w-3.5 h-3.5 text-emerald-400" />
                  <span>{t("toolbar.safeMargin")}</span>
                </div>
                <kbd className="text-[10px] text-slate-500 font-mono">Shift+M</kbd>
              </button>
            )}

            {/* Focus / Zen Mode */}
            {onToggleZenMode && (
              <button
                onClick={() => {
                  onToggleZenMode();
                  setShowViewMenu(false);
                }}
                className={`w-full px-2.5 py-1.5 text-left rounded-xl text-xs flex items-center justify-between transition-colors border-t border-slate-800/80 mt-1 pt-1.5 ${
                  isZenMode ? 'bg-purple-600/20 text-purple-300 font-semibold' : 'text-slate-300 hover:bg-slate-800'
                }`}
              >
                <div className="flex items-center gap-2">
                  <PanelLeftClose className="w-3.5 h-3.5 text-purple-400" />
                  <span>{t("toolbar.zenMode")}</span>
                </div>
                <kbd className="text-[10px] text-slate-500 font-mono">Shift+F</kbd>
              </button>
            )}

            {/* Slide Sorter Light Table */}
            {onOpenSlideSorter && (
              <button
                onClick={() => {
                  onOpenSlideSorter();
                  setShowViewMenu(false);
                }}
                className="w-full px-2.5 py-1.5 text-left rounded-xl text-xs text-slate-300 hover:text-white hover:bg-slate-800 flex items-center justify-between transition-colors"
              >
                <div className="flex items-center gap-2">
                  <LayoutGrid className="w-3.5 h-3.5 text-indigo-400" />
                  <span>{t("toolbar.slideSorter")}</span>
                </div>
                <kbd className="text-[10px] text-slate-500 font-mono">Alt+S</kbd>
              </button>
            )}
          </div>
        )}
      </div>

      {/* 3. Contextual Actions for Selected Elements (Only appears when items are selected) */}
      {hasSelectedElements && (
        <>
          <div className="h-4 w-[1px] bg-slate-800 mx-1" />

          {/* Multi-Element Alignment & Distribution Toolbar */}
          {selectedCount > 1 && onAlign && (
            <div className="flex items-center gap-0.5 px-1 py-0.5 rounded-xl bg-slate-900/90 border border-slate-800">
              <button
                type="button"
                onClick={() => onAlign("left")}
                title="Rata Kiri"
                className="p-1 hover:bg-slate-800 hover:text-white text-slate-400 rounded-lg transition-colors cursor-pointer"
              >
                <AlignLeft className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => onAlign("center")}
                title="Rata Tengah Horizontal"
                className="p-1 hover:bg-slate-800 hover:text-white text-slate-400 rounded-lg transition-colors cursor-pointer"
              >
                <AlignCenter className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => onAlign("right")}
                title="Rata Kanan"
                className="p-1 hover:bg-slate-800 hover:text-white text-slate-400 rounded-lg transition-colors cursor-pointer"
              >
                <AlignRight className="w-3.5 h-3.5" />
              </button>
              <div className="w-px h-3.5 bg-slate-800 mx-0.5" />
              <button
                type="button"
                onClick={() => onAlign("top")}
                title="Rata Atas"
                className="p-1 hover:bg-slate-800 hover:text-white text-slate-400 rounded-lg transition-colors cursor-pointer"
              >
                <AlignStartVertical className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => onAlign("middle")}
                title="Rata Tengah Vertikal"
                className="p-1 hover:bg-slate-800 hover:text-white text-slate-400 rounded-lg transition-colors cursor-pointer"
              >
                <AlignCenterVertical className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => onAlign("bottom")}
                title="Rata Bawah"
                className="p-1 hover:bg-slate-800 hover:text-white text-slate-400 rounded-lg transition-colors cursor-pointer"
              >
                <AlignEndVertical className="w-3.5 h-3.5" />
              </button>
              {onDistribute && (
                <>
                  <div className="w-px h-3.5 bg-slate-800 mx-0.5" />
                  <button
                    type="button"
                    onClick={() => onDistribute("horizontal")}
                    title="Bagi Jarak Rata Horizontal"
                    className="p-1 hover:bg-slate-800 text-cyan-400 rounded-lg transition-colors cursor-pointer"
                  >
                    <AlignHorizontalDistributeCenter className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onDistribute("vertical")}
                    title="Bagi Jarak Rata Vertikal"
                    className="p-1 hover:bg-slate-800 text-cyan-400 rounded-lg transition-colors cursor-pointer"
                  >
                    <AlignVerticalDistributeCenter className="w-3.5 h-3.5" />
                  </button>
                </>
              )}
            </div>
          )}

          {/* Group / Ungroup */}
          {selectedCount > 1 && onGroup && (
            <button
              onClick={onGroup}
              title={t("toolbar.group")}
              aria-label={t("toolbar.group") || "Kelompokkan Elemen"}
              className="p-1.5 hover:bg-emerald-600/20 text-emerald-400 rounded-xl transition-colors"
            >
              <Boxes className="w-3.5 h-3.5" />
            </button>
          )}

          {/* Smart Tidy Up & Auto-Grid Presets */}
          {selectedCount > 1 && onTidyUp && (
            <button
              onClick={onTidyUp}
              title={t("toolbar.tidyUp")}
              aria-label={t("toolbar.tidyUp") || "Rapikan Posisi Elemen"}
              className="p-1.5 hover:bg-indigo-600/20 text-indigo-400 rounded-xl transition-colors flex items-center gap-1"
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span className="hidden md:inline font-semibold text-[10px]">{t("toolbar.tidyUpShort")}</span>
            </button>
          )}
          {selectedCount >= 2 && onArrangeGrid && (
            <div className="flex items-center gap-0.5 px-1 py-0.5 rounded-xl bg-slate-900/90 border border-slate-800">
              <button
                type="button"
                onClick={() => onArrangeGrid(2)}
                title="Susun Grid 2 Kolom (2×2)"
                className="px-1.5 py-0.5 hover:bg-indigo-600/25 text-indigo-300 rounded-lg text-[10px] font-mono font-bold transition-colors cursor-pointer"
              >
                2×2
              </button>
              <button
                type="button"
                onClick={() => onArrangeGrid(3)}
                title="Susun Grid 3 Kolom"
                className="px-1.5 py-0.5 hover:bg-indigo-600/25 text-indigo-300 rounded-lg text-[10px] font-mono font-bold transition-colors cursor-pointer"
              >
                3-Kol
              </button>
            </div>
          )}

          {isGrouped && onUngroup && (
            <button
              onClick={onUngroup}
              title={t("toolbar.ungroup")}
              aria-label={t("toolbar.ungroup") || "Pisahkan Grup"}
              className="p-1.5 hover:bg-amber-500/20 text-amber-400 rounded-xl transition-colors"
            >
              <Boxes className="w-3.5 h-3.5" />
            </button>
          )}

          {/* Toggle Lock Batch */}
          {onToggleLockSelected && (
            <button
              onClick={onToggleLockSelected}
              title="Kunci / Buka Kunci Terpilih (Ctrl+Shift+L)"
              aria-label="Kunci atau Buka Kunci Elemen Terpilih"
              className="p-1.5 hover:bg-slate-800 text-slate-300 hover:text-white rounded-xl transition-colors"
            >
              <Lock className="w-3.5 h-3.5" />
            </button>
          )}

          {/* Toggle Hide Batch */}
          {onToggleHideSelected && (
            <button
              onClick={onToggleHideSelected}
              title="Sembunyikan / Tampilkan Terpilih (Ctrl+Shift+H)"
              aria-label="Sembunyikan atau Tampilkan Elemen Terpilih"
              className="p-1.5 hover:bg-slate-800 text-slate-300 hover:text-white rounded-xl transition-colors"
            >
              <EyeOff className="w-3.5 h-3.5" />
            </button>
          )}

          {/* Duplicate */}
          <button
            onClick={onDuplicateSelected}
            title={t("toolbar.duplicateSelected")}
            aria-label={t("toolbar.duplicateSelected") || "Duplikat Elemen"}
            className="p-1.5 hover:bg-slate-800 text-slate-300 hover:text-white rounded-xl transition-colors"
          >
            <Copy className="w-3.5 h-3.5" />
          </button>

          {/* Delete */}
          <button
            onClick={onDeleteSelected}
            title={t("toolbar.deleteSelected")}
            aria-label={t("toolbar.deleteSelected") || "Hapus Elemen"}
            className="p-1.5 hover:bg-rose-500/20 text-rose-400 rounded-xl transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </>
      )}

      {/* Smart Typographic Beautifier */}
      {onBeautifyTypography && (
        <>
          <div className="h-4 w-[1px] bg-slate-800 my-auto mx-0.5" />
          <button
            onClick={onBeautifyTypography}
            title="Rapikan Tipografi Slide (Petik pintar, em-dash, pecahan, elipsis)"
            aria-label="Rapikan Tipografi Slide"
            className="p-1.5 hover:bg-indigo-600/20 text-indigo-400 rounded-xl transition-colors flex items-center gap-1"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span className="hidden xl:inline text-[10px] font-semibold">Tipografi</span>
          </button>
        </>
      )}

      {/* Collapse Toolbar Pill */}
      <div className="h-4 w-[1px] bg-slate-800 my-auto mx-0.5" />
      <button
        onClick={() => setIsToolbarCollapsed(true)}
        title={t("common.close")}
        aria-label="Sembunyikan Bilah Alat"
        className="p-1.5 hover:bg-slate-800 text-slate-500 hover:text-slate-300 rounded-xl transition-colors"
      >
        <PanelLeftClose className="w-3.5 h-3.5" />
      </button>
    </div>
  );
};
