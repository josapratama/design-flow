import React, { useEffect, useState } from "react";
import { X, Sparkles, Loader2, Wand2, AlertCircle, RotateCcw } from "lucide-react";
import type { DesignProject } from "../types";
import { generateDeckWithAI, AIDeckOptions } from "../utils/aiDeckGenerator";
import { useTranslation } from "../i18n/PolyglotContext";

const AI_HISTORY_KEY = "designflow_ai_deck_history";

interface AIGeneratorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApplyProject: (project: DesignProject) => void;
  onAppendSlides?: (slides: DesignProject["slides"]) => void;
  canUndoGenerate?: boolean;
  onUndoGenerate?: () => void;
  showToast?: (msg: string) => void;
}

export const AIGeneratorModal: React.FC<AIGeneratorModalProps> = ({
  isOpen,
  onClose,
  onApplyProject,
  onAppendSlides,
  canUndoGenerate = false,
  onUndoGenerate,
  showToast,
}) => {
  const { t } = useTranslation();
  const [topic, setTopic] = useState("");
  const [slideCount, setSlideCount] = useState(5);
  const [tone, setTone] = useState<AIDeckOptions["tone"]>("professional");
  const [language, setLanguage] = useState<AIDeckOptions["language"]>("id");
  const [apiKey, setApiKey] = useState("");
  const [applyMode, setApplyMode] = useState<"replace" | "append">("replace");
  const [isGenerating, setIsGenerating] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [recentTopics, setRecentTopics] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(AI_HISTORY_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed.slice(0, 5) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    if (!isOpen) return;
    setNotice(null);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim() || isGenerating) return;
    setIsGenerating(true);
    setNotice(null);
    try {
      const result = await generateDeckWithAI(topic, {
        slideCount,
        tone,
        language,
        apiKey: apiKey.trim() || undefined,
      });
      const nextHistory = [topic.trim(), ...recentTopics.filter((item) => item !== topic.trim())].slice(0, 5);
      setRecentTopics(nextHistory);
      try {
        localStorage.setItem(AI_HISTORY_KEY, JSON.stringify(nextHistory));
      } catch {}
      if (applyMode === "append" && onAppendSlides) {
        onAppendSlides(result.project.slides);
        showToast?.(
          result.notice ||
            `✨ ${result.project.slides.length} slide baru ditambahkan ke deck aktif!`,
        );
      } else {
        onApplyProject(result.project);
        if (result.notice) {
          setNotice(result.notice);
          showToast?.(result.notice);
        } else {
          showToast?.(`✨ Deck "${result.project.title}" berhasil dibuat via AI Hub!`);
        }
      }
      onClose();
    } catch (err: any) {
      setNotice(err?.message || "Gagal menghasilkan deck.");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
      <div className="absolute inset-0" onClick={onClose} />
      <div className="relative w-full max-w-lg bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden z-10">
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-800 bg-slate-900/90">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-100">{t("aiDeck.title")}</h3>
              <p className="text-[11px] text-slate-400">
                {t("aiDeck.subtitle")}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleGenerate} className="p-5 space-y-4">
          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1.5">
              Topik atau Brief Presentasi
            </label>
            <textarea
              rows={3}
              required
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="Contoh: Pitch deck aplikasi SaaS manajemen logistik untuk UMKM Indonesia..."
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-slate-100 outline-none focus:border-indigo-500 resize-none"
            />
            {recentTopics.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mt-2">
                {recentTopics.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setTopic(item)}
                    className="max-w-[210px] truncate px-2 py-0.5 rounded-md bg-slate-950 border border-slate-800 hover:border-indigo-500/50 text-[10px] text-slate-400 hover:text-indigo-300 transition-colors"
                    title={item}
                  >
                    {item}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="text-[11px] font-semibold text-slate-300 block mb-1">
                Jumlah Slide
              </label>
              <select
                value={slideCount}
                onChange={(e) => setSlideCount(Number(e.target.value))}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-2 text-xs text-slate-200 outline-none focus:border-indigo-500"
              >
                {[3, 5, 7, 10].map((n) => (
                  <option key={n} value={n}>
                    {n} Slide
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-[11px] font-semibold text-slate-300 block mb-1">
                Gaya Bahasa
              </label>
              <select
                value={tone}
                onChange={(e) => setTone(e.target.value as AIDeckOptions["tone"])}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-2 text-xs text-slate-200 outline-none focus:border-indigo-500"
              >
                <option value="professional">Profesional</option>
                <option value="pitch">Pitch Deck</option>
                <option value="creative">Kreatif</option>
                <option value="academic">Akademik</option>
              </select>
            </div>

            <div>
              <label className="text-[11px] font-semibold text-slate-300 block mb-1">
                Bahasa
              </label>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value as AIDeckOptions["language"])}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-2 text-xs text-slate-200 outline-none focus:border-indigo-500"
              >
                <option value="id">Indonesia</option>
                <option value="en">English</option>
                <option value="ja">日本語</option>
              </select>
            </div>
          </div>

          {onAppendSlides && (
            <div className="flex items-center gap-2 text-[11px]">
              <button
                type="button"
                onClick={() => setApplyMode("replace")}
                className={`flex-1 py-1.5 px-2.5 rounded-lg border font-semibold transition-colors ${
                  applyMode === "replace"
                    ? "bg-indigo-500/20 border-indigo-500/50 text-indigo-300"
                    : "bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200"
                }`}
              >
                Buat Proyek Baru
              </button>
              <button
                type="button"
                onClick={() => setApplyMode("append")}
                className={`flex-1 py-1.5 px-2.5 rounded-lg border font-semibold transition-colors ${
                  applyMode === "append"
                    ? "bg-indigo-500/20 border-indigo-500/50 text-indigo-300"
                    : "bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200"
                }`}
              >
                Sisipkan ke Deck Aktif
              </button>
            </div>
          )}

          <div>
            <label className="text-[11px] font-semibold text-slate-400 block mb-1">
              AI Hub API Key (Opsional — kosongkan untuk mode Smart Outline lokal jika offline)
            </label>
            <input
              type="password"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder="sk-... atau token AI Hub"
              className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-200 outline-none focus:border-indigo-500"
            />
          </div>

          {notice && (
            <div className="flex items-start gap-2 p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{notice}</span>
            </div>
          )}

          <div className="flex justify-end gap-2 pt-2">
            {canUndoGenerate && onUndoGenerate && (
              <button
                type="button"
                onClick={() => {
                  onUndoGenerate();
                  onClose();
                }}
                className="mr-auto px-3 py-2 rounded-xl text-xs font-semibold text-amber-300 hover:bg-amber-500/10 border border-amber-500/30 flex items-center gap-1.5 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Undo Generate</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-300 hover:bg-slate-800 transition-colors"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={!topic.trim() || isGenerating}
              className="px-4 py-2 rounded-xl text-xs font-bold bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 text-white flex items-center gap-1.5 transition-colors"
            >
              {isGenerating ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Wand2 className="w-3.5 h-3.5" />
              )}
              <span>{isGenerating ? t("aiDeck.generating") : t("aiDeck.generate")}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
