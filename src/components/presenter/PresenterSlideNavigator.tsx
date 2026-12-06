import React, { useState } from 'react';
import { useTranslation } from '../../i18n/PolyglotContext';
import { LayoutGrid, Search, X, Rows3, Check, FileText, Pen } from 'lucide-react';
import { Slide } from '../../types';
import { getSlideBackground } from '../../utils/slideStyle';

interface PresenterSlideNavigatorProps {
  showSlideNavigator: boolean;
  setShowSlideNavigator: (show: boolean) => void;
  slides: Slide[];
  currentIndex: number;
  navSearch: string;
  setNavSearch: (q: string) => void;
  goToSlide: (index: number) => void;
  slideDoodles?: Record<string, any[]>;
}

export const PresenterSlideNavigator: React.FC<PresenterSlideNavigatorProps> = ({
  showSlideNavigator,
  setShowSlideNavigator,
  slides,
  currentIndex,
  navSearch,
  setNavSearch,
  goToSlide,
  slideDoodles,
}) => {
  const { t } = useTranslation();
  const [isGridView, setIsGridView] = useState(true);
  const [onlyWithNotes, setOnlyWithNotes] = useState(false);

  if (!showSlideNavigator) return null;

  const filteredNavSlides = slides
    .map((s, idx) => ({ slide: s, originalIndex: idx }))
    .filter(({ slide: s, originalIndex: idx }) => {
      if (onlyWithNotes && !(s.notes && s.notes.trim())) return false;
      if (!navSearch.trim()) return true;
      const q = navSearch.toLowerCase().trim();
      const titleMatch = (s.title || "").toLowerCase().includes(q);
      const notesMatch = Boolean(s.notes && s.notes.toLowerCase().includes(q));
      const indexMatch = `slide ${idx + 1}`.includes(q);
      const elementMatch = Array.isArray(s.elements)
        ? s.elements.some((el) => typeof el.content === "string" && el.content.toLowerCase().includes(q))
        : false;
      return titleMatch || notesMatch || indexMatch || elementMatch;
    });

  return (
    <div
      className={
        isGridView
          ? "fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-xl flex items-center justify-center p-4 sm:p-8 animate-in fade-in zoom-in-95 duration-150"
          : "absolute bottom-20 left-1/2 -translate-x-1/2 w-[92%] max-w-4xl z-50 bg-slate-900/95 border border-slate-700/80 rounded-2xl p-3 shadow-2xl backdrop-blur-md flex flex-col gap-2.5 animate-in slide-in-from-bottom-4 duration-150"
      }
      onClick={(e) => {
        if (isGridView && e.target === e.currentTarget) {
          setShowSlideNavigator(false);
        }
      }}
    >
      <div
        className={
          isGridView
            ? "w-full max-w-5xl bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-5 shadow-2xl flex flex-col gap-3.5 max-h-[85vh] overflow-hidden"
            : "flex flex-col gap-2.5 w-full"
        }
      >
        {/* Navigation Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 text-xs pb-1 border-b border-slate-800">
          <div className="flex items-center gap-2 font-bold text-slate-100">
            <div className="p-1.5 rounded-lg bg-indigo-500/20 text-indigo-400">
              <LayoutGrid className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold">{t("presenter.slideNavigator")}</span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-slate-800 text-slate-400 font-normal">
                  {filteredNavSlides.length} / {slides.length} slide
                </span>
              </div>
              <p className="text-[10px] text-slate-400 font-normal">
                Pilih atau klik slide mana saja untuk langsung melompat ke slide tersebut (Tekan G untuk tutup)
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="relative w-full sm:w-64">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
              <input
                autoFocus
                type="text"
                value={navSearch}
                onChange={(e) => setNavSearch(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Escape') {
                    e.stopPropagation();
                    setShowSlideNavigator(false);
                  }
                }}
                placeholder="Cari judul, isi slide, atau catatan..."
                className="w-full bg-slate-950 border border-slate-800 rounded-lg pl-8 pr-7 py-1.5 text-xs text-slate-200 placeholder-slate-500 outline-none focus:border-indigo-500 font-medium"
              />
              {navSearch && (
                <button
                  type="button"
                  onClick={() => setNavSearch('')}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                >
                  <X className="w-3 h-3" />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={() => setOnlyWithNotes((v) => !v)}
              title="Filter hanya slide yang memiliki Speaker Notes"
              className={`px-2 py-1.5 rounded-lg border text-[11px] font-semibold flex items-center gap-1 shrink-0 transition-colors ${
                onlyWithNotes
                  ? "bg-amber-500/20 border-amber-500/50 text-amber-300"
                  : "bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200"
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Notes</span>
            </button>

            {/* View Mode Toggle: Grid vs Strip */}
            <div className="flex items-center p-0.5 rounded-lg bg-slate-950 border border-slate-800 shrink-0">
              <button
                type="button"
                onClick={() => setIsGridView(true)}
                title="Tampilan Kisi Menyeluruh (Grid)"
                className={`p-1.5 rounded-md transition-colors ${
                  isGridView
                    ? "bg-indigo-600 text-white shadow-xs"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setIsGridView(false)}
                title="Tampilan Bilah Bawah (Horizontal Strip)"
                className={`p-1.5 rounded-md transition-colors ${
                  !isGridView
                    ? "bg-indigo-600 text-white shadow-xs"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                <Rows3 className="w-3.5 h-3.5" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => setShowSlideNavigator(false)}
              className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors ml-1"
              title="Tutup Navigator (Esc)"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Slides Content */}
        {filteredNavSlides.length === 0 ? (
          <div className="text-center py-12 text-xs text-slate-400">
            {t("presenter.noMatchingSlide", { query: navSearch })}
          </div>
        ) : isGridView ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 overflow-y-auto max-h-[65vh] pr-1 pb-2">
            {filteredNavSlides.map(({ slide: s, originalIndex: idx }) => {
              const isCur = idx === currentIndex;
              return (
                <button
                  key={s.id}
                  onClick={() => {
                    goToSlide(idx);
                    setShowSlideNavigator(false);
                  }}
                  className={`group relative flex flex-col p-2 rounded-xl border text-left transition-all cursor-pointer ${
                    isCur
                      ? "bg-indigo-600/15 border-indigo-500 ring-2 ring-indigo-500/60 shadow-lg shadow-indigo-600/20"
                      : "bg-slate-950/70 border-slate-800 hover:border-slate-700 hover:bg-slate-800/80 hover:scale-102"
                  }`}
                >
                  {/* Miniature Visual Aspect Ratio Box */}
                  <div
                    className="w-full aspect-video rounded-lg mb-2 overflow-hidden border border-slate-800/80 relative shadow-inner flex items-center justify-center select-none"
                    style={{
                      background: getSlideBackground(s),
                    }}
                  >
                    <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-slate-950/80 text-white/90 backdrop-blur-xs border border-white/10 shadow">
                      #{idx + 1}
                    </span>
                    {isCur && (
                      <div className="absolute top-1.5 right-1.5 w-4 h-4 rounded-full bg-indigo-600 text-white flex items-center justify-center text-[9px] font-bold shadow">
                        <Check className="w-2.5 h-2.5" />
                      </div>
                    )}
                  </div>

                  {/* Title & Micro Details */}
                  <div className="flex items-center justify-between gap-1 w-full">
                    <span className="text-xs font-bold text-slate-100 truncate group-hover:text-indigo-400 transition-colors">
                      {s.title}
                    </span>
                    <div className="flex items-center gap-1 shrink-0">
                      {slideDoodles?.[s.id] && slideDoodles[s.id].length > 0 && (
                        <span title={t('presenter.hasDoodles') || 'Memiliki coretan pena'} className="text-rose-400">
                          <Pen className="w-2.5 h-2.5" />
                        </span>
                      )}
                      {s.notes && s.notes.trim() && (
                        <span title="Memiliki catatan pembicara" className="text-amber-400">
                          <FileText className="w-3 h-3" />
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-[9px] text-slate-500 font-mono mt-1">
                    <span>{s.presetName || "16:9"}</span>
                    <span>{s.elements.length} elemen</span>
                  </div>
                </button>
              );
            })}
          </div>
        ) : (
          <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
            {filteredNavSlides.map(({ slide: s, originalIndex: idx }) => {
              const isCur = idx === currentIndex;
              return (
                <button
                  key={s.id}
                  onClick={() => {
                    goToSlide(idx);
                    setShowSlideNavigator(false);
                  }}
                  className={`flex flex-col items-start p-2 rounded-xl border text-left shrink-0 transition-all w-36 ${
                    isCur
                      ? "bg-indigo-600/25 border-indigo-500 ring-2 ring-indigo-500/40 text-white"
                      : "bg-slate-950/70 border-slate-800 text-slate-300 hover:border-slate-700 hover:bg-slate-800/80"
                  }`}
                >
                  <div className="flex items-center justify-between w-full mb-1">
                    <span
                      className={`text-[10px] font-mono font-bold px-1.5 py-0.2 rounded ${
                        isCur ? "bg-indigo-500 text-white" : "bg-slate-800 text-slate-400"
                      }`}
                    >
                      {idx + 1}
                    </span>
                    {s.notes && s.notes.trim() && (
                      <span className="text-[9px] text-amber-400 font-mono">📝 Notes</span>
                    )}
                  </div>
                  <span className="text-xs font-semibold truncate w-full">{s.title}</span>
                  <span className="text-[10px] text-slate-500">{s.elements.length} elemen</span>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
