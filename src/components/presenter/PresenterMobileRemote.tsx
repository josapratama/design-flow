import React, { useState, useEffect, useRef } from 'react';
import { useTranslation } from '../../i18n/PolyglotContext';
import { API_BASE } from '../../utils/apiClient';
import {
  Smartphone,
  ChevronLeft,
  ChevronRight,
  Wifi,
  PartyPopper,
  Tv,
  FileText,
  Volume2,
  Sparkles,
  Maximize2,
  Minimize2,
  ChevronUp,
  ChevronDown,
  CircleDot,
  Play,
  Pause,
  RotateCcw,
  Sun,
  Layers,
  X,
} from 'lucide-react';

export const PresenterMobileRemote: React.FC = () => {
  const { t } = useTranslation();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [totalSlides, setTotalSlides] = useState(1);
  const [title, setTitle] = useState('');
  const [notes, setNotes] = useState('');
  const [blankMode, setBlankMode] = useState<'none' | 'black' | 'white'>('none');
  const [revealStep, setRevealStep] = useState(1);
  const [totalSteps, setTotalSteps] = useState(0);
  const [isClickToReveal, setIsClickToReveal] = useState(false);
  const [secondsElapsed, setSecondsElapsed] = useState(0);
  const [isTimerRunning, setIsTimerRunning] = useState(true);
  const [nextSlideTitle, setNextSlideTitle] = useState<string | null>(null);
  const [nextSlideNotes, setNextSlideNotes] = useState<string>('');
  const [slideTitles, setSlideTitles] = useState<string[]>([]);
  const [showSlidePicker, setShowSlidePicker] = useState(false);
  const [isConnected, setIsConnected] = useState(false);
  const [isNotesExpanded, setIsNotesExpanded] = useState(true);
  const [notesFontSize, setNotesFontSize] = useState<'sm' | 'base' | 'lg'>('base');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [transitionEffect, setTransitionEffect] = useState<string>('fade');
  const [showTransitionMenu, setShowTransitionMenu] = useState(false);
  const [feedbackToast, setFeedbackToast] = useState<string | null>(null);
  const [isLaserPadActive, setIsLaserPadActive] = useState(false);
  const [remotePointerMode, setRemotePointerMode] = useState<'laser' | 'spotlight'>('laser');
  const [remoteLaserColor, setRemoteLaserColor] = useState('#f43f5e');
  const [laserDot, setLaserDot] = useState<{ x: number; y: number } | null>(null);

  const channelRef = useRef<BroadcastChannel | null>(null);
  const wsRef = useRef<WebSocket | null>(null);
  const swipeStartRef = useRef<{ x: number; y: number } | null>(null);
  const lastLaserSentRef = useRef(0);

  const sendRemoteCommand = (payload: Record<string, unknown>) => {
    channelRef.current?.postMessage(payload);
    if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN) {
      try {
        wsRef.current.send(JSON.stringify(payload));
      } catch {}
    }
  };

  const triggerHaptic = (ms = 35) => {
    if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
      try {
        navigator.vibrate(ms);
      } catch {}
    }
  };

  const showToast = (msg: string) => {
    setFeedbackToast(msg);
    setTimeout(() => setFeedbackToast(null), 1500);
  };

  // Connect to persistent remote channel (BroadcastChannel + cross-device WebSocket)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const channel = new BroadcastChannel('designflow_remote_channel');
    channelRef.current = channel;

    const handleIncomingState = (d: any) => {
      if (!d) return;
      if (d.type === 'REMOTE_SYNC_STATE') {
        setIsConnected(true);
        if (typeof d.currentIndex === 'number') setCurrentIndex(d.currentIndex);
        if (typeof d.totalSlides === 'number') setTotalSlides(d.totalSlides);
        if (d.title !== undefined) setTitle(d.title);
        if (d.notes !== undefined) setNotes(d.notes);
        if (d.blankMode) setBlankMode(d.blankMode);
        if (typeof d.revealStep === 'number') setRevealStep(d.revealStep);
        if (typeof d.totalSteps === 'number') setTotalSteps(d.totalSteps);
        if (typeof d.isClickToReveal === 'boolean') setIsClickToReveal(d.isClickToReveal);
        if (typeof d.secondsElapsed === 'number') setSecondsElapsed(d.secondsElapsed);
        if (typeof d.isTimerRunning === 'boolean') setIsTimerRunning(d.isTimerRunning);
        if (d.nextSlideTitle !== undefined) setNextSlideTitle(d.nextSlideTitle);
        if (d.nextSlideNotes !== undefined) setNextSlideNotes(d.nextSlideNotes);
        if (Array.isArray(d.slideTitles)) setSlideTitles(d.slideTitles);
        if (d.transitionEffect) setTransitionEffect(d.transitionEffect);
      }
    };

    channel.onmessage = (event) => handleIncomingState(event.data);

    // Cross-device WebSocket connection when ?session=... is present (with auto-reconnect)
    const params = new URLSearchParams(window.location.search);
    const sessionId = params.get('session');
    let ws: WebSocket | null = null;
    let cancelled = false;
    let reconnectTimer: ReturnType<typeof setTimeout> | null = null;

    const connectWs = () => {
      if (cancelled || !sessionId) return;
      const wsBase = API_BASE
        ? API_BASE.replace(/^http/, 'ws')
        : `${window.location.protocol === 'https:' ? 'wss:' : 'ws:'}//${window.location.host}`;
      try {
        ws = new WebSocket(`${wsBase}/api/collab/${encodeURIComponent(sessionId)}`);
        wsRef.current = ws;
        ws.onopen = () => {
          ws?.send(JSON.stringify({ type: 'REMOTE_REQUEST_SYNC' }));
        };
        ws.onmessage = (event) => {
          try {
            handleIncomingState(JSON.parse(event.data));
          } catch {}
        };
        ws.onerror = () => {};
        ws.onclose = () => {
          if (wsRef.current === ws) wsRef.current = null;
          if (!cancelled) {
            reconnectTimer = setTimeout(connectWs, 3000);
          }
        };
      } catch {}
    };
    connectWs();

    // Request Screen Wake Lock so the phone display stays awake during presentation
    let wakeLockSentinel: any = null;
    const requestWakeLock = async () => {
      try {
        const wl = (navigator as any).wakeLock;
        if (wl && typeof wl.request === 'function' && document.visibilityState === 'visible') {
          wakeLockSentinel = await wl.request('screen');
        }
      } catch {}
    };
    requestWakeLock();
    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        requestWakeLock();
        sendRemoteCommand({ type: 'REMOTE_REQUEST_SYNC' });
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);

    // Request immediate sync from active slideshow
    sendRemoteCommand({ type: 'REMOTE_REQUEST_SYNC' });

    const pingInterval = setInterval(() => {
      sendRemoteCommand({ type: 'REMOTE_REQUEST_SYNC' });
    }, 3000);

    return () => {
      cancelled = true;
      if (reconnectTimer) clearTimeout(reconnectTimer);
      clearInterval(pingInterval);
      document.removeEventListener('visibilitychange', handleVisibility);
      try { wakeLockSentinel?.release?.(); } catch {}
      channel.close();
      channelRef.current = null;
      if (ws) {
        try { ws.close(); } catch {}
      }
      wsRef.current = null;
    };
  }, []);

  const handleNext = () => {
    triggerHaptic(40);
    sendRemoteCommand({ type: 'REMOTE_NEXT' });
  };

  const handlePrev = () => {
    triggerHaptic(30);
    sendRemoteCommand({ type: 'REMOTE_PREV' });
  };

  // Volume / Clicker keydown + MediaSession hardware shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;
      if (
        e.key === 'AudioVolumeDown' ||
        e.key === 'VolumeDown' ||
        e.key === 'PageDown' ||
        e.key === 'ArrowRight' ||
        e.key === ' '
      ) {
        e.preventDefault();
        triggerHaptic(40);
        sendRemoteCommand({ type: 'REMOTE_NEXT' });
      } else if (
        e.key === 'AudioVolumeUp' ||
        e.key === 'VolumeUp' ||
        e.key === 'PageUp' ||
        e.key === 'ArrowLeft'
      ) {
        e.preventDefault();
        triggerHaptic(30);
        sendRemoteCommand({ type: 'REMOTE_PREV' });
      }
    };
    window.addEventListener('keydown', onKeyDown);

    const ms = typeof navigator !== 'undefined' ? (navigator as any).mediaSession : undefined;
    if (ms && typeof ms.setActionHandler === 'function') {
      try {
        ms.setActionHandler('nexttrack', () => {
          triggerHaptic(40);
          sendRemoteCommand({ type: 'REMOTE_NEXT' });
        });
        ms.setActionHandler('previoustrack', () => {
          triggerHaptic(30);
          sendRemoteCommand({ type: 'REMOTE_PREV' });
        });
      } catch {}
    }

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      if (ms && typeof ms.setActionHandler === 'function') {
        try {
          ms.setActionHandler('nexttrack', null);
          ms.setActionHandler('previoustrack', null);
        } catch {}
      }
    };
  }, []);

  const sendLaserRatio = (clientX: number, clientY: number, el: HTMLDivElement) => {
    const now = Date.now();
    if (now - lastLaserSentRef.current < 35) return;
    lastLaserSentRef.current = now;
    const rect = el.getBoundingClientRect();
    const xRatio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    const yRatio = Math.max(0, Math.min(1, (clientY - rect.top) / rect.height));
    setLaserDot({ x: xRatio * 100, y: yRatio * 100 });
    sendRemoteCommand({
      type: 'REMOTE_LASER_POINTER',
      xRatio,
      yRatio,
      active: true,
      mode: remotePointerMode,
      color: remoteLaserColor,
    });
  };

  const stopRemoteLaser = () => {
    setLaserDot(null);
    sendRemoteCommand({ type: 'REMOTE_LASER_POINTER', active: false });
  };

  const handleConfetti = () => {
    triggerHaptic(50);
    showToast('🎉 Confetti!');
    sendRemoteCommand({ type: 'REMOTE_CONFETTI' });
  };

  const handleBlankMode = (mode: 'black' | 'white') => {
    triggerHaptic(35);
    const nextMode = blankMode === mode ? 'none' : mode;
    setBlankMode(nextMode);
    sendRemoteCommand({ type: 'REMOTE_BLANK_MODE', mode });
  };

  const handleReaction = (emoji: string) => {
    triggerHaptic(25);
    showToast(`${emoji} Dikirim`);
    sendRemoteCommand({ type: 'REMOTE_REACTION', emoji });
  };

  const handleSelectTransition = (effect: string) => {
    triggerHaptic(30);
    setTransitionEffect(effect);
    sendRemoteCommand({ type: 'REMOTE_SET_TRANSITION', effect });
    const nameMap: Record<string, string> = {
      fade: t('presenter.transFade'),
      slide: t('presenter.transSlide'),
      'slide-vertical': t('presenter.transSlideV'),
      zoom: t('presenter.transZoom'),
      'flip-cube': t('presenter.transFlip'),
      'blur-fade': t('presenter.transBlur'),
    };
    showToast(`${t('presenter.transitionNotification')}: ${nameMap[effect] || effect}`);
    setShowTransitionMenu(false);
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
      setIsFullscreen(true);
    } else {
      document.exitFullscreen().catch(() => {});
      setIsFullscreen(false);
    }
  };

  const formatTimer = (totalSeconds: number) => {
    const m = Math.floor(totalSeconds / 60);
    const s = totalSeconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="fixed inset-0 bg-[#080c14] text-slate-100 flex flex-col justify-between p-4 sm:p-6 overflow-hidden select-none touch-manipulation font-sans">
      {/* Top Header Bar */}
      <header className="flex items-center justify-between pb-3 border-b border-slate-800/80 shrink-0">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-indigo-600/20 text-indigo-400 border border-indigo-500/30">
            <Smartphone className="w-4 h-4" />
          </div>
          <div>
            <h1 className="text-xs font-bold text-slate-100 uppercase tracking-wider">
              {t('presenter.smartphoneRemote')}
            </h1>
            <div className="flex items-center gap-1.5 text-[10px] text-slate-400 font-mono">
              <span
                className={`w-2 h-2 rounded-full ${
                  isConnected ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'
                }`}
              />
              <span>{isConnected ? t('presenter.connected') : t('presenter.connecting')}</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          {/* Live Timer Pill + Play/Pause & Reset */}
          <div className="flex items-center gap-1 px-2 py-1 rounded-xl bg-slate-900 border border-slate-800">
            <span className="text-xs font-mono font-bold text-indigo-300 tabular-nums">
              {formatTimer(secondsElapsed)}
            </span>
            <button
              type="button"
              onClick={() => {
                triggerHaptic(25);
                setIsTimerRunning((prev) => !prev);
                sendRemoteCommand({ type: 'REMOTE_TIMER_TOGGLE' });
              }}
              title={isTimerRunning ? 'Jeda Timer' : 'Mulai Timer'}
              className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            >
              {isTimerRunning ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3 text-emerald-400" />}
            </button>
            <button
              type="button"
              onClick={() => {
                triggerHaptic(30);
                setSecondsElapsed(0);
                sendRemoteCommand({ type: 'REMOTE_TIMER_RESET' });
                showToast('⏱️ Timer di-reset');
              }}
              title="Reset Timer"
              className="p-1 rounded-lg text-slate-400 hover:text-amber-300 hover:bg-slate-800 transition-colors"
            >
              <RotateCcw className="w-3 h-3" />
            </button>
          </div>

          {/* Fullscreen Button */}
          <button
            type="button"
            onClick={toggleFullscreen}
            className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white transition-colors"
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
        </div>
      </header>

      {/* Main Slide Info Card (supports Left/Right Swipe or Laser Touchpad) */}
      <div className="my-auto space-y-3 py-2">
        {isLaserPadActive ? (
          <div className="space-y-2">
            {/* Pointer Mode & Color Controls */}
            <div className="flex items-center justify-between gap-2 px-1">
              <div className="flex items-center gap-1 bg-slate-900 border border-slate-800 rounded-xl p-1">
                <button
                  type="button"
                  onClick={() => {
                    triggerHaptic(20);
                    setRemotePointerMode('laser');
                  }}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold flex items-center gap-1 transition-colors ${
                    remotePointerMode === 'laser'
                      ? 'bg-rose-600 text-white shadow-sm'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <CircleDot className="w-3 h-3" />
                  <span>Laser</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    triggerHaptic(20);
                    setRemotePointerMode('spotlight');
                  }}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold flex items-center gap-1 transition-colors ${
                    remotePointerMode === 'spotlight'
                      ? 'bg-amber-500 text-slate-950 font-bold shadow-sm'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Sun className="w-3 h-3" />
                  <span>Spotlight</span>
                </button>
              </div>
              {remotePointerMode === 'laser' && (
                <div className="flex items-center gap-1.5 bg-slate-900 border border-slate-800 rounded-xl px-2 py-1">
                  {['#f43f5e', '#38bdf8', '#34d399', '#facc15'].map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setRemoteLaserColor(c)}
                      style={{ backgroundColor: c }}
                      className={`w-4 h-4 rounded-full transition-transform ${
                        remoteLaserColor === c ? 'scale-125 ring-2 ring-white' : 'opacity-70 hover:opacity-100'
                      }`}
                    />
                  ))}
                </div>
              )}
            </div>
            <div
              onPointerDown={(e) => {
                e.currentTarget.setPointerCapture(e.pointerId);
                sendLaserRatio(e.clientX, e.clientY, e.currentTarget);
              }}
              onPointerMove={(e) => {
                if (e.buttons > 0 || e.pointerType === 'touch') {
                  sendLaserRatio(e.clientX, e.clientY, e.currentTarget);
                }
              }}
              onPointerUp={stopRemoteLaser}
              onPointerCancel={stopRemoteLaser}
              className={`relative aspect-video w-full rounded-3xl bg-slate-900/90 border-2 shadow-2xl overflow-hidden touch-none flex flex-col items-center justify-center gap-1.5 ${
                remotePointerMode === 'spotlight' ? 'border-amber-500/40' : 'border-rose-500/40'
              }`}
            >
              {remotePointerMode === 'spotlight' ? (
                <Sun className="w-6 h-6 text-amber-400/80" />
              ) : (
                <CircleDot className="w-6 h-6 text-rose-400/80" />
              )}
              <p className="text-xs font-bold text-slate-200">
                {remotePointerMode === 'spotlight' ? 'Touchpad Spotlight Aktif' : 'Touchpad Laser Aktif'}
              </p>
              <p className="text-[10px] text-slate-400">
                Geser jari di area ini untuk menggerakkan {remotePointerMode === 'spotlight' ? 'sorotan' : 'laser'} di layar
              </p>
              {laserDot && (
                <span
                  style={{
                    left: `${laserDot.x}%`,
                    top: `${laserDot.y}%`,
                    backgroundColor: remotePointerMode === 'spotlight' ? '#facc15' : remoteLaserColor,
                  }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full shadow-[0_0_16px_4px_rgba(244,63,94,0.85)] border border-white pointer-events-none"
                />
              )}
            </div>
          </div>
        ) : (
        <div
          onTouchStart={(e) => {
            const tTouch = e.touches[0];
            if (tTouch) swipeStartRef.current = { x: tTouch.clientX, y: tTouch.clientY };
          }}
          onTouchEnd={(e) => {
            const start = swipeStartRef.current;
            swipeStartRef.current = null;
            const tTouch = e.changedTouches[0];
            if (!start || !tTouch) return;
            const dx = tTouch.clientX - start.x;
            const dy = tTouch.clientY - start.y;
            if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.2) {
              if (dx < 0) handleNext();
              else handlePrev();
            }
          }}
          className="p-4 rounded-3xl bg-slate-900/80 border border-slate-800/90 shadow-2xl space-y-2 backdrop-blur-md"
        >
          <div className="flex items-center justify-between">
            {/* Slide Index Badge (tap to open Quick Slide Jump) */}
            <button
              type="button"
              onClick={() => {
                triggerHaptic(25);
                setShowSlidePicker(true);
              }}
              className="px-3 py-1 rounded-full bg-indigo-500/15 hover:bg-indigo-500/25 border border-indigo-500/30 text-indigo-300 text-xs font-mono font-extrabold tracking-wide flex items-center gap-1.5 transition-colors"
            >
              <Layers className="w-3 h-3" />
              <span>{t('presenter.slide')} {currentIndex + 1} / {totalSlides}</span>
            </button>

            {/* Sub-step indicator */}
            {isClickToReveal && totalSteps > 1 && (
              <span className="px-2.5 py-0.5 rounded-full bg-purple-500/20 border border-purple-500/40 text-purple-300 text-[11px] font-mono font-bold flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-pulse" />
                <span>{t('presenter.step')} {Math.min(revealStep, totalSteps)}/{totalSteps}</span>
              </span>
            )}
          </div>

          <h2 className="text-base sm:text-lg font-bold text-white line-clamp-2 leading-snug">
            {title || `Slide ${currentIndex + 1}`}
          </h2>
          {nextSlideTitle && currentIndex < totalSlides - 1 && (
            <div className="pt-1.5 mt-1.5 border-t border-slate-800/80 flex items-center justify-between gap-2 text-[11px]">
              <span className="text-slate-400 shrink-0 font-semibold">Berikutnya:</span>
              <span className="text-indigo-300 font-medium truncate">
                {nextSlideTitle}
                {nextSlideNotes ? ` — ${nextSlideNotes}` : ''}
              </span>
            </div>
          )}
          <p className="text-[10px] text-slate-500">Geser kiri/kanan pada kartu ini untuk maju/mundur • Ketuk badge slide untuk lompat</p>
        </div>
        )}

        {/* Pocket Teleprompter Notes Accordion */}
        <div className="rounded-3xl bg-slate-900/60 border border-slate-800/80 shadow-xl overflow-hidden transition-all">
          <div
            onClick={() => setIsNotesExpanded(prev => !prev)}
            className="px-4 py-2.5 bg-slate-900/90 border-b border-slate-800/60 flex items-center justify-between cursor-pointer"
          >
            <div className="flex items-center gap-2">
              <FileText className="w-3.5 h-3.5 text-amber-400" />
              <span className="text-xs font-bold text-slate-200">
                {t('presenter.pocketSpeakerNotes')}
              </span>
            </div>
            <div className="flex items-center gap-2">
              {/* Font Sizer */}
              {isNotesExpanded && (
                <div
                  onClick={e => e.stopPropagation()}
                  className="flex items-center gap-1 bg-slate-950 border border-slate-800 rounded-lg px-2 py-0.5"
                >
                  <button
                    type="button"
                    onClick={() => {
                      if (notesFontSize === 'lg') setNotesFontSize('base');
                      else if (notesFontSize === 'base') setNotesFontSize('sm');
                    }}
                    className="text-[10px] text-slate-400 hover:text-white font-bold px-1"
                  >
                    A-
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (notesFontSize === 'sm') setNotesFontSize('base');
                      else if (notesFontSize === 'base') setNotesFontSize('lg');
                    }}
                    className="text-[10px] text-slate-400 hover:text-white font-bold px-1"
                  >
                    A+
                  </button>
                </div>
              )}
              {isNotesExpanded ? (
                <ChevronUp className="w-4 h-4 text-slate-400" />
              ) : (
                <ChevronDown className="w-4 h-4 text-slate-400" />
              )}
            </div>
          </div>

          {isNotesExpanded && (
            <div
              className={`p-4 max-h-40 overflow-y-auto leading-relaxed select-text text-slate-300 font-sans ${
                notesFontSize === 'sm'
                  ? 'text-xs'
                  : notesFontSize === 'base'
                  ? 'text-sm'
                  : 'text-base font-medium'
              }`}
            >
              {notes.trim() ? (
                notes
              ) : (
                <span className="italic text-slate-500 text-xs">
                  {t('presenter.noNotesForSlide')}
                </span>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Quick Stage Tools Toolbar */}
      <div className="flex items-center gap-1.5 p-1.5 rounded-2xl bg-slate-900/90 border border-slate-800/80 mb-3 shrink-0 shadow-lg overflow-x-auto no-scrollbar">
        {/* Black Screen */}
        <button
          type="button"
          onClick={() => handleBlankMode('black')}
          className={`px-2.5 py-2 rounded-xl text-[11px] font-semibold flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 transition-colors ${
            blankMode === 'black'
              ? 'bg-purple-600 text-white font-bold shadow-md shadow-purple-600/30'
              : 'bg-slate-950 text-slate-300 hover:text-white'
          }`}
        >
          <span className="w-2 h-2 rounded-full bg-black border border-slate-600 shrink-0" />
          <span>{t('presenter.blackScreenBtn')}</span>
        </button>

        {/* White Screen */}
        <button
          type="button"
          onClick={() => handleBlankMode('white')}
          className={`px-2.5 py-2 rounded-xl text-[11px] font-semibold flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 transition-colors ${
            blankMode === 'white'
              ? 'bg-purple-600 text-white font-bold shadow-md shadow-purple-600/30'
              : 'bg-slate-950 text-slate-300 hover:text-white'
          }`}
        >
          <span className="w-2 h-2 rounded-full bg-white border border-slate-300 shrink-0" />
          <span>{t('presenter.whiteScreenBtn')}</span>
        </button>

        {/* Laser Touchpad Toggle */}
        <button
          type="button"
          onClick={() => {
            triggerHaptic(30);
            setIsLaserPadActive((prev) => {
              if (prev) stopRemoteLaser();
              return !prev;
            });
          }}
          title="Touchpad Laser Pointer"
          className={`px-2.5 py-2 rounded-xl text-[11px] font-semibold flex items-center gap-1 whitespace-nowrap shrink-0 transition-colors border ${
            isLaserPadActive
              ? 'bg-rose-600 text-white border-rose-400 font-bold shadow-md shadow-rose-600/30'
              : 'bg-slate-950 border-slate-800 text-rose-400 hover:text-rose-300'
          }`}
        >
          <CircleDot className="w-3.5 h-3.5" />
          <span>Laser</span>
        </button>

        {/* Confetti */}
        <button
          type="button"
          onClick={handleConfetti}
          title={t('presenter.celebrationConfetti')}
          className="p-2 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-300 hover:bg-amber-500/25 transition-colors"
        >
          <PartyPopper className="w-4 h-4" />
        </button>

        {/* Quick Transition Switcher */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setShowTransitionMenu(prev => !prev)}
            title={t('presenter.slideTransitionEffect')}
            className={`p-2 rounded-xl transition-colors border ${
              showTransitionMenu
                ? 'bg-indigo-600/30 text-indigo-300 border-indigo-500/50'
                : 'bg-slate-950 border-slate-800 text-indigo-400 hover:bg-slate-900'
            }`}
          >
            <Sparkles className="w-4 h-4" />
          </button>
          {showTransitionMenu && (
            <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl p-2 z-50 flex flex-col gap-1 w-48 backdrop-blur-xl animate-in zoom-in-95">
              <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-2 py-0.5 border-b border-slate-800/80 mb-1">
                {t('presenter.slideTransitionEffect')}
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
                  onClick={() => handleSelectTransition(opt.id)}
                  className={`w-full text-left px-2.5 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-2 transition-colors ${
                    transitionEffect === opt.id
                      ? 'bg-indigo-600 text-white shadow-xs'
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

        {/* Reactions */}
        {['👏', '🔥', '💡'].map(emoji => (
          <button
            key={emoji}
            type="button"
            onClick={() => handleReaction(emoji)}
            className="p-2 rounded-xl bg-slate-950 text-base hover:scale-110 active:scale-95 transition-transform"
          >
            {emoji}
          </button>
        ))}
      </div>

      {/* Massive Ergonomic Touch Buttons */}
      <div className="flex items-center gap-3 h-24 sm:h-28 shrink-0">
        {/* Previous Button */}
        <button
          type="button"
          onClick={handlePrev}
          disabled={currentIndex === 0}
          className="w-1/3 h-full rounded-3xl bg-slate-800/90 hover:bg-slate-700/90 active:bg-slate-700 active:scale-95 disabled:opacity-30 border border-slate-700/80 text-white font-bold flex flex-col items-center justify-center gap-1 transition-all shadow-xl"
        >
          <ChevronLeft className="w-8 h-8 text-slate-300" />
          <span className="text-xs uppercase tracking-wider text-slate-400">
            {t('presenter.advanceBackward')}
          </span>
        </button>

        {/* Next Button (Primary Action) */}
        <button
          type="button"
          onClick={handleNext}
          disabled={currentIndex === totalSlides - 1 && (!isClickToReveal || revealStep >= totalSteps)}
          className="w-2/3 h-full rounded-3xl bg-gradient-to-r from-indigo-600 via-indigo-500 to-violet-600 hover:from-indigo-500 hover:to-violet-500 active:from-indigo-700 active:to-violet-700 active:scale-95 disabled:opacity-30 text-white font-extrabold flex flex-col items-center justify-center gap-1 transition-all shadow-2xl shadow-indigo-600/40 border border-indigo-400/40"
        >
          <ChevronRight className="w-9 h-9 text-white" />
          <span className="text-xs uppercase tracking-widest text-indigo-100">
            {isClickToReveal && totalSteps > 1 && revealStep < totalSteps
              ? `${t('presenter.nextStep')} (${revealStep}/${totalSteps})`
              : t('presenter.advanceForward')}
          </span>
        </button>
      </div>

      {/* Quick Slide Jump Picker Modal */}
      {showSlidePicker && (
        <div
          onClick={() => setShowSlidePicker(false)}
          className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4 animate-in fade-in duration-150"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-t-3xl sm:rounded-3xl shadow-2xl p-4 max-h-[70vh] flex flex-col"
          >
            <div className="flex items-center justify-between pb-3 border-b border-slate-800 mb-2">
              <div className="flex items-center gap-2 text-indigo-400">
                <Layers className="w-4 h-4" />
                <span className="text-xs font-bold text-slate-100 uppercase tracking-wider">
                  Lompat ke Slide ({totalSlides})
                </span>
              </div>
              <button
                type="button"
                onClick={() => setShowSlidePicker(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="overflow-y-auto space-y-1.5 pr-1">
              {Array.from({ length: totalSlides }).map((_, idx) => {
                const label = slideTitles[idx] || `Slide ${idx + 1}`;
                const active = idx === currentIndex;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      triggerHaptic(30);
                      sendRemoteCommand({ type: 'REMOTE_GO_TO_SLIDE', index: idx });
                      setShowSlidePicker(false);
                    }}
                    className={`w-full text-left px-3 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-2.5 transition-colors ${
                      active
                        ? 'bg-indigo-600 text-white'
                        : 'bg-slate-950/70 hover:bg-slate-800 text-slate-200 border border-slate-800/70'
                    }`}
                  >
                    <span className="px-2 py-0.5 rounded-md bg-black/25 font-mono text-[10px]">
                      {idx + 1}
                    </span>
                    <span className="truncate">{label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Toast Overlay */}
      {feedbackToast && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 px-4 py-2 bg-slate-900 border border-indigo-500/80 text-white text-xs font-bold rounded-2xl shadow-2xl animate-in fade-in zoom-in-95 duration-150">
          {feedbackToast}
        </div>
      )}
    </div>
  );
};
