import React, { useState } from 'react';
import { useTranslation } from '../../i18n/PolyglotContext';
import {
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  PartyPopper,
  Smile,
  HelpCircle,
  Play,
  Pause,
  Sparkles,
  Pen,
  Eraser,
  Undo2,
  CircleDot,
  Lightbulb,
} from 'lucide-react';

interface PresenterFloatingHudProps {
  isHidden: boolean;
  presenterTheme?: 'dark' | 'light';
  currentIndex: number;
  totalSlides: number;
  goToPrev: () => void;
  goToNext: () => void;
  showSlideNavigator: boolean;
  setShowSlideNavigator: React.Dispatch<React.SetStateAction<boolean>>;
  triggerCelebration: () => void;
  showReactionMenu: boolean;
  setShowReactionMenu: (show: boolean) => void;
  reactionMenuRef: React.RefObject<HTMLDivElement | null>;
  onSendReaction: (emoji: string) => void;
  setShowHelpOverlay: (show: boolean) => void;
  isPollOpen: boolean;
  onTogglePoll: () => void;
  isAutoPlay?: boolean;
  onToggleAutoPlay?: () => void;
  autoPlayRemaining?: number;
  isClickToReveal?: boolean;
  revealStep?: number;
  totalRevealSteps?: number;
  transitionEffect?: 'fade' | 'slide' | 'slide-vertical' | 'zoom' | 'flip-cube' | 'blur-fade';
  onSelectTransition?: (effect: 'fade' | 'slide' | 'slide-vertical' | 'zoom' | 'flip-cube' | 'blur-fade') => void;
  onCycleTransition?: () => void;
  isPenActive?: boolean;
  onTogglePen?: () => void;
  penColor?: string;
  onChangePenColor?: (color: string) => void;
  onClearPen?: () => void;
  onUndoPen?: () => void;
  isLaserActive?: boolean;
  onToggleLaser?: () => void;
  isSpotlightActive?: boolean;
  onToggleSpotlight?: () => void;
  secondsElapsed?: number;
}

