import React, { useState } from "react";
import {
  X,
  Cloud,
  CloudUpload,
  CloudDownload,
  LogIn,
  LogOut,
  Loader2,
  Trash2,
  Link,
  RefreshCw,
  CheckCircle2,
} from "lucide-react";
import { useCloudSync } from "../hooks/useCloudSync";
import { getShareUrl } from "../utils/apiClient";
import type { DesignProject } from "../types";
import { useDialog } from "./dialogs/DialogProvider";

interface CloudSyncModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentProject: DesignProject;
  onLoadProject: (project: DesignProject) => void;
  onCloudProjectIdChange?: (id: string | null) => void;
  showToast?: (msg: string) => void;
}

export const CloudSyncModal: React.FC<CloudSyncModalProps> = ({
  isOpen,
  onClose,
  currentProject,
  onLoadProject,
  onCloudProjectIdChange,
  showToast,
}) => {
  const { confirm, alert: dialogAlert } = useDialog();
  const {
    isLoggedIn: loggedIn,
    username,
    projects,
    isLoading,
    error,
    login,
    signOut,
    refreshProjects,
    saveToCloud,
    loadFromCloud,
    removeProject,
  } = useCloudSync();

  const [loginInput, setLoginInput] = useState("");
  const [copiedShareUrl, setCopiedShareUrl] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleLogin = async () => {
    if (!loginInput.trim()) return;
    try {
      await login(loginInput.trim());
      showToast?.(`👋 Selamat datang, ${loginInput.trim()}!`);
    } catch {
      /* error shown in hook */
    }
  };

  const handleSave = async () => {
    try {
      const result = await saveToCloud(currentProject);
      onCloudProjectIdChange?.(result.id);
      showToast?.(`☁️ Proyek disimpan ke cloud (ID: ${result.id})`);
    } catch (err: any) {
      dialogAlert({
        title: "Gagal Menyimpan",
        message: err.message,
        variant: "danger",
      });
    }
  };

  const handleLoad = async (id: string) => {
    try {
      const project = await loadFromCloud(id);
      onCloudProjectIdChange?.(id);
      onLoadProject(project);
      showToast?.("✅ Proyek berhasil dimuat dari cloud!");
      onClose();
    } catch (err: any) {
      dialogAlert({
        title: "Gagal Memuat",
        message: err.message,
        variant: "danger",
      });
    }
  };

  const handleDelete = async (id: string, title: string) => {
    const ok = await confirm({
      title: "Hapus Proyek Cloud",
      message: `Hapus "${title}" dari cloud? Tindakan ini tidak dapat dibatalkan.`,
      confirmText: "Hapus",
      variant: "danger",
    });
    if (!ok) return;
    try {
      await removeProject(id);
      showToast?.("🗑️ Proyek dihapus dari cloud.");
    } catch (err: any) {
      dialogAlert({
        title: "Gagal Menghapus",
        message: err.message,
        variant: "danger",
      });
    }
  };

  const handleCopyShareUrl = (shareId: string) => {
    const url = getShareUrl(shareId);
    navigator.clipboard.writeText(url);
    setCopiedShareUrl(shareId);
    showToast?.("🔗 Link berbagi disalin ke clipboard!");
    setTimeout(() => setCopiedShareUrl(null), 2500);
  };

  const handleSignOut = () => {
    signOut();
    showToast?.("Berhasil keluar dari akun cloud.");
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4 select-none animate-in fade-in duration-150">
      <div className="bg-slate-900 border border-slate-800 w-full max-w-lg flex flex-col rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-150 max-h-[calc(100vh-4rem)]">
        {/* Header */}
        <div className="px-5 py-4 border-b border-slate-800 flex items-center justify-between bg-slate-950/40 shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-cyan-500/15 text-cyan-400 border border-cyan-500/20">
              <Cloud className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-white text-base">Cloud Sync</h3>
              <p className="text-xs text-slate-400">
                {loggedIn
                  ? `Masuk sebagai ${username}`
                  : "Simpan & akses proyek dari mana saja"}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {/* Error */}
          {error && (
            <div className="p-3 bg-rose-500/10 border border-rose-500/30 rounded-xl text-xs text-rose-300">
              {error}
            </div>
          )}

          {/* Login form */}
          {!loggedIn ? (
            <div className="space-y-3">
              <p className="text-xs text-slate-400 leading-relaxed">
                Masukkan nama pengguna untuk login atau buat akun baru secara
                otomatis. Tidak perlu password.
              </p>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Nama pengguna (min. 2 karakter)..."
                  value={loginInput}
                  onChange={(e) => setLoginInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") handleLogin();
                  }}
                  className="flex-1 bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-200 outline-none focus:border-cyan-500"
                />
                <button
                  onClick={handleLogin}
                  disabled={!loginInput.trim() || isLoading}
                  className="px-3 py-2 bg-cyan-600 hover:bg-cyan-500 disabled:opacity-40 text-white rounded-lg text-xs font-bold flex items-center gap-1.5"
                >
                  {isLoading ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <LogIn className="w-3.5 h-3.5" />
                  )}
                  <span>Masuk</span>
                </button>
              </div>
            </div>
          ) : (
            <>
              {/* Save current project */}
              <div className="p-3.5 bg-slate-950/60 border border-slate-800 rounded-xl space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-200">
                    Proyek Aktif
                  </span>
                  <span className="text-[10px] text-slate-500 font-mono">
                    {currentProject.slides.length} slide
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 truncate font-medium">
                  {currentProject.title}
                </p>
                <button
                  onClick={handleSave}
                  disabled={isLoading}
                  className="w-full py-2 bg-cyan-600 hover:bg-cyan-500 disabled:opacity-50 text-white rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-colors active:scale-95"
                >
                  {isLoading ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <CloudUpload className="w-3.5 h-3.5" />
                  )}
                  <span>Simpan Salinan Baru ke Cloud</span>
                </button>
              </div>

              {/* Project list */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-300">
                    Proyek Tersimpan ({projects.length})
                  </span>
                  <button
                    onClick={() => refreshProjects()}
                    className="p-1 hover:bg-slate-800 text-slate-400 hover:text-white rounded"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                  </button>
                </div>

                {isLoading && projects.length === 0 ? (
                  <div className="flex items-center justify-center py-6">
                    <Loader2 className="w-5 h-5 animate-spin text-cyan-400" />
                  </div>
                ) : projects.length === 0 ? (
                  <p className="text-xs text-slate-500 text-center py-6">
                    Belum ada proyek tersimpan di cloud.
                  </p>
                ) : (
                  projects.map((p) => (
                    <div
                      key={p.id}
                      className="flex items-center gap-2 p-3 bg-slate-950/60 border border-slate-800 rounded-xl hover:border-slate-700 transition-colors"
                    >
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-semibold text-slate-200 truncate">
                          {p.title}
                        </p>
                        <p className="text-[10px] text-slate-500 font-mono truncate">
                          {p.id}
                        </p>
                      </div>
                      <div className="flex items-center gap-1 shrink-0">
                        {(p.share_id || p.shareId) && (
                          <button
                            onClick={() =>
                              handleCopyShareUrl((p.share_id || p.shareId)!)
                            }
                            title="Salin link berbagi"
                            className="p-1.5 hover:bg-slate-800 rounded-lg transition-colors"
                          >
                            {copiedShareUrl === (p.share_id || p.shareId) ? (
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                            ) : (
                              <Link className="w-3.5 h-3.5 text-cyan-400" />
                            )}
                          </button>
                        )}
                        <button
                          onClick={() => handleLoad(p.id)}
                          title="Muat proyek ini"
                          className="p-1.5 hover:bg-slate-800 rounded-lg transition-colors"
                        >
                          <CloudDownload className="w-3.5 h-3.5 text-indigo-400" />
                        </button>
                        <button
                          onClick={() => handleDelete(p.id, p.title)}
                          title="Hapus dari cloud"
                          className="p-1.5 hover:bg-rose-500/20 rounded-lg transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5 text-rose-400" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Sign out */}
              <button
                onClick={handleSignOut}
                className="w-full py-2 border border-slate-700 hover:bg-slate-800 text-slate-400 hover:text-white rounded-lg text-xs font-medium flex items-center justify-center gap-1.5 transition-colors"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Keluar dari Akun Cloud</span>
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
