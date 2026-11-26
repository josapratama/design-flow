import React, { useState } from 'react';
import { useTranslation } from '../../i18n/PolyglotContext';
import {
  X,
  Palette,
  Clock,
  Sparkles,
  Sun,
  Moon,
  Tv,
  Mic,
  BarChart3,
  TrendingUp,
  HelpCircle,
  Volume2,
  VolumeX,
  Play,
  Layers,
  Check,
  Camera,
  Smartphone,
  ListOrdered,
} from 'lucide-react';

export interface PresenterSettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  // Theme & Stage
  presenterTheme: 'dark' | 'light';
  togglePresenterTheme?: () => void;
  stageColor: string;
  setStageColor?: (color: string) => void;
  blankMode: 'none' | 'black' | 'white';
  setBlankMode: React.Dispatch<React.SetStateAction<'none' | 'black' | 'white'>>;
  // Time & Auto-play
  targetMinutes: number;
  setTargetMinutes: (min: number) => void;
  timerMode: 'countup' | 'countdown';
  setTimerMode: (mode: 'countup' | 'countdown') => void;
  transitionEffect: 'fade' | 'slide' | 'slide-vertical' | 'zoom' | 'flip-cube' | 'blur-fade';
  setTransitionEffect: (effect: 'fade' | 'slide' | 'slide-vertical' | 'zoom' | 'flip-cube' | 'blur-fade') => void;
  isAutoPlay: boolean;
  setIsAutoPlay: (auto: boolean) => void;
  autoPlayInterval: number;
  setAutoPlayInterval: (sec: number) => void;
  isSoundMuted: boolean;
  toggleSound: () => void;
  // Interactive Tools
  isPodiumMode: boolean;
  setIsPodiumMode: (podium: boolean) => void;
  showAudioRecorder: boolean;
  setShowAudioRecorder: (show: boolean) => void;
  isPollOpen: boolean;
  onTogglePoll: () => void;
  onOpenRehearsalReport?: () => void;
  setShowHelpOverlay: (show: boolean) => void;
  isWebcamActive: boolean;
  setIsWebcamActive: (active: boolean) => void;
  onOpenRemoteModal: () => void;
  isClickToReveal: boolean;
  setIsClickToReveal: (active: boolean) => void;
}

