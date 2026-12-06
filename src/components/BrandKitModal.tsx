import React, { useState, useEffect } from "react";
import { X, Palette, Plus, Check, Trash2, Sparkles, Download, Upload, Copy, RotateCcw, Pencil } from "lucide-react";
import type { DesignProject } from "../types";
import {
  BrandKit,
  DEFAULT_BRAND_KITS,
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
  canUndoApply?: boolean;
  onUndoApply?: () => void;
  showToast?: (msg: string) => void;
}

export const BrandKitModal: React.FC<BrandKitModalProps> = ({
  isOpen,
  onClose,
  currentProject,
  onApplyProject,
  canUndoApply = false,
  onUndoApply,
  showToast,
}) => {
  const { t } = useTranslation();
  const [kits, setKits] = useState<BrandKit[]>(() => loadBrandKits());
  const [selectedId, setSelectedId] = useState<string>(kits[0]?.id ?? "indigo-tech");
  const [applyBg, setApplyBg] = useState(true);
  const [applyTypo, setApplyTypo] = useState(true);
  const [applyColors, setApplyColors] = useState(true);
  const [onlyActiveSlide, setOnlyActiveSlide] = useState(false);
  const [isCreating, setIsCreating] = useState(false);
  const [editingKitId, setEditingKitId] = useState<string | null>(null);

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
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen || !isLoggedIn()) return;
    fetchUserBrandKitsApi()
      .then((remote) => {
        if (Array.isArray(remote)) {
          const nextKits = remote.length > 0 ? remote : DEFAULT_BRAND_KITS;
          setKits(nextKits);
          saveBrandKits(nextKits);
          for (const k of nextKits) {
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
      targetSlideId: onlyActiveSlide ? currentProject.activeSlideId : undefined,
    });
    onApplyProject(updated);
    const affectedCount = onlyActiveSlide ? 1 : updated.slides.length;
    showToast?.(`🎨 Brand Kit "${activeKit.name}" diterapkan ke ${affectedCount} slide!`);
    onClose();
  };

  const uploadBrandAsset = async (file: File, onUrl: (url: string) => void) => {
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
          onUrl(`${API_BASE}${data.url}`);
          return;
        }
      }
    } catch {}
    const reader = new FileReader();
    reader.onload = (ev) => {
      if (typeof ev.target?.result === "string") {
        onUrl(ev.target.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const startEditKit = (kit: BrandKit) => {
    setEditingKitId(kit.id);
    setNewName(kit.name);
    setNewPrimary(kit.primaryColor);
    setNewAccent(kit.accentColor);
    setNewBg(kit.backgroundColor.startsWith("#") ? kit.backgroundColor : "#0f172a");
    setNewText(kit.textColor);
    setNewHeadingFont(kit.headingFont);
    setNewLogoUrl(kit.logoUrl || "");
    setNewCustomFontName(kit.customFontName || "");
    setNewCustomFontUrl(kit.customFontUrl || "");
    setIsCreating(true);
  };

  const handleCreateKit = (e: React.FormEvent) => {
    e.preventDefault();
    const kit: BrandKit = {
      id: editingKitId || `kit_${Date.now()}`,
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
    const next = editingKitId
      ? kits.map((k) => (k.id === editingKitId ? kit : k))
      : [kit, ...kits];
    setKits(next);
    saveBrandKits(next);
    injectCustomBrandFont(kit.customFontName, kit.customFontUrl);
    if (isLoggedIn()) saveUserBrandKitsApi(next).catch(() => {});
    setSelectedId(kit.id);
    setEditingKitId(null);
    setIsCreating(false);
    showToast?.(
      editingKitId
        ? `✏️ Brand Kit "${kit.name}" diperbarui!`
        : `🎨 Brand Kit "${kit.name}" disimpan!`,
    );
  };

  const handleDuplicateKit = (source: BrandKit) => {
    const copy: BrandKit = {
      ...source,
      id: `kit_${Date.now()}`,
      name: `${source.name} (Salinan)`,
    };
    const next = [copy, ...kits];
    setKits(next);
    saveBrandKits(next);
    injectCustomBrandFont(copy.customFontName, copy.customFontUrl);
    if (isLoggedIn()) saveUserBrandKitsApi(next).catch(() => {});
    setSelectedId(copy.id);
    showToast?.(`📋 Brand Kit "${source.name}" diduplikasi!`);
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
              onClick={() => {
                if (isCreating) {
                  setIsCreating(false);
                  setEditingKitId(null);
                } else {
                  setEditingKitId(null);
                  setIsCreating(true);
                }
              }}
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
                <label className="text-[11px] text-slate-400 block mb-1">Upload Logo atau URL (Opsional)</label>
                <div className="flex gap-1.5">
                  <input
                    type="text"
                    value={newLogoUrl}
                    onChange={(e) => setNewLogoUrl(e.target.value)}
                    placeholder="https://.../logo.png"
                    className="flex-1 min-w-0 bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-100"
                  />
                  <label className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-[11px] font-semibold text-slate-200 cursor-pointer shrink-0">
                    File
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) uploadBrandAsset(file, setNewLogoUrl);
                      }}
                    />
                  </label>
                </div>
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
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (!file) return;
                          if (!newCustomFontName.trim()) {
                            setNewCustomFontName(file.name.replace(/\.[^.]+$/, ""));
                          }
                          uploadBrandAsset(file, setNewCustomFontUrl);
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
                {editingKitId ? "Perbarui Brand Kit" : "Simpan Brand Kit"}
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
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          startEditKit(kit);
                        }}
                        title="Edit Brand Kit"
                        className="p-1 text-slate-500 hover:text-cyan-400 rounded"
                      >
                        <Pencil className="w-3 h-3" />
                      </button>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDuplicateKit(kit);
                        }}
                        title="Duplikat Brand Kit"
                        className="p-1 text-slate-500 hover:text-indigo-400 rounded"
                      >
                        <Copy className="w-3 h-3" />
                      </button>
                      {kits.length > 1 && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDeleteKit(kit.id);
                          }}
                          title="Hapus Brand Kit"
                          className="p-1 text-slate-500 hover:text-rose-400 rounded"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      )}
                    </div>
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

          {activeKit && (
            <div
              className="rounded-xl border border-slate-800 p-4 flex items-center justify-between gap-4 overflow-hidden"
              style={{
                background: activeKit.backgroundColor,
                color: activeKit.textColor,
              }}
            >
              <div className="min-w-0">
                <span
                  className="inline-block text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full mb-1.5"
                  style={{ background: activeKit.primaryColor, color: "#fff" }}
                >
                  Pratinjau {activeKit.name}
                </span>
                <h4
                  className="text-sm font-extrabold truncate"
                  style={{
                    fontFamily: activeKit.customFontName
                      ? `"${activeKit.customFontName}", sans-serif`
                      : activeKit.headingFont === "serif"
                        ? "Georgia, serif"
                        : activeKit.headingFont === "mono"
                          ? "monospace"
                          : "sans-serif",
                  }}
                >
                  Judul Slide Contoh — Brand Kit
                </h4>
                <p className="text-[11px] opacity-80 truncate">
                  Teks isi &amp; aksen warna{" "}
                  <span style={{ color: activeKit.accentColor }} className="font-bold">
                    #highlight
                  </span>
                </p>
              </div>
              {activeKit.logoUrl && (
                <img
                  src={activeKit.logoUrl}
                  alt="Logo"
                  className="h-9 w-9 object-contain rounded bg-white/10 p-1 shrink-0"
                />
              )}
            </div>
          )}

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
            <label className="flex items-center gap-1.5 cursor-pointer text-indigo-300">
              <input type="checkbox" checked={onlyActiveSlide} onChange={(e) => setOnlyActiveSlide(e.target.checked)} />
              <span>Hanya slide aktif</span>
            </label>
          </div>
        </div>

        <div className="flex justify-between items-center gap-2 px-5 py-3.5 border-t border-slate-800 bg-slate-900/90">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                const blob = new Blob([JSON.stringify(kits, null, 2)], {
                  type: "application/json;charset=utf-8",
                });
                const url = URL.createObjectURL(blob);
                const a = document.createElement("a");
                a.href = url;
                a.download = "designflow-brand-kits.json";
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
                URL.revokeObjectURL(url);
              }}
              className="px-3 py-2 rounded-xl text-xs font-semibold text-slate-300 bg-slate-800 hover:bg-slate-700 inline-flex items-center gap-1.5"
              title="Ekspor Brand Kits (.json)"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Ekspor</span>
            </button>
            <label
              className="px-3 py-2 rounded-xl text-xs font-semibold text-slate-300 bg-slate-800 hover:bg-slate-700 inline-flex items-center gap-1.5 cursor-pointer"
              title="Impor Brand Kits (.json)"
            >
              <Upload className="w-3.5 h-3.5" />
              <span>Impor</span>
              <input
                type="file"
                accept=".json"
                className="hidden"
                onChange={async (e) => {
                  const file = e.target.files?.[0];
                  if (!file) return;
                  try {
                    const parsed = JSON.parse(await file.text());
                    const arr = Array.isArray(parsed) ? parsed : [parsed];
                    const valid = arr.filter(
                      (k) => k && typeof k.name === "string" && typeof k.primaryColor === "string",
                    );
                    if (valid.length === 0) return;
                    const merged = [
                      ...valid.map((k, idx) => ({
                        ...k,
                        id: k.id || `kit_imp_${Date.now()}_${idx}`,
                      })),
                      ...kits.filter((existing) => !valid.some((v) => v.id === existing.id)),
                    ];
                    setKits(merged);
                    saveBrandKits(merged);
                    for (const k of merged) {
                      injectCustomBrandFont(k.customFontName, k.customFontUrl);
                    }
                    if (isLoggedIn()) saveUserBrandKitsApi(merged).catch(() => {});
                    showToast?.(`✅ ${valid.length} Brand Kit berhasil diimpor!`);
                  } catch {
                    showToast?.("❌ File JSON Brand Kit tidak valid.");
                  }
                  e.target.value = "";
                }}
              />
            </label>
          </div>
          <div className="flex gap-2">
            {canUndoApply && onUndoApply && (
              <button
                type="button"
                onClick={() => {
                  onUndoApply();
                  showToast?.("↩️ Perubahan Brand Kit dibatalkan.");
                }}
                className="px-3 py-2 rounded-xl text-xs font-semibold text-amber-300 bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/30 flex items-center gap-1.5"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Undo Apply</span>
              </button>
            )}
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
    </div>
  );
};
