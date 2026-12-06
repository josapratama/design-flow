import React, { useState, useRef } from "react";
import { DesignProject, Slide } from "../types";
import { exportToPowerPoint, PptxExportMode } from "../engine/pptx-exporter";
import {
  exportArtboardToImage,
  copyArtboardToClipboard,
  applyWatermarkToCanvas,
} from "../engine/canvas-exporter";
import {
  exportToReactTailwind,
  exportProjectToReactDeck,
} from "../engine/tailwind-exporter";
import { generateDesignDSL } from "../engine/dsl-generator";
import { parseDesignDSL } from "../engine/dsl-parser";
import { generateStandaloneHtmlPresentation } from "../engine/html-exporter";
import { exportProjectToMarkdown } from "../utils/markdownSlideParser";
import { checkDeckHealth } from "../utils/slideHealthCheck";
import {
  Download,
  FileText,
  Image,
  Code2,
  Check,
  Loader2,
  Sparkles,
  X,
  BookOpen,
  FileCode,
  HardDrive,
  Globe,
  Copy,
  Printer,
  Archive,
  Package,
  UploadCloud,
  Video,
} from "lucide-react";
import confetti from "canvas-confetti";
import { exportToVideo } from "../engine/videoExporter";
import { toPng, toJpeg, toSvg, toCanvas } from "html-to-image";
import { waitForExportReady } from "../utils/exportReady";
import jsPDF from "jspdf";
import JSZip from "jszip";
import { ElementRenderer } from "./ElementRenderer";
import { getSlideBackground } from "../utils/slideStyle";
import { useDialog } from "./dialogs/DialogProvider";
import { useTranslation } from "../i18n/PolyglotContext";
import { PptxExportTab } from "./export/PptxExportTab";
import { ImageExportTab } from "./export/ImageExportTab";
import { PdfExportTab, PdfQuality, PdfLayout } from "./export/PdfExportTab";
import { CodeExportTab } from "./export/CodeExportTab";
import { NotesExportTab } from "./export/NotesExportTab";
import { HtmlExportTab } from "./export/HtmlExportTab";
import { EmbedExportTab } from "./export/EmbedExportTab";
import { VideoExportTab } from "./export/VideoExportTab";

export type ExportTabKey =
  | "pptx"
  | "image"
  | "pdf"
  | "code"
  | "notes"
  | "html"
  | "embed"
  | "video"
  | "bundle";

export const EXPORT_TABS: ExportTabKey[] = [
  "pptx",
  "image",
  "pdf",
  "code",
  "notes",
  "html",
  "embed",
  "video",
  "bundle",
];

interface ExportModalProps {
  project: DesignProject;
  activeSlide: Slide;
  artboardRef: React.RefObject<HTMLDivElement | null>;
  onClose: () => void;
  onLoadProject?: (project: DesignProject) => void;
}

