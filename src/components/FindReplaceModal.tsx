import React, { useState, useEffect, useRef } from 'react';
import { Slide } from '../types';
import { Search, Replace, X, Check, ArrowRight, ChevronUp, ChevronDown, History, AlertCircle } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useTranslation } from '../i18n/PolyglotContext';

export interface FlatMatch {
  slideId: string;
  slideIndex: number;
  elementId?: string;
  field: string;
}

interface FindReplaceModalProps {
  isOpen: boolean;
  slides: Slide[];
  activeSlideId: string;
  onClose: () => void;
  onReplaceAll: (
    findText: string,
    replaceText: string,
    scope: 'active' | 'all',
    matchCase: boolean,
    wholeWord?: boolean,
    useRegex?: boolean
  ) => number;
  onReplaceSingle?: (
    findText: string,
    replaceText: string,
    slideId: string,
    elementId: string | null,
    matchCase?: boolean,
    wholeWord?: boolean,
    useRegex?: boolean
  ) => boolean;
  onSelectSlide?: (slideId: string, matchedElementIds?: string[]) => void;
}

export const FindReplaceModal: React.FC<FindReplaceModalProps> = ({
  isOpen,
  slides,
  activeSlideId,
  onClose,
  onReplaceAll,
  onReplaceSingle,
  onSelectSlide,
}) => {
  const { t } = useTranslation();
  const [findText, setFindText] = useState('');
  const [replaceText, setReplaceText] = useState('');
  const [scope, setScope] = useState<'active' | 'all'>('active');
  const [matchCase, setMatchCase] = useState(false);
  const [wholeWord, setWholeWord] = useState(false);
  const [useRegex, setUseRegex] = useState(false);
  const [currentMatchIndex, setCurrentMatchIndex] = useState(0);
  const [lastReplacedCount, setLastReplacedCount] = useState<number | null>(null);

  const [recentSearches, setRecentSearches] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('df_recent_searches');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const saveRecentSearch = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setRecentSearches((prev) => {
      const updated = [trimmed, ...prev.filter((item) => item !== trimmed)].slice(0, 5);
      try {
        localStorage.setItem('df_recent_searches', JSON.stringify(updated));
      } catch {}
      return updated;
    });
  };

  const findInputRef = useRef<HTMLInputElement>(null);
  const replaceInputRef = useRef<HTMLInputElement>(null);

  // Compute live match breakdown per slide and flat sequential matches
  const { matchedSlides, flatMatches, syntaxError } = React.useMemo(() => {
    if (!findText.trim()) return { matchedSlides: [], flatMatches: [], syntaxError: null };
    const flags = matchCase ? 'g' : 'gi';
    let regex: RegExp;
    try {
      if (useRegex) {
        regex = new RegExp(findText, flags);
      } else {
        const escaped = findText.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const pattern = wholeWord ? `\\b${escaped}\\b` : escaped;
        regex = new RegExp(pattern, flags);
      }
    } catch (err: any) {
      return { matchedSlides: [], flatMatches: [], syntaxError: err?.message || 'SyntaxError' };
    }

    const matchedSlides: { slide: Slide; index: number; count: number; matchedElementIds: string[] }[] = [];
    const flatMatches: FlatMatch[] = [];

    slides.forEach((slide, idx) => {
      if (scope === 'active' && slide.id !== activeSlideId) return;
      let count = 0;
      const matchedElementIds: string[] = [];

      // Check slide title & notes
      if (slide.title) {
        const matches = slide.title.match(regex);
        if (matches) {
          count += matches.length;
          for (let i = 0; i < matches.length; i++) {
            flatMatches.push({ slideId: slide.id, slideIndex: idx + 1, field: 'title' });
          }
        }
      }
      if (slide.notes) {
        const matches = slide.notes.match(regex);
        if (matches) {
          count += matches.length;
          for (let i = 0; i < matches.length; i++) {
            flatMatches.push({ slideId: slide.id, slideIndex: idx + 1, field: 'notes' });
          }
        }
      }

      slide.elements.forEach(el => {
        let elMatched = false;
        const textFields = [
          { name: 'content', val: el.content },
          { name: 'subTitle', val: el.subTitle },
          { name: 'badgeText', val: el.badgeText },
          { name: 'placeholder', val: el.placeholder },
          { name: 'value', val: el.value },
        ];
        textFields.forEach(tf => {
          if (tf.val) {
            const matches = tf.val.match(regex);
            if (matches) {
              count += matches.length;
              elMatched = true;
              for (let i = 0; i < matches.length; i++) {
                flatMatches.push({ slideId: slide.id, slideIndex: idx + 1, elementId: el.id, field: tf.name });
              }
            }
          }
        });

        if (el.chartData && Array.isArray(el.chartData)) {
          el.chartData.forEach(cd => {
            if (cd.label) {
              const matches = cd.label.match(regex);
              if (matches) {
                count += matches.length;
                elMatched = true;
                for (let i = 0; i < matches.length; i++) {
                  flatMatches.push({ slideId: slide.id, slideIndex: idx + 1, elementId: el.id, field: 'chartData' });
                }
              }
            }
          });
        }

        if (elMatched && !matchedElementIds.includes(el.id)) {
          matchedElementIds.push(el.id);
        }
      });

      if (count > 0) {
        matchedSlides.push({ slide, index: idx + 1, count, matchedElementIds });
      }
    });

    return { matchedSlides, flatMatches, syntaxError: null };
  }, [findText, scope, matchCase, wholeWord, useRegex, slides, activeSlideId]);

  // Compute live match count from flatMatches
  const matchCount = flatMatches.length;

  // Reset or constrain currentMatchIndex
  useEffect(() => {
    if (currentMatchIndex >= matchCount && matchCount > 0) {
      setCurrentMatchIndex(matchCount - 1);
    }
  }, [matchCount, currentMatchIndex]);

  const jumpToMatch = (index: number) => {
    if (flatMatches.length === 0) return;
    const targetIdx = (index + flatMatches.length) % flatMatches.length;
    setCurrentMatchIndex(targetIdx);
    const target = flatMatches[targetIdx];
    if (target) {
      onSelectSlide?.(target.slideId, target.elementId ? [target.elementId] : []);
    }
  };

  const handleNextMatch = () => {
    saveRecentSearch(findText);
    jumpToMatch(currentMatchIndex + 1);
  };

  const handlePrevMatch = () => {
    saveRecentSearch(findText);
    jumpToMatch(currentMatchIndex - 1);
  };

  const handleExecuteReplaceSingle = () => {
    if (!findText || flatMatches.length === 0) return;
    saveRecentSearch(findText);
    const target = flatMatches[currentMatchIndex];
    if (!target) return;
    if (onReplaceSingle) {
      const ok = onReplaceSingle(
        findText,
        replaceText,
        target.slideId,
        target.elementId || null,
        matchCase,
        wholeWord,
        useRegex
      );
      if (ok) {
        setLastReplacedCount(1);
        handleNextMatch();
      }
    }
  };

  const handleExecuteReplace = () => {
    if (!findText) return;
    saveRecentSearch(findText);
    const count = onReplaceAll(findText, replaceText, scope, matchCase, wholeWord, useRegex);
    setLastReplacedCount(count);
    if (count > 0) {
      confetti({ particleCount: 50, spread: 50, origin: { y: 0.6 } });
    }
  };

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => findInputRef.current?.focus(), 50);
      setLastReplacedCount(null);
      setCurrentMatchIndex(0);

      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          e.preventDefault();
          onClose();
        } else if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
          e.preventDefault();
          handleExecuteReplace();
        } else if (e.altKey && (e.key === 'r' || e.key === 'R')) {
          e.preventDefault();
          handleExecuteReplaceSingle();
        } else if (e.altKey && (e.key === 's' || e.key === 'S')) {
          e.preventDefault();
          setScope('active');
        } else if (e.altKey && (e.key === 'a' || e.key === 'A')) {
          e.preventDefault();
          setScope('all');
        } else if (e.key === 'F3') {
          e.preventDefault();
          if (e.shiftKey) handlePrevMatch();
          else handleNextMatch();
        }
      };
      window.addEventListener('keydown', handleKeyDown);
      return () => window.removeEventListener('keydown', handleKeyDown);
    }
  }, [isOpen, onClose, findText, replaceText, scope, matchCase, wholeWord, useRegex, currentMatchIndex, flatMatches]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 md:p-8 select-none">
      <div className="w-full max-w-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl sm:rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[calc(100vh-3.5rem)] sm:max-h-[calc(100vh-5rem)] my-auto animate-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-950/40 shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
              <Replace className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">{t("findReplace.title")}</h3>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">{t("findReplace.subtitle")}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-700 dark:hover:text-white rounded-lg transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Form Body */}
        <div className="p-4 sm:p-5 space-y-4 text-xs flex-1 min-h-0 overflow-y-auto">
          {/* Find input */}
          <div className="space-y-1.5">
            <label className="text-[11px] font-semibold text-slate-700 dark:text-slate-300 flex items-center justify-between">
              <span>{t("findReplace.findLabel")}</span>
              <div className="flex items-center gap-1.5">
                {matchCount > 0 && (
                  <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-950 px-1.5 py-0.5 rounded-lg border border-slate-200 dark:border-slate-800 text-[10px] font-mono">
                    <span className="text-indigo-600 dark:text-indigo-400 font-bold">
                      {currentMatchIndex + 1}/{matchCount}
                    </span>
                    <button
                      type="button"
                      onClick={handlePrevMatch}
                      title="Kecocokan Sebelumnya (Shift+Enter / ↑)"
                      className="p-0.5 hover:bg-slate-200 dark:hover:bg-slate-800 rounded text-slate-500 hover:text-slate-800 dark:hover:text-white"
                    >
                      <ChevronUp className="w-3 h-3" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNextMatch}
                      title="Kecocokan Berikutnya (Enter / ↓)"
                      className="p-0.5 hover:bg-slate-200 dark:hover:bg-slate-800 rounded text-slate-500 hover:text-slate-800 dark:hover:text-white"
                    >
                      <ChevronDown className="w-3 h-3" />
                    </button>
                  </div>
                )}
                <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${matchCount > 0 ? 'bg-indigo-500/20 text-indigo-600 dark:text-indigo-300 font-bold' : 'text-slate-400 dark:text-slate-500'}`}>
                  {matchCount > 0 ? t("findReplace.foundCount", { count: matchCount }) : t("findReplace.zeroCount")}
                </span>
              </div>
            </label>
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                ref={findInputRef}
                type="text"
                value={findText}
                onChange={e => {
                  setFindText(e.target.value);
                  setLastReplacedCount(null);
                }}
                onKeyDown={e => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    if (e.shiftKey) handlePrevMatch();
                    else handleNextMatch();
                  }
                  if (e.key === 'Escape') onClose();
                }}
                placeholder={t("findReplace.findPlaceholder")}
                className={`w-full bg-slate-50 dark:bg-slate-950 border rounded-xl pl-9 pr-3 py-2 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 text-xs outline-none transition-colors ${
                  syntaxError
                    ? 'border-rose-400 dark:border-rose-500 ring-1 ring-rose-400/30'
                    : 'border-slate-300 dark:border-slate-800 focus:border-indigo-500'
                }`}
              />
            </div>

            {syntaxError && (
              <div className="text-[10px] text-rose-500 dark:text-rose-400 flex items-center gap-1 pt-0.5 font-medium animate-in fade-in duration-100">
                <AlertCircle className="w-3 h-3 shrink-0" />
                <span>{t("findReplace.invalidRegex") || "Pola Regex tidak valid"}: {syntaxError}</span>
              </div>
            )}

            {recentSearches.length > 0 && !findText && (
              <div className="flex items-center gap-1.5 flex-wrap pt-1 animate-in fade-in duration-100">
                <span className="text-[10px] text-slate-400 dark:text-slate-500 font-medium flex items-center gap-1">
                  <History className="w-3 h-3" />
                  <span>{t("findReplace.recentSearches") || "Terkini:"}</span>
                </span>
                {recentSearches.map((term, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => {
                      setFindText(term);
                      setLastReplacedCount(null);
                    }}
                    className="px-2 py-0.5 rounded-md bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-[10px] text-slate-700 dark:text-slate-300 font-mono transition-colors"
                  >
                    {term}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => {
                    setRecentSearches([]);
                    try { localStorage.removeItem('df_recent_searches'); } catch {}
                  }}
                  className="text-[9px] text-slate-400 hover:text-rose-500 underline ml-1 cursor-pointer"
                >
                  {t("common.clear") || "Hapus"}
                </button>
              </div>
            )}
          </div>

          {/* Replace input */}
          <div className="space-y-1.5">
            <label className="text-[11px] font-semibold text-slate-700 dark:text-slate-300">{t("findReplace.replaceLabel")}</label>
            <div className="relative">
              <ArrowRight className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                ref={replaceInputRef}
                type="text"
                value={replaceText}
                onChange={e => {
                  setReplaceText(e.target.value);
                  setLastReplacedCount(null);
                }}
                onKeyDown={e => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    if ((e.ctrlKey || e.metaKey) || (findText.trim() && matchCount > 0)) {
                      handleExecuteReplace();
                    }
                  }
                  if (e.key === 'Escape') onClose();
                }}
                placeholder={t("findReplace.replacePlaceholder")}
                className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 focus:border-indigo-500 rounded-xl pl-9 pr-3 py-2 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 text-xs outline-none"
              />
            </div>
          </div>

          {/* Scope and Options */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-200 dark:border-slate-800/80">
            {/* Scope: Active vs All */}
            <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-950 p-1 rounded-lg border border-slate-200 dark:border-slate-800">
              <button
                type="button"
                onClick={() => setScope('active')}
                title="Alt+S"
                className={`px-2.5 py-1 rounded text-[11px] font-medium transition-colors ${scope === 'active'
                  ? 'bg-indigo-600 text-white font-semibold shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
              >
                {t("findReplace.activeSlide")}
              </button>
              <button
                type="button"
                onClick={() => setScope('all')}
                title="Alt+A"
                className={`px-2.5 py-1 rounded text-[11px] font-medium transition-colors ${scope === 'all'
                  ? 'bg-indigo-600 text-white font-semibold shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
              >
                {t("findReplace.allSlides", { count: slides.length })}
              </button>
            </div>

            <div className="flex items-center gap-2">
              {/* Whole Word Toggle */}
              <button
                type="button"
                onClick={() => setWholeWord(!wholeWord)}
                className={`px-2.5 py-1 rounded-lg border text-[11px] font-mono transition-colors flex items-center gap-1.5 ${wholeWord
                  ? 'bg-indigo-500/20 border-indigo-500/50 text-indigo-600 dark:text-indigo-300 font-bold'
                  : 'bg-slate-100 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                  }`}
              >
                <span className="font-bold">[W]</span>
                <span className="text-[10px] font-sans">{t("findReplace.wholeWord") || "Kata Utuh"}</span>
              </button>

              {/* Match Case Toggle */}
              <button
                type="button"
                onClick={() => setMatchCase(!matchCase)}
                className={`px-2.5 py-1 rounded-lg border text-[11px] font-mono transition-colors flex items-center gap-1.5 ${matchCase
                  ? 'bg-amber-500/20 border-amber-500/50 text-amber-600 dark:text-amber-300 font-bold'
                  : 'bg-slate-100 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                  }`}
              >
                <span>Aa</span>
                <span className="text-[10px] font-sans">{t("findReplace.matchCase")}</span>
              </button>

              {/* Regex Toggle */}
              <button
                type="button"
                onClick={() => setUseRegex(!useRegex)}
                className={`px-2.5 py-1 rounded-lg border text-[11px] font-mono transition-colors flex items-center gap-1.5 ${useRegex
                  ? 'bg-purple-500/20 border-purple-500/50 text-purple-600 dark:text-purple-300 font-bold'
                  : 'bg-slate-100 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                  }`}
                title="Pencarian Pola Regex (Regular Expression)"
              >
                <span className="font-bold">.*</span>
                <span className="text-[10px] font-sans">Regex</span>
              </button>
            </div>
          </div>

          {/* Matched Slides Quick Navigation */}
          {matchedSlides.length > 0 && (
            <div className="space-y-1.5 pt-2 border-t border-slate-200 dark:border-slate-800/80">
              <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
                <span className="font-semibold text-slate-700 dark:text-slate-300">{t("findReplace.foundInSlides", { count: matchedSlides.length })}</span>
                <span className="text-[10px] text-slate-400 dark:text-slate-500">{t("findReplace.clickToJump")}</span>
              </div>
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 max-h-24 flex-wrap">
                {matchedSlides.map(({ slide, index, count, matchedElementIds }) => {
                  const isActive = slide.id === activeSlideId;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => onSelectSlide?.(slide.id, matchedElementIds)}
                      className={`px-2 py-1 rounded-lg text-[11px] flex items-center gap-1.5 border transition-all cursor-pointer ${isActive
                        ? 'bg-indigo-600/20 border-indigo-500 ring-2 ring-indigo-500/30 text-indigo-700 dark:text-indigo-200 font-semibold shadow-sm'
                        : 'bg-slate-50 hover:bg-slate-100 dark:bg-slate-950 dark:hover:bg-slate-800 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                        }`}
                      title={t("findReplace.jumpToSlideTooltip", { index, title: slide.title || `Slide ${index}` })}
                    >
                      <span className="font-mono text-[10px] px-1 py-0.5 rounded bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                        #{index}
                      </span>
                      <span className="truncate max-w-[120px]">{slide.title || `Slide ${index}`}</span>
                      {isActive && (
                        <span className="text-[9px] font-bold text-indigo-500 dark:text-indigo-400">
                          {t("findReplace.currentActive")}
                        </span>
                      )}
                      <span className="px-1.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-600 dark:text-indigo-300 text-[10px] font-bold">
                        {count}x
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Feedback banner */}
          {lastReplacedCount !== null && (
            <div className={`p-2.5 rounded-xl border text-[11px] flex items-center gap-2 ${lastReplacedCount > 0
              ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-700 dark:text-emerald-300'
              : 'bg-slate-100 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400'
              }`}>
              <Check className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>
                {lastReplacedCount > 0
                  ? t("findReplace.successReplaced", { count: lastReplacedCount })
                  : t("findReplace.noMatches")}
              </span>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="p-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 flex items-center justify-between gap-2">
          <div className="text-[11px] text-slate-500 dark:text-slate-400">
            {matchCount > 0 && (
              <span>
                {t("findReplace.matchPosition", { current: currentMatchIndex + 1, total: matchCount }) || `${currentMatchIndex + 1} dari ${matchCount}`}
              </span>
            )}
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-3.5 py-2 rounded-xl text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-slate-800 text-xs font-medium transition-colors cursor-pointer"
            >
              {t("common.cancel")}
            </button>
            {onReplaceSingle && (
              <button
                type="button"
                disabled={!findText.trim() || matchCount === 0}
                onClick={handleExecuteReplaceSingle}
                title="Ganti kecocokan saat ini (Alt+R)"
                className="px-3.5 py-2 rounded-xl bg-slate-200 hover:bg-slate-300 dark:bg-slate-800 dark:hover:bg-slate-700 disabled:opacity-40 text-slate-800 dark:text-slate-200 text-xs font-semibold flex items-center gap-1.5 transition-all active:scale-95 cursor-pointer"
              >
                <span>{t("findReplace.replaceSingle") || "Ganti Satu"}</span>
                <kbd className="hidden sm:inline text-[9px] px-1 py-0.5 bg-slate-300 dark:bg-slate-900 text-slate-600 dark:text-slate-300 rounded border border-slate-400/30 font-mono">
                  Alt+R
                </kbd>
              </button>
            )}
            <button
              type="button"
              disabled={!findText.trim() || matchCount === 0}
              onClick={handleExecuteReplace}
              title={`${t("findReplace.replaceAll", { count: matchCount })} (Ctrl+Enter)`}
              className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 disabled:hover:bg-indigo-600 text-white text-xs font-semibold flex items-center gap-2 shadow-lg shadow-indigo-600/30 transition-all active:scale-95 cursor-pointer"
            >
              <Replace className="w-3.5 h-3.5" />
              <span>{t("findReplace.replaceAll", { count: matchCount })}</span>
              <kbd className="hidden sm:inline text-[9px] px-1.5 py-0.5 bg-indigo-700/80 text-indigo-100 rounded border border-indigo-400/30 font-mono font-semibold">
                Ctrl+↵
              </kbd>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
