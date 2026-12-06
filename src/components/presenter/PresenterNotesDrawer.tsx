import React, { useState } from 'react';
import { useTranslation } from '../../i18n/PolyglotContext';
import { Slide } from '../../types';
import {
  Tv,
  FileDown,
  X,
  Play,
  Pause,
  ChevronRight,
  Eye,
  FileEdit,
  Printer,
  FlipHorizontal2,
} from 'lucide-react';
import { ElementRenderer } from '../ElementRenderer';
import { getSlideBackground } from '../../utils/slideStyle';

interface PresenterNotesDrawerProps {
  showNotes: boolean;
  setShowNotes: (show: boolean) => void;
  currentSlide: Slide;
  currentIndex: number;
  slides: Slide[];
  speechEstimateBadge: string | null;
  setIsPodiumMode: (mode: boolean) => void;
  downloadSpeakerNotes: () => void;
  onPrintHandout?: () => void;
  isTeleprompterRunning: boolean;
  setIsTeleprompterRunning: (running: boolean) => void;
  teleprompterSpeed: number;
  setTeleprompterSpeed: React.Dispatch<React.SetStateAction<number>>;
  notesFontSize: 'sm' | 'base' | 'lg' | 'xl';
  setNotesFontSize: React.Dispatch<React.SetStateAction<'sm' | 'base' | 'lg' | 'xl'>>;
  notesTextareaRef: React.RefObject<HTMLTextAreaElement | null>;
  onUpdateSlideNotes?: (slideId: string, notes: string) => void;
  goToNext: () => void;
  presenterTheme?: 'dark' | 'light';
  slideSecondsElapsed?: number;
}

