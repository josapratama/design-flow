import React, { useState, useEffect } from "react";
import { X, Palette, Plus, Check, Trash2, Sparkles } from "lucide-react";
import type { DesignProject } from "../types";
import {
  BrandKit,
  loadBrandKits,
  saveBrandKits,
  applyBrandKitToProject,
  injectCustomBrandFont,
} from "../utils/brandKit";
import {
  API_BASE,
  fetchUserBrandKitsApi,
  saveUserBrandKitsApi,
  isLoggedIn,
} from "../utils/apiClient";
import { useTranslation } from "../i18n/PolyglotContext";

interface BrandKitModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentProject: DesignProject;
  onApplyProject: (updated: DesignProject) => void;
  showToast?: (msg: string) => void;
}

export const BrandKitModal: React.FC<BrandKitModalProps> = ({
  isOpen,
  onClose,
  currentProject,
  onApplyProject,
  showToast,
}) => {
  const { t } = useTranslation();
  const [kits, setKits] = useState<BrandKit[]>(() => loadBrandKits());
  const [selectedId, setSelectedId] = useState<string>(kits[0]?.id ?? "indigo-tech");
  const [applyBg, setApplyBg] = useState(true);
  const [applyTypo, setApplyTypo] = useState(true);
  const [applyColors, setApplyColors] = useState(true);
  const [isCreating, setIsCreating] = useState(false);

  const [newName, setNewName] = useState("Brand Baru");
  const [newPrimary, setNewPrimary] = useState("#6366f1");
  const [newAccent, setNewAccent] = useState("#06b6d4");
  const [newBg, setNewBg] = useState("#0f172a");
  const [newText, setNewText] = useState("#f8fafc");
  const [newHeadingFont, setNewHeadingFont] = useState("sans");
  const [newLogoUrl, setNewLogoUrl] = useState("");
  const [newCustomFontName, setNewCustomFontName] = useState("");
  const [newCustomFontUrl, setNewCustomFontUrl] = useState("");

  useEffect(() => {
    if (!isOpen || !isLoggedIn()) return;
    fetchUserBrandKitsApi()
      .then((remote) => {
        if (Array.isArray(remote) && remote.length > 0) {
          setKits(remote);
          saveBrandKits(remote);
          for (const k of remote) {
            if (k.customFontName && k.customFontUrl) {
              injectCustomBrandFont(k.customFontName, k.customFontUrl);
            }
          }
        }
      })
      .catch(() => {});
  }, [isOpen]);

  if (!isOpen) return null;

  const activeKit = kits.find((k) => k.id === selectedId) || kits[0];

  const handleApply = () => {
    if (!activeKit) return;
    const updated = applyBrandKitToProject(currentProject, activeKit, {
      applyBackground: applyBg,
      applyTypography: applyTypo,
      applyColors: applyColors,
      stampLogo: Boolean(activeKit.logoUrl?.trim()),
    });
    onApplyProject(updated);
    showToast?.(`🎨 Brand Kit "${activeKit.name}" diterapkan ke ${updated.slides.length} slide!`);
    onClose();
  };

  const handleCreateKit = (e: React.FormEvent) => {
    e.preventDefault();
    const kit: BrandKit = {
      id: `kit_${Date.now()}`,
      name: newName.trim() || "Brand Kustom",
      primaryColor: newPrimary,
      secondaryColor: newBg,
      accentColor: newAccent,
      backgroundColor: newBg,
      textColor: newText,
      headingFont: newHeadingFont,
      bodyFont: "sans",
      logoUrl: newLogoUrl.trim() || undefined,
      customFontName: newCustomFontName.trim() || undefined,
      customFontUrl: newCustomFontUrl.trim() || undefined,
    };
    const next = [kit, ...kits];
    setKits(next);
    saveBrandKits(next);
    if (isLoggedIn()) saveUserBrandKitsApi(next).catch(() => {});
    setSelectedId(kit.id);
    setIsCreating(false);
  };

  const handleDeleteKit = (id: string) => {
    if (kits.length <= 1) return;
    const next = kits.filter((k) => k.id !== id);
    setKits(next);
    saveBrandKits(next);
    if (isLoggedIn()) saveUserBrandKitsApi(next).catch(() => {});
    if (selectedId === id) setSelectedId(next[0].id);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
      <div className="absolute inset-0" onClick={onClose} />
      <div className="relative w-full max-w-2xl max-h-[90vh] flex flex-col bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden z-10">
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-pink-500 to-indigo-600 flex items-center justify-center text-white">
              <Palette className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-100">{t("brandKit.title")}</h3>
              <p className="text-[11px] text-slate-400">
                {t("brandKit.subtitle")}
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

        <div className="p-5 overflow-y-auto space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-300">Pilih Brand Kit</span>
            <button
              type="button"
              onClick={() => setIsCreating(!isCreating)}
              className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-indigo-300 flex items-center gap-1 transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>{isCreating ? "Tutup Form" : "Buat Brand Kit"}</span>
            </button>
          </div>

          {isCreating && (
            <form
              onSubmit={handleCreateKit}
              className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] text-slate-400 block mb-1">Nama Brand</label>
                  <input
                    type="text"
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-100"
                  />
                </div>
                <div>
                  <label className="text-[11px] text-slate-400 block mb-1">Font Judul</label>
                  <select
                    value={newHeadingFont}
                    onChange={(e) => setNewHeadingFont(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-100"
                  >
                    <option value="sans">Sans-Serif Modern</option>
                    <option value="serif">Serif Editorial</option>
                    <option value="mono">Monospace Tech</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                <label className="text-[11px] text-slate-400 flex flex-col gap-1">
                  Primary
                  <input type="color" value={newPrimary} onChange={(e) => setNewPrimary(e.target.value)} className="h-8 w-full rounded cursor-pointer bg-transparent" />
                </label>
                <label className="text-[11px] text-slate-400 flex flex-col gap-1">
                  Accent
                  <input type="color" value={newAccent} onChange={(e) => setNewAccent(e.target.value)} className="h-8 w-full rounded cursor-pointer bg-transparent" />
                </label>
                <label className="text-[11px] text-slate-400 flex flex-col gap-1">
                  Background
                  <input type="color" value={newBg} onChange={(e) => setNewBg(e.target.value)} className="h-8 w-full rounded cursor-pointer bg-transparent" />
                </label>
                <label className="text-[11px] text-slate-400 flex flex-col gap-1">
                  Text
                  <input type="color" value={newText} onChange={(e) => setNewText(e.target.value)} className="h-8 w-full rounded cursor-pointer bg-transparent" />
                </label>
              </div>
              <div>
                <label className="text-[11px] text-slate-400 block mb-1">URL Logo (Opsional)</label>
                <input
                  type="url"
                  value={newLogoUrl}
                  onChange={(e) => setNewLogoUrl(e.target.value)}
                  placeholder="https://.../logo.png"
                  className="w-full bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-100"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] text-slate-400 block mb-1">Nama Font Kustom (Opsional)</label>
                  <input
                    type="text"
                    value={newCustomFontName}
                    onChange={(e) => setNewCustomFontName(e.target.value)}
                    placeholder="Contoh: BrandDisplay"
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-100"
                  />
                </div>
                <div>
                  <label className="text-[11px] text-slate-400 block mb-1">Upload Font (.woff2/.ttf) atau URL</label>
                  <div className="flex gap-1.5">
                    <input
                      type="text"
                      value={newCustomFontUrl}
                      onChange={(e) => setNewCustomFontUrl(e.target.value)}
                      placeholder="https://.../font.woff2"
                      className="flex-1 min-w-0 bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-100"
                    />
                    <label className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-[11px] font-semibold text-slate-200 cursor-pointer shrink-0">
                      File
                      <input
                        type="file"
                        accept=".woff2,.woff,.ttf,.otf"
                        className="hidden"
                        onChange={async (e) => {
                          const file = e.target.files?.[0];
                          if (!file) return;
                          if (!newCustomFontName.trim()) {
                            setNewCustomFontName(file.name.replace(/\.[^.]+$/, ""));
                          }
                          try {
                            const formData = new FormData();
                            formData.append("file", file);
                            const res = await fetch(`${API_BASE}/api/upload`, {
                              method: "POST",
                              body: formData,
                            });
                            if (res.ok) {
                              const data = (await res.json()) as { url?: string };
                              if (data.url) {
                                setNewCustomFontUrl(`${API_BASE}${data.url}`);
                                return;
                              }
                            }
                          } catch {}
                          const reader = new FileReader();
                          reader.onload = (ev) => {
                            if (typeof ev.target?.result === "string") {
                              setNewCustomFontUrl(ev.target.result);
                            }
                          };
                          reader.readAsDataURL(file);
                        }}
                      />
                    </label>
                  </div>
                </div>
              </div>
              <button
                type="submit"
                className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-xs font-bold text-white"
              >
                Simpan Brand Kit
              </button>
            </form>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {kits.map((kit) => {
              const isSelected = kit.id === selectedId;
              return (
                <div
                  key={kit.id}
                  onClick={() => setSelectedId(kit.id)}
                  className={`p-3.5 rounded-xl border cursor-pointer transition-all ${
                    isSelected
                      ? "border-indigo-500 bg-indigo-500/10"
                      : "border-slate-800 bg-slate-950 hover:border-slate-700"
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-slate-100 flex items-center gap-1.5">
                      {isSelected && <Check className="w-3.5 h-3.5 text-indigo-400" />}
                      {kit.name}
                    </span>
                    {kits.length > 1 && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDeleteKit(kit.id);
                        }}
                        className="p-1 text-slate-500 hover:text-rose-400 rounded"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    )}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-5 h-5 rounded-full border border-white/10" style={{ background: kit.primaryColor }} />
                    <span className="w-5 h-5 rounded-full border border-white/10" style={{ background: kit.accentColor }} />
                    <span className="w-5 h-5 rounded-full border border-white/10" style={{ background: kit.backgroundColor }} />
                    <span className="w-5 h-5 rounded-full border border-white/10" style={{ background: kit.textColor }} />
                    <span className="ml-auto text-[10px] font-mono text-slate-400">
                      {kit.headingFont}/{kit.bodyFont}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap gap-4 pt-2 border-t border-slate-800 text-xs text-slate-300">
            <label className="flex items-center gap-1.5 cursor-pointer">
              <input type="checkbox" checked={applyBg} onChange={(e) => setApplyBg(e.target.checked)} />
              <span>Terapkan Background</span>
            </label>
            <label className="flex items-center gap-1.5 cursor-pointer">
              <input type="checkbox" checked={applyColors} onChange={(e) => setApplyColors(e.target.checked)} />
              <span>Terapkan Palet Warna</span>
            </label>
            <label className="flex items-center gap-1.5 cursor-pointer">
              <input type="checkbox" checked={applyTypo} onChange={(e) => setApplyTypo(e.target.checked)} />
              <span>Terapkan Font</span>
            </label>
          </div>
        </div>

        <div className="flex justify-end gap-2 px-5 py-3.5 border-t border-slate-800 bg-slate-900/90">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-300 hover:bg-slate-800"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={handleApply}
            className="px-4 py-2 rounded-xl text-xs font-bold bg-indigo-600 hover:bg-indigo-500 text-white flex items-center gap-1.5"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>{t("brandKit.applyAll")}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