export const PresenterFloatingHud: React.FC<PresenterFloatingHudProps> = ({
  isHidden,
  presenterTheme = 'dark',
  currentIndex,
  totalSlides,
  goToPrev,
  goToNext,
  showSlideNavigator,
  setShowSlideNavigator,
  triggerCelebration,
  showReactionMenu,
  setShowReactionMenu,
  reactionMenuRef,
  onSendReaction,
  setShowHelpOverlay,
  isPollOpen,
  onTogglePoll,
  isAutoPlay = false,
  onToggleAutoPlay,
  autoPlayRemaining = 5,
  isClickToReveal = false,
  revealStep = 1,
  totalRevealSteps = 0,
  transitionEffect = 'fade',
  onSelectTransition,
  onCycleTransition,
  isPenActive = false,
  onTogglePen,
  penColor = '#ef4444',
  onChangePenColor,
  onClearPen,
  onUndoPen,
  isLaserActive = false,
  onToggleLaser,
  isSpotlightActive = false,
  onToggleSpotlight,
  secondsElapsed,
}) => {
  const { t } = useTranslation();
  const [showTransitionMenu, setShowTransitionMenu] = useState(false);
  const [showPenMenu, setShowPenMenu] = useState(false);
  const isLight = presenterTheme === 'light';

  return (
    <div
      className={`absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-1.5 p-1.5 rounded-2xl backdrop-blur-xl z-30 transition-all duration-300 border ${
        isLight
          ? 'bg-white/95 border-slate-200 text-slate-800 shadow-xl shadow-slate-300/40'
          : 'bg-slate-900/90 border-slate-800/80 text-slate-100 shadow-2xl'
      } ${
        isHidden ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <button
        onClick={goToPrev}
        disabled={currentIndex === 0}
        title={t("presenter.prevSlide")}
        className={`p-1.5 disabled:opacity-25 rounded-xl transition-colors ${
          isLight
            ? 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            : 'text-slate-300 hover:text-white hover:bg-slate-800'
        }`}
      >
        <ChevronLeft className="w-4 h-4" />
      </button>
      <button
        onClick={() => setShowSlideNavigator(prev => !prev)}
        title={t("presenter.slideNavigator")}
        className={`text-xs font-mono font-medium px-2.5 py-1 rounded-xl transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
          showSlideNavigator
            ? 'bg-indigo-600 text-white font-bold shadow'
            : isLight
            ? 'text-slate-700 hover:text-slate-950 hover:bg-slate-100'
            : 'text-slate-300 hover:text-white hover:bg-slate-800'
        }`}
      >
        <LayoutGrid className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
        <span className="whitespace-nowrap">
          {currentIndex + 1} / {totalSlides}
        </span>
      </button>

      {/* Realtime Elapsed Presenter Stopwatch */}
      {typeof secondsElapsed === 'number' && (
        <span
          title="Waktu Berjalan Presentasi (Detik/Menit)"
          className={`text-[10.5px] font-mono font-bold px-2 py-0.5 rounded-lg border flex items-center gap-1 select-none shadow-xs whitespace-nowrap shrink-0 ${
            isLight
              ? 'bg-slate-100 border-slate-300 text-slate-800'
              : 'bg-slate-850 border-slate-700/80 text-amber-400'
          }`}
        >
          <span className="text-[10px]">⏱️</span>
          <span>{`${Math.floor(secondsElapsed / 60)}:${(secondsElapsed % 60).toString().padStart(2, '0')}`}</span>
        </span>
      )}

      {/* Sub-step Click-to-Reveal Status Indicator */}
      {isClickToReveal && totalRevealSteps > 1 && (
        <span
          title={t('presenter.revealStepTooltip', { current: Math.min(revealStep, totalRevealSteps), total: totalRevealSteps })}
          className={`px-2 py-0.5 rounded-lg border text-[10px] font-mono font-bold flex items-center gap-1 shadow-xs ${
            isLight
              ? 'bg-purple-100/80 border-purple-300 text-purple-700'
              : 'bg-purple-500/20 border-purple-500/40 text-purple-300'
          }`}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-purple-500 animate-pulse" />
          <span>{Math.min(revealStep, totalRevealSteps)}/{totalRevealSteps}</span>
        </span>
      )}
      <button
        onClick={goToNext}
        disabled={currentIndex === totalSlides - 1}
        title={t("presenter.nextSlide")}
        className={`p-1.5 disabled:opacity-25 rounded-xl transition-colors ${
          isLight
            ? 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            : 'text-slate-300 hover:text-white hover:bg-slate-800'
        }`}
      >
        <ChevronRight className="w-4 h-4" />
      </button>

      <div className={`h-4 w-[1px] mx-0.5 ${isLight ? 'bg-slate-200' : 'bg-slate-800'}`} />

      {/* Confetti Celebration Button */}
      <button
        onClick={triggerCelebration}
        title={t("presenter.celebrationConfetti")}
        className={`p-1.5 rounded-xl text-amber-500 hover:text-amber-600 transition-colors ${
          isLight ? 'hover:bg-amber-50' : 'hover:bg-slate-800'
        }`}
      >
        <PartyPopper className="w-4 h-4" />
      </button>

      {/* Quick Slide Transition Switcher Popover */}
      {onSelectTransition && (
        <div className="relative">
          <button
            type="button"
            onClick={() => setShowTransitionMenu(!showTransitionMenu)}
            title={`${t('presenter.slideTransitionEffect')} (T)`}
            className={`p-1.5 rounded-xl transition-colors flex items-center gap-1 ${
              showTransitionMenu
                ? isLight
                  ? 'bg-indigo-100 text-indigo-700 border border-indigo-200 shadow-xs'
                  : 'bg-indigo-600/30 text-indigo-300 border border-indigo-500/50 shadow'
                : isLight
                ? 'hover:bg-slate-100 text-slate-500 hover:text-slate-800'
                : 'hover:bg-slate-800 text-slate-400 hover:text-white'
            }`}
          >
            <Sparkles className="w-4 h-4 text-indigo-500" />
          </button>

          {showTransitionMenu && (
            <div className={`absolute bottom-full mb-2 left-1/2 -translate-x-1/2 rounded-2xl p-2 z-40 flex flex-col gap-1 w-48 animate-in fade-in zoom-in-95 duration-100 backdrop-blur-xl border ${
              isLight
                ? 'bg-white/95 border-slate-200 shadow-xl text-slate-800'
                : 'bg-slate-900 border-slate-800 shadow-2xl text-slate-100'
            }`}>
              <div className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 border-b mb-1 flex items-center justify-between ${
                isLight ? 'text-slate-500 border-slate-200' : 'text-slate-400 border-slate-800/80'
              }`}>
                <span>{t('presenter.slideTransitionEffect')}</span>
                <kbd className={`font-mono px-1 py-0.2 rounded text-[9px] ${
                  isLight ? 'bg-slate-100 text-indigo-600 border border-slate-200' : 'bg-slate-800 text-indigo-300'
                }`}>T</kbd>
              </div>
              {[
                { id: 'fade', label: t('presenter.transFade'), icon: '✨' },
                { id: 'slide', label: t('presenter.transSlide'), icon: '↔️' },
                { id: 'slide-vertical', label: t('presenter.transSlideV'), icon: '↕️' },
                { id: 'zoom', label: t('presenter.transZoom'), icon: '🔍' },
                { id: 'flip-cube', label: t('presenter.transFlip'), icon: '🎲' },
                { id: 'blur-fade', label: t('presenter.transBlur'), icon: '🌫️' },
              ].map(opt => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    onSelectTransition(opt.id as any);
                    setShowTransitionMenu(false);
                  }}
                  className={`w-full text-left px-2.5 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-2 transition-colors ${
                    transitionEffect === opt.id
                      ? 'bg-indigo-600 text-white shadow-xs font-bold'
                      : isLight
                      ? 'hover:bg-slate-100 text-slate-700 hover:text-slate-950'
                      : 'hover:bg-slate-800 text-slate-300 hover:text-white'
                  }`}
                >
                  <span className="text-sm">{opt.icon}</span>
                  <span className="truncate">{opt.label}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Quick Drawing Pen & Eraser Palette */}
      {onTogglePen && (
        <div className="relative flex items-center gap-1">
          <button
            type="button"
            onClick={onTogglePen}
            title={`${isPenActive ? 'Nonaktifkan Pulpen (P)' : 'Aktifkan Pulpen Coretan (P)'}`}
            className={`p-1.5 rounded-xl transition-all flex items-center gap-1 relative ${
              isPenActive
                ? 'bg-rose-600 text-white shadow-md shadow-rose-600/30'
                : isLight
                ? 'hover:bg-slate-100 text-slate-500 hover:text-slate-800'
                : 'hover:bg-slate-800 text-slate-400 hover:text-white'
            }`}
          >
            <Pen className="w-4 h-4" />
            <span
              className="w-2 h-2 rounded-full ring-1 ring-white/50 shrink-0"
              style={{ backgroundColor: penColor }}
            />
          </button>

          {/* Quick Color Picker Trigger */}
          {onChangePenColor && isPenActive && (
            <button
              type="button"
              onClick={() => setShowPenMenu(!showPenMenu)}
              title="Pilih Warna Pulpen"
              className={`w-5 h-5 rounded-lg flex items-center justify-center p-0.5 border ${
                isLight ? 'border-slate-200 bg-slate-50' : 'border-slate-700 bg-slate-800'
              }`}
            >
              <div
                className="w-3 h-3 rounded-full shadow-inner"
                style={{ backgroundColor: penColor }}
              />
            </button>
          )}

          {/* Color Swatches Popover */}
          {showPenMenu && onChangePenColor && (
            <div
              className={`absolute bottom-full mb-2 left-1/2 -translate-x-1/2 rounded-2xl p-2 z-40 flex items-center gap-1.5 animate-in fade-in zoom-in-95 duration-100 backdrop-blur-xl border ${
                isLight
                  ? 'bg-white/95 border-slate-200 shadow-xl'
                  : 'bg-slate-900 border-slate-800 shadow-2xl'
              }`}
            >
              {[
                { col: '#ef4444', label: 'Merah' },
                { col: '#10b981', label: 'Neon Hijau' },
                { col: '#f59e0b', label: 'Kuning' },
                { col: '#06b6d4', label: 'Cyan' },
                { col: '#8b5cf6', label: 'Ungu' },
                { col: '#ffffff', label: 'Putih' },
              ].map(swatch => (
                <button
                  key={swatch.col}
                  type="button"
                  onClick={() => {
                    onChangePenColor(swatch.col);
                    setShowPenMenu(false);
                  }}
                  title={swatch.label}
                  className={`w-6 h-6 rounded-full flex items-center justify-center transition-transform hover:scale-125 ${
                    penColor === swatch.col
                      ? 'ring-2 ring-indigo-500 ring-offset-2 ring-offset-slate-900 scale-110'
                      : 'border border-white/20'
                  }`}
                  style={{ backgroundColor: swatch.col }}
                />
              ))}
            </div>
          )}

          {/* Instant Eraser & Undo Button (when pen is active) */}
          {isPenActive && onClearPen && (
            <button
              type="button"
              onClick={onClearPen}
              title="Hapus Semua Coretan (E / C)"
              className={`p-1.5 rounded-xl transition-colors ${
                isLight
                  ? 'hover:bg-slate-100 text-slate-500 hover:text-rose-600'
                  : 'hover:bg-slate-800 text-slate-400 hover:text-rose-400'
              }`}
            >
              <Eraser className="w-4 h-4" />
            </button>
          )}

          {isPenActive && onUndoPen && (
            <button
              type="button"
              onClick={onUndoPen}
              title="Batalkan Coretan Terakhir (U / Ctrl+Z)"
              className={`p-1.5 rounded-xl transition-colors ${
                isLight
                  ? 'hover:bg-slate-100 text-slate-500 hover:text-slate-800'
                  : 'hover:bg-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              <Undo2 className="w-4 h-4" />
            </button>
          )}
        </div>
      )}

      {/* Quick Laser Pointer Toggle (mobile/compact only; desktop uses TopBar) */}
      {onToggleLaser && (
        <button
          type="button"
          onClick={onToggleLaser}
          title={isLaserActive ? 'Nonaktifkan Laser Pointer (L)' : 'Laser Pointer Virtual (L)'}
          className={`md:hidden p-1.5 rounded-xl transition-all ${
            isLaserActive
              ? 'bg-rose-600 text-white shadow-md shadow-rose-600/30 ring-1 ring-rose-400'
              : isLight
              ? 'hover:bg-slate-100 text-slate-500 hover:text-slate-800'
              : 'hover:bg-slate-800 text-slate-400 hover:text-white'
          }`}
        >
          <CircleDot className="w-4 h-4" />
        </button>
      )}

      {/* Quick Spotlight Toggle (mobile/compact only; desktop uses TopBar) */}
      {onToggleSpotlight && (
        <button
          type="button"
          onClick={onToggleSpotlight}
          title={isSpotlightActive ? 'Nonaktifkan Spotlight (S)' : 'Lampu Sorot Panggung (S)'}
          className={`md:hidden p-1.5 rounded-xl transition-all ${
            isSpotlightActive
              ? 'bg-amber-500 text-slate-950 font-bold shadow-md shadow-amber-500/30 ring-1 ring-amber-300'
              : isLight
              ? 'hover:bg-slate-100 text-slate-500 hover:text-slate-800'
              : 'hover:bg-slate-800 text-slate-400 hover:text-white'
          }`}
        >
          <Lightbulb className="w-4 h-4" />
        </button>
      )}

      {/* Auto-Play Kiosk Button */}
      {onToggleAutoPlay && (
        <button
          onClick={onToggleAutoPlay}
          title={isAutoPlay ? `Hentikan Putar Otomatis (${autoPlayRemaining}s)` : "Mulai Putar Otomatis (Kiosk Mode)"}
          className={`flex items-center gap-1 px-2 py-1 rounded-xl text-xs font-semibold transition-colors ${
            isAutoPlay
              ? isLight
                ? "bg-emerald-100 text-emerald-800 border border-emerald-300 shadow-xs font-bold"
                : "bg-emerald-600/30 text-emerald-300 border border-emerald-500/50 shadow"
              : isLight
              ? "hover:bg-slate-100 text-slate-500 hover:text-slate-800"
              : "hover:bg-slate-800 text-slate-400 hover:text-white"
          }`}
        >
          {isAutoPlay ? (
            <>
              <Pause className="w-3.5 h-3.5" />
              <span className="font-mono text-[10px]">{autoPlayRemaining}s</span>
            </>
          ) : (
            <Play className="w-3.5 h-3.5" />
          )}
        </button>
      )}

      {/* Audience Reaction Button with Popover */}
      <div ref={reactionMenuRef} className="relative">
        <button
          onClick={() => setShowReactionMenu(!showReactionMenu)}
          title={t("presenter.audienceReactions")}
          className={`p-1.5 rounded-xl transition-colors ${
            showReactionMenu
              ? isLight
                ? 'bg-slate-100 text-indigo-600'
                : 'bg-slate-800 text-indigo-300'
              : isLight
              ? 'hover:bg-slate-100 text-slate-500 hover:text-slate-800'
              : 'hover:bg-slate-800 text-slate-400 hover:text-white'
          }`}
        >
          <Smile className="w-4 h-4" />
        </button>

        {showReactionMenu && (
          <div className={`absolute bottom-full mb-2 left-1/2 -translate-x-1/2 rounded-2xl shadow-2xl p-1.5 z-40 flex items-center gap-1 animate-in fade-in zoom-in-95 duration-100 backdrop-blur-xl border ${
            isLight
              ? 'bg-white/95 border-slate-200 text-slate-800'
              : 'bg-slate-900 border-slate-800 text-slate-100'
          }`}>
            {['👏', '❤️', '🔥', '💡', '🚀'].map(emoji => (
              <button
                key={emoji}
                onClick={() => onSendReaction(emoji)}
                title={emoji}
                className={`w-7 h-7 flex items-center justify-center text-sm hover:scale-125 transition-transform rounded-xl ${
                  isLight ? 'hover:bg-slate-100' : 'hover:bg-slate-800'
                }`}
              >
                {emoji}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Keyboard Shortcuts Helper Modal Button */}
      <button
        onClick={() => setShowHelpOverlay(true)}
        title={t("presenter.keyboardShortcuts")}
        className={`p-1.5 rounded-xl transition-colors ${
          isLight
            ? 'text-indigo-600 hover:text-indigo-800 hover:bg-slate-100'
            : 'text-indigo-400 hover:text-indigo-300 hover:bg-slate-800'
        }`}
      >
        <HelpCircle className="w-4 h-4" />
      </button>
    </div>
  );
};
