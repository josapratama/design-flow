import React, { useState, useEffect, useRef } from "react";
import { Slide, DesignElement } from "../types";
import { ElementRenderer } from "./ElementRenderer";
import { getSlideBackground } from "../utils/slideStyle";
import confetti from "canvas-confetti";
import { soundEffects } from "../utils/audioEffects";
import {
  resolveSlideTransitions,
  getTransitionInClass,
  getStaggeredElements,
} from "../utils/slideTransitionUtils";
import { LivePollState } from "./presenter/PresenterLivePollModal";

interface DoodleStroke {
  color: string;
  width?: number;
  points: Array<{ x: number; y: number }>;
}

interface LaserData {
  xRatio: number;
  yRatio: number;
  color?: string;
  mode?: "laser" | "spotlight";
}

export const AudienceScreen: React.FC = () => {
  const [slides, setSlides] = useState<Slide[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [blankMode, setBlankMode] = useState<"none" | "black" | "white">(
    "none",
  );
  const [transitionEffect, setTransitionEffect] = useState<
    "fade" | "slide" | "slide-vertical" | "zoom" | "flip-cube" | "blur-fade"
  >("fade");
  const [qaTimer, setQaTimer] = useState<{
    active: boolean;
    remainingSeconds: number;
    label?: string;
  } | null>(null);
  const [laserPos, setLaserPos] = useState<LaserData | null>(null);
  const [strokes, setStrokes] = useState<DoodleStroke[]>([]);
  const [showHint, setShowHint] = useState(true);
  const [reactions, setReactions] = useState<
    Array<{ id: number; emoji: string; left: number }>
  >([]);
  const [livePoll, setLivePoll] = useState<LivePollState | null>(null);
  const [pinnedQuestion, setPinnedQuestion] = useState<{
    id: string;
    author: string;
    text: string;
  } | null>(null);
  const [showQaBox, setShowQaBox] = useState(false);
  const [qaAuthor, setQaAuthor] = useState("");
  const [qaText, setQaText] = useState("");
  const [qaSentNotice, setQaSentNotice] = useState(false);

  const triggerFloatingReaction = (emoji: string) => {
    const id = Date.now() + Math.random();
    const left = Math.floor(Math.random() * 70) + 15;
    setReactions((prev) => [...prev.slice(-15), { id, emoji, left }]);
    setTimeout(() => {
      setReactions((prev) => prev.filter((r) => r.id !== id));
    }, 2200);
  };

  const handleSendReaction = (emoji: string) => {
    triggerFloatingReaction(emoji);
    channelRef.current?.postMessage({
      type: "REACTION",
      emoji,
    });
  };
  const [windowDimensions, setWindowDimensions] = useState({
    width: typeof window !== "undefined" ? window.innerWidth : 1920,
    height: typeof window !== "undefined" ? window.innerHeight : 1080,
  });

  const [isClickToReveal, setIsClickToReveal] = useState(false);
  const [revealStep, setRevealStep] = useState(1);
  const [liveInteractiveOverrides, setLiveInteractiveOverrides] = useState<Record<string, Partial<DesignElement>>>({});
  const [isCursorHidden, setIsCursorHidden] = useState(false);
  const [showAudienceHud, setShowAudienceHud] = useState(false);
  const [currentTime, setCurrentTime] = useState("");
  const cursorIdleTimerRef = useRef<any>(null);

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }));
    };
    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === "h") {
        setShowAudienceHud((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  const handleMouseMove = () => {
    setIsCursorHidden(false);
    if (cursorIdleTimerRef.current) clearTimeout(cursorIdleTimerRef.current);
    cursorIdleTimerRef.current = setTimeout(() => {
      setIsCursorHidden(true);
    }, 2500);
  };

  useEffect(() => {
    return () => {
      if (cursorIdleTimerRef.current) clearTimeout(cursorIdleTimerRef.current);
    };
  }, []);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const channelRef = useRef<BroadcastChannel | null>(null);
  const laserTrailCanvasRef = useRef<HTMLCanvasElement>(null);
  const laserTrailPointsRef = useRef<Array<{ x: number; y: number; time: number }>>([]);
  const currentSlideRef = useRef<Slide | undefined>(undefined);

  // Fade out top hint after 5 seconds
  useEffect(() => {
    const timer = setTimeout(() => setShowHint(false), 5000);
    return () => clearTimeout(timer);
  }, []);

  // Window resize & fullscreen change handler
  useEffect(() => {
    const handleResize = () => {
      setWindowDimensions({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };
    window.addEventListener("resize", handleResize);
    document.addEventListener("fullscreenchange", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
      document.removeEventListener("fullscreenchange", handleResize);
    };
  }, []);

  // Redraw doodle strokes on canvas whenever strokes or slide changes
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    strokes.forEach((stroke) => {
      if (stroke.points.length < 2) return;
      ctx.strokeStyle = stroke.color;
      ctx.lineWidth = stroke.width || 4;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.beginPath();
      ctx.moveTo(stroke.points[0].x, stroke.points[0].y);
      for (let i = 1; i < stroke.points.length; i++) {
        ctx.lineTo(stroke.points[i].x, stroke.points[i].y);
      }
      ctx.stroke();
    });
  }, [strokes, currentIndex]);

  // Listen to BroadcastChannel for synchronized presenter state
  useEffect(() => {
    // Initial restore from localStorage
    try {
      const saved = localStorage.getItem("designflow_audience_state");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.slides) setSlides(parsed.slides);
        if (typeof parsed.currentIndex === "number")
          setCurrentIndex(parsed.currentIndex);
        if (parsed.blankMode) setBlankMode(parsed.blankMode);
        if (parsed.transitionEffect)
          setTransitionEffect(parsed.transitionEffect);
      }
    } catch (e) {
      console.warn("Gagal membaca saved audience state:", e);
    }

    const channel = new BroadcastChannel("designflow_presentation");
    channelRef.current = channel;

    // If the presenter opened before this window, retry every 2 seconds
    // until we receive a SYNC_PROJECT response (up to 5 retries).
    let retryCount = 0;
    let hasSynced = false;

    channel.onmessage = (event) => {
      const data = event.data;
      if (!data) return;

      if (data.type === "SYNC_PROJECT") {
        hasSynced = true;
        if (data.slides) setSlides(data.slides);
        if (data.transitionEffect) setTransitionEffect(data.transitionEffect);
        if (typeof data.currentIndex === "number") {
          setCurrentIndex((prev) => {
            if (prev !== data.currentIndex) {
              setStrokes([]);
            }
            return data.currentIndex;
          });
        }
        if (data.blankMode) setBlankMode(data.blankMode);
        if (typeof data.isClickToReveal === "boolean") setIsClickToReveal(data.isClickToReveal);
        if (typeof data.revealStep === "number") setRevealStep(data.revealStep);
        if (data.liveInteractiveOverrides) setLiveInteractiveOverrides(data.liveInteractiveOverrides);
        if (data.livePoll) setLivePoll(data.livePoll);
        if (data.qaTimer !== undefined) setQaTimer(data.qaTimer);
        if (data.pinnedQuestion !== undefined) setPinnedQuestion(data.pinnedQuestion);
      } else if (data.type === "SLIDE_CHANGE") {
        if (typeof data.index === "number") {
          setCurrentIndex(data.index);
          setStrokes(Array.isArray(data.strokes) ? data.strokes : []);
          setLiveInteractiveOverrides({});
          if (typeof data.revealStep === "number") setRevealStep(data.revealStep);
          else setRevealStep(1);
          if (typeof data.isClickToReveal === "boolean") setIsClickToReveal(data.isClickToReveal);
        }
      } else if (data.type === "REVEAL_STEP") {
        if (typeof data.step === "number") setRevealStep(data.step);
        if (typeof data.isClickToReveal === "boolean") setIsClickToReveal(data.isClickToReveal);
      } else if (data.type === "INTERACTIVE_OVERRIDE" && data.overrides) {
        setLiveInteractiveOverrides(data.overrides);
      } else if (data.type === "BLANK_MODE") {
        setBlankMode(data.mode);
      } else if (data.type === "LASER_MOVE") {
        setLaserPos(data.pos);
        const activeSlide = currentSlideRef.current;
        if (data.pos && activeSlide) {
          laserTrailPointsRef.current.push({
            x: data.pos.xRatio * (activeSlide.width || 1920),
            y: data.pos.yRatio * (activeSlide.height || 1080),
            time: Date.now(),
          });
          if (laserTrailPointsRef.current.length > 50) {
            laserTrailPointsRef.current.shift();
          }
        } else if (!data.pos) {
          laserTrailPointsRef.current = [];
        }
      } else if (data.type === "SYNC_STROKES") {
        setStrokes(data.strokes || []);
      } else if (data.type === "CONFETTI") {
        confetti({ particleCount: 90, spread: 75, origin: { y: 0.6 } });
      } else if (data.type === "REACTION" && data.emoji) {
        triggerFloatingReaction(data.emoji);
      } else if (data.type === "SYNC_POLL" && data.poll) {
        setLivePoll(data.poll);
      } else if (data.type === "SYNC_QA_TIMER") {
        setQaTimer(data.qaTimer || null);
      } else if (data.type === "SYNC_PINNED_QUESTION") {
        setPinnedQuestion(data.question || null);
      }
    };

    // Ask presenter for current state
    channel.postMessage({ type: "REQUEST_SYNC" });

    // Retry every 2 seconds until we receive a SYNC_PROJECT response (up to 5 retries).
    const retryTimer = setInterval(() => {
      if (hasSynced || retryCount >= 5) {
        clearInterval(retryTimer);
        return;
      }
      retryCount++;
      channel.postMessage({ type: "REQUEST_SYNC" });
    }, 2000);

    return () => {
      channel.close();
      channelRef.current = null;
      clearInterval(retryTimer);
    };
  }, []);

  const handleToggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  };

  // Keyboard navigation & wireless presentation clicker support
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Toggle fullscreen (F or F11 handled by browser)
      if (e.key.toLowerCase() === "f") {
        e.preventDefault();
        handleToggleFullscreen();
        return;
      }

      // Blank Screen shortcuts
      if (e.key.toLowerCase() === "b") {
        e.preventDefault();
        setBlankMode((prev) => {
          const next = prev === "black" ? "none" : "black";
          channelRef.current?.postMessage({ type: "BLANK_MODE", mode: next });
          return next;
        });
        return;
      }
      if (e.key.toLowerCase() === "w") {
        e.preventDefault();
        setBlankMode((prev) => {
          const next = prev === "white" ? "none" : "white";
          channelRef.current?.postMessage({ type: "BLANK_MODE", mode: next });
          return next;
        });
        return;
      }

      // Next slide (Presentation clickers emit PageDown, ArrowRight, Space, or Enter)
      if (
        e.key === "ArrowRight" ||
        e.key === "ArrowDown" ||
        e.key === "PageDown" ||
        e.key === " " ||
        e.key === "Enter"
      ) {
        e.preventDefault();
        if (currentIndex < slides.length - 1) {
          const nextIdx = currentIndex + 1;
          setCurrentIndex(nextIdx);
          setStrokes([]);
          channelRef.current?.postMessage({
            type: "SLIDE_CHANGE",
            index: nextIdx,
          });
        }
        return;
      }

      // Previous slide (Presentation clickers emit PageUp, ArrowLeft, or Backspace)
      if (
        e.key === "ArrowLeft" ||
        e.key === "ArrowUp" ||
        e.key === "PageUp" ||
        e.key === "Backspace"
      ) {
        e.preventDefault();
        if (currentIndex > 0) {
          const prevIdx = currentIndex - 1;
          setCurrentIndex(prevIdx);
          setStrokes([]);
          channelRef.current?.postMessage({
            type: "SLIDE_CHANGE",
            index: prevIdx,
          });
        }
        return;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentIndex, slides.length]);

  const currentSlide = slides[currentIndex];
  currentSlideRef.current = currentSlide;

  // 60fps Glowing Laser Pointer Trail Loop for Audience Screen
  useEffect(() => {
    if (!laserPos || laserPos.mode === "spotlight") {
      laserTrailPointsRef.current = [];
      const canvas = laserTrailCanvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext("2d");
        ctx?.clearRect(0, 0, canvas.width, canvas.height);
      }
      return;
    }

    let animId: number;
    const canvas = laserTrailCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const renderLaserTrail = () => {
      const now = Date.now();
      laserTrailPointsRef.current = laserTrailPointsRef.current.filter((p) => now - p.time < 380);
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const pts = laserTrailPointsRef.current;
      const col = laserPos.color || "#f43f5e";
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
          ctx.strokeStyle = col;
          ctx.globalAlpha = alpha;
          ctx.lineWidth = width;
          ctx.lineCap = "round";
          ctx.lineJoin = "round";
          ctx.shadowColor = col;
          ctx.shadowBlur = progress * 14;
          ctx.stroke();
        }
        ctx.globalAlpha = 1;
        ctx.shadowBlur = 0;
      }

      animId = requestAnimationFrame(renderLaserTrail);
    };

    animId = requestAnimationFrame(renderLaserTrail);
    return () => cancelAnimationFrame(animId);
  }, [laserPos, currentSlide]);

  if (!currentSlide) {
    return (
      <div className="fixed inset-0 bg-slate-950 flex flex-col items-center justify-center text-slate-400 select-none font-sans">
        <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center animate-pulse mb-4">
          <span className="w-3 h-3 rounded-full bg-indigo-500 animate-ping" />
        </div>
        <h2 className="text-base font-bold text-slate-100 mb-1">
          Menunggu Sinyal Presentasi...
        </h2>
        <p className="text-xs text-slate-500">
          Jendela ini akan otomatis menampilkan slide saat Anda memulai
          presentasi di jendela utama.
        </p>
      </div>
    );
  }

  const slideWidth = currentSlide.width || 1920;
  const slideHeight = currentSlide.height || 1080;
  const scale = Math.min(
    windowDimensions.width / slideWidth,
    windowDimensions.height / slideHeight,
  );
  const scaledWidth = Math.round(slideWidth * scale);
  const scaledHeight = Math.round(slideHeight * scale);

  const { effectiveIn, inDuration } = resolveSlideTransitions(currentSlide);
  const transitionClass = getTransitionInClass(effectiveIn || (transitionEffect as any));

  return (
    <div
      onDoubleClick={handleToggleFullscreen}
      onMouseMove={handleMouseMove}
      className={`fixed inset-0 bg-black flex items-center justify-center overflow-hidden select-none ${
        isCursorHidden ? "cursor-none" : "cursor-default"
      }`}
      title="Klik ganda untuk beralih mode Layar Penuh"
    >
      {/* Subtle Hint */}
      {showHint && (
        <div className="absolute top-4 right-4 z-50 bg-slate-900/90 border border-slate-800 text-slate-300 text-xs px-3.5 py-1.5 rounded-full backdrop-blur-md animate-in fade-in transition-opacity shadow-xl flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>
            Layar Audiens (Proyektor) • Dobel-klik /{" "}
            <kbd className="text-indigo-300 font-bold">F11</kbd> Layar Penuh
          </span>
        </div>
      )}

      {/* Blank Screen Overlay with Smooth Transition */}
      {blankMode === "black" && (
        <div className="absolute inset-0 bg-black z-40 transition-opacity duration-300 animate-in fade-in" />
      )}
      {blankMode === "white" && (
        <div className="absolute inset-0 bg-white z-40 transition-opacity duration-300 animate-in fade-in" />
      )}

      {/* Live Q&A Countdown Timer Pill */}
      {qaTimer && qaTimer.active && (
        <div
          className={`fixed top-4 left-4 z-40 px-4 py-2 rounded-2xl border backdrop-blur-md shadow-2xl flex items-center gap-2.5 animate-in fade-in duration-200 ${
            qaTimer.remainingSeconds <= 30
              ? "bg-rose-950/90 border-rose-500/50 text-rose-200 animate-pulse"
              : "bg-slate-900/90 border-indigo-500/40 text-slate-100"
          }`}
        >
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-300">
            {qaTimer.label || "Sesi Q&A"}
          </span>
          <span className="text-base font-mono font-extrabold tabular-nums">
            {Math.floor(qaTimer.remainingSeconds / 60)
              .toString()
              .padStart(2, "0")}
            :{(qaTimer.remainingSeconds % 60).toString().padStart(2, "0")}
          </span>
        </div>
      )}

      {/* Pinned Audience Q&A Spotlight Card */}
      {pinnedQuestion && (
        <div className="fixed bottom-20 left-1/2 -translate-x-1/2 z-40 w-[92vw] max-w-2xl bg-slate-900/95 border-2 border-cyan-500/50 rounded-2xl p-4 sm:p-5 shadow-2xl backdrop-blur-xl animate-in slide-in-from-bottom-4 duration-200">
          <div className="flex items-center gap-2 mb-1.5">
            <span className="px-2 py-0.5 rounded-full bg-cyan-500/20 border border-cyan-500/40 text-cyan-300 text-[10px] font-bold uppercase tracking-wider">
              Pertanyaan Audiens
            </span>
            <span className="text-xs font-bold text-slate-300">
              @{pinnedQuestion.author || "Audiens"}
            </span>
          </div>
          <p className="text-sm sm:text-base font-semibold text-white leading-relaxed">
            “{pinnedQuestion.text}”
          </p>
        </div>
      )}

      {/* Live Poll Audience Overlay */}
      {livePoll &&
        livePoll.isOpen &&
        (() => {
          const totalVotes = livePoll.options.reduce(
            (acc, o) => acc + o.votes,
            0,
          );
          return (
            <div className="absolute inset-0 z-45 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-6 animate-in fade-in duration-200">
              <div className="w-full max-w-2xl bg-slate-900 border border-indigo-500/40 rounded-2xl p-6 shadow-2xl space-y-5">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <span className="text-xs font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                    📊 Live Poll Audiens
                  </span>
                  <span className="text-xs text-slate-400 font-mono">
                    Total Suara:{" "}
                    <strong className="text-white">{totalVotes}</strong>
                  </span>
                </div>
                <h2 className="text-lg sm:text-xl font-extrabold text-white leading-snug">
                  {livePoll.question}
                </h2>
                <div className="space-y-3">
                  {livePoll.options.map((opt) => {
                    const pct =
                      totalVotes > 0
                        ? Math.round((opt.votes / totalVotes) * 100)
                        : 0;
                    const isWin = livePoll.winnerId === opt.id;
                    return (
                      <div
                        key={opt.id}
                        className={`p-3.5 rounded-xl border relative overflow-hidden ${
                          isWin
                            ? "bg-indigo-950/70 border-amber-400 ring-2 ring-amber-400/40"
                            : "bg-slate-950/80 border-slate-800"
                        }`}
                      >
                        <div
                          className="absolute inset-y-0 left-0 opacity-25 transition-all duration-500"
                          style={{
                            width: `${pct}%`,
                            backgroundColor: opt.color,
                          }}
                        />
                        <div className="relative z-10 flex items-center justify-between gap-3">
                          <div className="flex items-center gap-3 min-w-0">
                            <span
                              className="w-7 h-7 rounded-lg flex items-center justify-center font-mono font-extrabold text-xs text-white shrink-0"
                              style={{ backgroundColor: opt.color }}
                            >
                              {opt.label}
                            </span>
                            <span className="text-sm font-bold text-slate-100 truncate">
                              {opt.text}
                            </span>
                          </div>
                          <span className="text-sm font-mono font-extrabold text-white shrink-0">
                            {pct}% ({opt.votes})
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          );
        })()}

      {/* Scaled Slide Box (centers in viewport without flex layout blowout) */}
      <div
        style={{
          width: `${scaledWidth}px`,
          height: `${scaledHeight}px`,
          position: "relative",
          flexShrink: 0,
        }}
      >
        {/* Scale Transformer (isolated from CSS animations) */}
        <div
          style={{
            width: `${slideWidth}px`,
            height: `${slideHeight}px`,
            transform: `scale(${scale})`,
            transformOrigin: "top left",
            position: "absolute",
            top: 0,
            left: 0,
          }}
        >
          {/* Animated Slide Canvas */}
          <div
            key={currentIndex}
            className={`w-full h-full relative shadow-2xl overflow-hidden ${transitionClass}`}
            style={{
              background: currentSlide.wallpaperBlur ? (currentSlide.background || '#0f172a') : getSlideBackground(currentSlide),
              ["--df-trans-in-dur" as any]: `${inDuration}s`,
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
            {/* Slide Elements */}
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
            .filter((el) => !el.hidden)
            .sort((a, b) => a.zIndex - b.zIndex)
            .map((el, elIdx) => {
              const effectiveEl = { ...el, ...(liveInteractiveOverrides[el.id] || {}) };
              const isRevealed = !isClickToReveal || elIdx < revealStep;

              return (
                <div
                  key={effectiveEl.id}
                  className={`absolute ${effectiveEl.linkToSlideId ? "cursor-pointer hover:ring-2 hover:ring-indigo-400/80 transition-all rounded-sm" : ""}`}
                  onClick={() => {
                    if (effectiveEl.linkToSlideId) {
                      const targetIdx = slides.findIndex(
                        (s) => s.id === effectiveEl.linkToSlideId,
                      );
                      if (targetIdx !== -1 && targetIdx !== currentIndex) {
                        setCurrentIndex(targetIdx);
                        soundEffects.playSlideTransition();
                        channelRef.current?.postMessage({
                          type: "SLIDE_CHANGE",
                          index: targetIdx,
                        });
                      }
                    }
                  }}
                  style={{
                    left: `${effectiveEl.x}px`,
                    top: `${effectiveEl.y}px`,
                    width: `${effectiveEl.width}px`,
                    height: `${effectiveEl.height}px`,
                    zIndex: effectiveEl.zIndex,
                    transform: !isRevealed
                      ? "translateY(16px) scale(0.96)"
                      : [
                          effectiveEl.rotation ? `rotate(${effectiveEl.rotation}deg)` : "",
                          effectiveEl.flipX ? "scaleX(-1)" : "",
                          effectiveEl.flipY ? "scaleY(-1)" : "",
                        ]
                          .filter(Boolean)
                          .join(" ") || undefined,
                    opacity: !isRevealed ? 0 : effectiveEl.opacity !== undefined ? effectiveEl.opacity : 1,
                    transition: isClickToReveal
                      ? "opacity 0.35s ease-out, transform 0.35s cubic-bezier(0.16, 1, 0.3, 1)"
                      : undefined,
                    pointerEvents: !isRevealed ? "none" : undefined,
                  }}
                >
                  <ElementRenderer element={effectiveEl} isSelected={false} />
                </div>
              );
            });
        })()}

        {/* Live Synchronized Doodle Canvas from Presenter */}
        <canvas
          ref={canvasRef}
          width={currentSlide.width}
          height={currentSlide.height}
          className="absolute inset-0 z-30 pointer-events-none"
        />

        {/* Virtual Spotlight Mode (Stage Light focus) */}
        {laserPos && laserPos.mode === "spotlight" && (
          <div
            className="absolute inset-0 pointer-events-none z-45 transition-opacity duration-100"
            style={{
              background: `radial-gradient(circle 140px at ${laserPos.xRatio * currentSlide.width}px ${laserPos.yRatio * currentSlide.height}px, transparent 0%, rgba(0,0,0,0.72) 100%)`,
            }}
          />
        )}

        {/* Glowing Laser Pointer Trail Canvas */}
        {laserPos && laserPos.mode !== "spotlight" && (
          <canvas
            ref={laserTrailCanvasRef}
            width={currentSlide.width}
            height={currentSlide.height}
            className="absolute inset-0 pointer-events-none z-45"
          />
        )}

        {/* Glowing Virtual Laser Pointer accurately scaled inside slide */}
        {laserPos && laserPos.mode !== "spotlight" && (
          <div
            className="absolute pointer-events-none z-50 -translate-x-1/2 -translate-y-1/2"
            style={{
              left: `${laserPos.xRatio * currentSlide.width}px`,
              top: `${laserPos.yRatio * currentSlide.height}px`,
            }}
          >
            <div className="relative flex items-center justify-center">
              <span
                className="absolute w-8 h-8 rounded-full animate-ping opacity-40"
                style={{ backgroundColor: laserPos.color || "#f43f5e" }}
              />
              <span
                className="w-4 h-4 rounded-full shadow-lg"
                style={{
                  backgroundColor: laserPos.color || "#f43f5e",
                  boxShadow: `0 0 18px 6px ${laserPos.color || "#f43f5e"}, 0 0 4px #fff`,
                }}
              />
            </div>
          </div>
        )}
          </div>
        </div>
      </div>

      {/* Floating Audience Reactions Overlay */}
      <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
        {reactions.map((r) => (
          <div
            key={r.id}
            className="absolute bottom-16 text-4xl select-none"
            style={{
              left: `${r.left}%`,
              animation: "floatUpAndFade 2.2s ease-out forwards",
            }}
          >
            {r.emoji}
          </div>
        ))}
      </div>

      {/* Audience Interactive Reaction Bar & Optional HUD Toggle */}
      <div className="fixed bottom-4 z-40 bg-slate-900/80 hover:bg-slate-900/95 border border-slate-700/60 backdrop-blur-md rounded-full px-3 py-1 shadow-2xl flex items-center gap-1.5 transition-all">
        <span className="text-[11px] text-slate-400 font-medium mr-1 select-none hidden sm:inline">
          Reaksi:
        </span>
        {["👏", "❤️", "🔥", "💡", "🚀"].map((emoji) => (
          <button
            key={emoji}
            type="button"
            onClick={() => handleSendReaction(emoji)}
            title={`Kirim reaksi ${emoji} ke pembicara`}
            className="w-8 h-8 flex items-center justify-center text-lg hover:scale-125 active:scale-95 transition-transform rounded-full hover:bg-slate-800"
          >
            {emoji}
          </button>
        ))}

        <div className="h-4 w-px bg-slate-700 mx-1" />

        <button
          type="button"
          onClick={() => setShowQaBox((prev) => !prev)}
          title="Kirim pertanyaan ke pembicara"
          className={`px-2.5 py-1 flex items-center gap-1 text-[11px] font-semibold rounded-full transition-colors ${
            showQaBox
              ? "bg-cyan-600 text-white"
              : "text-cyan-300 hover:text-white hover:bg-slate-800"
          }`}
        >
          <span>💬 Tanya</span>
        </button>

        <div className="h-4 w-px bg-slate-700 mx-1" />

        <button
          type="button"
          onClick={() => setShowAudienceHud((prev) => !prev)}
          title={showAudienceHud ? "Sembunyikan Jam & Info Slide [H]" : "Tampilkan Jam & Info Slide [H]"}
          className={`px-2 py-0.5 flex items-center gap-1 text-[11px] font-medium rounded-full transition-colors ${
            showAudienceHud
              ? "bg-indigo-600/80 text-white font-semibold"
              : "text-slate-400 hover:text-white hover:bg-slate-800"
          }`}
        >
          <span>{currentTime || "🕒"}</span>
        </button>
      </div>

      {/* Audience Q&A Question Submission Popover */}
      {showQaBox && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!qaText.trim()) return;
            channelRef.current?.postMessage({
              type: "AUDIENCE_QUESTION",
              question: {
                id: `qa_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
                author: qaAuthor.trim() || "Audiens",
                text: qaText.trim(),
                timestamp: Date.now(),
              },
            });
            setQaText("");
            setQaSentNotice(true);
            setTimeout(() => {
              setQaSentNotice(false);
              setShowQaBox(false);
            }, 1200);
          }}
          onClick={(e) => e.stopPropagation()}
          className="fixed bottom-16 left-1/2 -translate-x-1/2 z-50 w-[90vw] max-w-sm bg-slate-900/95 border border-slate-700 rounded-2xl p-3.5 shadow-2xl backdrop-blur-xl space-y-2 animate-in zoom-in-95 duration-150"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-cyan-300">Kirim Pertanyaan Q&A</span>
            <button
              type="button"
              onClick={() => setShowQaBox(false)}
              className="text-xs text-slate-400 hover:text-white px-1.5"
            >
              ✕
            </button>
          </div>
          <input
            type="text"
            value={qaAuthor}
            onChange={(e) => setQaAuthor(e.target.value)}
            placeholder="Nama Anda (opsional)"
            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-white outline-none focus:border-cyan-500"
          />
          <textarea
            value={qaText}
            onChange={(e) => setQaText(e.target.value)}
            placeholder="Tulis pertanyaan singkat..."
            rows={2}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-white outline-none focus:border-cyan-500 resize-none"
          />
          <button
            type="submit"
            disabled={!qaText.trim() || qaSentNotice}
            className="w-full py-1.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 disabled:opacity-50 text-white text-xs font-bold transition-colors"
          >
            {qaSentNotice ? "✓ Terkirim ke Pembicara" : "Kirim Pertanyaan"}
          </button>
        </form>
      )}

      {/* Discreet Corner Clock & Slide Counter HUD */}
      {showAudienceHud && (
        <div className="fixed bottom-4 right-4 z-40 bg-slate-900/90 border border-slate-700/80 backdrop-blur-md rounded-xl px-3 py-1.5 shadow-2xl flex items-center gap-2.5 text-xs text-slate-300 pointer-events-none select-none font-medium animate-in fade-in duration-200">
          <span className="font-semibold tracking-wide text-white">{currentTime}</span>
          <span className="w-1 h-1 rounded-full bg-slate-600" />
          <span className="text-slate-400 font-mono">
            {currentIndex + 1} / {slides.length}
          </span>
        </div>
      )}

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
