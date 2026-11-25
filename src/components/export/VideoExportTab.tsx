import React, { useState } from "react";
import { Download, Loader2, Video } from "lucide-react";
import { DesignProject } from "../../types";

interface VideoExportTabProps {
  project: DesignProject;
  isExporting: boolean;
  exportProgress: string;
  onExport: (secondsPerSlide: number) => Promise<void>;
}

export const VideoExportTab: React.FC<VideoExportTabProps> = ({
  project,
  isExporting,
  exportProgress,
  onExport,
}) => {
  const [seconds, setSeconds] = useState(3);

  const totalMin = ((seconds * project.slides.length) / 60).toFixed(1);

  return (
    <div className="space-y-4">
      <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
        Ekspor seluruh deck presentasi sebagai file video{" "}
        <strong className="text-slate-900 dark:text-slate-200 font-semibold">WebM</strong> langsung dari browser —
        tanpa server, tanpa upload. Setiap slide ditampilkan selama durasi yang
        Anda tentukan, lalu disatukan menjadi satu video siap bagikan.
      </p>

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

      {/* Disclaimer */}
      <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-[11px] text-amber-800 dark:text-amber-300 leading-relaxed space-y-1">
        <p>
          ⚠️ Membutuhkan <strong>MediaRecorder API</strong> — didukung Chrome /
          Edge / Opera. Firefox menghasilkan WebM/VP8. Safari belum mendukung.
        </p>
        <p>
          Pastikan tab browser tetap aktif selama proses perekaman. File output{" "}
          <strong className="font-semibold">.webm</strong> dapat dikonversi ke MP4 menggunakan HandBrake
          atau FFmpeg.
        </p>
      </div>

      <button
        onClick={() => onExport(seconds)}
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
            : `Rekam Video WebM (${project.slides.length} slide × ${seconds}s)`}
        </span>
      </button>
    </div>
  );
};
