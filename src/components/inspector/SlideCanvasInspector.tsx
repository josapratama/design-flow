import React from "react";
import { Monitor } from "lucide-react";
import { useTranslation } from "../../i18n/PolyglotContext";
import { Slide, DesignElement } from "../../types";
import {
  SlideDimensionsSection,
  SlideBackgroundSection,
  SlideNotesAndTransitionSection,
  SlideGlobalColorReplaceSection,
} from "./canvas";

interface SlideCanvasInspectorProps {
  activeSlide: Slide;
  onUpdateSlide: (slideId: string, updates: Partial<Slide>) => void;
  onUpdateSlideElements?: (slideId: string, elements: DesignElement[]) => void;
  onApplySlideTheme?: (theme: {
    background: string;
    primaryAccent: string;
    cardFill: string;
    textColor: string;
  }) => void;
  onInvertSlideTheme?: () => void;
  onReplaceColorInProject?: (fromColor: string, toColor: string) => number;
  showToast: (msg: string) => void;
}

export const SlideCanvasInspector: React.FC<SlideCanvasInspectorProps> = ({
  activeSlide,
  onUpdateSlide,
  onUpdateSlideElements,
  onApplySlideTheme,
  onInvertSlideTheme,
  onReplaceColorInProject,
  showToast,
}) => {
  const { t } = useTranslation();

  return (
    <aside className="w-72 h-full bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 flex flex-col shrink-0 select-none z-10">
      <div className="p-3 border-b border-slate-200 dark:border-slate-800 flex items-center gap-2 bg-slate-50 dark:bg-slate-950/40">
        <Monitor className="w-4 h-4 text-indigo-500 dark:text-indigo-400" />
        <span className="text-xs font-bold text-slate-800 dark:text-slate-100">
          {t("inspector.slideSettings")}
        </span>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-5 text-xs text-slate-700 dark:text-slate-300">
        {/* Slide Dimensions, Preset & Rescale */}
        <SlideDimensionsSection
          activeSlide={activeSlide}
          onUpdateSlide={onUpdateSlide}
          onUpdateSlideElements={onUpdateSlideElements}
          showToast={showToast}
        />

        {/* Slide Background, Colors, Gradients & Wallpapers */}
        <SlideBackgroundSection
          activeSlide={activeSlide}
          onUpdateSlide={onUpdateSlide}
          onUpdateSlideElements={onUpdateSlideElements}
          onApplySlideTheme={onApplySlideTheme}
          onInvertSlideTheme={onInvertSlideTheme}
          showToast={showToast}
        />

        {/* Speaker Notes & Presentation Transitions */}
        <SlideNotesAndTransitionSection
          activeSlide={activeSlide}
          onUpdateSlide={onUpdateSlide}
        />

        {/* Global Color Replace across Project */}
        <SlideGlobalColorReplaceSection
          activeSlide={activeSlide}
          onReplaceColorInProject={onReplaceColorInProject}
          showToast={showToast}
        />
      </div>
    </aside>
  );
};
