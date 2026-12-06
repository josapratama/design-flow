import React, { useState, useEffect, useRef } from "react";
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
  FileCheck,
  Database,
} from "lucide-react";
import { useCloudSync } from "../hooks/useCloudSync";
import {
  getShareUrl,
  AUTH_HUB_URL,
  loginWithAuthHubSso,
  triggerDatabaseBackup,
  listDatabaseBackups,
  deleteDatabaseBackup,
  pruneDatabaseBackups,
  getUploadStorageStats,
  cleanupOrphanUploadsApi,
  getDatabaseDetailedStatus,
  DatabaseDetailedStatus,
  DatabaseBackupItem,
} from "../utils/apiClient";
import type { DesignProject } from "../types";
import { useDialog } from "./dialogs/DialogProvider";
import { useTranslation } from "../i18n/PolyglotContext";
import { getQrCodeUrl, getQrCodeSvgString } from "../utils/qrGenerator";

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
  const { t } = useTranslation();

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      if (target?.tagName === "INPUT" || target?.tagName === "TEXTAREA" || target?.tagName === "SELECT") {
        if (e.key === "Escape") target.blur();
        return;
      }
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);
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
    syncToCloud,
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

  // Admin maintenance state (disimpan di sessionStorage agar tidak persisten lintas sesi)
  const [adminSecret, setAdminSecret] = useState<string>(() => {
    try {
      localStorage.removeItem("designflow_admin_secret");
      return sessionStorage.getItem("designflow_admin_secret") || "";
    } catch {
      return "";
    }
  });
  const [backupsList, setBackupsList] = useState<DatabaseBackupItem[]>([]);
  const [dbStatus, setDbStatus] = useState<DatabaseDetailedStatus | null>(null);
  const [uploadStats, setUploadStats] = useState<any | null>(null);
  const [adminLoading, setAdminLoading] = useState(false);
  const searchTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (!isOpen || !loggedIn) return;
    if (activeTab === "trash") refreshTrash();
    if (activeTab === "admin") fetchAdminData();
  }, [isOpen, loggedIn, activeTab]);

  useEffect(() => {
    if (!isOpen || !loggedIn) return;
    if (searchTimerRef.current) clearTimeout(searchTimerRef.current);
    const delay = searchQuery ? 300 : 0;
    searchTimerRef.current = setTimeout(() => {
      searchTimerRef.current = null;
      refreshProjects(false, { q: searchQuery, sort: sortBy });
    }, delay);
    return () => {
      if (searchTimerRef.current) {
        clearTimeout(searchTimerRef.current);
        searchTimerRef.current = null;
      }
    };
  }, [isOpen, loggedIn, searchQuery, sortBy]);

  const fetchAdminData = async () => {
    setAdminLoading(true);
    try {
      const bRes = await listDatabaseBackups(adminSecret || undefined);
      setBackupsList(bRes.backups || []);
      const uRes = await getUploadStorageStats(adminSecret || undefined);
      setUploadStats(uRes.stats);
      try {
        const dRes = await getDatabaseDetailedStatus();
        setDbStatus(dRes);
      } catch {}
    } catch (err: any) {
      console.warn("Admin data fetch note:", err);
    } finally {
      setAdminLoading(false);
    }
  };

  const handleSaveAdminSecret = (sec: string) => {
    setAdminSecret(sec);
    try {
      if (sec) sessionStorage.setItem("designflow_admin_secret", sec);
      else sessionStorage.removeItem("designflow_admin_secret");
    } catch {}
  };

  const handleTriggerBackup = async () => {
    setAdminLoading(true);
    try {
      const res = await triggerDatabaseBackup(adminSecret || undefined);
      showToast?.(`💾 ${res.backup.filename}`);
      await fetchAdminData();
    } catch (err: any) {
      dialogAlert({
        title: t("common.error", { defaultValue: "Gagal" }),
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
      showToast?.(`🧹 ${res.deletedCount} files`);
      await fetchAdminData();
    } catch (err: any) {
      dialogAlert({
        title: t("common.error", { defaultValue: "Gagal" }),
        message: err.message,
        variant: "danger",
      });
    } finally {
      setAdminLoading(false);
    }
  };

  const handleDeleteBackup = async (filename: string) => {
    const ok = await confirm({
      title: t("cloudSync.deleteBackup"),
      message: `${filename}?`,
      confirmText: t("common.delete"),
      variant: "danger",
    });
    if (!ok) return;
    try {
      await deleteDatabaseBackup(filename, adminSecret || undefined);
      await fetchAdminData();
    } catch (err: any) {
      dialogAlert({
        title: t("common.error", { defaultValue: "Gagal" }),
        message: err.message,
        variant: "danger",
      });
    }
  };

  const handleCleanupOrphans = async () => {
    const ok = await confirm({
      title: t("cloudSync.cleanOrphanFiles", { count: uploadStats?.orphanCount || 0 }),
      message: t("common.confirm"),
      confirmText: t("common.delete"),
      variant: "danger",
    });
    if (!ok) return;
    setAdminLoading(true);
    try {
      const res = await cleanupOrphanUploadsApi(false, adminSecret || undefined);
      showToast?.(`✨ ${res.deletedFiles.length} files (${Math.round(res.freedBytes / 1024)} KB)`);
      await fetchAdminData();
    } catch (err: any) {
      dialogAlert({
        title: t("common.error", { defaultValue: "Gagal" }),
        message: err.message,
        variant: "danger",
      });
    } finally {
      setAdminLoading(false);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchTimerRef.current) {
      clearTimeout(searchTimerRef.current);
      searchTimerRef.current = null;
    }
    refreshProjects(false, { q: searchQuery, sort: sortBy });
  };

  if (!isOpen) return null;

  const handleLogin = async () => {
    if (!loginUsername.trim()) return;
    try {
      await login(loginUsername.trim(), loginPassword || undefined);
      showToast?.(`👋 ${loginUsername.trim()}!`);
    } catch {
      /* error shown in hook */
    }
  };

  const handleSave = async () => {
    try {
      const expiryTimestamp =
        shareExpiryHours > 0 ? Math.floor(Date.now() / 1000) + shareExpiryHours * 3600 : undefined;

      const existingCloud = projects.find((p) => p.id === currentProject.id);
      if (existingCloud) {
        await syncToCloud(currentProject.id, currentProject, {
          sharePassword: sharePassword || undefined,
          shareExpiresAt: expiryTimestamp,
        });
        onCloudProjectIdChange?.(currentProject.id);
        showToast?.(`☁️ Proyek "${currentProject.title}" & proteksi diperbarui!`);
      } else {
        const result = await saveToCloud(currentProject, {
          sharePassword: sharePassword || undefined,
          shareExpiresAt: expiryTimestamp,
        });
        onCloudProjectIdChange?.(result.id);
        showToast?.(`☁️ ID: ${result.id}`);
      }
    } catch (err: any) {
      dialogAlert({
        title: t("common.error", { defaultValue: "Gagal" }),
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
      showToast?.("✅ " + t("common.done"));
      onClose();
    } catch (err: any) {
      dialogAlert({
        title: t("common.error", { defaultValue: "Gagal" }),
        message: err.message,
        variant: "danger",
      });
    }
  };

  const handleDelete = async (id: string, title: string) => {
    const ok = await confirm({
      title: t("cloudSync.moveToTrash"),
      message: `"${title}"?`,
      confirmText: t("common.delete"),
      variant: "danger",
    });
    if (!ok) return;
    try {
      await removeProject(id);
    } catch (err: any) {
      dialogAlert({
        title: t("common.error", { defaultValue: "Gagal" }),
        message: err.message,
        variant: "danger",
      });
    }
  };

  const handleRestore = async (id: string, title: string) => {
    try {
      await restoreFromTrash(id);
      showToast?.(`♻️ "${title}"`);
    } catch (err: any) {
      dialogAlert({
        title: t("common.error", { defaultValue: "Gagal" }),
        message: err.message,
        variant: "danger",
      });
    }
  };

  const handlePermanentDelete = async (id: string, title: string) => {
    const ok = await confirm({
      title: t("cloudSync.deletePermanent"),
      message: `"${title}"?`,
      confirmText: t("cloudSync.deletePermanent"),
      variant: "danger",
    });
    if (!ok) return;
    try {
      await permanentlyRemove(id);
    } catch (err: any) {
      dialogAlert({
        title: t("common.error", { defaultValue: "Gagal" }),
        message: err.message,
        variant: "danger",
      });
    }
  };

  const handleEmptyTrash = async () => {
    const ok = await confirm({
      title: t("cloudSync.emptyAllTrash"),
      message: t("common.confirm"),
      confirmText: t("cloudSync.emptyAllTrash"),
      variant: "danger",
    });
    if (!ok) return;
    try {
      await emptyAllTrash();
    } catch (err: any) {
      dialogAlert({
        title: t("common.error", { defaultValue: "Gagal" }),
        message: err.message,
        variant: "danger",
      });
    }
  };

  const handleCopyShareUrl = (shareId: string) => {
    const url = getShareUrl(shareId);
    navigator.clipboard.writeText(url);
    setCopiedShareUrl(shareId);
    showToast?.("🔗 " + t("common.copied"));
    setTimeout(() => setCopiedShareUrl(null), 2500);
  };

  const handleSignOut = () => {
    signOut();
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
              <h3 className="font-bold text-white text-base">{t("cloudSync.title")}</h3>
              <p className="text-xs text-slate-400">
                {loggedIn
                  ? t("cloudSync.subtitleLoggedIn", { username: username || "" })
                  : t("cloudSync.subtitleLoggedOut")}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {dbStatus?.engine && (
              <span
                className={`hidden sm:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${
                  dbStatus.engine === "postgresql"
                    ? "bg-emerald-500/15 text-emerald-400 border-emerald-500/30"
                    : "bg-cyan-500/15 text-cyan-400 border-cyan-500/30"
                }`}
                title={dbStatus.engine === "postgresql" ? "PostgreSQL Connected" : "SQLite Local Engine Active"}
              >
                <span className={`w-1.5 h-1.5 rounded-full ${dbStatus.engine === "postgresql" ? "bg-emerald-400 animate-pulse" : "bg-cyan-400"}`} />
                <span>{dbStatus.engine === "postgresql" ? "PostgreSQL" : "SQLite"}</span>
              </span>
            )}
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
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
              <span>{t("cloudSync.tabProjects")} ({projects.length})</span>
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
              <span>{t("cloudSync.tabTrash")} ({trashProjects.length})</span>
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
              <span>{t("cloudSync.tabShare")}</span>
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
              <span>{t("cloudSync.tabAdmin")}</span>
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
                {t("cloudSync.loginDesc")}
              </p>
              <div className="space-y-2.5">
                <div>
                  <label className="text-[11px] font-semibold text-slate-300 mb-1 block">
                    {t("cloudSync.usernameLabel")}
                  </label>
                  <input
                    type="text"
                    placeholder={t("cloudSync.usernamePlaceholder")}
                    value={loginUsername}
                    onChange={(e) => setLoginUsername(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-200 outline-none focus:border-cyan-500"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-slate-300 mb-1 block">
                    {t("cloudSync.passwordLabel")}
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      placeholder={t("cloudSync.passwordPlaceholder")}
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
                  <span>{t("cloudSync.loginButton")}</span>
                </button>

                <div className="relative flex items-center py-2">
                  <div className="flex-grow border-t border-slate-800" />
                  <span className="shrink mx-2 text-[10px] uppercase tracking-wider text-slate-500">
                    atau
                  </span>
                  <div className="flex-grow border-t border-slate-800" />
                </div>

                <button
                  type="button"
                  onClick={() => {
                    const redirectUri = encodeURIComponent(`${window.location.origin}/`);
                    window.location.href = `${AUTH_HUB_URL}/oauth/authorize?client_slug=design-flow&redirect_uri=${redirectUri}&response_type=code&state=sso`;
                  }}
                  className="w-full py-2.5 bg-indigo-600/20 hover:bg-indigo-600/30 border border-indigo-500/40 text-indigo-300 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
                >
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>{t("authHub.ssoButton")}</span>
                </button>
              </div>
            </div>
          ) : activeTab === "projects" ? (
            <>
              {/* Save current project */}
              <div className="p-3.5 bg-slate-950/60 border border-slate-800 rounded-xl space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-200">
                    {t("cloudSync.canvasProject")}
                  </span>
                  <span className="text-[10px] text-slate-500 font-mono">
                    {t("cloudSync.slidesCount", { count: currentProject.slides.length })}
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
                  <span>{t("cloudSync.saveNewCopy")}</span>
                </button>
              </div>

              {/* Search & Sort Filters */}
              <form onSubmit={handleSearch} className="flex gap-2">
                <div className="relative flex-1">
                  <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    placeholder={t("cloudSync.searchPlaceholder")}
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
                  <option value="updated_desc">{t("cloudSync.sortLatest")}</option>
                  <option value="updated_asc">{t("cloudSync.sortOldest")}</option>
                  <option value="title_asc">{t("cloudSync.sortTitleAsc")}</option>
                  <option value="title_desc">{t("cloudSync.sortTitleDesc")}</option>
                </select>
                <button
                  type="button"
                  onClick={() => refreshProjects(false, { q: searchQuery, sort: sortBy })}
                  className="p-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg transition-colors"
                  title={t("cloudSync.refreshList")}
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
                    {searchQuery ? t("cloudSync.emptySearch") : t("cloudSync.emptyProjects")}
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
                            <span title="Password Protected">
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
                            title={t("cloudSync.copyShareLink")}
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
                          title={t("cloudSync.loadProject")}
                          className="p-1.5 hover:bg-slate-800 rounded-lg transition-colors"
                        >
                          <CloudDownload className="w-3.5 h-3.5 text-indigo-400" />
                        </button>
                        <button
                          onClick={() => handleDelete(p.id, p.title)}
                          title={t("cloudSync.moveToTrash")}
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
                  {t("cloudSync.trashTitle", { count: trashProjects.length })}
                </span>
                {trashProjects.length > 0 && (
                  <button
                    onClick={handleEmptyTrash}
                    className="text-[11px] text-rose-400 hover:text-rose-300 font-semibold px-2 py-1 bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/20 rounded-lg transition-colors"
                  >
                    {t("cloudSync.emptyAllTrash")}
                  </button>
                )}
              </div>

              <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
                {trashProjects.length === 0 ? (
                  <p className="text-xs text-slate-500 text-center py-8">
                    {t("cloudSync.trashEmpty")}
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
                          title={t("cloudSync.restoreProject")}
                          className="p-1.5 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 rounded-lg transition-colors"
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handlePermanentDelete(p.id, p.title)}
                          title={t("cloudSync.deletePermanent")}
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
                {t("cloudSync.shareConfigDesc")}
              </p>

              <div className="p-3.5 bg-slate-950/60 border border-slate-800 rounded-xl space-y-3">
                <div>
                  <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5 mb-1.5">
                    <Lock className="w-3.5 h-3.5 text-amber-400" />
                    <span>{t("cloudSync.sharePasswordLabel")}</span>
                  </label>
                  <input
                    type="password"
                    placeholder={t("cloudSync.sharePasswordPlaceholder")}
                    value={sharePassword}
                    onChange={(e) => setSharePassword(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-slate-200 outline-none focus:border-amber-400"
                  />
                  <p className="text-[10px] text-slate-500 mt-1">
                    {t("cloudSync.sharePasswordHint")}
                  </p>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5 mb-1.5">
                    <Clock className="w-3.5 h-3.5 text-cyan-400" />
                    <span>{t("cloudSync.shareExpiryLabel")}</span>
                  </label>
                  <select
                    value={shareExpiryHours}
                    onChange={(e) => setShareExpiryHours(Number(e.target.value))}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-slate-200 outline-none focus:border-cyan-400"
                  >
                    <option value={0}>{t("cloudSync.expiryForever")}</option>
                    <option value={24}>{t("cloudSync.expiry24h")}</option>
                    <option value={72}>{t("cloudSync.expiry3d")}</option>
                    <option value={168}>{t("cloudSync.expiry7d")}</option>
                    <option value={720}>{t("cloudSync.expiry30d")}</option>
                  </select>
                </div>
              </div>

              <button
                onClick={handleSave}
                disabled={isLoading}
                className="w-full py-2 bg-amber-600 hover:bg-amber-500 text-white rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>{t("cloudSync.saveWithProtection")}</span>
              </button>

              {(() => {
                const matched = projects.find(
                  (p) => p.id === currentProject.id || p.title === currentProject.title,
                );
                const activeShareId = matched?.share_id || matched?.shareId;
                if (!activeShareId) return null;
                const shareUrl = getShareUrl(activeShareId);
                return (
                  <div className="p-3.5 bg-slate-950/60 border border-slate-800 rounded-xl flex items-center gap-3.5">
                    <img
                      src={getQrCodeUrl(shareUrl, 120)}
                      alt="QR Share Link"
                      className="w-20 h-20 rounded-lg bg-white p-1 shrink-0"
                    />
                    <div className="flex-1 min-w-0 space-y-2">
                      <p className="text-[11px] font-semibold text-slate-300">
                        Tautan Berbagi &amp; QR Code
                      </p>
                      <p className="text-[10px] font-mono text-slate-400 truncate">
                        {shareUrl}
                      </p>
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleCopyShareUrl(activeShareId)}
                          className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-[11px] font-semibold inline-flex items-center gap-1.5 transition-colors"
                        >
                          {copiedShareUrl === activeShareId ? (
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-300" />
                          ) : (
                            <Link className="w-3.5 h-3.5" />
                          )}
                          <span>
                            {copiedShareUrl === activeShareId ? "Tautan Disalin!" : "Salin Tautan"}
                          </span>
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            const svg = getQrCodeSvgString(shareUrl, 320);
                            const blob = new Blob([svg], { type: "image/svg+xml;charset=utf-8" });
                            const url = URL.createObjectURL(blob);
                            const a = document.createElement("a");
                            a.href = url;
                            a.download = `share-${activeShareId}.svg`;
                            document.body.appendChild(a);
                            a.click();
                            document.body.removeChild(a);
                            URL.revokeObjectURL(url);
                          }}
                          className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-[11px] font-semibold inline-flex items-center gap-1.5 transition-colors"
                        >
                          <Download className="w-3.5 h-3.5" />
                          <span>Unduh QR</span>
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })()}
            </div>
          ) : (
            /* Admin & Server Maintenance */
            <div className="space-y-4">
              <div className="p-3 bg-indigo-950/40 border border-indigo-800/60 rounded-xl space-y-2">
                <span className="text-xs font-bold text-indigo-300 flex items-center gap-1.5">
                  <Lock className="w-3.5 h-3.5" />
                  <span>{t("cloudSync.adminSecretLabel")}</span>
                </span>
                <input
                  type="password"
                  placeholder={t("cloudSync.adminSecretPlaceholder")}
                  value={adminSecret}
                  onChange={(e) => handleSaveAdminSecret(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-slate-200 outline-none focus:border-indigo-400"
                />
              </div>

              {/* Database Engine & PostgreSQL Export */}
              <div className="p-3.5 bg-slate-950/60 border border-slate-800 rounded-xl space-y-2.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Database className="w-4 h-4 text-indigo-400" />
                    <span className="text-xs font-bold text-slate-200">
                      {t("cloudSync.databaseEngineTitle")}
                    </span>
                    {dbStatus?.engine === "postgresql" || dbStatus?.isPostgresActive ? (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                        PostgreSQL (Connected)
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-cyan-500/20 text-cyan-400 border border-cyan-500/30">
                        SQLite (Local Engine)
                      </span>
                    )}
                  </div>
                  <a
                    href="/api/admin/db/export-sql"
                    download="designflow_pg_dump.sql"
                    className="px-2.5 py-1 bg-indigo-600 hover:bg-indigo-500 text-white text-[11px] font-bold rounded-lg transition-colors flex items-center gap-1"
                    title={t("cloudSync.exportPgSqlTooltip")}
                  >
                    <Download className="w-3 h-3" />
                    <span>{t("cloudSync.exportPgSql")}</span>
                  </a>
                </div>
                {dbStatus?.stats && (
                  <div className="flex items-center gap-3 text-[11px] text-slate-400 pt-1 border-t border-slate-800/80">
                    <span>
                      <strong className="text-slate-200">{dbStatus.stats.userCount}</strong> {t("cloudSync.statUsers")}
                    </span>
                    <span>•</span>
                    <span>
                      <strong className="text-slate-200">{dbStatus.stats.projectCount}</strong> {t("cloudSync.statProjects")}
                    </span>
                    <span>•</span>
                    <span>
                      <strong className="text-slate-200">{dbStatus.stats.templateCount}</strong> {t("cloudSync.statTemplates")}
                    </span>
                    {dbStatus.latencyMs >= 0 && (
                      <>
                        <span>•</span>
                        <span className="text-slate-500">
                          {dbStatus.latencyMs}ms {t("cloudSync.statLatency")}
                        </span>
                      </>
                    )}
                  </div>
                )}
              </div>

              {/* Database Backups */}
              <div className="p-3.5 bg-slate-950/60 border border-slate-800 rounded-xl space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-200 flex items-center gap-1.5">
                    <HardDrive className="w-3.5 h-3.5 text-cyan-400" />
                    <span>{dbStatus?.engine === "postgresql" ? t("cloudSync.pgBackupsTitle") : t("cloudSync.sqliteBackupsTitle")}</span>
                  </span>
                  <div className="flex gap-1.5">
                    <button
                      onClick={handleTriggerBackup}
                      disabled={adminLoading}
                      className="px-2.5 py-1 bg-cyan-600 hover:bg-cyan-500 text-white text-[11px] font-bold rounded-lg transition-colors flex items-center gap-1"
                    >
                      <Download className="w-3 h-3" />
                      <span>{t("cloudSync.createSnapshot")}</span>
                    </button>
                    <button
                      onClick={handlePruneBackups}
                      disabled={adminLoading}
                      className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 text-[11px] font-medium rounded-lg transition-colors"
                    >
                      {t("cloudSync.pruneOld")}
                    </button>
                  </div>
                </div>

                <div className="space-y-1.5 max-h-36 overflow-y-auto pr-1">
                  {backupsList.length === 0 ? (
                    <p className="text-[11px] text-slate-500 text-center py-3">{t("cloudSync.noBackups")}</p>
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
                            title={t("cloudSync.downloadBackup")}
                          >
                            <Download className="w-3.5 h-3.5" />
                          </a>
                          <button
                            onClick={() => handleDeleteBackup(b.filename)}
                            className="p-1 hover:bg-rose-500/20 text-rose-400 rounded"
                            title={t("cloudSync.deleteBackup")}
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
                      <span>{t("cloudSync.uploadStorageTitle")}</span>
                    </span>
                    <button
                      onClick={handleCleanupOrphans}
                      disabled={adminLoading || uploadStats.orphanCount === 0}
                      className="px-2.5 py-1 bg-rose-600 hover:bg-rose-500 disabled:opacity-40 text-white text-[11px] font-bold rounded-lg transition-colors"
                    >
                      {t("cloudSync.cleanOrphanFiles", { count: uploadStats.orphanCount })}
                    </button>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-[11px]">
                    <div className="p-2 bg-slate-900 border border-slate-800 rounded-lg">
                      <span className="text-slate-400 block">{t("cloudSync.totalFiles")}</span>
                      <span className="font-bold text-white">
                        {uploadStats.totalFiles} ({Math.round(uploadStats.totalSizeBytes / 1024)} KB)
                      </span>
                    </div>
                    <div className="p-2 bg-slate-900 border border-slate-800 rounded-lg">
                      <span className="text-slate-400 block">{t("cloudSync.orphanFiles")}</span>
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
              <span>{t("cloudSync.signOut")}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
