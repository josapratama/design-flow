import React, { useState, useMemo } from "react";
import { Download, Loader2, Video, Smartphone, Globe, Sparkles, Check } from "lucide-react";
import { DesignProject } from "../../types";
import { checkVideoFormatSupport } from "../../engine/videoExporter";

interface VideoExportTabProps {
  project: DesignProject;
  isExporting: boolean;
  exportProgress: string;
  onExport: (
    secondsPerSlide: number,
    format: "mp4" | "webm",
    enableTransition: boolean,
  ) => Promise<void>;
}

export const VideoExportTab: React.FC<VideoExportTabProps> = ({
  project,
  isExporting,
  exportProgress,
  onExport,
}) => {
  const formatSupport = useMemo(() => checkVideoFormatSupport(), []);
  const [format, setFormat] = useState<"mp4" | "webm">(() => formatSupport.recommendedFormat);
  const [seconds, setSeconds] = useState(3);
  const [enableTransition, setEnableTransition] = useState(true);

  const totalMin = ((seconds * project.slides.length) / 60).toFixed(1);

  return (
    <div className="space-y-4">
      <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
        Ekspor seluruh deck presentasi menjadi video berkualitas tinggi langsung dari
        browser tanpa perlu server. Format{" "}
        <strong className="text-slate-900 dark:text-slate-200 font-semibold">
          MP4 (H.264)
        </strong>{" "}
        memastikan video dapat langsung diputar dan dikirim lewat WhatsApp, ponsel,
        serta media sosial tanpa kendala error file rusak.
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

      {/* WhatsApp Compatibility Callout */}
      <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-[11px] text-emerald-800 dark:text-emerald-300 leading-relaxed space-y-1">
        <p className="font-semibold flex items-center gap-1.5">
          <span>📱 Siap Kirim WhatsApp & Media Sosial</span>
        </p>
        <p className="text-slate-700 dark:text-slate-300">
          Engine video menyematkan container MP4 (H.264) dengan frame stabil 30 FPS dan
          jalur audio terstruktur, mengatasi error{" "}
          <em className="text-rose-500 dark:text-rose-400">
            &quot;this video isn&apos;t available because something is wrong with the video file&quot;
          </em>{" "}
          saat diunduh di WhatsApp HP.
        </p>
      </div>

      <button
        onClick={() => onExport(seconds, format, enableTransition)}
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
            : `Rekam Video ${format.toUpperCase()} (${project.slides.length} slide × ${seconds}s)`}
        </span>
      </button>
    </div>
  );
};
