import React, { useEffect, useRef } from 'react';
import {
  Copy,
  ClipboardPaste,
  Files,
  BringToFront,
  SendToBack,
  Lock,
  Unlock,
  Trash2,
  Boxes,
  CheckSquare,
  Command,
  PlusCircle,
  CopyPlus,
  Shield,
  ArrowLeftRight,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  AlignLeft,
  AlignCenter,
  AlignRight,
  AlignStartVertical,
  AlignCenterVertical,
  AlignEndVertical,
  Focus,
  Maximize,
  Image as ImageIcon,
  LayoutGrid,
  SunMoon,
  Code,
  Download,
  Eye,
  EyeOff,
  Paintbrush,
  CopyCheck,
  Sparkles,
} from 'lucide-react';
import { DesignElement } from '../types';
import { useTranslation } from '../i18n/PolyglotContext';
import { isExplodable } from '../utils/componentExploder';

interface ContextMenuProps {
  x: number;
  y: number;
  element: DesignElement | null;
  selectedCount?: number;
  onClose: () => void;
  onCopy: () => void;
  onPaste: () => void;
  onDuplicate: () => void;
  onGroup?: () => void;
  onUngroup?: () => void;
  onReorder: (direction: 'front' | 'back' | 'up' | 'down') => void;
  onToggleLock: (elementId: string) => void;
  onToggleHide?: (elementId: string) => void;
  onDelete: () => void;
  onSelectAll?: () => void;
  onOpenCommandPalette?: () => void;
  onAddSlide?: () => void;
  onDuplicateSlide?: () => void;
  onToggleSafeMargin?: () => void;
  onAlign?: (type: 'left' | 'center' | 'right' | 'top' | 'middle' | 'bottom') => void;
  onDistribute?: (direction: 'horizontal' | 'vertical') => void;
  onFlip?: (direction: 'horizontal' | 'vertical') => void;
  onZoomToSelection?: () => void;
  onZoomToFit?: () => void;
  onCopyArtboardImage?: () => void;
  onOpenSlideSorter?: () => void;
  onOpenCodeEditor?: () => void;
  onOpenExport?: () => void;
  onInvertSlideTheme?: () => void;
  onCopyStyle?: () => void;
  onPasteStyle?: () => void;
  hasCopiedStyle?: boolean;
  onCopyJSX?: () => void;
  onBeautifyTypographyElement?: (element: DesignElement) => void;
  onAddSlideAfter?: () => void;
  onReplaceImage?: (element: DesignElement) => void;
  onExplodeElement?: (element: DesignElement) => void;
}

