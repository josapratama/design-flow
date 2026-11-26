import React from "react";
import { useTranslation } from "../../i18n/PolyglotContext";
import { DesignElement, Slide } from "../../types";
import {
  AlignLeft,
  AlignCenter,
  AlignRight,
  AlignStartVertical,
  AlignCenterVertical,
  AlignEndVertical,
  ArrowLeftRight,
  ArrowUpDown,
  Lock,
  Unlock,
  RotateCw,
  BringToFront,
  SendToBack,
  ArrowUp,
  ArrowDown,
  Link,
  Sparkles,
  ExternalLink,
  Compass,
} from "lucide-react";

interface ElementLayoutTabProps {
  element: DesignElement;
  slides: Slide[];
  selectedCount: number;
  isRatioLocked: boolean;
  setIsRatioLocked: (locked: boolean) => void;
  onUpdateElement: (elementId: string, updates: Partial<DesignElement>) => void;
  handleChange: (field: keyof DesignElement, val: any) => void;
  onAlignElement: (
    alignment: "left" | "center" | "right" | "top" | "middle" | "bottom",
  ) => void;
  onAlignElementXY?: () => void;
  onDistributeElements?: (direction: "horizontal" | "vertical") => void;
  onTidyUpElements?: () => void;
  onBatchUpdateElements?: (
    updater: (el: DesignElement) => Partial<DesignElement>,
  ) => void;
  onReorder: (direction: "front" | "back" | "up" | "down") => void;
  showToast: (msg: string) => void;
  snapToGrid?: boolean;
  gridSize?: number;
  onApplyAutoLayout?: (
    config: import("../../utils/autoLayout").AutoLayoutConfig,
  ) => void;
}

