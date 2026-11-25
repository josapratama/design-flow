import React, { useState, useRef, useEffect } from "react";
import { DesignMode, DesignProject } from "../types";
import { useDialog } from "./dialogs/DialogProvider";
import { useTranslation } from "../i18n/PolyglotContext";
import {
  Undo2,
  Redo2,
  Play,
  Code,
  Download,
  Sparkles,
  Presentation,
  Smartphone,
  Palette,
  Save,
  FolderOpen,
  HelpCircle,
  CheckCircle2,
  RotateCcw,
  Replace,
  BarChart2,
  MoreHorizontal,
  ChevronDown,
  Layers,
  Sliders,
  Globe,
  History,
  Sun,
  Moon,
  FileText,
  Volume2,
  VolumeX,
} from "lucide-react";
import { soundEffects } from "../utils/audioEffects";
import { useTheme } from "../theme/ThemeContext";
import { parseMarkdownToProject } from "../utils/markdownSlideParser";

interface NavbarProps {
  title: string;
  mode: DesignMode;
  canUndo: boolean;
  canRedo: boolean;
  isCodeOpen: boolean;
  lastSaved?: Date | null;
  onTitleChange: (newTitle: string) => void;
  onModeChange: (newMode: DesignMode) => void;
  onUndo: () => void;
  onRedo: () => void;
  onToggleCode: () => void;
  onOpenTemplates: () => void;
  onOpenPresenter: () => void;
  onOpenExport: () => void;
  onOpenShortcuts?: () => void;
  onOpenFindReplace?: () => void;
  onOpenStats?: () => void;
  onOpenVersionHistory?: () => void;
  onOpenCloudSync?: () => void;
  onOpenMarketplace?: () => void;
  onResetProject?: () => void;
  onSaveProject: () => void;
  onLoadProject: (project: DesignProject) => void;
  // Optional toggles for mobile panels
  onToggleMobileLeft?: () => void;
  onToggleMobileRight?: () => void;
  isMobileLeftOpen?: boolean;
  isMobileRightOpen?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  title,
  mode,
  canUndo,
  canRedo,
  isCodeOpen,
  lastSaved,
  onTitleChange,
  onModeChange,
  onUndo,
  onRedo,
  onToggleCode,
  onOpenTemplates,
  onOpenPresenter,
  onOpenExport,
  onOpenShortcuts,
  onOpenFindReplace,
  onOpenStats,
  onOpenVersionHistory,
  onOpenCloudSync,
  onOpenMarketplace,
  onResetProject,
  onSaveProject,
  onLoadProject,
  onToggleMobileLeft,
  onToggleMobileRight,
  isMobileLeftOpen = false,
  isMobileRightOpen = false,
}) => {
  const [isFileMenuOpen, setIsFileMenuOpen] = useState(false);
  const [isMoreMenuOpen, setIsMoreMenuOpen] = useState(false);
  const [isSoundEnabled, setIsSoundEnabled] = useState(() => soundEffects.isSoundEnabled());
  const fileInputRef = useRef<HTMLInputElement>(null);
  const mdFileInputRef = useRef<HTMLInputElement>(null);
  const fileMenuRef = useRef<HTMLDivElement>(null);
  const moreMenuRef = useRef<HTMLDivElement>(null);

  // Close menus on click outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        fileMenuRef.current &&
        !fileMenuRef.current.contains(e.target as Node)
      ) {
        setIsFileMenuOpen(false);
      }
      if (
        moreMenuRef.current &&
        !moreMenuRef.current.contains(e.target as Node)
      ) {
        setIsMoreMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const { confirm, alert } = useDialog();
  const { t, locale, toggleLocale, setLocale } = useTranslation();
  const { theme, toggleTheme } = useTheme();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (ev) => {
      try {
        const json = JSON.parse(ev.target?.result as string);
        if (json && Array.isArray(json.slides)) {
          onLoadProject(json);
          setIsFileMenuOpen(false);
        } else {
          await alert({
            title: t("dialog.invalidFileTitle"),
            message: t("dialog.invalidFileMessage"),
            variant: "danger",
          });
        }
      } catch (err: any) {
        await alert({
          title: t("dialog.loadErrorTitle"),
          message: `${t("dialog.loadErrorMessage")} ${err.message}`,
          variant: "danger",
        });
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  };

  const handleMdFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (ev) => {
      try {
        const text = ev.target?.result as string;
        if (text && text.trim()) {
          const parsedProject = parseMarkdownToProject(text);
          onLoadProject(parsedProject);
          setIsFileMenuOpen(false);
        } else {
          await alert({
            title: t("dialog.invalidFileTitle") || "Berkas Tidak Valid",
            message: "Berkas markdown kosong atau tidak berisi teks slide.",
            variant: "danger",
          });
        }
      } catch (err: any) {
        await alert({
          title: t("dialog.loadErrorTitle") || "Gagal Memuat Berkas",
          message: `${t("dialog.loadErrorMessage") || "Gagal memuat berkas:"} ${err.message}`,
          variant: "danger",
        });
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  };

  return (
    <header className="h-16 bg-white dark:bg-slate-950/90 backdrop-blur-xl border-b border-slate-200 dark:border-slate-800/80 px-4 sm:px-6 flex items-center justify-between select-none z-30 shrink-0 relative shadow-xs">
      {/* Hidden file input */}
      <input
        ref={fileInputRef}
        type="file"
        accept=".json,.designflow"
        onChange={handleFileChange}
        className="hidden"
      />
      <input
        ref={mdFileInputRef}
        type="file"
        accept=".md,.markdown,.slidev,.txt"
        onChange={handleMdFileChange}
        className="hidden"
      />

      {/* LEFT SECTION: Brand, File Menu, Title, Undo/Redo */}
      <div className="flex items-center gap-3 sm:gap-4 min-w-0">
        {/* Brand Logo & Name */}
        <div className="flex items-center gap-2.5 shrink-0">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-violet-500 flex items-center justify-center shadow-lg shadow-indigo-600/25 text-white font-black text-xs sm:text-sm tracking-wider">
            DF
          </div>
          <div className="hidden md:flex flex-col">
            <div className="flex items-center gap-1.5 leading-none">
              <span className="text-xs font-bold text-slate-900 dark:text-slate-100 tracking-tight">
                DesignFlow
              </span>
              <span className="text-[9px] font-semibold px-1 py-0.5 rounded bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20">
                PRO
              </span>
            </div>
          </div>
        </div>

        {/* Project Dropdown / File Menu */}
        <div ref={fileMenuRef} className="relative shrink-0">
          <button
            onClick={() => setIsFileMenuOpen((prev) => !prev)}
            className={`px-2.5 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors border ${
              isFileMenuOpen
                ? "bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white border-slate-300 dark:border-slate-700 shadow-2xs"
                : "bg-transparent hover:bg-slate-100 dark:hover:bg-slate-800/60 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white border-transparent"
            }`}
            title="Menu Berkas & Proyek"
          >
            <FolderOpen className="w-3.5 h-3.5 text-indigo-500 dark:text-indigo-400" />
            <span className="hidden sm:inline">Berkas</span>
            <ChevronDown className="w-3 h-3 text-slate-400 dark:text-slate-500" />
          </button>

          {isFileMenuOpen && (
            <div className="absolute top-full left-0 mt-1.5 w-64 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl p-1.5 z-50 animate-in fade-in zoom-in-95 duration-100 backdrop-blur-xl">
              <div className="px-2.5 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500 border-b border-slate-100 dark:border-slate-800/80 mb-1">
                Kelola Dokumen
              </div>
              <button
                onClick={() => {
                  fileInputRef.current?.click();
                  setIsFileMenuOpen(false);
                }}
                className="w-full px-2.5 py-1.5 text-left rounded-lg text-xs text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center gap-2 transition-colors cursor-pointer"
              >
                <FolderOpen className="w-3.5 h-3.5 text-indigo-500 dark:text-indigo-400" />
                <span>{t("navbar.openProject")}</span>
              </button>
              <button
                onClick={() => {
                  mdFileInputRef.current?.click();
                  setIsFileMenuOpen(false);
                }}
                className="w-full px-2.5 py-1.5 text-left rounded-lg text-xs text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-between transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-2">
                  <FileText className="w-3.5 h-3.5 text-emerald-500 dark:text-emerald-400" />
                  <span>Impor Slide Markdown</span>
                </div>
                <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-bold border border-emerald-500/20">
                  .md
                </span>
              </button>
              <button
                onClick={() => {
                  onSaveProject();
                  setIsFileMenuOpen(false);
                }}
                className="w-full px-2.5 py-1.5 text-left rounded-lg text-xs text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center gap-2 transition-colors cursor-pointer"
              >
                <Save className="w-3.5 h-3.5 text-cyan-500 dark:text-cyan-400" />
                <div className="flex-1 flex items-center justify-between">
                  <span>{t("navbar.saveProject")}</span>
                  <kbd className="text-[10px] text-slate-400 dark:text-slate-500 font-mono">
                    Ctrl+S
                  </kbd>
                </div>
              </button>

              {/* Version History Checkpoints */}
              {onOpenVersionHistory && (
                <button
                  onClick={() => {
                    setIsFileMenuOpen(false);
                    onOpenVersionHistory();
                  }}
                  className="w-full px-2.5 py-1.5 text-left rounded-lg text-xs text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <History className="w-3.5 h-3.5 text-indigo-500 dark:text-indigo-400" />
                  <div className="flex-1 flex items-center justify-between">
                    <span>Riwayat Versi</span>
                    <span className="text-[9px] font-mono px-1 py-0.5 rounded bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20">
                      Snapshots
                    </span>
                  </div>
                </button>
              )}

              {/* Cloud Sync */}
              {onOpenCloudSync && (
                <button
                  onClick={() => {
                    setIsFileMenuOpen(false);
                    onOpenCloudSync();
                  }}
                  className="w-full px-2.5 py-1.5 text-left rounded-lg text-xs text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <span className="w-3.5 h-3.5 text-cyan-500 dark:text-cyan-400 flex items-center justify-center">
                    ☁️
                  </span>
                  <span>Cloud Sync</span>
                </button>
              )}

              {/* Pusat Template Desain (Unified Template Hub) */}
              <button
                onClick={() => {
                  setIsFileMenuOpen(false);
                  onOpenTemplates();
                }}
                className="w-full px-2.5 py-1.5 text-left rounded-lg text-xs text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-between transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-2">
                  <Sparkles className="w-3.5 h-3.5 text-indigo-500 dark:text-indigo-400" />
                  <span>Pusat Template Desain</span>
                </div>
                <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 font-bold">
                  100+
                </span>
              </button>

              {onResetProject && (
                <button
                  onClick={async () => {
                    setIsFileMenuOpen(false);
                    const ok = await confirm({
                      title: t("dialog.resetTitle"),
                      message: t("dialog.resetMessage"),
                      confirmText: t("dialog.resetTitle"),
                      cancelText: t("common.cancel"),
                      variant: "danger",
                    });
                    if (ok) {
                      onResetProject();
                    }
                  }}
                  className="w-full px-2.5 py-1.5 text-left rounded-lg text-xs text-rose-400 hover:text-rose-300 hover:bg-rose-500/10 flex items-center gap-2 transition-colors mt-0.5"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{t("navbar.resetProject")}</span>
                </button>
              )}

              {lastSaved && (
                <div className="mt-1.5 pt-1.5 border-t border-slate-800/80 px-2.5 py-1 flex items-center gap-1.5 text-[10px] text-slate-400 font-mono">
                  <CheckCircle2 className="w-3 h-3 text-emerald-400 shrink-0" />
                  <span>Auto-save: {lastSaved.toLocaleTimeString()}</span>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Editable Title Input */}
        <div className="relative min-w-0 max-w-[140px] sm:max-w-[200px] md:max-w-[260px]">
          <input
            type="text"
            value={title}
            onChange={(e) => onTitleChange(e.target.value)}
            className="w-full text-xs font-semibold text-slate-800 dark:text-slate-200 hover:text-slate-950 dark:hover:text-white focus:text-slate-950 dark:focus:text-white bg-slate-100/80 dark:bg-slate-900/60 hover:bg-slate-100 dark:hover:bg-slate-900 focus:bg-white dark:focus:bg-slate-950 border border-slate-200 dark:border-slate-800 hover:border-indigo-400 dark:hover:border-indigo-500/60 focus:border-indigo-500 rounded-xl px-3 py-1.5 outline-none truncate transition-all shadow-2xs"
            title={t("navbar.renameDocument")}
          />
        </div>

        {/* Auto-Save Status Indicator */}
        <div
          title="Seluruh perubahan tersimpan otomatis ke penyimpanan lokal browser"
          className="hidden xl:flex items-center gap-1.5 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 select-none px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20"
        >
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 dark:text-emerald-400" />
          <span>Tersimpan</span>
        </div>

        {/* Undo / Redo Buttons */}
        <div className="hidden sm:flex items-center gap-1 border-l border-slate-200 dark:border-slate-800/80 pl-3">
          <button
            onClick={onUndo}
            disabled={!canUndo}
            title={t("common.undo")}
            className="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-25 disabled:hover:bg-transparent text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white rounded-lg transition-colors"
          >
            <Undo2 className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={onRedo}
            disabled={!canRedo}
            title={t("common.redo")}
            className="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-25 disabled:hover:bg-transparent text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white rounded-lg transition-colors"
          >
            <Redo2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* CENTER SECTION: Compact Segmented Mode Switcher */}
      <div className="hidden lg:flex items-center bg-slate-100 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 rounded-2xl p-1 gap-1 shadow-inner">
        {[
          { id: "slide", label: t("navbar.slideMode"), icon: Presentation },
          { id: "uiux", label: t("navbar.wireframeMode"), icon: Smartphone },
          { id: "graphic", label: t("navbar.graphicMode"), icon: Palette },
        ].map((item) => {
          const Icon = item.icon;
          const isActive = mode === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onModeChange(item.id as DesignMode)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium transition-all ${
                isActive
                  ? "bg-indigo-600 text-white font-semibold shadow-sm"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-white/80 dark:hover:bg-slate-800/60"
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* RIGHT SECTION: Essential Actions & Overflow "..." Menu */}
      <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
        {/* Mobile Left & Right Panel Toggles (if provided) */}
        {onToggleMobileLeft && (
          <button
            onClick={onToggleMobileLeft}
            className={`p-1.5 rounded-lg border text-xs lg:hidden transition-colors ${
              isMobileLeftOpen
                ? "bg-indigo-600 border-indigo-500 text-white"
                : "bg-slate-100 dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
            }`}
            title={t("sidebar.elements")}
          >
            <Layers className="w-3.5 h-3.5" />
          </button>
        )}

        {onToggleMobileRight && (
          <button
            onClick={onToggleMobileRight}
            className={`p-1.5 rounded-lg border text-xs lg:hidden transition-colors ${
              isMobileRightOpen
                ? "bg-indigo-600 border-indigo-500 text-white"
                : "bg-slate-100 dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
            }`}
            title={t("sidebar.inspector")}
          >
            <Sliders className="w-3.5 h-3.5" />
          </button>
        )}

        {/* 1. Templates Button */}
        <button
          onClick={onOpenTemplates}
          className="px-3 sm:px-3.5 py-1.5 bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 rounded-xl text-xs font-semibold flex items-center gap-2 border border-slate-200 dark:border-slate-800 transition-colors shadow-2xs"
          title={t("navbar.templates")}
        >
          <Sparkles className="w-3.5 h-3.5 text-indigo-500 dark:text-indigo-400" />
          <span className="hidden sm:inline">{t("navbar.templates")}</span>
        </button>

        {/* 2. Presenter Button (Slide Mode only) */}
        {mode === "slide" && (
          <button
            onClick={onOpenPresenter}
            title={t("navbar.startSlideshow")}
            className="px-3 sm:px-3.5 py-1.5 bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-700 dark:text-emerald-300 border border-emerald-500/40 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all shadow-2xs active:scale-95"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span className="hidden sm:inline">{t("navbar.present")}</span>
            <kbd className="hidden md:inline text-[9px] px-1.5 py-0.5 bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 rounded border border-emerald-500/30 font-mono font-semibold">
              F5
            </kbd>
          </button>
        )}

        {/* 3. Export Button (Primary CTA) */}
        <button
          onClick={onOpenExport}
          title={t("navbar.exportDesign")}
          className="px-3.5 sm:px-4 py-1.5 bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 text-white font-semibold rounded-xl text-xs flex items-center gap-2 shadow-md shadow-indigo-600/20 transition-all active:scale-95"
        >
          <Download className="w-3.5 h-3.5" />
          <span>{t("navbar.export")}</span>
        </button>

        {/* Quick Audio FX Sound Toggle Button */}
        <button
          onClick={() => {
            const next = !isSoundEnabled;
            soundEffects.setSoundEnabled(next);
            setIsSoundEnabled(next);
            if (next) soundEffects.playClick();
          }}
          title={
            isSoundEnabled
              ? "Efek Suara UI Aktif (Klik untuk Senyapkan)"
              : "Efek Suara UI Senyap (Klik untuk Aktifkan)"
          }
          className={`p-1.5 sm:p-2 rounded-xl border transition-colors cursor-pointer ${
            isSoundEnabled
              ? "bg-indigo-500/10 border-indigo-500/30 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-500/20"
              : "bg-slate-100 dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800"
          }`}
        >
          {isSoundEnabled ? (
            <Volume2 className="w-4 h-4" />
          ) : (
            <VolumeX className="w-4 h-4" />
          )}
        </button>

        {/* 4. Overflow "..." (More Options) Dropdown */}
        <div ref={moreMenuRef} className="relative">
          <button
            onClick={() => setIsMoreMenuOpen((prev) => !prev)}
            title={t("navbar.moreOptions")}
            className={`p-1.5 sm:p-2 rounded-xl border transition-colors ${
              isMoreMenuOpen || isCodeOpen
                ? "bg-slate-200 dark:bg-slate-800 text-slate-900 dark:text-white border-slate-300 dark:border-slate-700"
                : "bg-slate-100 dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-slate-800"
            }`}
          >
            <MoreHorizontal className="w-4 h-4" />
          </button>

          {isMoreMenuOpen && (
            <div className="absolute top-full right-0 mt-1.5 w-60 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-2xl p-2 z-50 animate-in fade-in zoom-in-95 duration-100 backdrop-blur-xl space-y-1">
              {/* Preferences Section: Theme & Language */}
              <div className="px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500 border-b border-slate-100 dark:border-slate-800/80">
                {t("navbar.preferences") || "Preferensi"}
              </div>

              {/* Theme Switcher in Overflow Menu */}
              <button
                onClick={toggleTheme}
                title={
                  theme === "dark"
                    ? t("theme.switchToLight")
                    : t("theme.switchToDark")
                }
                className="w-full px-2.5 py-1.5 text-left rounded-lg text-xs text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-between transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-2">
                  {theme === "dark" ? (
                    <Moon className="w-3.5 h-3.5 text-amber-300" />
                  ) : (
                    <Sun className="w-3.5 h-3.5 text-amber-500" />
                  )}
                  <span>{t("navbar.theme") || "Tema"}</span>
                </div>
                <span className="text-[10px] px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 font-medium">
                  {theme === "dark" ? t("theme.dark") : t("theme.light")}
                </span>
              </button>

              {/* Language Switcher in Overflow Menu */}
              <div className="w-full px-2.5 py-1.5 text-left rounded-lg text-xs text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/60 flex items-center justify-between transition-colors">
                <div className="flex items-center gap-2">
                  <Globe className="w-3.5 h-3.5 text-indigo-500 dark:text-indigo-400" />
                  <span>{t("navbar.language") || "Bahasa"}</span>
                </div>
                <div className="flex items-center gap-1">
                  {(["id", "en", "ja"] as const).map((lang) => (
                    <button
                      key={lang}
                      onClick={() => setLocale(lang)}
                      className={`text-[10px] px-1.5 py-0.5 rounded-md font-mono font-bold uppercase transition-all ${
                        locale === lang
                          ? "bg-indigo-600 text-white shadow-sm"
                          : "bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-slate-700"
                      }`}
                    >
                      {lang}
                    </button>
                  ))}
                </div>
              </div>

              {/* Sound Effects Toggle */}
              <button
                onClick={() => {
                  const next = !isSoundEnabled;
                  soundEffects.setSoundEnabled(next);
                  setIsSoundEnabled(next);
                  if (next) soundEffects.playClick();
                }}
                className="w-full px-2.5 py-1.5 text-left rounded-lg text-xs text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-between transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-2">
                  {isSoundEnabled ? (
                    <Volume2 className="w-3.5 h-3.5 text-emerald-500" />
                  ) : (
                    <VolumeX className="w-3.5 h-3.5 text-slate-400" />
                  )}
                  <span>Efek Suara UI</span>
                </div>
                <span
                  className={`text-[10px] px-2 py-0.5 rounded-md font-medium border ${
                    isSoundEnabled
                      ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/30 font-bold"
                      : "bg-slate-100 dark:bg-slate-800 text-slate-400 border-slate-200 dark:border-slate-700"
                  }`}
                >
                  {isSoundEnabled ? "Aktif" : "Mati"}
                </span>
              </button>

              {/* Tools & Extensions Section */}
              <div className="px-2 pt-1.5 text-[10px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500 border-t border-slate-100 dark:border-slate-800/80">
                {t("navbar.toolsAndExtensions")}
              </div>

              {/* Code DSL Toggle */}
              <button
                onClick={() => {
                  onToggleCode();
                  setIsMoreMenuOpen(false);
                }}
                className={`w-full px-2.5 py-1.5 text-left rounded-lg text-xs flex items-center justify-between transition-colors ${
                  isCodeOpen
                    ? "bg-indigo-50 dark:bg-indigo-600/20 text-indigo-600 dark:text-indigo-300 font-semibold"
                    : "text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800"
                }`}
              >
                <div className="flex items-center gap-2">
                  <Code className="w-3.5 h-3.5 text-indigo-500 dark:text-indigo-400" />
                  <span>{t("navbar.dslEditor")}</span>
                </div>
                {isCodeOpen && (
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 dark:bg-indigo-400" />
                )}
              </button>

              {/* Stats & Health */}
              {onOpenStats && (
                <button
                  onClick={() => {
                    onOpenStats();
                    setIsMoreMenuOpen(false);
                  }}
                  className="w-full px-2.5 py-1.5 text-left rounded-lg text-xs text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center gap-2 transition-colors"
                >
                  <BarChart2 className="w-3.5 h-3.5 text-cyan-500 dark:text-cyan-400" />
                  <span>{t("navbar.statsAndDuration")}</span>
                </button>
              )}

              {/* Find & Replace */}
              {onOpenFindReplace && (
                <button
                  onClick={() => {
                    onOpenFindReplace();
                    setIsMoreMenuOpen(false);
                  }}
                  className="w-full px-2.5 py-1.5 text-left rounded-lg text-xs text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-between transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <Replace className="w-3.5 h-3.5 text-amber-500 dark:text-amber-400" />
                    <span>{t("navbar.findReplace")}</span>
                  </div>
                  <kbd className="text-[10px] text-slate-400 dark:text-slate-500 font-mono">
                    Ctrl+H
                  </kbd>
                </button>
              )}

              {/* Keyboard Shortcuts */}
              {onOpenShortcuts && (
                <button
                  onClick={() => {
                    onOpenShortcuts();
                    setIsMoreMenuOpen(false);
                  }}
                  className="w-full px-2.5 py-1.5 text-left rounded-lg text-xs text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-between transition-colors border-t border-slate-100 dark:border-slate-800/80 mt-1 pt-1.5"
                >
                  <div className="flex items-center gap-2">
                    <HelpCircle className="w-3.5 h-3.5 text-slate-400" />
                    <span>{t("navbar.keyboardShortcuts")}</span>
                  </div>
                  <kbd className="text-[10px] text-slate-400 dark:text-slate-500 font-mono">?</kbd>
                </button>
              )}

              {/* Mode switch for smaller screens */}
              <div className="lg:hidden border-t border-slate-800/80 mt-1 pt-1.5">
                <div className="px-2.5 py-1 text-[10px] font-semibold text-slate-500 uppercase">
                  {t("navbar.canvasMode")}
                </div>
                {[
                  { id: "slide", label: "Presentasi" },
                  { id: "uiux", label: "UI/UX Wireframe" },
                  { id: "graphic", label: "Grafis Bebas" },
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      onModeChange(item.id as DesignMode);
                      setIsMoreMenuOpen(false);
                    }}
                    className={`w-full px-2.5 py-1 text-left rounded-lg text-xs flex items-center justify-between ${
                      mode === item.id
                        ? "text-indigo-400 font-bold bg-slate-800"
                        : "text-slate-400 hover:text-white"
                    }`}
                  >
                    <span>{item.label}</span>
                    {mode === item.id && <span>✓</span>}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
