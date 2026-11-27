import React, { useState } from 'react';
import { Image, Layers } from 'lucide-react';
import { DesignElement, Slide } from '../../types';
import { SidebarMediaTab } from './SidebarMediaTab';
import { SidebarLayersTab } from './SidebarLayersTab';

interface SidebarAssetsTabProps {
  onAddElement: (element: DesignElement) => void;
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

export const SidebarAssetsTab: React.FC<SidebarAssetsTabProps> = ({
  onAddElement,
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
  const [section, setSection] = useState<'media' | 'layers'>('media');

  return (
    <div className="space-y-3">
      {/* Sub-nav */}
      <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-900 p-0.5 rounded-lg border border-slate-200 dark:border-slate-800">
        <button
          onClick={() => setSection('media')}
          className={`flex-1 py-1 rounded text-[10px] font-semibold transition-colors flex items-center justify-center gap-1 ${
            section === 'media' ? 'bg-indigo-600 text-white shadow-xs' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <Image className="w-3 h-3" />
          <span>Media</span>
        </button>
        <button
          onClick={() => setSection('layers')}
          className={`flex-1 py-1 rounded text-[10px] font-semibold transition-colors flex items-center justify-center gap-1.5 relative ${
            section === 'layers' ? 'bg-indigo-600 text-white shadow-xs' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <Layers className="w-3 h-3" />
          <span>Layer</span>
          {activeSlide.elements.length > 0 && (
            <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-indigo-500 text-white text-[9px] font-bold flex items-center justify-center">
              {activeSlide.elements.length > 9 ? '9+' : activeSlide.elements.length}
            </span>
          )}
        </button>
      </div>

      {section === 'media' && <SidebarMediaTab onAddElement={onAddElement} />}
      {section === 'layers' && (
        <SidebarLayersTab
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
  );
};