export const ElementLayoutTab: React.FC<ElementLayoutTabProps> = ({
  element,
  slides,
  selectedCount,
  isRatioLocked,
  setIsRatioLocked,
  onUpdateElement,
  handleChange,
  onAlignElement,
  onAlignElementXY,
  onDistributeElements,
  onTidyUpElements,
  onBatchUpdateElements,
  onReorder,
  showToast,
  snapToGrid,
  gridSize,
  onApplyAutoLayout,
}) => {
  const { t } = useTranslation();

  const currentSlide =
    slides.find((s) => s.elements.some((e) => e.id === element.id)) ||
    slides[0];

  const handleAnchorPosition = (
    anchor: "TL" | "TC" | "TR" | "ML" | "C" | "MR" | "BL" | "BC" | "BR",
  ) => {
    const slideW = currentSlide?.width || 1920;
    const slideH = currentSlide?.height || 1080;
    const margin = 40;
    let nextX = element.x;
    let nextY = element.y;

    if (anchor === "TL" || anchor === "ML" || anchor === "BL") nextX = margin;
    else if (anchor === "TC" || anchor === "C" || anchor === "BC")
      nextX = Math.round((slideW - element.width) / 2);
    else if (anchor === "TR" || anchor === "MR" || anchor === "BR")
      nextX = Math.max(0, slideW - element.width - margin);

    if (anchor === "TL" || anchor === "TC" || anchor === "TR") nextY = margin;
    else if (anchor === "ML" || anchor === "C" || anchor === "MR")
      nextY = Math.round((slideH - element.height) / 2);
    else if (anchor === "BL" || anchor === "BC" || anchor === "BR")
      nextY = Math.max(0, slideH - element.height - margin);

    onUpdateElement(element.id, { x: nextX, y: nextY });
    showToast(
      t("inspector.anchorMovedToast", { anchor }) ||
        `Elemen diposisikan ke titik jangkar ${anchor}!`,
    );
  };

  return (
    <div className="space-y-4">
      {/* Bilah Perataan Cepat (Smart Alignment Tools) */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
            {t("inspector.align") || "Perataan"}
          </span>
          <button
            type="button"
            onClick={() => {
              if (onAlignElementXY) {
                onAlignElementXY();
              } else {
                onAlignElement("center");
                onAlignElement("middle");
              }
            }}
            title={t("inspector.centerHVTooltip") || "Pusatkan Horisontal & Vertikal"}
            className="text-[10px] text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 font-semibold flex items-center gap-1 hover:underline"
          >
            <span>{t("inspector.centerHV") || "Pusatkan (H+V)"}</span>
          </button>
        </div>
        <div className="grid grid-cols-6 gap-1 bg-slate-100 dark:bg-slate-950 p-1 rounded-lg border border-slate-300 dark:border-slate-800">
          <button
            type="button"
            onClick={() => onAlignElement("left")}
            title={t("inspector.alignLeft") || "Rata Kiri"}
            className="p-1.5 hover:bg-white dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white rounded flex justify-center transition-colors"
          >
            <AlignLeft className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onAlignElement("center")}
            title={t("inspector.alignCenterHorizontal") || "Rata Tengah Horisontal"}
            className="p-1.5 hover:bg-white dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white rounded flex justify-center transition-colors"
          >
            <AlignCenter className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onAlignElement("right")}
            title={t("inspector.alignRight") || "Rata Kanan"}
            className="p-1.5 hover:bg-white dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white rounded flex justify-center transition-colors"
          >
            <AlignRight className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onAlignElement("top")}
            title={t("inspector.alignTop") || "Rata Atas"}
            className="p-1.5 hover:bg-white dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white rounded flex justify-center transition-colors"
          >
            <AlignStartVertical className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onAlignElement("middle")}
            title={t("inspector.alignMiddle") || "Rata Tengah Vertikal"}
            className="p-1.5 hover:bg-white dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white rounded flex justify-center transition-colors"
          >
            <AlignCenterVertical className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onAlignElement("bottom")}
            title={t("inspector.alignBottom") || "Rata Bawah"}
            className="p-1.5 hover:bg-white dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white rounded flex justify-center transition-colors"
          >
            <AlignEndVertical className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* 9 Titik Jangkar Kanvas (Figma-Style 9-Anchor Canvas Grid) */}
      <div className="space-y-1.5 p-2 bg-slate-50 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 rounded-xl">
        <div className="flex items-center justify-between text-[10px] text-slate-600 dark:text-slate-400 font-medium">
          <span className="flex items-center gap-1">
            <Compass className="w-3 h-3 text-indigo-500" />
            <span>{t("inspector.canvasAnchorPoints") || "9 Titik Jangkar Kanvas"}</span>
          </span>
          <span className="text-[9px] font-mono text-indigo-600 dark:text-indigo-400 font-bold">
            Figma Anchor
          </span>
        </div>
        <div className="grid grid-cols-3 gap-1.5 max-w-[130px] mx-auto p-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg">
          {(
            [
              { id: "TL", label: "TL", title: "Kiri Atas (Top Left)" },
              { id: "TC", label: "TC", title: "Tengah Atas (Top Center)" },
              { id: "TR", label: "TR", title: "Kanan Atas (Top Right)" },
              { id: "ML", label: "ML", title: "Kiri Tengah (Mid Left)" },
              { id: "C", label: "●", title: "Pusat Kanvas (Canvas Center)" },
              { id: "MR", label: "MR", title: "Kanan Tengah (Mid Right)" },
              { id: "BL", label: "BL", title: "Kiri Bawah (Bottom Left)" },
              { id: "BC", label: "BC", title: "Tengah Bawah (Bottom Center)" },
              { id: "BR", label: "BR", title: "Kanan Bawah (Bottom Right)" },
            ] as const
          ).map((pt) => (
            <button
              key={pt.id}
              type="button"
              onClick={() => handleAnchorPosition(pt.id as any)}
              title={pt.title}
              className={`w-8 h-7 rounded text-[10px] font-mono font-bold border transition-all flex items-center justify-center shadow-2xs ${
                pt.id === "C"
                  ? "bg-indigo-50 dark:bg-indigo-950/40 border-indigo-300 dark:border-indigo-800 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-600 hover:text-white"
                  : "border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 hover:bg-indigo-600 hover:text-white dark:hover:bg-indigo-600 dark:hover:text-white text-slate-600 dark:text-slate-400"
              }`}
            >
              {pt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Smart Tidy Up / Distribusi Spasi Merata */}
      {selectedCount >= 2 && (
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              {t("inspector.quickArrangement") || "Penataan Cepat"}
            </span>
            {onTidyUpElements && (
              <button
                type="button"
                onClick={onTidyUpElements}
                className="px-2 py-0.5 rounded bg-indigo-50 dark:bg-indigo-600/20 hover:bg-indigo-100 dark:hover:bg-indigo-600/30 border border-indigo-200 dark:border-indigo-500/40 text-indigo-600 dark:text-indigo-300 text-[10px] font-bold flex items-center gap-1 transition-colors"
              >
                <Sparkles className="w-3 h-3 text-indigo-500 dark:text-indigo-400" />
                <span>{t("inspector.tidyGridAuto") || "Ratakan Grid"}</span>
              </button>
            )}
          </div>
          {selectedCount >= 3 && onDistributeElements && (
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => onDistributeElements("horizontal")}
                className="p-2 bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 hover:border-indigo-500 rounded-lg flex items-center justify-center gap-1.5 text-slate-700 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-white text-xs transition-colors"
              >
                <ArrowLeftRight className="w-3.5 h-3.5 text-indigo-500" />
                <span>{t("inspector.distributeHorizontal") || "Bagi Horisontal"}</span>
              </button>
              <button
                type="button"
                onClick={() => onDistributeElements("vertical")}
                className="p-2 bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 hover:border-indigo-500 rounded-lg flex items-center justify-center gap-1.5 text-slate-700 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-white text-xs transition-colors"
              >
                <ArrowUpDown className="w-3.5 h-3.5 text-indigo-500" />
                <span>{t("inspector.distributeVertical") || "Bagi Vertikal"}</span>
              </button>
            </div>
          )}
        </div>
      )}

      {/* Auto-Layout Grup (Flexbox-style one-shot tidy) */}
      {selectedCount >= 2 && onApplyAutoLayout && (
        <div className="space-y-2 p-3 bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 rounded-xl">
          <span className="text-[10px] font-semibold text-violet-600 dark:text-violet-400 uppercase tracking-wider flex items-center gap-1.5">
            <Sparkles className="w-3 h-3 text-violet-500" />
            <span>{t("inspector.autoLayoutGroup") || "Tata Letak Otomatis (Auto Layout)"}</span>
          </span>
          <p className="text-[10px] text-slate-500 leading-tight">
            {t("inspector.autoLayoutDesc") || "Atur elemen berurutan secara otomatis dengan jarak seimbang."}
          </p>
          <div className="grid grid-cols-2 gap-1.5">
            <button
              type="button"
              onClick={() =>
                onApplyAutoLayout({
                  direction: "horizontal",
                  gap: 16,
                  padding: 16,
                  align: "center",
                })
              }
              className="py-2 rounded-lg text-[10px] font-semibold border transition-colors bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-violet-500 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white flex items-center justify-center gap-1.5"
            >
              <ArrowLeftRight className="w-3.5 h-3.5 text-violet-500" />
              <span>Horisontal</span>
            </button>
            <button
              type="button"
              onClick={() =>
                onApplyAutoLayout({
                  direction: "vertical",
                  gap: 16,
                  padding: 16,
                  align: "center",
                })
              }
              className="py-2 rounded-lg text-[10px] font-semibold border transition-colors bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-violet-500 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white flex items-center justify-center gap-1.5"
            >
              <ArrowUpDown className="w-3.5 h-3.5 text-violet-500" />
              <span>Vertikal</span>
            </button>
          </div>
        </div>
      )}

      {/* Transformasi Teks Massal saat 2+ elemen terpilih */}
      {selectedCount > 1 && onBatchUpdateElements && (
        <div className="space-y-2 p-2.5 bg-indigo-50 dark:bg-indigo-500/10 border border-indigo-200 dark:border-indigo-500/20 rounded-xl">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-semibold text-indigo-700 dark:text-indigo-300 uppercase tracking-wider flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-indigo-500" />
              <span>{t("inspector.batchTextFormat") || "Format Teks Massal"}</span>
            </span>
            <span className="text-[9px] font-mono text-indigo-600 dark:text-indigo-400 font-bold">
              {selectedCount} item
            </span>
          </div>
          <div className="grid grid-cols-3 gap-1.5 pt-0.5">
            <button
              type="button"
              onClick={() => {
                onBatchUpdateElements((el) => {
                  if (el.content) return { content: el.content.toUpperCase() };
                  return {};
                });
              }}
              className="py-1 px-1.5 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 hover:border-indigo-500 text-slate-800 dark:text-slate-200 rounded text-[10px] font-mono font-bold text-center transition-colors shadow-2xs"
              title="Ubah semua elemen teks terpilih ke UPPERCASE"
            >
              UPPERCASE
            </button>
            <button
              type="button"
              onClick={() => {
                onBatchUpdateElements((el) => {
                  if (el.content) return { content: el.content.toLowerCase() };
                  return {};
                });
              }}
              className="py-1 px-1.5 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 hover:border-indigo-500 text-slate-800 dark:text-slate-200 rounded text-[10px] font-mono lowercase text-center transition-colors shadow-2xs"
              title="Ubah semua elemen teks terpilih ke lowercase"
            >
              lowercase
            </button>
            <button
              type="button"
              onClick={() => {
                onBatchUpdateElements((el) => {
                  if (el.content) {
                    return {
                      content: el.content.replace(
                        /\p{L}+/gu,
                        (txt) =>
                          txt.charAt(0).toUpperCase() + txt.slice(1).toLowerCase(),
                      ),
                    };
                  }
                  return {};
                });
              }}
              className="py-1 px-1.5 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 hover:border-indigo-500 text-slate-800 dark:text-slate-200 rounded text-[10px] font-mono text-center transition-colors shadow-2xs"
              title="Ubah semua elemen teks terpilih ke Title Case"
            >
              Title Case
            </button>
          </div>
        </div>
      )}

      {/* Posisi, Dimensi & Rotasi */}
      <div className="space-y-2">
        <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
          {t("inspector.sizePositionRotation") || "Posisi, Dimensi & Rotasi"}
        </span>
        <div className="grid grid-cols-2 gap-2">
          <div>
            <label className="text-[10px] text-slate-500 dark:text-slate-400 block mb-1">
              {t("inspector.posX") || "Posisi X"}
            </label>
            <input
              type="number"
              value={element.x}
              onChange={(e) =>
                handleChange(
                  "x",
                  snapToGrid && gridSize
                    ? Math.round(Number(e.target.value) / gridSize) * gridSize
                    : Number(e.target.value),
                )
              }
              className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-lg px-2.5 py-1.5 text-slate-900 dark:text-slate-100 outline-none focus:border-indigo-500 font-mono text-xs shadow-2xs"
            />
          </div>
          <div>
            <label className="text-[10px] text-slate-500 dark:text-slate-400 block mb-1">
              {t("inspector.posY") || "Posisi Y"}
            </label>
            <input
              type="number"
              value={element.y}
              onChange={(e) =>
                handleChange(
                  "y",
                  snapToGrid && gridSize
                    ? Math.round(Number(e.target.value) / gridSize) * gridSize
                    : Number(e.target.value),
                )
              }
              className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-lg px-2.5 py-1.5 text-slate-900 dark:text-slate-100 outline-none focus:border-indigo-500 font-mono text-xs shadow-2xs"
            />
          </div>
          <div className="col-span-2 grid grid-cols-5 gap-1.5 items-end">
            <div className="col-span-2">
              <label className="text-[10px] text-slate-500 dark:text-slate-400 block mb-1">
                {t("inspector.widthW") || "Lebar (W)"}
              </label>
              <input
                type="number"
                value={element.width}
                onChange={(e) => {
                  const newW = Math.max(
                    10,
                    snapToGrid && gridSize
                      ? Math.round(Number(e.target.value) / gridSize) * gridSize
                      : Number(e.target.value),
                  );
                  if (isRatioLocked && element.height > 0) {
                    const ratio = element.width / element.height;
                    onUpdateElement(element.id, {
                      width: newW,
                      height: Math.max(10, Math.round(newW / ratio)),
                    });
                  } else {
                    handleChange("width", newW);
                  }
                }}
                className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-lg px-2 py-1.5 text-slate-900 dark:text-slate-100 outline-none focus:border-indigo-500 font-mono text-xs shadow-2xs"
              />
            </div>

            <div className="col-span-1 flex justify-center pb-1">
              <button
                type="button"
                onClick={() => setIsRatioLocked(!isRatioLocked)}
                title={
                  isRatioLocked
                    ? t("inspector.ratioLockedActive") || "Rasio Terkunci"
                    : t("inspector.lockAspectRatio") || "Kunci Rasio Lebar & Tinggi"
                }
                className={`p-1.5 rounded-lg border transition-colors ${
                  isRatioLocked
                    ? "bg-indigo-50 dark:bg-indigo-600/20 border-indigo-500 text-indigo-600 dark:text-indigo-300"
                    : "bg-slate-50 dark:bg-slate-950 border-slate-300 dark:border-slate-800 text-slate-500 hover:text-slate-800 dark:hover:text-slate-300"
                }`}
              >
                {isRatioLocked ? (
                  <Lock className="w-3.5 h-3.5" />
                ) : (
                  <Unlock className="w-3.5 h-3.5" />
                )}
              </button>
            </div>

            <div className="col-span-2">
              <label className="text-[10px] text-slate-500 dark:text-slate-400 block mb-1">
                {t("inspector.heightH") || "Tinggi (H)"}
              </label>
              <input
                type="number"
                value={element.height}
                onChange={(e) => {
                  const newH = Math.max(
                    10,
                    snapToGrid && gridSize
                      ? Math.round(Number(e.target.value) / gridSize) * gridSize
                      : Number(e.target.value),
                  );
                  if (isRatioLocked && element.width > 0) {
                    const ratio = element.width / element.height;
                    onUpdateElement(element.id, {
                      height: newH,
                      width: Math.max(10, Math.round(newH * ratio)),
                    });
                  } else {
                    handleChange("height", newH);
                  }
                }}
                className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-lg px-2 py-1.5 text-slate-900 dark:text-slate-100 outline-none focus:border-indigo-500 font-mono text-xs shadow-2xs"
              />
            </div>
          </div>
        </div>

        {/* Kontrol Rotasi Derajat */}
        <div className="space-y-1.5 pt-1">
          <div className="flex items-center justify-between">
            <label className="text-[10px] text-slate-600 dark:text-slate-400 flex items-center gap-1 font-medium">
              <RotateCw className="w-3 h-3 text-indigo-500" />
              <span>{t("inspector.rotation") || "Rotasi"}</span>
            </label>
            <span className="font-mono text-indigo-600 dark:text-indigo-400 text-[11px] font-bold">
              {element.rotation || 0}°
            </span>
          </div>
          <div className="flex items-center gap-2">
            <input
              type="range"
              min="0"
              max="360"
              step="5"
              value={element.rotation || 0}
              onChange={(e) => handleChange("rotation", Number(e.target.value))}
              className="flex-1 accent-indigo-600 dark:accent-indigo-500 cursor-pointer h-1.5 bg-slate-200 dark:bg-slate-800 rounded-lg"
            />
            <div className="flex gap-1">
              {[0, 90, 180, 270].map((deg) => (
                <button
                  key={deg}
                  type="button"
                  onClick={() => handleChange("rotation", deg)}
                  className="px-1.5 py-0.5 bg-slate-100 dark:bg-slate-950 hover:bg-slate-200 dark:hover:bg-slate-800 border border-slate-300 dark:border-slate-800 rounded text-[9px] text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
                >
                  {deg}°
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Flip Cermin Horisontal & Vertikal */}
        <div className="pt-2 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <span className="text-[10px] text-slate-600 dark:text-slate-400 font-medium">
            {t("inspector.mirrorFlip") || "Cermin (Flip)"}
          </span>
          <div className="flex gap-1.5">
            <button
              type="button"
              onClick={() => handleChange("flipX", !element.flipX)}
              title={t("inspector.flipHorizontal") || "Cermin Horisontal"}
              className={`px-2.5 py-1 rounded-lg border text-xs flex items-center gap-1 font-medium transition-colors ${
                element.flipX
                  ? "bg-indigo-50 dark:bg-indigo-600/30 border-indigo-400 dark:border-indigo-500 text-indigo-600 dark:text-indigo-300 font-bold"
                  : "bg-slate-100 dark:bg-slate-950 border-slate-300 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              <ArrowLeftRight className="w-3.5 h-3.5" />
              <span>Horisontal</span>
            </button>
            <button
              type="button"
              onClick={() => handleChange("flipY", !element.flipY)}
              title={t("inspector.flipVertical") || "Cermin Vertikal"}
              className={`px-2.5 py-1 rounded-lg border text-xs flex items-center gap-1 font-medium transition-colors ${
                element.flipY
                  ? "bg-indigo-50 dark:bg-indigo-600/30 border-indigo-400 dark:border-indigo-500 text-indigo-600 dark:text-indigo-300 font-bold"
                  : "bg-slate-100 dark:bg-slate-950 border-slate-300 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              <ArrowUpDown className="w-3.5 h-3.5" />
              <span>Vertikal</span>
            </button>
          </div>
        </div>
      </div>

      {/* Susunan Layer */}
      <div className="space-y-2 pt-2 border-t border-slate-200 dark:border-slate-800">
        <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
          {t("inspector.layerOrder") || "Susunan Layer"}
        </span>
        <div className="grid grid-cols-4 gap-1">
          <button
            type="button"
            onClick={() => onReorder("front")}
            title={t("inspector.bringToFront") || "Bawa ke Paling Depan"}
            className="p-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg flex justify-center text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 transition-colors shadow-2xs"
          >
            <BringToFront className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => onReorder("up")}
            title={t("inspector.bringForward") || "Maju 1 Layer"}
            className="p-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg flex justify-center text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 transition-colors shadow-2xs"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => onReorder("down")}
            title={t("inspector.sendBackward") || "Mundur 1 Layer"}
            className="p-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg flex justify-center text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 transition-colors shadow-2xs"
          >
            <ArrowDown className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => onReorder("back")}
            title={t("inspector.sendToBack") || "Kirim ke Paling Belakang"}
            className="p-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg flex justify-center text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 transition-colors shadow-2xs"
          >
            <SendToBack className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Aksi Klik & Tautan Antar-Slide (Prototyping) */}
      <details className="group border border-slate-200 dark:border-slate-800 rounded-xl bg-slate-50/60 dark:bg-slate-950/40 overflow-hidden">
        <summary className="px-2.5 py-2 cursor-pointer flex items-center justify-between text-[10px] font-medium text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-slate-100 select-none">
          <span className="flex items-center gap-1.5">
            <Link className="w-3.5 h-3.5 text-indigo-500" />
            <span>{t("inspector.prototypingLink") || "Aksi Tautan & Interaksi (Prototyping)"}</span>
          </span>
          <div className="flex items-center gap-1.5">
            {(element.linkToSlideId || element.linkUrl) && (
              <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-500/20 text-indigo-600 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-500/30 font-mono font-bold">
                {element.linkToSlideId ? "Slide Link" : "Web Link"}
              </span>
            )}
            <span className="text-slate-400 text-[10px] group-open:rotate-180 transition-transform">
              ▼
            </span>
          </div>
        </summary>
        <div className="p-2.5 pt-1 border-t border-slate-200 dark:border-slate-800 space-y-2.5">
          {/* Target Slide */}
          <div className="space-y-1">
            <div className="flex items-center justify-between">
              <span className="text-[10px] text-slate-600 dark:text-slate-400 font-medium">
                {t("inspector.targetSlideLabel") || "Tautan ke Slide Lain:"}
              </span>
              {element.linkToSlideId && (
                <button
                  type="button"
                  onClick={() => handleChange("linkToSlideId", undefined)}
                  className="text-[9px] text-rose-500 hover:underline"
                >
                  {t("inspector.removeLink") || "Hapus Link"}
                </button>
              )}
            </div>
            <select
              value={element.linkToSlideId || ""}
              onChange={(e) =>
                handleChange("linkToSlideId", e.target.value || undefined)
              }
              className="w-full bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-lg px-2.5 py-1.5 text-slate-800 dark:text-slate-200 outline-none focus:border-indigo-500 text-xs"
            >
              <option value="">{t("inspector.noLink") || "Tanpa Tautan"}</option>
              {slides.map((s, idx) => (
                <option key={s.id} value={s.id}>
                  {t("inspector.goToSlide") || "Ke Slide"} {idx + 1}: {s.title}
                </option>
              ))}
            </select>
          </div>

          {/* External Web Link */}
          <div className="pt-2 border-t border-slate-200 dark:border-slate-800 space-y-1">
            <div className="flex items-center justify-between text-[10px] text-slate-600 dark:text-slate-400 font-medium">
              <span>{t("inspector.externalWebLink") || "Tautan Web Eksternal (URL):"}</span>
              {element.linkUrl && (
                <button
                  type="button"
                  onClick={() => handleChange("linkUrl", undefined)}
                  className="text-[9px] text-rose-500 hover:underline"
                >
                  {t("inspector.removeLink") || "Hapus Link"}
                </button>
              )}
            </div>
            <div className="flex items-center gap-1.5">
              <input
                type="url"
                value={element.linkUrl || ""}
                onChange={(e) =>
                  handleChange("linkUrl", e.target.value || undefined)
                }
                placeholder="https://example.com"
                className="w-full bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-lg px-2.5 py-1.5 text-slate-800 dark:text-slate-200 outline-none focus:border-indigo-500 text-xs font-mono"
              />
              {element.linkUrl && (
                <a
                  href={element.linkUrl}
                  target="_blank"
                  rel="noreferrer"
                  title="Buka tautan di tab baru"
                  className="p-1.5 rounded-lg border border-slate-300 dark:border-slate-800 bg-slate-100 dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 shrink-0"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>

          <span className="text-[9px] text-slate-500 block leading-tight">
            {t("inspector.prototypingDesc") || "Interaksi akan aktif saat presentasi berjalan (Mode Presentasi)."}
          </span>
        </div>
      </details>

      {/* Animasi Masuk & Gerakan Elemen (Collapsible) */}
      <details className="group border border-slate-200 dark:border-slate-800 rounded-xl bg-slate-50/60 dark:bg-slate-950/40 overflow-hidden">
        <summary className="px-2.5 py-2 cursor-pointer flex items-center justify-between text-[10px] font-medium text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-slate-100 select-none">
          <span className="flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-indigo-500" />
            <span>{t("inspector.animationTitle") || "Animasi & Efek Masuk Elemen"}</span>
          </span>
          <div className="flex items-center gap-1.5">
            {element.animation && element.animation !== "none" && (
              <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-500/20 text-indigo-600 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-500/30 font-mono font-bold">
                {element.animation}
              </span>
            )}
            <span className="text-slate-400 text-[10px] group-open:rotate-180 transition-transform">
              ▼
            </span>
          </div>
        </summary>
        <div className="p-2.5 pt-1 border-t border-slate-200 dark:border-slate-800 space-y-2.5">
          <div>
            <label className="text-[10px] text-slate-600 dark:text-slate-400 block mb-1 font-medium">
              {t("inspector.animationChoice") || "Pilihan Efek Animasi"}
            </label>
            <select
              value={element.animation || "none"}
              onChange={(e) => handleChange("animation", e.target.value as any)}
              className="w-full bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-lg px-2 py-1.5 text-xs text-slate-800 dark:text-slate-200 outline-none focus:border-indigo-500"
            >
              <option value="none">{t("inspector.animationStatic") || "Tanpa Animasi (Statis)"}</option>
              <option value="fade-in">{t("inspector.animationFadeIn") || "Fade In (Muncul Lembut)"}</option>
              <option value="slide-up">{t("inspector.animationSlideUp") || "Slide Up (Meluncur dari Bawah)"}</option>
              <option value="slide-down">{t("inspector.animationSlideDown") || "Slide Down (Meluncur dari Atas)"}</option>
              <option value="slide-left">{t("inspector.animationSlideLeft") || "Slide Left (Meluncur dari Kanan)"}</option>
              <option value="slide-right">{t("inspector.animationSlideRight") || "Slide Right (Meluncur dari Kiri)"}</option>
              <option value="zoom-in">{t("inspector.animationZoomIn") || "Zoom In (Membesar Tajam)"}</option>
              <option value="bounce-in">{t("inspector.animationBounceIn") || "Bounce In (Pantulan Dinamis)"}</option>
              <option value="flip-in">{t("inspector.animationFlip3D") || "Flip 3D (Putaran Sumbu)"}</option>
              <option value="rotate-in">{t("inspector.animationRotateIn") || "Rotate In (Putar Masuk)"}</option>
              <option value="pulse-glow">{t("inspector.animationPulseGlow") || "Pulse Glow (Denyut Pendaran)"}</option>
              <option value="float-levitate">{t("inspector.animationFloatLevitate") || "Float Levitate (Melayang Halus)"}</option>
              <option value="shimmer">{t("inspector.animationShimmer") || "Shimmer (Kilau Cahaya)"}</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <span className="text-[10px] text-slate-600 dark:text-slate-400 block mb-1 font-medium">
                {t("inspector.animationDurationLabel") || "Durasi"}
              </span>
              <div className="grid grid-cols-3 gap-1">
                {[
                  { val: 0.3, label: "0.3s" },
                  { val: 0.6, label: "0.6s" },
                  { val: 1.0, label: "1.0s" },
                ].map((d) => (
                  <button
                    key={d.val}
                    type="button"
                    onClick={() => handleChange("animationDuration", d.val)}
                    className={`py-1 rounded text-[10px] font-mono border transition-all ${
                      (element.animationDuration || 0.6) === d.val
                        ? "bg-indigo-600 text-white border-indigo-600 font-semibold shadow-2xs"
                        : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                    }`}
                  >
                    {d.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="text-[10px] text-slate-600 dark:text-slate-400 block mb-1 font-medium">
                {t("inspector.animationDelayLabel") || "Jeda (Delay)"}
              </span>
              <div className="grid grid-cols-3 gap-1">
                {[
                  { val: 0, label: "0s" },
                  { val: 0.2, label: "0.2s" },
                  { val: 0.5, label: "0.5s" },
                ].map((dl) => (
                  <button
                    key={dl.val}
                    type="button"
                    onClick={() => handleChange("animationDelay", dl.val)}
                    className={`py-1 rounded text-[10px] font-mono border transition-all ${
                      (element.animationDelay || 0) === dl.val
                        ? "bg-indigo-600 text-white border-indigo-600 font-semibold shadow-2xs"
                        : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                    }`}
                  >
                    {dl.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {element.animation && element.animation !== "none" && (
            <button
              type="button"
              onClick={() => {
                const current = element.animation;
                handleChange("animation", "none");
                setTimeout(() => handleChange("animation", current), 50);
                showToast(t("inspector.replayingAnimationToast") || "Memutar ulang animasi!");
              }}
              className="w-full py-1.5 rounded-lg bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 text-[11px] font-medium transition-colors flex items-center justify-center gap-1.5"
            >
              <span>▶ {t("inspector.replayAnimation") || "Uji Pratinjau Animasi"}</span>
            </button>
          )}
        </div>
      </details>
    </div>
  );
};
