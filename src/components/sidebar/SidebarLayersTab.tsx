import React, { useState } from 'react';
import {
  Layers,
  ArrowUp,
  ArrowDown,
  Eye,
  EyeOff,
  Lock,
  Unlock,
  Trash2,
  Type,
  Square,
  Image as ImageIcon,
  MousePointerClick,
  TextCursorInput,
  BarChart3,
  ToggleLeft,
  Tag,
  Circle,
  Sparkles,
  CreditCard,
  Sliders,
  Volume2,
  Bell,
  Globe,
  ListOrdered,
  Folder,
  FolderOpen,
  FolderPlus,
  Unlink,
  ChevronDown,
  ChevronRight,
  Boxes,
} from 'lucide-react';
import { Slide, ElementType, DesignElement } from '../../types';

interface SidebarLayersTabProps {
  activeSlide: Slide;
  selectedElementIds: string[];
  onSelectElement: (elementId: string, multiSelect: boolean) => void;
  onSelectMultipleElements?: (elementIds: string[]) => void;
  onToggleLock: (elementId: string) => void;
  onToggleHide: (elementId: string) => void;
  onDeleteElement: (elementId: string) => void;
  onReorderElement: (direction: 'front' | 'back' | 'up' | 'down', elementId?: string) => void;
  onGroupSelected?: () => void;
  onUngroupSelected?: () => void;
  onUngroupGroup?: (groupId: string) => void;
  onUngroupElement?: (elementId: string) => void;
}

type LayerEntry =
  | {
      kind: 'group';
      groupId: string;
      elements: DesignElement[];
      maxZIndex: number;
    }
  | {
      kind: 'single';
      element: DesignElement;
      maxZIndex: number;
    };

