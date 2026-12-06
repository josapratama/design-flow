import React, { useState } from 'react';
import { useTranslation } from '../../i18n/PolyglotContext';
import {
  Play,
  Pause,
  RotateCcw,
  CircleDot,
  Pen,
  Undo2,
  Eraser,
  Lightbulb,
  ExternalLink,
  BookOpen,
  SlidersHorizontal,
  Maximize2,
  Minimize2,
  X,
} from 'lucide-react';
import { PresenterSettingsModal } from './PresenterSettingsModal';

interface PresenterTopBarProps {
  isHidden: boolean;
  currentIndex: number;
  totalSlides: number;
  slideTitle: string;
  secondsElapsed: number;
  setSecondsElapsed: (sec: number) => void;
  targetMinutes: number;
  setTargetMinutes: (min: number) => void;
  isTimerRunning: boolean;
  setIsTimerRunning: (running: boolean) => void;
  formatTimer: (sec: number) => string;
  isAutoPlay: boolean;
  setIsAutoPlay: (auto: boolean) => void;
  autoPlayInterval: number;
  setAutoPlayInterval: (sec: number) => void;
  autoPlayRemaining: number;
  isLaserActive: boolean;
  setIsLaserActive: (active: boolean) => void;
  laserColor: string;
  setLaserColor: (color: string) => void;
  isPenActive: boolean;
  setIsPenActive: (active: boolean) => void;
  penColor: string;
  setPenColor: (color: string) => void;
  undoPenStroke: () => void;
  clearPenCanvas: () => void;
  isSpotlightActive: boolean;
  setIsSpotlightActive: (active: boolean) => void;
  openAudienceWindow: () => void;
  showNotes: boolean;
  setShowNotes: (show: boolean) => void;
  isPodiumMode: boolean;
  setIsPodiumMode: (podium: boolean) => void;
  showAudioRecorder: boolean;
  setShowAudioRecorder: (show: boolean) => void;
  isPollOpen: boolean;
  onTogglePoll: () => void;
  showPresenterOptions: boolean;
  setShowPresenterOptions: (show: boolean) => void;
  optionsMenuRef: React.RefObject<HTMLDivElement | null>;
  transitionEffect: 'fade' | 'slide' | 'slide-vertical' | 'zoom' | 'flip-cube' | 'blur-fade';
  setTransitionEffect: (effect: 'fade' | 'slide' | 'slide-vertical' | 'zoom' | 'flip-cube' | 'blur-fade') => void;
  isSoundMuted: boolean;
  toggleSound: () => void;
  blankMode: 'none' | 'black' | 'white';
  setBlankMode: React.Dispatch<React.SetStateAction<'none' | 'black' | 'white'>>;
  setShowHelpOverlay: (show: boolean) => void;
  isFullscreen: boolean;
  toggleFullscreen: () => void;
  onClose: () => void;
  presenterTheme?: 'dark' | 'light';
  togglePresenterTheme?: () => void;
  stageColor?: string;
  setStageColor?: (color: string) => void;
  onOpenRehearsalReport?: () => void;
  isWebcamActive: boolean;
  setIsWebcamActive: (active: boolean) => void;
  onOpenRemoteModal: () => void;
  isClickToReveal: boolean;
  setIsClickToReveal: (active: boolean) => void;
  qaTimer?: { active: boolean; remainingSeconds: number; label?: string } | null;
  onStartQaTimer?: (minutes: number) => void;
  onStopQaTimer?: () => void;
}

