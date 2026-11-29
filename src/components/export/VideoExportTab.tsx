import React, { useState, useMemo, useEffect, useRef } from "react";
import {
  Download,
  Loader2,
  Video,
  Smartphone,
  Globe,
  Sparkles,
  Check,
  Bot,
  Play,
  Volume2,
  Film,
  RefreshCw,
  ExternalLink,
  Copy,
  AlertCircle,
  FileText,
  Layers,
  Activity,
  Square,
  Gauge,
  Trash2,
  Music,
  Archive,
  Clock,
  Zap,
  Type,
  Flame,
} from "lucide-react";
import { DesignProject } from "../../types";
import { checkVideoFormatSupport } from "../../engine/videoExporter";
import {
  getAutomatorStatus,
  getAutomatorBackgrounds,
  getAutomatorBgm,
  getAutomatorDownloadAllZipUrl,
  getAutomatorScheduler,
  triggerAutomatorSchedulerNow,
  reburnAutomatorSubtitles,
  updateAutomatorVideoStatus,
  streamAutomatorVideo,
  previewAutomatorVoice,
  scoreAutomatorHook,
  polishAutomatorScript,
  queueAutomatorSeries,
  getAutomatorVideos,
  deleteAutomatorVideo,
  AutomatorStatus,
  AutomatorSchedulerConfig,
  AutomatorVideoItem,
  HookScoreResult,
} from "../../utils/apiClient";
import confetti from "canvas-confetti";
import { useTranslation } from "../../i18n/PolyglotContext";

interface VideoExportTabProps {
  project: DesignProject;
  isExporting: boolean;
  exportProgress: string;
  onCancelVideo?: () => void;
  onExport: (
    secondsPerSlide: number,
    format: "mp4" | "webm",
    enableTransition: boolean,
    slideRange?: [number, number],
    bgmAudioUrl?: string,
    bgmVolume?: number,
    enableProgressBar?: boolean,
    progressBarColor?: string,
    showSlideNumber?: boolean,
  ) => Promise<void>;
}