export const ExportModal: React.FC<ExportModalProps> = ({
  project,
  activeSlide,
  artboardRef,
  onClose,
  onLoadProject,
}) => {
  const { alert: dialogAlert } = useDialog();
  const { t } = useTranslation();
  const [activeTab, setActiveTabState] = useState<ExportTabKey>(() => {
    try {
      const saved = localStorage.getItem("df_last_export_tab");
      if (saved && EXPORT_TABS.includes(saved as ExportTabKey)) {
        return saved as ExportTabKey;
      }
    } catch {}
    return "pptx";
  });

  const setActiveTab = (tab: ExportTabKey) => {
    setActiveTabState(tab);
    try {
      localStorage.setItem("df_last_export_tab", tab);
    } catch {}
  };

  const [isExporting, setIsExporting] = useState(false);
  const [imageScale, setImageScale] = useState<number>(2);
  const [pdfScope, setPdfScope] = useState<"all" | "active" | "custom">("all");
  const [pdfQuality, setPdfQuality] = useState<PdfQuality>("balanced");
  const [pdfLayout, setPdfLayout] = useState<PdfLayout>("presentation");
  const [customRange, setCustomRange] = useState<string>(() => `1-${project.slides.length}`);
  const [pptxScope, setPptxScope] = useState<"all" | "active" | "custom">("all");
  const [pptxMode, setPptxMode] = useState<PptxExportMode>("high_fidelity");
  const [pptxCustomRange, setPptxCustomRange] = useState<string>(() => `1-${project.slides.length}`);
  const [htmlScope, setHtmlScope] = useState<"all" | "active" | "custom">("all");
  const [htmlCustomRange, setHtmlCustomRange] = useState<string>(() => `1-${project.slides.length}`);
  const [codeScope, setCodeScope] = useState<"active" | "deck">("active");
  const [copiedCode, setCopiedCode] = useState(false);
  const [copiedOutline, setCopiedOutline] = useState(false);
  const [copiedBriefing, setCopiedBriefing] = useState(false);
  const [copiedSlidevMarkdown, setCopiedSlidevMarkdown] = useState(false);
  const [copiedBrandStyleGuide, setCopiedBrandStyleGuide] = useState(false);
  const [copiedSvg, setCopiedSvg] = useState(false);
  const [copiedEmbed, setCopiedEmbed] = useState(false);
  const [copiedImage, setCopiedImage] = useState(false);
  const [watermarkText, setWatermarkText] = useState<string>("");
  const [exportProgress, setExportProgress] = useState<string>("");
  const browserVideoAbortControllerRef = useRef<AbortController | null>(null);

  // Keyboard listener: Escape to close & number keys 1-9 to switch tabs
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      if (target?.tagName === "INPUT" || target?.tagName === "TEXTAREA" || target?.tagName === "SELECT") {
        if (e.key === "Escape") {
          target.blur();
        }
        return;
      }

      if (e.key === "Escape") {
        if (!isExporting) {
          onClose();
        }
        return;
      }

      // Keys 1 to 9 for tab switching
      const num = parseInt(e.key, 10);
      if (!isNaN(num) && num >= 1 && num <= EXPORT_TABS.length && !e.ctrlKey && !e.altKey && !e.metaKey) {
        e.preventDefault();
        setActiveTab(EXPORT_TABS[num - 1]);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose, isExporting]);

  const tailwindCode =
    codeScope === "deck"
      ? exportProjectToReactDeck(project)
      : exportToReactTailwind(activeSlide);

  const generateOutlineMarkdown = () => {
    const title = project.title || "Presentasi";
    const totalWords = project.slides.reduce((acc, s) => {
      const w = (s.notes || "").trim().split(/\s+/).filter(Boolean).length;
      return acc + w;
    }, 0);
    const totalSeconds =
      Math.ceil((totalWords / 130) * 60) + project.slides.length * 15;
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    const durationStr = minutes > 0 ? `${minutes}m ${seconds}d` : `${seconds}d`;

    const lines = [
      `# Panduan & Outline Pembicara: ${title}`,
      `> Lembar Contekan Presentasi (Speaker Handout Cheat Sheet)`,
      "",
      `- **Jumlah Slide**: ${project.slides.length} slide`,
      `- **Estimasi Waktu Total**: ~${durationStr} (kecepatan santai ~130 kata/menit)`,
      `- **Rasio Kanvas**: ${project.slides[0]?.presetName || "16:9"}`,
      "",
      "============================================================",
      "",
    ];

    project.slides.forEach((s, idx) => {
      const slideWords = (s.notes || "")
        .trim()
        .split(/\s+/)
        .filter(Boolean).length;
      const slideSec = Math.ceil((slideWords / 130) * 60) + 15;

      lines.push(
        `## Slide ${idx + 1}: ${s.title || `Slide ${idx + 1}`} (~${slideSec} detik)`,
      );
      if (s.transition && s.transition !== "none") {
        lines.push(`*Efek Transisi: ${s.transition}*`);
      }
      lines.push("");

      // Extract key textual content from elements on this slide
      const keyPoints = s.elements
        .filter(
          (el) => !el.hidden && (el.content || el.subTitle || el.badgeText),
        )
        .map((el) => {
          const parts: string[] = [];
          if (el.content) parts.push(el.content.trim());
          if (el.subTitle) parts.push(`(${el.subTitle.trim()})`);
          if (el.badgeText) parts.push(`[${el.badgeText.trim()}]`);
          return parts.join(" ");
        })
        .filter(Boolean);

      if (keyPoints.length > 0) {
        lines.push(`### ${t("exportModal.notes.screenPointsLabel")}:`);
        keyPoints.forEach((pt) => lines.push(`- ${pt}`));
        lines.push("");
      }

      lines.push(`### ${t("exportModal.notes.speakerNotesTitle")}:`);
      if (s.notes && s.notes.trim()) {
        lines.push(s.notes.trim());
      } else if (keyPoints.length > 0) {
        lines.push(`💡 *Saran Pembicara: Jelaskan konsep utama slide ini (${s.title || `Slide ${idx + 1}`}) dengan menekankan poin: ${keyPoints.slice(0, 3).join(", ")}.*`);
      } else {
        lines.push(`💡 *Saran Pembicara: Buka pembahasan mengenai ${s.title || `poin slide ${idx + 1}`} dan ajak audiens berdiskusi.*`);
      }

      lines.push("");
      lines.push(
        "------------------------------------------------------------",
      );
      lines.push("");
    });

    return lines.join("\n");
  };

  const handleCopyOutline = () => {
    navigator.clipboard.writeText(generateOutlineMarkdown());
    setCopiedOutline(true);
    setTimeout(() => setCopiedOutline(false), 2000);
  };

  const handlePrintHandout = () => {
    const title = project.title || "Naskah Presentasi";
    const totalWords = project.slides.reduce(
      (acc, s) =>
        acc + (s.notes || "").trim().split(/\s+/).filter(Boolean).length,
      0,
    );
    const estSec = Math.round((totalWords / 130) * 60);
    const estMin = Math.floor(estSec / 60);

    const printHtml = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8" />
          <title>${title} - Handout Naskah Presenter</title>
          <style>
            @media print {
              @page { margin: 1.5cm; }
              body { font-family: 'Segoe UI', system-ui, -apple-system, sans-serif; color: #1e293b; line-height: 1.5; font-size: 13px; }
              .page-break { page-break-after: always; }
              .no-print { display: none; }
            }
            body { font-family: 'Segoe UI', system-ui, -apple-system, sans-serif; color: #1e293b; max-width: 800px; margin: 0 auto; padding: 24px; line-height: 1.6; }
            .header-banner { border-bottom: 2px solid #4f46e5; padding-bottom: 12px; margin-bottom: 20px; }
            .badge { display: inline-block; padding: 2px 8px; border-radius: 4px; background: #e0e7ff; color: #3730a3; font-weight: 600; font-size: 11px; }
            .slide-card { border: 1px solid #cbd5e1; border-radius: 8px; padding: 16px; margin-bottom: 20px; background: #f8fafc; }
            .slide-header { display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #e2e8f0; padding-bottom: 8px; margin-bottom: 10px; }
            .slide-title { font-size: 15px; font-weight: bold; color: #0f172a; }
            .slide-notes { background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 12px; font-size: 13px; color: #334155; white-space: pre-wrap; min-height: 50px; }
            .notes-empty { color: #94a3b8; font-style: italic; }
            .handwritten-area { border: 1px dashed #cbd5e1; border-radius: 6px; padding: 10px; margin-top: 10px; color: #94a3b8; font-size: 11px; height: 35px; }
          </style>
        </head>
        <body>
          <div class="header-banner">
            <h1 style="margin: 0 0 4px 0; font-size: 22px; color: #1e1b4b;">${title}</h1>
            <div style="font-size: 12px; color: #64748b;">
              Handout Pembicara & Naskah Sidang • ${project.slides.length} Slide • Total ~${totalWords} Kata (~${estMin}m ${estSec % 60}d estimasi bicara)
            </div>
          </div>
          ${project.slides
        .map(
          (s, idx) => `
            <div class="slide-card">
              <div class="slide-header">
                <span class="slide-title">Slide ${idx + 1}: ${s.title}</span>
                <span class="badge">${(s.notes || "").trim().split(/\s+/).filter(Boolean).length} kata</span>
              </div>
              <div class="slide-notes ${!s.notes?.trim() ? "notes-empty" : ""}">
                ${s.notes?.trim() ? s.notes.trim() : t("presenter.noNotesForSlide")}
              </div>
              <div class="handwritten-area">${t("exportModal.pdf.additionalNotesMemo")}</div>
            </div>
          `,
        )
        .join("")}
          <script>
            window.onload = function() {
              window.print();
            };
          </script>
        </body>
      </html>
    `;

    const printWin = window.open("", "_blank", "width=900,height=800");
    if (printWin) {
      printWin.document.open();
      printWin.document.write(printHtml);
      printWin.document.close();
    } else {
      dialogAlert({
        title: t("exportModal.errors.popupBlockedTitle"),
        message: t("exportModal.errors.popupBlockedMsg"),
        variant: "warning",
      });
    }
  };

  const handleDownloadSpeakerNotes = () => {
    const title = project.title || "Presentasi";
    const content = generateOutlineMarkdown();
    const blob = new Blob([content], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${title.toLowerCase().replace(/[^a-z0-9]/g, "_")}_panduan_outline_pembicara.md`;
    link.click();
    URL.revokeObjectURL(url);
    confetti({ particleCount: 50, spread: 50, origin: { y: 0.7 } });
  };

  const generateExecutiveBriefingText = (): string => {
    const lines: string[] = [
      `📌 *RINGKASAN EKSEKUTIF & NOTULA PRESENTASI*`,
      `*Judul*: ${project.title || "Presentasi Studio"}`,
      `*Jumlah Slide*: ${project.slides.length} Halaman`,
      `*Tanggal*: ${new Date().toLocaleDateString("id-ID", { dateStyle: "long" })}`,
      "",
      `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`,
      `🎯 *POIN-POIN UTAMA PEMBAHASAN:*`,
      `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`,
      "",
    ];

    project.slides.forEach((s, idx) => {
      const headingEl = s.elements.find(
        (el) => !el.hidden && (el.type === "heading" || (el.fontSize && el.fontSize >= 28)),
      );
      const title = s.title || headingEl?.content || `Slide ${idx + 1}`;
      lines.push(`*${idx + 1}. ${title}*`);

      const keyPoints = s.elements
        .filter(
          (el) =>
            !el.hidden &&
            (el.content || el.subTitle || el.badgeText) &&
            el.id !== headingEl?.id,
        )
        .slice(0, 3)
        .map((el) => {
          let text = (el.content || "").trim();
          if (el.subTitle) text += ` (${el.subTitle.trim()})`;
          if (el.badgeText) text = `[${el.badgeText.trim()}] ${text}`;
          return text;
        })
        .filter(Boolean);

      if (keyPoints.length > 0) {
        keyPoints.forEach((pt) => lines.push(`  • ${pt}`));
      }

      if (s.notes && s.notes.trim()) {
        lines.push(`  💬 _${t("presenter.speakerNotes")}: ${s.notes.trim()}_`);
      }
      lines.push("");
    });

    lines.push(`━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`);
    lines.push(`_${t("exportModal.notes.autoGeneratedBy")}_`);
    return lines.join("\n");
  };

  const handleDownloadExecutiveBriefing = () => {
    const title = project.title || "Presentasi";
    const text = generateExecutiveBriefingText();
    const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${title.toLowerCase().replace(/[^a-z0-9]/g, "_")}_ringkasan_eksekutif.txt`;
    link.click();
    URL.revokeObjectURL(url);
    confetti({ particleCount: 50, spread: 50, origin: { y: 0.7 } });
  };

  const handleCopyExecutiveBriefing = () => {
    const text = generateExecutiveBriefingText();
    navigator.clipboard.writeText(text);
    setCopiedBriefing(true);
    setTimeout(() => setCopiedBriefing(false), 2000);
    confetti({ particleCount: 40, spread: 40, origin: { y: 0.7 } });
  };

  const generateSlidevMarkdown = (): string => {
    return exportProjectToMarkdown(project);
  };

  const handleCopySlidevMarkdown = () => {
    const text = generateSlidevMarkdown();
    navigator.clipboard.writeText(text);
    setCopiedSlidevMarkdown(true);
    setTimeout(() => setCopiedSlidevMarkdown(false), 2000);
    confetti({ particleCount: 40, spread: 40, origin: { y: 0.7 } });
  };

  const handleDownloadSlidevMarkdown = () => {
    const title = project.title || "Presentasi";
    const text = generateSlidevMarkdown();
    const blob = new Blob([text], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${title.toLowerCase().replace(/[^a-z0-9]/g, "_")}_slidev_deck.md`;
    link.click();
    URL.revokeObjectURL(url);
    confetti({ particleCount: 50, spread: 50, origin: { y: 0.7 } });
  };

  const generateBrandStyleGuideMarkdown = (): string => {
    const title = project.title || "Presentasi Studio";
    const fontsSet = new Set<string>();
    const colorsSet = new Set<string>();

    project.slides.forEach((s) => {
      if (s.background) colorsSet.add(s.background.toLowerCase());
      s.elements.forEach((el) => {
        if (el.fontFamily) fontsSet.add(el.fontFamily);
        if (el.fill && el.fill.startsWith("#")) colorsSet.add(el.fill.toLowerCase());
        if (el.color && el.color.startsWith("#")) colorsSet.add(el.color.toLowerCase());
        if (el.stroke && el.stroke.startsWith("#")) colorsSet.add(el.stroke.toLowerCase());
      });
    });

    const fontsList = Array.from(fontsSet);
    const colorsList = Array.from(colorsSet);

    const lines = [
      `# 🎨 Panduan Gaya Merek (Brand Style Guide): ${title}`,
      `> Dokumen Identitas Visual, Tipografi, dan Palet Warna Proyek`,
      "",
      `- **Jumlah Slide**: ${project.slides.length} Halaman`,
      `- **Format Kanvas**: ${project.slides[0]?.presetName || "16:9 (1920x1080)"}`,
      `- **Dibuat Tanggal**: ${new Date().toLocaleDateString("id-ID", { dateStyle: "long" })}`,
      "",
      `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`,
      `### 1. Palet Warna Proyek (Color Palette)`,
      `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`,
      "",
    ];

    if (colorsList.length > 0) {
      colorsList.forEach((c, idx) => {
        lines.push(`- **Warna ${idx + 1}**: \`${c.toUpperCase()}\``);
      });
    } else {
      lines.push(`- *Tidak ada warna heksadesimal kustom.*`);
    }

    lines.push("");
    lines.push(`━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`);
    lines.push(`### 2. Tipografi (Typography)`);
    lines.push(`━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`);
    lines.push("");

    if (fontsList.length > 0) {
      fontsList.forEach((f) => {
        lines.push(`- **Font Family**: ${f}`);
      });
    } else {
      lines.push(`- **Font Default**: Inter / Plus Jakarta Sans / System UI`);
    }

    lines.push("");
    lines.push(`━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`);
    lines.push(`### 3. Ringkasan Aset & Struktur Slide`);
    lines.push(`━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`);
    lines.push("");
    project.slides.forEach((s, idx) => {
      lines.push(`- **Slide ${idx + 1}**: ${s.title || `Slide ${idx + 1}`} (${s.elements.length} elemen visual)`);
    });

    lines.push("");
    lines.push(`---`);
    lines.push(`_${t("exportModal.notes.autoGeneratedBy")}_`);

    return lines.join("\n");
  };

  const handleDownloadBrandStyleGuide = () => {
    const title = project.title || "Presentasi";
    const text = generateBrandStyleGuideMarkdown();
    const blob = new Blob([text], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${title.toLowerCase().replace(/[^a-z0-9]/g, "_")}_brand_styleguide.md`;
    link.click();
    URL.revokeObjectURL(url);
    confetti({ particleCount: 50, spread: 50, origin: { y: 0.7 } });
  };

  const handleCopyBrandStyleGuide = () => {
    const text = generateBrandStyleGuideMarkdown();
    navigator.clipboard.writeText(text);
    setCopiedBrandStyleGuide(true);
    setTimeout(() => setCopiedBrandStyleGuide(false), 2000);
    confetti({ particleCount: 40, spread: 40, origin: { y: 0.7 } });
  };

  const handleDownloadBundle = () => {
    const bundle = {
      version: "2.3.0",
      exportedAt: Date.now(),
      project,
      assets: {},
    };
    const jsonStr = JSON.stringify(bundle, null, 2);
    const blob = new Blob([jsonStr], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${(project.title || "designflow-presentation").replace(/[^a-zA-Z0-9_-]/g, "_")}.dflow`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    confetti({ particleCount: 50, spread: 60, origin: { y: 0.6 } });
  };

  const handleImportBundleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const inputElement = e.target;
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const text = event.target?.result as string;
        let importedProject: any = null;
        try {
          const parsed = JSON.parse(text);
          importedProject = parsed.project || parsed;
        } catch {
          // Fallback: parse as DesignFlow DSL text if not JSON
          try {
            importedProject = parseDesignDSL(text, project.mode);
          } catch {
            throw new Error(t("exportModal.errors.bundleImportInvalid") || "Format berkas .dflow tidak valid (bukan JSON maupun DSL yang sah).");
          }
        }

        if (!importedProject || !Array.isArray(importedProject.slides)) {
          throw new Error("Format berkas paket .dflow tidak valid.");
        }
        onLoadProject?.(importedProject);
        confetti({ particleCount: 60, spread: 70, origin: { y: 0.6 } });
        onClose();
      } catch (err: any) {
        dialogAlert({
          title: t("exportModal.errors.bundleImportFailed"),
          message: err.message || t("exportModal.errors.bundleImportInvalid"),
          variant: "danger",
        });
      } finally {
        inputElement.value = "";
      }
    };
    reader.readAsText(file);
  };

  const handleDownloadDSL = () => {
    const dslText = generateDesignDSL(project);
    const blob = new Blob([dslText], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    const safeTitle = (project.title || "presentasi").toLowerCase().replace(/[^a-z0-9]/g, "_");
    link.download = `${safeTitle}.dflow`;
    link.click();
    URL.revokeObjectURL(url);
    confetti({ particleCount: 50, spread: 50, origin: { y: 0.7 } });
  };

  const handleDownloadJSON = () => {
    const jsonStr = JSON.stringify(project, null, 2);
    const blob = new Blob([jsonStr], {
      type: "application/json;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    const safeTitle = (project.title || "presentasi").toLowerCase().replace(/[^a-z0-9]/g, "_");
    link.download = `${safeTitle}.designflow.json`;
    link.click();
    URL.revokeObjectURL(url);
    confetti({ particleCount: 50, spread: 50, origin: { y: 0.7 } });
  };

  // Helper to parse custom range strings like "1-3, 5, 7-9"
  const parseSlideRange = (rangeStr: string, total: number): number[] => {
    const indices = new Set<number>();
    const parts = rangeStr.split(/[,;\s]+/);
    for (const part of parts) {
      if (!part.trim()) continue;
      if (part.includes("-")) {
        const [startStr, endStr] = part.split("-");
        const start = Math.max(1, parseInt(startStr, 10));
        const end = Math.min(total, parseInt(endStr, 10));
        if (!isNaN(start) && !isNaN(end)) {
          for (let i = start; i <= end; i++) indices.add(i - 1);
        }
      } else {
        const num = parseInt(part, 10);
        if (!isNaN(num) && num >= 1 && num <= total) {
          indices.add(num - 1);
        }
      }
    }
    return Array.from(indices).sort((a, b) => a - b);
  };

  const handleDownloadStandaloneHTML = () => {
    let targetSlides = project.slides;
    if (htmlScope === "active") {
      targetSlides = [activeSlide];
    } else if (htmlScope === "custom") {
      const matched = parseSlideRange(htmlCustomRange, project.slides.length);
      targetSlides = matched.map((i) => project.slides[i]).filter(Boolean);
      if (targetSlides.length === 0) targetSlides = [activeSlide];
    }

    const htmlString = generateStandaloneHtmlPresentation(project, targetSlides);
    const blob = new Blob([htmlString], { type: "text/html;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    const title = htmlScope === "active" ? (activeSlide.title || project.title || "Presentasi") : (project.title || "Presentasi");
    link.download = `${title.toLowerCase().replace(/[^a-z0-9]/g, "_")}_slideshow.html`;
    link.click();
    URL.revokeObjectURL(url);
    confetti({ particleCount: 50, spread: 60, origin: { y: 0.7 } });
  };

  const handleDownloadWebBundleZip = async () => {
    setIsExporting(true);
    setExportProgress("Menyusun arsip bundel web (.zip)...");
    try {
      const zip = new JSZip();
      const title = project.title || "Presentasi";
      const cleanName = title.toLowerCase().replace(/[^a-z0-9]/g, "_");

      let targetSlides = project.slides;
      if (htmlScope === "active") {
        targetSlides = [activeSlide];
      } else if (htmlScope === "custom") {
        const matched = parseSlideRange(htmlCustomRange, project.slides.length);
        targetSlides = matched.map((i) => project.slides[i]).filter(Boolean);
        if (targetSlides.length === 0) targetSlides = [activeSlide];
      }

      // 1. Standalone HTML presentation
      const htmlContent = generateStandaloneHtmlPresentation(project, targetSlides);
      zip.file("index.html", htmlContent);

      // 2. Project JSON Backup
      zip.file(
        `${cleanName}.designflow.json`,
        JSON.stringify(project, null, 2),
      );

      // 3. DSL source
      zip.file(`${cleanName}.dflow`, generateDesignDSL(project));

      // 4. Speaker Handout
      zip.file("speaker_handout.md", generateOutlineMarkdown());

      // 5. Documentation
      zip.file(
        "README.md",
        `# ${title} - Paket Presentasi DesignFlow Studio\n\n` +
        `Paket ini siap dibuka secara offline tanpa instalasi software apa pun.\n\n` +
        `## Berkas yang Disertakan:\n` +
        `- **index.html**: Buka file ini di browser (Chrome, Edge, Safari, Firefox) untuk memulai slideshow mandiri offline.\n` +
        `- **${cleanName}.designflow.json**: Berkas sumber proyek untuk diimpor kembali ke DesignFlow Studio.\n` +
        `- **${cleanName}.dflow**: Format kode sumber DesignFlow DSL.\n` +
        `- **speaker_handout.md**: Panduan narasi dan catatan naskah pembicara per slide.\n\n` +
        `Dibuat dengan DesignFlow Studio.`,
      );

      setExportProgress("Mengompresi paket zip...");
      const content = await zip.generateAsync({ type: "blob" });
      const url = URL.createObjectURL(content);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${cleanName}_presentation_bundle.zip`;
      link.click();
      URL.revokeObjectURL(url);

      confetti({ particleCount: 75, spread: 65, origin: { y: 0.7 } });
    } catch (err: any) {
      dialogAlert({
        title: t("exportModal.errors.zipFailed"),
        message:
          t("exportModal.errors.zipFailedMsg") +
          (err?.message || "Kesalahan tidak diketahui"),
        variant: "danger",
      });
    } finally {
      setIsExporting(false);
      setExportProgress("");
    }
  };

  const handleExportPPTX = async () => {
    setIsExporting(true);
    setExportProgress("Menyusun presentasi PowerPoint...");
    try {
      let targetSlides = project.slides;
      if (pptxScope === "active") {
        targetSlides = [activeSlide];
      } else if (pptxScope === "custom") {
        const matched = parseSlideRange(pptxCustomRange, project.slides.length);
        targetSlides = matched.map((i) => project.slides[i]).filter(Boolean);
        if (targetSlides.length === 0) targetSlides = [activeSlide];
      }

      let slideImagesMap: Map<string, string> | undefined = undefined;
      if (pptxMode === "high_fidelity") {
        slideImagesMap = new Map();
        for (let i = 0; i < targetSlides.length; i++) {
          const curSlide = targetSlides[i];
          setExportProgress(`Merender Slide HD ${i + 1} dari ${targetSlides.length} ke PowerPoint...`);
          const origIdx = project.slides.findIndex((s) => s.id === curSlide.id);
          const targetElement = document.getElementById(
            `export-slide-offscreen-${origIdx}`,
          );
          if (targetElement) {
            await waitForExportReady(targetElement);
            let imgData: string;
            if (watermarkText.trim()) {
              const canvas = await toCanvas(targetElement, {
                quality: 0.95,
                pixelRatio: 1.5,
              });
              applyWatermarkToCanvas(canvas, watermarkText);
              imgData = canvas.toDataURL("image/jpeg", 0.95);
            } else {
              imgData = await toJpeg(targetElement, {
                quality: 0.95,
                pixelRatio: 1.5,
              });
            }
            slideImagesMap.set(curSlide.id, imgData);
          }
        }
      }

      setExportProgress("Menyusun berkas PowerPoint (.pptx)...");
      await exportToPowerPoint(project, targetSlides, {
        mode: pptxMode,
        slideImagesMap,
        watermarkText: watermarkText.trim() || undefined,
      });
      confetti({ particleCount: 70, spread: 60, origin: { y: 0.7 } });
    } catch (err: any) {
      dialogAlert({
        title: t("exportModal.errors.pptxFailed"),
        message:
          t("exportModal.errors.pptxFailedMsg") +
          (err?.message || "Kesalahan tidak diketahui"),
        variant: "danger",
      });
    } finally {
      setIsExporting(false);
      setExportProgress("");
    }
  };

  const handleExportAllSlidesZip = async () => {
    setIsExporting(true);
    setExportProgress("Menyiapkan arsip bundel gambar .ZIP...");
    try {
      const zip = new JSZip();
      const folderName = `${(project.title || "slides").toLowerCase().replace(/[^a-z0-9]/g, "_")}_images`;
      const imgFolder = zip.folder(folderName) || zip;

      for (let i = 0; i < project.slides.length; i++) {
        const curSlide = project.slides[i];
        setExportProgress(
          `Merender slide ${i + 1} dari ${project.slides.length} (${imageScale}x PNG)...`,
        );

        const targetElement = document.getElementById(
          `export-slide-offscreen-${i}`,
        );
        if (targetElement) {
          await waitForExportReady(targetElement);
          let base64Data: string;
          if (watermarkText.trim()) {
            const canvas = await toCanvas(targetElement, {
              quality: 0.95,
              pixelRatio: imageScale,
            });
            applyWatermarkToCanvas(canvas, watermarkText);
            base64Data = canvas.toDataURL("image/png").split(",")[1];
          } else {
            const dataUrl = await toPng(targetElement, {
              quality: 0.95,
              pixelRatio: imageScale,
            });
            base64Data = dataUrl.split(",")[1];
          }
          const slideNum = String(i + 1).padStart(2, "0");
          const safeTitle = (curSlide.title || `slide_${i + 1}`)
            .toLowerCase()
            .replace(/[^a-z0-9]/g, "_");
          imgFolder.file(`slide_${slideNum}_${safeTitle}.png`, base64Data, {
            base64: true,
          });
        }
      }

      setExportProgress("Mengompresi berkas .ZIP...");
      const content = await zip.generateAsync({ type: "blob" });
      const url = URL.createObjectURL(content);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${folderName}.zip`;
      link.click();
      URL.revokeObjectURL(url);

      confetti({ particleCount: 75, spread: 65, origin: { y: 0.7 } });
    } catch (err: any) {
      dialogAlert({
        title: t("exportModal.errors.zipFailed"),
        message:
          t("exportModal.errors.zipFailedMsg") +
          (err?.message || "Kesalahan tidak diketahui"),
        variant: "danger",
      });
    } finally {
      setIsExporting(false);
      setExportProgress("");
    }
  };

  const handleExportImage = async (format: "png" | "jpeg" | "svg" | "webp") => {
    if (!artboardRef.current) return;
    setIsExporting(true);
    setExportProgress(
      `Mengambil tangkapan kanvas (${format.toUpperCase()} ${imageScale}x)...`,
    );
    try {
      const safeSlideTitle = (activeSlide?.title || "slide").toLowerCase().replace(/\s+/g, "_");
      await exportArtboardToImage(
        artboardRef.current,
        format,
        safeSlideTitle,
        imageScale,
        watermarkText,
      );
      confetti({ particleCount: 60, spread: 50, origin: { y: 0.7 } });
    } catch (err: any) {
      dialogAlert({
        title: t("exportModal.errors.imageFailed"),
        message:
          t("exportModal.errors.imageFailedMsg") +
          (err?.message || "Kesalahan tidak diketahui"),
        variant: "danger",
      });
    } finally {
      setIsExporting(false);
      setExportProgress("");
    }
  };

  const handleCopyImageToClipboard = async () => {
    if (!artboardRef.current) return;
    setIsExporting(true);
    setExportProgress(`Menyalin kanvas ke clipboard (${imageScale}x)...`);
    try {
      const success = await copyArtboardToClipboard(
        artboardRef.current,
        imageScale,
        watermarkText,
      );
      if (success) {
        setCopiedImage(true);
        confetti({ particleCount: 35, spread: 50, origin: { y: 0.7 } });
        setTimeout(() => setCopiedImage(false), 2500);
      } else {
        dialogAlert({
          title: t("exportModal.errors.clipboardPermTitle"),
          message: t("exportModal.errors.clipboardPermMsg"),
          variant: "warning",
        });
      }
    } catch (err: any) {
      dialogAlert({
        title: t("exportModal.errors.copyImageFailed"),
        message:
          t("exportModal.errors.copyImageFailedMsg") +
          (err?.message || "Kesalahan tidak diketahui"),
        variant: "danger",
      });
    } finally {
      setIsExporting(false);
      setExportProgress("");
    }
  };

  const handleCopySvgCode = async () => {
    if (!artboardRef.current) return;
    setIsExporting(true);
    setExportProgress("Mengonversi kanvas menjadi markup vektor SVG...");
    try {
      const dataUrl = await toSvg(artboardRef.current, {
        quality: 1,
        filter: (node: HTMLElement) => {
          if (
            node.classList &&
            (node.classList.contains("transform-handles") ||
              node.classList.contains("export-ignore"))
          ) {
            return false;
          }
          if (
            node.getAttribute &&
            node.getAttribute("data-export-ignore") === "true"
          ) {
            return false;
          }
          return true;
        },
      });

      let svgContent = "";
      if (dataUrl.includes("base64,")) {
        svgContent = atob(dataUrl.split("base64,")[1]);
      } else {
        svgContent = decodeURIComponent(
          dataUrl.replace(/^data:image\/svg\+xml;charset=utf-8,/, ""),
        );
      }

      await navigator.clipboard.writeText(svgContent);
      setCopiedSvg(true);
      setTimeout(() => setCopiedSvg(false), 2500);
      confetti({ particleCount: 50, spread: 60, origin: { y: 0.7 } });
    } catch (err: any) {
      dialogAlert({
        title: t("exportModal.errors.copySvgFailed"),
        message:
          t("exportModal.errors.copySvgFailedMsg") +
          (err?.message || "Kesalahan tidak diketahui"),
        variant: "danger",
      });
    } finally {
      setIsExporting(false);
      setExportProgress("");
    }
  };

  // Multi-Slide or Active-Slide PDF Exporter (renders slides offscreen)
  const handleExportPDF = async () => {
    setIsExporting(true);
    try {
      let targetSlides = project.slides;
      if (pdfScope === "active") {
        targetSlides = [activeSlide];
      } else if (pdfScope === "custom") {
        const matched = parseSlideRange(customRange, project.slides.length);
        targetSlides = matched.map((i) => project.slides[i]).filter(Boolean);
        if (targetSlides.length === 0) targetSlides = [activeSlide];
      }
      if (pdfLayout === "handout") {
        // A4 page dimensions in points: 595.28 x 841.89 pt
        const a4Width = 595.28;
        const a4Height = 841.89;
        const marginX = 40;
        const marginY = 36;
        const contentWidth = a4Width - marginX * 2; // 515.28 pt

        const pdf = new jsPDF({
          orientation: "portrait",
          unit: "pt",
          format: "a4",
          compress: true,
        });

        for (let i = 0; i < targetSlides.length; i++) {
          const curSlide = targetSlides[i];
          setExportProgress(
            `Merender Handout Slide ${i + 1} dari ${targetSlides.length}...`,
          );

          if (i > 0) {
            pdf.addPage("a4", "portrait");
          }

          const origIdx = project.slides.findIndex((s) => s.id === curSlide.id);
          const targetElement = document.getElementById(
            `export-slide-offscreen-${origIdx}`,
          );

          if (targetElement) {
            await waitForExportReady(targetElement);
            const imgData = await toJpeg(targetElement, {
              quality: pdfQuality === "uncompressed" ? 1 : 0.88,
              pixelRatio: 1.25,
            });

            // Top Header: Document Title & Slide Indicator
            pdf.setFont("helvetica", "bold");
            pdf.setFontSize(8);
            pdf.setTextColor(100, 116, 139);
            pdf.text(
              (project.title || "PRESENTASI").toUpperCase(),
              marginX,
              marginY + 6,
            );
            pdf.text(
              `SLIDE ${i + 1} / ${targetSlides.length}`,
              a4Width - marginX,
              marginY + 6,
              { align: "right" },
            );

            // Divider rule
            pdf.setDrawColor(226, 232, 240);
            pdf.setLineWidth(0.75);
            pdf.line(marginX, marginY + 12, a4Width - marginX, marginY + 12);

            // Slide Image Preview (top half of A4)
            const slideImgW = contentWidth;
            const slideImgH = slideImgW * (curSlide.height / curSlide.width);
            const slideImgY = marginY + 20;

            pdf.addImage(
              imgData,
              "JPEG",
              marginX,
              slideImgY,
              slideImgW,
              slideImgH,
              undefined,
              "FAST",
            );

            // Thin border around slide
            pdf.setDrawColor(203, 213, 225);
            pdf.setLineWidth(0.5);
            pdf.rect(marginX, slideImgY, slideImgW, slideImgH);

            // Content below slide:
            let curY = slideImgY + slideImgH + 24;

            // Slide Title
            pdf.setFont("helvetica", "bold");
            pdf.setFontSize(13);
            pdf.setTextColor(15, 23, 42);
            const titleLines = pdf.splitTextToSize(
              `${i + 1}. ${curSlide.title || `Slide ${i + 1}`}`,
              contentWidth,
            );
            pdf.text(titleLines, marginX, curY);
            curY += titleLines.length * 16 + 10;

            // Section Label: CATATAN PEMBICARA / SPEAKER NOTES
            pdf.setFont("helvetica", "bold");
            pdf.setFontSize(9);
            pdf.setTextColor(79, 70, 229);
            pdf.text(t("exportModal.pdf.speakerNotesHeading"), marginX, curY);
            curY += 14;

            // Notes Body
            const notesText = (curSlide.notes || "").trim();
            if (notesText) {
              pdf.setFont("helvetica", "normal");
              pdf.setFontSize(10);
              pdf.setTextColor(51, 65, 85);
              const noteLines = pdf.splitTextToSize(
                notesText,
                contentWidth - 8,
              );
              pdf.text(noteLines, marginX + 2, curY);
              curY += noteLines.length * 14 + 14;
            } else {
              pdf.setFont("helvetica", "italic");
              pdf.setFontSize(9);
              pdf.setTextColor(148, 163, 184);
              pdf.text(
                t("exportModal.pdf.noNotesMemo"),
                marginX + 2,
                curY,
              );
              curY += 18;
            }

            // Lined memo area for physical notes
            const linesRemaining = Math.max(
              2,
              Math.min(6, Math.floor((a4Height - marginY - 36 - curY) / 22)),
            );
            pdf.setDrawColor(226, 232, 240);
            pdf.setLineWidth(0.5);
            for (let l = 0; l < linesRemaining; l++) {
              pdf.line(
                marginX + 2,
                curY + l * 22,
                a4Width - marginX - 2,
                curY + l * 22,
              );
            }

            // Footer
            pdf.setFont("helvetica", "normal");
            pdf.setFontSize(8);
            pdf.setTextColor(148, 163, 184);
            pdf.text(
              "DesignFlow Presentation Handout Document",
              marginX,
              a4Height - marginY + 12,
            );
            pdf.text(
              `Halaman ${i + 1} dari ${targetSlides.length}`,
              a4Width - marginX,
              a4Height - marginY + 12,
              { align: "right" },
            );

            // Watermark (if any)
            if (watermarkText.trim()) {
              try {
                (pdf as any).saveGraphicsState?.();
                pdf.setTextColor(203, 213, 225);
                pdf.setFontSize(40);
                pdf.text(
                  watermarkText.trim().toUpperCase(),
                  a4Width / 2,
                  a4Height / 2,
                  { align: "center", angle: 35 },
                );
                (pdf as any).restoreGraphicsState?.();
              } catch { }
            }
          }
        }

        const fileBase =
          pdfScope === "active" ? activeSlide.title : project.title;
        const fileName = `${fileBase.toLowerCase().replace(/[^a-z0-9]/g, "_")}_handout.pdf`;
        pdf.save(fileName);
        confetti({ particleCount: 70, spread: 60, origin: { y: 0.7 } });
        return;
      }

      if (pdfLayout === "grid_2" || pdfLayout === "grid_4" || pdfLayout === "grid_6") {
        const a4Width = 595.28;
        const a4Height = 841.89;
        const marginX = 36;
        const marginY = 32;
        const contentWidth = a4Width - marginX * 2; // 523.28 pt

        const pdf = new jsPDF({
          orientation: "portrait",
          unit: "pt",
          format: "a4",
          compress: true,
        });

        const slidesPerPage = pdfLayout === "grid_2" ? 2 : pdfLayout === "grid_4" ? 4 : 6;
        const totalPages = Math.ceil(targetSlides.length / slidesPerPage);

        for (let p = 0; p < totalPages; p++) {
          setExportProgress(`Menyusun Handout Kisi Hal. ${p + 1} dari ${totalPages}...`);
          if (p > 0) {
            pdf.addPage("a4", "portrait");
          }

          // Top Header: Document Title & Handout Type
          pdf.setFont("helvetica", "bold");
          pdf.setFontSize(8);
          pdf.setTextColor(100, 116, 139);
          pdf.text(
            `${(project.title || "PRESENTASI").toUpperCase()} — ${pdfLayout === "grid_2" ? "KISI 2-UP" : pdfLayout === "grid_4" ? "KISI 4-UP" : "KISI 6-UP"
            }`,
            marginX,
            marginY + 6,
          );
          pdf.text(`HALAMAN ${p + 1} / ${totalPages}`, a4Width - marginX, marginY + 6, { align: "right" });

          // Divider rule
          pdf.setDrawColor(226, 232, 240);
          pdf.setLineWidth(0.75);
          pdf.line(marginX, marginY + 12, a4Width - marginX, marginY + 12);

          const pageSlides = targetSlides.slice(p * slidesPerPage, (p + 1) * slidesPerPage);

          for (let sIdx = 0; sIdx < pageSlides.length; sIdx++) {
            const curSlide = pageSlides[sIdx];
            const globalIdx = p * slidesPerPage + sIdx;

            const origIdx = project.slides.findIndex((s) => s.id === curSlide.id);
            const targetElement = document.getElementById(`export-slide-offscreen-${origIdx}`);
            let imgData: string | null = null;
            if (targetElement) {
              await waitForExportReady(targetElement);
              imgData = await toJpeg(targetElement, {
                quality: pdfQuality === "uncompressed" ? 1 : 0.88,
                pixelRatio: 1.25,
              });
            }

            if (pdfLayout === "grid_2") {
              // 2 Rows Stacked: Slide on left, Notes lines on right
              const rowY = marginY + 22 + sIdx * 370;
              const slideW = 270;
              const slideH = slideW * (curSlide.height / curSlide.width);

              if (imgData) {
                pdf.addImage(imgData, "JPEG", marginX, rowY, slideW, slideH, undefined, "FAST");
                pdf.setDrawColor(203, 213, 225);
                pdf.setLineWidth(0.5);
                pdf.rect(marginX, rowY, slideW, slideH);
              }

              // Slide Number & Title below thumbnail
              pdf.setFont("helvetica", "bold");
              pdf.setFontSize(10);
              pdf.setTextColor(15, 23, 42);
              const titleLines = pdf.splitTextToSize(`${globalIdx + 1}. ${curSlide.title || `Slide ${globalIdx + 1}`}`, slideW);
              pdf.text(titleLines, marginX, rowY + slideH + 16);

              // Right side: Audience Notes section
              const notesX = marginX + slideW + 18;
              const notesW = a4Width - marginX - notesX;
              pdf.setFont("helvetica", "bold");
              pdf.setFontSize(8);
              pdf.setTextColor(79, 70, 229);
              pdf.text(t("exportModal.pdf.audienceMemoHeading"), notesX, rowY + 10);

              // Ruled memo lines
              pdf.setDrawColor(226, 232, 240);
              pdf.setLineWidth(0.5);
              for (let l = 0; l < 8; l++) {
                const lineY = rowY + 28 + l * 20;
                pdf.line(notesX, lineY, notesX + notesW, lineY);
              }
            } else if (pdfLayout === "grid_4") {
              // 2 Columns x 2 Rows
              const col = sIdx % 2;
              const row = Math.floor(sIdx / 2);
              const colGap = 16;
              const slideW = (contentWidth - colGap) / 2;
              const slideH = slideW * (curSlide.height / curSlide.width);
              const cellX = marginX + col * (slideW + colGap);
              const cellY = marginY + 24 + row * (slideH + 54);

              if (imgData) {
                pdf.addImage(imgData, "JPEG", cellX, cellY, slideW, slideH, undefined, "FAST");
                pdf.setDrawColor(203, 213, 225);
                pdf.setLineWidth(0.5);
                pdf.rect(cellX, cellY, slideW, slideH);
              }

              // Title underneath
              pdf.setFont("helvetica", "bold");
              pdf.setFontSize(9);
              pdf.setTextColor(15, 23, 42);
              const titleLines = pdf.splitTextToSize(`${globalIdx + 1}. ${curSlide.title || `Slide ${globalIdx + 1}`}`, slideW);
              pdf.text(titleLines, cellX, cellY + slideH + 14);

              // Light note lines
              pdf.setDrawColor(226, 232, 240);
              pdf.setLineWidth(0.5);
              pdf.line(cellX, cellY + slideH + 30, cellX + slideW, cellY + slideH + 30);
              pdf.line(cellX, cellY + slideH + 42, cellX + slideW, cellY + slideH + 42);
            } else if (pdfLayout === "grid_6") {
              // 2 Columns x 3 Rows
              const col = sIdx % 2;
              const row = Math.floor(sIdx / 2);
              const colGap = 16;
              const slideW = (contentWidth - colGap) / 2;
              const slideH = slideW * (curSlide.height / curSlide.width);
              const cellX = marginX + col * (slideW + colGap);
              const cellY = marginY + 22 + row * (slideH + 28);

              if (imgData) {
                pdf.addImage(imgData, "JPEG", cellX, cellY, slideW, slideH, undefined, "FAST");
                pdf.setDrawColor(203, 213, 225);
                pdf.setLineWidth(0.5);
                pdf.rect(cellX, cellY, slideW, slideH);
              }

              pdf.setFont("helvetica", "bold");
              pdf.setFontSize(8);
              pdf.setTextColor(30, 41, 59);
              const titleLines = pdf.splitTextToSize(`${globalIdx + 1}. ${curSlide.title || `Slide ${globalIdx + 1}`}`, slideW);
              pdf.text(titleLines, cellX, cellY + slideH + 12);
            }
          }

          // Footer
          pdf.setFont("helvetica", "normal");
          pdf.setFontSize(8);
          pdf.setTextColor(148, 163, 184);
          pdf.text("DesignFlow Multi-Slide Handout Document", marginX, a4Height - marginY + 12);
          pdf.text(`Halaman ${p + 1} dari ${totalPages}`, a4Width - marginX, a4Height - marginY + 12, { align: "right" });

          // Watermark (if any)
          if (watermarkText.trim()) {
            try {
              (pdf as any).saveGraphicsState?.();
              pdf.setTextColor(203, 213, 225);
              pdf.setFontSize(40);
              pdf.text(watermarkText.trim().toUpperCase(), a4Width / 2, a4Height / 2, { align: "center", angle: 35 });
              (pdf as any).restoreGraphicsState?.();
            } catch { }
          }
        }

        const fileBase = pdfScope === "active" ? (activeSlide?.title || "slide") : (project.title || "presentasi");
        const fileName = `${fileBase.toLowerCase().replace(/[^a-z0-9]/g, "_")}_${pdfLayout}.pdf`;
        pdf.save(fileName);
        confetti({ particleCount: 70, spread: 60, origin: { y: 0.7 } });
        return;
      }

      // Default: Presentation Layout (Full-bleed 16:9, lazy initialization)
      let pdf: jsPDF | null = null;
      let renderedSlideCount = 0;

      for (let i = 0; i < targetSlides.length; i++) {
        const curSlide = targetSlides[i];
        setExportProgress(
          `Merender Slide ${i + 1} dari ${targetSlides.length} ke PDF (${pdfQuality === "uncompressed"
            ? "Lossless PNG"
            : pdfQuality === "high"
              ? "HD 0.95"
              : "Seimbang 0.88"
          })...`,
        );
        const origIdx = project.slides.findIndex((s) => s.id === curSlide.id);
        const targetElement = document.getElementById(
          `export-slide-offscreen-${origIdx}`,
        );
        if (targetElement) {
          await waitForExportReady(targetElement);
          let imgData: string;
          let imgFormat: "JPEG" | "PNG" = "JPEG";

          if (pdfQuality === "uncompressed") {
            imgData = await toPng(targetElement, {
              quality: 1,
              pixelRatio: 2.0,
            });
            imgFormat = "PNG";
          } else if (pdfQuality === "high") {
            imgData = await toJpeg(targetElement, {
              quality: 0.95,
              pixelRatio: 1.5,
            });
            imgFormat = "JPEG";
          } else {
            // Balanced (default) - crisp and compact: ~3-5 MB for 13 slides!
            imgData = await toJpeg(targetElement, {
              quality: 0.88,
              pixelRatio: 1.25,
            });
            imgFormat = "JPEG";
          }

          const slideOrientation =
            curSlide.width > curSlide.height ? "landscape" : "portrait";

          if (!pdf) {
            pdf = new jsPDF({
              orientation: slideOrientation,
              unit: "px",
              format: [curSlide.width, curSlide.height],
              compress: pdfQuality !== "uncompressed",
            });
          } else {
            pdf.addPage([curSlide.width, curSlide.height], slideOrientation);
          }
          renderedSlideCount++;

          pdf.addImage(
            imgData,
            imgFormat,
            0,
            0,
            curSlide.width,
            curSlide.height,
            undefined,
            "FAST",
          );
          if (watermarkText.trim()) {
            try {
              (pdf as any).saveGraphicsState?.();
              pdf.setTextColor(148, 163, 184);
              pdf.setFontSize(Math.max(28, Math.round(curSlide.width / 22)));
              pdf.text(
                watermarkText.trim().toUpperCase(),
                curSlide.width / 2,
                curSlide.height / 2,
                { align: "center", angle: 30 },
              );
              (pdf as any).restoreGraphicsState?.();
            } catch { }
          }
        }
      }

      if (!pdf || renderedSlideCount === 0) return;

      const fileBase =
        pdfScope === "active" ? (activeSlide?.title || "slide") : (project.title || "presentasi");
      const fileName = `${fileBase.toLowerCase().replace(/[^a-z0-9]/g, "_")}.pdf`;
      pdf.save(fileName);
      confetti({ particleCount: 70, spread: 60, origin: { y: 0.7 } });
    } catch (err: any) {
      dialogAlert({
        title: t("exportModal.errors.pdfFailed"),
        message:
          t("exportModal.errors.pdfFailedMsg") +
          (err?.message || "Kesalahan tidak diketahui"),
        variant: "danger",
      });
    } finally {
      setIsExporting(false);
      setExportProgress("");
    }
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(tailwindCode);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const handleDownloadCodeFile = () => {
    const blob = new Blob([tailwindCode], {
      type: "text/typescript;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    const safeSlideTitle = (activeSlide?.title || "slide").toLowerCase().replace(/[^a-z0-9]/g, "_");
    const baseName =
      codeScope === "deck"
        ? `${(project.title || "presentasi").toLowerCase().replace(/[^a-z0-9]/g, "_")}_deck.tsx`
        : `${safeSlideTitle}_slide.tsx`;
    link.download = baseName;
    link.click();
    URL.revokeObjectURL(url);
    confetti({ particleCount: 50, spread: 50, origin: { y: 0.7 } });
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 md:p-8 select-none">
      <div className="w-full max-w-2xl lg:max-w-4xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl sm:rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[calc(100vh-3.5rem)] sm:max-h-[calc(100vh-5rem)] my-auto animate-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="p-5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-950/40">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-indigo-500/10 text-indigo-500 dark:text-indigo-400">
              <Download className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                {t("exportModal.title") || "Ekspor Proyek Desain"}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {t("exportModal.subtitle") || "Pilih format ekspor sesuai kebutuhan Anda"}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-700 dark:hover:text-white rounded-lg transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="flex border-b border-slate-200 dark:border-slate-800 bg-slate-100/70 dark:bg-slate-950/20 px-3 sm:px-5 gap-1 sm:gap-2 pt-2 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden shrink-0">
          {[
            { id: "pptx", icon: FileText, label: t("exportModal.tabs.pptx"), shortLabel: t("exportModal.shortTabs.pptx") },
            { id: "image", icon: Image, label: t("exportModal.tabs.image"), shortLabel: t("exportModal.shortTabs.image") },
            { id: "pdf", icon: FileText, label: t("exportModal.tabs.pdf", { count: project.slides.length }), shortLabel: t("exportModal.shortTabs.pdf") },
            { id: "code", icon: Code2, label: t("exportModal.tabs.code"), shortLabel: t("exportModal.shortTabs.code") },
            { id: "notes", icon: BookOpen, label: t("exportModal.tabs.notes"), shortLabel: t("exportModal.shortTabs.notes") },
            { id: "html", icon: Globe, label: t("exportModal.tabs.html"), shortLabel: t("exportModal.shortTabs.html") },
            { id: "embed", icon: Code2, label: t("exportModal.tabs.embed"), shortLabel: t("exportModal.shortTabs.embed") },
            { id: "video", icon: Video, label: t("exportModal.tabs.video"), shortLabel: t("exportModal.shortTabs.video"), badge: "AI" },
            { id: "bundle", icon: Package, label: t("exportModal.tabs.bundle"), shortLabel: t("exportModal.shortTabs.bundle") },
          ].map((tab: any) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`pb-2.5 sm:pb-3 px-2.5 sm:px-3 text-xs font-semibold flex items-center gap-1.5 sm:gap-2 border-b-2 transition-all whitespace-nowrap cursor-pointer shrink-0 ${isActive
                  ? "border-indigo-600 text-indigo-600 dark:border-indigo-500 dark:text-indigo-400 font-bold"
                  : "border-transparent text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                  }`}
              >
                <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                <span className="hidden sm:inline">{tab.label}</span>
                <span className="inline sm:hidden">{tab.shortLabel}</span>
                {tab.badge && (
                  <span className="text-[9px] px-1.5 py-0.2 rounded-full bg-rose-500/15 text-rose-600 dark:text-rose-400 font-bold border border-rose-500/30">
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Tab Body */}
        <div className="p-4 sm:p-6 flex-1 min-h-0 overflow-y-auto bg-white dark:bg-slate-900">
          {(activeTab === "pptx" || activeTab === "pdf" || activeTab === "html" || activeTab === "video") && (() => {
            const issues = checkDeckHealth(project);
            return issues.length === 0 ? (
              <div className="mb-4 px-3 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-emerald-700 dark:text-emerald-300 text-xs flex items-center gap-2">
                <Check className="w-3.5 h-3.5 shrink-0" />
                <span>Health Check: semua slide siap diekspor (0 masalah).</span>
              </div>
            ) : (
              <div className="mb-4 px-3 py-2.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-800 dark:text-amber-300 text-xs space-y-1">
                <div className="font-bold">
                  Health Check: ditemukan {issues.length} catatan sebelum ekspor
                </div>
                <ul className="list-disc pl-4 space-y-0.5 text-[11px] opacity-90">
                  {issues.slice(0, 3).map((issue, idx) => (
                    <li key={`${issue.slideIndex}_${issue.elementId || idx}`}>{issue.message}</li>
                  ))}
                  {issues.length > 3 && (
                    <li>...dan {issues.length - 3} catatan lainnya.</li>
                  )}
                </ul>
              </div>
            );
          })()}
          {activeTab === "pptx" && (
            <PptxExportTab
              project={project}
              activeSlide={activeSlide}
              pptxScope={pptxScope}
              pptxMode={pptxMode}
              customRange={pptxCustomRange}
              watermarkText={watermarkText}
              isExporting={isExporting}
              exportProgress={exportProgress}
              onPptxScopeChange={setPptxScope}
              onPptxModeChange={setPptxMode}
              onCustomRangeChange={setPptxCustomRange}
              onWatermarkChange={setWatermarkText}
              onExport={handleExportPPTX}
            />
          )}

          {activeTab === "image" && (
            <ImageExportTab
              activeSlide={activeSlide}
              imageScale={imageScale}
              watermarkText={watermarkText}
              isExporting={isExporting}
              copiedImage={copiedImage}
              copiedSvg={copiedSvg}
              totalSlidesCount={project.slides.length}
              onScaleChange={setImageScale}
              onWatermarkChange={setWatermarkText}
              onExportImage={handleExportImage}
              onCopyImage={handleCopyImageToClipboard}
              onCopySvg={handleCopySvgCode}
              onExportAllZip={handleExportAllSlidesZip}
            />
          )}

          {activeTab === "pdf" && (
            <PdfExportTab
              project={project}
              activeSlide={activeSlide}
              pdfScope={pdfScope}
              pdfQuality={pdfQuality}
              pdfLayout={pdfLayout}
              customRange={customRange}
              watermarkText={watermarkText}
              isExporting={isExporting}
              exportProgress={exportProgress}
              onPdfScopeChange={setPdfScope}
              onPdfQualityChange={setPdfQuality}
              onPdfLayoutChange={setPdfLayout}
              onCustomRangeChange={setCustomRange}
              onWatermarkChange={setWatermarkText}
              onExport={handleExportPDF}
            />
          )}

          {activeTab === "code" && (
            <CodeExportTab
              project={project}
              activeSlide={activeSlide}
              codeScope={codeScope}
              tailwindCode={tailwindCode}
              copiedCode={copiedCode}
              onCodeScopeChange={setCodeScope}
              onDownloadCode={handleDownloadCodeFile}
              onCopyCode={handleCopyCode}
            />
          )}

          {activeTab === "notes" && (
            <NotesExportTab
              project={project}
              copiedOutline={copiedOutline}
              copiedBriefing={copiedBriefing}
              copiedSlidevMarkdown={copiedSlidevMarkdown}
              copiedBrandStyleGuide={copiedBrandStyleGuide}
              onDownloadSpeakerNotes={handleDownloadSpeakerNotes}
              onCopyOutline={handleCopyOutline}
              onPrintHandout={handlePrintHandout}
              onDownloadDSL={handleDownloadDSL}
              onDownloadJSON={handleDownloadJSON}
              onDownloadExecutiveBriefing={handleDownloadExecutiveBriefing}
              onCopyExecutiveBriefing={handleCopyExecutiveBriefing}
              onDownloadSlidevMarkdown={handleDownloadSlidevMarkdown}
              onCopySlidevMarkdown={handleCopySlidevMarkdown}
              onDownloadBrandStyleGuide={handleDownloadBrandStyleGuide}
              onCopyBrandStyleGuide={handleCopyBrandStyleGuide}
              generateOutlineMarkdown={generateOutlineMarkdown}
              generateSlidevMarkdown={generateSlidevMarkdown}
              generateBrandStyleGuideMarkdown={generateBrandStyleGuideMarkdown}
            />
          )}

          {activeTab === "html" && (
            <HtmlExportTab
              project={project}
              activeSlide={activeSlide}
              htmlScope={htmlScope}
              customRange={htmlCustomRange}
              isExporting={isExporting}
              exportProgress={exportProgress}
              onHtmlScopeChange={setHtmlScope}
              onCustomRangeChange={setHtmlCustomRange}
              onDownloadHtml={handleDownloadStandaloneHTML}
              onDownloadZip={handleDownloadWebBundleZip}
            />
          )}

          {activeTab === "embed" && (
            <EmbedExportTab
              copiedEmbed={copiedEmbed}
              onCopyEmbed={() => {
                const iframeSnippet = `<div style="position: relative; width: 100%; height: 0; padding-top: 56.25%; border-radius: 12px; overflow: hidden; box-shadow: 0 20px 25px -5px rgba(0,0,0,0.5);">\n  <iframe src="presentation.html" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; border: 0;" allowfullscreen></iframe>\n</div>`;
                navigator.clipboard.writeText(iframeSnippet);
                setCopiedEmbed(true);
                setTimeout(() => setCopiedEmbed(false), 2000);
                confetti({ particleCount: 40, spread: 50, origin: { y: 0.7 } });
              }}
            />
          )}

          {activeTab === "video" && (
            <VideoExportTab
              project={project}
              isExporting={isExporting}
              exportProgress={exportProgress}
              onCancelVideo={() => {
                if (browserVideoAbortControllerRef.current) {
                  browserVideoAbortControllerRef.current.abort();
                  browserVideoAbortControllerRef.current = null;
                }
              }}
              onExport={async (
                secondsPerSlide,
                format,
                enableTransition,
                slideRange,
                bgmAudioUrl,
                bgmVolume,
                enableProgressBar,
                progressBarColor,
                showSlideNumber,
              ) => {
                setIsExporting(true);
                setExportProgress("Menyiapkan perekaman video...");
                const abortController = new AbortController();
                browserVideoAbortControllerRef.current = abortController;
                try {
                  const map = new Map<string, HTMLElement>();
                  project.slides.forEach((s, idx) => {
                    const el = document.getElementById(
                      `export-slide-offscreen-${idx}`,
                    );
                    if (el) map.set(s.id, el as HTMLElement);
                  });
                  await exportToVideo(project, map, {
                    secondsPerSlide,
                    format,
                    enableTransition,
                    slideRange,
                    bgmAudioUrl,
                    bgmVolume,
                    enableProgressBar,
                    progressBarColor,
                    showSlideNumber,
                    signal: abortController.signal,
                    onProgress: (msg) => setExportProgress(msg),
                  });
                  confetti({
                    particleCount: 70,
                    spread: 60,
                    origin: { y: 0.7 },
                  });
                } catch (err: any) {
                  if (err?.message?.includes("dibatalkan") || abortController.signal.aborted) {
                    console.info("Perekaman video dibatalkan pengguna.");
                  } else {
                    dialogAlert({
                      title: t("exportModal.errors.videoFailed"),
                      message:
                        t("exportModal.errors.videoFailedMsg") +
                        (err?.message ?? "Kesalahan tidak diketahui."),
                      variant: "danger",
                    });
                  }
                } finally {
                  browserVideoAbortControllerRef.current = null;
                  setIsExporting(false);
                  setExportProgress("");
                }
              }}
            />
          )}

          {activeTab === "bundle" && (
            <div className="space-y-6 animate-in fade-in duration-150">
              {/* Export Box */}
              <div className="p-5 bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 rounded-2xl space-y-3">
                <div className="flex items-center gap-2 text-cyan-600 dark:text-cyan-400">
                  <Package className="w-5 h-5" />
                  <h4 className="font-bold text-sm text-slate-800 dark:text-white">{t("exportModal.bundleExportTitle")}</h4>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {t("exportModal.bundleExportDesc", { count: project.slides.length })}
                </p>
                <button
                  onClick={handleDownloadBundle}
                  className="px-5 py-2.5 bg-cyan-600 hover:bg-cyan-500 text-white rounded-xl text-xs font-bold flex items-center gap-2 shadow-lg shadow-cyan-600/25 transition-all active:scale-95"
                >
                  <Download className="w-4 h-4" />
                  <span>{t("exportModal.bundleDownloadBtn")}</span>
                </button>
              </div>

              {/* Import Box */}
              <div className="p-5 bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 rounded-2xl space-y-3">
                <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400">
                  <UploadCloud className="w-5 h-5" />
                  <h4 className="font-bold text-sm text-slate-800 dark:text-white">{t("exportModal.bundleImportTitle")}</h4>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {t("exportModal.bundleImportDesc")}
                </p>
                <label className="inline-flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold cursor-pointer shadow-lg shadow-indigo-600/25 transition-all active:scale-95">
                  <UploadCloud className="w-4 h-4" />
                  <span>{t("exportModal.bundleSelectBtn")}</span>
                  <input
                    type="file"
                    accept=".dflow,.json"
                    onChange={handleImportBundleFile}
                    className="hidden"
                  />
                </label>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Hidden Offscreen Containers for PDF Generation of all slides (Offscreen without opacity-0 to ensure crisp non-blank render) */}
      <div
        className="fixed -left-[9999px] -top-[9999px] pointer-events-none df-export-static"
        aria-hidden="true"
      >
        {project.slides.map((s, idx) => (
          <div
            key={s.id}
            id={`export-slide-offscreen-${idx}`}
            style={{
              width: `${s.width}px`,
              height: `${s.height}px`,
              background: getSlideBackground(s),
              position: "relative",
              overflow: "hidden",
            }}
          >
            {s.elements.map((el) => {
              if (el.hidden) return null;
              return (
                <div
                  key={el.id}
                  style={{
                    position: "absolute",
                    left: `${el.x}px`,
                    top: `${el.y}px`,
                    width: `${el.width}px`,
                    height: `${el.height}px`,
                    zIndex: el.zIndex,
                    transform:
                      [
                        el.rotation ? `rotate(${el.rotation}deg)` : "",
                        el.flipX ? "scaleX(-1)" : "",
                        el.flipY ? "scaleY(-1)" : "",
                      ]
                        .filter(Boolean)
                        .join(" ") || undefined,
                    opacity: el.opacity !== undefined ? el.opacity : 1,
                  }}
                >
                  <ElementRenderer element={el} isSelected={false} />
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
};
