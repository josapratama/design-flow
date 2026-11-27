import React, { useState } from "react";
import { useTranslation } from "../../../i18n/PolyglotContext";
import {
  QrCode,
  BarChart3,
  Table2,
  FileSpreadsheet,
  Plus,
  Trash2,
  Upload,
} from "lucide-react";
import * as LucideIcons from "lucide-react";
import { DesignElement } from "../../../types";
import { soundEffects } from "../../../utils/audioEffects";
import {
  explodeNavbar,
  explodeBottomNav,
  explodeCompound,
  isExplodable,
} from "../../../utils/componentExploder";
import {
  CURATED_STOCK_PHOTOS,
  STOCK_CATEGORIES,
  StockPhoto,
} from "../../../utils/stockPhotos";

interface SpecialComponentsSectionProps {
  element: DesignElement;
  handleChange: (field: keyof DesignElement, val: any) => void;
  showIconPicker: boolean;
  setShowIconPicker: (show: boolean) => void;
  iconFilter: string;
  setIconFilter: (filter: string) => void;
  filteredIcons: string[];
  onExplodeElement?: (
    elementId: string,
    replacementElements: DesignElement[],
  ) => void;
}

export const SpecialComponentsSection: React.FC<
  SpecialComponentsSectionProps
> = ({
  element,
  handleChange,
  showIconPicker,
  setShowIconPicker,
  iconFilter,
  setIconFilter,
  filteredIcons,
  onExplodeElement,
}) => {
    const { t } = useTranslation();
    const [csvRawInput, setCsvRawInput] = useState("");
    const [showCsvImporter, setShowCsvImporter] = useState(false);
    const [stockCategory, setStockCategory] = useState<string>("all");
    const [showStockGallery, setShowStockGallery] = useState(false);

    const handleUploadLocalImage = (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === "string") {
          soundEffects.playClick();
          handleChange("imageUrl", reader.result);
        }
      };
      reader.readAsDataURL(file);
    };

    const handleApplyChartCsv = (raw: string) => {
      const lines = raw
        .split(/\r?\n/)
        .map((l) => l.trim())
        .filter(Boolean);
      const parsed: { label: string; value: number }[] = [];

      for (const line of lines) {
        const parts = line.includes("\t")
          ? line.split("\t")
          : line.includes(";")
            ? line.split(";")
            : line.includes("|")
              ? line.split("|")
              : line.split(",");
        if (parts.length >= 2) {
          const label = parts[0].trim();
          const num = parseFloat(parts[1].replace(/[^0-9.-]/g, ""));
          if (label && !isNaN(num)) {
            parsed.push({ label, value: num });
          }
        }
      }

      if (parsed.length > 0) {
        handleChange("chartData", parsed);
        setCsvRawInput("");
        setShowCsvImporter(false);
      }
    };

    const handleApplyTableCsv = (raw: string) => {
      const lines = raw
        .split(/\r?\n/)
        .map((l) => l.trim())
        .filter(Boolean);
      if (lines.length === 0) return;

      const formattedRows = lines.map((line) => {
        const cells = line.includes("\t")
          ? line.split("\t")
          : line.includes(";")
            ? line.split(";")
            : line.includes("|")
              ? line.split("|")
              : line.split(",");
        return cells.map((c) => c.trim()).join(" | ");
      });

      handleChange("content", formattedRows.join("\n"));
      setCsvRawInput("");
      setShowCsvImporter(false);
    };

    const handleCsvFileUpload = (
      e: React.ChangeEvent<HTMLInputElement>,
      mode: "chart" | "table",
    ) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        const text = ev.target?.result as string;
        if (text) {
          if (mode === "chart") handleApplyChartCsv(text);
          else handleApplyTableCsv(text);
        }
      };
      reader.readAsText(file);
    };

    return (
      <>
        {/* Pengaturan Khusus Grafik Data (Chart) + CSV / Spreadsheet Importer */}
        {element.type === "chart" &&
          (() => {
            const currentData = element.chartData || [
              { label: "Q1", value: 45 },
              { label: "Q2", value: 78 },
              { label: "Q3", value: 55 },
              { label: "Q4", value: 92 },
            ];
            return (
              <div className="space-y-2.5 p-3 bg-slate-950/80 border border-indigo-500/30 rounded-xl">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-indigo-400">
                    <BarChart3 className="w-4 h-4" />
                    <span className="text-[10px] font-bold uppercase tracking-wider">
                      Data & Tipe Grafik
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowCsvImporter(!showCsvImporter)}
                    className="px-2 py-0.5 rounded bg-indigo-500/20 hover:bg-indigo-500/30 border border-indigo-500/40 text-indigo-300 text-[10px] font-semibold flex items-center gap-1 transition-colors"
                  >
                    <FileSpreadsheet className="w-3 h-3" />
                    <span>{showCsvImporter ? t("inspector.closeCsv") : t("inspector.importCsv")}</span>
                  </button>
                </div>

                {/* Chart Type Selector */}
                <div className="grid grid-cols-3 gap-1">
                  {[
                    { id: "bar", label: "Bar" },
                    { id: "line", label: "Line" },
                    { id: "donut", label: "Donut" },
                  ].map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => handleChange("chartType", t.id)}
                      className={`py-1 rounded text-[10px] font-semibold border transition-all ${(element.chartType || "bar") === t.id
                        ? "bg-indigo-600 border-indigo-500 text-white shadow"
                        : "bg-slate-900 border-slate-800 text-slate-400 hover:text-white"
                        }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>

                {/* CSV / Excel Paste Importer */}
                {showCsvImporter && (
                  <div className="p-2.5 rounded-lg bg-slate-900 border border-indigo-500/40 space-y-2 animate-in fade-in duration-100">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-semibold text-indigo-300">
                        Paste CSV / Excel (Label, Nilai)
                      </span>
                      <label className="text-[10px] text-cyan-400 hover:underline cursor-pointer flex items-center gap-1">
                        <Upload className="w-3 h-3" />
                        <span>File .csv</span>
                        <input
                          type="file"
                          accept=".csv,.txt,.tsv"
                          className="hidden"
                          onChange={(e) => handleCsvFileUpload(e, "chart")}
                        />
                      </label>
                    </div>
                    <textarea
                      rows={3}
                      value={csvRawInput}
                      onChange={(e) => setCsvRawInput(e.target.value)}
                      placeholder={`Januari, 65\nFebruari, 82\nMaret, 94`}
                      className="w-full bg-slate-950 border border-slate-800 rounded p-2 text-[11px] font-mono text-slate-200 outline-none focus:border-indigo-500"
                    />
                    <button
                      type="button"
                      onClick={() => handleApplyChartCsv(csvRawInput)}
                      className="w-full py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-[10px] font-bold transition-colors"
                    >
                      Terapkan Data CSV ke Grafik
                    </button>
                  </div>
                )}

                {/* Interactive Data Rows */}
                <div className="space-y-1.5 max-h-40 overflow-y-auto pr-0.5">
                  {currentData.map((row, idx) => (
                    <div key={idx} className="flex items-center gap-1.5">
                      <input
                        type="text"
                        value={row.label}
                        onChange={(e) => {
                          const next = currentData.map((r, i) =>
                            i === idx ? { ...r, label: e.target.value } : r,
                          );
                          handleChange("chartData", next);
                        }}
                        placeholder="Label"
                        className="flex-1 min-w-0 bg-slate-900 border border-slate-800 rounded px-2 py-1 text-[11px] text-slate-200 outline-none focus:border-indigo-500"
                      />
                      <input
                        type="number"
                        value={row.value}
                        onChange={(e) => {
                          const next = currentData.map((r, i) =>
                            i === idx
                              ? { ...r, value: Number(e.target.value) || 0 }
                              : r,
                          );
                          handleChange("chartData", next);
                        }}
                        className="w-16 bg-slate-900 border border-slate-800 rounded px-2 py-1 text-[11px] font-mono text-indigo-300 outline-none focus:border-indigo-500"
                      />
                      <button
                        type="button"
                        disabled={currentData.length <= 2}
                        onClick={() => {
                          handleChange(
                            "chartData",
                            currentData.filter((_, i) => i !== idx),
                          );
                        }}
                        className="p-1 text-slate-500 hover:text-rose-400 disabled:opacity-25"
                        title={t("inspector.deleteRow")}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() =>
                    handleChange("chartData", [
                      ...currentData,
                      { label: `Data ${currentData.length + 1}`, value: 50 },
                    ])
                  }
                  className="w-full py-1 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 text-[10px] font-semibold flex items-center justify-center gap-1 transition-colors"
                >
                  <Plus className="w-3 h-3 text-indigo-400" />
                  <span>Tambah Baris Data</span>
                </button>
              </div>
            );
          })()}

        {/* Pengaturan Khusus Tabel Data + CSV / Spreadsheet Importer */}
        {element.type === "table" && (
          <div className="space-y-2.5 p-3 bg-slate-950/80 border border-emerald-500/30 rounded-xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-emerald-400">
                <Table2 className="w-4 h-4" />
                <span className="text-[10px] font-bold uppercase tracking-wider">
                  Impor & Format Tabel
                </span>
              </div>
              <button
                type="button"
                onClick={() => setShowCsvImporter(!showCsvImporter)}
                className="px-2 py-0.5 rounded bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/40 text-emerald-300 text-[10px] font-semibold flex items-center gap-1 transition-colors"
              >
                <FileSpreadsheet className="w-3 h-3" />
                <span>{showCsvImporter ? t("inspector.closeCsv") : `${t("inspector.importCsv")} / Excel`}</span>
              </button>
            </div>

            {showCsvImporter && (
              <div className="p-2.5 rounded-lg bg-slate-900 border border-emerald-500/40 space-y-2 animate-in fade-in duration-100">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-semibold text-emerald-300">
                    Paste CSV atau Copy-Paste Sel Excel
                  </span>
                  <label className="text-[10px] text-cyan-400 hover:underline cursor-pointer flex items-center gap-1">
                    <Upload className="w-3 h-3" />
                    <span>File .csv</span>
                    <input
                      type="file"
                      accept=".csv,.txt,.tsv"
                      className="hidden"
                      onChange={(e) => handleCsvFileUpload(e, "table")}
                    />
                  </label>
                </div>
                <textarea
                  rows={4}
                  value={csvRawInput}
                  onChange={(e) => setCsvRawInput(e.target.value)}
                  placeholder={`Metrik, Target, Realisasi, Status\nAkurasi, 95%, 99.4%, Tercapai\nLatensi, 20ms, 11ms, Optimal`}
                  className="w-full bg-slate-950 border border-slate-800 rounded p-2 text-[11px] font-mono text-slate-200 outline-none focus:border-emerald-500"
                />
                <button
                  type="button"
                  onClick={() => handleApplyTableCsv(csvRawInput)}
                  className="w-full py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-[10px] font-bold transition-colors"
                >
                  Konversi CSV ke Tabel
                </button>
              </div>
            )}
            <p className="text-[10px] text-slate-400 leading-relaxed">
              Pisahkan kolom dengan tanda{" "}
              <code className="text-emerald-300 font-mono">|</code> pada kolom
              Teks Utama di bawah, atau gunakan fitur Impor CSV di atas.
            </p>
          </div>
        )}

        {/* Pengaturan Khusus QR Code Interaktif */}
        {element.type === "qr-code" && (
          <div className="space-y-2.5 p-3 bg-slate-50 dark:bg-slate-950/70 border border-indigo-200 dark:border-indigo-500/30 shadow-xs rounded-xl">
            <div className="flex items-center gap-1.5 text-indigo-400">
              <QrCode className="w-4 h-4" />
              <span className="text-[10px] font-bold uppercase tracking-wider">
                Pengaturan QR Code Vektor (Offline)
              </span>
            </div>
            <div>
              <label className="text-[10px] text-slate-400 block mb-1">
                {t("inspector.targetWebUrl")}
              </label>
              <input
                type="url"
                value={element.content || ""}
                onChange={(e) => handleChange("content", e.target.value)}
                placeholder="https://linkedin.com/in/username"
                className="w-full bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-indigo-300 font-mono outline-none focus:border-indigo-500"
              />
            </div>
            <div>
              <label className="text-[10px] text-slate-400 block mb-1">
                Label / Keterangan di Bawah
              </label>
              <input
                type="text"
                value={element.subTitle || ""}
                onChange={(e) => handleChange("subTitle", e.target.value)}
                placeholder={t("inspector.scanToDownloadPlaceholder")}
                className="w-full bg-slate-900 border border-slate-800 rounded-lg px-2 py-1 text-xs text-slate-200 outline-none focus:border-indigo-500"
              />
            </div>
          </div>
        )}

        {/* Pengaturan Khusus Progress Bar */}
        {element.type === "progress-bar" && (
          <div className="space-y-2.5 p-3 bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 shadow-xs rounded-xl">
            <span className="text-[10px] font-semibold text-teal-400 uppercase tracking-wider block">
              Pengaturan Progress Bar
            </span>
            <div>
              <div className="flex items-center justify-between text-[10px] text-slate-400 mb-1">
                <span>Nilai Capaian</span>
                <span className="font-mono font-bold text-teal-400">
                  {element.content || "75"}%
                </span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={parseInt(element.content || "75", 10) || 75}
                onChange={(e) => handleChange("content", e.target.value)}
                className="w-full accent-teal-500 cursor-pointer"
              />
            </div>
            <div>
              <label className="text-[10px] text-slate-500 block mb-1">
                Judul Indikator
              </label>
              <input
                type="text"
                value={element.subTitle || ""}
                onChange={(e) => handleChange("subTitle", e.target.value)}
                placeholder="Contoh: Realisasi Target Evaluasi"
                className="w-full bg-slate-900 border border-slate-800 rounded-lg px-2 py-1 text-xs text-slate-200 outline-none focus:border-teal-500"
              />
            </div>
          </div>
        )}

        {/* Pengaturan Khusus Metric Card */}
        {element.type === "metric-card" && (
          <div className="space-y-2.5 p-3 bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 rounded-xl shadow-xs">
            <span className="text-[10px] font-bold text-indigo-600 dark:text-cyan-400 uppercase tracking-wider block">
              Pengaturan Kartu Metrik
            </span>
            {/* Main metric value */}
            <div>
              <label className="text-[10px] text-slate-600 dark:text-slate-400 font-medium block mb-1">
                Nilai Metrik (Angka Utama)
              </label>
              <input
                type="text"
                value={element.content || ""}
                onChange={(e) => handleChange("content", e.target.value)}
                placeholder="Contoh: 99.4%, 1,248, Rp 4.2M"
                className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg px-2.5 py-1.5 text-xs font-mono font-bold text-indigo-600 dark:text-cyan-300 outline-none focus:border-indigo-500 dark:focus:border-cyan-500 shadow-xs transition-colors"
              />
            </div>
            {/* Sub-label */}
            <div>
              <label className="text-[10px] text-slate-600 dark:text-slate-400 font-medium block mb-1">
                Label Metrik
              </label>
              <input
                type="text"
                value={element.subTitle || ""}
                onChange={(e) => handleChange("subTitle", e.target.value)}
                placeholder="Contoh: Akurasi Model, Total Pengguna"
                className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-800 dark:text-slate-200 outline-none focus:border-indigo-500 dark:focus:border-cyan-500 shadow-xs transition-colors"
              />
            </div>
            {/* Trend badge */}
            <div>
              <label className="text-[10px] text-slate-600 dark:text-slate-400 font-medium block mb-1">
                Teks Tren / Badge
              </label>
              <input
                type="text"
                value={element.badgeText || ""}
                onChange={(e) => handleChange("badgeText", e.target.value)}
                placeholder="Contoh: ↑ 12.8% vs bulan lalu"
                className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-800 dark:text-slate-200 outline-none focus:border-indigo-500 dark:focus:border-cyan-500 shadow-xs transition-colors"
              />
            </div>
            {/* Trend direction (controls color) */}
            <div>
              <label className="text-[10px] text-slate-600 dark:text-slate-400 font-medium block mb-1">
                {t("inspector.trendDirection")}
              </label>
              <div className="grid grid-cols-3 gap-1">
                {[
                  { id: "up", label: "↑ Naik", color: "text-emerald-600 dark:text-emerald-400" },
                  { id: "neutral", label: "→ Stabil", color: "text-slate-600 dark:text-slate-400" },
                  { id: "down", label: "↓ Turun", color: "text-rose-600 dark:text-rose-400" },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => handleChange("value", opt.id)}
                    className={`py-1 rounded-lg text-[10px] font-semibold border transition-all shadow-xs ${(element.value || "up") === opt.id
                      ? "bg-indigo-600 border-indigo-500 text-white shadow-sm"
                      : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                      } ${opt.color}`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Pengaturan Khusus Rating Bintang */}
        {element.type === "rating" && (
          <div className="space-y-2 p-3 bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 shadow-xs rounded-xl">
            <span className="text-[10px] font-semibold text-amber-400 uppercase tracking-wider block">
              Pengaturan Rating Bintang
            </span>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-[10px] text-slate-500 block mb-1">
                  Nilai Skor
                </label>
                <input
                  type="text"
                  value={element.content || "4.9"}
                  onChange={(e) => handleChange("content", e.target.value)}
                  placeholder="4.9"
                  className="w-full bg-slate-900 border border-slate-800 rounded-lg px-2 py-1 text-xs font-mono text-amber-400 outline-none focus:border-amber-500"
                />
              </div>
              <div>
                <label className="text-[10px] text-slate-500 block mb-1">
                  Label Ulasan
                </label>
                <input
                  type="text"
                  value={element.subTitle || "(2.8k Ulasan)"}
                  onChange={(e) => handleChange("subTitle", e.target.value)}
                  placeholder="(2.8k Ulasan)"
                  className="w-full bg-slate-900 border border-slate-800 rounded-lg px-2 py-1 text-xs text-slate-200 outline-none focus:border-amber-500"
                />
              </div>
            </div>
          </div>
        )}

        {/* Pengaturan Khusus Accordion FAQ */}
        {element.type === "accordion-item" && (
          <div className="space-y-2.5 p-3 bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 shadow-xs rounded-xl">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-semibold text-indigo-400 uppercase tracking-wider block">
                Pengaturan Accordion FAQ
              </span>
              <button
                onClick={() =>
                  handleChange(
                    "value",
                    element.value === "closed" ? "open" : "closed"
                  )
                }
                className={`px-2 py-0.5 text-[10px] font-medium rounded border transition-colors ${element.value === "closed"
                  ? "bg-slate-800 border-slate-700 text-slate-400 hover:text-white"
                  : "bg-indigo-600/30 border-indigo-500/50 text-indigo-300"
                  }`}
              >
                {element.value === "closed" ? "Tertutup (Closed)" : "Terbuka (Open)"}
              </button>
            </div>
            <div>
              <label className="text-[10px] text-slate-500 block mb-1">
                Pertanyaan / Judul
              </label>
              <input
                type="text"
                value={element.subTitle || ""}
                onChange={(e) => handleChange("subTitle", e.target.value)}
                placeholder="Pertanyaan FAQ..."
                className="w-full bg-slate-900 border border-slate-800 rounded-lg px-2 py-1 text-xs text-slate-200 outline-none focus:border-indigo-500"
              />
            </div>
            <div>
              <label className="text-[10px] text-slate-500 block mb-1">
                Jawaban / Isi Konten
              </label>
              <textarea
                rows={3}
                value={element.content || ""}
                onChange={(e) => handleChange("content", e.target.value)}
                placeholder="Jawaban lengkap..."
                className="w-full bg-slate-900 border border-slate-800 rounded-lg px-2 py-1 text-xs text-slate-200 outline-none focus:border-indigo-500 resize-none"
              />
            </div>
          </div>
        )}

        {/* Pengaturan Khusus Alert Banner */}
        {element.type === "alert-box" && (
          <div className="space-y-2 p-3 bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 shadow-xs rounded-xl">
            <span className="text-[10px] font-semibold text-rose-400 uppercase tracking-wider block">
              Pengaturan Alert Banner
            </span>
            <div>
              <label className="text-[10px] text-slate-500 block mb-1">
                Tipe / Varian
              </label>
              <div className="grid grid-cols-4 gap-1">
                {[
                  { id: "primary", label: "Info" },
                  { id: "success", label: "Sukses" },
                  { id: "warning", label: "Peringatan" },
                  { id: "danger", label: "Bahaya" },
                ].map((v) => (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => handleChange("variant", v.id)}
                    className={`py-1 rounded text-[10px] font-medium border transition-all ${(element.variant || "warning") === v.id
                      ? "bg-indigo-600 border-indigo-500 text-white font-bold shadow"
                      : "bg-slate-900 border-slate-800 text-slate-400 hover:text-white"
                      }`}
                  >
                    {v.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Pengaturan Khusus Gambar Media & Galeri Stok Terkurasi */}
        {element.type === "image" && (
          <div className="space-y-3 p-3 bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 shadow-xs rounded-xl">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-semibold text-purple-400 uppercase tracking-wider block">
                Pengaturan Media Gambar
              </span>
              <button
                type="button"
                onClick={() => setShowStockGallery(!showStockGallery)}
                className="text-[10px] text-purple-400 hover:text-purple-300 font-semibold underline cursor-pointer"
              >
                {showStockGallery ? "Tutup Galeri" : "Foto Stok Unsplash"}
              </button>
            </div>

            {/* Current Thumbnail Preview */}
            {element.imageUrl && (
              <div className="relative w-full h-24 rounded-lg overflow-hidden border border-slate-800 bg-slate-900 group">
                <img
                  src={element.imageUrl}
                  alt="Pratinjau"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-[10px] text-white font-medium">
                  Gambar Terpasang
                </div>
              </div>
            )}

            {/* Curated Stock Photo Gallery */}
            {showStockGallery && (
              <div className="space-y-2 pt-1 border-t border-slate-800/80 animate-in fade-in duration-150">
                {/* Category Pills */}
                <div className="flex items-center gap-1 overflow-x-auto pb-1 text-[9px]">
                  {STOCK_CATEGORIES.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => {
                        soundEffects.playClick();
                        setStockCategory(cat.id);
                      }}
                      className={`px-2 py-0.5 rounded-full shrink-0 border transition-colors ${stockCategory === cat.id
                        ? "bg-purple-600 border-purple-500 text-white font-bold"
                        : "bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200"
                        }`}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>

                {/* Photos Grid */}
                <div className="grid grid-cols-2 gap-1.5 max-h-48 overflow-y-auto p-1 bg-slate-950 rounded border border-slate-800/80">
                  {CURATED_STOCK_PHOTOS.filter(
                    (p) => stockCategory === "all" || p.category === stockCategory,
                  ).map((photo) => (
                    <button
                      key={photo.id}
                      type="button"
                      onClick={() => {
                        soundEffects.playClick();
                        handleChange("imageUrl", photo.url);
                        setShowStockGallery(false);
                      }}
                      title={`${photo.title} (${photo.author})`}
                      className="relative group rounded-lg overflow-hidden border border-slate-800 hover:border-purple-500 transition-all text-left"
                    >
                      <img
                        src={photo.thumb}
                        alt={photo.title}
                        className="w-full h-16 object-cover group-hover:scale-105 transition-transform"
                        loading="lazy"
                      />
                      <div className="absolute inset-x-0 bottom-0 bg-slate-950/80 p-1 text-[8.5px] text-slate-300 truncate">
                        {photo.title}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Upload File / Manual URL */}
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <label className="flex-1 flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-lg bg-slate-900 hover:bg-slate-850 border border-slate-800 hover:border-purple-500/60 text-slate-300 hover:text-white text-[10px] font-medium cursor-pointer transition-colors">
                  <Upload className="w-3 h-3 text-purple-400" />
                  <span>Unggah Foto Lokal</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleUploadLocalImage}
                    className="hidden"
                  />
                </label>
              </div>

              <div>
                <label className="text-[10px] text-slate-500 block mb-1">
                  Atau Tempel URL Gambar Langsung
                </label>
                <input
                  type="url"
                  value={element.imageUrl || ""}
                  onChange={(e) => {
                    handleChange("imageUrl", e.target.value);
                  }}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1 text-xs text-slate-200 outline-none focus:border-purple-500 font-mono shadow-inner"
                />
              </div>
            </div>
          </div>
        )}

        {/* Pengaturan Ikon Lucide Vector & Elemen dengan Ikon */}
        {(element.type === "icon" || element.type === "badge-shape" || element.type === "button" || Boolean(element.iconName)) && (
          <div className="space-y-2 p-3 bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 shadow-xs rounded-xl">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-semibold text-indigo-400 uppercase tracking-wider flex items-center gap-1.5">
                <span>Pilih Ikon Vektor</span>
                <span className="font-mono text-slate-300">
                  ({element.iconName || element.content || "Sparkles"})
                </span>
              </span>
              <button
                type="button"
                onClick={() => setShowIconPicker(!showIconPicker)}
                className="text-[10px] text-indigo-400 hover:underline font-semibold"
              >
                {showIconPicker ? t("inspector.closeIconLibrary") : t("inspector.changeIcon")}
              </button>
            </div>

            {showIconPicker && (
              <div className="space-y-2 pt-2 border-t border-slate-800 animate-in fade-in duration-150">
                <input
                  type="text"
                  placeholder="Cari ikon cepat (chart, user, star, arrow)..."
                  value={iconFilter}
                  onChange={(e) => setIconFilter(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded px-2.5 py-1.5 text-xs text-slate-200 outline-none focus:border-indigo-500 shadow-inner"
                />

                {/* Quick Category Chips */}
                <div className="flex items-center gap-1 overflow-x-auto pb-1 text-[9px]">
                  {[
                    { label: "Semua", query: "" },
                    { label: "Bisnis", query: "chart" },
                    { label: "Teknologi", query: "cpu" },
                    { label: "Navigasi", query: "arrow" },
                    { label: "Simbol", query: "star" },
                  ].map((chip) => (
                    <button
                      key={chip.label}
                      type="button"
                      onClick={() => {
                        soundEffects.playClick();
                        setIconFilter(chip.query);
                      }}
                      className={`px-2 py-0.5 rounded-full shrink-0 border transition-colors ${(chip.query === "" && iconFilter === "") ||
                        (chip.query !== "" && iconFilter.toLowerCase().includes(chip.query))
                        ? "bg-indigo-600 border-indigo-500 text-white font-bold"
                        : "bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200"
                        }`}
                    >
                      {chip.label}
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-6 gap-1 max-h-48 overflow-y-auto p-1.5 bg-slate-950 rounded border border-slate-800/80">
                  {filteredIcons.map((name) => {
                    const Icon = (LucideIcons as any)[name];
                    if (!Icon) return null;
                    const isSelected =
                      (element.iconName || element.content) === name;
                    return (
                      <button
                        key={name}
                        type="button"
                        onClick={() => {
                          soundEffects.playClick();
                          handleChange("iconName", name);
                          if (element.type === "icon") {
                            handleChange("content", name);
                          }
                          setShowIconPicker(false);
                        }}
                        title={name}
                        className={`p-2 rounded flex items-center justify-center transition-all ${isSelected
                          ? "bg-indigo-600 text-white shadow-md scale-105"
                          : "text-slate-400 hover:text-white hover:bg-slate-800 hover:scale-105"
                          }`}
                      >
                        <Icon className="w-4 h-4" />
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Pengaturan Bilah Navigasi (Navbar) */}
        {element.type === "navbar" && (
          <div className="space-y-3 p-3 bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 shadow-xs rounded-xl">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-semibold text-indigo-400 uppercase tracking-wider flex items-center gap-1.5">
                <span>⚡</span> Bilah Navigasi (Navbar)
              </span>
              <span className="text-[9px] px-2 py-0.5 rounded bg-indigo-950 text-indigo-300 font-mono border border-indigo-800/60">
                Auto-Layout
              </span>
            </div>

            {/* 1. Brand Logo / Name */}
            <div>
              <label className="text-[10px] text-slate-400 block mb-1">
                Nama Brand / Logo
              </label>
              <input
                type="text"
                value={element.subTitle || "App Branding"}
                onChange={(e) => handleChange("subTitle", e.target.value)}
                placeholder="Contoh: DesignFlow Studio"
                className="w-full bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 outline-none focus:border-indigo-500"
              />
            </div>

            {/* 2. Menu Items (Editable list) */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="text-[10px] text-slate-400">
                  Daftar Link Menu
                </label>
                <span className="text-[9px] text-slate-500">
                  Edit teks tiap item
                </span>
              </div>

              {(() => {
                const items = (
                  element.content && element.content.trim()
                    ? element.content
                    : "Home, Fitur, Harga"
                )
                  .split(/[,|]/)
                  .map((s) => s.trim())
                  .filter(Boolean);

                const updateItems = (newItems: string[]) => {
                  handleChange("content", newItems.join(", "));
                };

                return (
                  <div className="space-y-1.5">
                    {items.map((item, idx) => (
                      <div key={idx} className="flex items-center gap-1.5">
                        <span className="text-[10px] text-slate-500 font-mono w-4">
                          {idx + 1}.
                        </span>
                        <input
                          type="text"
                          value={item}
                          onChange={(e) => {
                            const next = [...items];
                            next[idx] = e.target.value;
                            updateItems(next);
                          }}
                          placeholder={`Menu ${idx + 1}`}
                          className="flex-1 bg-slate-900 border border-slate-800 rounded px-2 py-1 text-xs text-slate-200 outline-none focus:border-indigo-500"
                        />
                        <button
                          type="button"
                          disabled={items.length <= 1}
                          onClick={() =>
                            updateItems(items.filter((_, i) => i !== idx))
                          }
                          className="p-1 text-slate-500 hover:text-rose-400 disabled:opacity-20"
                          title={t("inspector.deleteMenu")}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}

                    <button
                      type="button"
                      onClick={() =>
                        updateItems([...items, `Menu ${items.length + 1}`])
                      }
                      className="w-full py-1 rounded bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 text-[10px] font-semibold flex items-center justify-center gap-1 transition-colors"
                    >
                      <Plus className="w-3 h-3 text-indigo-400" />
                      <span>Tambah Menu Teks</span>
                    </button>
                  </div>
                );
              })()}
            </div>

            {/* 3. Tombol CTA */}
            <div>
              <label className="text-[10px] text-slate-400 block mb-1">
                Teks Tombol Aksi (CTA)
              </label>
              <input
                type="text"
                value={element.value !== undefined ? element.value : "Masuk"}
                onChange={(e) => handleChange("value", e.target.value)}
                placeholder="Contoh: Masuk / Daftar"
                className="w-full bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 outline-none focus:border-indigo-500"
              />
            </div>

            {/* 4. Action: Pecah Jadi Elemen Bebas (Figma-Style Ungroup) */}
            {onExplodeElement && (
              <div className="pt-2 border-t border-slate-800/80">
                <button
                  type="button"
                  onClick={() => {
                    const replacements = explodeNavbar(element);
                    onExplodeElement(element.id, replacements);
                  }}
                  className="w-full py-2 px-3 rounded-lg bg-gradient-to-r from-indigo-600/20 via-purple-600/20 to-pink-600/20 hover:from-indigo-600/30 hover:via-purple-600/30 hover:to-pink-600/30 border border-indigo-500/40 text-indigo-300 hover:text-white text-xs font-semibold flex items-center justify-center gap-2 transition-all shadow-sm"
                >
                  <span>⚡</span>
                  <span>Pecah Jadi Elemen Bebas (Figma Ungroup)</span>
                </button>
                <p className="text-[9px] text-slate-500 mt-1 text-center">
                  Memecah navbar menjadi teks & tombol individual dalam satu Group
                  Figma.
                </p>
              </div>
            )}
          </div>
        )}

        {/* Pengaturan Navigasi Bawah (Bottom Nav) */}
        {element.type === "bottom-nav" && (
          <div className="space-y-3 p-3 bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 shadow-xs rounded-xl">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-semibold text-indigo-400 uppercase tracking-wider flex items-center gap-1.5">
                <span>📱</span> Navigasi Bawah (Bottom Nav)
              </span>
              <span className="text-[9px] px-2 py-0.5 rounded bg-indigo-950 text-indigo-300 font-mono border border-indigo-800/60">
                Mobile Tabs
              </span>
            </div>

            {/* Menu Items (Editable list) */}
            <div className="space-y-1.5">
              <label className="text-[10px] text-slate-400 block">
                Daftar Tab Menu
              </label>
              {(() => {
                const items = (
                  element.content && element.content.trim()
                    ? element.content
                    : "Beranda, Eksplor, Dompet, Profil"
                )
                  .split(/[,|]/)
                  .map((s) => s.trim())
                  .filter(Boolean);

                const updateItems = (newItems: string[]) => {
                  handleChange("content", newItems.join(", "));
                };

                return (
                  <div className="space-y-1.5">
                    {items.map((item, idx) => (
                      <div key={idx} className="flex items-center gap-1.5">
                        <span className="text-[10px] text-slate-500 font-mono w-4">
                          {idx + 1}.
                        </span>
                        <input
                          type="text"
                          value={item}
                          onChange={(e) => {
                            const next = [...items];
                            next[idx] = e.target.value;
                            updateItems(next);
                          }}
                          placeholder={`Tab ${idx + 1}`}
                          className="flex-1 bg-slate-900 border border-slate-800 rounded px-2 py-1 text-xs text-slate-200 outline-none focus:border-indigo-500"
                        />
                        <button
                          type="button"
                          disabled={items.length <= 1}
                          onClick={() =>
                            updateItems(items.filter((_, i) => i !== idx))
                          }
                          className="p-1 text-slate-500 hover:text-rose-400 disabled:opacity-20"
                          title={t("inspector.deleteTab")}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}

                    <button
                      type="button"
                      onClick={() =>
                        updateItems([...items, `Tab ${items.length + 1}`])
                      }
                      className="w-full py-1 rounded bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 text-[10px] font-semibold flex items-center justify-center gap-1 transition-colors"
                    >
                      <Plus className="w-3 h-3 text-indigo-400" />
                      <span>Tambah Tab Baru</span>
                    </button>
                  </div>
                );
              })()}
            </div>

            {/* Action: Pecah Jadi Elemen Bebas */}
            {onExplodeElement && (
              <div className="pt-2 border-t border-slate-800/80">
                <button
                  type="button"
                  onClick={() => {
                    const replacements = explodeBottomNav(element);
                    onExplodeElement(element.id, replacements);
                  }}
                  className="w-full py-2 px-3 rounded-lg bg-gradient-to-r from-indigo-600/20 via-purple-600/20 to-pink-600/20 hover:from-indigo-600/30 hover:via-purple-600/30 hover:to-pink-600/30 border border-indigo-500/40 text-indigo-300 hover:text-white text-xs font-semibold flex items-center justify-center gap-2 transition-all shadow-sm"
                >
                  <span>⚡</span>
                  <span>Pecah Jadi Elemen Bebas (Figma Ungroup)</span>
                </button>
                <p className="text-[9px] text-slate-500 mt-1 text-center">
                  Memecah bottom-nav menjadi teks individual dalam satu Group
                  Figma.
                </p>
              </div>
            )}
          </div>
        )}

        {/* ════════════════════ SLIDER INTERACTIVE ════════════════════ */}
        {element.type === "slider" && (
          <div className="space-y-3 p-3 bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 shadow-xs rounded-xl">
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-indigo-400">
                <span>🎚️</span>
                <span>Pengaturan Slider Interaktif</span>
              </span>
              <button
                type="button"
                onClick={() => {
                  const randomVal = String(Math.floor(25 + Math.random() * 70));
                  handleChange("content", randomVal);
                }}
                title="Acak nilai slider"
                className="text-[10px] text-indigo-300 hover:text-white px-2 py-0.5 rounded bg-indigo-500/20 border border-indigo-500/30 font-medium flex items-center gap-1"
              >
                <span>🎲</span>
                <span>Acak</span>
              </button>
            </div>

            <div>
              <label className="text-[10px] text-slate-400 block mb-1">
                Label Metrik / Parameter
              </label>
              <input
                type="text"
                value={element.subTitle || ""}
                onChange={(e) => handleChange("subTitle", e.target.value)}
                placeholder="Contoh: Kapasitas Server, Volume, Brightness"
                className="w-full px-2.5 py-1.5 bg-slate-900 border border-slate-800 rounded-lg text-xs text-white"
              />
            </div>

            <div>
              <div className="flex justify-between text-[10px] text-slate-400 mb-1">
                <span>Nilai Persentase</span>
                <span className="font-mono text-indigo-400 font-bold">
                  {element.content || "65"}%
                </span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={parseInt(element.content || "65", 10) || 65}
                onChange={(e) => handleChange("content", e.target.value)}
                className="w-full accent-indigo-500 cursor-pointer"
              />
            </div>

            <div>
              <label className="text-[10px] text-slate-400 block mb-1">
                Label Rentang (Min - Max)
              </label>
              <input
                type="text"
                value={element.value || ""}
                onChange={(e) => handleChange("value", e.target.value)}
                placeholder="0% - 100% atau 0 GB - 500 GB"
                className="w-full px-2.5 py-1.5 bg-slate-900 border border-slate-800 rounded-lg text-xs text-white"
              />
            </div>
          </div>
        )}

        {/* ════════════════════ SEGMENTED CONTROL ════════════════════ */}
        {element.type === "segmented-control" && (
          <div className="space-y-3 p-3 bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 shadow-xs rounded-xl">
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-cyan-400">
                <span>📑</span>
                <span>Pengaturan Segmented Control</span>
              </span>
            </div>

            <div>
              <label className="text-[10px] text-slate-400 block mb-1">
                Daftar Opsi (Pisahkan dengan tanda pipa "|")
              </label>
              <input
                type="text"
                value={element.content || ""}
                onChange={(e) => handleChange("content", e.target.value)}
                placeholder="Bulanan | Tahunan (-20%) | Seumur Hidup"
                className="w-full px-2.5 py-1.5 bg-slate-900 border border-slate-800 rounded-lg text-xs text-white"
              />
            </div>

            <div>
              <label className="text-[10px] text-slate-400 block mb-1">
                Pilih Opsi yang Sedang Aktif:
              </label>
              <div className="flex flex-wrap gap-1 mt-1">
                {(element.content || "Bulanan | Tahunan | Seumur Hidup")
                  .split("|")
                  .map((s) => s.trim())
                  .filter(Boolean)
                  .map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => handleChange("value", opt)}
                      className={`px-2 py-1 rounded text-[11px] font-semibold border transition-all ${element.value === opt
                        ? "bg-indigo-600 border-indigo-500 text-white shadow-sm"
                        : "bg-slate-900 border-slate-800 text-slate-400 hover:text-white"
                        }`}
                    >
                      {opt}
                    </button>
                  ))}
              </div>
            </div>
          </div>
        )}

        {/* ════════════════════ KARTU BANK / KREDIT REALISTIS ════════════════════ */}
        {element.type === "credit-card" && (
          <div className="space-y-3 p-3 bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 shadow-xs rounded-xl">
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-amber-400">
                <span>💳</span>
                <span>Data Kartu Bank / ATM</span>
              </span>
              <button
                type="button"
                onClick={() => {
                  const names = [
                    "ALEXANDER PRATAMA",
                    "SARAH JENKINS",
                    "DIMAS ANGGARA",
                    "ELENA ROSTOVA",
                    "KENJI TAKAHASHI",
                    "MAYA SUTANTO",
                  ];
                  const randName = names[Math.floor(Math.random() * names.length)];
                  const randDigits = Math.floor(1000 + Math.random() * 9000);
                  const randMonth = String(Math.floor(1 + Math.random() * 12)).padStart(2, "0");
                  const randYear = String(Math.floor(28 + Math.random() * 5));
                  handleChange("subTitle", randName);
                  handleChange("content", `•••• •••• •••• ${randDigits}`);
                  handleChange("value", `${randMonth}/${randYear}`);
                }}
                title="Generate data kartu acak yang realistis"
                className="text-[10px] text-amber-300 hover:text-white px-2 py-0.5 rounded bg-amber-500/20 border border-amber-500/30 font-medium flex items-center gap-1"
              >
                <span>🎲</span>
                <span>Acak Data</span>
              </button>
            </div>

            <div>
              <label className="text-[10px] text-slate-400 block mb-1">
                Nomor Kartu (16 Digit)
              </label>
              <input
                type="text"
                value={element.content || ""}
                onChange={(e) => handleChange("content", e.target.value)}
                placeholder="•••• •••• •••• 5892"
                className="w-full px-2.5 py-1.5 bg-slate-900 border border-slate-800 rounded-lg text-xs text-white font-mono"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-[10px] text-slate-400 block mb-1">
                  Nama Pemilik Kartu
                </label>
                <input
                  type="text"
                  value={element.subTitle || ""}
                  onChange={(e) => handleChange("subTitle", e.target.value)}
                  placeholder="ALEXANDER PRATAMA"
                  className="w-full px-2.5 py-1.5 bg-slate-900 border border-slate-800 rounded-lg text-xs text-white uppercase"
                />
              </div>
              <div>
                <label className="text-[10px] text-slate-400 block mb-1">
                  Masa Berlaku (MM/YY)
                </label>
                <input
                  type="text"
                  value={element.value || ""}
                  onChange={(e) => handleChange("value", e.target.value)}
                  placeholder="09/29"
                  className="w-full px-2.5 py-1.5 bg-slate-900 border border-slate-800 rounded-lg text-xs text-white font-mono"
                />
              </div>
            </div>

            <div>
              <label className="text-[10px] text-slate-400 block mb-1">
                Pilihan Tema Gradien Kartu:
              </label>
              <div className="grid grid-cols-4 gap-1.5">
                {[
                  {
                    id: "indigo",
                    label: "Indigo",
                    grad: "linear-gradient(135deg, #1e1b4b 0%, #312e81 50%, #4338ca 100%)",
                  },
                  {
                    id: "gold",
                    label: "Gold VIP",
                    grad: "linear-gradient(135deg, #78350f 0%, #b45309 50%, #d97706 100%)",
                  },
                  {
                    id: "dark",
                    label: "Obsidian",
                    grad: "linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #334155 100%)",
                  },
                  {
                    id: "emerald",
                    label: "Emerald",
                    grad: "linear-gradient(135deg, #064e3b 0%, #047857 50%, #059669 100%)",
                  },
                  {
                    id: "cyberpunk",
                    label: "Cyberpunk",
                    grad: "linear-gradient(135deg, #4a044e 0%, #701a75 50%, #06b6d4 100%)",
                  },
                  {
                    id: "rosegold",
                    label: "Rose Gold",
                    grad: "linear-gradient(135deg, #4c0519 0%, #9f1239 50%, #fb7185 100%)",
                  },
                  {
                    id: "titanium",
                    label: "Titanium",
                    grad: "linear-gradient(135deg, #1e293b 0%, #334155 50%, #64748b 100%)",
                  },
                  {
                    id: "royal",
                    label: "Royal Blue",
                    grad: "linear-gradient(135deg, #0f172a 0%, #1d4ed8 50%, #38bdf8 100%)",
                  },
                ].map((theme) => (
                  <button
                    key={theme.id}
                    type="button"
                    onClick={() => handleChange("fill", theme.grad)}
                    style={{ background: theme.grad }}
                    className="h-8 rounded-lg text-[9px] font-bold text-white shadow-sm border border-white/20 hover:scale-105 transition-all flex items-center justify-center truncate px-1"
                  >
                    {theme.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ════════════════════ SPEEDOMETER / KPI GAUGE ════════════════════ */}
        {element.type === "kpi-gauge" && (
          <div className="space-y-3 p-3 bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 shadow-xs rounded-xl">
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-cyan-400">
                <span>⏱️</span>
                <span>Speedometer / KPI Gauge</span>
              </span>
              <button
                type="button"
                onClick={() => {
                  const randScore = Math.floor(78 + Math.random() * 21);
                  const statuses = ["Sangat Prima", "Optimal 99.9%", "Stabil & Aman", "Performa Maksimal"];
                  handleChange("content", String(randScore));
                  handleChange("value", statuses[Math.floor(Math.random() * statuses.length)]);
                }}
                title="Acak nilai & status speedometer"
                className="text-[10px] text-cyan-300 hover:text-white px-2 py-0.5 rounded bg-cyan-500/20 border border-cyan-500/30 font-medium flex items-center gap-1"
              >
                <span>🎲</span>
                <span>Acak</span>
              </button>
            </div>

            <div>
              <label className="text-[10px] text-slate-400 block mb-1">
                Judul Indikator / Metrik
              </label>
              <input
                type="text"
                value={element.subTitle || ""}
                onChange={(e) => handleChange("subTitle", e.target.value)}
                placeholder="Contoh: Skor Performa Sistem, Kepuasan Pengguna"
                className="w-full px-2.5 py-1.5 bg-slate-900 border border-slate-800 rounded-lg text-xs text-white"
              />
            </div>

            <div>
              <div className="flex justify-between text-[10px] text-slate-400 mb-1">
                <span>Skor / Nilai Busur (0 - 100)</span>
                <span className="font-mono text-cyan-400 font-bold">
                  {element.content || "92"}%
                </span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={parseInt(element.content || "92", 10) || 92}
                onChange={(e) => handleChange("content", e.target.value)}
                className="w-full accent-cyan-400 cursor-pointer"
              />
            </div>

            <div>
              <label className="text-[10px] text-slate-400 block mb-1">
                Teks Status / Badge
              </label>
              <input
                type="text"
                value={element.value || ""}
                onChange={(e) => handleChange("value", e.target.value)}
                placeholder="Sangat Prima, Normal, Kritis"
                className="w-full px-2.5 py-1.5 bg-slate-900 border border-slate-800 rounded-lg text-xs text-white"
              />
            </div>
          </div>
        )}

        {/* ════════════════════ POLLING / VOTING CARD ════════════════════ */}
        {element.type === "poll-card" && (
          <div className="space-y-3 p-3 bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 shadow-xs rounded-xl">
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-indigo-400">
                <span>📊</span>
                <span>Kartu Polling / Voting</span>
              </span>
              <button
                type="button"
                onClick={() => {
                  const p1 = Math.floor(55 + Math.random() * 25);
                  const p2 = 100 - p1;
                  const total = Math.floor(800 + Math.random() * 3000);
                  handleChange("content", `QRIS & E-Wallet (${p1}%) | Transfer Bank (${p2}%)`);
                  handleChange("value", `${total.toLocaleString("id-ID")} responden`);
                }}
                title="Acak persentase suara polling"
                className="text-[10px] text-indigo-300 hover:text-white px-2 py-0.5 rounded bg-indigo-500/20 border border-indigo-500/30 font-medium flex items-center gap-1"
              >
                <span>🎲</span>
                <span>Acak</span>
              </button>
            </div>

            <div>
              <label className="text-[10px] text-slate-400 block mb-1">
                Pertanyaan Survei / Judul Polling
              </label>
              <input
                type="text"
                value={element.subTitle || ""}
                onChange={(e) => handleChange("subTitle", e.target.value)}
                placeholder="Pertanyaan polling di sini"
                className="w-full px-2.5 py-1.5 bg-slate-900 border border-slate-800 rounded-lg text-xs text-white"
              />
            </div>

            <div>
              <label className="text-[10px] text-slate-400 block mb-1">
                Opsi Jawaban & Persentase (Format: Label (Persen%) | ...)
              </label>
              <textarea
                rows={3}
                value={element.content || ""}
                onChange={(e) => handleChange("content", e.target.value)}
                placeholder="QRIS & E-Wallet (68%) | Transfer Bank (22%) | Kartu Kredit (10%)"
                className="w-full px-2.5 py-1.5 bg-slate-900 border border-slate-800 rounded-lg text-xs text-white font-mono"
              />
            </div>

            <div>
              <label className="text-[10px] text-slate-400 block mb-1">
                Total Responden / Suara
              </label>
              <input
                type="text"
                value={element.value || ""}
                onChange={(e) => handleChange("value", e.target.value)}
                placeholder="1.248 responden"
                className="w-full px-2.5 py-1.5 bg-slate-900 border border-slate-800 rounded-lg text-xs text-white"
              />
            </div>
          </div>
        )}

        {/* ════════════════════ AUDIO PLAYER ════════════════════ */}
        {element.type === "audio-player" && (
          <div className="space-y-3 p-3 bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 shadow-xs rounded-xl">
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-rose-400">
                <span>🎧</span>
                <span>Pemutar Audio / Podcast</span>
              </span>
            </div>

            <div>
              <label className="text-[10px] text-slate-400 block mb-1">
                Judul Podcast / Track
              </label>
              <input
                type="text"
                value={element.subTitle || ""}
                onChange={(e) => handleChange("subTitle", e.target.value)}
                placeholder="DesignFlow Podcast #12"
                className="w-full px-2.5 py-1.5 bg-slate-900 border border-slate-800 rounded-lg text-xs text-white"
              />
            </div>

            <div>
              <label className="text-[10px] text-slate-400 block mb-1">
                Pembicara / Kategori
              </label>
              <input
                type="text"
                value={element.content || ""}
                onChange={(e) => handleChange("content", e.target.value)}
                placeholder="Diskusi Desain Produk"
                className="w-full px-2.5 py-1.5 bg-slate-900 border border-slate-800 rounded-lg text-xs text-white"
              />
            </div>

            <div>
              <label className="text-[10px] text-slate-400 block mb-1">
                Durasi Waktu (Waktu Sekarang / Total)
              </label>
              <input
                type="text"
                value={element.value || ""}
                onChange={(e) => handleChange("value", e.target.value)}
                placeholder="02:18 / 05:40"
                className="w-full px-2.5 py-1.5 bg-slate-900 border border-slate-800 rounded-lg text-xs text-white font-mono"
              />
            </div>
          </div>
        )}

        {/* ════════════════════ BROWSER MOCKUP ════════════════════ */}
        {element.type === "browser-mockup" && (
          <div className="space-y-3 p-3 bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 shadow-xs rounded-xl">
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-blue-400">
                <span>🌐</span>
                <span>Mockup Jendela Browser</span>
              </span>
            </div>

            <div>
              <label className="text-[10px] text-slate-400 block mb-1">
                Alamat URL Website
              </label>
              <input
                type="text"
                value={element.content || ""}
                onChange={(e) => handleChange("content", e.target.value)}
                placeholder="https://designflow.app/dashboard"
                className="w-full px-2.5 py-1.5 bg-slate-900 border border-slate-800 rounded-lg text-xs text-white font-mono"
              />
            </div>

            <div>
              <label className="text-[10px] text-slate-400 block mb-1">
                Judul Halaman Web
              </label>
              <input
                type="text"
                value={element.subTitle || ""}
                onChange={(e) => handleChange("subTitle", e.target.value)}
                placeholder="Pratinjau Dashboard SaaS"
                className="w-full px-2.5 py-1.5 bg-slate-900 border border-slate-800 rounded-lg text-xs text-white"
              />
            </div>
          </div>
        )}

        {/* ════════════════════ STEPPER WIZARD ════════════════════ */}
        {element.type === "stepper" && (
          <div className="space-y-3 p-3 bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 shadow-xs rounded-xl">
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-emerald-400">
                <span>🔢</span>
                <span>Stepper Alur Langkah</span>
              </span>
            </div>

            <div>
              <label className="text-[10px] text-slate-400 block mb-1">
                Daftar Tahapan (Pisahkan dengan tanda pipa "|")
              </label>
              <input
                type="text"
                value={element.content || ""}
                onChange={(e) => handleChange("content", e.target.value)}
                placeholder="1. Akun | 2. Verifikasi | 3. Pembayaran | 4. Selesai"
                className="w-full px-2.5 py-1.5 bg-slate-900 border border-slate-800 rounded-lg text-xs text-white"
              />
            </div>

            <div>
              <label className="text-[10px] text-slate-400 block mb-1">
                Langkah Aktif Saat Ini:
              </label>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((step) => (
                  <button
                    key={step}
                    type="button"
                    onClick={() => handleChange("value", String(step))}
                    className={`w-8 h-8 rounded-lg text-xs font-bold border transition-all ${(element.value || "2") === String(step)
                      ? "bg-indigo-600 border-indigo-500 text-white shadow-sm"
                      : "bg-slate-900 border-slate-800 text-slate-400 hover:text-white"
                      }`}
                  >
                    {step}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ════════════════════ CODE TABS MULTI-LANGUAGE ════════════════════ */}
        {element.type === "code-tabs" && (
          <div className="space-y-3 p-3 bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 shadow-xs rounded-xl">
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-cyan-400">
                <span>💻</span>
                <span>Blok Kode Multi-Bahasa</span>
              </span>
            </div>

            <div>
              <label className="text-[10px] text-slate-400 block mb-1">
                Daftar Tab Bahasa (Pisahkan dengan tanda pipa "|")
              </label>
              <input
                type="text"
                value={element.subTitle || ""}
                onChange={(e) => handleChange("subTitle", e.target.value)}
                placeholder="TypeScript | Python | Go | cURL"
                className="w-full px-2.5 py-1.5 bg-slate-900 border border-slate-800 rounded-lg text-xs text-white"
              />
            </div>

            <div>
              <label className="text-[10px] text-slate-400 block mb-1">
                Pilih Bahasa Aktif:
              </label>
              <div className="flex flex-wrap gap-1 mt-1">
                {(element.subTitle || "TypeScript | Python | cURL")
                  .split("|")
                  .map((s) => s.trim())
                  .filter(Boolean)
                  .map((lang) => (
                    <button
                      key={lang}
                      type="button"
                      onClick={() => handleChange("value", lang)}
                      className={`px-2 py-1 rounded text-[11px] font-semibold border transition-all ${(element.value || "TypeScript") === lang
                        ? "bg-indigo-600 border-indigo-500 text-white shadow-sm"
                        : "bg-slate-900 border-slate-800 text-slate-400 hover:text-white"
                        }`}
                    >
                      {lang}
                    </button>
                  ))}
              </div>
            </div>

            <div>
              <label className="text-[10px] text-slate-400 block mb-1">
                Source Code
              </label>
              <textarea
                rows={5}
                value={element.content || ""}
                onChange={(e) => handleChange("content", e.target.value)}
                placeholder="Ketik atau paste kode di sini..."
                className="w-full px-2.5 py-1.5 bg-slate-900 border border-slate-800 rounded-lg text-xs text-indigo-200 font-mono"
              />
            </div>
          </div>
        )}

        {/* Pengaturan Khusus Radial Progress Ring */}
        {element.type === "radial-progress" && (
          <div className="space-y-3 p-3 bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 shadow-xs rounded-xl">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-semibold text-indigo-400 uppercase tracking-wider block">
                Pengaturan Cincin Progres KPI
              </span>
              <button
                type="button"
                onClick={() => {
                  soundEffects.playClick();
                  const presets = [25, 40, 50, 68, 75, 84, 92, 98, 100];
                  const rnd = presets[Math.floor(Math.random() * presets.length)];
                  handleChange("content", String(rnd));
                }}
                title="Acak persentase progres"
                className="px-2 py-0.5 rounded text-[10px] bg-indigo-500/15 hover:bg-indigo-500/25 border border-indigo-500/30 text-indigo-300 flex items-center gap-1 transition-colors"
              >
                <span>🎲</span>
                <span>Acak</span>
              </button>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="text-[10px] text-slate-400">Persentase Target</label>
                <span className="text-xs font-mono font-bold text-indigo-400">
                  {element.content || "78"}%
                </span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={parseInt(element.content || "78", 10) || 78}
                onChange={(e) => handleChange("content", e.target.value)}
                className="w-full accent-indigo-500 h-1.5 bg-slate-800 rounded-lg cursor-pointer"
              />
            </div>

            <div>
              <label className="text-[10px] text-slate-400 block mb-1">
                Label Keterangan Metrik
              </label>
              <input
                type="text"
                value={element.subTitle || ""}
                onChange={(e) => handleChange("subTitle", e.target.value)}
                placeholder="Contoh: Target Tahunan, Efisiensi Energi"
                className="w-full px-2.5 py-1.5 bg-slate-900 border border-slate-800 rounded-lg text-xs text-white"
              />
            </div>

            <div>
              <label className="text-[10px] text-slate-400 block mb-1">
                Warna Lingkaran Indikator
              </label>
              <div className="flex items-center gap-1.5">
                {[
                  "#6366f1",
                  "#38bdf8",
                  "#10b981",
                  "#f59e0b",
                  "#f43f5e",
                  "#a855f7",
                ].map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => handleChange("color", c)}
                    className={`w-6 h-6 rounded-full border transition-transform ${(element.color || "#6366f1") === c
                      ? "scale-110 border-white ring-2 ring-indigo-500/50"
                      : "border-transparent opacity-80 hover:opacity-100"
                      }`}
                    style={{ backgroundColor: c }}
                  />
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Pengaturan Khusus Avatar Stack */}
        {element.type === "avatar-stack" && (
          <div className="space-y-3 p-3 bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 shadow-xs rounded-xl">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-semibold text-indigo-400 uppercase tracking-wider block">
                Pengaturan Tumpukan Avatar Tim
              </span>
              <button
                type="button"
                onClick={() => {
                  soundEffects.playClick();
                  const presets = [
                    "Budi | Citra | Dani | Eka",
                    "Alex | Maya | Kevin | Sarah",
                    "Rian | Dina | Fauzan",
                    "Yoga | Putri | Reza | Nadia | Dimas",
                  ];
                  const rnd = presets[Math.floor(Math.random() * presets.length)];
                  handleChange("content", rnd);
                }}
                title="Acak nama anggota tim"
                className="px-2 py-0.5 rounded text-[10px] bg-indigo-500/15 hover:bg-indigo-500/25 border border-indigo-500/30 text-indigo-300 flex items-center gap-1 transition-colors"
              >
                <span>🎲</span>
                <span>Acak</span>
              </button>
            </div>

            <div>
              <label className="text-[10px] text-slate-400 block mb-1">
                Daftar Nama Anggota (Pisahkan dengan tanda pipa "|")
              </label>
              <input
                type="text"
                value={element.content || ""}
                onChange={(e) => handleChange("content", e.target.value)}
                placeholder="Alex | Maya | Budi | Sarah"
                className="w-full px-2.5 py-1.5 bg-slate-900 border border-slate-800 rounded-lg text-xs text-white"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-[10px] text-slate-400 block mb-1">
                  Badge Tambahan
                </label>
                <input
                  type="text"
                  value={element.value || "+5"}
                  onChange={(e) => handleChange("value", e.target.value)}
                  placeholder="+5"
                  className="w-full px-2.5 py-1.5 bg-slate-900 border border-slate-800 rounded-lg text-xs text-white font-mono"
                />
              </div>
              <div>
                <label className="text-[10px] text-slate-400 block mb-1">
                  Judul Kelompok
                </label>
                <input
                  type="text"
                  value={element.subTitle || ""}
                  onChange={(e) => handleChange("subTitle", e.target.value)}
                  placeholder="Tim Inti Produk"
                  className="w-full px-2.5 py-1.5 bg-slate-900 border border-slate-800 rounded-lg text-xs text-white"
                />
              </div>
            </div>
          </div>
        )}

        {/* Generic Figma-style explode for other compound UI-Kit components */}
        {onExplodeElement && isExplodable(element.type, element) && (
          <div className="space-y-1.5 p-3 bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 rounded-xl shadow-xs">
            <button
              type="button"
              onClick={() => {
                const replacements = explodeCompound(element);
                if (replacements) onExplodeElement(element.id, replacements);
              }}
              className="w-full py-2 px-3 rounded-lg bg-gradient-to-r from-indigo-500/10 via-purple-500/10 to-pink-500/10 hover:from-indigo-500/20 hover:via-purple-500/20 hover:to-pink-500/20 dark:from-indigo-600/20 dark:via-purple-600/20 dark:to-pink-600/20 dark:hover:from-indigo-600/30 dark:hover:via-purple-600/30 dark:hover:to-pink-600/30 border border-indigo-300 dark:border-indigo-500/40 text-indigo-700 dark:text-indigo-300 hover:text-indigo-900 dark:hover:text-white text-xs font-semibold flex items-center justify-center gap-2 transition-all shadow-xs"
            >
              <span>⚡</span>
              <span>Pecah Jadi Elemen Bebas (Figma Ungroup)</span>
            </button>
            <p className="text-[9px] text-slate-500 dark:text-slate-400 text-center leading-normal">
              Setiap teks, tombol, dan latar menjadi elemen terpisah dalam satu
              Group sehingga bisa diedit dan digeser sendiri-sendiri.
            </p>
          </div>
        )}
      </>
    );
  };
