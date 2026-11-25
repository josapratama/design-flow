import React from "react";
import { useTranslation } from "../../i18n/PolyglotContext";
import { DesignElement } from "../../types";
import {
  Lock,
  Unlock,
  Eye,
  EyeOff,
  Boxes,
  Paintbrush,
  CopyCheck,
  Code,
  Copy,
  Trash2,
  Component,
  Unlink,
} from "lucide-react";

interface PropertyInspectorHeaderProps {
  element: DesignElement;
  selectedCount: number;
  copiedStyleActive: boolean;
  onToggleLock?: (elementId: string) => void;
  onToggleHide?: (elementId: string) => void;
  onGroup?: () => void;
  onUngroup?: () => void;
  onMakeSymbol?: () => void;
  onDetachSymbol?: () => void;
  onResetSymbolOverrides?: () => void;
  onPropagateSymbol?: () => void;
  onCopyStyle: () => void;
  onPasteStyle: () => void;
  onCopyJSX: () => void;
  onDuplicate: () => void;
  onDelete: () => void;
}

export const PropertyInspectorHeader: React.FC<
  PropertyInspectorHeaderProps
> = ({
  element,
  selectedCount,
  copiedStyleActive,
  onToggleLock,
  onToggleHide,
  onGroup,
  onUngroup,
  onMakeSymbol,
  onDetachSymbol,
  onResetSymbolOverrides,
  onPropagateSymbol,
  onCopyStyle,
  onPasteStyle,
  onCopyJSX,
  onDuplicate,
  onDelete,
}) => {
  const { t } = useTranslation();
  return (
    <div className="p-3 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-950/40">
      <div className="flex items-center gap-2 truncate">
        <span className="text-xs font-bold text-slate-800 dark:text-slate-200 truncate capitalize">
          {element.name || element.type}
        </span>
        {selectedCount > 1 && (
          <span className="text-[10px] px-1.5 py-0.5 rounded bg-indigo-500/20 text-indigo-300 font-mono">
            {t("inspector.moreElements", { count: selectedCount - 1 })}
          </span>
        )}
      </div>

      <div className="flex items-center gap-1">
        {/* Lock / Unlock */}
        {onToggleLock && (
          <button
            onClick={() => onToggleLock(element.id)}
            title={element.locked ? t("inspector.unlockElement") : t("inspector.lockElement")}
            className={`p-1.5 rounded-lg transition-colors ${
              element.locked
                ? "bg-amber-500/20 text-amber-400"
                : "hover:bg-slate-800 text-slate-400"
            }`}
          >
            {element.locked ? (
              <Lock className="w-3.5 h-3.5" />
            ) : (
              <Unlock className="w-3.5 h-3.5" />
            )}
          </button>
        )}

        {/* Hide / Show */}
        {onToggleHide && (
          <button
            onClick={() => onToggleHide(element.id)}
            title={element.hidden ? t("inspector.showElement") : t("inspector.hideElement")}
            className="p-1.5 hover:bg-slate-800 text-slate-400 hover:text-white rounded-lg transition-colors"
          >
            {element.hidden ? (
              <EyeOff className="w-3.5 h-3.5 text-slate-500" />
            ) : (
              <Eye className="w-3.5 h-3.5 text-emerald-400" />
            )}
          </button>
        )}

        {/* Group Multiple Elements */}
        {selectedCount > 1 && onGroup && (
          <button
            onClick={onGroup}
            title={t("inspector.groupElementsTooltip")}
            className="p-1.5 hover:bg-emerald-500/20 text-slate-400 hover:text-emerald-300 rounded-lg transition-colors"
          >
            <Boxes className="w-3.5 h-3.5" />
          </button>
        )}

        {/* Ungroup If Grouped */}
        {element.groupId && onUngroup && (
          <button
            onClick={onUngroup}
            title={t("inspector.ungroupElementsTooltip")}
            className="p-1.5 hover:bg-amber-500/20 text-amber-400 hover:text-amber-300 rounded-lg transition-colors"
          >
            <Boxes className="w-3.5 h-3.5" />
          </button>
        )}

        {/* Symbol / Master Component */}
        {!element.symbolId && onMakeSymbol && (
          <button
            onClick={onMakeSymbol}
            title={t("inspector.makeSymbolTooltip")}
            className="p-1.5 hover:bg-violet-500/20 text-slate-400 hover:text-violet-300 rounded-lg transition-colors"
          >
            <Component className="w-3.5 h-3.5" />
          </button>
        )}
        {element.symbolId && (
          <span
            title={
              element.isMaster
                ? "Master Symbol — perubahan visual propagasi ke semua instance"
                : "Symbol Instance — terhubung ke master"
            }
            className={`text-[9px] px-1.5 py-0.5 rounded-full font-mono font-bold border select-none ${
              element.isMaster
                ? "bg-violet-500/20 text-violet-300 border-violet-500/30"
                : "bg-cyan-500/20 text-cyan-300 border-cyan-500/30"
            }`}
          >
            {element.isMaster ? "⬡ Master" : "◈ Instance"}
          </span>
        )}
        {element.symbolId && !element.isMaster && (
          <>
            {(element.symbolOverrides?.length ?? 0) > 0 && onResetSymbolOverrides && (
              <button
                onClick={onResetSymbolOverrides}
                title={`Reset ${element.symbolOverrides!.length} override — kembali sinkron dengan master (${element.symbolOverrides!.join(", ")})`}
                className="text-[9px] px-1.5 py-0.5 rounded-full font-mono font-bold border bg-amber-500/15 text-amber-300 border-amber-500/30 hover:bg-amber-500/25 transition-colors"
              >
                ↺ {element.symbolOverrides!.length}
              </button>
            )}
            {onDetachSymbol && (
              <button
                onClick={onDetachSymbol}
                title={t("inspector.detachSymbolTooltip")}
                className="p-1.5 hover:bg-rose-500/20 text-slate-400 hover:text-rose-300 rounded-lg transition-colors"
              >
                <Unlink className="w-3.5 h-3.5" />
              </button>
            )}
          </>
        )}

        {/* Format Painter: Salin Gaya */}
        <button
          onClick={onCopyStyle}
          title={t("inspector.copyStyleTooltip")}
          className="p-1.5 hover:bg-slate-800 text-slate-400 hover:text-indigo-400 rounded-lg transition-colors"
        >
          <Paintbrush className="w-3.5 h-3.5" />
        </button>

        {/* Format Painter: Tempel Gaya */}
        {copiedStyleActive && (
          <button
            onClick={onPasteStyle}
            title={t("inspector.pasteStyleTooltip")}
            className="p-1.5 hover:bg-indigo-600/20 text-indigo-400 hover:text-indigo-300 rounded-lg transition-colors animate-pulse"
          >
            <CopyCheck className="w-3.5 h-3.5" />
          </button>
        )}

        {/* Salin Kode JSX */}
        <button
          onClick={onCopyJSX}
          title={t("inspector.copyJSXTooltip")}
          className="p-1.5 hover:bg-slate-800 text-slate-400 hover:text-cyan-400 rounded-lg transition-colors"
        >
          <Code className="w-3.5 h-3.5" />
        </button>

        <button
          onClick={onDuplicate}
          title={t("inspector.duplicateTooltip")}
          className="p-1.5 hover:bg-slate-800 text-slate-400 hover:text-white rounded-lg transition-colors"
        >
          <Copy className="w-3.5 h-3.5" />
        </button>
        <button
          onClick={onDelete}
          title={t("inspector.deleteTooltip")}
          className="p-1.5 hover:bg-rose-500/20 text-slate-400 hover:text-rose-400 rounded-lg transition-colors"
        >
          <Trash2 className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