export const VideoExportTab: React.FC<VideoExportTabProps> = ({
  project,
  isExporting,
  exportProgress,
  onCancelVideo,
  onExport,
}) => {
  const { t, locale } = useTranslation();
  const [activeSubTab, setActiveSubTab] = useState<"browser" | "automator">("browser");

  // In-browser recorder state
  const formatSupport = useMemo(() => checkVideoFormatSupport(), []);
  const [format, setFormat] = useState<"mp4" | "webm">(() => formatSupport.recommendedFormat);
  const [seconds, setSeconds] = useState(3);
  const [enableTransition, setEnableTransition] = useState(true);

  // TikTok Automator state
  const isCanvasVertical = Boolean(
    project.slides[0] && (project.slides[0].height || 1080) > (project.slides[0].width || 1920)
  );
  const [automatorStatus, setAutomatorStatus] = useState<AutomatorStatus | null>(null);
  const [isLoadingStatus, setIsLoadingStatus] = useState(false);
  const [voice, setVoice] = useState("gadis");
  const [aspectRatio, setAspectRatio] = useState<"9:16" | "16:9">(() => (isCanvasVertical ? "9:16" : "16:9"));
  const [background, setBackground] = useState("gameplay");
  const [bgmTrack, setBgmTrack] = useState("niche_smart");
  const [bgmVolume, setBgmVolume] = useState(0.12);
  const [bgmOptions, setBgmOptions] = useState<{ id: string; name: string }[]>([
    { id: "niche_smart", name: t("videoExport.smartNicheBgm") },
    { id: "lofi_chill.mp3", name: "Lofi Hip Hop Chill" },
    { id: "cinematic_epic.mp3", name: "Cinematic Motivational" },
    { id: "upbeat_vibes.mp3", name: "Upbeat Modern Pop" },
    { id: "ambient_focus.mp3", name: "Ambient Piano Focus" },
    { id: "none", name: "Mute (Tanpa Musik)" },
  ]);
  const [watermark, setWatermark] = useState("DesignFlow AI");
  const [subtitlePosition, setSubtitlePosition] = useState<"safe_bottom" | "center">("safe_bottom");
  const [enableSfx, setEnableSfx] = useState(true);
  const [voiceEq, setVoiceEq] = useState("warm_podcast");
  const [subtitleStyle, setSubtitleStyle] = useState("hormozi");
  const [enableWaveform, setEnableWaveform] = useState(false);
  const [isPolishing, setIsPolishing] = useState(false);
  const [isQueuingSeries, setIsQueuingSeries] = useState(false);
  const [seriesSuccessMsg, setSeriesSuccessMsg] = useState<string | null>(null);
  const [scriptText, setScriptText] = useState("");
  const [topicText, setTopicText] = useState(project.title || "Konten Edukasi Singkat");
  const [isGeneratingAi, setIsGeneratingAi] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedRecentCaptionId, setCopiedRecentCaptionId] = useState<string | null>(null);
  const [generatedVideo, setGeneratedVideo] = useState<{
    url: string;
    duration?: number;
    caption?: string;
    filename?: string;
    srt_url?: string;
    audio_url?: string;
    srt_filename?: string;
    audio_filename?: string;
  } | null>(null);
  const [copiedCaption, setCopiedCaption] = useState(false);

  const DEFAULT_BACKGROUNDS = [
    { id: "gameplay", name: "Gameplay Dinamis (GTA/Subway)" },
    { id: "minecraft", name: "Minecraft Parkour" },
    { id: "subway_surfers", name: "Subway Surfers Loop" },
    { id: "tech", name: "Cyber Tech Grid" },
    { id: "nature", name: "Nature 4K Drone" },
  ];

  const NICHE_HOOK_PRESETS: Record<string, string[]> = {
    psikologi: [
      "3 Trik psikologi gelap yang sering dipakai orang manipulatif...",
      "Kenapa otak kita sering overthinking di malam hari? Ini penjelasannya...",
      "Tanda psikologis seseorang diam-diam kagum dan naksir kamu...",
    ],
    finansial: [
      "Cara mengatur gaji UMR biar tetap bisa nabung dan investasi...",
      "3 Kesalahan finansial di umur 20-an yang bikin nyesel seumur hidup...",
      "Rumus 50-30-20: Cara simpel kelola uang anti boncos tiap bulan...",
    ],
    fakta: [
      "Fakta unik dunia yang kedengarannya bohong tapi 100% nyata...",
      "Misteri bawah laut yang sampai sekarang belum terpecahkan ilmuwan...",
      "Tahukah kamu? Hal aneh ini terjadi setiap kali kamu tidur lelap...",
    ],
    bisnis: [
      "5 Ide bisnis modal kecil yang bisa hasilkan jutaan dari rumah...",
      "Strategi marketing jenius yang bikin produk biasa jadi laris manis...",
      "Rahasia membangun personal branding di TikTok dari nol...",
    ],
    teknologi: [
      "Website AI gratis yang bikin tugas dan kerjaanmu kelar 10x lebih cepat...",
      "Fitur tersembunyi di smartphone kamu yang jarang banget dipakai orang...",
      "Perkembangan AI terbaru di 2026 yang wajib kamu tahu sekarang...",
    ],
    kesehatan: [
      "Minum ini sebelum tidur kalau kamu sering susah tidur dan insomnia...",
      "3 Kebiasaan pagi sederhana yang ampuh turunkan berat badan...",
      "Tanda tubuhmu kekurangan vitamin D tapi sering diabaikan...",
    ],
    horor: [
      "Kisah nyata menyeramkan yang pernah terjadi di kos-kosan tua ini...",
      "Jangan pernah lakukan hal ini kalau kamu sendirian di kamar hotel...",
      "Rekaman suara misterius yang sampai sekarang bikin merinding...",
    ],
  };
  const [backgroundOptions, setBackgroundOptions] = useState<{ id: string; name: string }[]>(DEFAULT_BACKGROUNDS);
  const [niche, setNiche] = useState("psikologi");
  const [recentVideos, setRecentVideos] = useState<AutomatorVideoItem[]>([]);
  const [deletingVideoId, setDeletingVideoId] = useState<string | null>(null);
  const [browserBgm, setBrowserBgm] = useState<string>("none");
  const [browserBgmVolume, setBrowserBgmVolume] = useState<number>(0.25);
  const [enableBrowserProgressBar, setEnableBrowserProgressBar] = useState(true);
  const [enableSlideNumberOverlay, setEnableSlideNumberOverlay] = useState(false);
  const [isPlayingAudition, setIsPlayingAudition] = useState(false);
  const auditionAudioRef = useRef<HTMLAudioElement | null>(null);
  const auditionSynthRef = useRef<{ stop: () => void; ctx: AudioContext } | null>(null);
  const [schedulerConfig, setSchedulerConfig] = useState<AutomatorSchedulerConfig | null>(null);
  const [isTriggeringScheduler, setIsTriggeringScheduler] = useState(false);
  const [schedulerMessage, setSchedulerMessage] = useState<string | null>(null);
  const [reburningVideoId, setReburningVideoId] = useState<string | null>(null);
  const [reburnStyleModalVideo, setReburnStyleModalVideo] = useState<AutomatorVideoItem | null>(null);
  const [reburnSelectedStyle, setReburnSelectedStyle] = useState("mrbeast");
  const [updatingStatusId, setUpdatingStatusId] = useState<string | null>(null);
  const [slideRangeStart, setSlideRangeStart] = useState(1);
  const [slideRangeEnd, setSlideRangeEnd] = useState(project.slides.length || 1);
  const [isPreviewingVoice, setIsPreviewingVoice] = useState(false);
  const [isScoringHook, setIsScoringHook] = useState(false);
  const [hookScore, setHookScore] = useState<HookScoreResult | null>(null);
  const [renderProgress, setRenderProgress] = useState<{ percent: number; status: string; detail?: string } | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  const previewAudioRef = useRef<HTMLAudioElement | null>(null);
  const previewObjectUrlRef = useRef<string | null>(null);

  const stopAudition = () => {
    if (auditionAudioRef.current) {
      auditionAudioRef.current.pause();
      auditionAudioRef.current.src = "";
      auditionAudioRef.current = null;
    }
    if (auditionSynthRef.current) {
      try {
        auditionSynthRef.current.stop();
        auditionSynthRef.current.ctx.close();
      } catch (_) {}
      auditionSynthRef.current = null;
    }
    setIsPlayingAudition(false);
  };

  const handleToggleAudition = () => {
    if (isPlayingAudition) {
      stopAudition();
      return;
    }

    if (browserBgm === "none") return;

    if (browserBgm === "ambient_synth") {
      try {
        const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
        if (!AudioCtx) return;
        const ctx = new AudioCtx();
        const masterGain = ctx.createGain();
        masterGain.gain.value = Math.min(0.4, Math.max(0.01, browserBgmVolume * 0.35));

        const filter = ctx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.value = 520;
        filter.Q.value = 1.2;

        const lfo = ctx.createOscillator();
        const lfoGain = ctx.createGain();
        lfo.frequency.value = 0.12;
        lfoGain.gain.value = 180;
        lfo.connect(lfoGain);
        lfoGain.connect(filter.frequency);
        lfo.start();

        filter.connect(masterGain);
        masterGain.connect(ctx.destination);

        const chordFrequencies = [130.81, 164.81, 196.0, 246.94, 293.66];
        const oscillators: OscillatorNode[] = [];
        chordFrequencies.forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          osc.type = idx % 2 === 0 ? "sine" : "triangle";
          osc.frequency.value = freq;
          const detunes = [-5, 4, -3, 6, -2];
          osc.detune.value = detunes[idx % detunes.length];
          const voiceGain = ctx.createGain();
          voiceGain.gain.value = 0.22;
          osc.connect(voiceGain);
          voiceGain.connect(filter);
          osc.start();
          oscillators.push(osc);
        });

        auditionSynthRef.current = {
          stop: () => {
            try {
              lfo.stop();
              oscillators.forEach((o) => {
                try { o.stop(); } catch (_) {}
              });
            } catch (_) {}
          },
          ctx,
        };
        setIsPlayingAudition(true);
        setTimeout(() => stopAudition(), 8000);
      } catch (_) {
        setIsPlayingAudition(false);
      }
    } else {
      try {
        const audio = new Audio(browserBgm);
        audio.crossOrigin = "anonymous";
        audio.volume = browserBgmVolume;
        audio.play().then(() => {
          auditionAudioRef.current = audio;
          setIsPlayingAudition(true);
          setTimeout(() => stopAudition(), 8000);
        }).catch(() => {
          setIsPlayingAudition(false);
        });
      } catch (_) {
        setIsPlayingAudition(false);
      }
    }
  };

  useEffect(() => {
    return () => {
      stopAudition();
      abortRef.current?.abort();
      if (previewAudioRef.current) {
        previewAudioRef.current.pause();
        previewAudioRef.current.src = "";
      }
      if (previewObjectUrlRef.current) {
        URL.revokeObjectURL(previewObjectUrlRef.current);
        previewObjectUrlRef.current = null;
      }
    };
  }, []);

  const selectedSlideCount = Math.max(1, Math.min(project.slides.length, slideRangeEnd) - Math.max(1, slideRangeStart) + 1);
  const totalMin = ((seconds * selectedSlideCount) / 60).toFixed(1);

  const availableVoices = useMemo(() => {
    if (automatorStatus?.config?.voices && Array.isArray(automatorStatus.config.voices)) {
      return automatorStatus.config.voices;
    }
    if (locale === "ja") {
      return [
        { id: "ja_nanami", name: "Nanami (Japanese - Female)" },
        { id: "ja_keita", name: "Keita (Japanese - Male)" },
        { id: "en_jenny", name: "Jenny (English - Female)" },
        { id: "gadis", name: "Gadis (Indonesian - Female)" },
      ];
    }
    if (locale === "en") {
      return [
        { id: "en_jenny", name: "Jenny (US - Natural & Clear)" },
        { id: "en_guy", name: "Guy (US - Confident & Deep)" },
        { id: "gadis", name: "Gadis (Indonesian - Female)" },
      ];
    }
    return [
      { id: "gadis", name: "Gadis (Indonesia - Ceria & Jelas)" },
      { id: "ardi", name: "Ardi (Indonesia - Berwibawa & Tenang)" },
      { id: "jv_dimas", name: "Dimas (Jawa - Pria)" },
      { id: "jv_siti", name: "Siti (Jawa - Wanita)" },
      { id: "su_jajang", name: "Jajang (Sunda - Pria)" },
      { id: "su_tuti", name: "Tuti (Sunda - Wanita)" },
      { id: "en_jenny", name: "Jenny (English - Female)" },
      { id: "en_guy", name: "Guy (English - Male)" },
    ];
  }, [automatorStatus, locale]);

  useEffect(() => {
    if (locale === "ja" && (voice === "gadis" || voice === "en_jenny")) {
      setVoice("ja_nanami");
    } else if (locale === "en" && (voice === "gadis" || voice === "ja_nanami")) {
      setVoice("en_jenny");
    } else if (locale === "id" && (voice === "en_jenny" || voice === "ja_nanami")) {
      setVoice("gadis");
    }
  }, [locale]);

  const handleInsertCTA = (cta: string) => {
    setScriptText((prev) => (prev.trim() ? `${prev.trim()} ${cta}` : cta));
  };

  const renderSubtitlePreview = (style: string) => {
    return (
      <div className="mt-2 p-2.5 rounded-xl bg-slate-950/90 border border-slate-800/80 flex flex-col items-center justify-center min-h-[66px] text-center relative overflow-hidden shadow-inner">
        <span className="text-[9px] uppercase tracking-wider text-slate-500 absolute top-1.5 left-2 font-mono">
          {t("videoExport.subtitlePreviewTitle")}
        </span>
        <div className="pt-3 pb-1 select-none pointer-events-none">
          {style === "hormozi" && (
            <span className="text-sm sm:text-base font-black tracking-wide text-[#FFE81F] [text-shadow:_2px_2px_0_#000,_-2px_2px_0_#000,_2px_-2px_0_#000,_-2px_-2px_0_#000] uppercase font-sans inline-block">
              3 TRIK <span className="text-white">PSIKOLOGI</span> GELAP
            </span>
          )}
          {style === "mrbeast" && (
            <span className="text-sm sm:text-base font-black tracking-wider text-[#00FF66] [text-shadow:_2px_2px_0_#000,_-2px_2px_0_#000,_2px_-2px_0_#000,_-2px_-2px_0_#000] uppercase italic transform -rotate-1 inline-block">
              TANTANGAN <span className="text-[#38BDF8]">GILA</span> INI!
            </span>
          )}
          {style === "ali_abdaal" && (
            <span className="inline-block bg-[#FEF08A] text-slate-900 font-bold text-xs px-2.5 py-1 rounded-md shadow-md font-sans">
              Fokus Tanpa Distraksi
            </span>
          )}
          {style === "neon_cyber" && (
            <span className="text-sm sm:text-base font-bold tracking-widest text-[#00FFFF] [text-shadow:_0_0_8px_#00FFFF,_0_0_18px_#BC13FE] uppercase font-mono inline-block">
              AI MATRIX <span className="text-[#F43F5E] [text-shadow:_0_0_8px_#F43F5E,_0_0_18px_#BC13FE]">SYSTEM</span>
            </span>
          )}
          {style === "cyberpunk" && (
            <span className="inline-block bg-[#FCEE0A] text-black font-extrabold text-xs px-2.5 py-1 uppercase tracking-wider border-2 border-[#00FFFF] shadow-[2px_2px_0px_#000] transform skew-x-[-6deg] font-mono">
              CYBER_PUNK // 2077
            </span>
          )}
          {style === "minimalist" && (
            <span className="inline-block bg-black/60 text-white font-medium text-xs px-2.5 py-1 rounded-md border border-white/20 backdrop-blur-sm font-sans">
              Tips Produktivitas Harian
            </span>
          )}
        </div>
      </div>
    );
  };

  // Auto-extract speaker notes from slides
  const extractNotesFromSlides = () => {
    const lines: string[] = [];
    project.slides.forEach((s, idx) => {
      const note = (s.notes || "").trim();
      if (note) {
        lines.push(note);
      } else if (s.title) {
        lines.push(`${s.title}.`);
      }
    });
    const joined = lines.join(" ");
    setScriptText(
      joined ||
      `Halo semuanya! Kali ini kita akan membahas tentang ${project.title || "ide menarik"}. Simak penjelasannya sampai selesai ya!`,
    );
  };

  const checkStatus = async () => {
    setIsLoadingStatus(true);
    setAiError(null);
    try {
      const status = await getAutomatorStatus();
      setAutomatorStatus(status);
      if (status.online) {
        try {
          const [bg, vids, bgm, sched] = await Promise.all([
            getAutomatorBackgrounds(),
            getAutomatorVideos(),
            getAutomatorBgm(),
            getAutomatorScheduler(),
          ]);
          if (bg.backgrounds?.length) {
            setBackgroundOptions(bg.backgrounds);
            setBackground((cur) =>
              bg.backgrounds.some((b) => b.id === cur) ? cur : bg.backgrounds[0].id,
            );
          }
          if (vids.videos?.length) {
            setRecentVideos(vids.videos);
          }
          if (bgm.tracks?.length) {
            setBgmOptions([
              { id: "niche_smart", name: t("videoExport.smartNicheBgm") },
              ...bgm.tracks.filter((b) => b.id !== "niche_smart"),
            ]);
          }
          if (sched) {
            setSchedulerConfig(sched);
          }
        } catch {
          // keep default presets
        }
      }
    } catch {
      setAutomatorStatus({
        online: false,
        url: "http://localhost:5050",
        message: "Server TikTok Automator tidak terjangkau.",
      });
    } finally {
      setIsLoadingStatus(false);
    }
  };

  const handleTriggerScheduler = async () => {
    setIsTriggeringScheduler(true);
    setSchedulerMessage(null);
    setAiError(null);
    try {
      const res = await triggerAutomatorSchedulerNow();
      setSchedulerMessage(res.message || t("videoExport.autopilotSuccess"));
      confetti({ particleCount: 50, spread: 60, origin: { y: 0.7 } });
      const [vids, sched] = await Promise.all([
        getAutomatorVideos(),
        getAutomatorScheduler(),
      ]);
      if (vids.videos?.length) setRecentVideos(vids.videos);
      if (sched) setSchedulerConfig(sched);
      setTimeout(() => setSchedulerMessage(null), 4000);
    } catch (err: any) {
      setAiError(err.message || t("videoExport.autopilotFailed"));
    } finally {
      setIsTriggeringScheduler(false);
    }
  };

  const handleToggleVideoStatus = async (v: AutomatorVideoItem) => {
    const nextStatus: Record<string, "draft" | "uploaded" | "viral"> = {
      draft: "uploaded",
      uploaded: "viral",
      viral: "draft",
    };
    const current = v.status || "draft";
    const target = nextStatus[current] || "uploaded";
    setUpdatingStatusId(v.id);
    try {
      await updateAutomatorVideoStatus(v.id, { status: target });
      setRecentVideos((prev) =>
        prev.map((item) => (item.id === v.id ? { ...item, status: target } : item)),
      );
    } catch (err: any) {
      setAiError(err.message || t("videoExport.updateStatusFailed"));
    } finally {
      setUpdatingStatusId(null);
    }
  };

  const handleExecuteReburn = async () => {
    if (!reburnStyleModalVideo) return;
    const vidId = reburnStyleModalVideo.id;
    setReburningVideoId(vidId);
    setAiError(null);
    try {
      const res = await reburnAutomatorSubtitles(vidId, {
        subtitle_style: reburnSelectedStyle,
        subtitle_position: subtitlePosition,
        watermark: watermark.trim() || "DesignFlow AI",
      });
      if (res.video_url) {
        setGeneratedVideo((cur) =>
          cur && cur.filename === vidId
            ? { ...cur, url: res.video_url }
            : cur,
        );
        setRecentVideos((prev) =>
          prev.map((item) => (item.id === vidId ? { ...item, url: res.video_url } : item)),
        );
        confetti({ particleCount: 50, spread: 60, origin: { y: 0.6 } });
      }
      setReburnStyleModalVideo(null);
    } catch (err: any) {
      setAiError(err.message || t("videoExport.reburnFailed"));
    } finally {
      setReburningVideoId(null);
    }
  };

  useEffect(() => {
    if (activeSubTab === "automator") {
      checkStatus();
      if (!scriptText) {
        extractNotesFromSlides();
      }
    }
  }, [activeSubTab]);

  const handlePolishScript = async () => {
    if (!scriptText.trim()) return;
    setIsPolishing(true);
    setAiError(null);
    try {
      const res = await polishAutomatorScript({
        script: scriptText,
        niche,
        language: locale === "ja" ? "ja" : locale === "en" ? "en" : "id",
      });
      if (res.full_text) {
        setScriptText(res.full_text);
        confetti({ particleCount: 40, spread: 50, origin: { y: 0.6 } });
      }
    } catch (err: any) {
      setAiError(err.message || t("videoExport.polishFailed"));
    } finally {
      setIsPolishing(false);
    }
  };

  const handleQueueAllSlidesSeries = async () => {
    setIsQueuingSeries(true);
    setAiError(null);
    setSeriesSuccessMsg(null);
    try {
      const topics = project.slides.map((s, idx) => {
        const slideTitle = s.title || `Slide ${idx + 1}`;
        return `[Part ${idx + 1}] ${slideTitle}: ${s.notes ? s.notes.slice(0, 80) : project.title || ""}`;
      });
      const res = await queueAutomatorSeries({
        topics,
        niche,
        target_duration: "standard",
      });
      setSeriesSuccessMsg(res.message || t("videoExport.seriesQueuedSuccess", { count: topics.length }));
      confetti({ particleCount: 50, spread: 60, origin: { y: 0.7 } });
      setTimeout(() => setSeriesSuccessMsg(null), 4000);
    } catch (err: any) {
      setAiError(err.message || t("videoExport.seriesQueuedFailed"));
    } finally {
      setIsQueuingSeries(false);
    }
  };

  const firstSentence = (text: string) =>
    text.trim().split(/(?<=[.!?])\s+/)[0] || "";

  const handleScoreHook = async () => {
    const hook = firstSentence(scriptText);
    if (!hook) return;
    setIsScoringHook(true);
    setAiError(null);
    try {
      setHookScore(await scoreAutomatorHook({
        hook,
        niche,
        language: locale === "ja" ? "ja" : locale === "en" ? "en" : "id",
      }));
    } catch (err: any) {
      setAiError(err.message || t("videoExport.scoreHookFailed"));
    } finally {
      setIsScoringHook(false);
    }
  };

  const applyImprovedHook = (text: string) => {
    if (!text) return;
    setScriptText((prev) => {
      const first = firstSentence(prev);
      return first ? `${text} ${prev.trim().slice(first.length).trim()}`.trim() : text;
    });
    setHookScore(null);
  };

  const handlePreviewVoice = async () => {
    setIsPreviewingVoice(true);
    setAiError(null);
    try {
      if (previewAudioRef.current) {
        previewAudioRef.current.pause();
        previewAudioRef.current.src = "";
      }
      if (previewObjectUrlRef.current) {
        URL.revokeObjectURL(previewObjectUrlRef.current);
        previewObjectUrlRef.current = null;
      }

      const blob = await previewAutomatorVoice({
        voice,
        text: firstSentence(scriptText).slice(0, 200) || undefined,
      });
      const url = URL.createObjectURL(blob);
      previewObjectUrlRef.current = url;
      const audio = new Audio(url);
      previewAudioRef.current = audio;
      audio.onended = () => {
        if (previewObjectUrlRef.current === url) {
          URL.revokeObjectURL(url);
          previewObjectUrlRef.current = null;
        }
      };
      await audio.play();
    } catch (err: any) {
      setAiError(err.message || t("videoExport.previewVoiceFailed"));
    } finally {
      setIsPreviewingVoice(false);
    }
  };

  const handleCancelRender = () => {
    abortRef.current?.abort();
  };

  const handleGenerateAiVideo = async () => {
    if (!scriptText.trim()) {
      setAiError(t("videoExport.enterScriptFirst"));
      return;
    }
    const controller = new AbortController();
    abortRef.current = controller;
    setIsGeneratingAi(true);
    setAiError(null);
    setGeneratedVideo(null);
    setRenderProgress({ percent: 5, status: "Menghubungkan ke TikTok Automator..." });

    try {
      const video = await streamAutomatorVideo(
        {
          projectId: project.id,
          topic: topicText,
          niche,
          custom_script: scriptText,
          voice,
          aspect_ratio: aspectRatio,
          background,
          bgm_track: bgmTrack,
          bgm_volume: bgmVolume,
          watermark: watermark.trim() || "DesignFlow AI",
          headline_banner_text: topicText,
          enable_waveform: enableWaveform,
          voice_eq: voiceEq,
          subtitle_style: subtitleStyle,
          subtitle_position: subtitlePosition,
          enable_sfx: enableSfx,
        },
        (evt) => {
          if (typeof evt.percent === "number") {
            setRenderProgress({
              percent: evt.percent,
              status: evt.status || "Memproses...",
              detail: evt.detail,
            });
          }
        },
        controller.signal,
      );

      setGeneratedVideo({
        url: video.video_url,
        duration: video.duration,
        caption: video.caption,
        filename: video.filename,
        srt_url: video.srt_url,
        audio_url: video.audio_url,
        srt_filename: video.srt_filename,
        audio_filename: video.audio_filename,
      });
      getAutomatorVideos().then((res) => {
        if (res.videos?.length) setRecentVideos(res.videos);
      }).catch(() => { });
      confetti({ particleCount: 80, spread: 70, origin: { y: 0.6 } });
    } catch (err: any) {
      if (err?.name === "AbortError") {
        setAiError(t("videoExport.renderCancelled"));
      } else {
        setAiError(
          err.message ||
          t("videoExport.automatorFailedMsg"),
        );
      }
    } finally {
      setIsGeneratingAi(false);
      setRenderProgress(null);
      abortRef.current = null;
    }
  };

  const handleCopyLink = () => {
    if (!generatedVideo?.url) return;
    const fullUrl = generatedVideo.url.startsWith("http")
      ? generatedVideo.url
      : new URL(generatedVideo.url, window.location.origin).href;
    navigator.clipboard.writeText(fullUrl);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleDeleteVideo = async (filename: string) => {
    if (!filename) return;
    setDeletingVideoId(filename);
    try {
      await deleteAutomatorVideo(filename);
      setRecentVideos((prev) => prev.filter((v) => v.id !== filename && v.title !== filename));
      if (generatedVideo?.filename === filename || generatedVideo?.url.includes(filename)) {
        setGeneratedVideo(null);
      }
    } catch (err: any) {
      setAiError(err.message || t("videoExport.deleteFailed"));
    } finally {
      setDeletingVideoId(null);
    }
  };

  const handlePlayRecent = (v: AutomatorVideoItem) => {
    setGeneratedVideo({
      url: v.url,
      filename: v.id,
      duration: v.duration,
    });
  };

  return (
    <div className="space-y-4">
      {/* Sub-tab Navigation */}
      <div className="flex p-1 bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl gap-1">
        <button
          type="button"
          onClick={() => setActiveSubTab("browser")}
          className={`flex-1 py-2 px-3 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${activeSubTab === "browser"
            ? "bg-white dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 shadow-sm"
            : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
            }`}
        >
          <Video className="w-4 h-4" />
          <span>{t("videoExport.tabCanvas")}</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveSubTab("automator")}
          className={`flex-1 py-2 px-3 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 relative ${activeSubTab === "automator"
            ? "bg-white dark:bg-slate-800 text-cyan-600 dark:text-cyan-400 shadow-sm"
            : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
            }`}
        >
          <Bot className="w-4 h-4" />
          <span>{t("videoExport.tabAutomator")}</span>
          <span className="px-1.5 py-0.2 rounded-full bg-cyan-500/20 text-cyan-400 text-[9px] border border-cyan-500/30">
            9:16
          </span>
        </button>
      </div>

      {activeSubTab === "browser" ? (
        /* ── Mode 1: Browser Canvas Recorder ───────────────────────── */
        <>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            {t("videoExport.browserDesc")}
          </p>

          {/* Format Selector */}
          <div className="space-y-2">
            <label className="text-[11px] font-semibold text-slate-800 dark:text-slate-300 flex items-center justify-between">
              <span>{t("videoExport.chooseFormat")}</span>
              <span className="text-[10px] text-slate-500 font-normal">
                {formatSupport.supportsMp4 ? "Hardware H.264 Aktif" : "WebM Browser"}
              </span>
            </label>

            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setFormat("mp4")}
                className={`p-3 rounded-xl border text-left transition-all relative ${format === "mp4"
                  ? "bg-indigo-50 dark:bg-indigo-600/20 border-indigo-500 text-indigo-950 dark:text-white shadow-xs"
                  : "bg-slate-50 hover:bg-slate-100 dark:bg-slate-950 dark:hover:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-400"
                  }`}
              >
                {format === "mp4" && (
                  <span className="absolute top-2.5 right-2.5 w-4 h-4 rounded-full bg-indigo-600 text-white flex items-center justify-center">
                    <Check className="w-2.5 h-2.5" />
                  </span>
                )}
                <div className="flex items-center gap-1.5 font-bold text-xs text-indigo-600 dark:text-indigo-400">
                  <Smartphone className="w-4 h-4" />
                  <span>MP4 (H.264)</span>
                </div>
                <div className="text-[10px] text-emerald-600 dark:text-emerald-400 font-medium mt-1">
                  ✓ {t("videoExport.mp4Compatible")}
                </div>
                <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">
                  {t("videoExport.mp4Desc")}
                </div>
              </button>

              <button
                type="button"
                onClick={() => setFormat("webm")}
                className={`p-3 rounded-xl border text-left transition-all relative ${format === "webm"
                  ? "bg-indigo-50 dark:bg-indigo-600/20 border-indigo-500 text-indigo-950 dark:text-white shadow-xs"
                  : "bg-slate-50 hover:bg-slate-100 dark:bg-slate-950 dark:hover:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-400"
                  }`}
              >
                {format === "webm" && (
                  <span className="absolute top-2.5 right-2.5 w-4 h-4 rounded-full bg-indigo-600 text-white flex items-center justify-center">
                    <Check className="w-2.5 h-2.5" />
                  </span>
                )}
                <div className="flex items-center gap-1.5 font-bold text-xs text-slate-800 dark:text-slate-200">
                  <Globe className="w-4 h-4" />
                  <span>WebM (VP9/VP8)</span>
                </div>
                <div className="text-[10px] text-slate-600 dark:text-slate-400 font-medium mt-1">
                  {t("videoExport.webmCompact")}
                </div>
                <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">
                  {t("videoExport.webmDesc")}
                </div>
              </button>
            </div>
          </div>

          {/* Duration control */}
          <div>
            <label className="text-[11px] font-semibold text-slate-700 dark:text-slate-300 flex items-center justify-between mb-2">
              <span>{t("videoExport.durationPerSlide")}</span>
              <span className="text-indigo-600 dark:text-indigo-400 font-mono font-bold">
                {seconds}s × {project.slides.length} = ~{totalMin}m
              </span>
            </label>
            <div className="flex items-center gap-3">
              <input
                type="range"
                min={1}
                max={15}
                step={0.5}
                value={seconds}
                onChange={(e) => setSeconds(Number(e.target.value))}
                className="flex-1 accent-indigo-500"
              />
              <div className="flex gap-1">
                {[2, 3, 5, 8].map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSeconds(s)}
                    className={`px-2 py-1 rounded text-[10px] font-mono border transition-colors ${seconds === s
                      ? "bg-indigo-600 border-indigo-500 text-white font-bold"
                      : "bg-slate-100 hover:bg-slate-200 dark:bg-slate-950 dark:hover:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                      }`}
                  >
                    {s}s
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Transition toggle */}
          <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-indigo-500 shrink-0" />
              <div>
                <div className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                  {t("videoExport.smoothTransition")}
                </div>
                <div className="text-[10px] text-slate-500 dark:text-slate-400">
                  {t("videoExport.transitionDesc")}
                </div>
              </div>
            </div>
            <input
              type="checkbox"
              checked={enableTransition}
              onChange={(e) => setEnableTransition(e.target.checked)}
              className="w-4 h-4 accent-indigo-600 rounded cursor-pointer"
            />
          </div>

          {/* Slide Range Selector */}
          {project.slides.length > 1 && (
            <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2">
              <div className="flex items-center justify-between text-[11px] font-semibold text-slate-700 dark:text-slate-300">
                <span className="flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5 text-indigo-500" />
                  {t("videoExport.slideRange")}
                </span>
                <span className="text-indigo-600 dark:text-indigo-400 font-bold">
                  {t("videoExport.slideRangeCount", { count: selectedSlideCount, total: project.slides.length })}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-[10px] text-slate-500 dark:text-slate-400 block mb-1">
                    {t("videoExport.slideStart")}
                  </label>
                  <select
                    value={slideRangeStart}
                    onChange={(e) => {
                      const v = Number(e.target.value);
                      setSlideRangeStart(v);
                      if (v > slideRangeEnd) setSlideRangeEnd(v);
                    }}
                    className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-800 rounded-lg px-2 py-1.5 text-xs text-slate-800 dark:text-slate-200 outline-none focus:border-indigo-500"
                  >
                    {project.slides.map((_, i) => (
                      <option key={i + 1} value={i + 1}>
                        Slide {i + 1}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-[10px] text-slate-500 dark:text-slate-400 block mb-1">
                    {t("videoExport.slideEnd")}
                  </label>
                  <select
                    value={slideRangeEnd}
                    onChange={(e) => {
                      const v = Number(e.target.value);
                      setSlideRangeEnd(v);
                      if (v < slideRangeStart) setSlideRangeStart(v);
                    }}
                    className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-800 rounded-lg px-2 py-1.5 text-xs text-slate-800 dark:text-slate-200 outline-none focus:border-indigo-500"
                  >
                    {project.slides.map((_, i) => (
                      <option key={i + 1} value={i + 1}>
                        Slide {i + 1}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* Optional Background Music for Slideshow */}
          <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2">
            <div className="flex items-center justify-between text-[11px] font-semibold text-slate-700 dark:text-slate-300">
              <span className="flex items-center gap-1.5">
                <Music className="w-3.5 h-3.5 text-indigo-500" />
                {t("videoExport.slideshowBgm")}
              </span>
              <span className="text-[10px] text-slate-500">
                {browserBgm === "none" ? t("videoExport.silentBgm") : `${Math.round(browserBgmVolume * 100)}% Volume`}
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <select
                value={browserBgm}
                onChange={(e) => setBrowserBgm(e.target.value)}
                className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-800 dark:text-slate-200 outline-none focus:border-indigo-500"
              >
                <option value="none">{t("videoExport.noMusic")}</option>
                <option value="ambient_synth">{t("videoExport.bgmAmbientSynth")}</option>
                {bgmOptions.filter((b) => b.id !== "none" && b.id !== "niche_smart").map((b) => (
                  <option key={b.id} value={b.id}>{b.name}</option>
                ))}
              </select>
              {browserBgm !== "none" && (
                <div className="flex items-center gap-2">
                  <span className="text-[10px] text-slate-500">{t("videoExport.vol")}</span>
                  <input
                    type="range"
                    min={0.05}
                    max={1}
                    step={0.05}
                    value={browserBgmVolume}
                    onChange={(e) => setBrowserBgmVolume(Number(e.target.value))}
                    className="flex-1 accent-indigo-500"
                  />
                  <button
                    type="button"
                    onClick={handleToggleAudition}
                    className={`px-2 py-1 rounded-lg border text-[10px] font-semibold flex items-center gap-1 transition-all ${
                      isPlayingAudition
                        ? "bg-indigo-600 border-indigo-500 text-white animate-pulse"
                        : "bg-slate-100 dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-indigo-500"
                    }`}
                    title={isPlayingAudition ? t("videoExport.stopAudition") : t("videoExport.playAudition")}
                  >
                    {isPlayingAudition ? <Volume2 className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                    <span>{isPlayingAudition ? t("videoExport.stopAudition") : t("videoExport.playAudition")}</span>
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Bottom Progress Bar Option */}
          <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
            <div>
              <label className="text-[11px] font-semibold text-slate-800 dark:text-slate-300 block">
                {t("videoExport.enableProgressBar")}
              </label>
              <span className="text-[10px] text-slate-500 dark:text-slate-400">
                {t("videoExport.progressBarDesc")}
              </span>
            </div>
            <input
              type="checkbox"
              checked={enableBrowserProgressBar}
              onChange={(e) => setEnableBrowserProgressBar(e.target.checked)}
              className="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500 cursor-pointer"
            />
          </div>

          {/* Slide Number Badge Option */}
          <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
            <div>
              <label className="text-[11px] font-semibold text-slate-800 dark:text-slate-300 block">
                {t("videoExport.showSlideNumber")}
              </label>
              <span className="text-[10px] text-slate-500 dark:text-slate-400">
                {t("videoExport.showSlideNumberDesc")}
              </span>
            </div>
            <input
              type="checkbox"
              checked={enableSlideNumberOverlay}
              onChange={(e) => setEnableSlideNumberOverlay(e.target.checked)}
              className="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500 cursor-pointer"
            />
          </div>

          {/* WhatsApp Compatibility Callout */}
          <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-[11px] text-emerald-800 dark:text-emerald-300 leading-relaxed space-y-1">
            <p className="font-semibold flex items-center gap-1.5">
              <span>📱 {t("videoExport.whatsappReady")}</span>
            </p>
            <p className="text-slate-700 dark:text-slate-300">
              {t("videoExport.whatsappDesc")}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => onExport(
                seconds,
                format,
                enableTransition,
                [slideRangeStart, slideRangeEnd],
                browserBgm !== "none" ? browserBgm : undefined,
                browserBgmVolume,
                enableBrowserProgressBar,
                undefined,
                enableSlideNumberOverlay,
              )}
              disabled={isExporting}
              className="flex-1 py-3 bg-gradient-to-r from-indigo-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 disabled:opacity-50 text-white font-semibold rounded-xl text-sm flex items-center justify-center gap-2 shadow-lg transition-all active:scale-[0.98]"
            >
              {isExporting ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Video className="w-4 h-4" />
              )}
              <span>
                {isExporting
                  ? exportProgress || t("videoExport.recordingProgress")
                  : t("videoExport.recordBtn", { format: format.toUpperCase(), count: selectedSlideCount, sec: seconds })}
              </span>
            </button>
            {isExporting && onCancelVideo && (
              <button
                type="button"
                onClick={onCancelVideo}
                className="px-4 py-3 bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/40 text-rose-500 font-semibold rounded-xl text-xs transition-all active:scale-[0.98] flex items-center gap-1.5 shrink-0"
                title={t("videoExport.cancelRecording")}
              >
                <Square className="w-3.5 h-3.5 fill-current" />
                <span>{t("videoExport.cancelRecording")}</span>
              </button>
            )}
          </div>
        </>
      ) : (
        /* ── Mode 2: TikTok Automator AI Bridge ────────────────────── */
        <div className="space-y-4">
          {/* Service Status Bar */}
          <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <span
                className={`w-2.5 h-2.5 rounded-full ${automatorStatus?.online ? "bg-emerald-500 animate-pulse" : "bg-rose-500"
                  }`}
              />
              <div>
                <span className="text-xs font-bold text-slate-800 dark:text-white flex items-center gap-1.5">
                  {t("videoExport.automatorTitle")}
                  <span
                    className={`text-[10px] px-1.5 py-0.2 rounded font-normal ${automatorStatus?.online
                      ? "bg-emerald-500/15 text-emerald-400"
                      : "bg-rose-500/15 text-rose-400"
                      }`}
                  >
                    {automatorStatus?.online ? t("videoExport.onlineStatus") : t("videoExport.offlineStatus")}
                  </span>
                </span>
                <p className="text-[10px] text-slate-500 dark:text-slate-400">
                  {t("videoExport.automatorSub")}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={checkStatus}
              disabled={isLoadingStatus}
              className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors"
              title={t("videoExport.refreshStatus")}
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isLoadingStatus ? "animate-spin" : ""}`} />
            </button>
          </div>

          {!automatorStatus?.online && (
            <div className="p-3 bg-amber-500/10 border border-amber-500/25 rounded-xl text-xs text-amber-800 dark:text-amber-300 space-y-1">
              <div className="flex items-center gap-1.5 font-bold">
                <AlertCircle className="w-4 h-4 text-amber-500" />
                <span>{t("videoExport.serverOfflineTitle")}</span>
              </div>
              <p className="text-[11px] text-slate-600 dark:text-slate-300">
                {t("videoExport.serverOfflineDesc")}
              </p>
              <pre className="p-2 bg-slate-900 text-cyan-300 font-mono text-[11px] rounded-lg overflow-x-auto select-all">
                cd &quot;D:\coding\raspberry pi\project\tiktok-automator&quot;; python app.py
              </pre>
            </div>
          )}

          {/* Auto-Pilot Scheduler Telemetry Card */}
          {automatorStatus?.online && schedulerConfig && (
            <div className="p-3 rounded-xl bg-gradient-to-r from-cyan-950/40 to-indigo-950/40 border border-cyan-800/40 text-xs space-y-2">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-cyan-400" />
                  <span className="font-bold text-slate-200">
                    {t("videoExport.schedulerTitle")}
                  </span>
                  <span
                    className={`text-[10px] px-2 py-0.5 rounded-full font-mono font-medium ${schedulerConfig.is_worker_running
                      ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
                      : "bg-slate-700/40 text-slate-300 border border-slate-700"
                      }`}
                  >
                    {schedulerConfig.is_worker_running ? t("videoExport.workerActive") : t("videoExport.workerStandby")}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleTriggerScheduler}
                  disabled={isTriggeringScheduler}
                  className="px-2.5 py-1 rounded-lg bg-cyan-600 hover:bg-cyan-500 disabled:opacity-50 text-white font-semibold text-[10px] flex items-center gap-1 shadow-sm transition-all"
                  title={t("videoExport.triggerNow")}
                >
                  {isTriggeringScheduler ? (
                    <Loader2 className="w-3 h-3 animate-spin" />
                  ) : (
                    <Zap className="w-3 h-3" />
                  )}
                  <span>{t("videoExport.triggerNow")}</span>
                </button>
              </div>

              <div className="flex items-center justify-between text-[11px] text-slate-300 flex-wrap gap-1">
                <span>
                  {t("videoExport.nextSchedule")}{" "}
                  <strong className="text-cyan-300 font-semibold">
                    {schedulerConfig.next_trigger_text ||
                      (schedulerConfig.schedule_times?.join(", ")
                        ? `Pukul ${schedulerConfig.schedule_times.join(", ")} WIB`
                        : "Sesuai antrean")}
                  </strong>
                </span>
                {typeof schedulerConfig.next_trigger_minutes === "number" &&
                  schedulerConfig.next_trigger_minutes > 0 && (
                    <span className="text-[10px] font-mono text-cyan-400/80">
                      {t("videoExport.minutesLeft", { minutes: schedulerConfig.next_trigger_minutes })}
                    </span>
                  )}
              </div>

              {schedulerMessage && (
                <div className="text-[11px] text-emerald-400 font-medium flex items-center gap-1 pt-0.5">
                  <Check className="w-3 h-3" />
                  <span>{schedulerMessage}</span>
                </div>
              )}
            </div>
          )}

          {/* Form Options */}
          <div className="space-y-3">
            {/* Topik & Watermark */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <div className="sm:col-span-2">
                <label className="text-[11px] font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                  {t("videoExport.topicLabel")}
                </label>
                <input
                  type="text"
                  value={topicText}
                  onChange={(e) => setTopicText(e.target.value)}
                  placeholder={t("videoExport.topicPlaceholder")}
                  className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-800 dark:text-slate-200 outline-none focus:border-cyan-500"
                />
              </div>
              <div>
                <label className="text-[11px] font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                  {t("videoExport.watermarkLabel")}
                </label>
                <input
                  type="text"
                  value={watermark}
                  onChange={(e) => setWatermark(e.target.value)}
                  placeholder="@username"
                  className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-800 dark:text-slate-200 outline-none focus:border-cyan-500"
                />
              </div>
            </div>

            {/* Narration Script */}
            <div>
              <div className="flex items-center justify-between mb-1 flex-wrap gap-1">
                <label className="text-[11px] font-semibold text-slate-700 dark:text-slate-300">
                  {t("videoExport.scriptLabel")}
                </label>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleScoreHook}
                    disabled={isScoringHook || !scriptText.trim()}
                    className="text-[10px] text-rose-600 dark:text-rose-400 font-semibold hover:underline flex items-center gap-1 disabled:opacity-50"
                    title={t("videoExport.checkHookScore")}
                  >
                    {isScoringHook ? <Loader2 className="w-3 h-3 animate-spin" /> : <Gauge className="w-3 h-3" />}
                    <span>{isScoringHook ? "..." : t("videoExport.checkHookScore")}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handlePolishScript}
                    disabled={isPolishing || !scriptText.trim()}
                    className="text-[10px] text-amber-600 dark:text-amber-400 font-semibold hover:underline flex items-center gap-1 disabled:opacity-50"
                    title={t("videoExport.polishAi")}
                  >
                    {isPolishing ? <Loader2 className="w-3 h-3 animate-spin" /> : <Sparkles className="w-3 h-3" />}
                    <span>{isPolishing ? "..." : `✨ ${t("videoExport.polishAi")}`}</span>
                  </button>
                  <button
                    type="button"
                    onClick={extractNotesFromSlides}
                    className="text-[10px] text-cyan-600 dark:text-cyan-400 font-semibold hover:underline flex items-center gap-1"
                  >
                    <FileText className="w-3 h-3" />
                    <span>{t("videoExport.pullNotes")}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleQueueAllSlidesSeries}
                    disabled={isQueuingSeries}
                    className="text-[10px] text-purple-600 dark:text-purple-400 font-semibold hover:underline flex items-center gap-1 disabled:opacity-50"
                    title={t("videoExport.queueSeriesBtn", { count: project.slides.length })}
                  >
                    {isQueuingSeries ? <Loader2 className="w-3 h-3 animate-spin" /> : <Layers className="w-3 h-3" />}
                    <span>{isQueuingSeries ? "..." : `📚 ${t("videoExport.queueSeriesBtn", { count: project.slides.length })}`}</span>
                  </button>
                </div>
              </div>
              <textarea
                rows={3}
                value={scriptText}
                onChange={(e) => {
                  setScriptText(e.target.value);
                  setHookScore(null);
                }}
                placeholder={t("videoExport.scriptPlaceholder")}
                className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-800 rounded-xl p-3 text-xs text-slate-800 dark:text-slate-200 outline-none focus:border-cyan-500 leading-relaxed font-sans"
              />
              <div className="flex items-center gap-1.5 flex-wrap mt-1.5">
                <span className="text-[10px] text-slate-400 font-semibold">+ CTA:</span>
                {[
                  "Komen 'MAU' untuk info lengkapnya!",
                  "Follow & save biar gak ketinggalan part 2!",
                  "Cek link di bio untuk akses sekarang!",
                  "Share video ini ke temen kamu!",
                ].map((cta) => (
                  <button
                    key={cta}
                    type="button"
                    onClick={() => handleInsertCTA(cta)}
                    className="text-[9px] px-2 py-0.5 rounded-full bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 transition-colors"
                  >
                    {cta.slice(0, 18)}...
                  </button>
                ))}
              </div>

              {/* Preset Hook Niche Chips */}
              <div className="flex items-center gap-1.5 flex-wrap mt-2 pt-2 border-t border-slate-200/60 dark:border-slate-800/60">
                <span className="text-[10px] text-cyan-600 dark:text-cyan-400 font-semibold flex items-center gap-1 shrink-0">
                  <Sparkles className="w-2.5 h-2.5" />
                  {t("videoExport.hookTemplatesLabel", { niche })}:
                </span>
                {(NICHE_HOOK_PRESETS[niche] || NICHE_HOOK_PRESETS.psikologi).map((preset, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      applyImprovedHook(preset);
                      confetti({ particleCount: 25, spread: 40, origin: { y: 0.6 } });
                    }}
                    className="text-[9px] px-2 py-0.5 rounded-full bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-700 dark:text-cyan-300 border border-cyan-500/30 transition-colors truncate max-w-[210px]"
                    title={preset}
                  >
                    {preset.slice(0, 26)}...
                  </button>
                ))}
              </div>
            </div>

            {hookScore && (
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2 text-[11px]">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-800 dark:text-slate-100 flex items-center gap-1.5">
                    <Gauge className="w-3.5 h-3.5 text-rose-500" />
                    Skor Hook: {hookScore.score}/100
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-rose-500/10 text-rose-600 dark:text-rose-400 font-semibold">
                    {hookScore.grade}
                  </span>
                </div>
                <ul className="space-y-0.5 text-slate-600 dark:text-slate-400">
                  {hookScore.analysis?.map((a, i) => (
                    <li key={i}>{a}</li>
                  ))}
                </ul>
                {hookScore.improved_hooks?.some((h) => h.text) && (
                  <div className="space-y-1 pt-1 border-t border-slate-200 dark:border-slate-800">
                    <div className="font-semibold text-slate-700 dark:text-slate-300">{t("videoExport.replaceHookWith")}</div>
                    {hookScore.improved_hooks
                      .filter((h) => h.text)
                      .map((h) => (
                        <button
                          key={h.type}
                          type="button"
                          onClick={() => applyImprovedHook(h.text)}
                          className="block w-full text-left px-2 py-1 rounded-lg bg-white dark:bg-slate-900 hover:bg-cyan-50 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300"
                        >
                          <strong className="text-cyan-600 dark:text-cyan-400">[{h.type}]</strong> {h.text}
                        </button>
                      ))}
                  </div>
                )}
              </div>
            )}

            {/* Config Grid: Niche, Voice, Ratio, Background */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
              {/* Niche */}
              <div>
                <label className="text-[11px] font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                  {t("videoExport.nicheLabel")}
                </label>
                <select
                  value={niche}
                  onChange={(e) => setNiche(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-800 rounded-xl px-2.5 py-2 text-xs text-slate-800 dark:text-slate-200 outline-none focus:border-cyan-500"
                >
                  <option value="psikologi">{t("videoExport.nichePsychology")}</option>
                  <option value="finansial">{t("videoExport.nicheFinance")}</option>
                  <option value="fakta">{t("videoExport.nicheFacts")}</option>
                  <option value="bisnis">{t("videoExport.nicheBusiness")}</option>
                  <option value="teknologi">{t("videoExport.nicheTech")}</option>
                  <option value="kesehatan">{t("videoExport.nicheHealth")}</option>
                  <option value="horor">{t("videoExport.nicheMystery")}</option>
                </select>
              </div>

              {/* Voice */}
              <div>
                <label className="text-[11px] font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                  {t("videoExport.aiVoiceLabel")}
                </label>
                <select
                  value={voice}
                  onChange={(e) => setVoice(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-800 rounded-xl px-2.5 py-2 text-xs text-slate-800 dark:text-slate-200 outline-none focus:border-cyan-500"
                >
                  {availableVoices.map((v: any) => (
                    <option key={v.id} value={v.id}>
                      {v.name}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={handlePreviewVoice}
                  disabled={isPreviewingVoice || !automatorStatus?.online}
                  className="mt-1 text-[10px] text-cyan-600 dark:text-cyan-400 font-semibold hover:underline flex items-center gap-1 disabled:opacity-50"
                  title={t("videoExport.previewVoice")}
                >
                  {isPreviewingVoice ? <Loader2 className="w-3 h-3 animate-spin" /> : <Play className="w-3 h-3" />}
                  <span>{isPreviewingVoice ? "..." : t("videoExport.previewVoice")}</span>
                </button>
              </div>

              {/* Aspect Ratio */}
              <div>
                <label className="text-[11px] font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                  {t("videoExport.aspectRatioLabel")}
                </label>
                <select
                  value={aspectRatio}
                  onChange={(e) => setAspectRatio(e.target.value as any)}
                  className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-800 rounded-xl px-2.5 py-2 text-xs text-slate-800 dark:text-slate-200 outline-none focus:border-cyan-500"
                >
                  <option value="9:16">{t("videoExport.ratioTikTok")}</option>
                  <option value="16:9">{t("videoExport.ratioYouTube")}</option>
                </select>
              </div>

              {/* Background Style */}
              <div>
                <label className="text-[11px] font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                  {t("videoExport.backgroundLabel")}
                </label>
                <select
                  value={background}
                  onChange={(e) => setBackground(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-800 rounded-xl px-2.5 py-2 text-xs text-slate-800 dark:text-slate-200 outline-none focus:border-cyan-500"
                >
                  {backgroundOptions.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Extra Audio & Subtitle Styling */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
              {/* BGM Track */}
              <div>
                <label className="text-[11px] font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                  {t("videoExport.bgmLabel")}
                </label>
                <select
                  value={bgmTrack}
                  onChange={(e) => setBgmTrack(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-800 rounded-xl px-2.5 py-2 text-xs text-slate-800 dark:text-slate-200 outline-none focus:border-cyan-500"
                >
                  {bgmOptions.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* BGM Volume */}
              <div>
                <label className="text-[11px] font-semibold text-slate-700 dark:text-slate-300 flex items-center justify-between mb-1">
                  <span>{t("videoExport.bgmVolume")}</span>
                  <span className="text-cyan-600 dark:text-cyan-400 font-mono font-bold">
                    {Math.round(bgmVolume * 100)}% {bgmVolume > 0 && t("videoExport.ducking")}
                  </span>
                </label>
                <div className="flex items-center gap-2 pt-1.5">
                  <input
                    type="range"
                    min={0}
                    max={0.35}
                    step={0.01}
                    value={bgmVolume}
                    onChange={(e) => setBgmVolume(Number(e.target.value))}
                    className="w-full accent-cyan-500"
                  />
                </div>
              </div>

              {/* Subtitle Style */}
              <div>
                <label className="text-[11px] font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                  {t("videoExport.subtitleStyleLabel")}
                </label>
                <select
                  value={subtitleStyle}
                  onChange={(e) => setSubtitleStyle(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-800 rounded-xl px-2.5 py-2 text-xs text-slate-800 dark:text-slate-200 outline-none focus:border-cyan-500"
                >
                  <option value="hormozi">🟡 Hormozi Classic</option>
                  <option value="mrbeast">🔵 MrBeast Impact</option>
                  <option value="ali_abdaal">⬛ Ali Abdaal Clean</option>
                  <option value="neon_cyber">🟣 Neon Cyber</option>
                  <option value="cyberpunk">⚡ Cyberpunk 2077</option>
                  <option value="minimalist">◽ Minimalist Box</option>
                </select>
                {renderSubtitlePreview(subtitleStyle)}
              </div>

              {/* Subtitle Position */}
              <div>
                <label className="text-[11px] font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                  {t("videoExport.subtitlePositionLabel")}
                </label>
                <select
                  value={subtitlePosition}
                  onChange={(e) => setSubtitlePosition(e.target.value as any)}
                  className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-800 rounded-xl px-2.5 py-2 text-xs text-slate-800 dark:text-slate-200 outline-none focus:border-cyan-500"
                >
                  <option value="safe_bottom">{t("videoExport.subBottom")}</option>
                  <option value="center">{t("videoExport.subCenter")}</option>
                </select>
              </div>

              {/* Voice EQ */}
              <div>
                <label className="text-[11px] font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                  {t("videoExport.voiceEqLabel")}
                </label>
                <select
                  value={voiceEq}
                  onChange={(e) => setVoiceEq(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-800 rounded-xl px-2.5 py-2 text-xs text-slate-800 dark:text-slate-200 outline-none focus:border-cyan-500"
                >
                  <option value="warm_podcast">{t("videoExport.eqWarm")}</option>
                  <option value="radio_broadcast">{t("videoExport.eqRadio")}</option>
                  <option value="crisp_clarity">{t("videoExport.eqCrisp")}</option>
                  <option value="flat">{t("videoExport.eqNatural")}</option>
                </select>
              </div>

              {/* SFX Toggle */}
              <div className="flex flex-col justify-end">
                <label className="flex items-center gap-2 p-2 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-800 cursor-pointer text-xs text-slate-800 dark:text-slate-200">
                  <input
                    type="checkbox"
                    checked={enableSfx}
                    onChange={(e) => setEnableSfx(e.target.checked)}
                    className="w-4 h-4 accent-cyan-600 rounded cursor-pointer"
                  />
                  <span className="flex items-center gap-1 font-semibold text-[11px]">
                    <Volume2 className="w-3.5 h-3.5 text-cyan-500" />
                    <span>{t("videoExport.sfxLabel")}</span>
                  </span>
                </label>
              </div>

              {/* Waveform Visualizer */}
              <div className="flex flex-col justify-end">
                <label className="flex items-center gap-2 p-2 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-800 cursor-pointer text-xs text-slate-800 dark:text-slate-200">
                  <input
                    type="checkbox"
                    checked={enableWaveform}
                    onChange={(e) => setEnableWaveform(e.target.checked)}
                    className="w-4 h-4 accent-cyan-600 rounded cursor-pointer"
                  />
                  <span className="flex items-center gap-1 font-semibold text-[11px]">
                    <Activity className="w-3.5 h-3.5 text-cyan-500" />
                    <span>{t("videoExport.waveformLabel")}</span>
                  </span>
                </label>
              </div>
            </div>
          </div>

          {seriesSuccessMsg && (
            <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 text-xs rounded-xl flex items-center gap-2 animate-in fade-in">
              <Check className="w-4 h-4 shrink-0" />
              <span>{seriesSuccessMsg}</span>
            </div>
          )}

          {aiError && (
            <div className="p-3 bg-rose-500/10 border border-rose-500/30 text-rose-600 dark:text-rose-400 text-xs rounded-xl flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{aiError}</span>
            </div>
          )}

          {/* Action Button */}
          <button
            type="button"
            onClick={handleGenerateAiVideo}
            disabled={isGeneratingAi || !automatorStatus?.online}
            className="w-full py-3 bg-gradient-to-r from-cyan-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 disabled:opacity-50 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-2 shadow-lg shadow-cyan-600/20 transition-all active:scale-[0.98]"
          >
            {isGeneratingAi ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Merender Video AI (Sintesis Suara, Karaoke & Auto-Ducking)...</span>
              </>
            ) : (
              <>
                <Bot className="w-4 h-4" />
                <span>{t("videoExport.renderBtn")}</span>
              </>
            )}
          </button>

          {isGeneratingAi && renderProgress && (
            <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2">
              <div className="flex items-center justify-between text-[11px]">
                <span className="font-semibold text-slate-800 dark:text-slate-200">{renderProgress.status}</span>
                <span className="font-mono text-cyan-600 dark:text-cyan-400">{renderProgress.percent}%</span>
              </div>
              <div className="h-1.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-cyan-500 to-indigo-500 transition-all duration-500"
                  style={{ width: `${Math.min(100, Math.max(0, renderProgress.percent))}%` }}
                />
              </div>
              {renderProgress.detail && (
                <p className="text-[10px] text-slate-500 dark:text-slate-400">{renderProgress.detail}</p>
              )}
              <button
                type="button"
                onClick={handleCancelRender}
                className="text-[11px] font-semibold text-rose-600 dark:text-rose-400 hover:underline flex items-center gap-1"
              >
                <Square className="w-3 h-3" />
                <span>{t("videoExport.cancelRender")}</span>
              </button>
            </div>
          )}

          {/* Result Player & Download Pane */}
          {generatedVideo && (
            <div className="p-4 bg-slate-950 border border-cyan-500/40 rounded-2xl space-y-3 animate-in fade-in zoom-in-95 duration-200">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-white flex items-center gap-1.5">
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span>{t("videoExport.renderedTitle")}</span>
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                  {generatedVideo.duration || 60}s • {aspectRatio}
                </span>
              </div>

              {/* Video Player */}
              <div className="relative rounded-xl overflow-hidden bg-black max-h-72 flex items-center justify-center border border-slate-800">
                <video
                  src={generatedVideo.url}
                  controls
                  className="max-h-72 w-auto object-contain mx-auto"
                />
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <a
                  href={generatedVideo.url}
                  download={generatedVideo.filename || "tiktok_video.mp4"}
                  className="flex-1 min-w-[140px] py-2 bg-cyan-600 hover:bg-cyan-500 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 shadow-md shadow-cyan-600/20 transition-all"
                >
                  <Download className="w-4 h-4" />
                  <span>{t("videoExport.downloadMp4")}</span>
                </a>

                {generatedVideo.srt_url && (
                  <a
                    href={generatedVideo.srt_url}
                    download={generatedVideo.srt_filename || "subtitles.srt"}
                    className="py-2 px-3 bg-slate-800 hover:bg-slate-700 text-cyan-300 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors border border-slate-700"
                    title={t("videoExport.downloadSrtTooltip")}
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>SRT</span>
                  </a>
                )}

                {generatedVideo.audio_url && (
                  <a
                    href={generatedVideo.audio_url}
                    download={generatedVideo.audio_filename || "voiceover.mp3"}
                    className="py-2 px-3 bg-slate-800 hover:bg-slate-700 text-emerald-300 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors border border-slate-700"
                    title={t("videoExport.downloadMp3Tooltip")}
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    <span>MP3</span>
                  </a>
                )}

                {generatedVideo.caption && (
                  <button
                    type="button"
                    onClick={() => {
                      if (!generatedVideo.caption) return;
                      navigator.clipboard.writeText(generatedVideo.caption);
                      setCopiedCaption(true);
                      setTimeout(() => setCopiedCaption(false), 2000);
                    }}
                    className="py-2 px-3 bg-slate-800 hover:bg-slate-700 text-amber-300 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors border border-slate-700"
                    title={t("videoExport.copyCaptionTooltip")}
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>{copiedCaption ? t("videoExport.copied") : t("videoExport.copyCaption")}</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors border border-slate-700"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>{copiedLink ? t("videoExport.copied") : t("videoExport.copyLink")}</span>
                </button>
              </div>
            </div>
          )}

          {/* Recent Automator Video History */}
          {recentVideos.length > 0 && (
            <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <span className="text-xs font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                  <Video className="w-3.5 h-3.5 text-cyan-500" />
                  {t("videoExport.recentHistory", { count: recentVideos.length })}
                </span>
                <div className="flex items-center gap-2">
                  <a
                    href={getAutomatorDownloadAllZipUrl()}
                    download="tiktok_videos_master.zip"
                    className="text-[10px] text-indigo-600 dark:text-indigo-400 font-semibold hover:underline flex items-center gap-1"
                    title={t("videoExport.downloadZipTooltip")}
                  >
                    <Archive className="w-3 h-3" />
                    <span>{t("videoExport.downloadAllZip")}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => getAutomatorVideos().then(res => setRecentVideos(res.videos || []))}
                    className="text-[10px] text-cyan-600 dark:text-cyan-400 hover:underline"
                  >
                    {t("videoExport.refresh")}
                  </button>
                </div>
              </div>
              <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
                {recentVideos.slice(0, 6).map((v) => (
                  <div
                    key={v.id}
                    className="flex items-center justify-between p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs"
                  >
                    <div className="min-w-0 flex-1 pr-2">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="font-semibold text-slate-800 dark:text-slate-200 truncate">{v.title}</span>
                        <button
                          type="button"
                          onClick={() => handleToggleVideoStatus(v)}
                          disabled={updatingStatusId === v.id}
                          className={`px-1.5 py-0.2 rounded text-[9px] font-bold uppercase transition-all ${v.status === "viral"
                            ? "bg-rose-500/20 text-rose-400 border border-rose-500/30"
                            : v.status === "uploaded"
                              ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                              : "bg-slate-700/30 text-slate-400 border border-slate-700/50"
                            }`}
                          title="Klik untuk mengubah status konten (Draft -> Terunggah -> Viral)"
                        >
                          {updatingStatusId === v.id ? (
                            <Loader2 className="w-2.5 h-2.5 animate-spin" />
                          ) : v.status === "viral" ? (
                            "🔥 Viral"
                          ) : v.status === "uploaded" ? (
                            "✓ Diunggah"
                          ) : (
                            "Draft"
                          )}
                        </button>
                      </div>
                      <div className="text-[10px] text-slate-400 mt-0.5">
                        {v.duration ? `${Math.round(v.duration)}s • ` : ""}{v.sizeMb ? `${v.sizeMb}MB • ` : ""}{v.createdAt || ""}
                      </div>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => {
                          const textToCopy = v.caption ? `${v.caption} ${v.hashtags || ""}`.trim() : v.title;
                          navigator.clipboard.writeText(textToCopy);
                          setCopiedRecentCaptionId(v.id);
                          setTimeout(() => setCopiedRecentCaptionId(null), 2000);
                        }}
                        className="px-2 py-1 rounded bg-amber-500/10 hover:bg-amber-500/20 text-amber-700 dark:text-amber-300 font-semibold text-[10px] flex items-center gap-1"
                        title="Salin caption dan tagar TikTok video ini"
                      >
                        <Copy className="w-3 h-3" />
                        <span>{copiedRecentCaptionId === v.id ? t("videoExport.copied") : t("videoExport.copyCaption")}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setReburnStyleModalVideo(v)}
                        disabled={reburningVideoId === v.id}
                        className="px-2 py-1 rounded bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300 font-semibold text-[10px] flex items-center gap-1"
                        title="Ganti gaya subtitle ASS video ini secara cepat (~3 detik)"
                      >
                        {reburningVideoId === v.id ? (
                          <Loader2 className="w-3 h-3 animate-spin text-indigo-500" />
                        ) : (
                          <Type className="w-3 h-3" />
                        )}
                        <span>{t("videoExport.sub")}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handlePlayRecent(v)}
                        className="px-2 py-1 rounded bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-semibold text-[10px] flex items-center gap-1"
                        title={t("videoExport.playTooltip")}
                      >
                        <Play className="w-3 h-3 text-cyan-500 fill-cyan-500" />
                        <span>{t("videoExport.play")}</span>
                      </button>
                      <a
                        href={v.url}
                        download
                        className="px-2 py-1 rounded bg-cyan-600/10 hover:bg-cyan-600/20 text-cyan-600 dark:text-cyan-400 font-semibold text-[10px] flex items-center gap-1"
                        title={t("videoExport.downloadMp4Tooltip")}
                      >
                        <Download className="w-3 h-3" />
                        <span>{t("videoExport.download")}</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => handleDeleteVideo(v.id)}
                        disabled={deletingVideoId === v.id}
                        className="p-1 rounded text-slate-400 hover:text-rose-500 hover:bg-rose-500/10 transition-colors disabled:opacity-50"
                        title={t("videoExport.deleteTooltip")}
                      >
                        {deletingVideoId === v.id ? (
                          <Loader2 className="w-3.5 h-3.5 animate-spin text-rose-500" />
                        ) : (
                          <Trash2 className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Quick Subtitle Re-burn Popover Modal */}
              {reburnStyleModalVideo && (
                <div className="p-3 rounded-xl bg-slate-900 border border-indigo-500/50 text-xs space-y-2 mt-2 shadow-lg">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-white flex items-center gap-1.5">
                      <Type className="w-4 h-4 text-indigo-400" />
                      {t("videoExport.reburnTitle")}
                    </span>
                    <button
                      type="button"
                      onClick={() => setReburnStyleModalVideo(null)}
                      className="text-slate-400 hover:text-white text-xs px-1"
                    >
                      ✕
                    </button>
                  </div>
                  <p className="text-[11px] text-slate-300">
                    {t("videoExport.reburnDesc", { title: reburnStyleModalVideo.title })}
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-0.5">
                    {[
                      { id: "hormozi", name: "Hormozi (Kuning-Merah)" },
                      { id: "mrbeast", name: "MrBeast (Hijau Bold)" },
                      { id: "neon_cyber", name: "Neon Cyber (Cyan Glow)" },
                      { id: "ali_abdaal", name: "Ali Abdaal (Kuning Bersih)" },
                      { id: "minimalist", name: "Minimalist (Putih Box)" },
                    ].map((style) => (
                      <button
                        key={style.id}
                        type="button"
                        onClick={() => setReburnSelectedStyle(style.id)}
                        className={`px-2.5 py-1 rounded-lg text-xs font-semibold border transition-all ${reburnSelectedStyle === style.id
                          ? "bg-indigo-600 border-indigo-400 text-white shadow-sm"
                          : "bg-slate-800 border-slate-700 text-slate-300 hover:border-slate-500"
                          }`}
                      >
                        {style.name}
                      </button>
                    ))}
                  </div>
                  {renderSubtitlePreview(reburnSelectedStyle)}
                  <div className="flex justify-end gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => setReburnStyleModalVideo(null)}
                      className="px-3 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs transition-colors"
                    >
                      {t("videoExport.cancel")}
                    </button>
                    <button
                      type="button"
                      onClick={handleExecuteReburn}
                      disabled={Boolean(reburningVideoId)}
                      className="px-3 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-semibold text-xs flex items-center gap-1.5 shadow-md shadow-indigo-600/30 transition-all"
                    >
                      {reburningVideoId ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      ) : (
                        <Sparkles className="w-3.5 h-3.5" />
                      )}
                      <span>{t("videoExport.applyReburn")}</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

