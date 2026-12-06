import React, { useState, useRef, useEffect } from "react";
import { DesignMode, DesignProject, Slide } from "../types";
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
  MessageSquare,
  Shapes,
} from "lucide-react";
import { soundEffects } from "../utils/audioEffects";
import { useTheme } from "../theme/ThemeContext";
import { parseMarkdownToProject } from "../utils/markdownSlideParser";
import { parseSvgToDesignElements } from "../utils/svgImporter";
import type { DesignElement } from "../types";
import { genSlideId, genElementId } from "../utils/id";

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
  onOpenAIGenerator?: () => void;
  onOpenBrandKit?: () => void;
  onImportSvg?: (elements: DesignElement[]) => void;
  onBatchImportImages?: (slides: Slide[]) => void;
  onOpenComments?: () => void;
  unresolvedCommentsCount?: number;
  collabPeerCount?: number;
  isCollabConnected?: boolean;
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
  onOpenAIGenerator,
  onOpenBrandKit,
  onImportSvg,
  onBatchImportImages,
  onOpenComments,
  unresolvedCommentsCount = 0,
  collabPeerCount = 0,
  isCollabConnected = false,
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
  const svgFileInputRef = useRef<HTMLInputElement>(null);
  const batchImgInputRef = useRef<HTMLInputElement>(null);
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
      <input
        ref={svgFileInputRef}
        type="file"
        accept=".svg,image/svg+xml"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (!file || !onImportSvg) return;
          const reader = new FileReader();
          reader.onload = (ev) => {
            if (typeof ev.target?.result === "string") {
              const elements = parseSvgToDesignElements(ev.target.result);
              if (elements.length > 0) onImportSvg(elements);
            }
          };
          reader.readAsText(file);
          e.target.value = "";
        }}
        className="hidden"
      />
      <input
        ref={batchImgInputRef}
        type="file"
        accept="image/*"
        multiple
        className="hidden"
        onChange={async (e) => {
          const files = Array.from(e.target.files || []);
          e.target.value = "";
          if (files.length === 0 || !onBatchImportImages) return;
          const readAsDataUrl = (file: File) =>
            new Promise<string>((resolve, reject) => {
              const reader = new FileReader();
              reader.onload = () => resolve(String(reader.result || ""));
              reader.onerror = reject;
              reader.readAsDataURL(file);
            });
          const measureImage = (src: string) =>
            new Promise<{ w: number; h: number }>((resolve) => {
              const img = new Image();
              img.onload = () => resolve({ w: img.naturalWidth || 1600, h: img.naturalHeight || 900 });
              img.onerror = () => resolve({ w: 1600, h: 900 });
              img.src = src;
            });
          const createdSlides: Slide[] = [];
          for (let i = 0; i < files.length; i++) {
            const file = files[i];
            try {
              const dataUrl = await readAsDataUrl(file);
              if (!dataUrl) continue;
              const { w, h } = await measureImage(dataUrl);
              const maxW = 1680;
              const maxH = 880;
              const ratio = Math.min(maxW / w, maxH / h, 1);
              const elW = Math.max(120, Math.round(w * ratio));
              const elH = Math.max(80, Math.round(h * ratio));
              const title = file.name.replace(/\.[^/.]+$/, "") || `Gambar ${i + 1}`;
              createdSlides.push({
                id: genSlideId(),
                title,
                presetName: "16:9 (FHD)",
                width: 1920,
                height: 1080,
                background: "#0f172a",
                elements: [
                  {
                    id: genElementId(),
                    type: "image",
                    name: title,
                    x: Math.round((1920 - elW) / 2),
                    y: Math.round((1080 - elH) / 2),
                    width: elW,
                    height: elH,
                    zIndex: 1,
                    imageUrl: dataUrl,
                    objectFit: "contain",
                    borderRadius: 16,
                    content: "",
                  } as DesignElement,
                ],
              });
            } catch {}
          }
          if (createdSlides.length > 0) {
            onBatchImportImages(createdSlides);
          }
        }}
      />

      {/* LEFT SECTION: Brand, File Menu, Title, Undo/Redo */}
      <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1 max-w-[340px] xl:max-w-[420px]">
        {/* Brand Logo & Name */}
        <div className="flex items-center gap-2 shrink-0">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-violet-500 flex items-center justify-center shadow-lg shadow-indigo-600/25 text-white font-black text-xs sm:text-sm tracking-wider">
            DF
          </div>
          <div className="hidden 2xl:flex flex-col">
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
            className={`px-2.5 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors border ${isFileMenuOpen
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
              {onImportSvg && (
                <button
                  onClick={() => {
                    svgFileInputRef.current?.click();
                    setIsFileMenuOpen(false);
                  }}
                  className="w-full px-2.5 py-1.5 text-left rounded-lg text-xs text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-between transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-2">
                    <Layers className="w-3.5 h-3.5 text-indigo-500 dark:text-indigo-400" />
                    <span>{t("authHub.importSvg")}</span>
                  </div>
                  <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 font-bold border border-indigo-500/20">
                    .svg
                  </span>
                </button>
              )}
              {onBatchImportImages && (
                <button
                  onClick={() => {
                    batchImgInputRef.current?.click();
                    setIsFileMenuOpen(false);
                  }}
                  className="w-full px-2.5 py-1.5 text-left rounded-lg text-xs text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-between transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-2">
                    <Layers className="w-3.5 h-3.5 text-cyan-500 dark:text-cyan-400" />
                    <span>Impor Gambar (Batch Slide)</span>
                  </div>
                  <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 font-bold border border-cyan-500/20">
                    IMG×N
                  </span>
                </button>
              )}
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
                    <span>{t("versionHistory.title")}</span>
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
                  <span>{t("cloudSync.title") || "Cloud Sync"}</span>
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
                  <span>{t("navbar.templateHub")}</span>
                </div>
                <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 font-bold">
                  100+
                </span>
              </button>

              {/* Template Marketplace */}
              {onOpenMarketplace && (
                <button
                  onClick={() => {
                    setIsFileMenuOpen(false);
                    onOpenMarketplace();
                  }}
                  className="w-full px-2.5 py-1.5 text-left rounded-lg text-xs text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-between transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-2">
                    <span className="w-3.5 h-3.5 text-amber-500 dark:text-amber-400 flex items-center justify-center text-xs">
                      🛍️
                    </span>
                    <span>{t("navbar.marketplace")}</span>
                  </div>
                  <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-600 dark:text-amber-400 font-bold border border-amber-500/20">
                    Explore
                  </span>
                </button>
              )}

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
        <div className="relative flex-1 min-w-[85px] max-w-[160px] sm:max-w-[210px] shrink">
          <input
            type="text"
            value={title}
            onChange={(e) => onTitleChange(e.target.value)}
            className="w-full text-xs font-semibold text-slate-800 dark:text-slate-200 hover:text-slate-950 dark:hover:text-white focus:text-slate-950 dark:focus:text-white bg-slate-100/80 dark:bg-slate-900/60 hover:bg-slate-100 dark:hover:bg-slate-900 focus:bg-white dark:focus:bg-slate-950 border border-slate-200 dark:border-slate-800 hover:border-indigo-400 dark:hover:border-indigo-500/60 focus:border-indigo-500 rounded-xl px-2.5 sm:px-3 py-1.5 outline-none truncate transition-all shadow-2xs"
            title={t("navbar.renameDocument")}
          />
        </div>

        {/* Auto-Save Status Indicator */}
        <div
          title={t("navbar.autoSaveTooltip")}
          className="hidden 2xl:flex items-center gap-1.5 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 select-none px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 shrink-0"
        >
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 dark:text-emerald-400" />
          <span>{t("navbar.saved")}</span>
        </div>

        {/* Undo / Redo Buttons */}
        <div className="hidden 2xl:flex items-center gap-1 border-l border-slate-200 dark:border-slate-800/80 pl-2.5 shrink-0">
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
      <div className="hidden lg:flex items-center bg-slate-100 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 rounded-2xl p-1 gap-1 shadow-inner mx-4 xl:mx-8 shrink-0">
        {[
          { id: "slide", label: t("navbar.slideMode"), shortLabel: "Slide", icon: Presentation },
          { id: "uiux", label: t("navbar.wireframeMode"), shortLabel: "UI/UX", icon: Smartphone },
          { id: "graphic", label: t("navbar.graphicMode"), shortLabel: t("navbar.graphic"), icon: Palette },
        ].map((item) => {
          const Icon = item.icon;
          const isActive = mode === item.id;
          return (
            <button
              key={item.id}
              onClick={() => {
                soundEffects.playClick();
                onModeChange(item.id as DesignMode);
              }}
              className={`flex items-center gap-1.5 px-2.5 xl:px-3 py-1.5 rounded-xl text-xs font-medium transition-all ${isActive
                ? "bg-indigo-600 text-white font-semibold shadow-sm"
                : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-white/80 dark:hover:bg-slate-800/60"
                }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span className="hidden xl:inline">{item.label}</span>
              <span className="inline xl:hidden">{item.shortLabel}</span>
            </button>
          );
        })}
      </div>

      {/* RIGHT SECTION: Essential Actions & Overflow "..." Menu */}
      <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0 ml-1.5 sm:ml-4">
        {/* Mobile Left & Right Panel Toggles (if provided) */}
        {onToggleMobileLeft && (
          <button
            onClick={onToggleMobileLeft}
            className={`p-1.5 rounded-lg border text-xs lg:hidden transition-colors ${isMobileLeftOpen
              ? "bg-indigo-600 border-indigo-500 text-white"
              : "bg-slate-100 dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              }`}
            title={t("sidebar.elements")}
          >
            <Shapes className="w-3.5 h-3.5" />
          </button>
        )}

        {onToggleMobileRight && (
          <button
            onClick={onToggleMobileRight}
            className={`p-1.5 rounded-lg border text-xs lg:hidden transition-colors ${isMobileRightOpen
              ? "bg-indigo-600 border-indigo-500 text-white"
              : "bg-slate-100 dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              }`}
            title={t("sidebar.inspector")}
          >
            <Sliders className="w-3.5 h-3.5" />
          </button>
        )}

        {/* Unresolved Comments Badge */}
        {onOpenComments && unresolvedCommentsCount > 0 && (
          <button
            onClick={onOpenComments}
            title={`${unresolvedCommentsCount} komentar belum selesai di slide ini`}
            className="hidden sm:flex items-center gap-1 px-2 py-1.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-600 dark:text-amber-300 text-xs font-semibold hover:bg-amber-500/20 transition-colors cursor-pointer"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>{unresolvedCommentsCount}</span>
          </button>
        )}

        {/* Live Collab Presence Pill */}
        {isCollabConnected && (
          <button
            onClick={onOpenComments}
            title={`Kolaborasi aktif (${collabPeerCount} peer)`}
            className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-300 text-xs font-semibold hover:bg-emerald-500/20 transition-colors"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>{collabPeerCount}</span>
          </button>
        )}

        {/* 1. AI Deck Generator Button */}
        {onOpenAIGenerator && (
          <button
            onClick={onOpenAIGenerator}
            className="hidden sm:flex px-2.5 sm:px-3 py-1.5 bg-indigo-500/15 hover:bg-indigo-500/25 text-indigo-700 dark:text-indigo-300 border border-indigo-500/30 rounded-xl text-xs font-semibold items-center gap-1.5 transition-colors shadow-2xs"
            title="AI Deck Generator"
          >
            <Sparkles className="w-3.5 h-3.5 text-indigo-500 dark:text-indigo-400" />
            <span className="hidden md:inline">{t("aiDeck.buttonLabel")}</span>
          </button>
        )}

        {/* 1b. Brand Kit Button */}
        {onOpenBrandKit && (
          <button
            onClick={onOpenBrandKit}
            className="hidden sm:flex px-2.5 py-1.5 bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 rounded-xl text-xs font-semibold items-center gap-1.5 border border-slate-200 dark:border-slate-800 transition-colors shadow-2xs"
            title="Brand Kit & Tema Workspace"
          >
            <Palette className="w-3.5 h-3.5 text-pink-500 dark:text-pink-400" />
            <span className="hidden lg:inline">{t("brandKit.buttonLabel")}</span>
          </button>
        )}

        {/* 1c. Templates Button */}
        <button
          onClick={onOpenTemplates}
          className="hidden sm:flex px-3 sm:px-3.5 py-1.5 bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 rounded-xl text-xs font-semibold items-center gap-2 border border-slate-200 dark:border-slate-800 transition-colors shadow-2xs"
          title={t("navbar.templates")}
        >
          <Layers className="w-3.5 h-3.5 text-indigo-500 dark:text-indigo-400" />
          <span className="hidden sm:inline">{t("navbar.templates")}</span>
        </button>

        {/* 2. Presenter Button (Slide Mode only) */}
        {mode === "slide" && (
          <button
            onClick={onOpenPresenter}
            title={`${t("navbar.startSlideshow")} (${t("navbar.presenterTooltip")})`}
            className="px-3 sm:px-3.5 py-1.5 bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-700 dark:text-emerald-300 border border-emerald-500/40 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all shadow-2xs active:scale-95"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span className="hidden sm:inline">{t("navbar.present")}</span>
            <kbd
              title={t("navbar.presenterKbdTooltip")}
              className="hidden md:inline text-[9px] px-1.5 py-0.5 bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 rounded border border-emerald-500/30 font-mono font-semibold cursor-help"
            >
              F5
            </kbd>
          </button>
        )}

        {/* 3. Export Button (Primary CTA) */}
        <button
          onClick={onOpenExport}
          title={t("navbar.exportDesign")}
          className="px-2.5 sm:px-4 py-1.5 bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 text-white font-semibold rounded-xl text-xs flex items-center gap-1.5 sm:gap-2 shadow-md shadow-indigo-600/20 transition-all active:scale-95"
        >
          <Download className="w-3.5 h-3.5" />
          <span className="hidden min-[400px]:inline">{t("navbar.export")}</span>
        </button>

        {/* 4. Overflow "..." (More Options) Dropdown */}
        <div ref={moreMenuRef} className="relative">
          <button
            onClick={() => setIsMoreMenuOpen((prev) => !prev)}
            title={t("navbar.moreOptions")}
            className={`p-1.5 sm:p-2 rounded-xl border transition-colors ${isMoreMenuOpen || isCodeOpen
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
                      className={`text-[10px] px-1.5 py-0.5 rounded-md font-mono font-bold uppercase transition-all ${locale === lang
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
                  <span>{t("navbar.soundEffects") || "Efek Suara UI"}</span>
                </div>
                <span
                  className={`text-[10px] px-2 py-0.5 rounded-md font-medium border ${isSoundEnabled
                    ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/30 font-bold"
                    : "bg-slate-100 dark:bg-slate-800 text-slate-400 border-slate-200 dark:border-slate-700"
                    }`}
                >
                  {isSoundEnabled ? (t("common.enabled") || "Aktif") : (t("common.disabled") || "Mati")}
                </span>
              </button>

              {/* Tools & Extensions Section */}
              <div className="px-2 pt-1.5 text-[10px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500 border-t border-slate-100 dark:border-slate-800/80">
                {t("navbar.toolsAndExtensions")}
              </div>

              <button
                onClick={() => {
                  setIsMoreMenuOpen(false);
                  onOpenTemplates();
                }}
                className="sm:hidden w-full px-2.5 py-1.5 text-left rounded-lg text-xs text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center gap-2 transition-colors cursor-pointer"
              >
                <Layers className="w-3.5 h-3.5 text-indigo-500 dark:text-indigo-400" />
                <span>{t("navbar.templates")}</span>
              </button>

              {onOpenAIGenerator && (
                <button
                  onClick={() => {
                    setIsMoreMenuOpen(false);
                    onOpenAIGenerator();
                  }}
                  className="w-full px-2.5 py-1.5 text-left rounded-lg text-xs text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5 text-indigo-500 dark:text-indigo-400" />
                  <span>AI Deck Generator</span>
                </button>
              )}

              {onOpenBrandKit && (
                <button
                  onClick={() => {
                    setIsMoreMenuOpen(false);
                    onOpenBrandKit();
                  }}
                  className="w-full px-2.5 py-1.5 text-left rounded-lg text-xs text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <Palette className="w-3.5 h-3.5 text-pink-500 dark:text-pink-400" />
                  <span>Brand Kit & Tema</span>
                </button>
              )}

              {onOpenComments && (
                <button
                  onClick={() => {
                    setIsMoreMenuOpen(false);
                    onOpenComments();
                  }}
                  className="w-full px-2.5 py-1.5 text-left rounded-lg text-xs text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <FileText className="w-3.5 h-3.5 text-cyan-500 dark:text-cyan-400" />
                  <span className="flex-1">{t("comments.menuLabel")}</span>
                  {unresolvedCommentsCount > 0 && (
                    <span className="px-1.5 py-0.5 rounded-full bg-amber-500/20 text-amber-500 dark:text-amber-300 text-[10px] font-bold">
                      {unresolvedCommentsCount}
                    </span>
                  )}
                </button>
              )}

              {/* Code DSL Toggle */}
              <button
                onClick={() => {
                  onToggleCode();
                  setIsMoreMenuOpen(false);
                }}
                className={`w-full px-2.5 py-1.5 text-left rounded-lg text-xs flex items-center justify-between transition-colors ${isCodeOpen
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
                  { id: "slide", label: t("navbar.slideMode") },
                  { id: "uiux", label: t("navbar.wireframeMode") },
                  { id: "graphic", label: t("navbar.graphicMode") },
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      onModeChange(item.id as DesignMode);
                      setIsMoreMenuOpen(false);
                    }}
                    className={`w-full px-2.5 py-1 text-left rounded-lg text-xs flex items-center justify-between ${mode === item.id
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