export const SidebarLayersTab: React.FC<SidebarLayersTabProps> = ({
  activeSlide,
  selectedElementIds,
  onSelectElement,
  onSelectMultipleElements,
  onToggleLock,
  onToggleHide,
  onDeleteElement,
  onReorderElement,
  onGroupSelected,
  onUngroupSelected,
  onUngroupGroup,
  onUngroupElement,
}) => {
  const [layerSearch, setLayerSearch] = useState('');
  const [collapsedGroupIds, setCollapsedGroupIds] = useState<Record<string, boolean>>({});

  const toggleGroupCollapse = (groupId: string) => {
    setCollapsedGroupIds(prev => ({
      ...prev,
      [groupId]: !prev[groupId],
    }));
  };

  const getElementIcon = (type: ElementType) => {
    switch (type) {
      case 'text':
      case 'heading':
        return <Type className="w-3.5 h-3.5 text-indigo-400 shrink-0" />;
      case 'button':
        return <MousePointerClick className="w-3.5 h-3.5 text-sky-400 shrink-0" />;
      case 'input':
        return <TextCursorInput className="w-3.5 h-3.5 text-emerald-400 shrink-0" />;
      case 'metric-card':
      case 'chart':
        return <BarChart3 className="w-3.5 h-3.5 text-amber-400 shrink-0" />;
      case 'toggle':
        return <ToggleLeft className="w-3.5 h-3.5 text-cyan-400 shrink-0" />;
      case 'badge-shape':
        return <Tag className="w-3.5 h-3.5 text-pink-400 shrink-0" />;
      case 'image':
        return <ImageIcon className="w-3.5 h-3.5 text-purple-400 shrink-0" />;
      case 'circle':
        return <Circle className="w-3.5 h-3.5 text-blue-400 shrink-0" />;
      case 'rect':
      case 'card':
        return <Square className="w-3.5 h-3.5 text-slate-400 shrink-0" />;
      case 'slider':
      case 'segmented-control':
        return <Sliders className="w-3.5 h-3.5 text-indigo-400 shrink-0" />;
      case 'credit-card':
        return <CreditCard className="w-3.5 h-3.5 text-amber-400 shrink-0" />;
      case 'audio-player':
        return <Volume2 className="w-3.5 h-3.5 text-rose-400 shrink-0" />;
      case 'toast-notification':
        return <Bell className="w-3.5 h-3.5 text-cyan-400 shrink-0" />;
      case 'browser-mockup':
        return <Globe className="w-3.5 h-3.5 text-blue-400 shrink-0" />;
      case 'stepper':
        return <ListOrdered className="w-3.5 h-3.5 text-emerald-400 shrink-0" />;
      default:
        return <Sparkles className="w-3.5 h-3.5 text-slate-400 shrink-0" />;
    }
  };

  // Group elements by groupId
  const groupMap = new Map<string, DesignElement[]>();
  const singleElements: DesignElement[] = [];

  activeSlide.elements.forEach(el => {
    if (el.groupId) {
      const list = groupMap.get(el.groupId) || [];
      list.push(el);
      groupMap.set(el.groupId, list);
    } else {
      singleElements.push(el);
    }
  });

  const layerEntries: LayerEntry[] = [];

  // Add groups
  groupMap.forEach((elements, groupId) => {
    // Sort group members by zIndex descending
    const sortedMembers = [...elements].sort((a, b) => (b.zIndex || 0) - (a.zIndex || 0));
    const maxZ = Math.max(...elements.map(e => e.zIndex || 0));
    layerEntries.push({
      kind: 'group',
      groupId,
      elements: sortedMembers,
      maxZIndex: maxZ,
    });
  });

  // Add singles
  singleElements.forEach(el => {
    layerEntries.push({
      kind: 'single',
      element: el,
      maxZIndex: el.zIndex || 0,
    });
  });

  // Sort all entries by maxZIndex descending
  layerEntries.sort((a, b) => b.maxZIndex - a.maxZIndex);

  // Filter entries
  const q = layerSearch.toLowerCase().trim();
  const filteredEntries = layerEntries.filter(entry => {
    if (!q) return true;
    if (entry.kind === 'single') {
      const el = entry.element;
      return (
        el.name?.toLowerCase().includes(q) ||
        el.content?.toLowerCase().includes(q) ||
        el.type.toLowerCase().includes(q)
      );
    } else {
      return (
        entry.groupId.toLowerCase().includes(q) ||
        entry.elements.some(
          el =>
            el.name?.toLowerCase().includes(q) ||
            el.content?.toLowerCase().includes(q) ||
            el.type.toLowerCase().includes(q)
        )
      );
    }
  });

  // Check how many of the selected elements belong to groups
  const selectedElements = activeSlide.elements.filter(el => selectedElementIds.includes(el.id));
  const canGroup = selectedElements.length >= 2;
  const hasGroupedSelected = selectedElements.some(el => !!el.groupId);

  const handleSelectGroup = (elements: DesignElement[]) => {
    const ids = elements.map(e => e.id);
    if (onSelectMultipleElements) {
      onSelectMultipleElements(ids);
    } else if (ids.length > 0) {
      onSelectElement(ids[0], false);
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-[10px] font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
          <Layers className="w-3.5 h-3.5 text-indigo-500 dark:text-indigo-400" />
          <span>Urutan Layer ({activeSlide.elements.length})</span>
        </span>
        {groupMap.size > 0 && (
          <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 font-semibold flex items-center gap-1">
            <Boxes className="w-2.5 h-2.5" />
            <span>{groupMap.size} grup</span>
          </span>
        )}
      </div>

      {/* Filter Search */}
      <input
        type="text"
        placeholder="Cari layer atau grup..."
        value={layerSearch}
        onChange={e => setLayerSearch(e.target.value)}
        className="w-full bg-slate-100 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-lg px-2.5 py-1 text-xs text-slate-900 dark:text-slate-200 outline-none focus:border-indigo-500 placeholder-slate-400 dark:placeholder-slate-500 transition-colors"
      />

      {/* Multi-Selection Grouping Action Bar */}
      {selectedElementIds.length >= 2 && (
        <div className="p-1.5 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800 flex items-center justify-between gap-1 text-[10px] animate-in fade-in duration-150">
          <span className="font-semibold text-indigo-700 dark:text-indigo-300 truncate">
            {selectedElementIds.length} elemen terpilih
          </span>
          <div className="flex items-center gap-1 shrink-0">
            {canGroup && onGroupSelected && (
              <button
                type="button"
                onClick={onGroupSelected}
                className="px-2 py-0.5 rounded bg-indigo-600 hover:bg-indigo-500 text-white font-bold flex items-center gap-1 transition-all shadow-xs"
                title="Satukan elemen terpilih ke dalam satu Grup (Ctrl+G)"
              >
                <FolderPlus className="w-3 h-3" />
                <span>Satukan Grup</span>
              </button>
            )}
            {hasGroupedSelected && onUngroupSelected && (
              <button
                type="button"
                onClick={onUngroupSelected}
                className="px-2 py-0.5 rounded bg-amber-500/15 hover:bg-amber-500/25 text-amber-600 dark:text-amber-400 border border-amber-500/30 font-bold flex items-center gap-1 transition-all"
                title="Pisahkan / Ungroup grup dari elemen terpilih (Ctrl+Shift+G)"
              >
                <Unlink className="w-3 h-3" />
                <span>Pisahkan</span>
              </button>
            )}
          </div>
        </div>
      )}

      {/* Layer Entries List (Groups & Standalone Elements) */}
      <div className="space-y-1.5">
        {filteredEntries.length === 0 ? (
          <div className="text-center py-6 text-slate-500 text-[11px]">
            {layerSearch ? 'Tidak ada layer yang cocok' : 'Tidak ada elemen pada slide ini'}
          </div>
        ) : (
          filteredEntries.map(entry => {
            if (entry.kind === 'group') {
              const { groupId, elements } = entry;
              const isCollapsed = !!collapsedGroupIds[groupId];
              const allSelected = elements.every(el => selectedElementIds.includes(el.id));
              const someSelected = elements.some(el => selectedElementIds.includes(el.id));
              const allHidden = elements.every(el => el.hidden);
              const allLocked = elements.every(el => el.locked);

              return (
                <div
                  key={`group-${groupId}`}
                  className={`rounded-lg border transition-all ${
                    allSelected
                      ? 'bg-indigo-50/70 dark:bg-indigo-950/40 border-indigo-500 ring-1 ring-indigo-500/40'
                      : someSelected
                        ? 'bg-indigo-50/30 dark:bg-indigo-950/20 border-indigo-400/60 dark:border-indigo-600/50'
                        : 'bg-slate-50/70 dark:bg-slate-900/40 border-slate-200 dark:border-slate-800/80 hover:border-slate-300 dark:hover:border-slate-700'
                  }`}
                >
                  {/* Group Header */}
                  <div
                    onClick={() => handleSelectGroup(elements)}
                    className="flex items-center justify-between p-1.5 cursor-pointer select-none group/gh"
                  >
                    <div className="flex items-center gap-1.5 min-w-0">
                      {/* Collapse/Expand Toggle */}
                      <button
                        type="button"
                        onClick={e => {
                          e.stopPropagation();
                          toggleGroupCollapse(groupId);
                        }}
                        className="p-0.5 rounded hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 transition-colors"
                        title={isCollapsed ? 'Buka grup' : 'Tutup grup'}
                      >
                        {isCollapsed ? (
                          <ChevronRight className="w-3 h-3 text-slate-400" />
                        ) : (
                          <ChevronDown className="w-3 h-3 text-indigo-500 dark:text-indigo-400" />
                        )}
                      </button>

                      {isCollapsed ? (
                        <Folder className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                      ) : (
                        <FolderOpen className="w-3.5 h-3.5 text-indigo-500 dark:text-indigo-400 shrink-0" />
                      )}

                      <span className="text-[11px] font-bold text-slate-800 dark:text-slate-100 truncate">
                        Grup ({elements.length})
                      </span>

                      <span className="text-[8px] font-mono px-1 py-0.2 rounded bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 font-bold shrink-0">
                        {elements.length} el
                      </span>
                    </div>

                    {/* Group Header Actions */}
                    <div className="flex items-center gap-0.5 opacity-90 group-hover/gh:opacity-100">
                      {/* Direct Ungroup Button */}
                      <button
                        type="button"
                        onClick={e => {
                          e.stopPropagation();
                          if (onUngroupGroup) {
                            onUngroupGroup(groupId);
                          } else if (onUngroupSelected) {
                            handleSelectGroup(elements);
                            onUngroupSelected();
                          }
                        }}
                        title="Bongkar / Pisahkan Grup Ini (Ungroup)"
                        className="p-1 hover:bg-amber-500/20 text-amber-600 dark:text-amber-400 rounded transition-colors"
                      >
                        <Unlink className="w-3 h-3" />
                      </button>

                      {/* Move Group Up in Stack */}
                      <button
                        type="button"
                        onClick={e => {
                          e.stopPropagation();
                          const topEl = elements[0];
                          if (topEl) onReorderElement('up', topEl.id);
                        }}
                        title="Naikkan Semua Elemen Grup (Ke Depan)"
                        className="p-1 hover:text-indigo-600 dark:hover:text-indigo-300 hover:bg-slate-200 dark:hover:bg-slate-800 rounded transition-colors"
                      >
                        <ArrowUp className="w-3 h-3 text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-300" />
                      </button>

                      {/* Move Group Down in Stack */}
                      <button
                        type="button"
                        onClick={e => {
                          e.stopPropagation();
                          const bottomEl = elements[elements.length - 1];
                          if (bottomEl) onReorderElement('down', bottomEl.id);
                        }}
                        title="Turunkan Semua Elemen Grup (Ke Belakang)"
                        className="p-1 hover:text-indigo-600 dark:hover:text-indigo-300 hover:bg-slate-200 dark:hover:bg-slate-800 rounded transition-colors"
                      >
                        <ArrowDown className="w-3 h-3 text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-300" />
                      </button>

                      {/* Hide/Show All in Group */}
                      <button
                        type="button"
                        onClick={e => {
                          e.stopPropagation();
                          elements.forEach(el => onToggleHide(el.id));
                        }}
                        title={allHidden ? 'Tampilkan Semua di Grup' : 'Sembunyikan Semua di Grup'}
                        className="p-1 hover:bg-slate-200 dark:hover:bg-slate-800 rounded transition-colors"
                      >
                        {allHidden ? (
                          <EyeOff className="w-3 h-3 text-slate-400" />
                        ) : (
                          <Eye className="w-3 h-3 text-emerald-500" />
                        )}
                      </button>

                      {/* Lock/Unlock All in Group */}
                      <button
                        type="button"
                        onClick={e => {
                          e.stopPropagation();
                          elements.forEach(el => onToggleLock(el.id));
                        }}
                        title={allLocked ? 'Buka Kunci Semua di Grup' : 'Kunci Semua di Grup'}
                        className="p-1 hover:bg-slate-200 dark:hover:bg-slate-800 rounded transition-colors"
                      >
                        {allLocked ? (
                          <Lock className="w-3 h-3 text-amber-500" />
                        ) : (
                          <Unlock className="w-3 h-3 text-slate-400" />
                        )}
                      </button>

                      {/* Delete All in Group */}
                      <button
                        type="button"
                        onClick={e => {
                          e.stopPropagation();
                          elements.forEach(el => onDeleteElement(el.id));
                        }}
                        title="Hapus Semua Elemen dalam Grup"
                        className="p-1 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded transition-colors"
                      >
                        <Trash2 className="w-3 h-3 text-slate-400 hover:text-rose-500" />
                      </button>
                    </div>
                  </div>

                  {/* Group Children Elements (Indented Tree) */}
                  {!isCollapsed && (
                    <div className="pb-1.5 pr-1.5 pl-3 border-t border-slate-100 dark:border-slate-800/60 pt-1 space-y-1">
                      {elements.map(el => {
                        const isSelected = selectedElementIds.includes(el.id);

                        return (
                          <div
                            key={el.id}
                            onClick={e => {
                              e.stopPropagation();
                              onSelectElement(el.id, e.shiftKey || e.ctrlKey || e.metaKey);
                            }}
                            className={`group/item flex items-center justify-between p-1.5 pl-2 rounded-md border text-xs transition-all cursor-pointer ${
                              isSelected
                                ? 'bg-indigo-100/80 dark:bg-indigo-900/50 border-indigo-500 text-indigo-950 dark:text-white font-semibold shadow-xs'
                                : 'bg-white dark:bg-slate-950/60 border-slate-200/90 dark:border-slate-800/80 hover:bg-slate-50 dark:hover:bg-slate-800/40 text-slate-700 dark:text-slate-300'
                            }`}
                          >
                            <div className="flex items-center gap-1.5 truncate">
                              <span className="w-1.5 h-1.5 rounded-full bg-indigo-400/80 shrink-0" />
                              {getElementIcon(el.type)}
                              <span className="text-[10.5px] truncate max-w-[110px]">
                                {el.name || el.content || el.type}
                              </span>
                            </div>

                            {/* Item Actions */}
                            <div className="flex items-center gap-0.5 opacity-80 group-hover/item:opacity-100">
                              {/* Individual Ungroup: Remove this element from group */}
                              {onUngroupElement && (
                                <button
                                  type="button"
                                  onClick={e => {
                                    e.stopPropagation();
                                    onUngroupElement(el.id);
                                  }}
                                  title="Keluarkan elemen ini dari grup (Ungroup item)"
                                  className="p-1 hover:text-amber-500 hover:bg-amber-50 dark:hover:bg-amber-950/40 rounded transition-colors"
                                >
                                  <Unlink className="w-2.5 h-2.5 text-slate-400 hover:text-amber-500" />
                                </button>
                              )}

                              {/* Move Up */}
                              <button
                                type="button"
                                onClick={e => {
                                  e.stopPropagation();
                                  onSelectElement(el.id, false);
                                  onReorderElement('up', el.id);
                                }}
                                title="Naikkan Layer (Ke Depan)"
                                className="p-0.5 hover:text-indigo-600 dark:hover:text-indigo-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded transition-colors"
                              >
                                <ArrowUp className="w-2.5 h-2.5 text-slate-400 hover:text-indigo-600" />
                              </button>

                              {/* Move Down */}
                              <button
                                type="button"
                                onClick={e => {
                                  e.stopPropagation();
                                  onSelectElement(el.id, false);
                                  onReorderElement('down', el.id);
                                }}
                                title="Turunkan Layer (Ke Belakang)"
                                className="p-0.5 hover:text-indigo-600 dark:hover:text-indigo-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded transition-colors"
                              >
                                <ArrowDown className="w-2.5 h-2.5 text-slate-400 hover:text-indigo-600" />
                              </button>

                              {/* Hide / Show */}
                              <button
                                type="button"
                                onClick={e => {
                                  e.stopPropagation();
                                  onToggleHide(el.id);
                                }}
                                title={el.hidden ? 'Tampilkan' : 'Sembunyikan'}
                                className="p-0.5 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 rounded"
                              >
                                {el.hidden ? (
                                  <EyeOff className="w-2.5 h-2.5 text-slate-400" />
                                ) : (
                                  <Eye className="w-2.5 h-2.5 text-emerald-500" />
                                )}
                              </button>

                              {/* Lock / Unlock */}
                              <button
                                type="button"
                                onClick={e => {
                                  e.stopPropagation();
                                  onToggleLock(el.id);
                                }}
                                title={el.locked ? 'Buka Kunci' : 'Kunci Elemen'}
                                className="p-0.5 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 rounded"
                              >
                                {el.locked ? (
                                  <Lock className="w-2.5 h-2.5 text-amber-500" />
                                ) : (
                                  <Unlock className="w-2.5 h-2.5 text-slate-400" />
                                )}
                              </button>

                              {/* Delete */}
                              <button
                                type="button"
                                onClick={e => {
                                  e.stopPropagation();
                                  onDeleteElement(el.id);
                                }}
                                title="Hapus Elemen"
                                className="p-0.5 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded transition-colors"
                              >
                                <Trash2 className="w-2.5 h-2.5 text-slate-400 hover:text-rose-500" />
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            }

            // Standalone Single Element
            const el = entry.element;
            const isSelected = selectedElementIds.includes(el.id);

            return (
              <div
                key={el.id}
                onClick={e => onSelectElement(el.id, e.shiftKey || e.ctrlKey || e.metaKey)}
                className={`group flex items-center justify-between p-2 rounded-lg border transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-indigo-50 dark:bg-indigo-600/20 border-indigo-500 text-indigo-900 dark:text-white shadow-xs font-semibold'
                    : 'bg-white dark:bg-slate-950/40 border-slate-200 dark:border-slate-800/80 hover:bg-slate-50 dark:hover:bg-slate-800/40 text-slate-700 dark:text-slate-300'
                }`}
              >
                <div className="flex items-center gap-2 truncate">
                  {getElementIcon(el.type)}
                  <span className="text-[11px] font-medium truncate">
                    {el.name || el.content || el.type}
                  </span>
                </div>

                {/* Layer Actions */}
                <div className="flex items-center gap-0.5 opacity-80 group-hover:opacity-100">
                  {/* Move Up in Stack */}
                  <button
                    type="button"
                    onClick={e => {
                      e.stopPropagation();
                      onSelectElement(el.id, false);
                      onReorderElement('up', el.id);
                    }}
                    title="Naikkan Layer (Ke Depan)"
                    className="p-1 hover:text-indigo-600 dark:hover:text-indigo-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded transition-colors"
                  >
                    <ArrowUp className="w-3 h-3 text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-300" />
                  </button>

                  {/* Move Down in Stack */}
                  <button
                    type="button"
                    onClick={e => {
                      e.stopPropagation();
                      onSelectElement(el.id, false);
                      onReorderElement('down', el.id);
                    }}
                    title="Turunkan Layer (Ke Belakang)"
                    className="p-1 hover:text-indigo-600 dark:hover:text-indigo-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded transition-colors"
                  >
                    <ArrowDown className="w-3 h-3 text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-300" />
                  </button>

                  {/* Hide / Show */}
                  <button
                    type="button"
                    onClick={e => {
                      e.stopPropagation();
                      onToggleHide(el.id);
                    }}
                    title={el.hidden ? 'Tampilkan' : 'Sembunyikan'}
                    className="p-1 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 rounded"
                  >
                    {el.hidden ? (
                      <EyeOff className="w-3 h-3 text-slate-400" />
                    ) : (
                      <Eye className="w-3 h-3 text-emerald-500" />
                    )}
                  </button>

                  {/* Lock / Unlock */}
                  <button
                    type="button"
                    onClick={e => {
                      e.stopPropagation();
                      onToggleLock(el.id);
                    }}
                    title={el.locked ? 'Buka Kunci' : 'Kunci Elemen'}
                    className="p-1 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 rounded"
                  >
                    {el.locked ? (
                      <Lock className="w-3 h-3 text-amber-500" />
                    ) : (
                      <Unlock className="w-3 h-3 text-slate-400" />
                    )}
                  </button>

                  {/* Delete */}
                  <button
                    type="button"
                    onClick={e => {
                      e.stopPropagation();
                      onDeleteElement(el.id);
                    }}
                    title="Hapus Elemen"
                    className="p-1 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded transition-colors"
                  >
                    <Trash2 className="w-3 h-3 text-slate-400 hover:text-rose-500" />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
