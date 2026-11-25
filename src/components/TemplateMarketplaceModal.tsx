import React, { useState, useEffect, useCallback } from "react";
import {
  X,
  Download,
  Upload,
  Search,
  Loader2,
  Sparkles,
  RefreshCw,
  Trash2,
} from "lucide-react";
import {
  listTemplates,
  getTemplate,
  uploadTemplate,
  isLoggedIn,
  MarketplaceTemplate,
} from "../utils/apiClient";
import { DesignProject } from "../types";
import { useDialog } from "./dialogs/DialogProvider";

interface TemplateMarketplaceModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUseTemplate: (slides: DesignProject["slides"], mode: DesignProject["mode"]) => void;
  currentProject?: DesignProject | null;
  showToast?: (msg: string) => void;
}

export const TemplateMarketplaceModal: React.FC<
  TemplateMarketplaceModalProps
> = ({ isOpen, onClose, onUseTemplate, currentProject, showToast }) => {
  const { alert: dialogAlert } = useDialog();
  const [templates, setTemplates] = useState<MarketplaceTemplate[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploadName, setUploadName] = useState("");
  const [uploading, setUploading] = useState(false);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<"all" | "slide" | "uiux" | "graphic">("all");

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const data = await listTemplates();
      setTemplates(data.templates ?? []);
    } catch {
      setTemplates([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (isOpen) load();
  }, [isOpen, load]);

  const handleUse = async (id: string) => {
    try {
      const tmpl = (await getTemplate(id)) as any;
      if (tmpl?.slides && Array.isArray(tmpl.slides)) {
        onUseTemplate(tmpl.slides, tmpl.mode ?? "slide");
        showToast?.(`✨ Template "${tmpl.name}" berhasil dimuat!`);
        onClose();
      }
    } catch (err: any) {
      dialogAlert({
        title: "Gagal Memuat Template",
        message: err.message ?? "Pastikan server backend berjalan di port 4000.",
        variant: "danger",
      });
    }
  };

  const handleUpload = async () => {
    if (!currentProject || !uploadName.trim()) return;
    if (!isLoggedIn()) {
      dialogAlert({
        title: "Perlu Masuk",
        message: "Login ke akun cloud terlebih dahulu untuk berbagi template.",
        variant: "warning",
      });
      return;
    }
    setUploading(true);
    try {
      await uploadTemplate({
        name: uploadName.trim(),
        category: currentProject.mode,
        description: `${currentProject.slides.length} slide • ${currentProject.title}`,
        title: currentProject.title,
        mode: currentProject.mode,
        slides: currentProject.slides,
      });
      setUploadName("");
      showToast?.("🎉 Template berhasil dibagikan ke marketplace komunitas!");
      await load();
    } catch (err: any) {
      dialogAlert({
        title: "Gagal Upload Template",
        message: err.message ?? "Pastikan server backend berjalan.",
        variant: "danger",
      });
    } finally {
      setUploading(false);
    }
  };

  if (!isOpen) return null;

  const filtered = templates.filter((t) => {
    const matchSearch =
      !search.trim() ||
      t.name.toLowerCase().includes(search.toLowerCase()) ||
      (t.category ?? "").toLowerCase().includes(search.toLowerCase()) ||
      (t.description ?? "").toLowerCase().includes(search.toLowerCase());
    const matchCat = category === "all" || t.category === category;
    return matchSearch && matchCat;
  });

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4 select-none animate-in fade-in duration-150">
      <div className="bg-slate-900 border border-slate-800 w-full max-w-4xl max-h-[calc(100vh-4rem)] flex flex-col rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="px-5 py-4 border-b border-slate-800 flex items-center justify-between bg-slate-950/40 shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-violet-500/15 text-violet-400 border border-violet-500/20">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-white text-base">
                Marketplace Template Komunitas
              </h3>
              <p className="text-xs text-slate-400">
                Bagikan proyek Anda sebagai template, atau gunakan karya
                komunitas
              </p>
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              onClick={load}
              title="Refresh"
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Upload Bar */}
        <div className="px-5 py-3 bg-slate-950 border-b border-slate-800 flex items-center gap-2 shrink-0">
          <input
            type="text"
            placeholder="Nama template untuk dibagikan ke komunitas..."
            value={uploadName}
            onChange={(e) => setUploadName(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter") handleUpload(); }}
            className="flex-1 bg-slate-900 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-slate-200 outline-none focus:border-violet-500"
          />
          <button
            onClick={handleUpload}
            disabled={!uploadName.trim() || uploading}
            className="px-3 py-1.5 bg-violet-600 hover:bg-violet-500 disabled:opacity-40 text-white rounded-lg text-xs font-bold flex items-center gap-1.5 transition-colors active:scale-95"
          >
            {uploading ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <Upload className="w-3.5 h-3.5" />
            )}
            <span>Bagikan Template</span>
          </button>
        </div>

        {/* Filter Bar */}
        <div className="px-5 py-3 border-b border-slate-800 flex items-center gap-3 shrink-0">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Cari template..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg pl-9 pr-3 py-2 text-xs text-slate-200 outline-none focus:border-violet-500"
            />
          </div>
          <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-lg border border-slate-800">
            {(["all", "slide", "uiux", "graphic"] as const).map((c) => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                className={`px-2.5 py-1 rounded text-[10px] font-semibold transition-colors ${
                  category === c
                    ? "bg-violet-600 text-white"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                {c === "all" ? "Semua" : c === "uiux" ? "UI/UX" : c === "graphic" ? "Grafis" : "Slide"}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="flex-1 overflow-y-auto p-5">
          {loading ? (
            <div className="flex flex-col items-center justify-center py-16 gap-3 text-slate-500">
              <Loader2 className="w-6 h-6 animate-spin text-violet-400" />
              <p className="text-xs">Memuat template dari marketplace...</p>
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-16 text-slate-500 space-y-2">
              <Sparkles className="w-10 h-10 mx-auto text-slate-700" />
              <p className="text-sm font-medium text-slate-400">
                {templates.length === 0
                  ? "Marketplace masih kosong"
                  : "Tidak ada template yang cocok"}
              </p>
              <p className="text-xs text-slate-600">
                {templates.length === 0
                  ? "Jadilah yang pertama berbagi template dengan komunitas!"
                  : "Coba kata kunci atau kategori lain."}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {filtered.map((t) => (
                <div
                  key={t.id}
                  className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 hover:border-violet-500/60 transition-all group flex flex-col gap-2"
                >
                  <div className="flex items-start justify-between gap-1.5">
                    <span className="text-xs font-bold text-slate-200 group-hover:text-white truncate">
                      {t.name}
                    </span>
                    <span className="text-[9px] px-1.5 py-0.5 rounded bg-violet-500/20 text-violet-300 font-mono shrink-0">
                      {t.category}
                    </span>
                  </div>
                  {t.description && (
                    <p className="text-[10px] text-slate-500 leading-snug line-clamp-2">
                      {t.description}
                    </p>
                  )}
                  <div className="flex items-center justify-between mt-auto pt-1">
                    <span className="text-[10px] text-slate-500 flex items-center gap-1">
                      <Download className="w-3 h-3" />
                      {t.downloads ?? 0}×
                    </span>
                    <button
                      onClick={() => handleUse(t.id)}
                      className="px-2.5 py-1 rounded-lg bg-violet-600/20 hover:bg-violet-600/30 text-violet-300 font-bold border border-violet-500/30 text-[10px] transition-colors active:scale-95"
                    >
                      Gunakan →
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