export const PresenterNotesDrawer: React.FC<PresenterNotesDrawerProps> = ({
  showNotes,
  setShowNotes,
  currentSlide,
  currentIndex,
  slides,
  speechEstimateBadge,
  setIsPodiumMode,
  downloadSpeakerNotes,
  onPrintHandout,
  isTeleprompterRunning,
  setIsTeleprompterRunning,
  teleprompterSpeed,
  setTeleprompterSpeed,
  notesFontSize,
  setNotesFontSize,
  notesTextareaRef,
  onUpdateSlideNotes,
  goToNext,
  presenterTheme = 'dark',
  slideSecondsElapsed = 0,
}) => {
  const { t } = useTranslation();
  const [isMarkdownPreview, setIsMarkdownPreview] = useState(false);
  const [isMirrorMode, setIsMirrorMode] = useState(false);
  const isLight = presenterTheme === 'light';
  if (!showNotes) return null;

  const noteWords = (currentSlide.notes || '').trim().split(/\s+/).filter(Boolean).length;
  const targetSlideSeconds = Math.max(30, Math.round((noteWords / 130) * 60) + (noteWords > 0 ? 10 : 30));
  const currentSlideSec = slideSecondsElapsed ?? 0;
  const slideProgressPercent = Math.min(100, Math.round((currentSlideSec / targetSlideSeconds) * 100));
  const isOvertime = currentSlideSec > targetSlideSeconds;
  const isWarning = !isOvertime && currentSlideSec >= targetSlideSeconds * 0.8;
  const overtimeDelta = currentSlideSec - targetSlideSeconds;

  return (
    <>
      {/* Backdrop on extra-small mobile screen */}
      <div
        onClick={() => setShowNotes(false)}
        className="fixed inset-0 bg-black/60 z-30 sm:hidden animate-in fade-in"
      />
      <aside className={`w-80 sm:w-88 border-l backdrop-blur-xl p-4 sm:p-5 flex flex-col justify-between shrink-0 fixed sm:static right-0 top-14 sm:top-0 bottom-0 z-30 sm:z-10 shadow-2xl sm:shadow-none animate-in slide-in-from-right duration-150 h-full overflow-y-auto overflow-x-hidden ${
        presenterTheme === 'light'
          ? 'bg-white/95 border-slate-200 text-slate-900'
          : 'bg-slate-900/95 border-slate-800/80 text-slate-100'
      }`}>
        <div className="space-y-3.5">
          {/* Header Baris 1: Meta Tag & Tombol Aksi */}
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 min-w-0">
              <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-400 shrink-0">
                {t("presenter.speakerNotes")}
              </span>
              {speechEstimateBadge && (
                <span
                  className={`text-[10px] font-mono font-semibold px-1.5 py-0.5 rounded border truncate ${
                    isLight
                      ? 'bg-amber-100 text-amber-800 border-amber-300'
                      : 'bg-amber-500/15 text-amber-300 border-amber-500/30'
                  }`}
                >
                  {speechEstimateBadge}
                </span>
              )}
            </div>

            <div className="flex items-center gap-1 shrink-0">
              <button
                onClick={downloadSpeakerNotes}
                title={t("presenter.downloadNotesTooltip")}
                className={`p-1.5 rounded-lg text-xs flex items-center transition-colors border shadow-xs ${
                  isLight
                    ? 'hover:bg-slate-100 text-slate-500 hover:text-indigo-600 border-slate-200'
                    : 'hover:bg-slate-800/80 text-slate-400 hover:text-indigo-300 border-slate-800/80'
                }`}
              >
                <FileDown className="w-3.5 h-3.5 text-indigo-500" />
              </button>
              {onPrintHandout && (
                <button
                  type="button"
                  onClick={onPrintHandout}
                  title={t("presenter.printHandoutTooltip")}
                  className={`p-1.5 rounded-lg text-xs flex items-center transition-colors border shadow-xs ${
                    isLight
                      ? 'hover:bg-slate-100 text-slate-500 hover:text-indigo-600 border-slate-200'
                      : 'hover:bg-slate-800/80 text-slate-400 hover:text-indigo-300 border-slate-800/80'
                  }`}
                >
                  <Printer className="w-3.5 h-3.5 text-indigo-500" />
                </button>
              )}
              <button
                onClick={() => setShowNotes(false)}
                title={t("presenter.closeNotes")}
                className={`p-1.5 rounded-lg transition-colors ${
                  isLight ? 'hover:bg-slate-100 text-slate-500 hover:text-slate-800' : 'hover:bg-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Header Baris 2: Judul Slide Aktif */}
          <div>
            <h4 className={`text-sm font-bold truncate ${isLight ? 'text-slate-900' : 'text-white'}`}>
              {currentSlide.title}
            </h4>
          </div>

          {/* Per-Slide Pacing Target Bar */}
          <div className={`p-2.5 rounded-xl border space-y-1.5 shadow-xs ${
            isLight ? 'bg-slate-100/90 border-slate-200' : 'bg-slate-950/80 border-slate-800'
          }`}>
            <div className="flex items-center justify-between text-[10.5px]">
              <span className={`font-semibold flex items-center gap-1.5 ${isLight ? 'text-slate-700' : 'text-slate-300'}`}>
                <span className={`w-2 h-2 rounded-full ${
                  isOvertime ? 'bg-rose-500 animate-ping' : isWarning ? 'bg-amber-400' : 'bg-emerald-400'
                }`} />
                {t("presenter.targetCurrentSlide", { sec: targetSlideSeconds, words: noteWords })}
              </span>
              <span className={`font-mono text-[10px] font-bold px-1.5 py-0.5 rounded ${
                isOvertime
                  ? isLight ? 'bg-rose-100 text-rose-700 border border-rose-200' : 'bg-rose-950/80 text-rose-300 border border-rose-800'
                  : isWarning
                  ? isLight ? 'bg-amber-100 text-amber-800 border border-amber-200' : 'bg-amber-950/80 text-amber-300 border border-amber-800'
                  : isLight ? 'bg-emerald-100 text-emerald-800 border border-emerald-200' : 'bg-emerald-950/80 text-emerald-300 border border-emerald-800'
              }`}>
                {isOvertime
                  ? t("presenter.overtimeDelta", { sec: overtimeDelta })
                  : isWarning
                  ? t("presenter.nearLimit")
                  : `${currentSlideSec}s / ${targetSlideSeconds}s`}
              </span>
            </div>
            <div className={`w-full h-1.5 rounded-full overflow-hidden ${isLight ? 'bg-slate-200' : 'bg-slate-800/90'}`}>
              <div
                className={`h-full transition-all duration-300 ease-out rounded-full ${
                  isOvertime ? 'bg-rose-500' : isWarning ? 'bg-amber-400' : 'bg-emerald-500'
                }`}
                style={{ width: `${slideProgressPercent}%` }}
              />
            </div>
          </div>

          {/* Live Editable Textarea */}
          <div className="space-y-1">
            <div className={`text-[10px] flex items-center justify-between ${isLight ? 'text-slate-600' : 'text-slate-500'}`}>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => setIsTeleprompterRunning(!isTeleprompterRunning)}
                  title={isTeleprompterRunning ? t("presenter.pauseTeleprompter") : t("presenter.startTeleprompter")}
                  className={`px-2 py-0.5 rounded text-[10px] font-semibold flex items-center gap-1 transition-colors ${
                    isTeleprompterRunning
                      ? 'bg-emerald-600 text-white animate-pulse'
                      : isLight
                      ? 'bg-slate-100 border border-slate-200 text-slate-700 hover:text-slate-900 hover:border-slate-300'
                      : 'bg-slate-950 border border-slate-800 text-slate-300 hover:text-white hover:border-slate-700'
                  }`}
                >
                  {isTeleprompterRunning ? <Pause className="w-3 h-3 text-white" /> : <Play className="w-3 h-3 text-emerald-500" />}
                  <span>{isTeleprompterRunning ? t("presenter.pause") : t("presenter.autoScroll")}</span>
                </button>
                {isTeleprompterRunning && (
                  <button
                    onClick={() => setTeleprompterSpeed(s => (s === 1 ? 2 : s === 2 ? 3 : 1))}
                    title={t("presenter.teleprompterSpeedTooltip")}
                    className={`px-1.5 py-0.5 rounded text-[9px] font-mono font-bold ${
                      isLight
                        ? 'bg-slate-100 border border-slate-200 text-indigo-700 hover:bg-slate-200'
                        : 'bg-slate-950 border border-slate-800 text-indigo-300 hover:bg-slate-800'
                    }`}
                  >
                    {teleprompterSpeed}x
                  </button>
                )}
                {/* Markdown View Toggle */}
                <button
                  type="button"
                  onClick={() => setIsMarkdownPreview(prev => !prev)}
                  title={isMarkdownPreview ? t("presenter.switchEditMode") : t("presenter.switchFormatMode")}
                  className={`px-1.5 py-0.5 rounded text-[10px] font-semibold flex items-center gap-1 transition-colors ${
                    isMarkdownPreview
                      ? 'bg-indigo-600 text-white shadow-xs'
                      : isLight
                      ? 'bg-slate-100 border border-slate-200 text-slate-700 hover:text-slate-900 hover:border-slate-300'
                      : 'bg-slate-950 border border-slate-800 text-slate-300 hover:text-white hover:border-slate-700'
                  }`}
                >
                  {isMarkdownPreview ? <FileEdit className="w-3 h-3" /> : <Eye className="w-3 h-3 text-indigo-500" />}
                  <span>{isMarkdownPreview ? t("common.edit") : t("presenter.format")}</span>
                </button>
                {/* Teleprompter Horizontal Mirror Toggle */}
                <button
                  type="button"
                  onClick={() => setIsMirrorMode(prev => !prev)}
                  title="Mode Cermin Teleprompter (Flip Horizontal)"
                  className={`px-1.5 py-0.5 rounded text-[10px] font-semibold flex items-center gap-1 transition-colors ${
                    isMirrorMode
                      ? 'bg-amber-500 text-slate-950 font-bold shadow-xs'
                      : isLight
                      ? 'bg-slate-100 border border-slate-200 text-slate-700 hover:text-slate-900 hover:border-slate-300'
                      : 'bg-slate-950 border border-slate-800 text-slate-300 hover:text-white hover:border-slate-700'
                  }`}
                >
                  <FlipHorizontal2 className="w-3 h-3" />
                  <span>Mirror</span>
                </button>
              </div>
              <div className={`flex items-center gap-1 rounded px-1.5 py-0.5 border ${
                isLight ? 'bg-slate-100 border-slate-200 text-slate-700' : 'bg-slate-950 border-slate-800'
              }`}>
                <button
                  onClick={() => {
                    if (notesFontSize === 'xl') setNotesFontSize('lg');
                    else if (notesFontSize === 'lg') setNotesFontSize('base');
                    else if (notesFontSize === 'base') setNotesFontSize('sm');
                  }}
                  title={t("presenter.decreaseFontSize")}
                  className={`text-[10px] px-0.5 ${isLight ? 'text-slate-600 hover:text-slate-900' : 'text-slate-400 hover:text-white'}`}
                >
                  A-
                </button>
                <span className={`text-[9px] font-mono uppercase ${isLight ? 'text-slate-600 font-bold' : 'text-slate-500'}`}>{notesFontSize}</span>
                <button
                  onClick={() => {
                    if (notesFontSize === 'sm') setNotesFontSize('base');
                    else if (notesFontSize === 'base') setNotesFontSize('lg');
                    else if (notesFontSize === 'lg') setNotesFontSize('xl');
                  }}
                  title={t("presenter.increaseFontSize")}
                  className={`text-[10px] px-0.5 font-bold ${isLight ? 'text-slate-600 hover:text-slate-900' : 'text-slate-400 hover:text-white'}`}
                >
                  A+
                </button>
              </div>
            </div>

            {isMarkdownPreview ? (
              <div
                ref={notesTextareaRef as any}
                className={`w-full border rounded-xl p-3 leading-relaxed min-h-[170px] max-h-[280px] overflow-y-auto font-sans select-text transition-colors ${
                  presenterTheme === 'light'
                    ? 'bg-slate-50 border-slate-200 text-slate-900'
                    : 'bg-slate-950 border-slate-800 text-slate-200'
                } ${
                  notesFontSize === 'sm'
                    ? 'text-xs'
                    : notesFontSize === 'base'
                    ? 'text-sm'
                    : notesFontSize === 'lg'
                    ? 'text-base'
                    : 'text-lg font-medium'
                } ${isMirrorMode ? 'scale-x-[-1]' : ''}`}
              >
                {renderMarkdownNotes(currentSlide.notes || '', t("presenter.noNotesForSlide"))}
              </div>
            ) : (
              <textarea
                ref={notesTextareaRef}
                value={currentSlide.notes || ''}
                onChange={e => onUpdateSlideNotes?.(currentSlide.id, e.target.value)}
                placeholder={t("presenter.notesPlaceholder")}
                className={`w-full border focus:border-indigo-500 rounded-xl p-3 outline-none leading-relaxed min-h-[170px] resize-none font-sans transition-colors ${
                  presenterTheme === 'light'
                    ? 'bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400'
                    : 'bg-slate-950 border-slate-800 text-slate-200 placeholder-slate-500'
                } ${
                  notesFontSize === 'sm'
                    ? 'text-xs'
                    : notesFontSize === 'base'
                    ? 'text-sm'
                    : notesFontSize === 'lg'
                    ? 'text-base'
                    : 'text-lg font-medium'
                } ${isMirrorMode ? 'scale-x-[-1]' : ''}`}
              />
            )}
          </div>
        </div>

        {/* Next Slide Preview thumbnail (Interactive Mini Canvas Preview) */}
        {currentIndex < slides.length - 1 && (() => {
          const nextSlide = slides[currentIndex + 1];
          const slideW = nextSlide.width || 1920;
          const slideH = nextSlide.height || 1080;
          const targetBoxW = 270;
          const targetBoxH = 96;
          const scale = Math.min(targetBoxW / slideW, targetBoxH / slideH);
          const scaledW = Math.round(slideW * scale);
          const scaledH = Math.round(slideH * scale);

          return (
            <div className={`pt-3 border-t space-y-1.5 shrink-0 ${
              presenterTheme === 'light' ? 'border-slate-200' : 'border-slate-800'
            }`}>
              <div className="flex items-center justify-between text-[10px]">
                <span className={`font-semibold uppercase tracking-wider ${
                  presenterTheme === 'light' ? 'text-slate-500' : 'text-slate-400'
                }`}>
                  {t("presenter.nextSlide")} ({currentIndex + 2}/{slides.length})
                </span>
                <span className="text-indigo-500 dark:text-indigo-400 font-mono text-[9px]">{t("presenter.clickToAdvance")} →</span>
              </div>
              <button
                onClick={goToNext}
                title={t("presenter.advanceTooltip")}
                className={`w-full text-left group rounded-xl p-2.5 transition-all border shadow-xs ${
                  presenterTheme === 'light'
                    ? 'bg-slate-50 hover:bg-slate-100 border-slate-200 hover:border-indigo-400 text-slate-900 shadow-slate-200/50'
                    : 'bg-slate-950/80 hover:bg-slate-950 border-slate-800 hover:border-indigo-500/70 text-white shadow-black/40'
                }`}
              >
                {/* Visual scaled miniature */}
                <div className={`w-full h-24 rounded-lg border overflow-hidden relative mb-2 flex items-center justify-center ${
                  presenterTheme === 'light'
                    ? 'bg-slate-100 border-slate-200'
                    : 'bg-slate-950 border-slate-800/80'
                }`}>
                  <div
                    style={{
                      width: `${scaledW}px`,
                      height: `${scaledH}px`,
                      position: 'relative',
                      overflow: 'hidden',
                      borderRadius: '4px',
                      boxShadow: '0 2px 8px rgba(0, 0, 0, 0.35)',
                    }}
                    className="shrink-0"
                  >
                    <div
                      style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: `${slideW}px`,
                        height: `${slideH}px`,
                        background: getSlideBackground(nextSlide),
                        transform: `scale(${scale})`,
                        transformOrigin: 'top left',
                      }}
                      className="pointer-events-none select-none"
                    >
                      {nextSlide.elements.map(el => {
                        if (el.hidden) return null;
                        return (
                          <div
                            key={el.id}
                            className="absolute"
                            style={{
                              left: `${el.x}px`,
                              top: `${el.y}px`,
                              width: `${el.width}px`,
                              height: `${el.height}px`,
                              zIndex: el.zIndex,
                              transform: [
                                el.rotation ? `rotate(${el.rotation}deg)` : '',
                                el.flipX ? 'scaleX(-1)' : '',
                                el.flipY ? 'scaleY(-1)' : '',
                              ].filter(Boolean).join(' ') || undefined,
                              opacity: el.opacity !== undefined ? el.opacity : 1,
                            }}
                          >
                            <ElementRenderer element={el} isSelected={false} isThumbnail={true} />
                          </div>
                        );
                      })}
                    </div>
                  </div>
                  <div className="absolute inset-0 bg-transparent group-hover:bg-indigo-500/5 transition-colors pointer-events-none" />
                </div>

                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className={`truncate pr-1 ${
                    presenterTheme === 'light' ? 'text-slate-800 group-hover:text-indigo-600' : 'text-slate-200 group-hover:text-white'
                  }`}>{nextSlide.title}</span>
                  <ChevronRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-indigo-500 shrink-0 group-hover:translate-x-0.5 transition-transform" />
                </div>
                {nextSlide.notes && nextSlide.notes.trim() && (
                  <p className={`text-[10px] font-mono italic truncate mt-0.5 line-clamp-1 ${
                    presenterTheme === 'light' ? 'text-slate-500' : 'text-slate-400'
                  }`}>
                    "{nextSlide.notes.trim()}"
                  </p>
                )}
              </button>
            </div>
          );
        })()}
      </aside>
    </>
  );
};

/**
 * Parses markdown notes into styled JSX elements for presentation readability.
 */
function renderMarkdownNotes(raw: string, emptyPlaceholder?: string) {
  if (!raw.trim()) {
    return <span className="italic text-slate-500 text-xs">{emptyPlaceholder || '(Tidak ada catatan)'}</span>;
  }
  const lines = raw.split('\n');
  return (
    <div className="space-y-1.5">
      {lines.map((line, idx) => {
        const trimmed = line.trim();
        if (!trimmed) return <div key={idx} className="h-1" />;
        if (trimmed.startsWith('# ')) {
          return (
            <h3 key={idx} className="font-bold text-indigo-400 text-sm mt-1">
              {trimmed.replace(/^#\s+/, '')}
            </h3>
          );
        }
        if (trimmed.startsWith('## ')) {
          return (
            <h4 key={idx} className="font-semibold text-emerald-400 text-xs mt-1">
              {trimmed.replace(/^##\s+/, '')}
            </h4>
          );
        }
        if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
          const bulletContent = trimmed.replace(/^[-*]\s+/, '');
          return (
            <div key={idx} className="flex items-start gap-1.5 ml-1">
              <span className="text-indigo-400 font-bold leading-relaxed shrink-0">•</span>
              <span>{formatInlineMarkdown(bulletContent)}</span>
            </div>
          );
        }
        return <p key={idx} className="leading-relaxed">{formatInlineMarkdown(trimmed)}</p>;
      })}
    </div>
  );
}

function formatInlineMarkdown(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g);
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={i} className="font-bold text-white bg-indigo-500/20 px-1 rounded">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('*') && part.endsWith('*')) {
      return (
        <em key={i} className="italic text-amber-300">
          {part.slice(1, -1)}
        </em>
      );
    }
    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code key={i} className="font-mono text-[11px] bg-slate-800 text-cyan-300 px-1 py-0.5 rounded">
          {part.slice(1, -1)}
        </code>
      );
    }
    return part;
  });
}
