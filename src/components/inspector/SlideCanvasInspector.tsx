import React from "react";
import { Monitor } from "lucide-react";
import { useTranslation } from "../../i18n/PolyglotContext";
import {
  SlideDimensionsSection,
  SlideBackgroundSection,
  SlideNotesAndTransitionSection,
  SlideGlobalColorReplaceSection,
  SlideGlobalFontSection,
  SlideNumberSection,
  SlideLayoutLinterSection,
} from "./canvas";
import { Slide, DesignElement, DesignProject } from "../../types";

interface SlideCanvasInspectorProps {
  project?: DesignProject;
  activeSlide: Slide;
  slides?: Slide[];
  onUpdateSlide: (slideId: string, updates: Partial<Slide>) => void;
  onUpdateSlideElements?: (slideId: string, elements: DesignElement[]) => void;
  onApplySlideTheme?: (theme: {
    background: string;
    primaryAccent: string;
    cardFill: string;
    textColor: string;
  }) => void;
  onApplyThemeToAllSlides?: (theme: {
    background: string;
    primaryAccent: string;
    cardFill: string;
    textColor: string;
  }) => void;
  onApplyFontToActiveSlide?: (fontFamily: string) => void;
  onApplyFontToAllSlides?: (fontFamily: string) => void;
  onApplyFontPairingToActiveSlide?: (headingFont: string, bodyFont: string) => void;
  onApplyFontPairingToAllSlides?: (headingFont: string, bodyFont: string) => void;
  onUpdateSlideNumberSettings?: (
    settings: Partial<
      Pick<
        DesignProject,
        | "showSlideNumbers"
        | "slideNumberFormat"
        | "slideNumberPosition"
        | "skipCoverSlideNumber"
      >
    >,
  ) => void;
  onAutoFixActiveSlide?: () => number;
  onAutoFixAllSlides?: () => number;
  onInvertSlideTheme?: () => void;
  onHarmonizeContrastAllSlides?: () => number;
  onReplaceColorInProject?: (fromColor: string, toColor: string) => number;
  showToast: (msg: string) => void;
}

export const SlideCanvasInspector: React.FC<SlideCanvasInspectorProps> = ({
  project,
  activeSlide,
  slides,
  onUpdateSlide,
  onUpdateSlideElements,
  onApplySlideTheme,
  onApplyThemeToAllSlides,
  onApplyFontToActiveSlide,
  onApplyFontToAllSlides,
  onApplyFontPairingToActiveSlide,
  onApplyFontPairingToAllSlides,
  onUpdateSlideNumberSettings,
  onAutoFixActiveSlide,
  onAutoFixAllSlides,
  onInvertSlideTheme,
  onHarmonizeContrastAllSlides,
  onReplaceColorInProject,
  showToast,
}) => {
  const { t } = useTranslation();

  const handleApplyToAllSlides = (updates: Partial<Slide>) => {
    if (slides && slides.length > 0) {
      slides.forEach((s) => onUpdateSlide(s.id, updates));
      showToast(`✓ Transisi slide berhasil diterapkan ke seluruh ${slides.length} slide`);
    } else {
      onUpdateSlide(activeSlide.id, updates);
    }
  };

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
          onHarmonizeContrastAllSlides={onHarmonizeContrastAllSlides}
          showToast={showToast}
        />

        {/* Speaker Notes & Presentation Transitions */}
        <SlideNotesAndTransitionSection
          activeSlide={activeSlide}
          onUpdateSlide={onUpdateSlide}
          onApplyToAllSlides={handleApplyToAllSlides}
          onUpdateSlideElements={onUpdateSlideElements}
        />

        {/* Global Color Replace across Project */}
        <SlideGlobalColorReplaceSection
          activeSlide={activeSlide}
          slides={slides}
          onApplySlideTheme={onApplySlideTheme}
          onApplyThemeToAllSlides={onApplyThemeToAllSlides}
          onReplaceColorInProject={onReplaceColorInProject}
          showToast={showToast}
        />

        {/* Global Font Family Switcher across Project */}
        <SlideGlobalFontSection
          slides={slides}
          onApplyFontToActiveSlide={onApplyFontToActiveSlide}
          onApplyFontToAllSlides={onApplyFontToAllSlides}
          onApplyFontPairingToActiveSlide={onApplyFontPairingToActiveSlide}
          onApplyFontPairingToAllSlides={onApplyFontPairingToAllSlides}
          showToast={showToast}
        />

        {/* Dynamic Auto Slide Numbering */}
        {project && (
          <SlideNumberSection
            project={project}
            currentSlideIndex={slides ? slides.findIndex((s) => s.id === activeSlide.id) : 0}
            totalSlides={slides?.length || 1}
            onUpdateSlideNumberSettings={onUpdateSlideNumberSettings}
            showToast={showToast}
          />
        )}

        {/* Smart Layout Linter & Auto-Fix */}
        <SlideLayoutLinterSection
          activeSlide={activeSlide}
          slides={slides}
          onAutoFixActiveSlide={onAutoFixActiveSlide}
          onAutoFixAllSlides={onAutoFixAllSlides}
          showToast={showToast}
        />
      </div>
    </aside>
  );
};
