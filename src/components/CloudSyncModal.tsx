import React, { useState, useEffect } from "react";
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
  Lock,
  Eye,
  EyeOff,
  Search,
  RotateCcw,
  Clock,
  ShieldCheck,
  FolderOpen,
  Settings,
  HardDrive,
  Download,
  Activity,
  FileCheck,
} from "lucide-react";
import { useCloudSync } from "../hooks/useCloudSync";
import {
  getShareUrl,
  triggerDatabaseBackup,
  listDatabaseBackups,
  deleteDatabaseBackup,
  pruneDatabaseBackups,
  getUploadStorageStats,
  cleanupOrphanUploadsApi,
  DatabaseBackupItem,
} from "../utils/apiClient";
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
    trashProjects,
    isLoading,
    error,
    login,
    signOut,
    refreshProjects,
    refreshTrash,
    saveToCloud,
    loadFromCloud,
    removeProject,
    restoreFromTrash,
    permanentlyRemove,
    emptyAllTrash,
  } = useCloudSync();

  const [activeTab, setActiveTab] = useState<"projects" | "trash" | "share" | "admin">("projects");
  const [loginUsername, setLoginUsername] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<"updated_desc" | "updated_asc" | "title_asc" | "title_desc">("updated_desc");

  // Share protection configuration
  const [sharePassword, setSharePassword] = useState("");
  const [shareExpiryHours, setShareExpiryHours] = useState<number>(0);
  const [copiedShareUrl, setCopiedShareUrl] = useState<string | null>(null);

  // Admin maintenance state
  const [adminSecret, setAdminSecret] = useState<string>(() => localStorage.getItem("designflow_admin_secret") || "");
  const [backupsList, setBackupsList] = useState<DatabaseBackupItem[]>([]);
  const [uploadStats, setUploadStats] = useState<any | null>(null);
  const [adminLoading, setAdminLoading] = useState(false);

  useEffect(() => {
    if (isOpen && loggedIn) {
      refreshProjects(false, { q: searchQuery, sort: sortBy });
      if (activeTab === "trash") refreshTrash();
      if (activeTab === "admin") fetchAdminData();
    }
  }, [isOpen, loggedIn, activeTab, sortBy]);

  const fetchAdminData = async () => {
    setAdminLoading(true);
    try {
      const bRes = await listDatabaseBackups(adminSecret || undefined);
      setBackupsList(bRes.backups || []);
      const uRes = await getUploadStorageStats(adminSecret || undefined);
      setUploadStats(uRes.stats);
    } catch (err: any) {
      console.warn("Admin data fetch note:", err);
    } finally {
      setAdminLoading(false);
    }
  };

  const handleSaveAdminSecret = (sec: string) => {
    setAdminSecret(sec);
    localStorage.setItem("designflow_admin_secret", sec);
  };

  const handleTriggerBackup = async () => {
    setAdminLoading(true);
    try {
      const res = await triggerDatabaseBackup(adminSecret || undefined);
      showToast?.(`💾 Snapshot dibuat: ${res.backup.filename}`);
      await fetchAdminData();
    } catch (err: any) {
      dialogAlert({
        title: "Gagal Membuat Cadangan",
        message: err.message,
        variant: "danger",
      });
    } finally {
      setAdminLoading(false);
    }
  };

  const handlePruneBackups = async () => {
    setAdminLoading(true);
    try {
      const res = await pruneDatabaseBackups({ retentionDays: 7, minKeep: 3 }, adminSecret || undefined);
      showToast?.(`🧹 Selesai memangkas: ${res.deletedCount} file cadangan lama dibersihkan.`);
      await fetchAdminData();
    } catch (err: any) {
      dialogAlert({
        title: "Gagal Memangkas",
        message: err.message,
        variant: "danger",
      });
    } finally {
      setAdminLoading(false);
    }
  };

  const handleDeleteBackup = async (filename: string) => {
    const ok = await confirm({
      title: "Hapus File Cadangan",
      message: `Hapus berkas ${filename}?`,
      confirmText: "Hapus",
      variant: "danger",
    });
    if (!ok) return;
    try {
      await deleteDatabaseBackup(filename, adminSecret || undefined);
      showToast?.("Berkas cadangan dihapus.");
      await fetchAdminData();
    } catch (err: any) {
      dialogAlert({
        title: "Gagal Menghapus",
        message: err.message,
        variant: "danger",
      });
    }
  };

  const handleCleanupOrphans = async () => {
    const ok = await confirm({
      title: "Bersihkan Berkas Yatim",
      message: "Hapus semua file gambar di server yang sudah tidak dipakai oleh proyek mana pun?",
      confirmText: "Bersihkan Sekarang",
      variant: "danger",
    });
    if (!ok) return;
    setAdminLoading(true);
    try {
      const res = await cleanupOrphanUploadsApi(false, adminSecret || undefined);
      showToast?.(`✨ Pembersihan selesai: ${res.deletedFiles.length} file dihapus (${Math.round(res.freedBytes / 1024)} KB dihemat).`);
      await fetchAdminData();
    } catch (err: any) {
      dialogAlert({
        title: "Gagal Membersihkan",
        message: err.message,
        variant: "danger",
      });
    } finally {
      setAdminLoading(false);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    refreshProjects(false, { q: searchQuery, sort: sortBy });
  };

  if (!isOpen) return null;

  const handleLogin = async () => {
    if (!loginUsername.trim()) return;
    try {
      await login(loginUsername.trim(), loginPassword || undefined);
      showToast?.(`👋 Selamat datang, ${loginUsername.trim()}!`);
    } catch {
      /* error shown in hook */
    }
  };

  const handleSave = async () => {
    try {
      const expiryTimestamp =
        shareExpiryHours > 0 ? Math.floor(Date.now() / 1000) + shareExpiryHours * 3600 : undefined;

      const result = await saveToCloud(currentProject, {
        sharePassword: sharePassword || undefined,
        shareExpiresAt: expiryTimestamp,
      });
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
      title: "Pindahkan ke Tempat Sampah",
      message: `Pindahkan "${title}" ke tempat sampah cloud? Anda masih bisa memulihkannya nanti.`,
      confirmText: "Hapus",
      variant: "danger",
    });
    if (!ok) return;
    try {
      await removeProject(id);
      showToast?.("🗑️ Proyek dipindahkan ke tempat sampah.");
    } catch (err: any) {
      dialogAlert({
        title: "Gagal Menghapus",
        message: err.message,
        variant: "danger",
      });
    }
  };

  const handleRestore = async (id: string, title: string) => {
    try {
      await restoreFromTrash(id);
      showToast?.(`♻️ Proyek "${title}" berhasil dipulihkan!`);
    } catch (err: any) {
      dialogAlert({
        title: "Gagal Memulihkan",
        message: err.message,
        variant: "danger",
      });
    }
  };

  const handlePermanentDelete = async (id: string, title: string) => {
    const ok = await confirm({
      title: "Hapus Permanen",
      message: `Hapus permanen "${title}" dari basis data cloud? Tindakan ini TIDAK DAPAT dibatalkan!`,
      confirmText: "Hapus Permanen",
      variant: "danger",
    });
    if (!ok) return;
    try {
      await permanentlyRemove(id);
      showToast?.("🔥 Proyek dihapus secara permanen.");
    } catch (err: any) {
      dialogAlert({
        title: "Gagal Menghapus",
        message: err.message,
        variant: "danger",
      });
    }
  };

  const handleEmptyTrash = async () => {
    const ok = await confirm({
      title: "Kosongkan Tempat Sampah",
      message: "Hapus permanen semua proyek di tempat sampah? Tindakan ini tidak dapat dibatalkan.",
      confirmText: "Kosongkan",
      variant: "danger",
    });
    if (!ok) return;
    try {
      await emptyAllTrash();
      showToast?.("✨ Tempat sampah berhasil dikosongkan.");
    } catch (err: any) {
      dialogAlert({
        title: "Gagal Mengosongkan",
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
      <div className="bg-slate-900 border border-slate-800 w-full max-w-xl flex flex-col rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-150 max-h-[calc(100vh-4rem)]">
        {/* Header */}
        <div className="px-5 py-4 border-b border-slate-800 flex items-center justify-between bg-slate-950/40 shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-cyan-500/15 text-cyan-400 border border-cyan-500/20">
              <Cloud className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-white text-base">Cloud Sync & Storage</h3>
              <p className="text-xs text-slate-400">
                {loggedIn
                  ? `Masuk sebagai ${username}`
                  : "Simpan & akses proyek dari mana saja"}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Selector when logged in */}
        {loggedIn && (
          <div className="flex items-center border-b border-slate-800 bg-slate-950/60 px-5 pt-2 gap-2 shrink-0 overflow-x-auto">
            <button
              onClick={() => setActiveTab("projects")}
              className={`pb-2.5 px-3 text-xs font-semibold border-b-2 flex items-center gap-1.5 transition-colors whitespace-nowrap ${
                activeTab === "projects"
                  ? "border-cyan-400 text-cyan-400"
                  : "border-transparent text-slate-400 hover:text-slate-200"
              }`}
            >
              <FolderOpen className="w-3.5 h-3.5" />
              <span>Proyek ({projects.length})</span>
            </button>
            <button
              onClick={() => {
                setActiveTab("trash");
                refreshTrash();
              }}
              className={`pb-2.5 px-3 text-xs font-semibold border-b-2 flex items-center gap-1.5 transition-colors whitespace-nowrap ${
                activeTab === "trash"
                  ? "border-rose-400 text-rose-400"
                  : "border-transparent text-slate-400 hover:text-slate-200"
              }`}
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Sampah ({trashProjects.length})</span>
            </button>
            <button
              onClick={() => setActiveTab("share")}
              className={`pb-2.5 px-3 text-xs font-semibold border-b-2 flex items-center gap-1.5 transition-colors whitespace-nowrap ${
                activeTab === "share"
                  ? "border-amber-400 text-amber-400"
                  : "border-transparent text-slate-400 hover:text-slate-200"
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Proteksi Tautan</span>
            </button>
            <button
              onClick={() => {
                setActiveTab("admin");
                fetchAdminData();
              }}
              className={`pb-2.5 px-3 text-xs font-semibold border-b-2 flex items-center gap-1.5 transition-colors whitespace-nowrap ${
                activeTab === "admin"
                  ? "border-indigo-400 text-indigo-400"
                  : "border-transparent text-slate-400 hover:text-slate-200"
              }`}
            >
              <Settings className="w-3.5 h-3.5" />
              <span>Admin & Cadangan</span>
            </button>
          </div>
        )}

        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {/* Error */}
          {error && (
            <div className="p-3 bg-rose-500/10 border border-rose-500/30 rounded-xl text-xs text-rose-300">
              {error}
            </div>
          )}

          {/* Login form */}
          {!loggedIn ? (
            <div className="space-y-4">
              <p className="text-xs text-slate-400 leading-relaxed">
                Masuk ke akun Anda untuk menyinkronkan presentasi. Jika menggunakan kata sandi, akun Anda dilindungi dengan enkripsi Argon2id.
              </p>
              <div className="space-y-2.5">
                <div>
                  <label className="text-[11px] font-semibold text-slate-300 mb-1 block">
                    Nama Pengguna
                  </label>
                  <input
                    type="text"
                    placeholder="Nama pengguna..."
                    value={loginUsername}
                    onChange={(e) => setLoginUsername(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-200 outline-none focus:border-cyan-500"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-slate-300 mb-1 block">
                    Kata Sandi (Opsional)
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      placeholder="Masukkan kata sandi..."
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") handleLogin();
                      }}
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 pr-9 text-xs text-slate-200 outline-none focus:border-cyan-500"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200"
                    >
                      {showPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>

                <button
                  onClick={handleLogin}
                  disabled={!loginUsername.trim() || isLoading}
                  className="w-full py-2.5 mt-2 bg-cyan-600 hover:bg-cyan-500 disabled:opacity-40 text-white rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
                >
                  {isLoading ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <LogIn className="w-3.5 h-3.5" />
                  )}
                  <span>Masuk / Buat Akun</span>
                </button>
              </div>
            </div>
          ) : activeTab === "projects" ? (
            <>
              {/* Save current project */}
              <div className="p-3.5 bg-slate-950/60 border border-slate-800 rounded-xl space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-200">
                    Proyek di Kanvas Sekarang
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

              {/* Search & Sort Filters */}
              <form onSubmit={handleSearch} className="flex gap-2">
                <div className="relative flex-1">
                  <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Cari judul proyek..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg pl-8 pr-3 py-1.5 text-xs text-slate-200 outline-none focus:border-cyan-500"
                  />
                </div>
                <select
                  value={sortBy}
                  onChange={(e: any) => setSortBy(e.target.value)}
                  className="bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-300 outline-none focus:border-cyan-500"
                >
                  <option value="updated_desc">Terbaru</option>
                  <option value="updated_asc">Terlama</option>
                  <option value="title_asc">Judul (A-Z)</option>
                  <option value="title_desc">Judul (Z-A)</option>
                </select>
                <button
                  type="button"
                  onClick={() => refreshProjects(false, { q: searchQuery, sort: sortBy })}
                  className="p-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg transition-colors"
                  title="Segarkan daftar"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                </button>
              </form>

              {/* Projects List */}
              <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
                {isLoading && projects.length === 0 ? (
                  <div className="flex items-center justify-center py-6">
                    <Loader2 className="w-5 h-5 animate-spin text-cyan-400" />
                  </div>
                ) : projects.length === 0 ? (
                  <p className="text-xs text-slate-500 text-center py-6">
                    {searchQuery ? "Tidak ada proyek yang sesuai pencarian." : "Belum ada proyek tersimpan di cloud."}
                  </p>
                ) : (
                  projects.map((p) => (
                    <div
                      key={p.id}
                      className="flex items-center gap-2.5 p-3 bg-slate-950/60 border border-slate-800 rounded-xl hover:border-slate-700 transition-colors"
                    >
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1.5">
                          <p className="text-xs font-semibold text-slate-200 truncate">
                            {p.title}
                          </p>
                          {Boolean(p.has_password) && (
                            <span title="Dilindungi Kata Sandi">
                              <Lock className="w-3 h-3 text-amber-400 shrink-0" />
                            </span>
                          )}
                        </div>
                        <p className="text-[10px] text-slate-500 font-mono truncate">
                          {p.id}
                        </p>
                      </div>
                      <div className="flex items-center gap-1 shrink-0">
                        {(p.share_id || p.shareId) && (
                          <button
                            onClick={() => handleCopyShareUrl((p.share_id || p.shareId)!)}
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
                          title="Pindahkan ke tempat sampah"
                          className="p-1.5 hover:bg-rose-500/20 rounded-lg transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5 text-rose-400" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </>
          ) : activeTab === "trash" ? (
            /* Trash Bin View */
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-rose-400">
                  Tempat Sampah ({trashProjects.length})
                </span>
                {trashProjects.length > 0 && (
                  <button
                    onClick={handleEmptyTrash}
                    className="text-[11px] text-rose-400 hover:text-rose-300 font-semibold px-2 py-1 bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/20 rounded-lg transition-colors"
                  >
                    Kosongkan Semua
                  </button>
                )}
              </div>

              <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
                {trashProjects.length === 0 ? (
                  <p className="text-xs text-slate-500 text-center py-8">
                    Tempat sampah kosong.
                  </p>
                ) : (
                  trashProjects.map((p) => (
                    <div
                      key={p.id}
                      className="flex items-center gap-2 p-3 bg-slate-950/40 border border-slate-800/80 rounded-xl"
                    >
                      <div className="flex-1 min-w-0 opacity-75">
                        <p className="text-xs font-semibold text-slate-300 line-through truncate">
                          {p.title}
                        </p>
                        <p className="text-[10px] text-slate-500 font-mono truncate">
                          {p.id}
                        </p>
                      </div>
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          onClick={() => handleRestore(p.id, p.title)}
                          title="Pulihkan proyek"
                          className="p-1.5 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 rounded-lg transition-colors"
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handlePermanentDelete(p.id, p.title)}
                          title="Hapus permanen"
                          className="p-1.5 hover:bg-rose-500/20 text-rose-400 rounded-lg transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          ) : activeTab === "share" ? (
            /* Share Link Security Settings */
            <div className="space-y-4">
              <p className="text-xs text-slate-400 leading-relaxed">
                Konfigurasikan keamanan tautan saat Anda menyimpan salinan baru ke cloud:
              </p>

              <div className="p-3.5 bg-slate-950/60 border border-slate-800 rounded-xl space-y-3">
                <div>
                  <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5 mb-1.5">
                    <Lock className="w-3.5 h-3.5 text-amber-400" />
                    <span>Kata Sandi Tautan (Opsional)</span>
                  </label>
                  <input
                    type="password"
                    placeholder="Kosongkan jika ingin link publik bebas..."
                    value={sharePassword}
                    onChange={(e) => setSharePassword(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-slate-200 outline-none focus:border-amber-400"
                  />
                  <p className="text-[10px] text-slate-500 mt-1">
                    Jika diisi, pengunjung tautan harus memasukkan sandi ini untuk membuka presentasi.
                  </p>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5 mb-1.5">
                    <Clock className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Masa Berlaku Tautan</span>
                  </label>
                  <select
                    value={shareExpiryHours}
                    onChange={(e) => setShareExpiryHours(Number(e.target.value))}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-slate-200 outline-none focus:border-cyan-400"
                  >
                    <option value={0}>Selamanya (Tidak pernah kedaluwarsa)</option>
                    <option value={24}>24 Jam</option>
                    <option value={72}>3 Hari</option>
                    <option value={168}>7 Hari (1 Minggu)</option>
                    <option value={720}>30 Hari (1 Bulan)</option>
                  </select>
                </div>
              </div>

              <button
                onClick={handleSave}
                disabled={isLoading}
                className="w-full py-2 bg-amber-600 hover:bg-amber-500 text-white rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Simpan Proyek dengan Pengaturan Proteksi Ini</span>
              </button>
            </div>
          ) : (
            /* Admin & Server Maintenance */
            <div className="space-y-4">
              <div className="p-3 bg-indigo-950/40 border border-indigo-800/60 rounded-xl space-y-2">
                <span className="text-xs font-bold text-indigo-300 flex items-center gap-1.5">
                  <Lock className="w-3.5 h-3.5" />
                  <span>Kunci Rahasia Admin (Admin Secret)</span>
                </span>
                <input
                  type="password"
                  placeholder="Kunci rahasia admin..."
                  value={adminSecret}
                  onChange={(e) => handleSaveAdminSecret(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-slate-200 outline-none focus:border-indigo-400"
                />
              </div>

              {/* Database Backups */}
              <div className="p-3.5 bg-slate-950/60 border border-slate-800 rounded-xl space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-200 flex items-center gap-1.5">
                    <HardDrive className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Cadangan SQLite (VACUUM INTO)</span>
                  </span>
                  <div className="flex gap-1.5">
                    <button
                      onClick={handleTriggerBackup}
                      disabled={adminLoading}
                      className="px-2.5 py-1 bg-cyan-600 hover:bg-cyan-500 text-white text-[11px] font-bold rounded-lg transition-colors flex items-center gap-1"
                    >
                      <Download className="w-3 h-3" />
                      <span>Buat Snapshot</span>
                    </button>
                    <button
                      onClick={handlePruneBackups}
                      disabled={adminLoading}
                      className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 text-[11px] font-medium rounded-lg transition-colors"
                      title="Pangkas cadangan lebih dari 7 hari"
                    >
                      Pangkas Lama
                    </button>
                  </div>
                </div>

                <div className="space-y-1.5 max-h-36 overflow-y-auto pr-1">
                  {backupsList.length === 0 ? (
                    <p className="text-[11px] text-slate-500 text-center py-3">Belum ada berkas cadangan.</p>
                  ) : (
                    backupsList.map((b) => (
                      <div
                        key={b.filename}
                        className="flex items-center justify-between p-2 bg-slate-900 border border-slate-800 rounded-lg text-xs"
                      >
                        <div className="min-w-0">
                          <p className="font-mono text-[11px] text-slate-300 truncate">{b.filename}</p>
                          <p className="text-[10px] text-slate-500">
                            {Math.round(b.size / 1024)} KB • {new Date(b.createdAt).toLocaleString()}
                          </p>
                        </div>
                        <div className="flex items-center gap-1 shrink-0">
                          <a
                            href={`/api/admin/backups/${b.filename}/download`}
                            download
                            className="p-1 hover:bg-slate-800 text-cyan-400 rounded"
                            title="Unduh berkas basis data"
                          >
                            <Download className="w-3.5 h-3.5" />
                          </a>
                          <button
                            onClick={() => handleDeleteBackup(b.filename)}
                            className="p-1 hover:bg-rose-500/20 text-rose-400 rounded"
                            title="Hapus cadangan"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* Uploads storage & orphan cleanup */}
              {uploadStats && (
                <div className="p-3.5 bg-slate-950/60 border border-slate-800 rounded-xl space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-200 flex items-center gap-1.5">
                      <FileCheck className="w-3.5 h-3.5 text-indigo-400" />
                      <span>Penyimpanan Berkas Gambar</span>
                    </span>
                    <button
                      onClick={handleCleanupOrphans}
                      disabled={adminLoading || uploadStats.orphanCount === 0}
                      className="px-2.5 py-1 bg-rose-600 hover:bg-rose-500 disabled:opacity-40 text-white text-[11px] font-bold rounded-lg transition-colors"
                    >
                      Bersihkan {uploadStats.orphanCount} File Yatim
                    </button>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-[11px]">
                    <div className="p-2 bg-slate-900 border border-slate-800 rounded-lg">
                      <span className="text-slate-400 block">Total Berkas</span>
                      <span className="font-bold text-white">
                        {uploadStats.totalFiles} ({Math.round(uploadStats.totalSizeBytes / 1024)} KB)
                      </span>
                    </div>
                    <div className="p-2 bg-slate-900 border border-slate-800 rounded-lg">
                      <span className="text-slate-400 block">Berkas Yatim (Tak Terpakai)</span>
                      <span className="font-bold text-amber-400">
                        {uploadStats.orphanCount} ({Math.round(uploadStats.orphanSizeBytes / 1024)} KB)
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Sign out */}
          {loggedIn && (
            <button
              onClick={handleSignOut}
              className="w-full py-2 border border-slate-700 hover:bg-slate-800 text-slate-400 hover:text-white rounded-lg text-xs font-medium flex items-center justify-center gap-1.5 transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Keluar dari Akun Cloud</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
