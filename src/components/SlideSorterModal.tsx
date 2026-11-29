import React, { useState, useEffect, useMemo } from 'react';
import { Slide, SlideTransitionIn, SlideTransitionOut } from '../types';
import { ElementRenderer } from './ElementRenderer';
import { getSlideBackground } from '../utils/slideStyle';
import {
  resolveSlideTransitions,
  TRANSITION_IN_OPTIONS,
  TRANSITION_OUT_OPTIONS,
} from '../utils/slideTransitionUtils';
import {
  LayoutGrid,
  X,
  Plus,
  Copy,
  Trash2,
  ChevronLeft,
  ChevronRight,
  FileText,
  Search,
  Sparkles,
  Layers,
  ArrowUpDown,
  Clock,
  Check,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { useDialog } from './dialogs/DialogProvider';
import { useTheme } from '../theme/ThemeContext';
import { useTranslation } from '../i18n/PolyglotContext';

const SORTER_PRESET_PACKS = [
  {
    id: 'fade-pack',
    name: 'Fade Elegan (In + Out)',
    icon: '✦',
    in: 'fade' as SlideTransitionIn,
    out: 'fade-out' as SlideTransitionOut,
    desc: 'Transisi paling halus & profesional',
  },
  {
    id: 'slide-pack',
    name: 'Geser Horisontal (Slide L/R)',
    icon: '↔',
    in: 'slide-left' as SlideTransitionIn,
    out: 'slide-left-out' as SlideTransitionOut,
    desc: 'Geser mulus bergaya presentasi modern',
  },
  {
    id: 'zoom-pack',
    name: 'Zoom Sinematik (In + Out)',
    icon: '🔍',
    in: 'zoom' as SlideTransitionIn,
    out: 'zoom-out' as SlideTransitionOut,
    desc: 'Perbesar masuk lalu menyusut keluar',
  },
  {
    id: 'cube-pack',
    name: '3D Flip Cube (In + Out)',
    icon: '🧊',
    in: 'flip-cube' as SlideTransitionIn,
    out: 'flip-cube-out' as SlideTransitionOut,
    desc: 'Efek putar 3D dinamis kubus',
  },
  {
    id: 'blur-pack',
    name: 'Cinematic Focus Blur',
    icon: '🎬',
    in: 'blur-fade' as SlideTransitionIn,
    out: 'blur-fade-out' as SlideTransitionOut,
    desc: 'Fokus dari buram lalu memudar',
  },
  {
    id: 'cut-pack',
    name: 'Hapus Semua (Instan Cut)',
    icon: '✕',
    in: 'none' as SlideTransitionIn,
    out: 'none' as SlideTransitionOut,
    desc: 'Ganti slide langsung tanpa animasi',
  },
];

interface SlideSorterModalProps {
  isOpen: boolean;
  slides: Slide[];
  activeSlideId: string;
  onClose: () => void;
  onSelectSlide: (slideId: string) => void;
  onAddSlide: () => void;
  onDuplicateSlide: (slideId: string) => void;
  onDeleteSlide: (slideId: string) => void;
  onDeleteMultipleSlides?: (slideIds: string[]) => void;
  onDuplicateMultipleSlides?: (slideIds: string[]) => void;
  onReorderSlide: (slideId: string, direction: 'left' | 'right' | 'start' | 'end') => void;
  onMoveSlideToIndex?: (slideId: string, targetIndex: number) => void;
  onUpdateSlideTitle: (slideId: string, title: string) => void;
  onReverseSlides?: () => void;
  onBatchUpdateTransitions?: (transition: Slide['transition']) => void;
  onBatchUpdateTransitionsForSlides?: (slideIds: string[], transition: Slide['transition'] | Partial<Slide>) => void;
  onUpdateSlideTransition?: (slideId: string, transitionIn: SlideTransitionIn) => void;
  onUpdateSlideFullTransition?: (
    slideId: string,
    updates: Partial<Slide>,
    applyToAll?: boolean,
  ) => void;
}

export const SlideSorterModal: React.FC<SlideSorterModalProps> = ({
  isOpen,
  slides,
  activeSlideId,
  onClose,
  onSelectSlide,
  onAddSlide,
  onDuplicateSlide,
  onDeleteSlide,
  onDeleteMultipleSlides,
  onDuplicateMultipleSlides,
  onReorderSlide,
  onMoveSlideToIndex,
  onUpdateSlideTitle,
  onReverseSlides,
  onBatchUpdateTransitions,
  onBatchUpdateTransitionsForSlides,
  onUpdateSlideTransition,
  onUpdateSlideFullTransition,
}) => {
  const { confirm } = useDialog();
  const { isDark } = useTheme();
  const { t } = useTranslation();

  const [search, setSearch] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'notes' | 'wallpaper'>('all');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [tempTitle, setTempTitle] = useState('');
  const [draggedSlideId, setDraggedSlideId] = useState<string | null>(null);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);
  const [density, setDensity] = useState<'large' | 'normal' | 'compact'>('normal');
  const [transitionTab, setTransitionTab] = useState<'in' | 'out' | 'preset'>('in');
  const [applyToAllTransitions, setApplyToAllTransitions] = useState(false);
  const [transitionPickerSlideId, setTransitionPickerSlideId] = useState<string | null>(null);
  const [selectedSlideIds, setSelectedSlideIds] = useState<string[]>([activeSlideId]);

  useEffect(() => {
    if (isOpen) {
      setSelectedSlideIds([activeSlideId]);
    }
  }, [isOpen]);

  const filteredSlides = useMemo(() => {
    return slides.filter(s => {
      const matchesSearch =
        s.title.toLowerCase().includes(search.toLowerCase()) ||
        s.elements.some(el => (el.name || el.content || '').toLowerCase().includes(search.toLowerCase())) ||
        (s.notes || '').toLowerCase().includes(search.toLowerCase());
      if (!matchesSearch) return false;
      if (filterType === 'notes') return Boolean(s.notes && s.notes.trim().length > 0);
      if (filterType === 'wallpaper') return Boolean(s.wallpaper);
      return true;
    });
  }, [slides, search, filterType]);

  const handleDeleteSelected = async () => {
    const toDelete = selectedSlideIds.filter(id => slides.some(s => s.id === id));
    if (toDelete.length === 0) return;
    if (slides.length - toDelete.length < 1) {
      return;
    }
    const ok = await confirm({
      title: t('slideSorter.batchDeleteTitle') || 'Hapus Slide Terpilih',
      message: t('slideSorter.batchDeleteMsg', { count: toDelete.length }),
      variant: 'danger',
      confirmText: t('common.delete') || 'Hapus',
    });
    if (ok) {
      if (onDeleteMultipleSlides) {
        onDeleteMultipleSlides(toDelete);
      } else {
        toDelete.forEach(id => onDeleteSlide(id));
      }
      setSelectedSlideIds([activeSlideId]);
    }
  };

  const handleDuplicateSelected = () => {
    const toDuplicate = selectedSlideIds.filter(id => slides.some(s => s.id === id));
    if (toDuplicate.length === 0) return;
    if (onDuplicateMultipleSlides) {
      onDuplicateMultipleSlides(toDuplicate);
    } else {
      toDuplicate.forEach(id => onDuplicateSlide(id));
    }
  };

  // Presentation Time Estimator: ~1.5 min per slide + ~130 words per minute for notes
  const presentationStats = useMemo(() => {
    let totalNotesWords = 0;
    slides.forEach((s) => {
      if (s.notes) {
        totalNotesWords += s.notes.trim().split(/\s+/).filter(Boolean).length;
      }
    });
    const estFromSlidesMin = Math.round(slides.length * 1.5);
    const estFromNotesMin = totalNotesWords > 0 ? Math.ceil(totalNotesWords / 130) : 0;
    const estMinutes = Math.max(estFromSlidesMin, estFromNotesMin);
    return { totalNotesWords, estMinutes };
  }, [slides]);

  // Close quick transition popover on global outside click
  useEffect(() => {
    const handleGlobalClick = () => setTransitionPickerSlideId(null);
    if (transitionPickerSlideId) {
      window.addEventListener('click', handleGlobalClick);
    }
    return () => window.removeEventListener('click', handleGlobalClick);
  }, [transitionPickerSlideId]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (editingId) return;
      if ((e.target as HTMLElement)?.tagName === 'INPUT' || (e.target as HTMLElement)?.tagName === 'TEXTAREA') return;

      if (e.key === 'Escape') {
        if (selectedSlideIds.length > 1) {
          e.preventDefault();
          setSelectedSlideIds([activeSlideId]);
          return;
        }
        onClose();
        return;
      }

      // Ctrl+A / Cmd+A: Pilih semua slide
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'a') {
        e.preventDefault();
        setSelectedSlideIds(filteredSlides.map(s => s.id));
        return;
      }

      // F2: Mulai edit nama judul slide aktif
      if (e.key === 'F2') {
        const curSlide = slides.find(s => s.id === activeSlideId);
        if (curSlide) {
          e.preventDefault();
          setEditingId(curSlide.id);
          setTempTitle(curSlide.title);
        }
        return;
      }

      // Alt+Arrow / Ctrl+Shift+Arrow: Reorder slide aktif
      if ((e.altKey || (e.ctrlKey && e.shiftKey)) && e.key === 'ArrowLeft') {
        const curIdx = slides.findIndex(s => s.id === activeSlideId);
        if (curIdx > 0) {
          e.preventDefault();
          onReorderSlide(activeSlideId, 'left');
        }
        return;
      }
      if ((e.altKey || (e.ctrlKey && e.shiftKey)) && e.key === 'ArrowRight') {
        const curIdx = slides.findIndex(s => s.id === activeSlideId);
        if (curIdx < slides.length - 1) {
          e.preventDefault();
          onReorderSlide(activeSlideId, 'right');
        }
        return;
      }

      // Ctrl+D / Cmd+D: duplikasi slide aktif atau semua terpilih
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'd') {
        e.preventDefault();
        if (selectedSlideIds.length > 1) {
          handleDuplicateSelected();
        } else {
          onDuplicateSlide(activeSlideId);
        }
        return;
      }

      // Del / Backspace: hapus slide aktif atau semua terpilih
      if (e.key === 'Delete' || e.key === 'Backspace') {
        if (slides.length > 1) {
          e.preventDefault();
          if (selectedSlideIds.length > 1) {
            handleDeleteSelected();
          } else {
            onDeleteSlide(activeSlideId);
          }
        }
        return;
      }

      // Navigasi panah
      if (e.key === 'ArrowLeft') {
        const curIdx = slides.findIndex(s => s.id === activeSlideId);
        if (curIdx > 0) {
          e.preventDefault();
          onSelectSlide(slides[curIdx - 1].id);
        }
      } else if (e.key === 'ArrowRight') {
        const curIdx = slides.findIndex(s => s.id === activeSlideId);
        if (curIdx < slides.length - 1) {
          e.preventDefault();
          onSelectSlide(slides[curIdx + 1].id);
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    isOpen,
    onClose,
    editingId,
    activeSlideId,
    slides,
    selectedSlideIds,
    filteredSlides,
    onDuplicateSlide,
    onDeleteSlide,
    onSelectSlide,
    onReorderSlide,
    handleDuplicateSelected,
    handleDeleteSelected,
  ]);

  if (!isOpen) return null;

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col select-none animate-in fade-in-50 duration-150 backdrop-blur-xl ${
        isDark ? 'bg-slate-950/95 text-slate-100' : 'bg-slate-50/95 text-slate-800'
      }`}
    >
      {/* Top Header */}
      <header
        className={`border-b shrink-0 transition-colors ${
          isDark
            ? 'bg-slate-900/90 border-slate-800'
            : 'bg-white/95 border-slate-200 shadow-xs'
        }`}
      >
        {/* Row 1: Brand / Title + Primary Action & Close */}
        <div className="px-4 sm:px-6 py-3 flex items-center justify-between gap-4 border-b border-inherit">
          <div className="flex items-center gap-3 min-w-0">
            <div
              className={`p-2 rounded-xl shrink-0 transition-colors ${
                isDark ? 'bg-indigo-500/15 text-indigo-400' : 'bg-indigo-50 text-indigo-600'
              }`}
            >
              <LayoutGrid className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h2
                  className={`text-sm sm:text-base font-bold truncate ${
                    isDark ? 'text-white' : 'text-slate-900'
                  }`}
                >
                  {t('slideSorter.title')}
                </h2>
                <span className="px-2 py-0.5 rounded-full bg-indigo-500/15 text-indigo-400 dark:text-indigo-300 font-mono text-[10px] font-bold border border-indigo-500/30 shrink-0">
                  {t('slideSorter.slideCount', { count: slides.length })}
                </span>
                <span
                  title={t('slideSorter.statsTooltip', {
                    minutes: presentationStats.estMinutes,
                    slides: slides.length,
                    words: presentationStats.totalNotesWords,
                  })}
                  className="px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 font-mono text-[10px] font-bold border border-emerald-500/30 shrink-0 flex items-center gap-1"
                >
                  <Clock className="w-3 h-3 text-emerald-500" />
                  <span>~{presentationStats.estMinutes} {t('slideSorter.minutesUnit')}</span>
                </span>
              </div>
              <p
                className={`text-[11px] truncate hidden md:block ${
                  isDark ? 'text-slate-400' : 'text-slate-500'
                }`}
              >
                {t('slideSorter.subtitle')}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {/* Quick Add Slide */}
            <button
              onClick={() => {
                onAddSlide();
                confetti({ particleCount: 30, spread: 50, origin: { y: 0.15 } });
              }}
              className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all shadow-sm active:scale-95"
            >
              <Plus className="w-4 h-4" />
              <span className="hidden sm:inline">{t('slideSorter.newSlide')}</span>
            </button>

            {/* Close Button */}
            <button
              onClick={onClose}
              title={t('common.close') || 'Tutup'}
              className={`p-1.5 rounded-xl transition-colors ${
                isDark
                  ? 'hover:bg-slate-800 text-slate-400 hover:text-white'
                  : 'hover:bg-slate-100 text-slate-500 hover:text-slate-900'
              }`}
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Row 2: Search, Filters, View Modes & Bulk Actions */}
        <div className="px-4 sm:px-6 py-2.5 flex items-center justify-between gap-3 overflow-x-auto no-scrollbar">
          {/* Left Controls: Search + Filter Tabs */}
          <div className="flex items-center gap-2.5 shrink-0">
            {/* Search Box */}
            <div className="relative">
              <Search
                className={`w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none ${
                  isDark ? 'text-slate-500' : 'text-slate-400'
                }`}
              />
              <input
                type="text"
                placeholder={t('slideSorter.searchPlaceholder')}
                value={search}
                onChange={e => setSearch(e.target.value)}
                className={`rounded-xl pl-8 pr-7 py-1.5 text-xs outline-none w-36 sm:w-48 focus:w-56 transition-all font-medium border ${
                  isDark
                    ? 'bg-slate-950 border-slate-800 text-slate-200 placeholder:text-slate-500 focus:border-indigo-500'
                    : 'bg-slate-100 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-indigo-500 shadow-inner'
                }`}
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch('')}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-white"
                >
                  <X className="w-3 h-3" />
                </button>
              )}
            </div>

            {/* Quick Filters (All / Notes / Photo) */}
            <div
              className={`flex items-center rounded-xl p-0.5 gap-0.5 border ${
                isDark ? 'bg-slate-950 border-slate-800' : 'bg-slate-100 border-slate-200'
              }`}
            >
              {[
                { id: 'all', label: t('slideSorter.filterAll'), count: slides.length },
                {
                  id: 'notes',
                  label: t('slideSorter.filterNotes'),
                  count: slides.filter(s => s.notes?.trim()).length,
                },
                {
                  id: 'wallpaper',
                  label: t('slideSorter.filterWallpaper'),
                  count: slides.filter(s => s.wallpaper).length,
                },
              ].map(f => (
                <button
                  key={f.id}
                  onClick={() => setFilterType(f.id as any)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-all flex items-center gap-1.5 ${
                    filterType === f.id
                      ? 'bg-indigo-600 text-white shadow-xs'
                      : isDark
                      ? 'text-slate-400 hover:text-slate-200'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <span>{f.label}</span>
                  <span
                    className={`text-[10px] px-1 rounded-full ${
                      filterType === f.id
                        ? 'bg-indigo-700 text-white'
                        : isDark
                        ? 'bg-slate-800 text-slate-400'
                        : 'bg-slate-200 text-slate-600'
                    }`}
                  >
                    {f.count}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Right Controls: Density Switcher & Bulk Operations */}
          <div className="flex items-center gap-2 shrink-0">
            {/* Density Grid Switcher */}
            <div
              className={`hidden sm:flex items-center rounded-xl p-0.5 gap-0.5 border ${
                isDark ? 'bg-slate-950 border-slate-800' : 'bg-slate-100 border-slate-200'
              }`}
            >
              {[
                {
                  id: 'large',
                  label: t('slideSorter.densityLarge'),
                  title: t('slideSorter.densityLargeTitle'),
                },
                {
                  id: 'normal',
                  label: t('slideSorter.densityNormal'),
                  title: t('slideSorter.densityNormalTitle'),
                },
                {
                  id: 'compact',
                  label: t('slideSorter.densityCompact'),
                  title: t('slideSorter.densityCompactTitle'),
                },
              ].map(d => (
                <button
                  key={d.id}
                  onClick={() => setDensity(d.id as any)}
                  title={d.title}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-all ${
                    density === d.id
                      ? 'bg-indigo-600 text-white shadow-xs'
                      : isDark
                      ? 'text-slate-400 hover:text-slate-200'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {d.label}
                </button>
              ))}
            </div>

            {/* Batch Slide Transitions */}
            {onBatchUpdateTransitions && (
              <div
                className={`flex items-center gap-1.5 rounded-xl px-2 py-1 border transition-colors ${
                  isDark
                    ? 'bg-slate-950 border-slate-800 text-slate-300'
                    : 'bg-slate-100 border-slate-200 text-slate-700'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                <select
                  onChange={e => {
                    const val = e.target.value as any;
                    if (val) {
                      onBatchUpdateTransitions(val);
                      confetti({ particleCount: 25, spread: 45, origin: { y: 0.15 } });
                    }
                  }}
                  defaultValue=""
                  className="bg-transparent text-xs outline-none cursor-pointer font-medium max-w-[150px] sm:max-w-[180px] truncate"
                  title={t('slideSorter.batchTransitions')}
                >
                  <option value="" disabled className={isDark ? 'bg-slate-900 text-slate-400' : 'bg-white text-slate-500'}>
                    {t('slideSorter.batchTransitions')}
                  </option>
                  <option value="fade" className={isDark ? 'bg-slate-900 text-white' : 'bg-white text-slate-800'}>
                    {t('slideSorter.transitionFade')}
                  </option>
                  <option value="slide" className={isDark ? 'bg-slate-900 text-white' : 'bg-white text-slate-800'}>
                    {t('slideSorter.transitionSlide')}
                  </option>
                  <option value="slide-vertical" className={isDark ? 'bg-slate-900 text-white' : 'bg-white text-slate-800'}>
                    {t('slideSorter.transitionSlideVertical')}
                  </option>
                  <option value="zoom" className={isDark ? 'bg-slate-900 text-white' : 'bg-white text-slate-800'}>
                    {t('slideSorter.transitionZoom')}
                  </option>
                  <option value="flip-cube" className={isDark ? 'bg-slate-900 text-white' : 'bg-white text-slate-800'}>
                    {t('slideSorter.transitionFlip')}
                  </option>
                  <option value="blur-fade" className={isDark ? 'bg-slate-900 text-white' : 'bg-white text-slate-800'}>
                    {t('slideSorter.transitionBlur')}
                  </option>
                  <option value="none" className={isDark ? 'bg-slate-900 text-white' : 'bg-white text-slate-800'}>
                    {t('slideSorter.transitionNone')}
                  </option>
                </select>
              </div>
            )}

            {/* Reverse Slide Order Button */}
            {onReverseSlides && slides.length > 1 && (
              <button
                onClick={async () => {
                  const confirmed = await confirm({
                    title: t('slideSorter.reverseOrderConfirmTitle'),
                    message: t('slideSorter.reverseOrderConfirmMsg'),
                    variant: 'warning',
                    confirmText: t('slideSorter.reverseOrder'),
                  });
                  if (confirmed) {
                    onReverseSlides();
                    confetti({ particleCount: 30, spread: 60, origin: { y: 0.15 } });
                  }
                }}
                title={t('slideSorter.reverseOrderConfirmTitle')}
                className={`px-2.5 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 border transition-all ${
                  isDark
                    ? 'bg-slate-950 border-slate-800 text-slate-300 hover:text-white hover:bg-slate-800'
                    : 'bg-slate-100 border-slate-200 text-slate-700 hover:text-slate-900 hover:bg-slate-200/80'
                }`}
              >
                <ArrowUpDown className="w-3.5 h-3.5 text-indigo-400" />
                <span className="hidden md:inline">{t('slideSorter.reverseOrder')}</span>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Grid Canvas Area */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 md:p-8">
        {filteredSlides.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center p-8">
            <div
              className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-3 ${
                isDark ? 'bg-slate-900 text-slate-500' : 'bg-slate-200 text-slate-400'
              }`}
            >
              <Search className="w-7 h-7" />
            </div>
            <p className={`text-sm font-semibold mb-1 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
              {t('slideSorter.noResults', { query: search })}
            </p>
            <button
              onClick={() => {
                setSearch('');
                setFilterType('all');
              }}
              className="mt-3 px-3.5 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-semibold transition-colors"
            >
              {t('common.reset') || 'Reset Filter'}
            </button>
          </div>
        ) : (
          <div
            className={`max-w-7xl mx-auto grid ${
              density === 'large'
                ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'
                : density === 'compact'
                ? 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-3.5'
                : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5'
            }`}
          >
            {filteredSlides.map((slide) => {
              const originalIndex = slides.findIndex(s => s.id === slide.id);
              const targetActiveIndex = slides.findIndex(s => s.id === activeSlideId);
              const isActive = originalIndex === (targetActiveIndex !== -1 ? targetActiveIndex : 0);
              const isSelected = selectedSlideIds.includes(slide.id);
              const scale =
                (density === 'large' ? 340 : density === 'compact' ? 170 : 260) /
                (slide.width || 1920);

              return (
                <div
                  key={slide.id}
                  draggable={!editingId}
                  onDragStart={e => {
                    e.dataTransfer.setData('text/plain', slide.id);
                    setDraggedSlideId(slide.id);
                  }}
                  onDragEnd={() => {
                    setDraggedSlideId(null);
                    setDragOverIndex(null);
                  }}
                  onDragOver={e => {
                    e.preventDefault();
                    if (dragOverIndex !== originalIndex) {
                      setDragOverIndex(originalIndex);
                    }
                  }}
                  onDragLeave={() => {
                    if (dragOverIndex === originalIndex) {
                      setDragOverIndex(null);
                    }
                  }}
                  onDrop={e => {
                    e.preventDefault();
                    const sourceId = e.dataTransfer.getData('text/plain') || draggedSlideId;
                    if (sourceId && onMoveSlideToIndex && sourceId !== slide.id) {
                      onMoveSlideToIndex(sourceId, originalIndex);
                    }
                    setDraggedSlideId(null);
                    setDragOverIndex(null);
                  }}
                  onClick={(e) => {
                    if (e.ctrlKey || e.metaKey) {
                      e.stopPropagation();
                      setSelectedSlideIds(prev => {
                        if (prev.includes(slide.id)) {
                          const next = prev.filter(id => id !== slide.id);
                          return next.length > 0 ? next : [slide.id];
                        }
                        return [...prev, slide.id];
                      });
                      onSelectSlide(slide.id);
                      return;
                    }
                    if (e.shiftKey) {
                      e.stopPropagation();
                      const lastId = selectedSlideIds[selectedSlideIds.length - 1] || activeSlideId;
                      const lastIdx = filteredSlides.findIndex(s => s.id === lastId);
                      const currIdx = filteredSlides.findIndex(s => s.id === slide.id);
                      if (lastIdx !== -1 && currIdx !== -1) {
                        const start = Math.min(lastIdx, currIdx);
                        const end = Math.max(lastIdx, currIdx);
                        const rangeIds = filteredSlides.slice(start, end + 1).map(s => s.id);
                        setSelectedSlideIds(Array.from(new Set([...selectedSlideIds, ...rangeIds])));
                      } else {
                        setSelectedSlideIds([slide.id]);
                      }
                      onSelectSlide(slide.id);
                      return;
                    }
                    if (selectedSlideIds.length > 1) {
                      setSelectedSlideIds([slide.id]);
                      onSelectSlide(slide.id);
                      return;
                    }
                    onSelectSlide(slide.id);
                    onClose();
                  }}
                  className={`group relative rounded-2xl border transition-all cursor-grab active:cursor-grabbing flex flex-col justify-between p-3 sm:p-3.5 ${
                    dragOverIndex === originalIndex && draggedSlideId !== slide.id
                      ? 'border-indigo-500 ring-4 ring-indigo-500/30 scale-[1.02] shadow-xl'
                      : isSelected
                      ? 'border-indigo-500 ring-2 ring-indigo-500/50 shadow-md shadow-indigo-500/20 bg-indigo-50/20 dark:bg-indigo-950/25'
                      : isActive
                      ? 'border-indigo-500 ring-2 ring-indigo-500/40 shadow-md shadow-indigo-500/10'
                      : isDark
                      ? 'border-slate-800 hover:border-slate-700 bg-slate-900/90 hover:bg-slate-900 shadow-md'
                      : 'border-slate-200 hover:border-indigo-300 bg-white shadow-sm hover:shadow-md'
                  } ${isDark ? 'bg-slate-900/90' : 'bg-white'}`}
                >
                  {/* Header: Slide Number & Editable Title */}
                  <div className="flex items-center justify-between mb-2.5 gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedSlideIds(prev => {
                            if (prev.includes(slide.id)) {
                              const next = prev.filter(id => id !== slide.id);
                              return next.length > 0 ? next : [slide.id];
                            }
                            return [...prev, slide.id];
                          });
                          onSelectSlide(slide.id);
                        }}
                        title={isSelected ? 'Batalkan pilihan slide' : 'Pilih slide'}
                        className={`w-5 h-5 rounded-md flex items-center justify-center transition-all shrink-0 ${
                          isSelected
                            ? 'bg-indigo-600 text-white shadow-xs'
                            : isDark
                            ? 'border border-slate-700 hover:border-indigo-400 bg-slate-800/80 text-transparent hover:text-slate-400 opacity-60 hover:opacity-100 group-hover:opacity-100'
                            : 'border border-slate-300 hover:border-indigo-400 bg-white text-transparent hover:text-slate-400 opacity-60 hover:opacity-100 group-hover:opacity-100'
                        }`}
                      >
                        <Check className={`w-3.5 h-3.5 ${isSelected ? 'opacity-100' : 'opacity-0 hover:opacity-100'}`} />
                      </button>

                      <span
                        className={`text-xs font-mono font-bold px-2 py-0.5 rounded-lg border shrink-0 ${
                          isActive
                            ? 'bg-indigo-600 text-white border-indigo-400'
                            : isDark
                            ? 'bg-slate-800 text-slate-300 border-slate-700'
                            : 'bg-slate-100 text-slate-700 border-slate-200'
                        }`}
                      >
                        {originalIndex + 1}
                      </span>
                      {editingId === slide.id ? (
                        <input
                          autoFocus
                          type="text"
                          value={tempTitle}
                          onChange={e => setTempTitle(e.target.value)}
                          onBlur={() => {
                            if (tempTitle.trim()) {
                              onUpdateSlideTitle(slide.id, tempTitle.trim());
                            }
                            setEditingId(null);
                          }}
                          onKeyDown={e => {
                            e.stopPropagation();
                            if (e.key === 'Enter') {
                              if (tempTitle.trim()) {
                                onUpdateSlideTitle(slide.id, tempTitle.trim());
                              }
                              setEditingId(null);
                            } else if (e.key === 'Escape') {
                              setEditingId(null);
                            }
                          }}
                          onClick={e => e.stopPropagation()}
                          className={`text-xs font-semibold rounded px-1.5 py-0.5 outline-none w-36 border border-indigo-500 ${
                            isDark ? 'bg-slate-950 text-white' : 'bg-white text-slate-900'
                          }`}
                        />
                      ) : (
                        <span
                          onDoubleClick={e => {
                            e.stopPropagation();
                            setEditingId(slide.id);
                            setTempTitle(slide.title);
                          }}
                          title={t('slideSorter.doubleClickToEdit')}
                          className={`text-xs font-semibold truncate hover:text-indigo-500 transition-colors ${
                            isDark ? 'text-slate-200' : 'text-slate-800'
                          }`}
                        >
                          {slide.title}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0 relative">
                      {/* Interactive Transition Badge with Quick Popover */}
                      {(() => {
                        const { effectiveIn, effectiveOut } = resolveSlideTransitions(slide);
                        const hasIn = effectiveIn !== 'none';
                        const hasOut = effectiveOut !== 'none';
                        const hasBoth = hasIn && hasOut;
                        const inOpt = TRANSITION_IN_OPTIONS.find((o) => o.value === effectiveIn);
                        const outOpt = TRANSITION_OUT_OPTIONS.find((o) => o.value === effectiveOut);

                        const transInShort = hasIn
                          ? (inOpt?.label.split(' ')[0] || effectiveIn.replace('-', ' '))
                          : '—';
                        const transOutShort = hasOut
                          ? (outOpt?.label.split(' ')[0] || effectiveOut.replace('-', ' '))
                          : '—';

                        const tooltip = [
                          `Status Transisi Slide #${originalIndex + 1} (${slide.title}):`,
                          `• 📥 Masuk (In): ${hasIn ? `${inOpt?.label || effectiveIn}` : '❌ Belum Diatur (Cut)'}`,
                          `• 📤 Keluar (Out): ${hasOut ? `${outOpt?.label || effectiveOut}` : '❌ Belum Diatur (Cut)'}`,
                          hasBoth
                            ? '✓ Transisi Masuk & Keluar Lengkap'
                            : hasIn
                              ? '⚠️ Hanya Transisi Masuk aktif (Transisi Keluar belum diatur)'
                              : hasOut
                                ? '⚠️ Hanya Transisi Keluar aktif (Transisi Masuk belum diatur)'
                                : '⚠️ Slide ini belum memiliki efek transisi sama sekali (Cut Instan)',
                          '👉 Klik untuk ubah / lengkapi transisi',
                        ].join('\n');

                        return (
                          <div className="relative">
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setTransitionPickerSlideId(
                                  transitionPickerSlideId === slide.id ? null : slide.id
                                );
                              }}
                              title={tooltip}
                              className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[8.5px] font-bold transition-all cursor-pointer hover:scale-105 active:scale-95 ${
                                hasBoth
                                  ? 'bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 border border-indigo-500/30'
                                  : hasIn
                                    ? 'bg-blue-500/15 text-blue-600 dark:text-blue-400 border border-blue-500/30'
                                    : hasOut
                                      ? 'bg-purple-500/15 text-purple-600 dark:text-purple-400 border border-purple-500/30'
                                      : 'text-amber-600 dark:text-amber-400 bg-amber-500/10 border border-amber-500/25'
                              }`}
                            >
                              {hasBoth ? (
                                <>
                                  <span className="text-indigo-500">✦</span>
                                  <span>IN:{transInShort}</span>
                                  <span className="opacity-30">|</span>
                                  <span>OUT:{transOutShort}</span>
                                </>
                              ) : hasIn ? (
                                <>
                                  <span className="text-blue-500 font-extrabold">📥</span>
                                  <span>IN:{transInShort}</span>
                                  <span className="text-amber-500/80 font-normal text-[7px]" title={t('slideStrip.transitionOutNotSet')}>| OUT:—</span>
                                </>
                              ) : hasOut ? (
                                <>
                                  <span className="text-amber-500/80 font-normal text-[7px]" title={t('slideStrip.transitionInNotSet')}>IN:— |</span>
                                  <span className="text-purple-500 font-extrabold">📤</span>
                                  <span>OUT:{transOutShort}</span>
                                </>
                              ) : (
                                <>
                                  <span className="text-amber-500 font-black">○</span>
                                  <span>No Trans (In & Out: —)</span>
                                </>
                              )}
                            </button>

                            {transitionPickerSlideId === slide.id && (
                              <div
                                onClick={(e) => e.stopPropagation()}
                                className="absolute bottom-full mb-1.5 right-0 w-56 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-2xl p-2 z-50 text-left animate-in zoom-in-95 duration-100 backdrop-blur-md"
                              >
                                <div className="text-[9px] font-bold text-slate-500 pb-1 mb-1.5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
                                  <span>Atur Transisi Slide</span>
                                  <span className="font-mono">#{originalIndex + 1}</span>
                                </div>

                                {/* Tab Selector */}
                                <div className="grid grid-cols-3 gap-0.5 p-0.5 rounded-lg bg-slate-100 dark:bg-slate-800 mb-2">
                                  <button
                                    type="button"
                                    onClick={() => setTransitionTab('in')}
                                    className={`py-0.5 text-[8.5px] font-bold rounded-md transition-all ${
                                      transitionTab === 'in'
                                        ? 'bg-blue-600 text-white shadow-xs'
                                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                                    }`}
                                  >
                                    📥 In ({transInShort})
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => setTransitionTab('out')}
                                    className={`py-0.5 text-[8.5px] font-bold rounded-md transition-all ${
                                      transitionTab === 'out'
                                        ? 'bg-purple-600 text-white shadow-xs'
                                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                                    }`}
                                  >
                                    📤 Out ({transOutShort})
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => setTransitionTab('preset')}
                                    className={`py-0.5 text-[8.5px] font-bold rounded-md transition-all ${
                                      transitionTab === 'preset'
                                        ? 'bg-indigo-600 text-white shadow-xs'
                                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                                    }`}
                                  >
                                    ⚡ Paket
                                  </button>
                                </div>

                                {/* Tab 1: Transisi Masuk (In) */}
                                {transitionTab === 'in' && (
                                  <div className="space-y-0.5 max-h-40 overflow-y-auto pr-0.5">
                                    {TRANSITION_IN_OPTIONS.map((opt) => {
                                      const isSelected = effectiveIn === opt.value;
                                      return (
                                        <button
                                          key={opt.value}
                                          type="button"
                                          onClick={() => {
                                            if (onUpdateSlideFullTransition) {
                                              onUpdateSlideFullTransition(
                                                slide.id,
                                                { transition: opt.value, transitionIn: opt.value },
                                                applyToAllTransitions
                                              );
                                            } else if (onUpdateSlideTransition) {
                                              onUpdateSlideTransition(slide.id, opt.value);
                                            }
                                          }}
                                          className={`w-full flex items-center justify-between px-2 py-1 rounded-md text-[10px] font-medium transition-colors ${
                                            isSelected
                                              ? 'bg-blue-600 text-white font-semibold'
                                              : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                                          }`}
                                        >
                                          <span className="truncate">{opt.label}</span>
                                          {isSelected && <Check className="w-3 h-3 text-white shrink-0 ml-1" />}
                                        </button>
                                      );
                                    })}
                                  </div>
                                )}

                                {/* Tab 2: Transisi Keluar (Out) */}
                                {transitionTab === 'out' && (
                                  <div className="space-y-0.5 max-h-40 overflow-y-auto pr-0.5">
                                    {TRANSITION_OUT_OPTIONS.map((opt) => {
                                      const isSelected = effectiveOut === opt.value;
                                      return (
                                        <button
                                          key={opt.value}
                                          type="button"
                                          onClick={() => {
                                            if (onUpdateSlideFullTransition) {
                                              onUpdateSlideFullTransition(
                                                slide.id,
                                                { transitionOut: opt.value },
                                                applyToAllTransitions
                                              );
                                            }
                                          }}
                                          className={`w-full flex items-center justify-between px-2 py-1 rounded-md text-[10px] font-medium transition-colors ${
                                            isSelected
                                              ? 'bg-purple-600 text-white font-semibold'
                                              : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                                          }`}
                                        >
                                          <span className="truncate">{opt.label}</span>
                                          {isSelected && <Check className="w-3 h-3 text-white shrink-0 ml-1" />}
                                        </button>
                                      );
                                    })}
                                  </div>
                                )}

                                {/* Tab 3: Paket Preset Lengkap */}
                                {transitionTab === 'preset' && (
                                  <div className="space-y-1 max-h-40 overflow-y-auto pr-0.5">
                                    {SORTER_PRESET_PACKS.map((pack) => {
                                      const isMatch = effectiveIn === pack.in && effectiveOut === pack.out;
                                      return (
                                        <button
                                          key={pack.id}
                                          type="button"
                                          onClick={() => {
                                            if (onUpdateSlideFullTransition) {
                                              onUpdateSlideFullTransition(
                                                slide.id,
                                                {
                                                  transition: pack.in,
                                                  transitionIn: pack.in,
                                                  transitionOut: pack.out,
                                                },
                                                applyToAllTransitions
                                              );
                                            } else if (onUpdateSlideTransition) {
                                              onUpdateSlideTransition(slide.id, pack.in);
                                            }
                                          }}
                                          className={`w-full text-left p-1.5 rounded-lg border transition-all ${
                                            isMatch
                                              ? 'bg-indigo-50 dark:bg-indigo-950/40 border-indigo-500/50 text-indigo-700 dark:text-indigo-300 font-semibold'
                                              : 'bg-slate-50/50 dark:bg-slate-800/40 border-slate-200/60 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-700'
                                          }`}
                                        >
                                          <div className="flex items-center justify-between text-[9.5px]">
                                            <span className="flex items-center gap-1 font-bold">
                                              <span>{pack.icon}</span>
                                              <span>{pack.name}</span>
                                            </span>
                                            {isMatch && <Check className="w-3 h-3 text-indigo-600 dark:text-indigo-400" />}
                                          </div>
                                          <p className="text-[7.5px] text-slate-500 dark:text-slate-400 mt-0.5">
                                            {pack.desc}
                                          </p>
                                        </button>
                                      );
                                    })}
                                  </div>
                                )}

                                {/* Footer: Apply to All Toggle & Close */}
                                <div className="mt-2 pt-1.5 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                                  <label className="flex items-center gap-1 text-[8.5px] font-medium text-slate-600 dark:text-slate-400 cursor-pointer select-none">
                                    <input
                                      type="checkbox"
                                      checked={applyToAllTransitions}
                                      onChange={(e) => setApplyToAllTransitions(e.target.checked)}
                                      className="w-3 h-3 rounded accent-indigo-600 text-indigo-600 cursor-pointer"
                                    />
                                    <span>Terapkan Semua</span>
                                  </label>
                                  <button
                                    type="button"
                                    onClick={() => setTransitionPickerSlideId(null)}
                                    className="px-2 py-0.5 rounded bg-indigo-600 hover:bg-indigo-500 text-white text-[8.5px] font-bold transition-all"
                                  >
                                    Tutup
                                  </button>
                                </div>
                              </div>
                            )}
                          </div>
                        );
                      })()}
                      {slide.notes && slide.notes.trim() ? (
                        <span
                          title={t('slideSorter.hasNotesTooltip', { notes: slide.notes.slice(0, 60) })}
                          className="text-amber-400 p-0.5 hover:scale-110 transition-transform"
                        >
                          <FileText className="w-3.5 h-3.5" />
                        </span>
                      ) : null}
                      {slide.wallpaper ? (
                        <span
                          title={t('slideSorter.hasWallpaperTooltip')}
                          className="text-cyan-400 p-0.5 hover:scale-110 transition-transform"
                        >
                          <Sparkles className="w-3.5 h-3.5" />
                        </span>
                      ) : null}
                      {slide.notes && slide.notes.trim().length > 0 && (
                        <span
                          title={`Catatan Pembicara:\n${slide.notes.slice(0, 150)}${slide.notes.length > 150 ? '...' : ''}`}
                          className="text-[9px] font-mono flex items-center gap-1 px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20"
                        >
                          <FileText className="w-2.5 h-2.5" />
                          <span>Notes</span>
                        </span>
                      )}
                      <span
                        title={t('slideSorter.elementsCount', { count: slide.elements.length })}
                        className={`text-[10px] font-mono flex items-center gap-0.5 ${
                          isDark ? 'text-slate-500' : 'text-slate-400'
                        }`}
                      >
                        <Layers className="w-3 h-3" />
                        <span>{slide.elements.length}</span>
                      </span>
                    </div>
                  </div>

                  {/* Scaled Visual Thumbnail Preview (16:9 Frame) */}
                  <div
                    className={`relative w-full aspect-video rounded-xl overflow-hidden border mb-2.5 pointer-events-none df-export-static ${
                      isDark ? 'border-slate-800/80 bg-slate-950' : 'border-slate-200 bg-slate-100'
                    }`}
                    style={{
                      background: getSlideBackground(slide),
                    }}
                  >
                    <div
                      style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: `${slide.width}px`,
                        height: `${slide.height}px`,
                        transform: `scale(${scale})`,
                        transformOrigin: 'top left',
                      }}
                    >
                      {slide.wallpaperBlur && slide.wallpaperBlur > 0 && (
                        <div
                          style={{
                            position: 'absolute',
                            inset: 0,
                            backdropFilter: `blur(${slide.wallpaperBlur}px)`,
                            WebkitBackdropFilter: `blur(${slide.wallpaperBlur}px)`,
                            pointerEvents: 'none',
                          }}
                        />
                      )}
                      {slide.elements.map(el => {
                        if (el.hidden) return null;
                        return (
                          <div
                            key={el.id}
                            style={{
                              position: 'absolute',
                              left: `${el.x}px`,
                              top: `${el.y}px`,
                              width: `${el.width}px`,
                              height: `${el.height}px`,
                              zIndex: el.zIndex,
                              transform: [
                                el.rotation ? `rotate(${el.rotation}deg)` : '',
                                el.flipX ? 'scaleX(-1)' : '',
                                el.flipY ? 'scaleY(-1)' : '',
                              ]
                                .filter(Boolean)
                                .join(' ') || undefined,
                              opacity: el.opacity !== undefined ? el.opacity : 1,
                            }}
                          >
                            <ElementRenderer element={el} isSelected={false} isThumbnail={true} />
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Footer Actions: Clean Order Arrows, Duplicate, Delete */}
                  <div
                    className={`flex items-center justify-between pt-2 border-t ${
                      isDark ? 'border-slate-800/80' : 'border-slate-100'
                    }`}
                  >
                    <div className="flex items-center gap-1">
                      {originalIndex > 0 ? (
                        <button
                          onClick={e => {
                            e.stopPropagation();
                            onReorderSlide(slide.id, 'left');
                          }}
                          title={t('slideSorter.moveLeft')}
                          className={`p-1 rounded-lg transition-colors ${
                            isDark
                              ? 'hover:bg-slate-800 text-slate-400 hover:text-white'
                              : 'hover:bg-slate-100 text-slate-500 hover:text-slate-900'
                          }`}
                        >
                          <ChevronLeft className="w-3.5 h-3.5" />
                        </button>
                      ) : (
                        <div className="w-6 h-6" />
                      )}

                      {originalIndex < slides.length - 1 ? (
                        <button
                          onClick={e => {
                            e.stopPropagation();
                            onReorderSlide(slide.id, 'right');
                          }}
                          title={t('slideSorter.moveRight')}
                          className={`p-1 rounded-lg transition-colors ${
                            isDark
                              ? 'hover:bg-slate-800 text-slate-400 hover:text-white'
                              : 'hover:bg-slate-100 text-slate-500 hover:text-slate-900'
                          }`}
                        >
                          <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      ) : (
                        <div className="w-6 h-6" />
                      )}
                    </div>

                    <div className="flex items-center gap-1">
                      <button
                        onClick={e => {
                          e.stopPropagation();
                          onDuplicateSlide(slide.id);
                          confetti({ particleCount: 25, spread: 40, origin: { y: 0.5 } });
                        }}
                        title={t('slideSorter.duplicateTooltip')}
                        className={`p-1.5 rounded-lg transition-colors ${
                          isDark
                            ? 'hover:bg-slate-800 text-slate-400 hover:text-indigo-300'
                            : 'hover:bg-slate-100 text-slate-500 hover:text-indigo-600'
                        }`}
                      >
                        <Copy className="w-3.5 h-3.5" />
                      </button>
                      {slides.length > 1 && (
                        <button
                          onClick={async e => {
                            e.stopPropagation();
                            const ok = await confirm({
                              title: t('slideSorter.deleteConfirmTitle'),
                              message: t('slideSorter.deleteConfirmMsg', { title: slide.title }),
                              variant: 'danger',
                              confirmText: t('slideSorter.deleteConfirmTitle'),
                            });
                            if (ok) {
                              onDeleteSlide(slide.id);
                            }
                          }}
                          title={t('slideSorter.deleteTooltip')}
                          className="p-1.5 hover:bg-rose-500/15 text-slate-400 hover:text-rose-500 rounded-lg transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Add Slide Tile Card at the end */}
            <button
              onClick={() => {
                onAddSlide();
                confetti({ particleCount: 35, spread: 50, origin: { y: 0.5 } });
              }}
              className={`rounded-2xl border-2 border-dashed min-h-[220px] flex flex-col items-center justify-center gap-3 transition-all group p-4 ${
                isDark
                  ? 'border-slate-800 hover:border-indigo-500 bg-slate-900/40 hover:bg-indigo-950/20 text-slate-400 hover:text-indigo-300'
                  : 'border-slate-300 hover:border-indigo-500 bg-white/70 hover:bg-indigo-50/50 text-slate-500 hover:text-indigo-600'
              }`}
            >
              <div
                className={`p-3 rounded-2xl transition-all group-hover:scale-110 shadow-sm ${
                  isDark
                    ? 'bg-slate-800 text-slate-300 group-hover:bg-indigo-600 group-hover:text-white'
                    : 'bg-slate-100 text-slate-600 group-hover:bg-indigo-600 group-hover:text-white'
                }`}
              >
                <Plus className="w-6 h-6" />
              </div>
              <div className="text-center">
                <div
                  className={`text-xs font-bold transition-colors ${
                    isDark
                      ? 'text-slate-300 group-hover:text-white'
                      : 'text-slate-700 group-hover:text-slate-900'
                  }`}
                >
                  {t('slideSorter.addSlideCard')}
                </div>
                <div className={`text-[10px] mt-0.5 ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
                  {t('slideSorter.addSlideDesc')}
                </div>
              </div>
            </button>
          </div>
        )}
      </div>

      {/* Floating Batch Action Toolbar */}
      {selectedSlideIds.length > 1 && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2.5 sm:gap-3 px-4 sm:px-5 py-2.5 sm:py-3 rounded-2xl shadow-2xl border backdrop-blur-md animate-in slide-in-from-bottom-4 duration-200 bg-slate-900/95 text-white border-slate-700/80 max-w-[90vw]">
          <div className="flex items-center gap-2 pr-3 border-r border-slate-700 text-xs sm:text-sm font-medium shrink-0">
            <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse" />
            <span>{t('slideSorter.selectedSlidesCount', { count: selectedSlideIds.length })}</span>
          </div>

          <button
            type="button"
            onClick={handleDuplicateSelected}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 transition-colors shrink-0"
            title={t('slideSorter.duplicateBatchTooltip') || 'Duplikasi Semua Slide Terpilih (Ctrl+D)'}
          >
            <Copy className="w-3.5 h-3.5 text-indigo-400" />
            <span>{t('slideSorter.duplicateBatch', { count: selectedSlideIds.length })}</span>
          </button>

          {onBatchUpdateTransitionsForSlides && (
            <div
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-750 border border-slate-700/80 text-xs font-semibold text-slate-200 shrink-0"
              title={t('slideSorter.batchSelectedTransitionsTitle')}
            >
              <Sparkles className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
              <select
                value=""
                onChange={e => {
                  const val = e.target.value;
                  if (!val) return;
                  if (val.startsWith('pack:')) {
                    const packId = val.replace('pack:', '');
                    const pack = SORTER_PRESET_PACKS.find(p => p.id === packId);
                    if (pack) {
                      onBatchUpdateTransitionsForSlides(selectedSlideIds, {
                        transition: pack.in as any,
                        transitionIn: pack.in,
                        transitionOut: pack.out,
                        transitionInDuration: 0.5,
                        transitionOutDuration: 0.4,
                      });
                      confetti({ particleCount: 30, spread: 55, origin: { y: 0.85 } });
                    }
                  } else {
                    onBatchUpdateTransitionsForSlides(selectedSlideIds, val as any);
                    confetti({ particleCount: 25, spread: 45, origin: { y: 0.85 } });
                  }
                }}
                className="bg-transparent text-xs text-slate-200 outline-none cursor-pointer font-medium max-w-[150px] truncate"
              >
                <option value="" disabled className="bg-slate-900 text-slate-400 font-semibold">
                  {t('slideSorter.batchSelectedTransitions', { count: selectedSlideIds.length })}
                </option>
                <option value="fade" className="bg-slate-900 text-white">
                  {t('slideSorter.transitionFade')}
                </option>
                <option value="slide" className="bg-slate-900 text-white">
                  {t('slideSorter.transitionSlide')}
                </option>
                <option value="slide-vertical" className="bg-slate-900 text-white">
                  {t('slideSorter.transitionSlideVertical')}
                </option>
                <option value="zoom" className="bg-slate-900 text-white">
                  {t('slideSorter.transitionZoom')}
                </option>
                <option value="flip-cube" className="bg-slate-900 text-white">
                  {t('slideSorter.transitionFlip')}
                </option>
                <option value="blur-fade" className="bg-slate-900 text-white">
                  {t('slideSorter.transitionBlur')}
                </option>
                <option value="none" className="bg-slate-900 text-white">
                  {t('slideSorter.transitionNone')}
                </option>
                <option value="" disabled className="bg-slate-900 text-slate-400 font-semibold">
                  ── {t('slideSorter.tabPreset')} (In + Out) ──
                </option>
                {SORTER_PRESET_PACKS.map(pack => (
                  <option key={pack.id} value={`pack:${pack.id}`} className="bg-slate-900 text-indigo-300 font-medium">
                    {pack.icon} {pack.name}
                  </option>
                ))}
              </select>
            </div>
          )}

          {slides.length - selectedSlideIds.length >= 1 && (
            <button
              type="button"
              onClick={handleDeleteSelected}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 text-xs font-semibold transition-colors shrink-0"
              title={t('slideSorter.deleteBatchTooltip') || 'Hapus Semua Slide Terpilih (Del)'}
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>{t('slideSorter.deleteBatch', { count: selectedSlideIds.length })}</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setSelectedSlideIds([activeSlideId])}
            className="text-xs text-slate-400 hover:text-white px-2 py-1 transition-colors shrink-0"
          >
            {t('slideSorter.clearSelection')}
          </button>
        </div>
      )}
    </div>
  );
};
