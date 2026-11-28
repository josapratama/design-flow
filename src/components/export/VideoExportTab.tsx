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

interface VideoExportTabProps {
  project: DesignProject;
  isExporting: boolean;
  exportProgress: string;
  onExport: (
    secondsPerSlide: number,
    format: "mp4" | "webm",
    enableTransition: boolean,
    slideRange?: [number, number],
    bgmAudioUrl?: string,
    bgmVolume?: number,
  ) => Promise<void>;
}

export const VideoExportTab: React.FC<VideoExportTabProps> = ({
  project,
  isExporting,
  exportProgress,
  onExport,
}) => {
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
  const [bgmTrack, setBgmTrack] = useState("lofi_chill.mp3");
  const [bgmVolume, setBgmVolume] = useState(0.12);
  const [bgmOptions, setBgmOptions] = useState<{ id: string; name: string }[]>([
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

  useEffect(() => {
    return () => {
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
  }, [automatorStatus]);

  const handleInsertCTA = (cta: string) => {
    setScriptText((prev) => (prev.trim() ? `${prev.trim()} ${cta}` : cta));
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
            setBgmOptions(bgm.tracks);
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
      setSchedulerMessage(res.message || "Antrean Auto-Pilot berhasil dipicu!");
      confetti({ particleCount: 50, spread: 60, origin: { y: 0.7 } });
      const [vids, sched] = await Promise.all([
        getAutomatorVideos(),
        getAutomatorScheduler(),
      ]);
      if (vids.videos?.length) setRecentVideos(vids.videos);
      if (sched) setSchedulerConfig(sched);
      setTimeout(() => setSchedulerMessage(null), 4000);
    } catch (err: any) {
      setAiError(err.message || "Gagal menjalankan antrean Auto-Pilot.");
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
      setAiError(err.message || "Gagal memperbarui status video.");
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
      setAiError(err.message || "Gagal reburn subtitle video.");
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
        language: "id",
      });
      if (res.full_text) {
        setScriptText(res.full_text);
        confetti({ particleCount: 40, spread: 50, origin: { y: 0.6 } });
      }
    } catch (err: any) {
      setAiError(err.message || "Gagal memoles naskah.");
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
      setSeriesSuccessMsg(res.message || `Berhasil menjadwalkan ${topics.length} video serial!`);
      confetti({ particleCount: 50, spread: 60, origin: { y: 0.7 } });
      setTimeout(() => setSeriesSuccessMsg(null), 4000);
    } catch (err: any) {
      setAiError(err.message || "Gagal menjadwalkan serial ke Auto-Pilot.");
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
      setHookScore(await scoreAutomatorHook({ hook, niche, language: "id" }));
    } catch (err: any) {
      setAiError(err.message || "Gagal menghitung skor hook.");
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
      setAiError(err.message || "Gagal memutar preview suara.");
    } finally {
      setIsPreviewingVoice(false);
    }
  };

  const handleCancelRender = () => {
    abortRef.current?.abort();
  };

  const handleGenerateAiVideo = async () => {
    if (!scriptText.trim()) {
      setAiError("Harap isi naskah narasi video terlebih dahulu.");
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
      }).catch(() => {});
      confetti({ particleCount: 80, spread: 70, origin: { y: 0.6 } });
    } catch (err: any) {
      if (err?.name === "AbortError") {
        setAiError("Render dibatalkan.");
      } else {
        setAiError(
          err.message ||
            "Gagal memproses video dengan TikTok Automator. Pastikan server Python aktif di http://localhost:5050.",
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
      setAiError(err.message || "Gagal menghapus video dari server.");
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
          className={`flex-1 py-2 px-3 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
            activeSubTab === "browser"
              ? "bg-white dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 shadow-sm"
              : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
          }`}
        >
          <Video className="w-4 h-4" />
          <span>Rekam Slideshow Kanvas</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveSubTab("automator")}
          className={`flex-1 py-2 px-3 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 relative ${
            activeSubTab === "automator"
              ? "bg-white dark:bg-slate-800 text-cyan-600 dark:text-cyan-400 shadow-sm"
              : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
          }`}
        >
          <Bot className="w-4 h-4" />
          <span>Otomasi AI TikTok (Edge-TTS)</span>
          <span className="px-1.5 py-0.2 rounded-full bg-cyan-500/20 text-cyan-400 text-[9px] border border-cyan-500/30">
            9:16
          </span>
        </button>
      </div>

      {activeSubTab === "browser" ? (
        /* ── Mode 1: Browser Canvas Recorder ───────────────────────── */
        <>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            Ekspor seluruh deck presentasi menjadi video berkualitas tinggi langsung dari browser
            tanpa perlu server. Format{" "}
            <strong className="text-slate-900 dark:text-slate-200 font-semibold">
              MP4 (H.264)
            </strong>{" "}
            memastikan video dapat langsung diputar dan dikirim lewat WhatsApp, ponsel, serta media
            sosial tanpa kendala error file rusak.
          </p>

          {/* Format Selector */}
          <div className="space-y-2">
            <label className="text-[11px] font-semibold text-slate-800 dark:text-slate-300 flex items-center justify-between">
              <span>Pilih Format Video</span>
              <span className="text-[10px] text-slate-500 font-normal">
                {formatSupport.supportsMp4 ? "Hardware H.264 Aktif" : "WebM Browser"}
              </span>
            </label>

            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setFormat("mp4")}
                className={`p-3 rounded-xl border text-left transition-all relative ${
                  format === "mp4"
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
                  ✓ Ramah WhatsApp & Ponsel
                </div>
                <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">
                  Kompatibel Android, iPhone, IG, PC
                </div>
              </button>

              <button
                type="button"
                onClick={() => setFormat("webm")}
                className={`p-3 rounded-xl border text-left transition-all relative ${
                  format === "webm"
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
                  Format Web Ringkas
                </div>
                <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">
                  Untuk pemutar browser & web
                </div>
              </button>
            </div>
          </div>

          {/* Duration control */}
          <div>
            <label className="text-[11px] font-semibold text-slate-700 dark:text-slate-300 flex items-center justify-between mb-2">
              <span>Durasi per Slide</span>
              <span className="text-indigo-600 dark:text-indigo-400 font-mono font-bold">
                {seconds}s × {project.slides.length} slide = ~{totalMin} menit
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
                    className={`px-2 py-1 rounded text-[10px] font-mono border transition-colors ${
                      seconds === s
                        ? "bg-indigo-600 border-indigo-500 text-white font-bold"
                        : "bg-slate-100 hover:bg-slate-200 dark:bg-slate-950 dark:hover:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                    }`}
                  >
                    {s}s
                  </button>
                ))}
              </div>

              {/* Quick Subtitle Re-burn Popover Modal */}
              {reburnStyleModalVideo && (
                <div className="p-3 rounded-xl bg-slate-900 border border-indigo-500/50 text-xs space-y-2 mt-2 shadow-lg">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-white flex items-center gap-1.5">
                      <Type className="w-4 h-4 text-indigo-400" />
                      Ganti Gaya Subtitle ASS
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
                    Membakar ulang subtitle pada <strong className="text-cyan-300 font-semibold">{reburnStyleModalVideo.title}</strong> tanpa merender ulang narasi TTS (~3 detik).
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
                        className={`px-2.5 py-1 rounded-lg text-xs font-semibold border transition-all ${
                          reburnSelectedStyle === style.id
                            ? "bg-indigo-600 border-indigo-400 text-white shadow-sm"
                            : "bg-slate-800 border-slate-700 text-slate-300 hover:border-slate-500"
                        }`}
                      >
                        {style.name}
                      </button>
                    ))}
                  </div>
                  <div className="flex justify-end gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => setReburnStyleModalVideo(null)}
                      className="px-3 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs transition-colors"
                    >
                      Batal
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
                      <span>Terapkan Subtitle Baru</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Transition toggle */}
          <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-indigo-500 shrink-0" />
              <div>
                <div className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                  Transisi Halus Antar-Slide (Cross-fade)
                </div>
                <div className="text-[10px] text-slate-500 dark:text-slate-400">
                  Efek perpindahan lembut 0.35s agar video terlihat sinematik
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
                  Rentang Slide yang Direkam
                </span>
                <span className="text-indigo-600 dark:text-indigo-400 font-bold">
                  {selectedSlideCount} dari {project.slides.length} slide
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-[10px] text-slate-500 dark:text-slate-400 block mb-1">
                    Slide Mulai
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
                    Slide Selesai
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
                Musik Latar Slideshow (Opsional)
              </span>
              <span className="text-[10px] text-slate-500">
                {browserBgm === "none" ? "Hening (Silent Track)" : `${Math.round(browserBgmVolume * 100)}% Volume`}
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <select
                value={browserBgm}
                onChange={(e) => setBrowserBgm(e.target.value)}
                className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-800 dark:text-slate-200 outline-none focus:border-indigo-500"
              >
                <option value="none">Tanpa Musik (Hening)</option>
                {bgmOptions.filter((b) => b.id !== "none").map((b) => (
                  <option key={b.id} value={b.id}>{b.name}</option>
                ))}
              </select>
              {browserBgm !== "none" && (
                <div className="flex items-center gap-2">
                  <span className="text-[10px] text-slate-500">Vol:</span>
                  <input
                    type="range"
                    min={0.05}
                    max={1}
                    step={0.05}
                    value={browserBgmVolume}
                    onChange={(e) => setBrowserBgmVolume(Number(e.target.value))}
                    className="flex-1 accent-indigo-500"
                  />
                </div>
              )}
            </div>
          </div>

          {/* WhatsApp Compatibility Callout */}
          <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-[11px] text-emerald-800 dark:text-emerald-300 leading-relaxed space-y-1">
            <p className="font-semibold flex items-center gap-1.5">
              <span>📱 Siap Kirim WhatsApp & Media Sosial</span>
            </p>
            <p className="text-slate-700 dark:text-slate-300">
              Engine video menyematkan container MP4 (H.264) dengan frame stabil 30 FPS dan jalur
              audio terstruktur, mengatasi error{" "}
              <em className="text-rose-500 dark:text-rose-400">
                &quot;this video isn&apos;t available because something is wrong with the video
                file&quot;
              </em>{" "}
              saat diunduh di WhatsApp HP.
            </p>
          </div>

          <button
            onClick={() => onExport(
              seconds,
              format,
              enableTransition,
              [slideRangeStart, slideRangeEnd],
              browserBgm !== "none" ? browserBgm : undefined,
              browserBgmVolume
            )}
            disabled={isExporting}
            className="w-full py-3 bg-gradient-to-r from-indigo-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 disabled:opacity-50 text-white font-semibold rounded-xl text-sm flex items-center justify-center gap-2 shadow-lg transition-all active:scale-[0.98]"
          >
            {isExporting ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Video className="w-4 h-4" />
            )}
            <span>
              {isExporting
                ? exportProgress || "Merekam video..."
                : `Rekam Video ${format.toUpperCase()} (${selectedSlideCount} slide × ${seconds}s)`}
            </span>
          </button>
        </>
      ) : (
        /* ── Mode 2: TikTok Automator AI Bridge ────────────────────── */
        <div className="space-y-4">
          {/* Service Status Bar */}
          <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <span
                className={`w-2.5 h-2.5 rounded-full ${
                  automatorStatus?.online ? "bg-emerald-500 animate-pulse" : "bg-rose-500"
                }`}
              />
              <div>
                <span className="text-xs font-bold text-slate-800 dark:text-white flex items-center gap-1.5">
                  TikTok Automator Engine
                  <span
                    className={`text-[10px] px-1.5 py-0.2 rounded font-normal ${
                      automatorStatus?.online
                        ? "bg-emerald-500/15 text-emerald-400"
                        : "bg-rose-500/15 text-rose-400"
                    }`}
                  >
                    {automatorStatus?.online ? "Online (localhost:5050)" : "Offline"}
                  </span>
                </span>
                <p className="text-[10px] text-slate-500 dark:text-slate-400">
                  Microsoft Edge TTS • Karaoke Subtitle (.ass) • Auto-Ducking BGM • FFmpeg 9:16
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={checkStatus}
              disabled={isLoadingStatus}
              className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors"
              title="Periksa Ulang Status Server"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isLoadingStatus ? "animate-spin" : ""}`} />
            </button>
          </div>

          {!automatorStatus?.online && (
            <div className="p-3 bg-amber-500/10 border border-amber-500/25 rounded-xl text-xs text-amber-800 dark:text-amber-300 space-y-1">
              <div className="flex items-center gap-1.5 font-bold">
                <AlertCircle className="w-4 h-4 text-amber-500" />
                <span>Server TikTok Automator Belum Aktif</span>
              </div>
              <p className="text-[11px] text-slate-600 dark:text-slate-300">
                Buka terminal baru dan jalankan engine video dengan perintah:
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
                    Auto-Pilot Scheduler TikTok
                  </span>
                  <span
                    className={`text-[10px] px-2 py-0.5 rounded-full font-mono font-medium ${
                      schedulerConfig.is_worker_running
                        ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
                        : "bg-slate-700/40 text-slate-300 border border-slate-700"
                    }`}
                  >
                    {schedulerConfig.is_worker_running ? "● Worker Aktif" : "○ Worker Standby"}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleTriggerScheduler}
                  disabled={isTriggeringScheduler}
                  className="px-2.5 py-1 rounded-lg bg-cyan-600 hover:bg-cyan-500 disabled:opacity-50 text-white font-semibold text-[10px] flex items-center gap-1 shadow-sm transition-all"
                  title="Eksekusi antrean konten terjadwal sekarang juga tanpa menunggu jam cron"
                >
                  {isTriggeringScheduler ? (
                    <Loader2 className="w-3 h-3 animate-spin" />
                  ) : (
                    <Zap className="w-3 h-3" />
                  )}
                  <span>Jalankan Antrean Sekarang</span>
                </button>
              </div>

              <div className="flex items-center justify-between text-[11px] text-slate-300 flex-wrap gap-1">
                <span>
                  Jadwal berikutnya:{" "}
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
                      (~{schedulerConfig.next_trigger_minutes} menit lagi)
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
                  Topik / Headline Banner Video
                </label>
                <input
                  type="text"
                  value={topicText}
                  onChange={(e) => setTopicText(e.target.value)}
                  placeholder="Contoh: 3 Tips Sukses Presentasi..."
                  className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-800 dark:text-slate-200 outline-none focus:border-cyan-500"
                />
              </div>
              <div>
                <label className="text-[11px] font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                  Watermark / Akun Medsos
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
                  Naskah Narasi Suara AI (Edge TTS Indonesia)
                </label>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleScoreHook}
                    disabled={isScoringHook || !scriptText.trim()}
                    className="text-[10px] text-rose-600 dark:text-rose-400 font-semibold hover:underline flex items-center gap-1 disabled:opacity-50"
                    title="Hitung skor viral kalimat pembuka (3 detik pertama)"
                  >
                    {isScoringHook ? <Loader2 className="w-3 h-3 animate-spin" /> : <Gauge className="w-3 h-3" />}
                    <span>{isScoringHook ? "Menghitung..." : "Skor Hook"}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handlePolishScript}
                    disabled={isPolishing || !scriptText.trim()}
                    className="text-[10px] text-amber-600 dark:text-amber-400 font-semibold hover:underline flex items-center gap-1 disabled:opacity-50"
                    title="Poles naskah jadi hook 3s dan bahasa TikTok viral"
                  >
                    {isPolishing ? <Loader2 className="w-3 h-3 animate-spin" /> : <Sparkles className="w-3 h-3" />}
                    <span>{isPolishing ? "Memoles..." : "✨ AI Polish Hook"}</span>
                  </button>
                  <button
                    type="button"
                    onClick={extractNotesFromSlides}
                    className="text-[10px] text-cyan-600 dark:text-cyan-400 font-semibold hover:underline flex items-center gap-1"
                  >
                    <FileText className="w-3 h-3" />
                    <span>Ambil Notes</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleQueueAllSlidesSeries}
                    disabled={isQueuingSeries}
                    className="text-[10px] text-purple-600 dark:text-purple-400 font-semibold hover:underline flex items-center gap-1 disabled:opacity-50"
                    title="Jadwalkan semua slide proyek ini menjadi serial Part 1, 2, ... di TikTok Automator"
                  >
                    {isQueuingSeries ? <Loader2 className="w-3 h-3 animate-spin" /> : <Layers className="w-3 h-3" />}
                    <span>{isQueuingSeries ? "Menjadwalkan..." : "📚 Serial Multi-Slide"}</span>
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
                placeholder="Tuliskan naskah narasi lengkap yang akan dibacakan oleh suara AI..."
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
                  Hook {niche}:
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

              {/* Quick Subtitle Re-burn Popover Modal */}
              {reburnStyleModalVideo && (
                <div className="p-3 rounded-xl bg-slate-900 border border-indigo-500/50 text-xs space-y-2 mt-2 shadow-lg">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-white flex items-center gap-1.5">
                      <Type className="w-4 h-4 text-indigo-400" />
                      Ganti Gaya Subtitle ASS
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
                    Membakar ulang subtitle pada <strong className="text-cyan-300 font-semibold">{reburnStyleModalVideo.title}</strong> tanpa merender ulang narasi TTS (~3 detik).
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
                        className={`px-2.5 py-1 rounded-lg text-xs font-semibold border transition-all ${
                          reburnSelectedStyle === style.id
                            ? "bg-indigo-600 border-indigo-400 text-white shadow-sm"
                            : "bg-slate-800 border-slate-700 text-slate-300 hover:border-slate-500"
                        }`}
                      >
                        {style.name}
                      </button>
                    ))}
                  </div>
                  <div className="flex justify-end gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => setReburnStyleModalVideo(null)}
                      className="px-3 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs transition-colors"
                    >
                      Batal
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
                      <span>Terapkan Subtitle Baru</span>
                    </button>
                  </div>
                </div>
              )}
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
                    <div className="font-semibold text-slate-700 dark:text-slate-300">Ganti hook dengan:</div>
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
                  Niche Konten
                </label>
                <select
                  value={niche}
                  onChange={(e) => setNiche(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-800 rounded-xl px-2.5 py-2 text-xs text-slate-800 dark:text-slate-200 outline-none focus:border-cyan-500"
                >
                  <option value="psikologi">🧠 Psikologi</option>
                  <option value="finansial">💰 Finansial</option>
                  <option value="fakta">🔍 Fakta Menarik</option>
                  <option value="bisnis">🚀 Bisnis & Karir</option>
                  <option value="teknologi">💻 Teknologi & AI</option>
                  <option value="kesehatan">🌿 Kesehatan</option>
                  <option value="horor">👻 Cerita Misteri</option>
                </select>
              </div>

              {/* Voice */}
              <div>
                <label className="text-[11px] font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                  Suara Narator AI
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
                  title="Dengarkan contoh suara narator"
                >
                  {isPreviewingVoice ? <Loader2 className="w-3 h-3 animate-spin" /> : <Play className="w-3 h-3" />}
                  <span>{isPreviewingVoice ? "Memuat..." : "Dengar contoh"}</span>
                </button>
              </div>

              {/* Aspect Ratio */}
              <div>
                <label className="text-[11px] font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                  Rasio Layar
                </label>
                <select
                  value={aspectRatio}
                  onChange={(e) => setAspectRatio(e.target.value as any)}
                  className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-800 rounded-xl px-2.5 py-2 text-xs text-slate-800 dark:text-slate-200 outline-none focus:border-cyan-500"
                >
                  <option value="9:16">9:16 (TikTok / Reels / Shorts)</option>
                  <option value="16:9">16:9 (YouTube / Layar Lebar)</option>
                </select>
              </div>

              {/* Background Style */}
              <div>
                <label className="text-[11px] font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                  Background Visual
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
                  Musik Latar (BGM)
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
                  <span>Volume BGM</span>
                  <span className="text-cyan-600 dark:text-cyan-400 font-mono font-bold">
                    {Math.round(bgmVolume * 100)}% {bgmVolume > 0 && "(Ducking)"}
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
                  Gaya Animasi Subtitle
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
                </select>
              </div>

              {/* Subtitle Position */}
              <div>
                <label className="text-[11px] font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                  Posisi Subtitle
                </label>
                <select
                  value={subtitlePosition}
                  onChange={(e) => setSubtitlePosition(e.target.value as any)}
                  className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-800 rounded-xl px-2.5 py-2 text-xs text-slate-800 dark:text-slate-200 outline-none focus:border-cyan-500"
                >
                  <option value="safe_bottom">Bawah Aman (Safe TikTok)</option>
                  <option value="center">Tengah Layar (Center)</option>
                </select>
              </div>

              {/* Voice EQ */}
              <div>
                <label className="text-[11px] font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                  Equalizer Suara (EQ)
                </label>
                <select
                  value={voiceEq}
                  onChange={(e) => setVoiceEq(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-800 rounded-xl px-2.5 py-2 text-xs text-slate-800 dark:text-slate-200 outline-none focus:border-cyan-500"
                >
                  <option value="warm_podcast">🎙️ Warm Podcast (Tebal)</option>
                  <option value="radio_broadcast">📻 Radio Broadcast</option>
                  <option value="crisp_clarity">✨ Crisp Clarity (Jernih)</option>
                  <option value="flat">Natural (Flat)</option>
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
                    <span>Efek Suara SFX Teks</span>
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
                    <span>Animasi Waveform</span>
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
                <span>Render Video AI dengan TikTok Automator</span>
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
                <span>Batalkan Render</span>
              </button>
            </div>
          )}

          {/* Result Player & Download Pane */}
          {generatedVideo && (
            <div className="p-4 bg-slate-950 border border-cyan-500/40 rounded-2xl space-y-3 animate-in fade-in zoom-in-95 duration-200">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-white flex items-center gap-1.5">
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span>Video AI Selesai Dirender</span>
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                  {generatedVideo.duration || 60} detik • {aspectRatio}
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
                  <span>Unduh Video (MP4)</span>
                </a>

                {generatedVideo.srt_url && (
                  <a
                    href={generatedVideo.srt_url}
                    download={generatedVideo.srt_filename || "subtitles.srt"}
                    className="py-2 px-3 bg-slate-800 hover:bg-slate-700 text-cyan-300 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors border border-slate-700"
                    title="Unduh subtitle .SRT untuk TikTok"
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
                    title="Unduh narasi suara bersih .MP3"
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
                    title="Salin caption dan tagar SEO TikTok"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>{copiedCaption ? "Disalin!" : "Caption"}</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors border border-slate-700"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>{copiedLink ? "Disalin!" : "Link"}</span>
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
                  Riwayat Video Automator ({recentVideos.length})
                </span>
                <div className="flex items-center gap-2">
                  <a
                    href={getAutomatorDownloadAllZipUrl()}
                    download="tiktok_videos_master.zip"
                    className="text-[10px] text-indigo-600 dark:text-indigo-400 font-semibold hover:underline flex items-center gap-1"
                    title="Unduh seluruh video yang ada di galeri sebagai satu arsip .ZIP"
                  >
                    <Archive className="w-3 h-3" />
                    <span>Unduh Semua (.ZIP)</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => getAutomatorVideos().then(res => setRecentVideos(res.videos || []))}
                    className="text-[10px] text-cyan-600 dark:text-cyan-400 hover:underline"
                  >
                    Refresh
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
                          className={`px-1.5 py-0.2 rounded text-[9px] font-bold uppercase transition-all ${
                            v.status === "viral"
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
                        <span>{copiedRecentCaptionId === v.id ? "Disalin!" : "Caption"}</span>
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
                        <span>Sub</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handlePlayRecent(v)}
                        className="px-2 py-1 rounded bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-semibold text-[10px] flex items-center gap-1"
                        title="Tonton pratinjau video ini"
                      >
                        <Play className="w-3 h-3 text-cyan-500 fill-cyan-500" />
                        <span>Putar</span>
                      </button>
                      <a
                        href={v.url}
                        download
                        className="px-2 py-1 rounded bg-cyan-600/10 hover:bg-cyan-600/20 text-cyan-600 dark:text-cyan-400 font-semibold text-[10px] flex items-center gap-1"
                        title="Unduh video MP4"
                      >
                        <Download className="w-3 h-3" />
                        <span>Unduh</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => handleDeleteVideo(v.id)}
                        disabled={deletingVideoId === v.id}
                        className="p-1 rounded text-slate-400 hover:text-rose-500 hover:bg-rose-500/10 transition-colors disabled:opacity-50"
                        title="Hapus video ini dari server"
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
                      Ganti Gaya Subtitle ASS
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
                    Membakar ulang subtitle pada <strong className="text-cyan-300 font-semibold">{reburnStyleModalVideo.title}</strong> tanpa merender ulang narasi TTS (~3 detik).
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
                        className={`px-2.5 py-1 rounded-lg text-xs font-semibold border transition-all ${
                          reburnSelectedStyle === style.id
                            ? "bg-indigo-600 border-indigo-400 text-white shadow-sm"
                            : "bg-slate-800 border-slate-700 text-slate-300 hover:border-slate-500"
                        }`}
                      >
                        {style.name}
                      </button>
                    ))}
                  </div>
                  <div className="flex justify-end gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => setReburnStyleModalVideo(null)}
                      className="px-3 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs transition-colors"
                    >
                      Batal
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
                      <span>Terapkan Subtitle Baru</span>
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

