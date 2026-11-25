import React, { useState, useMemo } from 'react';
import { Search, Star } from 'lucide-react';
import { useTranslation } from '../../i18n/PolyglotContext';
import { DesignElement } from '../../types';
import { createBaseElement } from './sidebarUtils';
import { SidebarSmartBlocksTab } from './SidebarSmartBlocksTab';
import { CatalogElement, getAllElementPresets } from './elements';

interface SidebarElementsTabProps {
  onAddElement: (element: DesignElement) => void;
  onAddElements: (elements: DesignElement[]) => void;
}

export const SidebarElementsTab: React.FC<SidebarElementsTabProps> = ({
  onAddElement,
  onAddElements,
}) => {
  const { t } = useTranslation();
  const [section, setSection] = useState<'all' | 'starred' | 'text' | 'shapes' | 'lines' | 'badges' | 'blocks'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Persisted Starred Favorite Elements
  const [starredIds, setStarredIds] = useState<string[]>(() => {
    try {
      const stored = localStorage.getItem("designflow_starred_elements");
      return stored ? JSON.parse(stored) : ["hero-h1", "body-p", "rect-soft", "tag-pill"];
    } catch {
      return ["hero-h1", "body-p", "rect-soft", "tag-pill"];
    }
  });

  const toggleStar = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setStarredIds((prev) => {
      const next = prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id];
      try {
        localStorage.setItem("designflow_starred_elements", JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  // ── 100 DESIGN ELEMENTS CATALOG ─────────────────────────────────────────────
  const catalog = useMemo<CatalogElement[]>(() => {
    return getAllElementPresets(onAddElement, createBaseElement);
  }, [onAddElement]);

  // Filter items by section and search query
  const filteredItems = useMemo(() => {
    return catalog.filter((item) => {
      const matchSection =
        section === 'all' ||
        (section === 'starred'
          ? starredIds.includes(item.id)
          : item.category === section);
      const matchQuery =
        !searchQuery.trim() ||
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.sub.toLowerCase().includes(searchQuery.toLowerCase());
      return matchSection && matchQuery;
    });
  }, [catalog, section, starredIds, searchQuery]);

  return (
    <div className="space-y-3">
      {/* Search Input */}
      <div className="relative">
        <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder={t("sidebar.searchElementsPlaceholder") || "Cari elemen..."}
          className="w-full bg-slate-100 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 focus:border-indigo-500 rounded-xl pl-8 pr-7 py-1.5 text-xs text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 outline-none transition-colors"
        />
        {searchQuery && (
          <button
            onClick={() => setSearchQuery('')}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 text-[11px]"
          >
            ✕
          </button>
        )}
      </div>

      {/* Sub-navigation Category Filter Pills */}
      <div className="flex items-center gap-1 overflow-x-auto pb-1 scrollbar-none text-[10px]">
        {[
          { id: 'all', label: `${t('common.all')} (100)` },
          { id: 'starred', label: `⭐ Favorit (${starredIds.length})` },
          { id: 'text', label: `${t('sidebar.tabText')} (25)` },
          { id: 'shapes', label: `${t('sidebar.tabShapes')} (35)` },
          { id: 'lines', label: `${t('sidebar.tabLines')} (20)` },
          { id: 'badges', label: `${t('sidebar.tabBadges')} (20)` },
          { id: 'blocks', label: t('sidebar.tabBlocks') },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setSection(tab.id as any)}
            className={`px-2.5 py-1 rounded-lg font-semibold shrink-0 transition-colors ${
              section === tab.id
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'bg-slate-100 dark:bg-slate-900/80 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-800 border border-slate-200/80 dark:border-transparent'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* ── SMART BLOCKS TAB ── */}
      {section === 'blocks' ? (
        <SidebarSmartBlocksTab onAddElement={onAddElement} onAddElements={onAddElements} />
      ) : (
        /* ── ELEMENTS GRID LIST ── */
        <div className="space-y-1.5">
          <div className="text-[10px] text-slate-500 px-1 flex items-center justify-between">
            <span>{t("sidebar.showingElements")} {filteredItems.length} {t("sidebar.componentsCount")}</span>
            <span className="text-[9px] font-mono text-indigo-400">{t("sidebar.clickToAdd")}</span>
          </div>

          <div className="grid grid-cols-1 gap-1.5 pr-0.5">
            {filteredItems.map((item) => {
              const Icon = item.icon;
              const isItemStarred = starredIds.includes(item.id);
              return (
                <div
                  key={item.id}
                  onClick={item.action}
                  className="w-full text-left p-2 rounded-xl bg-slate-100 hover:bg-slate-200/80 dark:bg-slate-900/70 hover:dark:bg-slate-800/90 border border-slate-200 dark:border-slate-800 hover:border-indigo-400 dark:hover:border-indigo-500/60 transition-all flex items-center gap-2.5 group active:scale-[0.99] shadow-2xs cursor-pointer"
                >
                  <div
                    className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0 transition-transform group-hover:scale-105"
                    style={{
                      backgroundColor: `${item.color || '#6366f1'}20`,
                      color: item.color || '#818cf8',
                    }}
                  >
                    <Icon className="w-3.5 h-3.5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="font-semibold text-slate-800 dark:text-slate-200 text-[11px] truncate group-hover:text-indigo-600 dark:group-hover:text-white">
                      {item.name}
                    </div>
                    <div className="text-[9px] text-slate-500 dark:text-slate-400 truncate group-hover:text-slate-600 dark:group-hover:text-slate-300">
                      {item.sub}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={(e) => toggleStar(e, item.id)}
                    title={isItemStarred ? "Hapus dari Favorit" : "Simpan ke Favorit"}
                    className="p-1 rounded-md hover:bg-slate-200 dark:hover:bg-slate-700/80 transition-colors shrink-0"
                  >
                    <Star className={`w-3.5 h-3.5 transition-transform hover:scale-110 ${isItemStarred ? "fill-amber-400 text-amber-400" : "text-slate-300 dark:text-slate-600 hover:text-amber-400"}`} />
                  </button>
                  <span className="text-slate-400 dark:text-slate-500 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 text-xs transition-colors shrink-0 font-mono font-bold pr-0.5">
                    +
                  </span>
                </div>
              );
            })}
          </div>

          {filteredItems.length === 0 && (
            <div className="py-8 text-center text-slate-500 text-xs">
              {t("sidebar.noElementsMatch")} "{searchQuery}".
            </div>
          )}
        </div>
      )}
    </div>
  );
};
