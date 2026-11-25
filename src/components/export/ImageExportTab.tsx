import React from 'react';
import { Sparkles, Download, Copy, Check, Archive } from 'lucide-react';
import { Slide } from '../../types';

interface ImageExportTabProps {
  activeSlide: Slide;
  imageScale: number;
  watermarkText?: string;
  isExporting: boolean;
  copiedImage: boolean;
  copiedSvg: boolean;
  totalSlidesCount?: number;
  onScaleChange: (scale: number) => void;
  onWatermarkChange?: (text: string) => void;
  onExportImage: (format: 'png' | 'jpeg' | 'webp' | 'svg') => void;
  onCopyImage: () => void;
  onCopySvg: () => void;
  onExportAllZip?: () => void;
}

export const ImageExportTab: React.FC<ImageExportTabProps> = ({
  activeSlide,
  imageScale,
  watermarkText = "",
  isExporting,
  copiedImage,
  copiedSvg,
  totalSlidesCount = 1,
  onScaleChange,
  onWatermarkChange,
  onExportImage,
  onCopyImage,
  onCopySvg,
  onExportAllZip,
}) => {
  return (
    <div className="space-y-4">
      <p className="text-xs text-slate-400">
        Ekspor artboard aktif ({activeSlide.title}) menjadi berkas gambar berkualitas tinggi.
      </p>

      {/* Resolution Options */}
      <div className="space-y-1.5">
        <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
          Pilihan Skala Resolusi
        </span>
        <div className="grid grid-cols-3 gap-2">
          {[
            { scale: 1, label: '1x Web', desc: 'Ringan (72 DPI)' },
            { scale: 2, label: '2x Retina', desc: 'Tajam HD (144 DPI)' },
            { scale: 3, label: '3x Ultra', desc: 'Cetak Poster (300 DPI)' },
          ].map(opt => (
            <button
              key={opt.scale}
              onClick={() => onScaleChange(opt.scale)}
              className={`p-2 rounded-xl border text-left transition-colors ${
                imageScale === opt.scale
                  ? 'bg-indigo-50 dark:bg-indigo-600/20 border-indigo-500 text-indigo-950 dark:text-white shadow-xs font-semibold'
                  : 'bg-slate-50 hover:bg-slate-100 dark:bg-slate-950 dark:hover:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <div className="font-bold text-xs">{opt.label}</div>
              <div className="text-[10px] text-slate-500 dark:text-slate-400">{opt.desc}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Watermark Protection Option */}
      {onWatermarkChange && (
        <div className="p-3 bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-xl space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-slate-800 dark:text-slate-300 flex items-center gap-1.5">
              <span>🛡️ Watermark / Cap Air Transparan</span>
            </span>
            {watermarkText && (
              <button
                type="button"
                onClick={() => onWatermarkChange("")}
                className="text-[10px] text-slate-500 dark:text-slate-400 hover:text-rose-500 dark:hover:text-rose-400 transition-colors"
              >
                Hapus Cap
              </button>
            )}
          </div>
          <input
            type="text"
            value={watermarkText}
            onChange={(e) => onWatermarkChange(e.target.value)}
            placeholder="Contoh: DRAFT, CONFIDENTIAL, RAHASIA (Opsional)"
            className="w-full bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-800 focus:border-indigo-500 rounded-lg px-2.5 py-1.5 text-xs text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 outline-none transition-colors"
          />
          <div className="flex flex-wrap items-center gap-1.5 text-[10px] text-slate-500 dark:text-slate-400">
            <span>Preset:</span>
            {["DRAFT", "CONFIDENTIAL", "INTERNAL ONLY", "PREVIEW"].map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => onWatermarkChange(preset)}
                className="px-1.5 py-0.5 rounded bg-slate-200 hover:bg-slate-300 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-mono transition-colors text-[9px]"
              >
                {preset}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Quick Copy Artboard to OS Clipboard */}
      <div className="p-3 bg-slate-50 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 rounded-xl flex items-center justify-between gap-3 shadow-2xs">
        <div className="flex items-center gap-2.5">
          <div className="p-2 bg-indigo-500/10 text-indigo-500 dark:text-indigo-400 rounded-lg">
            <Copy className="w-4 h-4" />
          </div>
          <div>
            <span className="text-xs font-semibold text-slate-900 dark:text-white block">Salin Gambar Slide Langsung</span>
            <span className="text-[10px] text-slate-500 dark:text-slate-400">Salin PNG ke clipboard untuk ditempel langsung (Ctrl+Shift+C)</span>
          </div>
        </div>
        <button
          type="button"
          onClick={onCopyImage}
          disabled={isExporting}
          className="px-3.5 py-1.5 bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 disabled:opacity-50 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all shadow-md active:scale-95 shrink-0"
        >
          {copiedImage ? <Check className="w-3.5 h-3.5 text-emerald-300" /> : <Copy className="w-3.5 h-3.5" />}
          <span>{copiedImage ? 'Gambar Tersalin!' : 'Salin ke Clipboard'}</span>
        </button>
      </div>

      <div className="grid grid-cols-4 gap-2">
        <button
          onClick={() => onExportImage('png')}
          disabled={isExporting}
          className="p-3 bg-slate-50 hover:bg-slate-100 dark:bg-slate-800/80 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700/60 rounded-xl flex flex-col items-center gap-1.5 transition-all hover:border-indigo-500 shadow-2xs"
        >
          <span className="font-bold text-sm text-slate-800 dark:text-slate-100">PNG</span>
          <span className="text-[9px] text-slate-500 dark:text-slate-400">Transparan / Tajam</span>
        </button>

        <button
          onClick={() => onExportImage('jpeg')}
          disabled={isExporting}
          className="p-3 bg-slate-50 hover:bg-slate-100 dark:bg-slate-800/80 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700/60 rounded-xl flex flex-col items-center gap-1.5 transition-all hover:border-indigo-500 shadow-2xs"
        >
          <span className="font-bold text-sm text-slate-800 dark:text-slate-100">JPEG</span>
          <span className="text-[9px] text-slate-500 dark:text-slate-400">Kompresi Ringan</span>
        </button>

        <button
          onClick={() => onExportImage('webp')}
          disabled={isExporting}
          className="p-3 bg-slate-50 hover:bg-slate-100 dark:bg-slate-800/80 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700/60 rounded-xl flex flex-col items-center gap-1.5 transition-all hover:border-indigo-500 group shadow-2xs"
        >
          <span className="font-bold text-sm text-indigo-600 dark:text-indigo-400 group-hover:text-indigo-800 dark:group-hover:text-white">WebP</span>
          <span className="text-[9px] text-slate-500 dark:text-slate-400">Super Cepat Web</span>
        </button>

        <button
          onClick={() => onExportImage('svg')}
          disabled={isExporting}
          className="p-3 bg-slate-50 hover:bg-slate-100 dark:bg-slate-800/80 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700/60 rounded-xl flex flex-col items-center gap-1.5 transition-all hover:border-indigo-500 relative group shadow-2xs"
        >
          <span className="absolute -top-1.5 right-1 px-1.5 py-0.5 bg-indigo-500 text-[8px] font-bold text-white rounded-full">
            Vector
          </span>
          <span className="font-bold text-sm text-indigo-600 dark:text-indigo-300 group-hover:text-indigo-800 dark:group-hover:text-white">SVG</span>
          <span className="text-[9px] text-slate-500 dark:text-slate-400">Vektor Scalable</span>
        </button>
      </div>

      {/* 1-Click SVG Vector Clipboard & Download Box */}
      <div className="p-3 bg-indigo-500/10 border border-indigo-500/20 rounded-xl flex items-center justify-between gap-3 mt-1">
        <div className="flex items-center gap-2.5">
          <Sparkles className="w-4 h-4 text-indigo-500 dark:text-indigo-400 shrink-0" />
          <div>
            <span className="text-xs font-semibold text-slate-900 dark:text-white block">Berkas & Kode Vektor SVG Murni</span>
            <span className="text-[10px] text-slate-600 dark:text-slate-400">Siap diimpor ke Figma, Illustrator, Inkscape, atau web</span>
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => onExportImage('svg')}
            disabled={isExporting}
            className="px-2.5 py-1.5 bg-slate-200 hover:bg-slate-300 dark:bg-slate-800 dark:hover:bg-slate-700 disabled:opacity-50 text-indigo-700 dark:text-indigo-300 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors border border-slate-300 dark:border-slate-700 active:scale-95 shadow-xs"
            title="Unduh berkas .svg ke perangkat Anda"
          >
            <Download className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
            <span>Unduh .SVG</span>
          </button>
          <button
            type="button"
            onClick={onCopySvg}
            disabled={isExporting}
            className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-sm active:scale-95"
            title="Salin markup SVG ke clipboard"
          >
            {copiedSvg ? <Check className="w-3.5 h-3.5 text-emerald-300" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copiedSvg ? 'Tersalin!' : 'Salin Kode'}</span>
          </button>
        </div>
      </div>

      {/* Unduh Seluruh Slide (.ZIP PNG HD) */}
      {onExportAllZip && (
        <div className="p-3.5 bg-gradient-to-r from-slate-100 to-indigo-50/60 dark:from-slate-900 dark:to-indigo-950/50 border border-slate-200 dark:border-indigo-500/40 rounded-xl flex items-center justify-between gap-3 shadow-sm mt-2">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-indigo-500/10 dark:bg-indigo-500/20 text-indigo-600 dark:text-indigo-400 rounded-xl shrink-0">
              <Archive className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-bold text-slate-900 dark:text-white block">
                Unduh Semua Slide ({totalSlidesCount} Slide) (.ZIP)
              </span>
              <span className="text-[10px] text-slate-600 dark:text-slate-400">
                Arsipkan seluruh slide proyek dalam 1 berkas .ZIP berisi gambar resolusi tinggi ({imageScale}x PNG)
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={onExportAllZip}
            disabled={isExporting}
            className="px-4 py-2 bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 disabled:opacity-50 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all shadow-md active:scale-95 shrink-0"
          >
            <Download className="w-4 h-4" />
            <span>Unduh .ZIP</span>
          </button>
        </div>
      )}
    </div>
  );
};