export const PresenterTopBar: React.FC<PresenterTopBarProps> = ({
  isHidden,
  currentIndex,
  totalSlides,
  slideTitle,
  secondsElapsed,
  setSecondsElapsed,
  targetMinutes,
  setTargetMinutes,
  isTimerRunning,
  setIsTimerRunning,
  formatTimer,
  isAutoPlay,
  setIsAutoPlay,
  autoPlayInterval,
  setAutoPlayInterval,
  autoPlayRemaining,
  isLaserActive,
  setIsLaserActive,
  laserColor,
  setLaserColor,
  isPenActive,
  setIsPenActive,
  penColor,
  setPenColor,
  undoPenStroke,
  clearPenCanvas,
  isSpotlightActive,
  setIsSpotlightActive,
  openAudienceWindow,
  showNotes,
  setShowNotes,
  isPodiumMode,
  setIsPodiumMode,
  showAudioRecorder,
  setShowAudioRecorder,
  isPollOpen,
  onTogglePoll,
  showPresenterOptions,
  setShowPresenterOptions,
  optionsMenuRef,
  transitionEffect,
  setTransitionEffect,
  isSoundMuted,
  toggleSound,
  blankMode,
  setBlankMode,
  setShowHelpOverlay,
  isFullscreen,
  toggleFullscreen,
  onClose,
  presenterTheme = 'dark',
  togglePresenterTheme,
  stageColor = '#070a12',
  setStageColor,
  onOpenRehearsalReport,
  isWebcamActive,
  setIsWebcamActive,
  onOpenRemoteModal,
  isClickToReveal,
  setIsClickToReveal,
  qaTimer,
  onStartQaTimer,
  onStopQaTimer,
}) => {
  const { t } = useTranslation();
  const isLight = presenterTheme === 'light';
  const [timerMode, setTimerMode] = useState<'countup' | 'countdown'>('countup');
  const [isSettingsModalOpen, setIsSettingsModalOpen] = useState(false);

  const isTimeOver = targetMinutes > 0 && secondsElapsed >= targetMinutes * 60;
  const isTimeWarning = targetMinutes > 0 && !isTimeOver && secondsElapsed >= targetMinutes * 60 * 0.8;
  const remainingSeconds = targetMinutes > 0 ? Math.max(0, targetMinutes * 60 - secondsElapsed) : 0;
  const displayedTime =
    timerMode === 'countdown' && targetMinutes > 0
      ? formatTimer(remainingSeconds)
      : formatTimer(secondsElapsed);

  const hasActiveSpecialOptions = isAutoPlay || blankMode !== 'none' || !isSoundMuted;

  return (
    <>
      <header
        className={`h-14 sm:h-15 border-b px-2.5 sm:px-5 flex items-center justify-between backdrop-blur-2xl shrink-0 z-30 transition-all duration-300 select-none shadow-md ${
          presenterTheme === 'light'
            ? 'bg-white/95 border-slate-200 text-slate-800'
            : 'bg-slate-900/95 border-slate-800/80 text-slate-100'
        } ${isHidden ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
      >
        {/* ======================================================== */}
        {/* LEFT SECTION: LIVE BADGE, SLIDE NUMBER & SLEEK TIMER     */}
        {/* ======================================================== */}
        <div className="flex items-center gap-2 sm:gap-3.5 min-w-0">
          {/* Slide Indicator Badge */}
          <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-xl shrink-0 shadow-xs border ${
            isLight
              ? 'bg-slate-100/90 border-slate-200 text-indigo-700'
              : 'bg-slate-950/80 border-slate-800/80 text-indigo-300'
          }`}>
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
            <span className={`text-xs font-mono font-bold ${isLight ? 'text-indigo-600' : 'text-indigo-300'}`}>
              {currentIndex + 1} <span className={isLight ? 'text-slate-400 font-normal' : 'text-slate-500 font-normal'}>/</span> {totalSlides}
            </span>
          </div>

          {/* Slide Title (Truncated on smaller devices) */}
          <span
            title={slideTitle}
            className={`text-xs font-medium truncate max-w-[100px] sm:max-w-[160px] md:max-w-xs hidden sm:inline ${
              isLight ? 'text-slate-700' : 'text-slate-300'
            }`}
          >
            {slideTitle}
          </span>

          {/* Minimalist Stopwatch Capsule */}
          <div
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-xs font-mono border transition-all ${
              isTimeOver
                ? isLight
                  ? 'bg-rose-50 border-rose-300 text-rose-700 ring-2 ring-rose-400/30 font-bold'
                  : 'bg-rose-950/80 border-rose-500 text-rose-200 ring-2 ring-rose-500/40 animate-pulse font-bold'
                : isTimeWarning
                ? isLight
                  ? 'bg-amber-50 border-amber-300 text-amber-800 ring-1 ring-amber-400/30 font-semibold'
                  : 'bg-amber-950/80 border-amber-500 text-amber-200 ring-1 ring-amber-500/30 font-semibold'
                : isLight
                ? 'bg-slate-100/90 border-slate-200 text-slate-800'
                : 'bg-slate-950/80 border-slate-800/80 text-slate-200'
            }`}
          >
            <button
              onClick={() => setIsTimerRunning(!isTimerRunning)}
              title={isTimerRunning ? t('presenter.pauseTimer') : t('presenter.resumeTimer')}
              className={`p-0.5 rounded transition-colors ${
                isLight ? 'text-slate-500 hover:text-slate-900' : 'text-slate-400 hover:text-white'
              }`}
            >
              {isTimerRunning ? (
                <Pause className="w-3.5 h-3.5 text-amber-500" />
              ) : (
                <Play className="w-3.5 h-3.5 text-emerald-500" />
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                if (targetMinutes > 0) {
                  setTimerMode(prev => (prev === 'countup' ? 'countdown' : 'countup'));
                }
              }}
              title={
                targetMinutes > 0
                  ? t('presenter.toggleTimerModeTooltip', {
                      mode: timerMode === 'countdown' ? t('presenter.countDown') : t('presenter.countUp'),
                    })
                  : t('presenter.stopwatch')
              }
              className={`font-bold transition-colors flex items-center gap-1 text-xs tabular-nums ${
                isLight ? 'hover:text-indigo-600 text-slate-800' : 'hover:text-indigo-300 text-slate-200'
              }`}
            >
              {timerMode === 'countdown' && targetMinutes > 0 && (
                <span className="text-[10px] text-amber-500">⏳</span>
              )}
              <span>{displayedTime}</span>
            </button>

            {targetMinutes > 0 && (
              <span
                className={`text-[10px] font-semibold px-1 py-0.2 rounded hidden sm:inline ${
                  isTimeOver
                    ? isLight ? 'bg-rose-100 text-rose-700' : 'bg-rose-500/30 text-rose-300'
                    : isTimeWarning
                    ? isLight ? 'bg-amber-100 text-amber-800' : 'bg-amber-500/20 text-amber-300'
                    : isLight ? 'text-slate-500' : 'text-slate-400'
                }`}
              >
                {isTimeOver
                  ? `/ ${t('presenter.timeOver')}`
                  : timerMode === 'countdown'
                  ? t('presenter.remainingMinutes', { min: Math.ceil(remainingSeconds / 60) })
                  : `/ ${targetMinutes}m`}
              </span>
            )}

            <button
              onClick={() => setSecondsElapsed(0)}
              title={t('presenter.resetStopwatchTooltip')}
              className={`ml-0.5 p-0.5 rounded transition-colors ${
                isLight ? 'text-slate-400 hover:text-slate-700' : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              <RotateCcw className="w-3 h-3" />
            </button>
          </div>

          {/* Auto-Play Live Countdown Badge */}
          {isAutoPlay && (
            <div
              className={`hidden lg:flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-xs font-mono border ${
                isLight
                  ? 'bg-indigo-50 border-indigo-200 text-indigo-700'
                  : 'bg-indigo-500/15 border-indigo-500/40 text-indigo-300'
              }`}
              title={t('presenter.autoPlayActiveTooltip', {
                interval: autoPlayInterval,
                remaining: autoPlayRemaining,
              })}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-ping" />
              <span>{t('presenter.autoCountdown', { sec: autoPlayRemaining })}</span>
            </div>
          )}
        </div>

        {/* ======================================================== */}
        {/* CENTER SECTION: INTERACTIVE ANNOTATION ISLAND (3 TOOLS)  */}
        {/* ======================================================== */}
        <div className={`flex items-center gap-1 p-1 rounded-2xl border shadow-inner ${
          isLight
            ? 'bg-slate-100/90 border-slate-200'
            : 'bg-slate-950/70 border-slate-800/80'
        }`}>
          {/* Laser Pointer Mode */}
          <div className="relative">
            <button
              onClick={() => {
                setIsLaserActive(!isLaserActive);
                if (!isLaserActive) setIsPenActive(false);
              }}
              title={t('presenter.laser')}
              className={`px-2.5 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${
                isLaserActive
                  ? isLight
                    ? 'bg-rose-100 border border-rose-300 text-rose-700 font-bold shadow-xs'
                    : 'bg-rose-500/20 border border-rose-500/80 text-rose-300 shadow-sm shadow-rose-500/20 font-bold'
                  : isLight
                  ? 'text-slate-600 hover:text-slate-900 hover:bg-white'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <CircleDot className="w-3.5 h-3.5" style={{ color: isLaserActive ? laserColor : undefined }} />
              <span className="hidden md:inline">{t('presenter.laser')}</span>
            </button>
            {isLaserActive && (
              <div className={`absolute top-full mt-2 left-0 rounded-xl p-1.5 shadow-2xl flex items-center gap-1.5 z-40 backdrop-blur-xl animate-in fade-in zoom-in-95 duration-100 border ${
                isLight ? 'bg-white/95 border-slate-200 shadow-xl' : 'bg-slate-900 border-slate-800'
              }`}>
                {[
                  { color: '#f43f5e', name: t('presenter.colorRed') },
                  { color: '#38bdf8', name: t('presenter.colorCyan') },
                  { color: '#10b981', name: t('presenter.colorGreen') },
                ].map(c => (
                  <button
                    key={c.color}
                    onClick={() => setLaserColor(c.color)}
                    title={`${t('presenter.laser')} ${c.name}`}
                    className={`w-4 h-4 rounded-full border transition-transform ${
                      laserColor === c.color
                        ? 'scale-125 border-white ring-2 ring-indigo-400/50'
                        : 'border-transparent opacity-60 hover:opacity-100'
                    }`}
                    style={{ backgroundColor: c.color }}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Pen / Doodle Annotation Button */}
          <div className="relative">
            <button
              onClick={() => {
                setIsPenActive(!isPenActive);
                if (!isPenActive) setIsLaserActive(false);
              }}
              title={t('presenter.pen')}
              className={`px-2.5 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${
                isPenActive
                  ? 'bg-amber-500 text-slate-950 font-bold shadow-md shadow-amber-500/30'
                  : isLight
                  ? 'text-slate-600 hover:text-slate-900 hover:bg-white'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <Pen className="w-3.5 h-3.5" />
              <span className="hidden md:inline">{t('presenter.pen')}</span>
            </button>
            {isPenActive && (
              <div className={`absolute top-full mt-2 left-0 rounded-xl p-1.5 shadow-2xl flex items-center gap-1.5 z-40 backdrop-blur-xl animate-in fade-in zoom-in-95 duration-100 border ${
                isLight ? 'bg-white/95 border-slate-200 shadow-xl' : 'bg-slate-900 border-slate-800'
              }`}>
                {[
                  { color: '#f43f5e', name: t('presenter.colorRed') },
                  { color: '#38bdf8', name: t('presenter.colorCyan') },
                  { color: '#facc15', name: t('presenter.colorYellow') },
                ].map(c => (
                  <button
                    key={c.color}
                    onClick={() => setPenColor(c.color)}
                    title={`${t('presenter.colorLabel')} ${c.name}`}
                    className={`w-4 h-4 rounded-full border transition-transform ${
                      penColor === c.color
                        ? 'scale-125 border-white ring-2 ring-indigo-400/50'
                        : 'border-transparent opacity-60 hover:opacity-100'
                    }`}
                    style={{ backgroundColor: c.color }}
                  />
                ))}
                <div className={`h-3.5 w-[1px] mx-0.5 ${isLight ? 'bg-slate-200' : 'bg-slate-800'}`} />
                <button
                  onClick={undoPenStroke}
                  title={t('presenter.undoStroke')}
                  className={`p-1 rounded transition-colors ${
                    isLight ? 'hover:bg-slate-100 text-slate-500 hover:text-indigo-600' : 'hover:bg-slate-800 text-slate-400 hover:text-indigo-400'
                  }`}
                >
                  <Undo2 className="w-3 h-3" />
                </button>
                <button
                  onClick={clearPenCanvas}
                  title={t('presenter.clearCanvas')}
                  className={`p-1 rounded transition-colors ${
                    isLight ? 'hover:bg-slate-100 text-slate-500 hover:text-rose-600' : 'hover:bg-slate-800 text-slate-400 hover:text-rose-400'
                  }`}
                >
                  <Eraser className="w-3 h-3" />
                </button>
              </div>
            )}
          </div>

          {/* Virtual Spotlight Mode */}
          <button
            onClick={() => {
              setIsSpotlightActive(!isSpotlightActive);
              if (!isSpotlightActive) {
                setIsLaserActive(false);
                setIsPenActive(false);
              }
            }}
            title={t('presenter.spotlight')}
            className={`px-2.5 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${
              isSpotlightActive
                ? isLight
                  ? 'bg-amber-100 border border-amber-300 text-amber-800 font-bold shadow-xs'
                  : 'bg-amber-500/20 border border-amber-500/80 text-amber-300 shadow-sm shadow-amber-500/20 font-bold'
                : isLight
                ? 'text-slate-600 hover:text-slate-900 hover:bg-white'
                : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            <Lightbulb className="w-3.5 h-3.5 text-amber-500" />
            <span className="hidden md:inline">{t('presenter.spotlight')}</span>
          </button>
        </div>

        {/* ======================================================== */}
        {/* RIGHT SECTION: NOTES, AUDIENCE, UNIFIED SETTINGS & EXIT  */}
        {/* ======================================================== */}
        <div className="flex items-center gap-1 sm:gap-2 shrink-0">
          {/* Toggle Speaker Notes */}
          <button
            onClick={() => setShowNotes(!showNotes)}
            title={showNotes ? t('presenter.hideNotes') : t('presenter.showNotes')}
            className={`px-2.5 py-1.5 rounded-xl text-xs font-semibold border transition-all flex items-center gap-1.5 ${
              showNotes
                ? isLight
                  ? 'bg-indigo-50 border-indigo-200 text-indigo-700 shadow-xs font-bold'
                  : 'bg-indigo-600/20 border-indigo-500/60 text-indigo-300 shadow-sm font-bold'
                : isLight
                ? 'bg-slate-100/90 border-slate-200 text-slate-700 hover:text-slate-900 hover:bg-slate-200/70'
                : 'bg-slate-950/80 border-slate-800/80 text-slate-400 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5 text-indigo-500" />
            <span className="hidden md:inline">
              {showNotes ? t('presenter.hideNotes') : t('presenter.showNotes')}
            </span>
          </button>

          {/* Audience Window (Dual Screen) */}
          <button
            onClick={openAudienceWindow}
            title={t('presenter.audienceScreen')}
            className={`px-2.5 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors border ${
              isLight
                ? 'bg-slate-100/90 border-slate-200 text-slate-700 hover:text-slate-900 hover:bg-slate-200/70'
                : 'bg-slate-950/80 border-slate-800/80 text-slate-300 hover:text-white hover:bg-slate-800'
            }`}
          >
            <ExternalLink className="w-3.5 h-3.5 text-indigo-500" />
            <span className="hidden xl:inline">{t('presenter.audienceScreen')}</span>
          </button>

          {/* ======================================================== */}
          {/* UNIFIED SETTINGS MENU BUTTON (Satu Menu Pengaturan)     */}
          {/* ======================================================== */}
          <button
            onClick={() => setIsSettingsModalOpen(true)}
            title={t('presenter.settingsTooltip')}
            className={`px-2.5 py-1.5 rounded-xl text-xs font-semibold border transition-all flex items-center gap-1.5 relative ${
              hasActiveSpecialOptions || isSettingsModalOpen
                ? 'bg-indigo-600 text-white border-indigo-500 shadow-md shadow-indigo-600/30'
                : isLight
                ? 'bg-slate-100/90 border-slate-200 text-slate-700 hover:text-slate-900 hover:bg-slate-200/70'
                : 'bg-slate-950/80 border-slate-800/80 text-slate-300 hover:text-white hover:bg-slate-800'
            }`}
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{t('presenter.settings')}</span>
            {hasActiveSpecialOptions && (
              <span className={`w-2 h-2 rounded-full bg-amber-400 absolute -top-0.5 -right-0.5 ${
                isLight ? 'ring-2 ring-white' : 'ring-2 ring-slate-900'
              }`} />
            )}
          </button>

          {/* Fullscreen Button */}
          <button
            onClick={toggleFullscreen}
            title={t('presenter.fullscreen')}
            className={`p-2 rounded-xl transition-colors ${
              isLight ? 'text-slate-500 hover:text-slate-900 hover:bg-slate-100' : 'text-slate-400 hover:text-white hover:bg-slate-800/80'
            }`}
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>

          {/* Close Presenter Button */}
          <button
            onClick={onClose}
            title={t('presenter.exit')}
            className={`p-2 rounded-xl transition-colors ml-0.5 ${
              isLight ? 'text-slate-500 hover:text-rose-600 hover:bg-rose-50' : 'text-slate-400 hover:text-rose-400 hover:bg-rose-500/10'
            }`}
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* ======================================================== */}
      {/* UNIFIED PRESENTER SETTINGS MODAL / CONTROL CENTER         */}
      {/* ======================================================== */}
      <PresenterSettingsModal
        isOpen={isSettingsModalOpen}
        onClose={() => setIsSettingsModalOpen(false)}
        presenterTheme={presenterTheme}
        togglePresenterTheme={togglePresenterTheme}
        stageColor={stageColor}
        setStageColor={setStageColor}
        blankMode={blankMode}
        setBlankMode={setBlankMode}
        targetMinutes={targetMinutes}
        setTargetMinutes={setTargetMinutes}
        timerMode={timerMode}
        setTimerMode={setTimerMode}
        transitionEffect={transitionEffect}
        setTransitionEffect={setTransitionEffect}
        isAutoPlay={isAutoPlay}
        setIsAutoPlay={setIsAutoPlay}
        autoPlayInterval={autoPlayInterval}
        setAutoPlayInterval={setAutoPlayInterval}
        isSoundMuted={isSoundMuted}
        toggleSound={toggleSound}
        isPodiumMode={isPodiumMode}
        setIsPodiumMode={setIsPodiumMode}
        showAudioRecorder={showAudioRecorder}
        setShowAudioRecorder={setShowAudioRecorder}
        isPollOpen={isPollOpen}
        onTogglePoll={onTogglePoll}
        onOpenRehearsalReport={onOpenRehearsalReport}
        setShowHelpOverlay={setShowHelpOverlay}
        isWebcamActive={isWebcamActive}
        setIsWebcamActive={setIsWebcamActive}
        onOpenRemoteModal={onOpenRemoteModal}
        isClickToReveal={isClickToReveal}
        setIsClickToReveal={setIsClickToReveal}
        qaTimer={qaTimer}
        onStartQaTimer={onStartQaTimer}
        onStopQaTimer={onStopQaTimer}
      />
    </>
  );
};
