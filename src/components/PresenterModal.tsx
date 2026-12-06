import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useTranslation } from '../i18n/PolyglotContext';
import { useTheme, disableTransitions } from '../theme/ThemeContext';
import { Slide, DesignElement, DesignProject } from '../types';
import { ElementRenderer } from './ElementRenderer';
import { getSlideBackground } from '../utils/slideStyle';
import confetti from 'canvas-confetti';
import { soundEffects } from '../utils/audioEffects';
import {
  getTransitionInClass,
  getTransitionOutClass,
  resolveSlideTransitions,
  getStaggeredElements,
} from '../utils/slideTransitionUtils';
import { PresenterPodiumMode } from './presenter/PresenterPodiumMode';
import { PresenterNotesDrawer } from './presenter/PresenterNotesDrawer';
import { PresenterShortcutsHud } from './presenter/PresenterShortcutsHud';
import { PresenterAudioRecorder } from './presenter/PresenterAudioRecorder';
import { PresenterTopBar } from './presenter/PresenterTopBar';
import { PresenterPenToolbar } from './presenter/PresenterPenToolbar';
import { PresenterSlideNavigator } from './presenter/PresenterSlideNavigator';
import { PresenterFloatingHud } from './presenter/PresenterFloatingHud';
import {
  PresenterLivePollModal,
  LivePollState,
  DEFAULT_POLL_STATE,
} from './presenter/PresenterLivePollModal';
import { PresenterRehearsalModal } from './presenter/PresenterRehearsalModal';
import { PresenterWebcamOverlay } from './presenter/PresenterWebcamOverlay';
import { PresenterRemoteModal } from './presenter/PresenterRemoteModal';
import { API_BASE } from '../utils/apiClient';

interface PresenterModalProps {
  project?: DesignProject;
  slides: Slide[];
  projectTitle?: string;
  initialSlideIndex?: number;
  onUpdateSlideNotes?: (slideId: string, notes: string) => void;
  onClose: () => void;
}

interface DoodleStroke {
  color: string;
  width: number;
  points: Array<{ x: number; y: number }>;
}

