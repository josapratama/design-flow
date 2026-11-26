import React from "react";
import * as Icons from "lucide-react";
import { DesignElement } from "../../types";
import { ComputedRendererStyle } from "./rendererUtils";

interface UIKitElementRendererProps {
  element: DesignElement;
  computed: ComputedRendererStyle;
}

function getElementBorderStyle(
  stroke: string | undefined,
  strokeWidth: number | undefined,
  borderDashStyle: string,
  defaultColor: string,
) {
  if (strokeWidth === 0) {
    return { border: "none" };
  }
  if (stroke) {
    return {
      borderColor: stroke,
      borderWidth: `${strokeWidth !== undefined ? strokeWidth : 1}px`,
      borderStyle: borderDashStyle as any,
    };
  }
  return {
    borderColor: defaultColor,
    borderWidth: "1px",
    borderStyle: "solid" as any,
  };
}

export const UIKitElementRenderer: React.FC<UIKitElementRendererProps> = ({
  element,
  computed,
}) => {
  const {
    type,
    content,
    fill,
    stroke,
    strokeWidth,
    borderRadius,
    fontSize,
    fontWeight,
    fontStyle,
    textDecoration,
    textTransform,
    color,
    letterSpacing,
    subTitle,
    iconName,
    placeholder,
    value,
    name,
  } = element;

  const { resolvedFontFamily, shadowClass, borderDashStyle, glassClass } =
    computed;

  const IconComponent =
    iconName && (Icons as any)[iconName]
      ? (Icons as any)[iconName]
      : (Icons as any)["Sparkles"];

  switch (type) {
    case "toggle": {
      const isActive = content !== "off";
      return (
        <div
          className={`w-full h-full rounded-full p-1 flex items-center cursor-pointer transition-colors duration-200 select-none ${shadowClass}`}
          style={{
            backgroundColor: isActive ? fill || "#6366f1" : "#334155",
          }}
        >
          <div
            className={`h-full aspect-square rounded-full bg-white shadow-md transition-transform duration-200 transform ${
              isActive ? "translate-x-[110%]" : "translate-x-0"
            }`}
          />
        </div>
      );
    }

    case "chart": {
      const chartMode = element.chartType || "bar";
      const data = element.chartData || [
        { label: "Q1", value: 45 },
        { label: "Q2", value: 78 },
        { label: "Q3", value: 55 },
        { label: "Q4", value: 92 },
      ];
      const maxValue = Math.max(...data.map((d) => d.value), 10);
      const primaryColor = fill || "#6366f1";
      const accentColor = color || "#38bdf8";

      return (
        <div
          className={`w-full h-full p-4 rounded-2xl flex flex-col justify-between border select-none ${shadowClass}`}
          style={{
            backgroundColor: "#0f172a",
            borderRadius: `${borderRadius !== undefined ? borderRadius : 16}px`,
            ...getElementBorderStyle(stroke, strokeWidth, borderDashStyle, "rgba(255,255,255,0.08)"),
          }}
        >
          <div className="flex items-center justify-between mb-2">
            <div>
              <div className="text-xs font-bold text-slate-100">
                {content || "Analisis Kinerja"}
              </div>
              <div className="text-[10px] text-slate-400">
                {subTitle || "Metrik evaluasi performa"}
              </div>
            </div>
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 font-mono font-semibold uppercase">
              {chartMode}
            </span>
          </div>

          <div className="flex-1 w-full relative min-h-0">
            {chartMode === "bar" && (
              <div className="w-full h-full flex items-end justify-around gap-2 pt-4 pb-5">
                {data.map((item, idx) => {
                  const heightPercent = Math.round(
                    (item.value / maxValue) * 78,
                  );
                  return (
                    <div
                      key={idx}
                      className="flex-1 flex flex-col items-center h-full justify-end group"
                    >
                      <span className="text-[10px] font-mono font-bold text-slate-300 mb-1">
                        {item.value}
                      </span>
                      <div
                        className="w-full rounded-t-md transition-all duration-300 hover:brightness-125"
                        style={{
                          height: `${heightPercent}%`,
                          background: `linear-gradient(to top, ${primaryColor}, ${accentColor})`,
                          minHeight: "4px",
                        }}
                      />
                      <span className="text-[10px] font-medium text-slate-400 mt-1 truncate">
                        {item.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            )}

            {chartMode === "line" && (
              <svg
                className="w-full h-full overflow-visible"
                viewBox="0 0 300 120"
                preserveAspectRatio="none"
              >
                <defs>
                  <linearGradient
                    id={`grad_${element.id}`}
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop
                      offset="0%"
                      stopColor={primaryColor}
                      stopOpacity="0.4"
                    />
                    <stop
                      offset="100%"
                      stopColor={primaryColor}
                      stopOpacity="0.0"
                    />
                  </linearGradient>
                </defs>
                <line
                  x1="0"
                  y1="30"
                  x2="300"
                  y2="30"
                  stroke="rgba(255,255,255,0.06)"
                  strokeDasharray="3 3"
                />
                <line
                  x1="0"
                  y1="70"
                  x2="300"
                  y2="70"
                  stroke="rgba(255,255,255,0.06)"
                  strokeDasharray="3 3"
                />
                <line
                  x1="0"
                  y1="110"
                  x2="300"
                  y2="110"
                  stroke="rgba(255,255,255,0.1)"
                />
                {(() => {
                  const points = data.map((d, i) => {
                    const x = (i / (data.length - 1 || 1)) * 280 + 10;
                    const y = 110 - (d.value / maxValue) * 85;
                    return { x, y, label: d.label, val: d.value };
                  });
                  const polylinePoints = points
                    .map((p) => `${p.x},${p.y}`)
                    .join(" ");
                  const areaPoints =
                    `${points[0]?.x || 0},110 ` +
                    polylinePoints +
                    ` ${points[points.length - 1]?.x || 300},110`;
                  return (
                    <>
                      <polygon
                        points={areaPoints}
                        fill={`url(#grad_${element.id})`}
                      />
                      <polyline
                        points={polylinePoints}
                        fill="none"
                        stroke={primaryColor}
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      {points.map((p, idx) => (
                        <g key={idx}>
                          <circle
                            cx={p.x}
                            cy={p.y}
                            r="4"
                            fill="#ffffff"
                            stroke={primaryColor}
                            strokeWidth="2"
                          />
                          <text
                            x={p.x}
                            y={p.y - 7}
                            fill="#94a3b8"
                            fontSize="9"
                            textAnchor="middle"
                            fontFamily="monospace"
                          >
                            {p.val}
                          </text>
                        </g>
                      ))}
                    </>
                  );
                })()}
              </svg>
            )}

            {chartMode === "donut" &&
              (() => {
                const palette = [
                  primaryColor,
                  accentColor,
                  "#10b981",
                  "#f59e0b",
                  "#f43f5e",
                  "#a78bfa",
                ];
                const total = data.reduce((s, d) => s + (d.value || 0), 0) || 1;
                // circumference of the circle path (r = 15.9155 → c ≈ 100)
                const C = 100;
                // Build arc segments with cumulative offset
                let cumulativePct = 0;
                const segments = data.slice(0, 6).map((item, idx) => {
                  const pct = (item.value / total) * C;
                  const offset = cumulativePct;
                  cumulativePct += pct;
                  return {
                    label: item.label,
                    value: item.value,
                    pct,
                    offset,
                    color: palette[idx % palette.length],
                  };
                });
                return (
                  <div className="w-full h-full flex items-center justify-center gap-4 px-2">
                    <svg
                      className="w-20 h-20 shrink-0 -rotate-90"
                      viewBox="0 0 36 36"
                    >
                      {/* Track ring */}
                      <path
                        strokeWidth="4"
                        stroke="#1e293b"
                        fill="none"
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      />
                      {/* One arc per data item */}
                      {segments.map((seg, idx) => (
                        <path
                          key={idx}
                          strokeWidth="4.2"
                          strokeDasharray={`${seg.pct.toFixed(2)} ${(C - seg.pct).toFixed(2)}`}
                          strokeDashoffset={`${-seg.offset}`}
                          strokeLinecap="round"
                          stroke={seg.color}
                          fill="none"
                          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                        />
                      ))}
                    </svg>
                    <div className="space-y-1 text-xs overflow-hidden">
                      {segments.map((seg, idx) => (
                        <div
                          key={idx}
                          className="flex items-center gap-1.5 min-w-0"
                        >
                          <span
                            className="w-2 h-2 rounded-full shrink-0"
                            style={{ backgroundColor: seg.color }}
                          />
                          <span className="text-slate-300 font-medium text-[10px] truncate">
                            {seg.label}
                          </span>
                          <span className="text-slate-400 font-mono text-[9px] ml-auto shrink-0">
                            {((seg.value / total) * 100).toFixed(1)}%
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })()}
          </div>
        </div>
      );
    }

    case "table": {
      const defaultTableText = `Indikator | Target | Realisasi | Status\nAkurasi Model | 95.0% | 99.4% | Tercapai\nLatensi Inferensi | < 20ms | 11.8ms | Optimal\nThroughput | 2.0x | 3.4x | Melampaui`;
      const tableRaw = content || defaultTableText;
      const rows = tableRaw
        .split("\n")
        .map((r) => r.trim())
        .filter((r) => r.length > 0)
        .map((r) => r.split("|").map((c) => c.trim()));

      const headerRow = rows[0] || [];
      const bodyRows = rows.slice(1);

      return (
        <div
          className={`w-full h-full overflow-hidden select-none border transition-all flex flex-col ${glassClass} ${shadowClass}`}
          style={{
            backgroundColor: fill || "#0f172a",
            border: stroke
              ? `${strokeWidth || 1}px ${borderDashStyle} ${stroke}`
              : "1px solid rgba(255,255,255,0.08)",
            borderRadius: `${borderRadius !== undefined ? borderRadius : 14}px`,
            color: color || "#f8fafc",
          }}
        >
          <div className="w-full h-full overflow-auto">
            <table
              className="w-full h-full border-collapse text-left"
              style={{ fontSize: fontSize ? `${fontSize}px` : "12px" }}
            >
              {headerRow.length > 0 && (
                <thead>
                  <tr className="bg-indigo-950/40 border-b border-white/10">
                    {headerRow.map((col, idx) => (
                      <th
                        key={idx}
                        className="px-3.5 py-2.5 font-bold tracking-wider uppercase text-[10px] text-indigo-300 border-r border-white/5 last:border-r-0"
                      >
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
              )}
              <tbody>
                {bodyRows.map((row, rIdx) => (
                  <tr
                    key={rIdx}
                    className={`border-b border-white/5 last:border-b-0 ${
                      rIdx % 2 === 1 ? "bg-white/[0.02]" : "bg-transparent"
                    } hover:bg-white/[0.04] transition-colors`}
                  >
                    {row.map((cell, cIdx) => (
                      <td
                        key={cIdx}
                        className="px-3.5 py-2.5 border-r border-white/5 last:border-r-0 text-slate-300"
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      );
    }

    case "button":
      return (
        <div
          className={`w-full h-full flex items-center justify-center font-medium transition-all select-none cursor-pointer ${shadowClass}`}
          style={{
            fontFamily: resolvedFontFamily,
            background: fill || "#6366f1",
            border: stroke
              ? `${strokeWidth || 1}px ${borderDashStyle} ${stroke}`
              : "none",
            borderRadius: `${borderRadius !== undefined ? borderRadius : 12}px`,
            color: color || "#ffffff",
            fontSize: `${fontSize || 16}px`,
            fontWeight: fontWeight === "bold" ? 700 : 600,
            fontStyle: fontStyle || undefined,
            textDecoration: textDecoration || undefined,
            textTransform: textTransform || undefined,
            letterSpacing:
              letterSpacing !== undefined ? `${letterSpacing}px` : undefined,
          }}
        >
          {IconComponent && <IconComponent className="w-4 h-4 mr-2" />}
          <span>{content || "Tombol Aksi"}</span>
        </div>
      );

    case "input":
      return (
        <div
          className={`w-full h-full flex items-center px-4 bg-slate-900/90 border select-none ${shadowClass}`}
          style={{
            borderRadius: `${borderRadius !== undefined ? borderRadius : 12}px`,
            ...getElementBorderStyle(stroke, strokeWidth, borderDashStyle, "#334155"),
          }}
        >
          {IconComponent && (
            <IconComponent className="w-4 h-4 text-slate-400 mr-2 shrink-0" />
          )}
          <span className="text-sm text-slate-400 truncate">
            {placeholder || "Ketik sesuatu..."}
          </span>
        </div>
      );

    case "metric-card":
      return (
        <div
          className={`w-full h-full p-6 flex flex-col justify-between border select-none ${shadowClass}`}
          style={{
            background: fill || "#1e293b",
            borderRadius: `${borderRadius !== undefined ? borderRadius : 18}px`,
            ...getElementBorderStyle(stroke, strokeWidth, borderDashStyle, "#334155"),
          }}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              {subTitle || "Metrik Utama"}
            </span>
            {IconComponent && (
              <IconComponent className="w-5 h-5 text-indigo-400" />
            )}
          </div>
          <div
            className="text-4xl font-extrabold tracking-tight"
            style={{ color: color || "#818cf8" }}
          >
            {content || "0"}
          </div>
          {/* Trend badge: badgeText = display text, value = 'up'|'down'|'neutral' */}
          {element.badgeText ? (
            <div
              className="text-xs font-medium flex items-center gap-1"
              style={{
                color:
                  element.value === "down"
                    ? "#f43f5e"
                    : element.value === "neutral"
                      ? "#94a3b8"
                      : "#10b981",
              }}
            >
              <span>{element.badgeText}</span>
            </div>
          ) : (
            <div className="text-xs text-slate-600 italic">
              Tambahkan tren di panel properti
            </div>
          )}
        </div>
      );

    case "navbar": {
      const brand = subTitle || "App Branding";
      const navLinks = (
        content && content.trim() ? content : "Home, Fitur, Harga"
      )
        .split(/[,|]/)
        .map((s) => s.trim())
        .filter(Boolean);
      const cta = value !== undefined ? value : "Masuk";
      return (
        <div
          className="w-full h-full px-6 flex items-center justify-between border-b select-none transition-all"
          style={{
            background: fill || "#0f172a",
            borderColor: stroke || "#1e293b",
            borderWidth: stroke ? `${strokeWidth || 1}px` : undefined,
            borderRadius: `${borderRadius || 0}px`,
          }}
        >
          <div className="flex items-center space-x-2 font-bold text-base">
            <div className="w-6 h-6 rounded-lg bg-indigo-600 flex items-center justify-center text-white text-xs shrink-0 shadow-sm">
              ⚡
            </div>
            <span
              className="truncate"
              style={{
                color: color || "#818cf8",
                fontSize: `${fontSize || 15}px`,
              }}
            >
              {brand}
            </span>
          </div>
          <div className="flex items-center space-x-4 text-xs text-slate-300">
            {navLinks.map((item, idx) => (
              <span
                key={idx}
                className="hover:text-white transition-colors cursor-pointer truncate"
              >
                {item}
              </span>
            ))}
            {cta && (
              <span className="px-3 py-1 rounded-md bg-indigo-600 text-white font-medium shadow-sm shrink-0">
                {cta}
              </span>
            )}
          </div>
        </div>
      );
    }

    case "bottom-nav": {
      const items = (
        content && content.trim() ? content : "Beranda, Eksplor, Dompet, Profil"
      )
        .split(/[,|]/)
        .map((s) => s.trim())
        .filter(Boolean);
      const defaultIcons = [
        Icons.Home,
        Icons.Compass,
        Icons.CreditCard,
        Icons.User,
        Icons.Bell,
        Icons.Settings,
        Icons.Bookmark,
      ];
      return (
        <div
          className="w-full h-full px-4 flex items-center justify-around border-t select-none transition-all"
          style={{
            background: fill || "#0f172a",
            borderColor: stroke || "#1e293b",
            borderWidth: stroke ? `${strokeWidth || 1}px` : undefined,
            borderRadius: `${borderRadius || 0}px`,
          }}
        >
          {items.map((label, idx) => {
            const Icon =
              defaultIcons[idx % defaultIcons.length] || Icons.Circle;
            const isActive = idx === 0;
            return (
              <div
                key={idx}
                className={`flex flex-col items-center gap-1 ${
                  isActive
                    ? "text-indigo-400"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-[10px] font-medium truncate max-w-[60px]">
                  {label}
                </span>
              </div>
            );
          })}
        </div>
      );
    }

    case "rating": {
      const numScore = parseFloat(content || "4.9") || 4.9;
      const score = content || "4.9";
      const label = subTitle || "(2.5k ulasan)";
      return (
        <div
          className={`w-full h-full p-3.5 flex items-center gap-3 border select-none transition-all duration-150 ${glassClass} ${shadowClass}`}
          style={{
            background: fill || "#0f172a",
            borderRadius: `${borderRadius !== undefined ? borderRadius : 14}px`,
            ...getElementBorderStyle(stroke, strokeWidth, borderDashStyle, "#334155"),
          }}
        >
          <div className="flex items-center gap-1 text-amber-400 shrink-0">
            {[1, 2, 3, 4, 5].map((i) => {
              const filled = i <= Math.round(numScore);
              return (
                <Icons.Star
                  key={i}
                  className={`w-4 h-4 transition-transform active:scale-125 ${
                    filled ? "fill-amber-400 text-amber-400" : "fill-slate-800 text-slate-600"
                  }`}
                />
              );
            })}
          </div>
          <div className="flex items-baseline gap-1.5 min-w-0">
            <span className="text-sm font-bold text-white font-mono">
              {score}
            </span>
            <span className="text-xs text-slate-400 truncate">{label}</span>
          </div>
        </div>
      );
    }

    case "breadcrumb": {
      const crumbs = (content || "Home / Dashboard / Analisis Data")
        .split("/")
        .map((c) => c.trim())
        .filter(Boolean);
      return (
        <div
          className={`w-full h-full px-4 py-2 flex items-center gap-2 text-xs select-none border ${glassClass} ${shadowClass}`}
          style={{
            background: fill || "#0f172a",
            borderRadius: `${borderRadius !== undefined ? borderRadius : 10}px`,
            color: color || "#94a3b8",
            ...getElementBorderStyle(stroke, strokeWidth, borderDashStyle, "#1e293b"),
          }}
        >
          <Icons.Home className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
          {crumbs.map((crumb, idx) => (
            <React.Fragment key={idx}>
              <Icons.ChevronRight className="w-3 h-3 text-slate-600 shrink-0" />
              <span
                className={`truncate ${idx === crumbs.length - 1 ? "text-indigo-400 font-semibold" : "text-slate-400"}`}
              >
                {crumb}
              </span>
            </React.Fragment>
          ))}
        </div>
      );
    }

    case "alert-box": {
      const isSuccess =
        element.variant === "success" || (stroke && stroke.includes("#10b981"));
      const isDanger =
        element.variant === "danger" || (stroke && stroke.includes("#ef4444"));
      const isWarning =
        element.variant === "warning" || (stroke && stroke.includes("#f59e0b"));

      const AlertIcon = isSuccess
        ? Icons.CheckCircle2
        : isDanger
          ? Icons.AlertCircle
          : isWarning
            ? Icons.AlertTriangle
            : Icons.Info;

      const accentColor = isSuccess
        ? "#10b981"
        : isDanger
          ? "#f43f5e"
          : isWarning
            ? "#f59e0b"
            : color || "#38bdf8";

      return (
        <div
          className={`w-full h-full p-4 flex items-start gap-3 border select-none ${glassClass} ${shadowClass}`}
          style={{
            background: fill || "#0f172a",
            borderRadius: `${borderRadius !== undefined ? borderRadius : 14}px`,
            ...getElementBorderStyle(stroke, strokeWidth, borderDashStyle, `${accentColor}55`),
          }}
        >
          <div
            className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0"
            style={{ backgroundColor: `${accentColor}20`, color: accentColor }}
          >
            <AlertIcon className="w-4 h-4" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-xs font-bold text-white mb-0.5">
              {subTitle || "Pemberitahuan Sistem"}
            </div>
            <div className="text-[11px] text-slate-300 leading-snug">
              {content ||
                "Pesan konfirmasi atau instruksi peringatan penting untuk pengguna."}
            </div>
          </div>
        </div>
      );
    }

    case "accordion-item": {
      const isOpen = value !== "closed";
      return (
        <div
          className={`w-full h-full p-4 flex flex-col ${
            isOpen ? "justify-between" : "justify-center"
          } border select-none transition-all duration-200 ${glassClass} ${shadowClass}`}
          style={{
            background: fill || "#1e293b",
            borderRadius: `${borderRadius !== undefined ? borderRadius : 14}px`,
            ...getElementBorderStyle(stroke, strokeWidth, borderDashStyle, "#334155"),
          }}
        >
          <div className="flex items-center justify-between gap-3">
            <div className="text-xs font-semibold text-slate-100 truncate">
              {subTitle || "Pertanyaan yang Sering Diajukan (FAQ)"}
            </div>
            <Icons.ChevronDown
              className={`w-4 h-4 text-indigo-400 shrink-0 transition-transform duration-200 ${
                isOpen ? "rotate-0" : "-rotate-90"
              }`}
            />
          </div>
          {isOpen && (
            <div className="text-[11px] text-slate-300 pt-2 border-t border-slate-700/60 leading-relaxed animate-in fade-in duration-150">
              {content ||
                "Jawaban lengkap dan penjelasan rinci mengenai topik terkait disajikan di sini secara terstruktur."}
            </div>
          )}
        </div>
      );
    }

    case "progress-bar": {
      const pct = Math.min(
        100,
        Math.max(0, parseInt(content || "75", 10) || 75),
      );
      const barFill =
        fill || "linear-gradient(90deg, #4f46e5 0%, #06b6d4 100%)";
      return (
        <div
          className={`w-full h-full p-4 flex flex-col justify-center border select-none ${glassClass} ${shadowClass}`}
          style={{
            background: "#0f172a",
            borderRadius: `${borderRadius !== undefined ? borderRadius : 14}px`,
            ...getElementBorderStyle(stroke, strokeWidth, borderDashStyle, "#334155"),
          }}
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-medium text-slate-300 truncate">
              {subTitle || "Proses Pencapaian"}
            </span>
            <span className="text-xs font-bold text-indigo-400 font-mono">
              {pct}%
            </span>
          </div>
          <div className="w-full h-2.5 bg-slate-800 rounded-full overflow-hidden p-0.5">
            <div
              className="h-full rounded-full transition-all duration-500 shadow-sm"
              style={{ width: `${pct}%`, background: barFill }}
            />
          </div>
        </div>
      );
    }

    case "pricing-card":
      return (
        <div
          className={`w-full h-full p-5 flex flex-col justify-between border select-none relative overflow-hidden ${glassClass} ${shadowClass}`}
          style={{
            background:
              fill || "linear-gradient(135deg, #0f172a 0%, #1e1b4b 100%)",
            borderRadius: `${borderRadius !== undefined ? borderRadius : 18}px`,
            ...getElementBorderStyle(stroke, strokeWidth, borderDashStyle, "#4f46e5"),
          }}
        >
          <div>
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-400">
                {subTitle || "Paket Profesional"}
              </span>
              <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/40">
                POPULER
              </span>
            </div>
            <div className="flex items-baseline gap-1 my-2">
              <span className="text-2xl font-black text-white">
                {content || "Rp 99.000"}
              </span>
              <span className="text-[10px] text-slate-400">/ bulan</span>
            </div>
            <div className="space-y-1.5 pt-2 border-t border-slate-800/80 text-[11px] text-slate-300">
              <div className="flex items-center gap-2">
                <Icons.Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>Semua Fitur Presenter & AI</span>
              </div>
              <div className="flex items-center gap-2">
                <Icons.Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>Kolaborasi Tim Tanpa Batas</span>
              </div>
              <div className="flex items-center gap-2">
                <Icons.Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>Ekspor PPTX, PDF & Video HD</span>
              </div>
            </div>
          </div>
          <div className="mt-3 w-full py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs text-center shadow-md">
            Mulai Uji Coba Gratis →
          </div>
        </div>
      );

    case "timeline-item":
      return (
        <div
          className={`w-full h-full p-4 flex gap-3 border select-none ${glassClass} ${shadowClass}`}
          style={{
            background: fill || "#0f172a",
            borderRadius: `${borderRadius !== undefined ? borderRadius : 14}px`,
            ...getElementBorderStyle(stroke, strokeWidth, borderDashStyle, "#334155"),
          }}
        >
          <div className="flex flex-col items-center">
            <div className="w-3.5 h-3.5 rounded-full bg-indigo-500 ring-4 ring-indigo-500/20 shrink-0" />
            <div className="w-0.5 flex-1 bg-slate-800 my-1" />
          </div>
          <div className="flex-1 min-w-0">
            <span className="text-[10px] font-mono text-indigo-400 font-semibold block mb-0.5">
              {subTitle || "Fase 01 • Q1 2026"}
            </span>
            <div className="text-xs font-bold text-white mb-1 truncate">
              {name || "Milestone Peluncuran Arsitektur"}
            </div>
            <div className="text-[11px] text-slate-400 leading-snug line-clamp-2">
              {content ||
                "Penyelesaian integrasi pipeline analitik dan pengujian stres performa beban tinggi."}
            </div>
          </div>
        </div>
      );

    case "chat-bubble": {
      const isRight =
        element.variant === "secondary" || element.textAlign === "right";
      return (
        <div
          className={`w-full h-full p-3 flex gap-2.5 items-end select-none ${isRight ? "flex-row-reverse" : "flex-row"}`}
        >
          <div className="w-7 h-7 rounded-full bg-indigo-600/80 flex items-center justify-center text-white text-[10px] font-bold shrink-0 shadow">
            {isRight ? "Saya" : "AI"}
          </div>
          <div
            className={`max-w-[85%] p-3 rounded-2xl text-xs select-none border ${shadowClass}`}
            style={{
              background: isRight ? fill || "#4f46e5" : fill || "#1e293b",
              color: color || "#f8fafc",
              borderBottomRightRadius: isRight ? "4px" : undefined,
              borderBottomLeftRadius: !isRight ? "4px" : undefined,
              ...getElementBorderStyle(stroke, strokeWidth, borderDashStyle, isRight ? "#6366f1" : "#334155"),
            }}
          >
            <div className="leading-relaxed whitespace-pre-wrap">
              {content ||
                "Halo! Bagaimana progres presentasi naskah skripsi Anda hari ini?"}
            </div>
            <div className="flex items-center justify-end gap-1 mt-1 text-[9px] text-slate-400">
              <span>{subTitle || "10:42"}</span>
              {isRight && (
                <Icons.CheckCheck className="w-3 h-3 text-cyan-300" />
              )}
            </div>
          </div>
        </div>
      );
    }

    case "code-snippet":
      return (
        <div
          className={`w-full h-full flex flex-col bg-slate-950 border select-none overflow-hidden font-mono ${shadowClass}`}
          style={{
            borderRadius: `${borderRadius !== undefined ? borderRadius : 14}px`,
            ...getElementBorderStyle(stroke, strokeWidth, borderDashStyle, "#334155"),
          }}
        >
          <div className="px-3 py-2 bg-slate-900 border-b border-slate-800 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
              <div className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
            </div>
            <span className="text-[10px] text-slate-400 font-sans truncate">
              {subTitle || "inference_model.ts"}
            </span>
            <Icons.Code2 className="w-3.5 h-3.5 text-slate-500" />
          </div>
          <div className="p-3 text-[11px] leading-relaxed overflow-hidden text-slate-300">
            {content ||
              `// Pipeline Transformasi Data
async function processPipeline(input: Tensor) {
  const model = await loadNeuralWeights();
  return model.predict(input.normalize());
}`}
          </div>
        </div>
      );

    case "testimonial-card":
      return (
        <div
          className={`w-full h-full p-5 flex flex-col justify-between border select-none relative ${glassClass} ${shadowClass}`}
          style={{
            background: fill || "#1e293b",
            borderRadius: `${borderRadius !== undefined ? borderRadius : 16}px`,
            ...getElementBorderStyle(stroke, strokeWidth, borderDashStyle, "#334155"),
          }}
        >
          <div className="flex items-center justify-between mb-2">
            <Icons.Quote className="w-6 h-6 text-indigo-400/60" />
            <div className="flex items-center gap-0.5 text-amber-400">
              {[1, 2, 3, 4, 5].map((i) => (
                <Icons.Star key={i} className="w-3 h-3 fill-amber-400" />
              ))}
            </div>
          </div>
          <div className="text-xs text-slate-200 italic leading-relaxed line-clamp-3">
            "
            {content ||
              "Platform ini mengubah efisiensi pembuatan slide dan prototipe kami menjadi 5x lebih cepat dengan hasil yang memukau."}
            "
          </div>
          <div className="flex items-center gap-2.5 pt-3 border-t border-slate-800/80 mt-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-500 to-cyan-400 flex items-center justify-center text-white text-xs font-bold shrink-0">
              {name ? name.slice(0, 2).toUpperCase() : "DR"}
            </div>
            <div className="min-w-0">
              <div className="text-xs font-bold text-white truncate">
                {name || "Dr. Hendra Kurniawan"}
              </div>
              <div className="text-[10px] text-slate-400 truncate">
                {subTitle || "Dosen Pembimbing & Peneliti"}
              </div>
            </div>
          </div>
        </div>
      );

    case "slider": {
      const val = Math.min(100, Math.max(0, parseInt(content || "65", 10) || 65));
      const minLabel = value && value.includes("-") ? value.split("-")[0]?.trim() || "0" : "0%";
      const maxLabel = value && value.includes("-") ? value.split("-")[1]?.trim() || "100" : "100%";
      return (
        <div
          className={`w-full h-full p-3.5 flex flex-col justify-center border select-none ${glassClass} ${shadowClass}`}
          style={{
            background: fill || "#0f172a",
            borderRadius: `${borderRadius !== undefined ? borderRadius : 14}px`,
            ...getElementBorderStyle(stroke, strokeWidth, borderDashStyle, "#334155"),
          }}
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-200 truncate">
              {subTitle || "Kapasitas Server"}
            </span>
            <span className="text-xs font-bold text-indigo-400 font-mono px-2 py-0.5 rounded-md bg-indigo-500/15 border border-indigo-500/30">
              {val}%
            </span>
          </div>
          <div className="relative w-full h-3 bg-slate-800 rounded-full flex items-center p-0.5">
            <div
              className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400 transition-all shadow-sm"
              style={{ width: `${val}%` }}
            />
            <div
              className="absolute w-5 h-5 rounded-full bg-white shadow-lg border-2 border-indigo-600 cursor-grab active:cursor-grabbing transform -translate-x-1/2 flex items-center justify-center transition-all hover:scale-110"
              style={{ left: `${val}%` }}
            >
              <div className="w-1.5 h-1.5 rounded-full bg-indigo-600" />
            </div>
          </div>
          <div className="flex justify-between items-center mt-1 text-[10px] text-slate-400 font-mono">
            <span>{minLabel}</span>
            <span>{maxLabel}</span>
          </div>
        </div>
      );
    }

    case "segmented-control": {
      const options = (content || "Bulanan | Tahunan (-20%) | Seumur Hidup")
        .split("|")
        .map((s) => s.trim())
        .filter(Boolean);
      const activeOption = value || options[1] || options[0];
      return (
        <div
          className={`w-full h-full p-1.5 flex items-center gap-1 border select-none ${glassClass} ${shadowClass}`}
          style={{
            background: fill || "#0f172a",
            borderRadius: `${borderRadius !== undefined ? borderRadius : 14}px`,
            ...getElementBorderStyle(stroke, strokeWidth, borderDashStyle, "#334155"),
          }}
        >
          {options.map((opt, idx) => {
            const isActive = opt === activeOption;
            return (
              <div
                key={idx}
                className={`flex-1 h-full flex items-center justify-center text-center px-2 py-1 rounded-xl text-xs font-semibold transition-all cursor-pointer truncate ${
                  isActive
                    ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/30"
                    : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/60"
                }`}
              >
                <span className="truncate">{opt}</span>
              </div>
            );
          })}
        </div>
      );
    }

    case "poll-card": {
      const question = subTitle || "Metode pembayaran utama?";
      const pollItems = (content || "QRIS & E-Wallet (68%) | Transfer Bank (22%) | Kartu Kredit (10%)")
        .split("|")
        .map((item) => {
          const m = item.match(/(.+?)\s*\((\d+)%\)/);
          return m
            ? { label: m[1].trim(), pct: parseInt(m[2], 10) }
            : { label: item.trim(), pct: 33 };
        });
      const totalVotes = value || "1.248 responden";
      return (
        <div
          className={`w-full h-full p-4 flex flex-col justify-between border select-none ${glassClass} ${shadowClass}`}
          style={{
            background: fill || "#0f172a",
            borderRadius: `${borderRadius !== undefined ? borderRadius : 16}px`,
            ...getElementBorderStyle(stroke, strokeWidth, borderDashStyle, "#334155"),
          }}
        >
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="text-xs font-bold text-white truncate flex items-center gap-1.5">
              <Icons.BarChart2 className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
              <span>{question}</span>
            </span>
            <span className="text-[10px] text-slate-400 shrink-0">{totalVotes}</span>
          </div>
          <div className="space-y-2 flex-1 flex flex-col justify-center">
            {pollItems.map((p, idx) => (
              <div
                key={idx}
                className="relative w-full overflow-hidden rounded-xl bg-slate-800/80 p-2 flex items-center justify-between text-xs"
              >
                <div
                  className="absolute left-0 top-0 bottom-0 bg-gradient-to-r from-indigo-600/30 to-indigo-500/20 rounded-xl transition-all"
                  style={{ width: `${p.pct}%` }}
                />
                <span className="relative z-10 text-slate-200 font-medium truncate flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
                  <span>{p.label}</span>
                </span>
                <span className="relative z-10 text-indigo-400 font-bold font-mono text-[11px]">
                  {p.pct}%
                </span>
              </div>
            ))}
          </div>
        </div>
      );
    }

    case "kpi-gauge": {
      const score = Math.min(100, Math.max(0, parseInt(content || "92", 10) || 92));
      const titleText = subTitle || "Skor Performa Sistem";
      const statusText = value || "Sangat Prima";
      const radius = 38;
      const circumference = Math.PI * radius;
      const strokeDashoffset = circumference - (score / 100) * circumference;

      return (
        <div
          className={`w-full h-full p-4 flex flex-col items-center justify-between border select-none text-center ${glassClass} ${shadowClass}`}
          style={{
            background: fill || "#0f172a",
            borderRadius: `${borderRadius !== undefined ? borderRadius : 16}px`,
            ...getElementBorderStyle(stroke, strokeWidth, borderDashStyle, "#334155"),
          }}
        >
          <div className="text-xs font-bold text-white truncate w-full">
            {titleText}
          </div>
          <div className="relative flex flex-col items-center justify-center my-1">
            <svg width="120" height="70" viewBox="0 0 100 60" className="overflow-visible">
              <path
                d="M 10 50 A 40 40 0 0 1 90 50"
                fill="none"
                stroke="#1e293b"
                strokeWidth="10"
                strokeLinecap="round"
              />
              <path
                d="M 10 50 A 40 40 0 0 1 90 50"
                fill="none"
                stroke="url(#kpiGradient)"
                strokeWidth="10"
                strokeLinecap="round"
                strokeDasharray={`${circumference} ${circumference}`}
                strokeDashoffset={strokeDashoffset}
                className="transition-all duration-700"
              />
              <defs>
                <linearGradient id="kpiGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#4f46e5" />
                  <stop offset="100%" stopColor="#06b6d4" />
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute bottom-0 flex flex-col items-center leading-none">
              <span className="text-xl font-black text-white font-mono tracking-tight">
                {score}%
              </span>
            </div>
          </div>
          <div className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
            {statusText}
          </div>
        </div>
      );
    }

    case "credit-card": {
      const cardNumber = content || "•••• •••• •••• 5892";
      const holder = subTitle || "ALEXANDER PRATAMA";
      const expiry = value || "09/29";
      return (
        <div
          className={`w-full h-full p-5 flex flex-col justify-between border select-none relative overflow-hidden ${glassClass} ${shadowClass}`}
          style={{
            background:
              fill ||
              "linear-gradient(135deg, #1e1b4b 0%, #312e81 50%, #4338ca 100%)",
            borderRadius: `${borderRadius !== undefined ? borderRadius : 18}px`,
            ...getElementBorderStyle(stroke, strokeWidth, borderDashStyle, "#4338ca80"),
          }}
        >
          <div className="absolute -top-12 -right-12 w-36 h-36 bg-cyan-400/10 rounded-full blur-2xl pointer-events-none" />
          <div className="flex items-center justify-between">
            <div className="w-10 h-7 rounded-md bg-gradient-to-tr from-amber-400 via-amber-300 to-amber-500 p-1 flex items-center justify-center shadow-sm">
              <div className="w-full h-full border border-amber-600/40 rounded-sm grid grid-cols-2 grid-rows-2" />
            </div>
            <Icons.Wifi className="w-5 h-5 text-slate-300/80 rotate-90" />
          </div>
          <div className="font-mono text-base tracking-widest text-white font-bold drop-shadow-sm select-all">
            {cardNumber}
          </div>
          <div className="flex items-end justify-between">
            <div>
              <div className="text-[9px] text-indigo-200/70 uppercase tracking-wider">
                Pemilik Kartu
              </div>
              <div className="text-xs font-semibold text-white tracking-wide truncate max-w-[140px]">
                {holder}
              </div>
            </div>
            <div>
              <div className="text-[9px] text-indigo-200/70 uppercase tracking-wider">
                Berlaku
              </div>
              <div className="text-xs font-mono font-bold text-white">{expiry}</div>
            </div>
            <div className="flex -space-x-2 shrink-0">
              <div className="w-5 h-5 rounded-full bg-rose-500/90" />
              <div className="w-5 h-5 rounded-full bg-amber-400/90" />
            </div>
          </div>
        </div>
      );
    }

    case "audio-player": {
      const trackTitle = subTitle || "DesignFlow Podcast #12";
      const timeStr = value || "02:18 / 05:40";
      return (
        <div
          className={`w-full h-full px-4 py-3 flex items-center gap-3 border select-none ${glassClass} ${shadowClass}`}
          style={{
            background: fill || "#0f172a",
            borderRadius: `${borderRadius !== undefined ? borderRadius : 16}px`,
            ...getElementBorderStyle(stroke, strokeWidth, borderDashStyle, "#334155"),
          }}
        >
          <div className="w-10 h-10 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white flex items-center justify-center shrink-0 shadow-lg shadow-indigo-600/30 transition-transform active:scale-95 cursor-pointer">
            <Icons.Play className="w-4 h-4 fill-current ml-0.5" />
          </div>
          <div className="flex-1 min-w-0 flex flex-col justify-center">
            <div className="flex items-center justify-between gap-2 mb-1">
              <span className="text-xs font-bold text-white truncate">{trackTitle}</span>
              <span className="text-[10px] font-mono text-indigo-400 shrink-0">
                {timeStr}
              </span>
            </div>
            <div className="flex items-center gap-1 h-3.5">
              {[40, 70, 90, 60, 30, 80, 100, 60, 40, 85, 75, 45, 95, 50, 30, 70, 85, 55, 35].map(
                (h, i) => (
                  <div
                    key={i}
                    className={`flex-1 rounded-full transition-all ${
                      i < 8 ? "bg-indigo-500" : "bg-slate-700"
                    }`}
                    style={{ height: `${h}%` }}
                  />
                ),
              )}
            </div>
          </div>
          <Icons.Volume2 className="w-4 h-4 text-slate-400 shrink-0" />
        </div>
      );
    }

    case "toast-notification": {
      const titleText = subTitle || "Pembaruan Tersimpan";
      const descText = content || "Semua perubahan desain telah disinkronkan.";
      const timeBadge = value || "Baru saja";
      return (
        <div
          className={`w-full h-full p-3.5 flex items-start gap-3 border select-none ${glassClass} ${shadowClass}`}
          style={{
            background: fill || "#0f172a",
            borderRadius: `${borderRadius !== undefined ? borderRadius : 14}px`,
            ...getElementBorderStyle(stroke, strokeWidth, borderDashStyle, "#334155"),
          }}
        >
          <div className="w-8 h-8 rounded-xl bg-indigo-500/15 border border-indigo-500/30 text-indigo-400 flex items-center justify-center shrink-0">
            <Icons.Bell className="w-4 h-4" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between gap-1 mb-0.5">
              <span className="text-xs font-bold text-white truncate">{titleText}</span>
              <span className="text-[9px] text-slate-400 shrink-0 font-medium">
                {timeBadge}
              </span>
            </div>
            <div className="text-[11px] text-slate-300 leading-snug truncate">
              {descText}
            </div>
          </div>
          <div className="text-slate-400 hover:text-white shrink-0 p-0.5 cursor-pointer">
            <Icons.X className="w-3.5 h-3.5" />
          </div>
        </div>
      );
    }

    case "browser-mockup": {
      const urlText = content || "https://designflow.app/dashboard";
      return (
        <div
          className={`w-full h-full flex flex-col border select-none overflow-hidden ${glassClass} ${shadowClass}`}
          style={{
            background: fill || "#0f172a",
            borderRadius: `${borderRadius !== undefined ? borderRadius : 14}px`,
            ...getElementBorderStyle(stroke, strokeWidth, borderDashStyle, "#334155"),
          }}
        >
          <div className="px-3.5 py-2.5 bg-slate-900 border-b border-slate-800 flex items-center gap-2.5 shrink-0">
            <div className="flex items-center gap-1.5 shrink-0">
              <div className="w-2.5 h-2.5 rounded-full bg-rose-500/90" />
              <div className="w-2.5 h-2.5 rounded-full bg-amber-500/90" />
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/90" />
            </div>
            <div className="flex-1 min-w-0 h-6 px-2.5 rounded-lg bg-slate-800/80 border border-slate-700/60 flex items-center gap-1.5 text-[11px] text-slate-300">
              <Icons.Lock className="w-3 h-3 text-emerald-400 shrink-0" />
              <span className="truncate font-mono">{urlText}</span>
            </div>
            <Icons.RotateCw className="w-3 h-3 text-slate-400 shrink-0" />
          </div>
          <div className="flex-1 p-4 flex flex-col items-center justify-center text-slate-500 text-xs">
            <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center mb-2">
              <Icons.Globe className="w-6 h-6" />
            </div>
            <span className="text-slate-300 font-semibold">
              {subTitle || "Pratinjau Halaman Web"}
            </span>
          </div>
        </div>
      );
    }

    case "stepper": {
      const steps = (content || "1. Akun | 2. Verifikasi | 3. Pembayaran | 4. Selesai")
        .split("|")
        .map((s) => s.trim())
        .filter(Boolean);
      const activeStep = parseInt(value || "2", 10) || 2;
      return (
        <div
          className={`w-full h-full px-4 py-3 flex items-center justify-between border select-none ${glassClass} ${shadowClass}`}
          style={{
            background: fill || "#0f172a",
            borderRadius: `${borderRadius !== undefined ? borderRadius : 14}px`,
            ...getElementBorderStyle(stroke, strokeWidth, borderDashStyle, "#334155"),
          }}
        >
          {steps.map((st, idx) => {
            const stepNum = idx + 1;
            const isCompleted = stepNum < activeStep;
            const isCurrent = stepNum === activeStep;
            return (
              <React.Fragment key={idx}>
                <div className="flex items-center gap-2 shrink-0">
                  <div
                    className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                      isCompleted
                        ? "bg-emerald-500 text-white"
                        : isCurrent
                          ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/40 ring-2 ring-indigo-400/40"
                          : "bg-slate-800 text-slate-400"
                    }`}
                  >
                    {isCompleted ? <Icons.Check className="w-3.5 h-3.5" /> : stepNum}
                  </div>
                  <span
                    className={`text-xs font-medium truncate hidden sm:inline ${
                      isCurrent
                        ? "text-white font-bold"
                        : isCompleted
                          ? "text-slate-300"
                          : "text-slate-500"
                    }`}
                  >
                    {st.replace(/^\d+\.\s*/, "")}
                  </span>
                </div>
                {idx < steps.length - 1 && (
                  <div
                    className={`flex-1 h-0.5 mx-2 rounded-full ${
                      stepNum < activeStep ? "bg-emerald-500" : "bg-slate-800"
                    }`}
                  />
                )}
              </React.Fragment>
            );
          })}
        </div>
      );
    }

    case "code-tabs": {
      const langs = (subTitle || "TypeScript | Python | cURL")
        .split("|")
        .map((s) => s.trim())
        .filter(Boolean);
      const activeLang = value || langs[0] || "TypeScript";
      const codeText =
        content ||
        `const client = new DesignFlowClient();\nconst project = await client.projects.create({\n  title: "Pitch Deck Q4",\n  mode: "slide"\n});`;
      const lines = codeText.split("\n");

      return (
        <div
          className={`w-full h-full flex flex-col border select-none overflow-hidden font-mono ${glassClass} ${shadowClass}`}
          style={{
            background: fill || "#0a0f1d",
            borderRadius: `${borderRadius !== undefined ? borderRadius : 14}px`,
            ...getElementBorderStyle(stroke, strokeWidth, borderDashStyle, "#1e293b"),
          }}
        >
          <div className="px-3 py-2 bg-slate-900/90 border-b border-slate-800 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-1">
              {langs.map((lang, idx) => {
                const isActive = lang === activeLang;
                return (
                  <div
                    key={idx}
                    className={`px-2.5 py-1 rounded-md text-[11px] font-semibold cursor-pointer transition-colors ${
                      isActive
                        ? "bg-indigo-600 text-white shadow-xs"
                        : "text-slate-400 hover:text-slate-200 hover:bg-slate-800"
                    }`}
                  >
                    {lang}
                  </div>
                );
              })}
            </div>
            <div className="flex items-center gap-1.5 text-[10px] text-slate-400 hover:text-white px-2 py-0.5 rounded bg-slate-800/60 cursor-pointer">
              <Icons.Copy className="w-3 h-3" />
              <span>Salin</span>
            </div>
          </div>

          <div className="flex-1 p-3 overflow-hidden text-xs leading-relaxed flex gap-3 text-slate-300">
            <div className="select-none text-slate-600 text-right font-mono text-[11px] space-y-0.5">
              {lines.map((_, i) => (
                <div key={i}>{i + 1}</div>
              ))}
            </div>
            <pre className="flex-1 overflow-hidden font-mono text-[11px] text-indigo-200 whitespace-pre">
              <code>{codeText}</code>
            </pre>
          </div>
        </div>
      );
    }

    case "radial-progress": {
      const pct = Math.min(100, Math.max(0, parseInt(content || "78", 10) || 78));
      const strokeW = strokeWidth || 8;
      const radius = 42;
      const circumference = 2 * Math.PI * radius;
      const strokeDashoffset = circumference - (pct / 100) * circumference;
      const progressColor = color || "#6366f1";
      const trackColor = stroke || "rgba(51, 65, 85, 0.4)";
      const label = subTitle || "Target Tercapai";

      return (
        <div
          className={`w-full h-full p-3 flex flex-col items-center justify-center border select-none ${glassClass} ${shadowClass}`}
          style={{
            background: fill || "#0f172a",
            borderRadius: `${borderRadius !== undefined ? borderRadius : 16}px`,
            ...getElementBorderStyle(stroke, strokeWidth ? 1 : 0, borderDashStyle, "#1e293b"),
          }}
        >
          <div className="relative flex items-center justify-center" style={{ width: "70%", height: "70%" }}>
            <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90 transform">
              <circle
                cx="50"
                cy="50"
                r={radius}
                fill="none"
                stroke={trackColor}
                strokeWidth={strokeW}
              />
              <circle
                cx="50"
                cy="50"
                r={radius}
                fill="none"
                stroke={progressColor}
                strokeWidth={strokeW}
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                className="transition-all duration-500 ease-out"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-xl sm:text-2xl font-black text-white font-mono tracking-tight leading-none">
                {pct}%
              </span>
            </div>
          </div>
          {label && (
            <span className="mt-2 text-[11px] font-semibold text-slate-300 tracking-wide text-center truncate max-w-[90%]">
              {label}
            </span>
          )}
        </div>
      );
    }

    case "avatar-stack": {
      const names = (content || "Alex | Maya | Budi | Sarah")
        .split("|")
        .map((s) => s.trim())
        .filter(Boolean);
      const extraCount = value || "+5";
      const colors = ["#6366f1", "#06b6d4", "#ec4899", "#10b981", "#f59e0b"];

      return (
        <div
          className={`w-full h-full px-3 py-2 flex items-center gap-3 border select-none ${glassClass} ${shadowClass}`}
          style={{
            background: fill || "#0f172a",
            borderRadius: `${borderRadius !== undefined ? borderRadius : 14}px`,
            ...getElementBorderStyle(stroke, strokeWidth, borderDashStyle, "#1e293b"),
          }}
        >
          <div className="flex items-center -space-x-2.5 shrink-0">
            {names.slice(0, 4).map((name, idx) => {
              const initial = name.charAt(0).toUpperCase() || "U";
              const bg = colors[idx % colors.length];
              return (
                <div
                  key={idx}
                  title={name}
                  className="relative w-8 h-8 rounded-full border-2 border-slate-900 flex items-center justify-center text-xs font-bold text-white shadow-sm ring-1 ring-white/10"
                  style={{ backgroundColor: bg }}
                >
                  {initial}
                  {idx === 0 && (
                    <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-500 border-2 border-slate-900" />
                  )}
                </div>
              );
            })}
            {extraCount && (
              <div className="w-8 h-8 rounded-full border-2 border-slate-900 bg-slate-800 text-slate-300 flex items-center justify-center text-[10px] font-bold shadow-sm ring-1 ring-white/10">
                {extraCount}
              </div>
            )}
          </div>
          {subTitle && (
            <div className="flex flex-col min-w-0">
              <span className="text-xs font-bold text-white truncate">{subTitle}</span>
              <span className="text-[10px] text-slate-400 truncate">
                {names.length} Kontributor Aktif
              </span>
            </div>
          )}
        </div>
      );
    }

    case "countdown-timer": {
      const titleText = subTitle || "FLASH SALE BERAKHIR DALAM";
      const timerStr = content || "04:25:18";
      const parts = timerStr.split(":").map(s => s.trim());
      const hours = parts[0] || "04";
      const mins = parts[1] || "25";
      const secs = parts[2] || "18";
      const coupon = value || "DISKONKILAT";
      return (
        <div
          className={`w-full h-full p-4 flex flex-col justify-between border select-none relative overflow-hidden ${glassClass} ${shadowClass}`}
          style={{
            background: fill || "linear-gradient(135deg, #1f1224 0%, #3f1025 100%)",
            borderRadius: `${borderRadius !== undefined ? borderRadius : 16}px`,
            ...getElementBorderStyle(stroke, strokeWidth, borderDashStyle, "#f43f5e"),
          }}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-rose-300">
              <Icons.Flame className="w-4 h-4 text-rose-400 animate-pulse" />
              <span>{titleText}</span>
            </div>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-200 border border-rose-500/40">
              DISKON 50%
            </span>
          </div>
          <div className="flex items-center justify-center gap-2 my-1">
            <div className="flex flex-col items-center">
              <div className="w-12 h-10 rounded-lg bg-black/60 border border-rose-500/30 flex items-center justify-center font-mono text-lg font-black text-white shadow-inner">
                {hours}
              </div>
              <span className="text-[9px] font-medium text-rose-300/80 mt-1 uppercase">Jam</span>
            </div>
            <span className="text-rose-400 font-bold text-lg -mt-3">:</span>
            <div className="flex flex-col items-center">
              <div className="w-12 h-10 rounded-lg bg-black/60 border border-rose-500/30 flex items-center justify-center font-mono text-lg font-black text-white shadow-inner">
                {mins}
              </div>
              <span className="text-[9px] font-medium text-rose-300/80 mt-1 uppercase">Menit</span>
            </div>
            <span className="text-rose-400 font-bold text-lg -mt-3">:</span>
            <div className="flex flex-col items-center">
              <div className="w-12 h-10 rounded-lg bg-black/60 border border-rose-500/30 flex items-center justify-center font-mono text-lg font-black text-rose-300 shadow-inner animate-pulse">
                {secs}
              </div>
              <span className="text-[9px] font-medium text-rose-300/80 mt-1 uppercase">Detik</span>
            </div>
          </div>
          <div className="pt-2 border-t border-rose-500/20 flex items-center justify-between text-[11px]">
            <span className="text-rose-200/80">Kupon: <code className="bg-rose-950/80 px-1.5 py-0.5 rounded font-mono font-bold text-rose-200 border border-rose-800">{coupon}</code></span>
            <span className="text-[10px] text-rose-300 font-semibold flex items-center gap-1">
              <Icons.Copy className="w-3 h-3" /> Salin
            </span>
          </div>
        </div>
      );
    }

    case "cart-preview": {
      const titleText = subTitle || "Keranjang Belanja (2 Item)";
      const rawItems = (content || "1x Lisensi Studio Pro: Rp 149.000 | 1x Paket Template AI: Rp 49.000")
        .split("|")
        .map(s => s.trim())
        .filter(Boolean);
      const totalText = value || "Rp 198.000";
      return (
        <div
          className={`w-full h-full p-4 flex flex-col justify-between border select-none ${glassClass} ${shadowClass}`}
          style={{
            background: fill || "#0f172a",
            borderRadius: `${borderRadius !== undefined ? borderRadius : 16}px`,
            ...getElementBorderStyle(stroke, strokeWidth, borderDashStyle, "#3b82f6"),
          }}
        >
          <div className="flex items-center justify-between pb-2 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <div className="p-1 rounded-lg bg-blue-500/10 text-blue-400">
                <Icons.ShoppingBag className="w-3.5 h-3.5" />
              </div>
              <span className="text-xs font-bold text-white truncate">{titleText}</span>
            </div>
            <span className="text-[10px] font-mono text-blue-400 font-semibold">{rawItems.length} Produk</span>
          </div>
          <div className="space-y-1.5 my-1">
            {rawItems.map((item, idx) => {
              const parts = item.split(":");
              const name = parts[0]?.trim().replace(/^[-•]\s*/, "") || item;
              const price = parts[1]?.trim() || "";
              return (
                <div key={idx} className="flex items-center justify-between text-xs py-0.5">
                  <span className="text-slate-300 truncate text-[11px] flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-400 shrink-0" />
                    <span className="truncate">{name}</span>
                  </span>
                  {price && <span className="font-mono text-slate-200 font-semibold text-[11px] shrink-0 ml-2">{price}</span>}
                </div>
              );
            })}
          </div>
          <div className="pt-2 border-t border-slate-800 flex items-center justify-between">
            <div className="flex items-baseline gap-1.5">
              <span className="text-[10px] text-slate-400 uppercase tracking-wider">Total</span>
              <span className="font-mono text-xs font-bold text-white">{totalText}</span>
            </div>
            <div className="px-3 py-1 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-semibold text-[11px] flex items-center gap-1 shadow-md shadow-blue-600/30">
              <span>Checkout</span>
              <Icons.ArrowRight className="w-3 h-3" />
            </div>
          </div>
        </div>
      );
    }

    case "newsletter-box": {
      const headline = subTitle || "Dapatkan Tips Desain Presentasi";
      const desc = content || "Update mingguan teknik visual slide & template gratis.";
      const placeholderText = value || "Ketik email bisnis Anda...";
      return (
        <div
          className={`w-full h-full p-4 flex flex-col justify-between border select-none relative overflow-hidden ${glassClass} ${shadowClass}`}
          style={{
            background: fill || "linear-gradient(135deg, #1e1b4b 0%, #0f172a 100%)",
            borderRadius: `${borderRadius !== undefined ? borderRadius : 16}px`,
            ...getElementBorderStyle(stroke, strokeWidth, borderDashStyle, "#6366f1"),
          }}
        >
          <div className="flex items-start gap-2.5">
            <div className="p-2 rounded-xl bg-indigo-500/15 border border-indigo-500/30 text-indigo-400 shrink-0">
              <Icons.Mail className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <div className="text-xs font-bold text-white leading-tight mb-0.5 truncate">
                {headline}
              </div>
              <div className="text-[10.5px] text-slate-400 leading-snug line-clamp-2">
                {desc}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2 mt-2">
            <div className="flex-1 min-w-0 h-8 px-2.5 rounded-lg bg-slate-900/90 border border-slate-700/80 flex items-center gap-1.5 text-xs text-slate-400">
              <Icons.Mail className="w-3.5 h-3.5 text-slate-500 shrink-0" />
              <span className="truncate text-[11px]">{placeholderText}</span>
            </div>
            <div className="h-8 px-3 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs flex items-center justify-center shrink-0 shadow-md shadow-indigo-600/30">
              Berlangganan
            </div>
          </div>
        </div>
      );
    }

    case "trust-badges": {
      const badges = [
        { icon: Icons.Lock, title: "SSL 256-Bit", sub: "Terkunci & Aman" },
        { icon: Icons.ShieldCheck, title: "Garansi 30 Hari", sub: "100% Uang Kembali" },
        { icon: Icons.CreditCard, title: "QRIS & Kartu", sub: "Proses Otomatis" },
      ];
      return (
        <div
          className={`w-full h-full p-2.5 flex items-center justify-between gap-2 border select-none ${glassClass} ${shadowClass}`}
          style={{
            background: fill || "#0f172a",
            borderRadius: `${borderRadius !== undefined ? borderRadius : 14}px`,
            ...getElementBorderStyle(stroke, strokeWidth, borderDashStyle, "#10b981"),
          }}
        >
          {badges.map((b, idx) => {
            const Icon = b.icon;
            return (
              <div
                key={idx}
                className="flex-1 h-full px-2.5 py-1.5 rounded-xl bg-slate-900/80 border border-emerald-500/20 flex items-center gap-2"
              >
                <div className="w-7 h-7 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 flex items-center justify-center shrink-0">
                  <Icon className="w-3.5 h-3.5" />
                </div>
                <div className="min-w-0">
                  <div className="text-[11px] font-bold text-white truncate leading-tight">
                    {b.title}
                  </div>
                  <div className="text-[9px] text-emerald-300/80 truncate leading-tight">
                    {b.sub}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      );
    }

    case "feature-checklist": {
      const heading = subTitle || "KENAPA MEMILIH KAMI";
      const rawChecklist = (content || "Kecepatan rendering sub-milidetik | Ekspor multi-format tanpa watermark | Dukungan pelanggan prioritas 24/7")
        .split(/[\n|]/)
        .map(s => s.trim().replace(/^[•✓-]\s*/, ""))
        .filter(Boolean);
      return (
        <div
          className={`w-full h-full p-4 flex flex-col justify-between border select-none ${glassClass} ${shadowClass}`}
          style={{
            background: fill || "#0f172a",
            borderRadius: `${borderRadius !== undefined ? borderRadius : 16}px`,
            ...getElementBorderStyle(stroke, strokeWidth, borderDashStyle, "#06b6d4"),
          }}
        >
          <div className="flex items-center gap-2 mb-2 pb-2 border-b border-slate-800">
            <div className="p-1 rounded-md bg-cyan-500/15 text-cyan-400">
              <Icons.CheckSquare className="w-3.5 h-3.5" />
            </div>
            <span className="text-xs font-bold text-white uppercase tracking-wider">{heading}</span>
          </div>
          <div className="space-y-2 flex-1 flex flex-col justify-center">
            {rawChecklist.map((it, idx) => (
              <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-200">
                <div className="w-4 h-4 rounded-full bg-cyan-500/20 text-cyan-400 flex items-center justify-center shrink-0 mt-0.5">
                  <Icons.Check className="w-3 h-3 stroke-[2.5]" />
                </div>
                <span className="leading-snug">{it}</span>
              </div>
            ))}
          </div>
        </div>
      );
    }

    case "crypto-card": {
      const coinName = subTitle || "Bitcoin (BTC / IDR)";
      const coinPrice = content || "Rp 1.482.500.000";
      const changePct = value || "+8.42% (24j)";
      return (
        <div
          className={`w-full h-full p-4 flex flex-col justify-between border select-none relative overflow-hidden ${glassClass} ${shadowClass}`}
          style={{
            background: fill || "linear-gradient(135deg, #171717 0%, #2e1065 100%)",
            borderRadius: `${borderRadius !== undefined ? borderRadius : 16}px`,
            ...getElementBorderStyle(stroke, strokeWidth, borderDashStyle, "#8b5cf6"),
          }}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-400 flex items-center justify-center font-bold font-mono text-sm">
                ₿
              </div>
              <div>
                <div className="text-xs font-bold text-white">{coinName}</div>
                <div className="text-[10px] text-slate-400">Dompet Terhubung</div>
              </div>
            </div>
            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center gap-1">
              <Icons.TrendingUp className="w-3 h-3" />
              <span>{changePct}</span>
            </span>
          </div>
          <div className="my-2">
            <div className="text-[10px] text-purple-300/80 uppercase tracking-wider font-semibold">Estimasi Saldo</div>
            <div className="text-xl font-black text-white font-mono tracking-tight">{coinPrice}</div>
          </div>
          <div className="flex items-center gap-2 pt-2 border-t border-purple-500/20">
            <div className="flex-1 py-1 rounded-lg bg-purple-600 hover:bg-purple-500 text-white font-bold text-[11px] text-center shadow-sm">
              Kirim
            </div>
            <div className="flex-1 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-purple-200 font-bold text-[11px] text-center border border-purple-500/30">
              Terima
            </div>
          </div>
        </div>
      );
    }

    case "kanban-card": {
      const taskTitle = content || "Finalisasi Desain Wireframe & Navigasi Mobile";
      const tag = subTitle || "FITUR UTAMA";
      const progress = value || "3 / 4 Subtask";
      return (
        <div
          className={`w-full h-full p-4 flex flex-col justify-between border select-none ${glassClass} ${shadowClass}`}
          style={{
            background: fill || "#0f172a",
            borderRadius: `${borderRadius !== undefined ? borderRadius : 14}px`,
            ...getElementBorderStyle(stroke, strokeWidth, borderDashStyle, "#6366f1"),
          }}
        >
          <div className="flex items-center justify-between">
            <span className="text-[9px] font-bold px-2 py-0.5 rounded-md bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 uppercase tracking-wider">
              {tag}
            </span>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-rose-500/20 text-rose-300 border border-rose-500/30">
              PRIORITAS TINGGI
            </span>
          </div>
          <div className="text-xs font-semibold text-slate-100 my-1 line-clamp-2 leading-relaxed">
            {taskTitle}
          </div>
          <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-[11px]">
            <span className="text-slate-400 flex items-center gap-1 font-mono text-[10px]">
              <Icons.CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              <span>{progress}</span>
            </span>
            <div className="flex -space-x-1.5">
              <div className="w-5 h-5 rounded-full bg-indigo-500 text-white text-[9px] font-bold flex items-center justify-center ring-2 ring-slate-900">
                RP
              </div>
              <div className="w-5 h-5 rounded-full bg-cyan-500 text-white text-[9px] font-bold flex items-center justify-center ring-2 ring-slate-900">
                AI
              </div>
            </div>
          </div>
        </div>
      );
    }

    default:
      return null;
  }
};
