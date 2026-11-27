import React, { useState } from "react";
import { Layers, Puzzle, Image } from "lucide-react";
import { DesignElement, DesignMode, Slide } from "../types";
import { SidebarElementsTab } from "./sidebar/SidebarElementsTab";
import { SidebarComponentsTab } from "./sidebar/SidebarComponentsTab";
import { SidebarAssetsTab } from "./sidebar/SidebarAssetsTab";

interface SidebarPaletteProps {
  mode: DesignMode;
  activeSlide: Slide;
  selectedElementIds: string[];
  onSelectElement: (elementId: string, multiSelect: boolean) => void;
  onSelectMultipleElements?: (elementIds: string[]) => void;
  onToggleLock: (elementId: string) => void;
  onToggleHide: (elementId: string) => void;
  onDeleteElement: (elementId: string) => void;
  onReorderElement: (
    direction: "front" | "back" | "up" | "down",
    elementId?: string,
  ) => void;
  onGroupSelected?: () => void;
  onUngroupSelected?: () => void;
  onUngroupGroup?: (groupId: string) => void;
  onUngroupElement?: (elementId: string) => void;
  onAddElement: (element: DesignElement) => void;
  onAddElements: (elements: DesignElement[]) => void;
}

export const SidebarPalette: React.FC<SidebarPaletteProps> = ({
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
  onAddElement,
  onAddElements,
}) => {
  const [activeTab, setActiveTab] = useState<
    "elements" | "components" | "assets"
  >("elements");

  const tabs = [
    {
      id: "elements",
      label: "Elemen",
      icon: Layers,
      hint: "Teks, bentuk, dekorasi",
    },
    {
      id: "components",
      label: "Komponen",
      icon: Puzzle,
      hint: "UI Kit, grafik, interaktif",
    },
    {
      id: "assets",
      label: "Aset",
      icon: Image,
      hint: "Media, foto, layer panel",
      badge: activeSlide.elements.length,
    },
  ] as const;

  return (
    <aside className="w-80 bg-white dark:bg-slate-950 border-r border-slate-200 dark:border-slate-800 flex flex-col shrink-0 select-none z-20 transition-colors">
      {/* 3-tab switcher */}
      <div className="grid grid-cols-3 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 p-1.5 gap-1">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              title={tab.hint}
              className={`flex flex-col items-center justify-center py-2 px-1 rounded-lg transition-all relative ${
                isActive
                  ? "bg-indigo-600 text-white shadow-sm font-bold"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-200/60 dark:hover:bg-slate-800/60"
              }`}
            >
              <tab.icon className="w-4 h-4 mb-1" />
              <span className="text-[10px] leading-tight font-semibold">
                {tab.label}
              </span>
              {"badge" in tab &&
                typeof tab.badge === "number" &&
                tab.badge > 0 && (
                  <span className="absolute top-1 right-1.5 min-w-[16px] h-4 rounded-full bg-indigo-400 text-white text-[9px] font-bold flex items-center justify-center px-1">
                    {tab.badge > 99 ? "99+" : tab.badge}
                  </span>
                )}
            </button>
          );
        })}
      </div>

      {/* Tab Contents */}
      <div className="flex-1 overflow-y-auto p-3 space-y-4 text-xs">
        {activeTab === "elements" && (
          <SidebarElementsTab
            onAddElement={onAddElement}
            onAddElements={onAddElements}
          />
        )}
        {activeTab === "components" && (
          <SidebarComponentsTab onAddElement={onAddElement} />
        )}
        {activeTab === "assets" && (
          <SidebarAssetsTab
            onAddElement={onAddElement}
            activeSlide={activeSlide}
            selectedElementIds={selectedElementIds}
            onSelectElement={onSelectElement}
            onSelectMultipleElements={onSelectMultipleElements}
            onToggleLock={onToggleLock}
            onToggleHide={onToggleHide}
            onDeleteElement={onDeleteElement}
            onReorderElement={onReorderElement}
            onGroupSelected={onGroupSelected}
            onUngroupSelected={onUngroupSelected}
            onUngroupGroup={onUngroupGroup}
            onUngroupElement={onUngroupElement}
          />
        )}
      </div>
    </aside>
  );
};