export const ContextMenu: React.FC<ContextMenuProps> = ({
  x,
  y,
  element,
  selectedCount = 1,
  onClose,
  onCopy,
  onPaste,
  onDuplicate,
  onGroup,
  onUngroup,
  onReorder,
  onToggleLock,
  onToggleHide,
  onDelete,
  onSelectAll,
  onOpenCommandPalette,
  onAddSlide,
  onDuplicateSlide,
  onToggleSafeMargin,
  onAlign,
  onDistribute,
  onFlip,
  onZoomToSelection,
  onZoomToFit,
  onCopyArtboardImage,
  onOpenSlideSorter,
  onOpenCodeEditor,
  onOpenExport,
  onInvertSlideTheme,
  onCopyStyle,
  onPasteStyle,
  hasCopiedStyle,
  onCopyJSX,
  onBeautifyTypographyElement,
  onAddSlideAfter,
  onReplaceImage,
  onExplodeElement,
}) => {
  const { t } = useTranslation();
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        onClose();
      }
    };
    window.addEventListener('mousedown', handleOutsideClick);
    window.addEventListener('contextmenu', handleOutsideClick);
    return () => {
      window.removeEventListener('mousedown', handleOutsideClick);
      window.removeEventListener('contextmenu', handleOutsideClick);
    };
  }, [onClose]);

  // Adjust menu position to keep within screen
  const menuWidth = 220;
  const menuHeight = selectedCount >= 2 ? 380 : element ? 280 : 220;
  const safeX = Math.min(x, window.innerWidth - menuWidth - 10);
  const safeY = Math.min(y, window.innerHeight - menuHeight - 10);

  return (
    <div
      ref={menuRef}
      className="fixed z-50 w-56 bg-slate-900 border border-slate-700/80 rounded-xl shadow-2xl py-1.5 text-xs text-slate-200 select-none animate-in fade-in-50 zoom-in-95 duration-100"
      style={{ left: `${safeX}px`, top: `${safeY}px` }}
    >
      {element ? (
        <>
          <div className="px-3 py-1.5 text-[10px] font-semibold text-slate-500 uppercase tracking-wider border-b border-slate-800 truncate">
            {selectedCount >= 2 ? `${selectedCount} Elemen Terpilih` : element.name || element.type}
          </div>

          <button
            onClick={() => {
              onCopy();
              onClose();
            }}
            className="w-full px-3 py-1.5 flex items-center justify-between hover:bg-slate-800 text-slate-300 hover:text-white transition-colors"
          >
            <span className="flex items-center gap-2">
              <Copy className="w-3.5 h-3.5 text-indigo-400" />
              <span>{t("contextMenu.copyElement")}</span>
            </span>
            <kbd className="text-[10px] text-slate-500 font-mono">Ctrl+C</kbd>
          </button>

          <button
            onClick={() => {
              onDuplicate();
              onClose();
            }}
            className="w-full px-3 py-1.5 flex items-center justify-between hover:bg-slate-800 text-slate-300 hover:text-white transition-colors"
          >
            <span className="flex items-center gap-2">
              <Files className="w-3.5 h-3.5 text-indigo-400" />
              <span>{t("contextMenu.duplicate")}</span>
            </span>
            <kbd className="text-[10px] text-slate-500 font-mono">Ctrl+D</kbd>
          </button>

          {onBeautifyTypographyElement && element.content && (
            <button
              onClick={() => {
                onBeautifyTypographyElement(element);
                onClose();
              }}
              className="w-full px-3 py-1.5 flex items-center justify-between hover:bg-slate-800 text-slate-300 hover:text-white transition-colors"
            >
              <span className="flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
                <span>{t("contextMenu.beautifyTypography")}</span>
              </span>
              <kbd className="text-[10px] text-indigo-400 font-mono">{t("contextMenu.smartQuotes")}</kbd>
            </button>
          )}

          {element.type === 'image' && onReplaceImage && (
            <button
              onClick={() => {
                onReplaceImage(element);
                onClose();
              }}
              className="w-full px-3 py-1.5 flex items-center justify-between hover:bg-slate-800 text-slate-300 hover:text-white transition-colors"
            >
              <span className="flex items-center gap-2">
                <ImageIcon className="w-3.5 h-3.5 text-purple-400" />
                <span>{t("contextMenu.replaceImage")}</span>
              </span>
              <kbd className="text-[10px] text-purple-400 font-mono">{t("contextMenu.newFile")}</kbd>
            </button>
          )}

          {onCopyStyle && (
            <button
              onClick={() => {
                onCopyStyle();
                onClose();
              }}
              className="w-full px-3 py-1.5 flex items-center justify-between hover:bg-slate-800 text-slate-300 hover:text-white transition-colors"
            >
              <span className="flex items-center gap-2">
                <Paintbrush className="w-3.5 h-3.5 text-indigo-400" />
                <span>{t("contextMenu.copyStyle")}</span>
              </span>
              <kbd className="text-[10px] text-slate-500 font-mono">Ctrl+Alt+C</kbd>
            </button>
          )}

          {hasCopiedStyle && onPasteStyle && (
            <button
              onClick={() => {
                onPasteStyle();
                onClose();
              }}
              className="w-full px-3 py-1.5 flex items-center justify-between hover:bg-slate-800 text-indigo-300 hover:text-white transition-colors"
            >
              <span className="flex items-center gap-2">
                <CopyCheck className="w-3.5 h-3.5 text-indigo-400" />
                <span>{t("contextMenu.pasteStyle")}</span>
              </span>
              <kbd className="text-[10px] text-indigo-400 font-mono">Ctrl+Alt+V</kbd>
            </button>
          )}

          {onCopyJSX && (
            <button
              onClick={() => {
                onCopyJSX();
                onClose();
              }}
              className="w-full px-3 py-1.5 flex items-center justify-between hover:bg-slate-800 text-slate-300 hover:text-white transition-colors"
            >
              <span className="flex items-center gap-2">
                <Code className="w-3.5 h-3.5 text-cyan-400" />
                <span>{t("contextMenu.copyJsx")}</span>
              </span>
            </button>
          )}

          {onZoomToSelection && (
            <button
              onClick={() => {
                onZoomToSelection();
                onClose();
              }}
              className="w-full px-3 py-1.5 flex items-center justify-between hover:bg-slate-800 text-slate-300 hover:text-white transition-colors"
            >
              <span className="flex items-center gap-2">
                <Focus className="w-3.5 h-3.5 text-indigo-400" />
                <span>{t("contextMenu.zoomToSelection")}</span>
              </span>
              <kbd className="text-[10px] text-slate-500 font-mono">Shift+2</kbd>
            </button>
          )}

          {/* Grouping / Ungrouping */}
          {selectedCount >= 2 && onGroup && (
            <button
              onClick={() => {
                onGroup();
                onClose();
              }}
              className="w-full px-3 py-1.5 flex items-center justify-between hover:bg-slate-800 text-slate-300 hover:text-white transition-colors"
            >
              <span className="flex items-center gap-2">
                <Boxes className="w-3.5 h-3.5 text-emerald-400" />
                <span>{t("contextMenu.group")}</span>
              </span>
              <kbd className="text-[10px] text-slate-500 font-mono">Ctrl+G</kbd>
            </button>
          )}

          {element.groupId && onUngroup && (
            <button
              onClick={() => {
                onUngroup();
                onClose();
              }}
              className="w-full px-3 py-1.5 flex items-center justify-between hover:bg-slate-800 text-slate-300 hover:text-white transition-colors"
            >
              <span className="flex items-center gap-2">
                <Boxes className="w-3.5 h-3.5 text-amber-400" />
                <span>{t("contextMenu.ungroup")}</span>
              </span>
              <kbd className="text-[10px] text-slate-500 font-mono">Ctrl+Shift+G</kbd>
            </button>
          )}

          {/* Explode / Ungroup Compound Component */}
          {element && onExplodeElement && isExplodable(element.type, element) && (
            <button
              onClick={() => {
                onExplodeElement(element);
                onClose();
              }}
              className="w-full px-3 py-1.5 flex items-center justify-between hover:bg-amber-500/10 text-amber-300 hover:text-amber-200 transition-colors"
            >
              <span className="flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span className="font-semibold">Pisahkan Komponen</span>
              </span>
              <kbd className="text-[10px] px-1 py-0.5 rounded bg-amber-500/20 text-amber-300 font-mono font-bold">💥 Explode</kbd>
            </button>
          )}

          {/* Flip / Mirror Element */}
          {onFlip && (
            <>
              <div className="my-1 border-t border-slate-800" />
              <button
                onClick={() => {
                  onFlip('horizontal');
                  onClose();
                }}
                className="w-full px-3 py-1.5 flex items-center justify-between hover:bg-slate-800 text-slate-300 hover:text-white transition-colors"
              >
                <span className="flex items-center gap-2">
                  <ArrowLeftRight className="w-3.5 h-3.5 text-cyan-400" />
                  <span>{t("contextMenu.flipHorizontal")}</span>
                </span>
                <span className="text-[10px] text-slate-500 font-mono">Flip X</span>
              </button>

              <button
                onClick={() => {
                  onFlip('vertical');
                  onClose();
                }}
                className="w-full px-3 py-1.5 flex items-center justify-between hover:bg-slate-800 text-slate-300 hover:text-white transition-colors"
              >
                <span className="flex items-center gap-2">
                  <ArrowUpDown className="w-3.5 h-3.5 text-cyan-400" />
                  <span>{t("contextMenu.flipVertical")}</span>
                </span>
                <span className="text-[10px] text-slate-500 font-mono">Flip Y</span>
              </button>
            </>
          )}

          {/* Alignment Quick Sub-actions */}
          {selectedCount >= 1 && onAlign && (
            <>
              <div className="my-1 border-t border-slate-800" />
              <div className="px-3 py-1 text-[9px] font-semibold text-slate-500 uppercase tracking-wider">
                {selectedCount === 1 ? t("contextMenu.alignToCanvas") : t("contextMenu.alignSelected", { count: selectedCount })}
              </div>
              <div className="px-3 py-1 grid grid-cols-6 gap-1">
                <button
                  onClick={() => { onAlign('left'); onClose(); }}
                  title={t("contextMenu.alignLeft")}
                  className="p-1.5 hover:bg-slate-800 rounded flex justify-center text-slate-400 hover:text-white"
                >
                  <AlignLeft className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => { onAlign('center'); onClose(); }}
                  title={t("contextMenu.alignCenterH")}
                  className="p-1.5 hover:bg-slate-800 rounded flex justify-center text-slate-400 hover:text-white"
                >
                  <AlignCenter className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => { onAlign('right'); onClose(); }}
                  title={t("contextMenu.alignRight")}
                  className="p-1.5 hover:bg-slate-800 rounded flex justify-center text-slate-400 hover:text-white"
                >
                  <AlignRight className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => { onAlign('top'); onClose(); }}
                  title={t("contextMenu.alignTop")}
                  className="p-1.5 hover:bg-slate-800 rounded flex justify-center text-slate-400 hover:text-white"
                >
                  <AlignStartVertical className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => { onAlign('middle'); onClose(); }}
                  title={t("contextMenu.alignMiddleV")}
                  className="p-1.5 hover:bg-slate-800 rounded flex justify-center text-slate-400 hover:text-white"
                >
                  <AlignCenterVertical className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => { onAlign('bottom'); onClose(); }}
                  title={t("contextMenu.alignBottom")}
                  className="p-1.5 hover:bg-slate-800 rounded flex justify-center text-slate-400 hover:text-white"
                >
                  <AlignEndVertical className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Distribute Spacing Option for 3+ elements */}
              {selectedCount >= 3 && onDistribute && (
                <div className="px-3 py-1 flex items-center justify-between gap-1 border-t border-slate-800/80 pt-1.5 mt-1">
                  <span className="text-[10px] text-slate-500 font-semibold">{t("contextMenu.distributeSpacing")}</span>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => { onDistribute('horizontal'); onClose(); }}
                      className="px-2 py-0.5 rounded bg-slate-800 hover:bg-indigo-600 text-slate-300 hover:text-white text-[10px] font-medium transition-colors"
                    >
                      {t("contextMenu.horizontal")}
                    </button>
                    <button
                      onClick={() => { onDistribute('vertical'); onClose(); }}
                      className="px-2 py-0.5 rounded bg-slate-800 hover:bg-indigo-600 text-slate-300 hover:text-white text-[10px] font-medium transition-colors"
                    >
                      {t("contextMenu.vertical")}
                    </button>
                  </div>
                </div>
              )}
            </>
          )}

          <div className="my-1 border-t border-slate-800" />

          <button
            onClick={() => {
              onReorder('up');
              onClose();
            }}
            className="w-full px-3 py-1.5 flex items-center justify-between hover:bg-slate-800 text-slate-300 hover:text-white transition-colors"
          >
            <span className="flex items-center gap-2">
              <ArrowUp className="w-3.5 h-3.5 text-sky-400" />
              <span>{t("contextMenu.bringForward")}</span>
            </span>
            <kbd className="text-[10px] text-slate-500 font-mono">Ctrl+]</kbd>
          </button>

          <button
            onClick={() => {
              onReorder('down');
              onClose();
            }}
            className="w-full px-3 py-1.5 flex items-center justify-between hover:bg-slate-800 text-slate-300 hover:text-white transition-colors"
          >
            <span className="flex items-center gap-2">
              <ArrowDown className="w-3.5 h-3.5 text-sky-400" />
              <span>{t("contextMenu.sendBackward")}</span>
            </span>
            <kbd className="text-[10px] text-slate-500 font-mono">Ctrl+[</kbd>
          </button>

          <button
            onClick={() => {
              onReorder('front');
              onClose();
            }}
            className="w-full px-3 py-1.5 flex items-center justify-between hover:bg-slate-800 text-slate-300 hover:text-white transition-colors"
          >
            <span className="flex items-center gap-2">
              <BringToFront className="w-3.5 h-3.5 text-sky-400" />
              <span>{t("contextMenu.bringToFront")}</span>
            </span>
            <kbd className="text-[10px] text-slate-500 font-mono">Ctrl+Shift+]</kbd>
          </button>

          <button
            onClick={() => {
              onReorder('back');
              onClose();
            }}
            className="w-full px-3 py-1.5 flex items-center justify-between hover:bg-slate-800 text-slate-300 hover:text-white transition-colors"
          >
            <span className="flex items-center gap-2">
              <SendToBack className="w-3.5 h-3.5 text-sky-400" />
              <span>{t("contextMenu.sendToBack")}</span>
            </span>
            <kbd className="text-[10px] text-slate-500 font-mono">Ctrl+Shift+[</kbd>
          </button>

          <button
            onClick={() => {
              onToggleLock(element.id);
              onClose();
            }}
            className="w-full px-3 py-1.5 flex items-center justify-between hover:bg-slate-800 text-slate-300 hover:text-white transition-colors"
          >
            <span className="flex items-center gap-2">
              {element.locked ? (
                <>
                  <Unlock className="w-3.5 h-3.5 text-amber-400" />
                  <span>{t("contextMenu.unlock")}</span>
                </>
              ) : (
                <>
                  <Lock className="w-3.5 h-3.5 text-amber-400" />
                  <span>{t("contextMenu.lock")}</span>
                </>
              )}
            </span>
            <kbd className="text-[10px] text-slate-500 font-mono">Ctrl+L</kbd>
          </button>

          {onToggleHide && (
            <button
              onClick={() => {
                onToggleHide(element.id);
                onClose();
              }}
              className="w-full px-3 py-1.5 flex items-center gap-2 hover:bg-slate-800 text-slate-300 hover:text-white transition-colors"
            >
              {element.hidden ? (
                <>
                  <Eye className="w-3.5 h-3.5 text-emerald-400" />
                  <span>{t("contextMenu.showElement")}</span>
                </>
              ) : (
                <>
                  <EyeOff className="w-3.5 h-3.5 text-slate-400" />
                  <span>{t("contextMenu.hideElement")}</span>
                </>
              )}
            </button>
          )}

          <div className="my-1 border-t border-slate-800" />

          <button
            onClick={() => {
              onDelete();
              onClose();
            }}
            className="w-full px-3 py-1.5 flex items-center justify-between hover:bg-rose-500/20 text-rose-400 transition-colors"
          >
            <span className="flex items-center gap-2">
              <Trash2 className="w-3.5 h-3.5" />
              <span>{t("contextMenu.deleteElement")}</span>
            </span>
            <kbd className="text-[10px] text-rose-500 font-mono">Del</kbd>
          </button>
        </>
      ) : (
        <>
          <div className="px-3 py-1.5 text-[10px] font-semibold text-slate-500 uppercase tracking-wider border-b border-slate-800">
            Kanvas & Slide
          </div>

          <button
            onClick={() => {
              onPaste();
              onClose();
            }}
            className="w-full px-3 py-1.5 flex items-center justify-between hover:bg-slate-800 text-slate-300 hover:text-white transition-colors"
          >
            <span className="flex items-center gap-2">
              <ClipboardPaste className="w-3.5 h-3.5 text-indigo-400" />
              <span>Tempel di Sini</span>
            </span>
            <kbd className="text-[10px] text-slate-500 font-mono">Ctrl+V</kbd>
          </button>

          {onSelectAll && (
            <button
              onClick={() => {
                onSelectAll();
                onClose();
              }}
              className="w-full px-3 py-1.5 flex items-center justify-between hover:bg-slate-800 text-slate-300 hover:text-white transition-colors"
            >
              <span className="flex items-center gap-2">
                <CheckSquare className="w-3.5 h-3.5 text-emerald-400" />
                <span>Pilih Semua Elemen</span>
              </span>
              <kbd className="text-[10px] text-slate-500 font-mono">Ctrl+A</kbd>
            </button>
          )}

          {onZoomToFit && (
            <button
              onClick={() => {
                onZoomToFit();
                onClose();
              }}
              className="w-full px-3 py-1.5 flex items-center justify-between hover:bg-slate-800 text-slate-300 hover:text-white transition-colors"
            >
              <span className="flex items-center gap-2">
                <Maximize className="w-3.5 h-3.5 text-indigo-400" />
                <span>Sesuaikan ke Layar</span>
              </span>
              <kbd className="text-[10px] text-slate-500 font-mono">Ctrl+0</kbd>
            </button>
          )}

          {onCopyArtboardImage && (
            <button
              onClick={() => {
                onCopyArtboardImage();
                onClose();
              }}
              className="w-full px-3 py-1.5 flex items-center justify-between hover:bg-slate-800 text-slate-300 hover:text-white transition-colors"
            >
              <span className="flex items-center gap-2">
                <ImageIcon className="w-3.5 h-3.5 text-pink-400" />
                <span>{t("contextMenu.copySlidePng")}</span>
              </span>
              <kbd className="text-[10px] text-slate-500 font-mono">Ctrl+Shift+C</kbd>
            </button>
          )}

          {onOpenCommandPalette && (
            <button
              onClick={() => {
                onOpenCommandPalette();
                onClose();
              }}
              className="w-full px-3 py-1.5 flex items-center justify-between hover:bg-slate-800 text-slate-300 hover:text-white transition-colors"
            >
              <span className="flex items-center gap-2">
                <Command className="w-3.5 h-3.5 text-purple-400" />
                <span>Spotlight Command</span>
              </span>
              <kbd className="text-[10px] text-slate-500 font-mono">Ctrl+K</kbd>
            </button>
          )}

          <div className="my-1 border-t border-slate-800" />

          {onAddSlide && (
            <button
              onClick={() => {
                onAddSlide();
                onClose();
              }}
              className="w-full px-3 py-1.5 flex items-center gap-2 hover:bg-slate-800 text-slate-300 hover:text-white transition-colors"
            >
              <PlusCircle className="w-3.5 h-3.5 text-sky-400" />
              <span>{t("contextMenu.addSlide")}</span>
            </button>
          )}

          {onAddSlideAfter && (
            <button
              onClick={() => {
                onAddSlideAfter();
                onClose();
              }}
              className="w-full px-3 py-1.5 flex items-center gap-2 hover:bg-slate-800 text-slate-300 hover:text-white transition-colors"
            >
              <PlusCircle className="w-3.5 h-3.5 text-indigo-400" />
              <span>{t("contextMenu.insertSlideAfter")}</span>
            </button>
          )}

          {onDuplicateSlide && (
            <button
              onClick={() => {
                onDuplicateSlide();
                onClose();
              }}
              className="w-full px-3 py-1.5 flex items-center gap-2 hover:bg-slate-800 text-slate-300 hover:text-white transition-colors"
            >
              <CopyPlus className="w-3.5 h-3.5 text-indigo-400" />
              <span>{t("contextMenu.duplicateSlide")}</span>
            </button>
          )}

          {onToggleSafeMargin && (
            <button
              onClick={() => {
                onToggleSafeMargin();
                onClose();
              }}
              className="w-full px-3 py-1.5 flex items-center justify-between hover:bg-slate-800 text-slate-300 hover:text-white transition-colors"
            >
              <span className="flex items-center gap-2">
                <Shield className="w-3.5 h-3.5 text-emerald-400" />
                <span>{t("canvasViewport.safeMargin")}</span>
              </span>
              <kbd className="text-[10px] text-slate-500 font-mono">Shift+M</kbd>
            </button>
          )}

          {onOpenSlideSorter && (
            <button
              onClick={() => {
                onOpenSlideSorter();
                onClose();
              }}
              className="w-full px-3 py-1.5 flex items-center justify-between hover:bg-slate-800 text-slate-300 hover:text-white transition-colors"
            >
              <span className="flex items-center gap-2">
                <LayoutGrid className="w-3.5 h-3.5 text-indigo-400" />
                <span>{t("contextMenu.slideSorter")}</span>
              </span>
              <kbd className="text-[10px] text-slate-500 font-mono">Alt+S</kbd>
            </button>
          )}

          {onOpenCodeEditor && (
            <button
              onClick={() => {
                onOpenCodeEditor();
                onClose();
              }}
              className="w-full px-3 py-1.5 flex items-center justify-between hover:bg-slate-800 text-slate-300 hover:text-white transition-colors"
            >
              <span className="flex items-center gap-2">
                <Code className="w-3.5 h-3.5 text-cyan-400" />
                <span>{t("navbar.dslEditor")}</span>
              </span>
              <kbd className="text-[10px] text-slate-500 font-mono">Alt+C</kbd>
            </button>
          )}

          {onOpenExport && (
            <button
              onClick={() => {
                onOpenExport();
                onClose();
              }}
              className="w-full px-3 py-1.5 flex items-center justify-between hover:bg-slate-800 text-slate-300 hover:text-white transition-colors"
            >
              <span className="flex items-center gap-2">
                <Download className="w-3.5 h-3.5 text-emerald-400" />
                <span>{t("contextMenu.exportDesign")}</span>
              </span>
              <kbd className="text-[10px] text-slate-500 font-mono">Ctrl+E</kbd>
            </button>
          )}

          {onInvertSlideTheme && (
            <button
              onClick={() => {
                onInvertSlideTheme();
                onClose();
              }}
              className="w-full px-3 py-1.5 flex items-center justify-between hover:bg-slate-800 text-slate-300 hover:text-white transition-colors"
            >
              <span className="flex items-center gap-2">
                <SunMoon className="w-3.5 h-3.5 text-amber-400" />
                <span>Invert Tema (Gelap ⇄ Terang)</span>
              </span>
            </button>
          )}
        </>
      )}
    </div>
  );
};
