import React, { useState, useMemo } from "react";
import { Search } from "lucide-react";
import { useTranslation } from "../../i18n/PolyglotContext";
import { DesignElement } from "../../types";
import { createBaseElement } from "./sidebarUtils";
import {
  Category,
  CATEGORIES,
  ComponentDef,
  getAllComponents,
} from "./catalog";

interface SidebarComponentsTabProps {
  onAddElement: (element: DesignElement) => void;
}

export const SidebarComponentsTab: React.FC<SidebarComponentsTabProps> = ({
  onAddElement,
}) => {
  const { t } = useTranslation();
  const [cat, setCat] = useState<Category>("all");
  const [q, setQ] = useState("");
  const [hoveredComp, setHoveredComp] = useState<ComponentDef | null>(null);
  const add = (el: DesignElement) => onAddElement(el);
  const base = createBaseElement;

  const components: ComponentDef[] = useMemo(() => {
    return getAllComponents(add, base);
  }, [onAddElement]);

  const filtered = useMemo(() => {
    const list = components.filter((c) => {
      if (cat === "interactive") {
        return Boolean(c.isInteractive || c.cat === "interactive");
      }
      if (cat !== "all" && c.cat !== cat) return false;
      if (!q.trim()) return true;
      const lq = q.toLowerCase();
      return (
        c.name.toLowerCase().includes(lq) ||
        c.desc.toLowerCase().includes(lq) ||
        c.cat.toLowerCase().includes(lq)
      );
    });

    // Featured First: When 'all' and no search query, put interactive components at the very top!
    if (cat === "all" && !q.trim()) {
      return [...list].sort((a, b) => {
        const aInter = a.isInteractive ? 1 : 0;
        const bInter = b.isInteractive ? 1 : 0;
        return bInter - aInter;
      });
    }

    return list;
  }, [components, cat, q]);

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
          {t("sidebar.componentsTitle") || "Komponen & Blok"}
        </span>
        <span className="text-[10px] text-indigo-600 dark:text-indigo-400 font-mono font-bold">
          {filtered.length} {t("sidebar.componentsCount") || "komponen"}
        </span>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
        <input
          type="text"
          placeholder={t("sidebar.searchComponentsPlaceholder") || "Cari komponen..."}
          value={q}
          onChange={(e) => setQ(e.target.value)}
          className="w-full bg-slate-100 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-lg pl-8 pr-7 py-1.5 text-xs text-slate-900 dark:text-slate-100 outline-none focus:border-indigo-500 placeholder-slate-400 dark:placeholder-slate-500 transition-colors"
        />
        {q && (
          <button
            onClick={() => setQ("")}
            className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-white text-sm"
          >
            ×
          </button>
        )}
      </div>

      {/* Category scroll pills */}
      <div className="flex items-center gap-1 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {CATEGORIES.map((c) => (
          <button
            key={c.id}
            onClick={() => setCat(c.id)}
            className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-semibold transition-all shrink-0 ${cat === c.id
              ? "bg-indigo-600 text-white shadow-xs"
              : "bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-slate-700/80"
              }`}
          >
            <span className="text-[9px]">{c.emoji}</span>
            <span>{c.label}</span>
          </button>
        ))}
      </div>

      {/* Grid 3-column with clean responsive theme styling */}
      <div className="grid grid-cols-3 gap-1.5 pb-2">
        {filtered.map((comp) => (
          <button
            key={`${comp.cat}-${comp.id}`}
            onClick={comp.action}
            onMouseEnter={() => setHoveredComp(comp)}
            onMouseLeave={() => setHoveredComp(null)}
            title={comp.desc}
            className={`p-2 rounded-xl flex flex-col items-center gap-1.5 transition-all text-center group active:scale-95 shadow-2xs relative ${
              comp.isInteractive
                ? "bg-indigo-50/50 dark:bg-indigo-950/20 hover:bg-indigo-100/70 dark:hover:bg-indigo-900/40 border border-indigo-200 dark:border-indigo-800/60 hover:border-indigo-400"
                : "bg-slate-50 dark:bg-slate-900/60 hover:bg-indigo-50/70 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 hover:border-indigo-400 dark:hover:border-indigo-500/60"
            }`}
          >
            {/* Interactive Badge Indicator */}
            {comp.isInteractive && (
              <span
                className="absolute -top-1 -right-1 px-1 py-0.2 rounded-full bg-gradient-to-r from-amber-400 to-indigo-500 text-white font-extrabold text-[8px] shadow-xs flex items-center justify-center leading-tight ring-1 ring-white dark:ring-slate-900"
                title="Komponen Interaktif Real-Time"
              >
                ⚡
              </span>
            )}
            <div
              className={`p-1.5 rounded-lg bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/60 group-hover:border-indigo-500/40 group-hover:bg-indigo-50 dark:group-hover:bg-indigo-950/30 transition-colors shadow-2xs ${comp.color}`}
            >
              <comp.icon className="w-3.5 h-3.5" />
            </div>
            <div className="font-semibold text-slate-700 dark:text-slate-200 text-[10px] leading-tight truncate w-full">
              {comp.name}
            </div>
          </button>
        ))}
        {filtered.length === 0 && (
          <div className="col-span-3 py-8 text-center text-slate-500 text-xs">
            {t("sidebar.noResultsFor")} "<span className="text-slate-300">{q}</span>"
          </div>
        )}
      </div>

      {/* Live Component Info / Hover Preview Footer Bar */}
      {hoveredComp && (
        <div className="sticky bottom-0 left-0 right-0 p-2.5 rounded-xl bg-slate-900/95 border border-indigo-500/40 text-slate-100 shadow-xl backdrop-blur-md animate-in fade-in slide-in-from-bottom-2 duration-150 z-20 mt-1">
          <div className="flex items-center justify-between gap-2 mb-1">
            <span className="font-bold text-xs text-white truncate flex items-center gap-1.5">
              <hoveredComp.icon className={`w-3.5 h-3.5 ${hoveredComp.color}`} />
              <span>{hoveredComp.name}</span>
            </span>
            {hoveredComp.isInteractive && (
              <span className="px-1.5 py-0.2 rounded-full text-[8.5px] font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 shrink-0">
                ⚡ Interaktif
              </span>
            )}
          </div>
          <p className="text-[11px] text-slate-300 leading-snug line-clamp-2">
            {hoveredComp.desc}
          </p>
          <div className="mt-1.5 pt-1 border-t border-slate-800 flex items-center justify-between text-[10px] text-slate-400">
            <span>Kategori: <strong className="capitalize text-slate-300">{hoveredComp.cat}</strong></span>
            <span className="text-indigo-400 font-semibold">Klik untuk pasang +</span>
          </div>
        </div>
      )}
    </div>
  );
};