export const PresenterSettingsModal: React.FC<PresenterSettingsModalProps> = ({
  isOpen,
  onClose,
  presenterTheme,
  togglePresenterTheme,
  stageColor,
  setStageColor,
  blankMode,
  setBlankMode,
  targetMinutes,
  setTargetMinutes,
  timerMode,
  setTimerMode,
  transitionEffect,
  setTransitionEffect,
  isAutoPlay,
  setIsAutoPlay,
  autoPlayInterval,
  setAutoPlayInterval,
  isSoundMuted,
  toggleSound,
  isPodiumMode,
  setIsPodiumMode,
  showAudioRecorder,
  setShowAudioRecorder,
  isPollOpen,
  onTogglePoll,
  onOpenRehearsalReport,
  setShowHelpOverlay,
  isWebcamActive,
  setIsWebcamActive,
  onOpenRemoteModal,
  isClickToReveal,
  setIsClickToReveal,
}) => {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState<'theme' | 'tools' | 'playback'>('theme');

  if (!isOpen) return null;

  const stageColorOptions = [
    { color: '#070a12', name: t('presenter.cinemaDark'), dark: true },
    { color: '#0f172a', name: t('presenter.charcoalSlate'), dark: true },
    { color: '#e2e8f0', name: t('presenter.neutralLight'), dark: false },
    { color: '#ffffff', name: t('presenter.pureWhite'), dark: false },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-slate-950/70 backdrop-blur-md animate-in fade-in duration-200">
      {/* Backdrop tap to close */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* Main Container Card */}
      <div className="relative w-full max-w-lg bg-slate-900 border border-slate-800 rounded-t-3xl sm:rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[85vh] sm:max-h-[90vh] z-10 animate-in slide-in-from-bottom-5 duration-200">
        
        {/* Header Bar */}
        <div className="p-4 sm:p-5 border-b border-slate-800/80 bg-slate-950/50 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-2xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm sm:text-base font-bold text-slate-100 flex items-center gap-2">
                <span>{t('presenter.options')}</span>
              </h3>
              <p className="text-[11px] text-slate-400">
                {t('presenter.settingsSubtitle')}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white rounded-xl hover:bg-slate-800 transition-colors"
            title={t('common.close')}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Segmented Category Tabs */}
        <div className="flex items-center gap-1 p-2 bg-slate-950/80 border-b border-slate-800 shrink-0">
          <button
            type="button"
            onClick={() => setActiveTab('theme')}
            className={`flex-1 py-2 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-all ${
              activeTab === 'theme'
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            <Palette className="w-3.5 h-3.5" />
            <span>{t('presenter.tabTheme')}</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('tools')}
            className={`flex-1 py-2 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-all ${
              activeTab === 'tools'
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>{t('presenter.tabTools')}</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('playback')}
            className={`flex-1 py-2 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-all ${
              activeTab === 'playback'
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            <Clock className="w-3.5 h-3.5" />
            <span>{t('presenter.tabPlayback')}</span>
          </button>
        </div>

        {/* Tab Contents (Scrollable) */}
        <div className="p-4 sm:p-5 overflow-y-auto space-y-5 text-slate-200">
          
          {/* TAB 1: TEMA & TAMPILAN PANGGUNG */}
          {activeTab === 'theme' && (
            <div className="space-y-4 animate-in fade-in duration-150">
              {/* Mode Tema Presenter (Dark vs Light) */}
              <div className="p-3.5 rounded-2xl bg-slate-950/60 border border-slate-800/80 space-y-2.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Sun className="w-4 h-4 text-amber-400" />
                    <span className="text-xs font-bold text-slate-100">{t('presenter.theme')}</span>
                  </div>
                  <span className="text-[10px] font-mono text-slate-400">
                    {presenterTheme === 'dark' ? t('presenter.darkCinemaTheme') : t('presenter.lightStudioTheme')}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      if (presenterTheme !== 'dark' && togglePresenterTheme) togglePresenterTheme();
                    }}
                    className={`py-2 px-3 rounded-xl border text-xs font-semibold flex items-center justify-center gap-2 transition-all ${
                      presenterTheme === 'dark'
                        ? 'bg-indigo-600/20 border-indigo-500 text-white shadow-sm ring-1 ring-indigo-500/30'
                        : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white hover:bg-slate-800'
                    }`}
                  >
                    <Moon className="w-3.5 h-3.5 text-indigo-400" />
                    <span>{t('theme.dark')}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (presenterTheme !== 'light' && togglePresenterTheme) togglePresenterTheme();
                    }}
                    className={`py-2 px-3 rounded-xl border text-xs font-semibold flex items-center justify-center gap-2 transition-all ${
                      presenterTheme === 'light'
                        ? 'bg-amber-500/20 border-amber-500 text-amber-200 shadow-sm ring-1 ring-amber-500/30'
                        : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white hover:bg-slate-800'
                    }`}
                  >
                    <Sun className="w-3.5 h-3.5 text-amber-400" />
                    <span>{t('theme.light')}</span>
                  </button>
                </div>
              </div>

              {/* Warna Latar Panggung (Stage Backdrop) */}
              {setStageColor && (
                <div className="p-3.5 rounded-2xl bg-slate-950/60 border border-slate-800/80 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Palette className="w-4 h-4 text-indigo-400" />
                      <span className="text-xs font-bold text-slate-100">{t('presenter.stageColor')}</span>
                    </div>
                    <span className="text-[10px] text-slate-400">{t('presenter.stageColorDesc')}</span>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {stageColorOptions.map(sc => (
                      <button
                        key={sc.color}
                        type="button"
                        onClick={() => {
                          setStageColor(sc.color);
                          if (!sc.dark && presenterTheme !== 'light' && togglePresenterTheme) {
                            togglePresenterTheme();
                          } else if (sc.dark && presenterTheme !== 'dark' && togglePresenterTheme) {
                            togglePresenterTheme();
                          }
                        }}
                        className={`p-2.5 rounded-xl border flex flex-col items-center justify-center gap-1.5 transition-all text-center ${
                          stageColor === sc.color
                            ? 'border-indigo-500 ring-2 ring-indigo-500/50 bg-indigo-500/10'
                            : 'border-slate-800 hover:border-slate-700 bg-slate-900/60'
                        }`}
                      >
                        <div
                          className="w-8 h-8 rounded-full border border-white/20 shadow-inner flex items-center justify-center"
                          style={{ backgroundColor: sc.color }}
                        >
                          {stageColor === sc.color && (
                            <Check className={`w-4 h-4 ${sc.dark ? 'text-white' : 'text-slate-900'}`} />
                          )}
                        </div>
                        <span className="text-[10px] font-medium text-slate-300 truncate w-full">
                          {sc.name}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Layar Kosong Fokus Audiens (Blank Screen Focus) */}
              <div className="p-3.5 rounded-2xl bg-slate-950/60 border border-slate-800/80 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-100">{t('presenter.blankScreenFocus')}</span>
                  <span className="text-[10px] text-slate-400">{t('presenter.blankFocusDesc')}</span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setBlankMode(prev => (prev === 'black' ? 'none' : 'black'))}
                    className={`py-2 px-3 rounded-xl border text-xs font-semibold flex items-center justify-center gap-2 transition-all ${
                      blankMode === 'black'
                        ? 'bg-purple-600 text-white border-purple-500 shadow-md shadow-purple-600/30 font-bold'
                        : 'bg-slate-900 border-slate-800 text-slate-300 hover:text-white hover:bg-slate-800'
                    }`}
                  >
                    <div className="w-3 h-3 rounded-full bg-black border border-slate-700" />
                    <span>{t('presenter.blackScreenBtn')}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setBlankMode(prev => (prev === 'white' ? 'none' : 'white'))}
                    className={`py-2 px-3 rounded-xl border text-xs font-semibold flex items-center justify-center gap-2 transition-all ${
                      blankMode === 'white'
                        ? 'bg-purple-600 text-white border-purple-500 shadow-md shadow-purple-600/30 font-bold'
                        : 'bg-slate-900 border-slate-800 text-slate-300 hover:text-white hover:bg-slate-800'
                    }`}
                  >
                    <div className="w-3 h-3 rounded-full bg-white border border-slate-300" />
                    <span>{t('presenter.whiteScreenBtn')}</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: FITUR & ALAT INTERAKTIF */}
          {activeTab === 'tools' && (
            <div className="space-y-3 animate-in fade-in duration-150">
              {/* Podium Mode Toggle Card */}
              <div className="p-3.5 rounded-2xl bg-slate-950/60 border border-slate-800/80 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-indigo-500/10 text-indigo-400">
                    <Tv className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-100">{t('presenter.podiumTitle')}</h4>
                    <p className="text-[10px] text-slate-400">{t('presenter.podiumDesc')}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setIsPodiumMode(!isPodiumMode)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    isPodiumMode
                      ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                      : 'bg-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  {isPodiumMode ? t('presenter.active') : t('presenter.inactive')}
                </button>
              </div>

              {/* Audio Narration Recorder */}
              <div className="p-3.5 rounded-2xl bg-slate-950/60 border border-slate-800/80 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-rose-500/10 text-rose-400">
                    <Mic className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-100">{t('presenter.recordAudio')}</h4>
                    <p className="text-[10px] text-slate-400">{t('presenter.recordAudioDesc')}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setShowAudioRecorder(!showAudioRecorder)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    showAudioRecorder
                      ? 'bg-rose-600 text-white shadow-md shadow-rose-600/30'
                      : 'bg-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  {showAudioRecorder ? t('presenter.open') : t('common.close')}
                </button>
              </div>

              {/* Live Audience Poll */}
              <div className="p-3.5 rounded-2xl bg-slate-950/60 border border-slate-800/80 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400">
                    <BarChart3 className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-100">{t('presenter.livePoll')}</h4>
                    <p className="text-[10px] text-slate-400">{t('presenter.livePollDesc')}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onTogglePoll}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    isPollOpen
                      ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/30'
                      : 'bg-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  {isPollOpen ? t('presenter.active') : t('presenter.inactive')}
                </button>
              </div>

              {/* Presenter Picture-in-Picture Webcam */}
              <div className="p-3.5 rounded-2xl bg-slate-950/60 border border-slate-800/80 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-indigo-500/10 text-indigo-400">
                    <Camera className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-100">{t('presenter.webcamPip')}</h4>
                    <p className="text-[10px] text-slate-400">{t('presenter.webcamPipDesc')}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setIsWebcamActive(!isWebcamActive)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    isWebcamActive
                      ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                      : 'bg-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  {isWebcamActive ? t('presenter.active') : t('presenter.inactive')}
                </button>
              </div>

              {/* Smartphone Remote Control (QR Code) */}
              <div className="p-3.5 rounded-2xl bg-slate-950/60 border border-slate-800/80 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-sky-500/10 text-sky-400">
                    <Smartphone className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-100">{t('presenter.smartphoneRemote')}</h4>
                    <p className="text-[10px] text-slate-400">{t('presenter.smartphoneRemoteDesc')}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenRemoteModal();
                  }}
                  className="px-3 py-1.5 rounded-xl text-xs font-bold bg-sky-600/20 text-sky-300 hover:bg-sky-600/30 border border-sky-500/30 transition-colors"
                >
                  {t('presenter.openRemote')}
                </button>
              </div>

              {/* Click-to-Reveal (Step-by-Step Sub-step animations) */}
              <div className="p-3.5 rounded-2xl bg-slate-950/60 border border-slate-800/80 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-purple-500/10 text-purple-400">
                    <ListOrdered className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-100">{t('presenter.clickToReveal')}</h4>
                    <p className="text-[10px] text-slate-400">{t('presenter.clickToRevealDesc')}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setIsClickToReveal(!isClickToReveal)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    isClickToReveal
                      ? 'bg-purple-600 text-white shadow-md shadow-purple-600/30'
                      : 'bg-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  {isClickToReveal ? t('presenter.active') : t('presenter.inactive')}
                </button>
              </div>

              {/* Rehearsal Pacing Evaluation Report */}
              {onOpenRehearsalReport && (
                <div className="p-3.5 rounded-2xl bg-slate-950/60 border border-slate-800/80 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-xl bg-amber-500/10 text-amber-400">
                      <TrendingUp className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-slate-100">{t('presenter.rehearsalReport')}</h4>
                      <p className="text-[10px] text-slate-400">{t('presenter.rehearsalReportDesc')}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenRehearsalReport();
                    }}
                    className="px-3 py-1.5 rounded-xl text-xs font-bold bg-amber-500/20 text-amber-300 hover:bg-amber-500/30 border border-amber-500/30 transition-colors"
                  >
                    {t('presenter.openReport')}
                  </button>
                </div>
              )}
            </div>
          )}

          {/* TAB 3: WAKTU, TRANSISI & AUDIO */}
          {activeTab === 'playback' && (
            <div className="space-y-4 animate-in fade-in duration-150">
              {/* Target Waktu Presentasi */}
              <div className="p-3.5 rounded-2xl bg-slate-950/60 border border-slate-800/80 space-y-2">
                <label className="text-xs font-bold text-slate-100 flex items-center justify-between">
                  <span>{t('presenter.targetTimeLimit')}</span>
                  <span className="text-[10px] text-indigo-400 font-mono">
                    {targetMinutes > 0 ? t('presenter.targetMinutesLabel', { min: targetMinutes }) : t('presenter.freeStopwatch')}
                  </span>
                </label>
                <select
                  value={targetMinutes}
                  onChange={e => setTargetMinutes(Number(e.target.value))}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 outline-none focus:border-indigo-500"
                >
                  <option value={0}>{t('presenter.freeStopwatch')}</option>
                  <option value={3}>{t('presenter.target3m')}</option>
                  <option value={5}>{t('presenter.target5m')}</option>
                  <option value={10}>{t('presenter.target10m')}</option>
                  <option value={15}>{t('presenter.target15m')}</option>
                  <option value={20}>{t('presenter.target20m')}</option>
                  <option value={30}>{t('presenter.target30m')}</option>
                  <option value={45}>{t('presenter.target45m')}</option>
                  <option value={60}>{t('presenter.target60m')}</option>
                </select>

                {/* Timer Display Mode if target > 0 */}
                {targetMinutes > 0 && (
                  <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between">
                    <span className="text-[11px] text-slate-400">{t('presenter.timerDisplay')}</span>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => setTimerMode('countup')}
                        className={`px-2.5 py-1 rounded-lg text-[10px] font-semibold border transition-all ${
                          timerMode === 'countup'
                            ? 'bg-indigo-600 text-white border-indigo-500'
                            : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-white'
                        }`}
                      >
                        {t('presenter.countUp')}
                      </button>
                      <button
                        type="button"
                        onClick={() => setTimerMode('countdown')}
                        className={`px-2.5 py-1 rounded-lg text-[10px] font-semibold border transition-all ${
                          timerMode === 'countdown'
                            ? 'bg-indigo-600 text-white border-indigo-500'
                            : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-white'
                        }`}
                      >
                        {t('presenter.countDown')}
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Efek Transisi Slide */}
              <div className="p-3.5 rounded-2xl bg-slate-950/60 border border-slate-800/80 space-y-2">
                <label className="text-xs font-bold text-slate-100 block">
                  {t('presenter.slideTransitionEffect')}
                </label>
                <select
                  value={transitionEffect}
                  onChange={e => setTransitionEffect(e.target.value as any)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 outline-none focus:border-indigo-500"
                >
                  <option value="fade">{t('presenter.transFade')}</option>
                  <option value="slide">{t('presenter.transSlide')}</option>
                  <option value="slide-vertical">{t('presenter.transSlideV')}</option>
                  <option value="zoom">{t('presenter.transZoom')}</option>
                  <option value="flip-cube">{t('presenter.transFlip')}</option>
                  <option value="blur-fade">{t('presenter.transBlur')}</option>
                </select>
              </div>

              {/* Auto-Play Mode Switch */}
              <div className="p-3.5 rounded-2xl bg-slate-950/60 border border-slate-800/80 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <Play className="w-4 h-4 text-indigo-400" />
                  <div>
                    <h4 className="text-xs font-bold text-slate-100">{t('presenter.autoPlay')}</h4>
                    <p className="text-[10px] text-slate-400">{t('presenter.autoPlayDesc')}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {isAutoPlay && (
                    <select
                      value={autoPlayInterval}
                      onChange={e => setAutoPlayInterval(Number(e.target.value))}
                      className="bg-slate-900 border border-slate-800 rounded-lg px-2 py-1 text-[11px] text-slate-200 font-mono outline-none"
                    >
                      <option value={3}>3s</option>
                      <option value={5}>5s</option>
                      <option value={10}>10s</option>
                      <option value={15}>15s</option>
                    </select>
                  )}
                  <button
                    type="button"
                    onClick={() => setIsAutoPlay(!isAutoPlay)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                      isAutoPlay
                        ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                        : 'bg-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    {isAutoPlay ? t('presenter.active') : t('presenter.inactive')}
                  </button>
                </div>
              </div>

              {/* Sound Effect Toggle */}
              <div className="p-3.5 rounded-2xl bg-slate-950/60 border border-slate-800/80 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  {!isSoundMuted ? (
                    <Volume2 className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <VolumeX className="w-4 h-4 text-slate-400" />
                  )}
                  <div>
                    <h4 className="text-xs font-bold text-slate-100">{t('presenter.slideSoundEffect')}</h4>
                    <p className="text-[10px] text-slate-400">{t('presenter.soundEffectDesc')}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={toggleSound}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    !isSoundMuted
                      ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/30'
                      : 'bg-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  {!isSoundMuted ? t('presenter.active') : t('presenter.muted')}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Footer Quick Action: Shortcuts */}
        <div className="p-3 bg-slate-950/90 border-t border-slate-800 flex items-center justify-between shrink-0">
          <button
            type="button"
            onClick={() => {
              onClose();
              setShowHelpOverlay(true);
            }}
            className="text-xs text-slate-400 hover:text-white flex items-center gap-1.5 py-1 px-2.5 rounded-xl hover:bg-slate-800 transition-colors"
          >
            <HelpCircle className="w-4 h-4 text-indigo-400" />
            <span>{t('presenter.keyboardShortcuts')} (?)</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-white transition-colors"
          >
            {t('common.done')}
          </button>
        </div>
      </div>
    </div>
  );
};
