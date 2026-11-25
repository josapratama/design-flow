import React from 'react';
import {
  Sparkles,
  Download,
  Copy,
  Check,
  Printer,
  FileCode,
  HardDrive,
  BookOpen,
  FileText,
} from 'lucide-react';
import { DesignProject } from '../../types';

interface NotesExportTabProps {
  project: DesignProject;
  copiedOutline: boolean;
  copiedBriefing?: boolean;
  copiedSlidevMarkdown?: boolean;
  onDownloadSpeakerNotes: () => void;
  onCopyOutline: () => void;
  onPrintHandout: () => void;
  onDownloadDSL: () => void;
  onDownloadJSON: () => void;
  onDownloadExecutiveBriefing?: () => void;
  onCopyExecutiveBriefing?: () => void;
  onDownloadSlidevMarkdown?: () => void;
  onCopySlidevMarkdown?: () => void;
  generateOutlineMarkdown: () => string;
  generateSlidevMarkdown?: () => string;
}

export const NotesExportTab: React.FC<NotesExportTabProps> = ({
  project,
  copiedOutline,
  copiedBriefing = false,
  copiedSlidevMarkdown = false,
  onDownloadSpeakerNotes,
  onCopyOutline,
  onPrintHandout,
  onDownloadDSL,
  onDownloadJSON,
  onDownloadExecutiveBriefing,
  onCopyExecutiveBriefing,
  onDownloadSlidevMarkdown,
  onCopySlidevMarkdown,
  generateOutlineMarkdown,
  generateSlidevMarkdown,
}) => {
  const [previewMode, setPreviewMode] = React.useState<'outline' | 'slidev'>('outline');
  return (
    <div className="space-y-4">
      <div className="p-4 bg-indigo-500/10 border border-indigo-500/20 rounded-xl flex items-start gap-3">
        <Sparkles className="w-5 h-5 text-indigo-500 dark:text-indigo-400 shrink-0 mt-0.5" />
        <div className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
          <strong className="text-slate-900 dark:text-white block mb-0.5">Naskah Pembicara & Cadangan Proyek Lengkap</strong>
          Unduh seluruh catatan narasi presentasi dalam format Markdown atau simpan cadangan kode proyek yang dapat dimuat kembali sewaktu-waktu.
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3 pt-2">
        {/* Slidev / Markdown Presentation Deck (.md) */}
        <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-indigo-200 dark:border-indigo-500/30 flex flex-col justify-between space-y-3 shadow-2xs relative overflow-hidden">
          <div className="absolute top-0 right-0 w-16 h-16 bg-indigo-500/10 rounded-bl-full pointer-events-none" />
          <div>
            <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 font-bold text-xs mb-1">
              <FileCode className="w-4 h-4" />
              <span>Slidev Deck (.md)</span>
            </div>
            <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">
              Format presentasi Markdown standar dengan pemisah <code className="text-indigo-600 dark:text-indigo-400 font-mono">---</code>, frontmatter, heading, dan cuplikan kode untuk Slidev/Marp.
            </p>
          </div>
          <div className="flex items-center gap-2">
            {onDownloadSlidevMarkdown && (
              <button
                type="button"
                onClick={onDownloadSlidevMarkdown}
                className="flex-1 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-all shadow-md shadow-indigo-600/30"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Unduh Deck</span>
              </button>
            )}
            {onCopySlidevMarkdown && (
              <button
                type="button"
                onClick={onCopySlidevMarkdown}
                className="px-3 py-2 bg-slate-200 hover:bg-slate-300 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white rounded-lg text-xs font-medium flex items-center justify-center gap-1 transition-colors"
                title="Salin Markdown Slidev ke Clipboard"
              >
                {copiedSlidevMarkdown ? <Check className="w-3.5 h-3.5 text-emerald-500 dark:text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedSlidevMarkdown ? 'Tersalin' : 'Salin'}</span>
              </button>
            )}
          </div>
        </div>

        {/* Speaker Notes (.md) */}
        <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex flex-col justify-between space-y-3 shadow-2xs">
          <div>
            <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 font-bold text-xs mb-1">
              <BookOpen className="w-4 h-4" />
              <span>Contekan & Outline (.md)</span>
            </div>
            <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">
              Kompilasi judul slide, poin teks layar, durasi pacing bicara, dan catatan narasi lengkap untuk panduan presentasi offline.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={onDownloadSpeakerNotes}
              className="flex-1 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-all shadow-md shadow-indigo-600/30"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Unduh .md</span>
            </button>
            <button
              onClick={onCopyOutline}
              className="px-3 py-2 bg-slate-200 hover:bg-slate-300 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white rounded-lg text-xs font-medium flex items-center justify-center gap-1 transition-colors"
              title="Salin Markdown Outline ke Clipboard"
            >
              {copiedOutline ? <Check className="w-3.5 h-3.5 text-emerald-500 dark:text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedOutline ? 'Tersalin' : 'Salin'}</span>
            </button>
          </div>
          <button
            type="button"
            onClick={onPrintHandout}
            className="w-full py-1.5 bg-indigo-50 hover:bg-indigo-100 dark:bg-indigo-500/10 dark:hover:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-500/30 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
            title="Cetak atau simpan handout naskah presentasi sebagai PDF siap cetak"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Cetak Lembar Naskah (Print)</span>
          </button>
        </div>

        {/* Executive Briefing Summary */}
        <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex flex-col justify-between space-y-3 shadow-2xs">
          <div>
            <div className="flex items-center gap-2 text-amber-600 dark:text-amber-400 font-bold text-xs mb-1">
              <Sparkles className="w-4 h-4" />
              <span>Ringkasan Eksekutif (.txt)</span>
            </div>
            <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">
              Format notula ringkas siap bagikan ke WhatsApp, Slack, atau notula rapat pimpinan.
            </p>
          </div>
          <div className="flex items-center gap-2">
            {onDownloadExecutiveBriefing && (
              <button
                type="button"
                onClick={onDownloadExecutiveBriefing}
                className="flex-1 py-2 bg-amber-600 hover:bg-amber-500 text-white rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-all shadow-md shadow-amber-600/30"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Unduh .txt</span>
              </button>
            )}
            {onCopyExecutiveBriefing && (
              <button
                type="button"
                onClick={onCopyExecutiveBriefing}
                className="px-3 py-2 bg-slate-200 hover:bg-slate-300 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white rounded-lg text-xs font-medium flex items-center justify-center gap-1 transition-colors"
                title="Salin Ringkasan WhatsApp ke Clipboard"
              >
                {copiedBriefing ? <Check className="w-3.5 h-3.5 text-emerald-500 dark:text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedBriefing ? 'Tersalin' : 'Salin WA'}</span>
              </button>
            )}
          </div>
        </div>

        {/* Declarative DSL (.dflow) */}
        <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex flex-col justify-between space-y-3 shadow-2xs">
          <div>
            <div className="flex items-center gap-2 text-cyan-600 dark:text-cyan-400 font-bold text-xs mb-1">
              <FileCode className="w-4 h-4" />
              <span>Kode DSL (.dflow)</span>
            </div>
            <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">
              Sintaks teks deklaratif ringkas yang dapat disinkronkan kembali lewat Code Drawer (<kbd className="font-mono text-[10px]">Alt+C</kbd>).
            </p>
          </div>
          <button
            onClick={onDownloadDSL}
            className="w-full py-2 bg-cyan-600 hover:bg-cyan-500 text-white rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-all shadow-md shadow-cyan-600/30"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Unduh .dflow</span>
          </button>
        </div>

        {/* Full JSON Project (.json) */}
        <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex flex-col justify-between space-y-3 shadow-2xs">
          <div>
            <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-bold text-xs mb-1">
              <HardDrive className="w-4 h-4" />
              <span>Cadangan JSON (.json)</span>
            </div>
            <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">
              Arsip data mentah proyek 100% lengkap untuk dicadangkan ke Google Drive atau perangkat offline.
            </p>
          </div>
          <button
            onClick={onDownloadJSON}
            className="w-full py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-all shadow-md shadow-emerald-600/30"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Unduh .json</span>
          </button>
        </div>
      </div>

      {/* Live Markdown Preview Box with Mode Selector */}
      <div className="space-y-1.5 pt-2">
        <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5 text-indigo-500 dark:text-indigo-400" />
              <span>Pratinjau Dokumen ({project.slides.length} Slide):</span>
            </span>
            <div className="inline-flex items-center p-0.5 rounded-lg bg-slate-200 dark:bg-slate-800 text-[10px]">
              <button
                type="button"
                onClick={() => setPreviewMode('outline')}
                className={`px-2 py-0.5 rounded font-medium transition-colors ${
                  previewMode === 'outline'
                    ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-2xs font-semibold'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                Outline & Contekan
              </button>
              {generateSlidevMarkdown && (
                <button
                  type="button"
                  onClick={() => setPreviewMode('slidev')}
                  className={`px-2 py-0.5 rounded font-medium transition-colors ${
                    previewMode === 'slidev'
                      ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-2xs font-semibold'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  Slidev Deck (.md)
                </button>
              )}
            </div>
          </div>
          <button
            type="button"
            onClick={previewMode === 'slidev' && onCopySlidevMarkdown ? onCopySlidevMarkdown : onCopyOutline}
            className="text-[11px] text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 font-medium flex items-center gap-1"
          >
            {(previewMode === 'slidev' ? copiedSlidevMarkdown : copiedOutline) ? (
              <Check className="w-3 h-3 text-emerald-500 dark:text-emerald-400" />
            ) : (
              <Copy className="w-3 h-3" />
            )}
            <span>
              {(previewMode === 'slidev' ? copiedSlidevMarkdown : copiedOutline)
                ? 'Tersalin ke Clipboard'
                : 'Salin Teks'}
            </span>
          </button>
        </div>
        <pre className="p-3 bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl font-mono text-[11px] text-slate-800 dark:text-slate-300 max-h-48 overflow-y-auto whitespace-pre-wrap leading-relaxed select-text">
          {previewMode === 'slidev' && generateSlidevMarkdown
            ? generateSlidevMarkdown()
            : generateOutlineMarkdown()}
        </pre>
      </div>
    </div>
  );
};