export const PresenterModal: React.FC<PresenterModalProps> = ({
  project,
  slides,
  projectTitle,
  initialSlideIndex = 0,
  onUpdateSlideNotes,
  onClose,
}) => {
  const { t } = useTranslation();
  const { theme: appTheme } = useTheme();
  const [presenterTheme, setPresenterTheme] = useState<'dark' | 'light'>(appTheme);
  const [stageColor, setStageColor] = useState<string>(() => {
    return appTheme === 'dark' ? '#070a12' : '#e2e8f0';
  });

  // Sync presenter theme with app theme
  useEffect(() => {
    setPresenterTheme(appTheme);
    setStageColor(appTheme === 'dark' ? '#070a12' : '#e2e8f0');
  }, [appTheme]);

  const togglePresenterTheme = useCallback(() => {
    const enable = disableTransitions();
    setPresenterTheme(prev => {
      const next = prev === 'dark' ? 'light' : 'dark';
      try {
        localStorage.setItem('designflow_presenter_theme', next);
      } catch { }
      setStageColor(next === 'dark' ? '#070a12' : '#e2e8f0');
      return next;
    });
    enable();
  }, []);
  // Lock body overflow while presenter modal is mounted to prevent horizontal/vertical browser scrollbars
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  const [currentIndex, setCurrentIndex] = useState(initialSlideIndex);
  const [isNavigating, setIsNavigating] = useState(false);
  const [activeExitClass, setActiveExitClass] = useState('');
  const [navDirection, setNavDirection] = useState<'forward' | 'backward'>('forward');
  const [isWebcamActive, setIsWebcamActive] = useState(false);
  const [isRemoteModalOpen, setIsRemoteModalOpen] = useState(false);
  const [remoteSessionId] = useState(() => `remote_${Math.random().toString(36).slice(2, 8)}`);
  const remoteWsRef = useRef<WebSocket | null>(null);
  const remoteHandlerRef = useRef<((d: any) => void) | null>(null);
  const [isClickToReveal, setIsClickToReveal] = useState(false);
  const [revealStep, setRevealStep] = useState(1);
  // Prototype navigation history: slides visited through linkToSlideId hotspots,
  // so Backspace / Alt+← can return to where the user came from.
  const protoHistoryRef = useRef<number[]>([]);
  const [secondsElapsed, setSecondsElapsed] = useState(0);
  const [slideSecondsElapsed, setSlideSecondsElapsed] = useState(0);
  const [slideDurations, setSlideDurations] = useState<Record<number, number>>({});
  const [showRehearsalModal, setShowRehearsalModal] = useState(false);
  const [targetMinutes, setTargetMinutes] = useState<number>(0);
  const [isTimerRunning, setIsTimerRunning] = useState(true);
  const [showNotes, setShowNotes] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [blankMode, setBlankMode] = useState<'none' | 'black' | 'white'>('none');
  const [isLaserActive, setIsLaserActive] = useState(false);
  const [isSpotlightActive, setIsSpotlightActive] = useState(false);
  const [isPodiumMode, setIsPodiumMode] = useState(false);
  const [laserColor, setLaserColor] = useState('#f43f5e');
  const [isPenActive, setIsPenActive] = useState(false);
  const [penColor, setPenColor] = useState('#f43f5e');
  const [penWidth, setPenWidth] = useState<number>(4);
  const [showSlideNavigator, setShowSlideNavigator] = useState(false);
  const [navSearch, setNavSearch] = useState('');
  const [isSoundMuted, setIsSoundMuted] = useState(!soundEffects.isSoundEnabled());
  const [laserPos, setLaserPos] = useState({ x: -100, y: -100 });
  const trailCanvasRef = useRef<HTMLCanvasElement>(null);
  const trailPointsRef = useRef<Array<{ x: number; y: number; time: number }>>([]);
  const [isAutoPlay, setIsAutoPlay] = useState(false);
  const [autoPlayInterval, setAutoPlayInterval] = useState(5);
  const [autoPlayRemaining, setAutoPlayRemaining] = useState(5);
  const [transitionEffect, setTransitionEffect] = useState<
    'fade' | 'slide' | 'slide-vertical' | 'zoom' | 'flip-cube' | 'blur-fade'
  >('fade');
  const remoteChannelRef = useRef<BroadcastChannel | null>(null);

  const TRANSITIONS_LIST: Array<'fade' | 'slide' | 'slide-vertical' | 'zoom' | 'flip-cube' | 'blur-fade'> = [
    'fade',
    'slide',
    'slide-vertical',
    'zoom',
    'flip-cube',
    'blur-fade',
  ];

  const cycleTransitionEffect = useCallback((direction: 'forward' | 'backward' = 'forward') => {
    const curIdx = TRANSITIONS_LIST.indexOf(transitionEffect);
    const nextIdx =
      direction === 'forward'
        ? (curIdx + 1) % TRANSITIONS_LIST.length
        : (curIdx - 1 + TRANSITIONS_LIST.length) % TRANSITIONS_LIST.length;
    const nextEffect = TRANSITIONS_LIST[nextIdx];
    setTransitionEffect(nextEffect);
    soundEffects.playClick();

    // Broadcast to Layar Audiens & Remote
    channelRef.current?.postMessage({
      type: 'SYNC_PROJECT',
      slides,
      currentIndex,
      blankMode,
      transitionEffect: nextEffect,
    });
    remoteChannelRef.current?.postMessage({
      type: 'REMOTE_SYNC_STATE',
      currentIndex,
      totalSlides: slides.length,
      title: slides[currentIndex]?.title || `Slide ${currentIndex + 1}`,
      notes: slides[currentIndex]?.notes || '',
      blankMode,
      revealStep,
      totalSteps: slides[currentIndex]?.elements?.filter(e => !e.hidden).length || 0,
      isClickToReveal,
      secondsElapsed,
      transitionEffect: nextEffect,
    });

    const nameMap: Record<string, string> = {
      fade: t('presenter.transFade'),
      slide: t('presenter.transSlide'),
      'slide-vertical': t('presenter.transSlideV'),
      zoom: t('presenter.transZoom'),
      'flip-cube': t('presenter.transFlip'),
      'blur-fade': t('presenter.transBlur'),
    };
    setSoundToast(`${t('presenter.transitionNotification')}: ${nameMap[nextEffect] || nextEffect} [T]`);
  }, [transitionEffect, slides, currentIndex, blankMode, revealStep, isClickToReveal, secondsElapsed, t]);
  const [notesFontSize, setNotesFontSize] = useState<'sm' | 'base' | 'lg' | 'xl'>('base');
  const [jumpBuffer, setJumpBuffer] = useState<string>('');
  const jumpTimerRef = useRef<any>(null);
  const [showHelpOverlay, setShowHelpOverlay] = useState(false);
  const [soundToast, setSoundToast] = useState<string | null>(null);
  const [reactions, setReactions] = useState<Array<{ id: number; emoji: string; left: number }>>([]);
  const [showPresenterOptions, setShowPresenterOptions] = useState(false);
  const [showReactionMenu, setShowReactionMenu] = useState(false);
  const [showAudioRecorder, setShowAudioRecorder] = useState(false);
  const [livePoll, setLivePoll] = useState<LivePollState>(DEFAULT_POLL_STATE);
  const [isControlsIdle, setIsControlsIdle] = useState(false);
  const [isTeleprompterRunning, setIsTeleprompterRunning] = useState(false);
  const [teleprompterSpeed, setTeleprompterSpeed] = useState<number>(1);
  const [qaTimer, setQaTimer] = useState<{
    active: boolean;
    remainingSeconds: number;
    label?: string;
  } | null>(null);
  const [qaQuestions, setQaQuestions] = useState<
    Array<{ id: string; author: string; text: string; timestamp: number }>
  >([]);
  const [pinnedQuestionId, setPinnedQuestionId] = useState<string | null>(null);
  const [showQaQueue, setShowQaQueue] = useState(false);

  const notesTextareaRef = useRef<HTMLTextAreaElement>(null);
  const podiumTextareaRef = useRef<HTMLTextAreaElement>(null);
  const touchStartXRef = useRef<number | null>(null);
  const touchStartYRef = useRef<number | null>(null);
  const idleTimerRef = useRef<any>(null);
  const optionsMenuRef = useRef<HTMLDivElement>(null);
  const reactionMenuRef = useRef<HTMLDivElement>(null);
  const slideAreaRef = useRef<HTMLDivElement>(null);
  const slideContainerRef = useRef<HTMLDivElement>(null);
  const penCanvasRef = useRef<HTMLCanvasElement>(null);
  const isDrawingRef = useRef(false);
  const lastPenPosRef = useRef<{ x: number; y: number } | null>(null);
  const strokesRef = useRef<DoodleStroke[]>([]);
  const slideDoodlesRef = useRef<Record<string, DoodleStroke[]>>({});
  const currentStrokeRef = useRef<DoodleStroke | null>(null);
  const channelRef = useRef<BroadcastChannel | null>(null);

  const [windowDimensions, setWindowDimensions] = useState({
    width: typeof window !== 'undefined' ? window.innerWidth : 1920,
    height: typeof window !== 'undefined' ? window.innerHeight : 1080,
  });
  const [slideAreaBounds, setSlideAreaBounds] = useState<{ width: number; height: number }>({
    width: 0,
    height: 0,
  });
  const [liveInteractiveOverrides, setLiveInteractiveOverrides] = useState<Record<string, Partial<DesignElement>>>({});

  const slidesRef = useRef(slides);
  slidesRef.current = slides;
  const currentIndexRef = useRef(currentIndex);
  currentIndexRef.current = currentIndex;
  const blankModeRef = useRef(blankMode);
  blankModeRef.current = blankMode;
  const transitionEffectRef = useRef(transitionEffect);
  transitionEffectRef.current = transitionEffect;
  const isClickToRevealRef = useRef(isClickToReveal);
  isClickToRevealRef.current = isClickToReveal;
  const revealStepRef = useRef(revealStep);
  revealStepRef.current = revealStep;
  const liveInteractiveOverridesRef = useRef(liveInteractiveOverrides);
  liveInteractiveOverridesRef.current = liveInteractiveOverrides;
  const livePollRef = useRef(livePoll);
  livePollRef.current = livePoll;
  const qaTimerRef = useRef(qaTimer);
  qaTimerRef.current = qaTimer;
  const pinnedQuestionRef = useRef<{ id: string; author: string; text: string } | null>(null);
  pinnedQuestionRef.current = qaQuestions.find((q) => q.id === pinnedQuestionId) || null;
  const redoStrokesMapRef = useRef<Record<string, DoodleStroke[]>>({});

  const handleUpdateInteractiveOverride = (elId: string, updates: Partial<DesignElement>) => {
    const next = {
      ...liveInteractiveOverridesRef.current,
      [elId]: {
        ...liveInteractiveOverridesRef.current[elId],
        ...updates,
      },
    };
    liveInteractiveOverridesRef.current = next;
    setLiveInteractiveOverrides(next);
    channelRef.current?.postMessage({
      type: 'INTERACTIVE_OVERRIDE',
      overrides: next,
    });
  };

  const handleToggleClickToReveal = (val?: boolean) => {
    const next = val !== undefined ? val : !isClickToRevealRef.current;
    isClickToRevealRef.current = next;
    setIsClickToReveal(next);
    channelRef.current?.postMessage({
      type: 'REVEAL_STEP',
      step: revealStepRef.current,
      isClickToReveal: next,
    });
  };

  const resetIdleTimer = useCallback(() => {
    setIsControlsIdle(false);
    if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
    if (isPodiumMode) return;
    idleTimerRef.current = setTimeout(() => {
      if (
        !showPresenterOptions &&
        !showReactionMenu &&
        !showSlideNavigator &&
        !showHelpOverlay &&
        !livePoll.isOpen
      ) {
        setIsControlsIdle(true);
      }
    }, 3000);
  }, [
    isPodiumMode,
    showPresenterOptions,
    showReactionMenu,
    showSlideNavigator,
    showHelpOverlay,
    livePoll.isOpen,
  ]);

  useEffect(() => {
    const handleActivity = () => resetIdleTimer();
    window.addEventListener('mousemove', handleActivity);
    window.addEventListener('keydown', handleActivity);
    window.addEventListener('touchstart', handleActivity);
    resetIdleTimer();
    return () => {
      if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
      window.removeEventListener('mousemove', handleActivity);
      window.removeEventListener('keydown', handleActivity);
      window.removeEventListener('touchstart', handleActivity);
    };
  }, [resetIdleTimer]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (optionsMenuRef.current && !optionsMenuRef.current.contains(e.target as Node)) {
        setShowPresenterOptions(false);
      }
      if (reactionMenuRef.current && !reactionMenuRef.current.contains(e.target as Node)) {
        setShowReactionMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const [recentReactionTally, setRecentReactionTally] = useState<Record<string, number>>({});
  const reactionTimerRef = useRef<any>(null);

  const triggerFloatingReaction = (emoji: string) => {
    const id = Date.now() + Math.random();
    const left = Math.floor(Math.random() * 70) + 15;
    setReactions(prev => [...prev.slice(-15), { id, emoji, left }]);
    setTimeout(() => {
      setReactions(prev => prev.filter(r => r.id !== id));
    }, 2200);

    setRecentReactionTally(prev => ({
      ...prev,
      [emoji]: (prev[emoji] || 0) + 1,
    }));
    if (reactionTimerRef.current) clearTimeout(reactionTimerRef.current);
    reactionTimerRef.current = setTimeout(() => {
      setRecentReactionTally({});
    }, 3500);
  };

  useEffect(() => {
    const el = slideAreaRef.current;
    if (!el) return;
    const updateSize = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        setSlideAreaBounds({ width: rect.width, height: rect.height });
      }
    };
    updateSize();
    const ro = new ResizeObserver(updateSize);
    ro.observe(el);
    return () => ro.disconnect();
  }, [showNotes, isFullscreen, isPodiumMode]);

  const handleUpdatePoll = (nextPoll: LivePollState) => {
    setLivePoll(nextPoll);
    channelRef.current?.postMessage({
      type: 'SYNC_POLL',
      poll: nextPoll,
    });
  };

  // Stable broadcast channel lifetime (created once, torn down on unmount)
  useEffect(() => {
    channelRef.current = new BroadcastChannel('designflow_presentation');

    channelRef.current.onmessage = event => {
      if (event.data?.type === 'REQUEST_SYNC') {
        channelRef.current?.postMessage({
          type: 'SYNC_PROJECT',
          slides: slidesRef.current,
          currentIndex: currentIndexRef.current,
          blankMode: blankModeRef.current,
          transitionEffect: transitionEffectRef.current,
          isClickToReveal: isClickToRevealRef.current,
          revealStep: revealStepRef.current,
          liveInteractiveOverrides: liveInteractiveOverridesRef.current,
          livePoll: livePollRef.current,
          qaTimer: qaTimerRef.current,
          pinnedQuestion: pinnedQuestionRef.current,
        });
        channelRef.current?.postMessage({
          type: 'SYNC_POLL',
          poll: livePollRef.current,
        });
      } else if (event.data?.type === 'SLIDE_CHANGE' && typeof event.data.index === 'number') {
        setCurrentIndex(event.data.index);
        soundEffects.playSlideTransition();
      } else if (event.data?.type === 'BLANK_MODE' && event.data.mode) {
        setBlankMode(event.data.mode);
      } else if (event.data?.type === 'REACTION' && event.data.emoji) {
        triggerFloatingReaction(event.data.emoji);
        soundEffects.playPop();
      } else if (event.data?.type === 'AUDIENCE_QUESTION' && event.data.question) {
        const q = event.data.question;
        setQaQuestions(prev => {
          if (prev.some(item => item.id === q.id)) return prev;
          return [q, ...prev];
        });
        soundEffects.playPop();
        setSoundToast(`💬 Pertanyaan baru dari ${q.author || 'Audiens'}`);
        setTimeout(() => setSoundToast(null), 2000);
      }
    };

    return () => {
      channelRef.current?.close();
    };
  }, []);

  // Sync state updates without closing the channel
  useEffect(() => {
    try {
      localStorage.setItem(
        'designflow_audience_state',
        JSON.stringify({ slides, currentIndex, blankMode, transitionEffect, isClickToReveal, revealStep })
      );
    } catch { }

    channelRef.current?.postMessage({
      type: 'SYNC_PROJECT',
      slides,
      currentIndex,
      blankMode,
      transitionEffect,
      isClickToReveal,
      revealStep,
      liveInteractiveOverrides,
    });
  }, [slides, currentIndex, blankMode, transitionEffect, isClickToReveal, revealStep, liveInteractiveOverrides]);

  useEffect(() => {
    if (!isLaserActive && !isSpotlightActive) {
      channelRef.current?.postMessage({
        type: 'LASER_MOVE',
        pos: null,
      });
    }
  }, [isLaserActive, isSpotlightActive]);

  const openAudienceWindow = () => {
    window.open(
      '/?mode=audience',
      'DesignFlowAudienceScreen',
      'width=1280,height=720,menubar=no,toolbar=no'
    );
  };

  const downloadSpeakerNotes = () => {
    const title = projectTitle || 'Presentasi';
    const lines = [
      `# Naskah Pembicara: ${title}`,
      `Total Slide: ${slides.length} | Dibuat dengan DesignFlow Studio`,
      '',
      '============================================================',
      '',
    ];

    slides.forEach((s, idx) => {
      lines.push(`## Slide ${idx + 1}: ${s.title}`);
      lines.push(
        s.notes && s.notes.trim() ? s.notes.trim() : '*(Tidak ada catatan khusus untuk slide ini)*'
      );
      lines.push('');
      lines.push('------------------------------------------------------------');
      lines.push('');
    });

    const blob = new Blob([lines.join('\n')], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${title.toLowerCase().replace(/[^a-z0-9]/g, '_')}_naskah_pembicara.md`;
    link.click();
    URL.revokeObjectURL(url);
    confetti({ particleCount: 40, spread: 45, origin: { y: 0.6 } });
  };

  const printSpeakerHandout = () => {
    const title = projectTitle || project?.title || 'Presentasi';
    const printWindow = window.open('', '_blank');
    if (!printWindow) return;

    const escapeLocalHtml = (str: string) => {
      if (!str) return '';
      return str
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
    };

    const slidesHtml = slides
      .map((s, idx) => {
        const noteHtml =
          s.notes && s.notes.trim()
            ? escapeLocalHtml(s.notes).replace(/\n/g, '<br/>')
            : `<em style="color: #94a3b8;">${escapeLocalHtml(t('presenter.noNotesForSlide'))}</em>`;
        return `
        <div class="slide-handout-row">
          <div class="slide-meta">
            <span class="slide-badge">Slide ${idx + 1}</span>
            <h3 class="slide-title">${escapeLocalHtml(s.title || `Slide ${idx + 1}`)}</h3>
            <div class="slide-stats">${s.elements.length} ${escapeLocalHtml(t('presenter.elements') || 'elemen')} | Preset: ${escapeLocalHtml(s.presetName || '16:9')}</div>
          </div>
          <div class="slide-notes-box">
            <div class="notes-header">${escapeLocalHtml(t('presenter.speakerNotes'))}:</div>
            <div class="notes-body">${noteHtml}</div>
          </div>
        </div>
      `;
      })
      .join('');

    printWindow.document.write(`
      <!DOCTYPE html>
      <html lang="id">
      <head>
        <meta charset="UTF-8">
        <title>${escapeLocalHtml(t('presenter.speakerHandout') || 'Handout Pembicara')} - ${escapeLocalHtml(title)}</title>
        <style>
          * { box-sizing: border-box; margin: 0; padding: 0; }
          body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; padding: 32px; color: #1e293b; background: #ffffff; }
          .handout-header { margin-bottom: 24px; padding-bottom: 16px; border-bottom: 2px solid #e2e8f0; display: flex; justify-content: space-between; align-items: flex-end; }
          .handout-header h1 { font-size: 22px; font-weight: 800; color: #0f172a; }
          .handout-header p { font-size: 12px; color: #64748b; margin-top: 4px; }
          .actions { display: flex; gap: 8px; align-items: center; }
          .btn-action { background: #f1f5f9; color: #334155; border: 1px solid #cbd5e1; padding: 8px 14px; border-radius: 8px; font-weight: 600; font-size: 12px; cursor: pointer; transition: all 0.2s; }
          .btn-action:hover { background: #e2e8f0; }
          .btn-print { background: #6366f1; color: white; border: none; padding: 8px 16px; border-radius: 8px; font-weight: 600; font-size: 12px; cursor: pointer; }
          .btn-print:hover { background: #4f46e5; }
          .slide-handout-row { display: grid; grid-template-columns: 240px 1fr; gap: 20px; padding: 18px 0; border-bottom: 1px solid #e2e8f0; page-break-inside: avoid; }
          .slide-badge { display: inline-block; font-size: 11px; font-weight: 700; background: #e0e7ff; color: #4338ca; padding: 2px 8px; border-radius: 6px; margin-bottom: 6px; }
          .slide-title { font-size: 15px; font-weight: 700; color: #1e293b; margin-bottom: 4px; }
          .slide-stats { font-size: 11px; color: #94a3b8; font-family: monospace; }
          .slide-notes-box { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 14px 16px; }
          .notes-header { font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: #6366f1; margin-bottom: 8px; }
          .notes-body { font-size: 13px; line-height: 1.6; color: #334155; }
          .ruled-lines-box { display: none; padding-top: 4px; }
          .ruled-line { border-bottom: 1px dashed #cbd5e1; height: 24px; width: 100%; }
          body.mode-3up .notes-body { display: none; }
          body.mode-3up .ruled-lines-box { display: block; }
          body.mode-3up .notes-header:after { content: " (Catatan Peserta / Catatan Penguji)"; font-weight: normal; color: #64748b; }
          body.mode-3up .slide-handout-row { padding: 14px 0; min-height: 190px; }
          @media print {
            .btn-action, .btn-print, .actions { display: none; }
            body { padding: 10mm 12mm; }
            .slide-handout-row { page-break-inside: avoid; }
          }
        </style>
      </head>
      <body>
        <div class="handout-header">
          <div>
            <h1>${escapeLocalHtml(title)}</h1>
            <p>${escapeLocalHtml(t('presenter.speakerHandout') || 'Handout Naskah Pembicara')} (${slides.length} Slide) | DesignFlow Studio</p>
          </div>
          <div class="actions">
            <button class="btn-action" onclick="document.body.classList.toggle('mode-3up');">
              ${escapeLocalHtml(t('presenter.switchLayout') || 'Ganti Layout: 3-Up Garis Seminar / Naskah')}
            </button>
            <button class="btn-print" onclick="window.print()">${escapeLocalHtml(t('presenter.printDoc'))}</button>
          </div>
        </div>
        <div class="handout-content">
          ${slides.map((s, idx) => {
            const noteHtml =
              s.notes && s.notes.trim()
                ? escapeLocalHtml(s.notes).replace(/\n/g, '<br/>')
                : `<em style="color: #94a3b8;">${escapeLocalHtml(t('presenter.noNotesForSlide'))}</em>`;
            return `
            <div class="slide-handout-row">
              <div class="slide-meta">
                <span class="slide-badge">Slide ${idx + 1}</span>
                <h3 class="slide-title">${escapeLocalHtml(s.title || `Slide ${idx + 1}`)}</h3>
                <div class="slide-stats">${s.elements.length} ${escapeLocalHtml(t('presenter.elements') || 'elemen')} | Preset: ${escapeLocalHtml(s.presetName || '16:9')}</div>
              </div>
              <div class="slide-notes-box">
                <div class="notes-header">${escapeLocalHtml(t('presenter.speakerNotes'))}:</div>
                <div class="notes-body">${noteHtml}</div>
                <div class="ruled-lines-box">
                  <div class="ruled-line"></div>
                  <div class="ruled-line"></div>
                  <div class="ruled-line"></div>
                  <div class="ruled-line"></div>
                  <div class="ruled-line"></div>
                </div>
              </div>
            </div>
          `;
          }).join('')}
        </div>
        <script>
          window.onload = function() {
            setTimeout(function() { window.print(); }, 250);
          };
        </script>
      </body>
      </html>
    `);
    printWindow.document.close();
  };

  const redrawCanvasStrokes = () => {
    const canvas = penCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    strokesRef.current.forEach(stroke => {
      if (stroke.points.length < 2) return;
      ctx.strokeStyle = stroke.color;
      ctx.lineWidth = stroke.width || 4;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(stroke.points[0].x, stroke.points[0].y);
      for (let i = 1; i < stroke.points.length; i++) {
        ctx.lineTo(stroke.points[i].x, stroke.points[i].y);
      }
      ctx.stroke();
    });
  };

  const broadcastStrokes = (strokes: DoodleStroke[]) => {
    channelRef.current?.postMessage({
      type: 'SYNC_STROKES',
      strokes,
    });
  };

  const undoPenStroke = () => {
    if (strokesRef.current.length === 0) return;
    const popped = strokesRef.current.pop();
    if (popped && currentSlide?.id) {
      if (!redoStrokesMapRef.current[currentSlide.id]) {
        redoStrokesMapRef.current[currentSlide.id] = [];
      }
      redoStrokesMapRef.current[currentSlide.id].push(popped);
      slideDoodlesRef.current[currentSlide.id] = [...strokesRef.current];
    }
    redrawCanvasStrokes();
    broadcastStrokes(strokesRef.current);
  };

  const redoPenStroke = () => {
    if (!currentSlide?.id) return;
    const slideRedo = redoStrokesMapRef.current[currentSlide.id];
    if (!slideRedo || slideRedo.length === 0) return;
    const strokeToRestore = slideRedo.pop();
    if (strokeToRestore) {
      strokesRef.current.push(strokeToRestore);
      slideDoodlesRef.current[currentSlide.id] = [...strokesRef.current];
      redrawCanvasStrokes();
      broadcastStrokes(strokesRef.current);
    }
  };

  const clearPenCanvas = () => {
    strokesRef.current = [];
    currentStrokeRef.current = null;
    if (currentSlide?.id) {
      slideDoodlesRef.current[currentSlide.id] = [];
      redoStrokesMapRef.current[currentSlide.id] = [];
    }
    const canvas = penCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (ctx) ctx.clearRect(0, 0, canvas.width, canvas.height);
    broadcastStrokes([]);
  };

  const switchSlidePenDoodles = (fromSlideId?: string, toSlideId?: string): DoodleStroke[] => {
    if (fromSlideId) {
      slideDoodlesRef.current[fromSlideId] = [...strokesRef.current];
    }
    const targetStrokes = (toSlideId && slideDoodlesRef.current[toSlideId])
      ? [...slideDoodlesRef.current[toSlideId]]
      : [];
    strokesRef.current = targetStrokes;
    currentStrokeRef.current = null;
    redrawCanvasStrokes();
    broadcastStrokes(targetStrokes);
    return targetStrokes;
  };

  const getCanvasCoords = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = penCanvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * canvas.width,
      y: ((e.clientY - rect.top) / rect.height) * canvas.height,
    };
  };

  const handlePenPointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isPenActive) return;
    isDrawingRef.current = true;
    const coords = getCanvasCoords(e);
    lastPenPosRef.current = coords;
    currentStrokeRef.current = {
      color: penColor,
      width: penWidth,
      points: [coords],
    };
  };

  const handlePenPointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isPenActive || !isDrawingRef.current || !lastPenPosRef.current) return;
    const canvas = penCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const coords = getCanvasCoords(e);
    currentStrokeRef.current?.points.push(coords);

    ctx.strokeStyle = penColor;
    ctx.lineWidth = penWidth;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    ctx.beginPath();
    ctx.moveTo(lastPenPosRef.current.x, lastPenPosRef.current.y);
    ctx.lineTo(coords.x, coords.y);
    ctx.stroke();

    lastPenPosRef.current = coords;
  };

  const handlePenPointerUp = () => {
    if (currentStrokeRef.current && currentStrokeRef.current.points.length > 1) {
      strokesRef.current.push(currentStrokeRef.current);
      if (currentSlide?.id) {
        slideDoodlesRef.current[currentSlide.id] = [...strokesRef.current];
        redoStrokesMapRef.current[currentSlide.id] = [];
      }
      broadcastStrokes(strokesRef.current);
    }
    currentStrokeRef.current = null;
    isDrawingRef.current = false;
    lastPenPosRef.current = null;
  };

  useEffect(() => {
    setAutoPlayRemaining(autoPlayInterval);
  }, [currentIndex, autoPlayInterval, isAutoPlay]);

  useEffect(() => {
    let timer: any;
    if (isAutoPlay) {
      timer = setInterval(() => {
        setAutoPlayRemaining(prev => {
          if (prev <= 1) {
            if (currentIndex >= slides.length - 1) {
              goToSlide(0);
            } else {
              goToNext();
            }
            return autoPlayInterval;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isAutoPlay, autoPlayInterval, slides.length, currentIndex]);

  useEffect(() => {
    setSlideSecondsElapsed(0);
  }, [currentIndex]);

  useEffect(() => {
    let interval: any;
    if (isTimerRunning) {
      interval = setInterval(() => {
        setSlideSecondsElapsed((s) => {
          const nextSlideSec = s + 1;
          const curNotes = slides[currentIndex]?.notes;
          const noteWords = (curNotes || "").trim().split(/\s+/).filter(Boolean).length;
          const targetSlideSec = Math.max(30, Math.round((noteWords / 130) * 60) + (noteWords > 0 ? 10 : 30));
          if (targetSlideSec >= 20 && nextSlideSec === targetSlideSec - 5) {
            soundEffects.playPacingCountdownChime();
            setSoundToast(t('presenter.hud.pacingWarning5s') || '⏱️ Pacing: Sisa 5 detik untuk slide ini');
            setTimeout(() => setSoundToast(null), 2500);
          }
          return nextSlideSec;
        });
        setSecondsElapsed((sec) => {
          const nextSec = sec + 1;
          if (targetMinutes > 0) {
            const warningSec = Math.round(targetMinutes * 60 * 0.8);
            const limitSec = targetMinutes * 60;
            const slideTargetSec = Math.round(limitSec * ((currentIndex + 1) / Math.max(1, slides.length)));
            if (nextSec === slideTargetSec - 10 && slideTargetSec > 20) {
              soundEffects.playPacingCountdownChime();
              setSoundToast(`⏱️ Pacing Slide #${currentIndex + 1}: Sisa 10 detik target alokasi`);
              setTimeout(() => setSoundToast(null), 2800);
            } else if (nextSec === warningSec) {
              setSoundToast(
                `⏱️ Waktu Presentasi Tersisa 20% (~${Math.round((limitSec - nextSec) / 60)} menit)`
              );
              setTimeout(() => setSoundToast(null), 3000);
            } else if (nextSec === limitSec) {
              soundEffects.playTimerAlert();
              setSoundToast(t('presenter.hud.timeLimitReached') || '⚠️ Batas Target Waktu Presentasi Tercapai!');
              setTimeout(() => setSoundToast(null), 3500);
            }
          }
          return nextSec;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isTimerRunning, targetMinutes, currentIndex, slides]);

  useEffect(() => {
    let interval: any;
    if (isTeleprompterRunning) {
      interval = setInterval(() => {
        if (isPodiumMode && podiumTextareaRef.current) {
          podiumTextareaRef.current.scrollTop += teleprompterSpeed;
        } else if (notesTextareaRef.current) {
          notesTextareaRef.current.scrollTop += teleprompterSpeed;
        }
      }, 50);
    }
    return () => clearInterval(interval);
  }, [isTeleprompterRunning, teleprompterSpeed, isPodiumMode]);

  const handleTouchStart = (e: React.TouchEvent) => {
    if (isPenActive) return;
    if (e.touches.length > 0) {
      touchStartXRef.current = e.touches[0].clientX;
      touchStartYRef.current = e.touches[0].clientY;
    }
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (isPenActive || touchStartXRef.current === null || touchStartYRef.current === null) return;
    if (e.changedTouches.length > 0) {
      const deltaX = e.changedTouches[0].clientX - touchStartXRef.current;
      const deltaY = e.changedTouches[0].clientY - touchStartYRef.current;
      touchStartXRef.current = null;
      touchStartYRef.current = null;
      if (Math.abs(deltaX) > 45 && Math.abs(deltaX) > Math.abs(deltaY) * 1.3) {
        if (deltaX < 0) goToNext();
        else goToPrev();
      }
    }
  };

  useEffect(() => {
    const handleResize = () => {
      setWindowDimensions({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const isInputFocused =
        e.target instanceof HTMLTextAreaElement ||
        e.target instanceof HTMLInputElement ||
        (e.target as HTMLElement)?.isContentEditable;
      if (isInputFocused) {
        if (e.key === 'Escape') {
          (e.target as HTMLElement)?.blur?.();
        }
        return;
      }

      if (blankMode !== 'none') {
        setBlankMode('none');
        channelRef.current?.postMessage({ type: 'BLANK_MODE', mode: 'none' });
        return;
      }

      if (/^[0-9]$/.test(e.key)) {
        e.preventDefault();
        setJumpBuffer(prev => {
          const next = (prev + e.key).slice(0, 3);
          clearTimeout(jumpTimerRef.current);
          jumpTimerRef.current = setTimeout(() => {
            setJumpBuffer('');
          }, 2500);
          return next;
        });
        return;
      }

      if (e.key === 'Enter' && jumpBuffer) {
        e.preventDefault();
        const target = parseInt(jumpBuffer, 10);
        if (target >= 1 && target <= slides.length) {
          const targetIdx = target - 1;
          goToSlide(targetIdx, targetIdx > currentIndex ? 'forward' : 'backward');
        }
        setJumpBuffer('');
        clearTimeout(jumpTimerRef.current);
        return;
      }

      if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') {
        goToNext();
      } else if (
        (e.key === 'Backspace' || (e.altKey && e.key === 'ArrowLeft')) &&
        protoHistoryRef.current.length > 0 &&
        !['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement)?.tagName)
      ) {
        e.preventDefault();
        const back = protoHistoryRef.current.pop()!;
        goToSlide(back);
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        goToPrev();
      } else if (e.key === 'Home') {
        if (currentIndex !== 0) {
          goToSlide(0, 'backward');
        }
      } else if (e.key === 'End') {
        if (currentIndex !== slides.length - 1) {
          goToSlide(slides.length - 1, 'forward');
        }
      } else if (e.key.toLowerCase() === 'b' || e.key === '.') {
        setBlankMode(prev => {
          const next = prev === 'black' ? 'none' : 'black';
          channelRef.current?.postMessage({ type: 'BLANK_MODE', mode: next });
          return next;
        });
      } else if (e.key.toLowerCase() === 'w' || e.key === ',') {
        setBlankMode(prev => {
          const next = prev === 'white' ? 'none' : 'white';
          channelRef.current?.postMessage({ type: 'BLANK_MODE', mode: next });
          return next;
        });
      } else if (e.key.toLowerCase() === 'v') {
        handleUpdatePoll({ ...livePoll, isOpen: !livePoll.isOpen });
      } else if (e.key === 'Escape') {
        if (livePoll.isOpen) {
          handleUpdatePoll({ ...livePoll, isOpen: false });
          return;
        }
        if (showHelpOverlay) {
          setShowHelpOverlay(false);
          return;
        }
        if (showPresenterOptions) {
          setShowPresenterOptions(false);
          return;
        }
        if (showSlideNavigator) {
          setShowSlideNavigator(false);
          return;
        }
        if (showReactionMenu) {
          setShowReactionMenu(false);
          return;
        }
        if (isSpotlightActive) {
          setIsSpotlightActive(false);
          channelRef.current?.postMessage({ type: 'LASER_MOVE', pos: null });
          return;
        }
        if (isLaserActive) {
          setIsLaserActive(false);
          channelRef.current?.postMessage({ type: 'LASER_MOVE', pos: null });
          return;
        }
        if (isPodiumMode) {
          setIsPodiumMode(false);
          return;
        }
        onClose();
      } else if (e.key === '?' || e.key.toLowerCase() === 'h') {
        e.preventDefault();
        setShowHelpOverlay(prev => !prev);
      } else if (e.key.toLowerCase() === 's') {
        channelRef.current?.postMessage({ type: 'LASER_MOVE', pos: null });
        setIsSpotlightActive(prev => {
          const next = !prev;
          if (next) {
            setIsLaserActive(false);
            setIsPenActive(false);
          }
          return next;
        });
      } else if (e.key.toLowerCase() === 'l') {
        channelRef.current?.postMessage({ type: 'LASER_MOVE', pos: null });
        setIsLaserActive(prev => {
          const next = !prev;
          if (next) {
            setIsPenActive(false);
            setIsSpotlightActive(false);
          }
          return next;
        });
      } else if (e.key.toLowerCase() === 'p') {
        channelRef.current?.postMessage({ type: 'LASER_MOVE', pos: null });
        setIsPenActive(prev => {
          const next = !prev;
          if (next) {
            setIsLaserActive(false);
            setIsSpotlightActive(false);
          }
          return next;
        });
      } else if (isLaserActive && ['1', '2', '3', '4'].includes(e.key)) {
        const colorMap: Record<string, string> = {
          '1': '#f43f5e',
          '2': '#10b981',
          '3': '#06b6d4',
          '4': '#f59e0b',
        };
        const col = colorMap[e.key];
        if (col) {
          setLaserColor(col);
          const name = e.key === '1' ? 'Merah' : e.key === '2' ? 'Hijau Neon' : e.key === '3' ? 'Cyan' : 'Kuning';
          setSoundToast(`Laser: ${name} [${e.key}]`);
          setTimeout(() => setSoundToast(null), 1200);
        }
      } else if (isPenActive && ['1', '2', '3', '4'].includes(e.key)) {
        const colorMap: Record<string, string> = {
          '1': '#f43f5e',
          '2': '#10b981',
          '3': '#06b6d4',
          '4': '#f59e0b',
        };
        const col = colorMap[e.key];
        if (col) {
          setPenColor(col);
          const name = e.key === '1' ? 'Merah' : e.key === '2' ? 'Hijau Neon' : e.key === '3' ? 'Cyan' : 'Kuning';
          setSoundToast(`Pena: ${name} [${e.key}]`);
          setTimeout(() => setSoundToast(null), 1200);
        }
      } else if (e.key.toLowerCase() === 'c' || e.key.toLowerCase() === 'e') {
        clearPenCanvas();
        setSoundToast(t('presenter.hud.clearedDrawings') || 'Semua Coretan Dihapus [C/E]');
        setTimeout(() => setSoundToast(null), 1200);
      } else if (
        (e.ctrlKey || e.metaKey) &&
        (e.key.toLowerCase() === 'y' || (e.shiftKey && e.key.toLowerCase() === 'z'))
      ) {
        e.preventDefault();
        redoPenStroke();
        setSoundToast(t('presenter.hud.redoneDrawing') || 'Coretan Dikembalikan [Ctrl+Y]');
        setTimeout(() => setSoundToast(null), 1200);
      } else if (e.key.toLowerCase() === 'u' || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z')) {
        undoPenStroke();
        setSoundToast(t('presenter.hud.undoneDrawing') || 'Coretan Dibatalkan [U/Ctrl+Z]');
        setTimeout(() => setSoundToast(null), 1200);
      } else if (e.key.toLowerCase() === 'n') {
        setShowNotes(prev => !prev);
      } else if (e.key.toLowerCase() === 'g') {
        setShowSlideNavigator(prev => !prev);
      } else if (e.key.toLowerCase() === 'f') {
        toggleFullscreen();
      } else if (e.key.toLowerCase() === 'm') {
        toggleSound();
      } else if (e.key.toLowerCase() === 't') {
        e.preventDefault();
        cycleTransitionEffect(e.shiftKey ? 'backward' : 'forward');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    currentIndex,
    slides.length,
    blankMode,
    jumpBuffer,
    showHelpOverlay,
    showPresenterOptions,
    showSlideNavigator,
    showReactionMenu,
    isSpotlightActive,
    isLaserActive,
    isPenActive,
    isPodiumMode,
    livePoll,
    cycleTransitionEffect,
  ]);

  const toggleSound = () => {
    const nextState = !isSoundMuted;
    setIsSoundMuted(nextState);
    soundEffects.setSoundEnabled(!nextState);
    setSoundToast(nextState ? (t('presenter.hud.soundMuted') || 'Suara Slide: Dibisukan') : (t('presenter.hud.soundActive') || 'Suara Slide: Aktif'));
    setTimeout(() => setSoundToast(null), 1800);
  };

  const triggerCelebration = () => {
    confetti({ particleCount: 90, spread: 75, origin: { y: 0.6 } });
    channelRef.current?.postMessage({ type: 'CONFETTI' });
  };

  const goToSlide = (index: number, explicitDirection?: 'forward' | 'backward', initialRevealStep?: number) => {
    if (index >= 0 && index < slides.length && index !== currentIndex && !isNavigating) {
      const dir: 'forward' | 'backward' = explicitDirection || (index < currentIndex ? 'backward' : 'forward');
      setNavDirection(dir);
      setSlideDurations((prev) => ({
        ...prev,
        [currentIndex]: (prev[currentIndex] || 0) + slideSecondsElapsed,
      }));
      const { effectiveOut, outDuration: exitDur } = resolveSlideTransitions(currentSlide);
      const exitCls = getTransitionOutClass(effectiveOut, dir);
      const stepToSet = initialRevealStep !== undefined ? initialRevealStep : 1;

      if (exitCls) {
        setIsNavigating(true);
        setActiveExitClass(exitCls);
        setTimeout(() => {
          const targetStrokes = switchSlidePenDoodles(currentSlide?.id, slides[index]?.id);
          setCurrentIndex(index);
          setRevealStep(stepToSet);
          setLiveInteractiveOverrides({});
          setActiveExitClass('');
          setIsNavigating(false);
          soundEffects.playSlideTransition();
          channelRef.current?.postMessage({
            type: 'SLIDE_CHANGE',
            index,
            revealStep: stepToSet,
            isClickToReveal,
            strokes: targetStrokes,
          });
          channelRef.current?.postMessage({
            type: 'INTERACTIVE_OVERRIDE',
            overrides: {},
          });
          if (index === slides.length - 1) {
            confetti({ particleCount: 80, spread: 70, origin: { y: 0.6 } });
            channelRef.current?.postMessage({ type: 'CONFETTI' });
          }
        }, exitDur * 1000);
      } else {
        const targetStrokes = switchSlidePenDoodles(currentSlide?.id, slides[index]?.id);
        setCurrentIndex(index);
        setRevealStep(stepToSet);
        setLiveInteractiveOverrides({});
        setActiveExitClass('');
        soundEffects.playSlideTransition();
        channelRef.current?.postMessage({
          type: 'SLIDE_CHANGE',
          index,
          revealStep: stepToSet,
          isClickToReveal,
          strokes: targetStrokes,
        });
        channelRef.current?.postMessage({
          type: 'INTERACTIVE_OVERRIDE',
          overrides: {},
        });
        if (index === slides.length - 1) {
          confetti({ particleCount: 80, spread: 70, origin: { y: 0.6 } });
          channelRef.current?.postMessage({ type: 'CONFETTI' });
        }
      }
    }
  };

  const goToNext = () => {
    if (isClickToReveal) {
      const nonHiddenElements = currentSlide.elements?.filter(e => !e.hidden) || [];
      if (revealStep < nonHiddenElements.length) {
        const nextStep = revealStep + 1;
        setRevealStep(nextStep);
        soundEffects.playClick();
        channelRef.current?.postMessage({
          type: 'REVEAL_STEP',
          step: nextStep,
          isClickToReveal: true,
        });
        return;
      }
    }
    if (currentIndex < slides.length - 1 && !isNavigating) {
      setRevealStep(1);
      goToSlide(currentIndex + 1, 'forward', 1);
    }
  };

  const goToPrev = () => {
    if (isClickToReveal && revealStep > 1) {
      const prevStep = revealStep - 1;
      setRevealStep(prevStep);
      soundEffects.playClick();
      channelRef.current?.postMessage({
        type: 'REVEAL_STEP',
        step: prevStep,
        isClickToReveal: true,
      });
      return;
    }
    if (currentIndex > 0 && !isNavigating) {
      const prevSlide = slides[currentIndex - 1];
      const prevCount = prevSlide?.elements?.filter(e => !e.hidden).length || 1;
      const targetStep = isClickToReveal ? Math.max(1, prevCount) : 1;
      setRevealStep(targetStep);
      goToSlide(currentIndex - 1, 'backward', targetStep);
    }
  };

  // Cross-device WebSocket room for Smartphone Remote controller
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const wsBase = API_BASE
      ? API_BASE.replace(/^http/, 'ws')
      : `${window.location.protocol === 'https:' ? 'wss:' : 'ws:'}//${window.location.host}`;
    let ws: WebSocket | null = null;
    try {
      ws = new WebSocket(`${wsBase}/api/collab/${encodeURIComponent(remoteSessionId)}`);
      remoteWsRef.current = ws;
      ws.onmessage = (event) => {
        try {
          const d = JSON.parse(event.data);
          remoteHandlerRef.current?.(d);
        } catch {}
      };
      ws.onerror = () => {};
    } catch {}
    return () => {
      if (ws) {
        try { ws.close(); } catch {}
      }
      remoteWsRef.current = null;
    };
  }, [remoteSessionId]);

  // Persistent two-way BroadcastChannel + WebSocket for Smartphone Remote controller
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const remoteChannel = new BroadcastChannel('designflow_remote_channel');

    const broadcastStateToRemote = () => {
      const curSlide = slides[currentIndex] || slides[0];
      const nextSlide = slides[currentIndex + 1];
      const nonHidden = curSlide?.elements?.filter(e => !e.hidden) || [];
      const payload = {
        type: 'REMOTE_SYNC_STATE',
        currentIndex,
        totalSlides: slides.length,
        title: curSlide?.title || `Slide ${currentIndex + 1}`,
        notes: curSlide?.notes || '',
        nextSlideTitle: nextSlide ? (nextSlide.title || `Slide ${currentIndex + 2}`) : null,
        nextSlideNotes: nextSlide?.notes ? nextSlide.notes.trim().slice(0, 70) : '',
        slideTitles: slides.map((s, idx) => s.title || `Slide ${idx + 1}`),
        blankMode,
        revealStep,
        totalSteps: nonHidden.length,
        isClickToReveal,
        secondsElapsed,
        isTimerRunning,
        transitionEffect,
      };
      remoteChannel.postMessage(payload);
      if (remoteWsRef.current && remoteWsRef.current.readyState === WebSocket.OPEN) {
        try {
          remoteWsRef.current.send(JSON.stringify(payload));
        } catch {}
      }
    };

    broadcastStateToRemote();

    const handleRemoteMessage = (d: any) => {
      if (!d) return;

      if (d.type === 'REMOTE_NEXT') {
        goToNext();
      } else if (d.type === 'REMOTE_PREV') {
        goToPrev();
      } else if (d.type === 'REMOTE_REQUEST_SYNC') {
        broadcastStateToRemote();
      } else if (d.type === 'REMOTE_CONFETTI') {
        triggerCelebration();
      } else if (d.type === 'REMOTE_BLANK_MODE') {
        setBlankMode(prev => {
          const next = prev === d.mode ? 'none' : d.mode;
          channelRef.current?.postMessage({ type: 'BLANK_MODE', mode: next });
          return next;
        });
      } else if (d.type === 'REMOTE_REACTION' && d.emoji) {
        triggerFloatingReaction(d.emoji);
        channelRef.current?.postMessage({ type: 'REACTION', emoji: d.emoji });
        soundEffects.playPop();
      } else if (d.type === 'REMOTE_GO_TO_SLIDE' && typeof d.index === 'number') {
        goToSlide(d.index, d.index > currentIndex ? 'forward' : 'backward');
      } else if (d.type === 'REMOTE_SET_TRANSITION' && d.effect) {
        setTransitionEffect(d.effect);
        soundEffects.playClick();
        const nameMap: Record<string, string> = {
          fade: t('presenter.transFade'),
          slide: t('presenter.transSlide'),
          'slide-vertical': t('presenter.transSlideV'),
          zoom: t('presenter.transZoom'),
          'flip-cube': t('presenter.transFlip'),
          'blur-fade': t('presenter.transBlur'),
        };
        setSoundToast(`${t('presenter.transitionNotification')}: ${nameMap[d.effect] || d.effect}`);
        channelRef.current?.postMessage({
          type: 'SYNC_PROJECT',
          slides,
          currentIndex,
          blankMode,
          transitionEffect: d.effect,
        });
      } else if (d.type === 'REMOTE_CYCLE_TRANSITION') {
        cycleTransitionEffect(d.direction || 'forward');
      } else if (d.type === 'REMOTE_TIMER_TOGGLE') {
        setIsTimerRunning(prev => !prev);
      } else if (d.type === 'REMOTE_TIMER_RESET') {
        setSecondsElapsed(0);
        setSlideSecondsElapsed(0);
      } else if (d.type === 'REMOTE_LASER_POINTER') {
        if (d.active === false || typeof d.xRatio !== 'number' || typeof d.yRatio !== 'number') {
          setIsLaserActive(false);
          setIsSpotlightActive(false);
          channelRef.current?.postMessage({ type: 'LASER_MOVE', pos: null });
          return;
        }
        const xRatio = Math.max(0, Math.min(1, d.xRatio));
        const yRatio = Math.max(0, Math.min(1, d.yRatio));
        const pointerMode: 'laser' | 'spotlight' = d.mode === 'spotlight' ? 'spotlight' : 'laser';
        const pointerColor = typeof d.color === 'string' ? d.color : laserColor;
        if (typeof d.color === 'string') setLaserColor(d.color);
        if (slideAreaRef.current) {
          const areaRect = slideAreaRef.current.getBoundingClientRect();
          const targetRect = slideContainerRef.current
            ? slideContainerRef.current.getBoundingClientRect()
            : areaRect;
          const x = (targetRect.left - areaRect.left) + xRatio * targetRect.width;
          const y = (targetRect.top - areaRect.top) + yRatio * targetRect.height;
          if (pointerMode === 'spotlight') {
            setIsLaserActive(false);
            setIsSpotlightActive(true);
          } else {
            setIsSpotlightActive(false);
            setIsLaserActive(true);
            trailPointsRef.current.push({ x, y, time: Date.now() });
            if (trailPointsRef.current.length > 50) trailPointsRef.current.shift();
          }
          setLaserPos({ x, y });
        }
        channelRef.current?.postMessage({
          type: 'LASER_MOVE',
          pos: { xRatio, yRatio, color: pointerColor, mode: pointerMode },
        });
      }
    };

    remoteHandlerRef.current = handleRemoteMessage;
    remoteChannel.onmessage = (event) => handleRemoteMessage(event.data);

    return () => {
      remoteHandlerRef.current = null;
      remoteChannel.close();
    };
  }, [
    currentIndex,
    slides,
    blankMode,
    revealStep,
    isClickToReveal,
    secondsElapsed,
    isTimerRunning,
    transitionEffect,
    laserColor,
    goToNext,
    goToPrev,
    goToSlide,
    triggerCelebration,
  ]);

  const startQaTimer = useCallback((minutes: number) => {
    const next = { active: true, remainingSeconds: minutes * 60, label: 'Sesi Q&A' };
    setQaTimer(next);
    channelRef.current?.postMessage({ type: 'SYNC_QA_TIMER', qaTimer: next });
    setSoundToast(`⏱️ Timer Q&A ${minutes} menit dimulai`);
    setTimeout(() => setSoundToast(null), 1500);
  }, []);

  const stopQaTimer = useCallback(() => {
    setQaTimer(null);
    channelRef.current?.postMessage({ type: 'SYNC_QA_TIMER', qaTimer: null });
    setSoundToast('⏱️ Timer Q&A dihentikan');
    setTimeout(() => setSoundToast(null), 1200);
  }, []);

  useEffect(() => {
    if (!qaTimer?.active) return;
    const interval = setInterval(() => {
      setQaTimer(prev => {
        if (!prev || !prev.active) return null;
        const nextSec = Math.max(0, prev.remainingSeconds - 1);
        const nextState = nextSec > 0 ? { ...prev, remainingSeconds: nextSec } : null;
        channelRef.current?.postMessage({ type: 'SYNC_QA_TIMER', qaTimer: nextState });
        if (nextSec === 0) {
          soundEffects.playPop();
        }
        return nextState;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [qaTimer?.active]);

  const formatTimer = (totalSeconds: number) => {
    const m = Math.floor(totalSeconds / 60);
    const s = totalSeconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  // Smooth 60fps Glowing Laser Pointer Trail Animation Loop
  useEffect(() => {
    if (!isLaserActive) {
      trailPointsRef.current = [];
      const canvas = trailCanvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext('2d');
        ctx?.clearRect(0, 0, canvas.width, canvas.height);
      }
      return;
    }

    let animId: number;
    const canvas = trailCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const renderLaserTrail = () => {
      const now = Date.now();
      // Keep points within last 380ms for a snappy comet tail
      trailPointsRef.current = trailPointsRef.current.filter((p) => now - p.time < 380);
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const pts = trailPointsRef.current;
      if (pts.length > 1) {
        for (let i = 1; i < pts.length; i++) {
          const p0 = pts[i - 1];
          const p1 = pts[i];
          const age = now - p1.time;
          const progress = 1 - age / 380;
          const alpha = Math.max(0, Math.min(1, progress * 0.75));
          const width = Math.max(1.5, progress * 5.5);

          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.lineTo(p1.x, p1.y);
          ctx.strokeStyle = laserColor;
          ctx.globalAlpha = alpha;
          ctx.lineWidth = width;
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';
          ctx.shadowColor = laserColor;
          ctx.shadowBlur = progress * 14;
          ctx.stroke();
        }
        ctx.globalAlpha = 1;
        ctx.shadowBlur = 0;
      }

      animId = requestAnimationFrame(renderLaserTrail);
    };

    animId = requestAnimationFrame(renderLaserTrail);
    return () => {
      cancelAnimationFrame(animId);
    };
  }, [isLaserActive, laserColor]);

  const handleMouseMove = (e: React.MouseEvent) => {
    if ((isLaserActive || isSpotlightActive) && slideAreaRef.current) {
      const areaRect = slideAreaRef.current.getBoundingClientRect();
      const x = e.clientX - areaRect.left;
      const y = e.clientY - areaRect.top;
      setLaserPos({ x, y });

      if (isLaserActive) {
        trailPointsRef.current.push({ x, y, time: Date.now() });
        if (trailPointsRef.current.length > 50) {
          trailPointsRef.current.shift();
        }
      }

      let xRatio = Math.max(0, Math.min(1, x / areaRect.width));
      let yRatio = Math.max(0, Math.min(1, y / areaRect.height));

      if (slideContainerRef.current) {
        const slideRect = slideContainerRef.current.getBoundingClientRect();
        const slideX = e.clientX - slideRect.left;
        const slideY = e.clientY - slideRect.top;
        xRatio = Math.max(0, Math.min(1, slideX / slideRect.width));
        yRatio = Math.max(0, Math.min(1, slideY / slideRect.height));
      }

      channelRef.current?.postMessage({
        type: 'LASER_MOVE',
        pos: {
          xRatio,
          yRatio,
          color: laserColor,
          mode: isSpotlightActive ? 'spotlight' : 'laser',
        },
      });
    }
  };

  const handleMouseLeave = () => {
    if (isLaserActive || isSpotlightActive) {
      channelRef.current?.postMessage({
        type: 'LASER_MOVE',
        pos: null,
      });
    }
  };

  const currentSlide = slides[currentIndex];
  const availableWidth = Math.max(
    100,
    (slideAreaBounds.width > 0
      ? slideAreaBounds.width
      : windowDimensions.width - (showNotes && windowDimensions.width >= 640 ? 340 : 0)) - 64
  );
  const availableHeight = Math.max(
    100,
    (slideAreaBounds.height > 0 ? slideAreaBounds.height : windowDimensions.height - 120) - 110
  );
  const scale = Math.max(
    0.05,
    Math.min(availableWidth / currentSlide.width, availableHeight / currentSlide.height)
  );

  const wordCount = (currentSlide.notes || '').trim().split(/\s+/).filter(Boolean).length;
  const estimatedSpeechMinutes = Math.floor(wordCount / 130);
  const estimatedSpeechSeconds = Math.round(((wordCount % 130) / 130) * 60);
  const speechEstimateBadge =
    wordCount === 0
      ? null
      : estimatedSpeechMinutes > 0
        ? t("presenter.speechEstimateMinutes", { min: estimatedSpeechMinutes, sec: estimatedSpeechSeconds })
        : t("presenter.speechEstimateSeconds", { sec: estimatedSpeechSeconds });

  const { effectiveIn, inDuration, outDuration } = resolveSlideTransitions(currentSlide);
  const transitionInClass = getTransitionInClass(effectiveIn || (transitionEffect as any), navDirection);
  const activeAnimClass = activeExitClass || transitionInClass;

  const isHudHidden = isControlsIdle && !isLaserActive && !isPenActive && !livePoll.isOpen;

  // Smart Presenter Pacing Calculation
  const totalTargetSeconds = targetMinutes > 0 ? targetMinutes * 60 : Math.max(1, slides.length) * 90;
  const currentSlideTargetSec = Math.round(totalTargetSeconds * ((currentIndex + 1) / Math.max(1, slides.length)));
  const paceDifference = secondsElapsed - currentSlideTargetSec;
  const paceStatus: 'on_track' | 'warning' | 'behind' =
    paceDifference > 30 ? 'behind' : paceDifference > 0 ? 'warning' : 'on_track';
  const pacePercentage = Math.min(100, Math.max(0, (secondsElapsed / totalTargetSeconds) * 100));

  return (
    <div
      className={`fixed inset-0 z-50 df-presenter-stage overflow-hidden ${presenterTheme === 'dark'
        ? 'df-presenter-dark text-slate-100'
        : 'df-presenter-light text-slate-900'
        } flex flex-col select-none transition-colors duration-200 ${isHudHidden ? 'cursor-none' : ''
        }`}
      style={{ backgroundColor: stageColor }}
    >
      {/* Smart Presenter Pacing Progress Bar */}
      <div
        className="w-full h-1 bg-slate-900/60 relative z-50 overflow-hidden"
        title={`Pacing: ${paceStatus === 'behind' ? t('presenter.pacingBehind') : paceStatus === 'warning' ? t('presenter.pacingWarning') : t('presenter.pacingOnTime')}`}
      >
        <div
          className={`h-full transition-all duration-500 ease-out ${paceStatus === 'behind'
            ? 'bg-rose-500 animate-pulse'
            : paceStatus === 'warning'
              ? 'bg-amber-400'
              : 'bg-emerald-500'
            }`}
          style={{ width: `${pacePercentage}%` }}
        />
      </div>

      {/* Top Bar */}
      <PresenterTopBar
        isHidden={isHudHidden}
        currentIndex={currentIndex}
        totalSlides={slides.length}
        slideTitle={currentSlide.title}
        secondsElapsed={secondsElapsed}
        setSecondsElapsed={setSecondsElapsed}
        targetMinutes={targetMinutes}
        setTargetMinutes={setTargetMinutes}
        isTimerRunning={isTimerRunning}
        setIsTimerRunning={setIsTimerRunning}
        formatTimer={formatTimer}
        isAutoPlay={isAutoPlay}
        setIsAutoPlay={setIsAutoPlay}
        autoPlayInterval={autoPlayInterval}
        setAutoPlayInterval={setAutoPlayInterval}
        autoPlayRemaining={autoPlayRemaining}
        isLaserActive={isLaserActive}
        setIsLaserActive={setIsLaserActive}
        laserColor={laserColor}
        setLaserColor={setLaserColor}
        isPenActive={isPenActive}
        setIsPenActive={setIsPenActive}
        penColor={penColor}
        setPenColor={setPenColor}
        undoPenStroke={undoPenStroke}
        clearPenCanvas={clearPenCanvas}
        isSpotlightActive={isSpotlightActive}
        setIsSpotlightActive={setIsSpotlightActive}
        openAudienceWindow={openAudienceWindow}
        showNotes={showNotes}
        setShowNotes={setShowNotes}
        isPodiumMode={isPodiumMode}
        setIsPodiumMode={setIsPodiumMode}
        showAudioRecorder={showAudioRecorder}
        setShowAudioRecorder={setShowAudioRecorder}
        isPollOpen={livePoll.isOpen}
        onTogglePoll={() => handleUpdatePoll({ ...livePoll, isOpen: !livePoll.isOpen })}
        showPresenterOptions={showPresenterOptions}
        setShowPresenterOptions={setShowPresenterOptions}
        optionsMenuRef={optionsMenuRef}
        transitionEffect={transitionEffect}
        setTransitionEffect={setTransitionEffect}
        isSoundMuted={isSoundMuted}
        toggleSound={toggleSound}
        blankMode={blankMode}
        setBlankMode={setBlankMode}
        setShowHelpOverlay={setShowHelpOverlay}
        isFullscreen={isFullscreen}
        toggleFullscreen={toggleFullscreen}
        onClose={onClose}
        presenterTheme={presenterTheme}
        togglePresenterTheme={togglePresenterTheme}
        stageColor={stageColor}
        setStageColor={setStageColor}
        onOpenRehearsalReport={() => setShowRehearsalModal(true)}
        isWebcamActive={isWebcamActive}
        setIsWebcamActive={setIsWebcamActive}
        onOpenRemoteModal={() => setIsRemoteModalOpen(true)}
        isClickToReveal={isClickToReveal}
        setIsClickToReveal={handleToggleClickToReveal}
        qaTimer={qaTimer}
        onStartQaTimer={startQaTimer}
        onStopQaTimer={stopQaTimer}
      />

      {/* Audience Q&A Queue Pill & Drawer */}
      {qaQuestions.length > 0 && (
        <div className="fixed bottom-24 left-4 z-40 flex flex-col items-start gap-2">
          {showQaQueue && (
            <div className="w-80 max-w-[90vw] max-h-72 bg-slate-900/95 border border-cyan-500/40 rounded-2xl shadow-2xl backdrop-blur-xl p-3 flex flex-col gap-2 animate-in slide-in-from-bottom-2 duration-150">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                <span className="text-xs font-bold text-cyan-300">
                  Pertanyaan Audiens ({qaQuestions.length})
                </span>
                <button
                  type="button"
                  onClick={() => setShowQaQueue(false)}
                  className="text-xs text-slate-400 hover:text-white px-1"
                >
                  ✕
                </button>
              </div>
              <div className="overflow-y-auto space-y-2 pr-1">
                {qaQuestions.map((q) => {
                  const isPinned = pinnedQuestionId === q.id;
                  return (
                    <div
                      key={q.id}
                      className={`p-2.5 rounded-xl border text-xs space-y-1.5 ${
                        isPinned
                          ? 'bg-cyan-950/60 border-cyan-400'
                          : 'bg-slate-950/80 border-slate-800'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-bold text-cyan-300 truncate">@{q.author}</span>
                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            type="button"
                            onClick={() => {
                              const nextPinned = isPinned ? null : q.id;
                              setPinnedQuestionId(nextPinned);
                              channelRef.current?.postMessage({
                                type: 'SYNC_PINNED_QUESTION',
                                question: nextPinned ? q : null,
                              });
                            }}
                            className={`px-2 py-0.5 rounded-lg text-[10px] font-bold transition-colors ${
                              isPinned
                                ? 'bg-cyan-500 text-slate-950'
                                : 'bg-slate-800 hover:bg-cyan-600 text-slate-200 hover:text-white'
                            }`}
                          >
                            {isPinned ? 'Sembunyikan' : 'Tampilkan'}
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setQaQuestions(prev => prev.filter(item => item.id !== q.id));
                              if (isPinned) {
                                setPinnedQuestionId(null);
                                channelRef.current?.postMessage({
                                  type: 'SYNC_PINNED_QUESTION',
                                  question: null,
                                });
                              }
                            }}
                            className="px-1.5 py-0.5 rounded-lg bg-slate-800 hover:bg-rose-600 text-slate-400 hover:text-white text-[10px]"
                          >
                            ✕
                          </button>
                        </div>
                      </div>
                      <p className="text-slate-200 leading-snug">{q.text}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          <button
            type="button"
            onClick={() => setShowQaQueue(prev => !prev)}
            className="px-3 py-1.5 rounded-full bg-slate-900/95 border border-cyan-500/50 text-cyan-300 hover:text-white text-xs font-bold shadow-xl backdrop-blur-md flex items-center gap-1.5 transition-colors"
          >
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            <span>Q&A ({qaQuestions.length})</span>
          </button>
        </div>
      )}

      {/* Active Q&A Countdown Pill on Presenter Stage */}
      {qaTimer?.active && (
        <div className={`fixed top-16 left-4 z-40 px-3 py-1.5 rounded-2xl border backdrop-blur-md shadow-xl flex items-center gap-2 ${
          qaTimer.remainingSeconds <= 30
            ? 'bg-rose-950/90 border-rose-500/50 text-rose-200 animate-pulse'
            : 'bg-slate-900/90 border-indigo-500/40 text-slate-100'
        }`}>
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-300">
            {qaTimer.label || 'Sesi Q&A'}
          </span>
          <span className="text-sm font-mono font-extrabold tabular-nums">
            {formatTimer(qaTimer.remainingSeconds)}
          </span>
          <button
            type="button"
            onClick={stopQaTimer}
            className="ml-1 px-1.5 py-0.5 rounded-lg bg-rose-600/80 hover:bg-rose-500 text-white text-[10px] font-bold transition-colors"
          >
            Stop
          </button>
        </div>
      )}

      {/* Live Audience Reaction Badge */}
      {Object.keys(recentReactionTally).length > 0 && (
        <div className="fixed top-16 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900/95 border border-indigo-500/40 shadow-2xl backdrop-blur-md animate-in slide-in-from-top-2 duration-200 pointer-events-none">
          <span className="text-[10px] uppercase font-bold tracking-wider text-indigo-400">
            {t('presenter.audienceReactions') || 'Audiens'}:
          </span>
          <div className="flex items-center gap-1.5">
            {Object.entries(recentReactionTally).map(([emoji, count]) => (
              <span key={emoji} className="inline-flex items-center gap-0.5 text-xs bg-slate-800/90 px-2 py-0.5 rounded-full text-white font-medium border border-slate-700/80">
                <span>{emoji}</span>
                <span className="text-[10px] font-mono font-bold text-amber-300">+{count}</span>
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Floating Audio Narration Recorder */}
      {showAudioRecorder && (
        <PresenterAudioRecorder
          currentSlideIndex={currentIndex}
          totalSlides={slides.length}
          onClose={() => setShowAudioRecorder(false)}
        />
      )}

      {/* Live Interactive Poll Modal */}
      <PresenterLivePollModal
        poll={livePoll}
        onUpdatePoll={handleUpdatePoll}
        onClose={() => handleUpdatePoll({ ...livePoll, isOpen: false })}
        onTriggerConfetti={() => channelRef.current?.postMessage({ type: 'CONFETTI' })}
      />

      {/* Main Slide Display + Notes Area */}
      {isPodiumMode ? (
        <PresenterPodiumMode
          currentIndex={currentIndex}
          slides={slides}
          currentSlide={currentSlide}
          secondsElapsed={secondsElapsed}
          targetMinutes={targetMinutes}
          formatTimer={formatTimer}
          setIsPodiumMode={setIsPodiumMode}
          speechEstimateBadge={speechEstimateBadge}
          isTeleprompterRunning={isTeleprompterRunning}
          setIsTeleprompterRunning={setIsTeleprompterRunning}
          teleprompterSpeed={teleprompterSpeed}
          setTeleprompterSpeed={setTeleprompterSpeed}
          notesFontSize={notesFontSize}
          setNotesFontSize={setNotesFontSize}
          downloadSpeakerNotes={downloadSpeakerNotes}
          podiumTextareaRef={podiumTextareaRef}
          onUpdateSlideNotes={onUpdateSlideNotes}
          onGoToSlide={goToSlide}
          goToPrev={goToPrev}
          goToNext={goToNext}
          blankMode={blankMode}
          setBlankMode={setBlankMode}
          triggerCelebration={triggerCelebration}
          slideSecondsElapsed={slideSecondsElapsed}
        />
      ) : (
        <div className="flex-1 flex overflow-hidden min-h-0 relative">
          {/* Slide Canvas Area */}
          <div
            ref={slideAreaRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            style={{ backgroundColor: stageColor }}
            className={`flex-1 min-w-0 flex items-center justify-center p-4 sm:p-6 lg:p-8 relative overflow-hidden transition-colors duration-200 ${isLaserActive ? 'cursor-none' : 'cursor-default'
              }`}
          >
            {/* Virtual Spotlight Mode */}
            {isSpotlightActive && (
              <div
                className="absolute inset-0 pointer-events-none z-45 transition-opacity duration-75"
                style={{
                  background: `radial-gradient(circle 140px at ${laserPos.x}px ${laserPos.y}px, transparent 0%, rgba(0,0,0,0.80) 100%)`,
                }}
              />
            )}

            {/* Blank Screen Overlays */}
            {blankMode === 'black' && (
              <div
                onClick={() => {
                  setBlankMode('none');
                  channelRef.current?.postMessage({ type: 'BLANK_MODE', mode: 'none' });
                }}
                className="absolute inset-0 bg-black z-40 flex flex-col items-center justify-center cursor-pointer select-none animate-in fade-in duration-150"
              >
                <div className="text-slate-400 text-xs font-mono px-4 py-2 rounded-full border border-slate-800/80 bg-slate-950/90 shadow-2xl">
                  {t("presenter.blackScreen")} • {t("presenter.pressKeyOrClick", { key: "B" })}
                </div>
              </div>
            )}

            {blankMode === 'white' && (
              <div
                onClick={() => {
                  setBlankMode('none');
                  channelRef.current?.postMessage({ type: 'BLANK_MODE', mode: 'none' });
                }}
                className="absolute inset-0 bg-white z-40 flex flex-col items-center justify-center cursor-pointer select-none animate-in fade-in duration-150"
              >
                <div className="text-slate-800 text-xs font-mono px-4 py-2 rounded-full border border-slate-300 bg-white/95 shadow-2xl font-medium">
                  {t("presenter.whiteScreen")} • {t("presenter.pressKeyOrClick", { key: "W" })}
                </div>
              </div>
            )}

            {/* Scaled Slide Container Frame */}
            <div
              style={{
                width: `${Math.round(currentSlide.width * scale)}px`,
                height: `${Math.round(currentSlide.height * scale)}px`,
                position: 'relative',
                flexShrink: 0,
              }}
            >
              {/* Isolated Scaler (prevents transition animation keyframes from resetting transform: scale) */}
              <div
                style={{
                  width: `${currentSlide.width}px`,
                  height: `${currentSlide.height}px`,
                  transform: `scale(${scale})`,
                  transformOrigin: 'top left',
                  position: 'absolute',
                  top: 0,
                  left: 0,
                }}
              >
                <div
                  key={currentIndex}
                  ref={slideContainerRef}
                  className={`w-full h-full relative shadow-2xl shadow-black/90 rounded-sm overflow-hidden ${activeAnimClass}`}
                  style={{
                    background: currentSlide.wallpaperBlur ? (currentSlide.background || '#0f172a') : getSlideBackground(currentSlide),
                    ['--df-trans-in-dur' as any]: `${inDuration}s`,
                    ['--df-trans-out-dur' as any]: `${outDuration}s`,
                  }}
                >
                {/* Blurred Wallpaper Background Layer */}
                {currentSlide.wallpaper && currentSlide.wallpaperBlur !== undefined && currentSlide.wallpaperBlur > 0 && (
                  <div
                    className="absolute inset-0 pointer-events-none z-0"
                    style={{
                      backgroundImage: `url('${currentSlide.wallpaper}')`,
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                      filter: `blur(${currentSlide.wallpaperBlur}px)`,
                      transform: 'scale(1.08)',
                    }}
                  >
                    {currentSlide.wallpaperOverlay !== undefined && currentSlide.wallpaperOverlay > 0 && (
                      <div
                        className="absolute inset-0"
                        style={{ backgroundColor: `rgba(0, 0, 0, ${currentSlide.wallpaperOverlay})` }}
                      />
                    )}
                  </div>
                )}
                {(() => {
                  const elementsToRender = currentSlide.staggerAnimation
                    ? getStaggeredElements(
                      currentSlide.elements,
                      currentSlide.staggerOrder || 'top-down',
                      currentSlide.staggerDelay || 0.15
                    )
                    : currentSlide.elements;

                  return elementsToRender
                    .slice()
                    .filter(el => !el.hidden)
                    .sort((a, b) => a.zIndex - b.zIndex)
                    .map((el, elIdx) => {
                      const effectiveEl = { ...el, ...(liveInteractiveOverrides[el.id] || {}) };
                      const isRevealed = !isClickToReveal || elIdx < revealStep;
                      const isInteractiveLive = [
                        'toggle',
                        'segmented-control',
                        'code-tabs',
                        'audio-player',
                        'poll-card',
                      ].includes(effectiveEl.type);

                      return (
                        <div
                          key={effectiveEl.id}
                          className={`absolute ${effectiveEl.linkToSlideId && !isPenActive
                            ? 'cursor-pointer hover:ring-2 hover:ring-indigo-400/80 transition-all rounded-sm'
                            : isInteractiveLive && !isPenActive
                              ? 'cursor-pointer hover:ring-1 hover:ring-indigo-400/50 transition-all'
                              : ''
                            }`}
                          onClick={(e) => {
                            if (isPenActive) return;
                            if (effectiveEl.linkToSlideId) {
                              const targetIdx = slides.findIndex(s => s.id === effectiveEl.linkToSlideId);
                              if (targetIdx !== -1 && targetIdx !== currentIndex) {
                                protoHistoryRef.current.push(currentIndex);
                                goToSlide(targetIdx);
                              }
                              return;
                            }

                            // Live Prototyping Interactions
                            if (effectiveEl.type === 'toggle') {
                              e.stopPropagation();
                              soundEffects.playClick();
                              const nextState = effectiveEl.content === 'off' ? 'on' : 'off';
                              handleUpdateInteractiveOverride(effectiveEl.id, { content: nextState });
                            } else if (effectiveEl.type === 'segmented-control') {
                              e.stopPropagation();
                              soundEffects.playClick();
                              const opts = (effectiveEl.content || 'Bulanan | Tahunan | Seumur Hidup')
                                .split('|')
                                .map((s: string) => s.trim())
                                .filter(Boolean);
                              const curIdx = opts.indexOf(effectiveEl.value || opts[0]);
                              const nextOpt = opts[(curIdx + 1) % opts.length];
                              handleUpdateInteractiveOverride(effectiveEl.id, { value: nextOpt });
                            } else if (effectiveEl.type === 'code-tabs') {
                              e.stopPropagation();
                              soundEffects.playClick();
                              const langs = (effectiveEl.subTitle || 'TypeScript | Python | cURL')
                                .split('|')
                                .map((s: string) => s.trim())
                                .filter(Boolean);
                              const curIdx = langs.indexOf(effectiveEl.value || langs[0]);
                              const nextLang = langs[(curIdx + 1) % langs.length];
                              handleUpdateInteractiveOverride(effectiveEl.id, { value: nextLang });
                            } else if (effectiveEl.type === 'audio-player') {
                              e.stopPropagation();
                              soundEffects.playClick();
                              const nextAudioVal = liveInteractiveOverrides[effectiveEl.id]?.value === 'Playing' ? '02:18 / 05:40' : 'Playing';
                              handleUpdateInteractiveOverride(effectiveEl.id, { value: nextAudioVal });
                            } else if (effectiveEl.type === 'poll-card') {
                              e.stopPropagation();
                              soundEffects.playClick();
                              handleUpdateInteractiveOverride(effectiveEl.id, {
                                value: '✓ Pilihan Tercatat • ' + (effectiveEl.value || '1.248 responden'),
                              });
                            } else if (effectiveEl.type === 'avatar-stack') {
                              e.stopPropagation();
                              soundEffects.playClick();
                              const extra = effectiveEl.value || '+12';
                              const nextExtra = extra === '+12' ? '+18' : extra === '+18' ? '+99' : '+12';
                              handleUpdateInteractiveOverride(effectiveEl.id, { value: nextExtra });
                            } else if (effectiveEl.type === 'rating') {
                              e.stopPropagation();
                              soundEffects.playClick();
                              const ratings = ['5.0', '4.8', '4.5', '4.0', '3.5'];
                              const cur = effectiveEl.content || '4.9';
                              const nextIdx = (ratings.findIndex(r => r === cur) + 1) % ratings.length;
                              handleUpdateInteractiveOverride(effectiveEl.id, { content: ratings[nextIdx] });
                            } else if (effectiveEl.type === 'accordion-item') {
                              e.stopPropagation();
                              soundEffects.playClick();
                              const nextVal = effectiveEl.value === 'closed' ? 'open' : 'closed';
                              handleUpdateInteractiveOverride(effectiveEl.id, { value: nextVal });
                            }
                          }}
                          style={{
                            left: `${effectiveEl.x}px`,
                            top: `${effectiveEl.y}px`,
                            width: `${effectiveEl.width}px`,
                            height: `${effectiveEl.height}px`,
                            zIndex: effectiveEl.zIndex,
                            transform: !isRevealed
                              ? 'translateY(16px) scale(0.96)'
                              : [
                                effectiveEl.rotation ? `rotate(${effectiveEl.rotation}deg)` : '',
                                effectiveEl.flipX ? 'scaleX(-1)' : '',
                                effectiveEl.flipY ? 'scaleY(-1)' : '',
                              ]
                                .filter(Boolean)
                                .join(' ') || undefined,
                            opacity: !isRevealed
                              ? 0
                              : effectiveEl.opacity !== undefined
                                ? effectiveEl.opacity
                                : 1,
                            pointerEvents: !isRevealed ? 'none' : undefined,
                            transition: isClickToReveal
                              ? 'opacity 0.35s ease-out, transform 0.35s cubic-bezier(0.16, 1, 0.3, 1)'
                              : undefined,
                          }}
                        >
                          <ElementRenderer element={effectiveEl} isSelected={false} />
                        </div>
                      );
                    });
                })()}

                {/* Dynamic Slide Number Badge in Presenter Mode */}
                {project?.showSlideNumbers && !(project.skipCoverSlideNumber && currentIndex === 0) && (
                  <div
                    data-slide-number="true"
                    className={`absolute pointer-events-none select-none z-20 px-3 py-1 rounded-full text-xs font-semibold tracking-wider backdrop-blur-md shadow-sm border ${project.slideNumberPosition === 'bottom-left'
                      ? 'bottom-6 left-6'
                      : project.slideNumberPosition === 'top-right'
                        ? 'top-6 right-6'
                        : project.slideNumberPosition === 'bottom-center'
                          ? 'bottom-6 left-1/2 -translate-x-1/2'
                          : 'bottom-6 right-6'
                      }`}
                    style={{
                      backgroundColor: 'rgba(15, 23, 42, 0.55)',
                      borderColor: 'rgba(255, 255, 255, 0.15)',
                      color: 'rgba(255, 255, 255, 0.9)',
                      fontVariantNumeric: 'tabular-nums',
                    }}
                  >
                    {project.slideNumberFormat === 'current'
                      ? `${currentIndex + 1}`
                      : `${currentIndex + 1} / ${slides.length}`}
                  </div>
                )}

                {/* Live Doodle / Pen Annotation Canvas */}
                <canvas
                  ref={penCanvasRef}
                  width={currentSlide.width}
                  height={currentSlide.height}
                  className={`absolute inset-0 z-30 transition-opacity ${isPenActive ? 'cursor-crosshair pointer-events-auto' : 'pointer-events-none'
                    }`}
                  onPointerDown={handlePenPointerDown}
                  onPointerMove={handlePenPointerMove}
                  onPointerUp={handlePenPointerUp}
                  onPointerLeave={handlePenPointerUp}
                />
              </div>
            </div>
          </div>

            {/* Floating Pen Palette Toolbar */}
            <PresenterPenToolbar
              isPenActive={isPenActive}
              penColor={penColor}
              setPenColor={setPenColor}
              penWidth={penWidth}
              setPenWidth={setPenWidth}
              undoPenStroke={undoPenStroke}
              clearPenCanvas={clearPenCanvas}
            />

            {/* Glowing Laser Pointer Trail Canvas */}
            {isLaserActive && (
              <canvas
                ref={trailCanvasRef}
                width={slideAreaRef.current?.clientWidth || window.innerWidth}
                height={slideAreaRef.current?.clientHeight || window.innerHeight}
                className="absolute inset-0 pointer-events-none z-40"
              />
            )}

            {/* Glowing Virtual Laser Pointer */}
            {isLaserActive && (
              <div
                className="absolute pointer-events-none z-50 -translate-x-1/2 -translate-y-1/2"
                style={{
                  left: `${laserPos.x}px`,
                  top: `${laserPos.y}px`,
                }}
              >
                <div className="relative flex items-center justify-center">
                  <span
                    className="absolute w-8 h-8 rounded-full animate-ping opacity-35"
                    style={{ backgroundColor: laserColor }}
                  />
                  <span
                    className="w-4 h-4 rounded-full shadow-lg"
                    style={{
                      backgroundColor: laserColor,
                      boxShadow: `0 0 18px 6px ${laserColor}, 0 0 6px #fff`,
                    }}
                  />
                </div>
              </div>
            )}

            {/* Quick Slide Number Jump HUD Overlay */}
            {jumpBuffer && (
              <div className="absolute top-8 left-1/2 -translate-x-1/2 z-50 px-5 py-2.5 bg-slate-900/95 border-2 border-indigo-500 text-white rounded-2xl shadow-2xl backdrop-blur-md flex items-center gap-3 animate-in zoom-in-95 duration-100">
                <span className="text-xs text-indigo-300 font-medium">{t('presenter.jumpToSlide')}</span>
                <span className="font-mono font-extrabold text-xl tracking-wider text-white bg-indigo-600/40 px-3 py-0.5 rounded-lg border border-indigo-500/50">
                  {jumpBuffer}
                </span>
                <span className="text-[10px] text-slate-400 font-mono">{t('presenter.pressEnter')}</span>
              </div>
            )}

            {/* Quick Slide Navigator Drawer */}
            <PresenterSlideNavigator
              showSlideNavigator={showSlideNavigator}
              setShowSlideNavigator={setShowSlideNavigator}
              slides={slides}
              currentIndex={currentIndex}
              navSearch={navSearch}
              setNavSearch={setNavSearch}
              goToSlide={goToSlide}
              slideDoodles={slideDoodlesRef.current}
            />

            {/* Floating Navigation Controls Capsule */}
            <PresenterFloatingHud
              isHidden={isHudHidden}
              presenterTheme={presenterTheme}
              currentIndex={currentIndex}
              totalSlides={slides.length}
              goToPrev={goToPrev}
              goToNext={goToNext}
              showSlideNavigator={showSlideNavigator}
              setShowSlideNavigator={setShowSlideNavigator}
              triggerCelebration={triggerCelebration}
              showReactionMenu={showReactionMenu}
              setShowReactionMenu={setShowReactionMenu}
              reactionMenuRef={reactionMenuRef}
              onSendReaction={emoji => {
                triggerFloatingReaction(emoji);
                channelRef.current?.postMessage({ type: 'REACTION', emoji });
                setShowReactionMenu(false);
              }}
              setShowHelpOverlay={setShowHelpOverlay}
              isPollOpen={livePoll.isOpen}
              onTogglePoll={() => handleUpdatePoll({ ...livePoll, isOpen: !livePoll.isOpen })}
              isAutoPlay={isAutoPlay}
              onToggleAutoPlay={() => setIsAutoPlay(!isAutoPlay)}
              autoPlayRemaining={autoPlayRemaining}
              isClickToReveal={isClickToReveal}
              revealStep={revealStep}
              totalRevealSteps={currentSlide.elements?.filter(e => !e.hidden).length || 0}
              transitionEffect={transitionEffect}
              onSelectTransition={(eff) => {
                setTransitionEffect(eff);
                channelRef.current?.postMessage({
                  type: 'SYNC_PROJECT',
                  slides,
                  currentIndex,
                  blankMode,
                  transitionEffect: eff,
                });
                remoteChannelRef.current?.postMessage({
                  type: 'REMOTE_SYNC_STATE',
                  currentIndex,
                  totalSlides: slides.length,
                  title: currentSlide?.title || `Slide ${currentIndex + 1}`,
                  notes: currentSlide?.notes || '',
                  blankMode,
                  revealStep,
                  totalSteps: currentSlide?.elements?.filter(e => !e.hidden).length || 0,
                  isClickToReveal,
                  secondsElapsed,
                  transitionEffect: eff,
                });
                const nameMap: Record<string, string> = {
                  fade: t('presenter.transFade'),
                  slide: t('presenter.transSlide'),
                  'slide-vertical': t('presenter.transSlideV'),
                  zoom: t('presenter.transZoom'),
                  'flip-cube': t('presenter.transFlip'),
                  'blur-fade': t('presenter.transBlur'),
                };
                setSoundToast(`${t('presenter.transitionNotification')}: ${nameMap[eff] || eff}`);
              }}
              onCycleTransition={() => cycleTransitionEffect('forward')}
              isPenActive={isPenActive}
              onTogglePen={() => {
                setIsPenActive(!isPenActive);
                if (!isPenActive) {
                  setIsLaserActive(false);
                  setIsSpotlightActive(false);
                  setSoundToast(t('presenter.hud.penActive') || 'Pulpen Coretan: Aktif (P)');
                } else {
                  setSoundToast(t('presenter.hud.penInactive') || 'Pulpen: Nonaktif');
                }
                setTimeout(() => setSoundToast(null), 1200);
              }}
              penColor={penColor}
              onChangePenColor={(color) => setPenColor(color)}
              onClearPen={() => {
                clearPenCanvas();
                setSoundToast(t('presenter.hud.clearedDrawings') || 'Semua Coretan Dihapus [C/E]');
                setTimeout(() => setSoundToast(null), 1200);
              }}
              onUndoPen={() => {
                undoPenStroke();
                setSoundToast(t('presenter.hud.undoneDrawing') || 'Coretan Dibatalkan [U]');
                setTimeout(() => setSoundToast(null), 1200);
              }}
              isLaserActive={isLaserActive}
              onToggleLaser={() => {
                channelRef.current?.postMessage({ type: 'LASER_MOVE', pos: null });
                const next = !isLaserActive;
                setIsLaserActive(next);
                if (next) {
                  setIsPenActive(false);
                  setIsSpotlightActive(false);
                  setSoundToast(t('presenter.hud.laserActive') || 'Laser Pointer: Aktif (L)');
                } else {
                  setSoundToast(t('presenter.hud.laserInactive') || 'Laser Pointer: Nonaktif');
                }
                setTimeout(() => setSoundToast(null), 1200);
              }}
              isSpotlightActive={isSpotlightActive}
              onToggleSpotlight={() => {
                channelRef.current?.postMessage({ type: 'LASER_MOVE', pos: null });
                const next = !isSpotlightActive;
                setIsSpotlightActive(next);
                if (next) {
                  setIsPenActive(false);
                  setIsLaserActive(false);
                  setSoundToast(t('presenter.hud.spotlightActive') || 'Lampu Sorot Panggung: Aktif (S)');
                } else {
                  setSoundToast(t('presenter.hud.spotlightInactive') || 'Lampu Sorot: Nonaktif');
                }
                setTimeout(() => setSoundToast(null), 1200);
              }}
              secondsElapsed={secondsElapsed}
            />
          </div>

          {/* Presenter Speaker Notes Sidebar */}
          <PresenterNotesDrawer
            showNotes={showNotes}
            setShowNotes={setShowNotes}
            currentSlide={currentSlide}
            currentIndex={currentIndex}
            slides={slides}
            speechEstimateBadge={speechEstimateBadge}
            setIsPodiumMode={setIsPodiumMode}
            downloadSpeakerNotes={downloadSpeakerNotes}
            onPrintHandout={printSpeakerHandout}
            isTeleprompterRunning={isTeleprompterRunning}
            setIsTeleprompterRunning={setIsTeleprompterRunning}
            teleprompterSpeed={teleprompterSpeed}
            setTeleprompterSpeed={setTeleprompterSpeed}
            notesFontSize={notesFontSize}
            setNotesFontSize={setNotesFontSize}
            notesTextareaRef={notesTextareaRef}
            onUpdateSlideNotes={onUpdateSlideNotes}
            goToNext={goToNext}
            presenterTheme={presenterTheme}
            slideSecondsElapsed={slideSecondsElapsed}
          />
        </div>
      )}

      {/* Sound Toast Notification */}
      {soundToast && (
        <div className="absolute top-16 left-1/2 -translate-x-1/2 z-50 px-4 py-2 bg-slate-900/95 border border-indigo-500/60 text-white rounded-xl shadow-2xl backdrop-blur-md flex items-center gap-2 animate-in fade-in zoom-in-95 duration-150">
          <span className="w-2 h-2 rounded-full bg-indigo-400 animate-ping" />
          <span className="text-xs font-semibold">{soundToast}</span>
        </div>
      )}

      {/* In-Show Presenter Shortcut HUD Modal (? / H) */}
      <PresenterShortcutsHud isOpen={showHelpOverlay} onClose={() => setShowHelpOverlay(false)} />

      {/* Floating Audience Reactions Overlay */}
      <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
        {reactions.map(r => (
          <div
            key={r.id}
            className="absolute bottom-20 text-4xl select-none"
            style={{
              left: `${r.left}%`,
              animation: 'floatUpAndFade 2.2s ease-out forwards',
            }}
          >
            {r.emoji}
          </div>
        ))}
      </div>

      <PresenterRehearsalModal
        isOpen={showRehearsalModal}
        onClose={() => setShowRehearsalModal(false)}
        slides={slides}
        slideDurations={slideDurations}
        totalSeconds={secondsElapsed}
        projectTitle={projectTitle || project?.title || 'Presentasi'}
      />

      {/* Presenter Webcam Picture-in-Picture Floating Head */}
      <PresenterWebcamOverlay
        isActive={isWebcamActive}
        onClose={() => setIsWebcamActive(false)}
      />

      {/* Offline Smartphone Remote Navigation Modal */}
      <PresenterRemoteModal
        isOpen={isRemoteModalOpen}
        onClose={() => setIsRemoteModalOpen(false)}
        currentIndex={currentIndex}
        totalSlides={slides.length}
        sessionId={remoteSessionId}
        onPrevSlide={goToPrev}
        onNextSlide={goToNext}
      />

      <style>{`
        @keyframes floatUpAndFade {
          0% { transform: translateY(0) scale(0.6); opacity: 0; }
          20% { transform: translateY(-30px) scale(1.2); opacity: 1; }
          80% { transform: translateY(-160px) scale(1); opacity: 0.9; }
          100% { transform: translateY(-240px) scale(0.8); opacity: 0; }
        }
      `}</style>
    </div>
  );
};
