import React from 'react';
import * as Icons from 'lucide-react';
import { DesignElement } from '../../types';
import { ComputedRendererStyle, renderRichInlineText } from './rendererUtils';

interface ShapeElementRendererProps {
  element: DesignElement;
  computed: ComputedRendererStyle;
  isThumbnail?: boolean;
}

export const ShapeElementRenderer: React.FC<ShapeElementRendererProps> = ({ element, computed, isThumbnail = false }) => {
  const {
    type,
    content,
    width,
    height,
    fill,
    stroke,
    strokeWidth,
    strokeDash,
    borderRadius,
    fontSize,
    fontWeight,
    fontStyle,
    textDecoration,
    textTransform,
    color,
    textAlign,
    letterSpacing,
    lineHeight,
    subTitle,
    iconName,
  } = element;

  const { resolvedFontFamily, shadowClass, borderDashStyle, glassClass, fontClass } = computed;

  // Dynamic font scaling to prevent text overflow inside shapes and cards
  const calculateAutoFitFontSize = (baseFontSize: number, textLength: number, elWidth?: number, elHeight?: number) => {
    if (!elWidth || !elHeight || elWidth <= 0 || elHeight <= 0 || !textLength) {
      return baseFontSize;
    }
    const availableArea = elWidth * elHeight * 0.65;
    const approxCharArea = 0.65 * baseFontSize * baseFontSize;
    const requiredArea = textLength * approxCharArea;
    if (requiredArea > availableArea) {
      const scaleFactor = Math.sqrt(availableArea / requiredArea);
      const scaledSize = Math.max(9, Math.floor(baseFontSize * scaleFactor));
      return scaledSize;
    }
    return baseFontSize;
  };

  const renderShapeContentOverlay = (extraPaddingBottom = 0) => {
    if (!content) return null;
    const effectiveFontSize = calculateAutoFitFontSize(
      fontSize || (type === 'triangle' || type === 'heart' ? 11 : 13),
      content.length,
      width,
      height
    );
    return (
      <div
        className={`absolute inset-0 flex items-center justify-center p-2.5 text-center overflow-hidden pointer-events-none select-none ${fontClass}`}
        style={{
          paddingBottom: extraPaddingBottom > 0 ? `${extraPaddingBottom}px` : undefined,
          fontFamily: resolvedFontFamily,
          color: color || '#ffffff',
          fontSize: `${effectiveFontSize}px`,
          fontWeight: fontWeight === 'extrabold' ? 800 : fontWeight === 'bold' ? 700 : fontWeight === 'semibold' ? 600 : 500,
          fontStyle: fontStyle || undefined,
          textDecoration: textDecoration || undefined,
          textTransform: textTransform || undefined,
          textAlign: textAlign || 'center',
          letterSpacing: letterSpacing !== undefined ? `${letterSpacing}px` : undefined,
          lineHeight: lineHeight !== undefined ? lineHeight : 1.25,
          wordBreak: 'break-word',
          textShadow: '0 1px 2px rgba(0,0,0,0.4)',
        }}
      >
        {renderRichInlineText(content)}
      </div>
    );
  };

  switch (type) {
    case 'badge-shape': {
      return (
        <div
          className={`w-full h-full inline-flex items-center justify-center px-3 py-1 font-semibold rounded-full select-none ${fontClass} ${shadowClass}`}
          style={{
            background: fill || 'rgba(99, 102, 241, 0.2)',
            color: color || '#818cf8',
            border: stroke ? `${strokeWidth || 1}px ${borderDashStyle} ${stroke}` : '1px solid rgba(99, 102, 241, 0.4)',
            fontSize: `${fontSize || 12}px`,
          }}
        >
          {iconName && (Icons as any)[iconName] && (
            React.createElement((Icons as any)[iconName], { className: 'w-3.5 h-3.5 mr-1.5' })
          )}
          <span>{content || element.badgeText || 'NEW FEATURE'}</span>
        </div>
      );
    }

    case 'triangle':
      return (
        <div className={`w-full h-full select-none relative ${shadowClass}`}>
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <polygon
              points="50,0 100,100 0,100"
              fill={fill || '#6366f1'}
              stroke={stroke || 'transparent'}
              strokeWidth={strokeWidth || 0}
            />
          </svg>
          {renderShapeContentOverlay(4)}
        </div>
      );

    case 'star':
      return (
        <div className={`w-full h-full select-none relative ${shadowClass}`}>
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <polygon
              points="50,2 62,38 100,38 69,60 81,96 50,74 19,96 31,60 0,38 38,38"
              fill={fill || '#f59e0b'}
              stroke={stroke || 'transparent'}
              strokeWidth={strokeWidth || 0}
            />
          </svg>
          {renderShapeContentOverlay(0)}
        </div>
      );

    case 'arrow':
      return (
        <div className={`w-full h-full select-none relative ${shadowClass}`}>
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <polygon
              points="0,35 60,35 60,10 100,50 60,90 60,65 0,65"
              fill={fill || '#3b82f6'}
              stroke={stroke || 'transparent'}
              strokeWidth={strokeWidth || 0}
            />
          </svg>
          {renderShapeContentOverlay(0)}
        </div>
      );

    case 'hexagon':
      return (
        <div className={`w-full h-full select-none relative ${shadowClass}`}>
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <polygon
              points="50,2 95,25 95,75 50,98 5,75 5,25"
              fill={fill || '#8b5cf6'}
              stroke={stroke || 'transparent'}
              strokeWidth={strokeWidth || 0}
            />
          </svg>
          {renderShapeContentOverlay(0)}
        </div>
      );

    case 'heart':
      return (
        <div className={`w-full h-full select-none relative ${shadowClass}`}>
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path
              d="M50 88 C20 62 4 44 4 26 C4 12 14 2 28 2 C37 2 45 7 50 15 C55 7 63 2 72 2 C86 2 96 12 96 26 C96 44 80 62 50 88 Z"
              fill={fill || '#f43f5e'}
              stroke={stroke || 'transparent'}
              strokeWidth={strokeWidth || 0}
            />
          </svg>
          {renderShapeContentOverlay(6)}
        </div>
      );

    case 'diamond':
      return (
        <div className={`w-full h-full select-none relative ${shadowClass}`}>
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <polygon
              points="50,2 98,50 50,98 2,50"
              fill={fill || '#06b6d4'}
              stroke={stroke || 'transparent'}
              strokeWidth={strokeWidth || 0}
            />
          </svg>
          {renderShapeContentOverlay(0)}
        </div>
      );

    case 'speech-bubble':
      return (
        <div className={`w-full h-full select-none relative ${shadowClass}`}>
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path
              d="M10 10 h80 a8 8 0 0 1 8 8 v50 a8 8 0 0 1 -8 8 h-45 l-15 16 v-16 h-20 a8 8 0 0 1 -8 -8 v-50 a8 8 0 0 1 8 -8 z"
              fill={fill || '#1e293b'}
              stroke={stroke || '#475569'}
              strokeWidth={strokeWidth || 1}
            />
          </svg>
          {renderShapeContentOverlay(12)}
        </div>
      );

    case 'heading':
    case 'text': {
      const hasShapeContainer = Boolean((fill && fill !== 'transparent') || stroke);
      return (
        <div
          className={`w-full h-full flex flex-col justify-start select-none ${hasShapeContainer ? 'overflow-hidden' : ''} ${glassClass} ${shadowClass}`}
          style={{
            fontFamily: resolvedFontFamily,
            color: color || '#ffffff',
            fontSize: `${fontSize || 24}px`,
            fontWeight:
              fontWeight === 'extrabold'
                ? 800
                : fontWeight === 'bold'
                  ? 700
                  : fontWeight === 'semibold'
                    ? 600
                    : 400,
            fontStyle: fontStyle || undefined,
            textDecoration: textDecoration || undefined,
            textTransform: textTransform || undefined,
            textAlign: textAlign || 'left',
            letterSpacing: letterSpacing !== undefined ? `${letterSpacing}px` : undefined,
            lineHeight: lineHeight !== undefined ? lineHeight : type === 'heading' ? 1.2 : 1.35,
            whiteSpace: 'pre-wrap',
            wordBreak: 'break-word',
            overflowWrap: 'break-word',
            background: fill && fill !== 'transparent' ? fill : undefined,
            borderRadius: borderRadius !== undefined ? `${borderRadius}px` : undefined,
            border: stroke ? `${strokeWidth || 1}px ${borderDashStyle} ${stroke}` : undefined,
            boxSizing: 'border-box',
          }}
        >
          <div className="select-none">
            {content ? renderRichInlineText(content) : type === 'heading' ? 'Judul Teks' : 'Teks Paragraf'}
          </div>
        </div>
      );
    }

    case 'quote': {
      const hasQuoteContainer = Boolean((fill && fill !== 'transparent'));
      return (
        <div
          className={`w-full h-full flex flex-col justify-start border-l-4 border-indigo-500 pl-4 py-1 select-none ${hasQuoteContainer ? 'overflow-hidden' : ''} ${glassClass} ${shadowClass}`}
          style={{
            fontFamily: resolvedFontFamily,
            color: color || '#e2e8f0',
            fontSize: `${fontSize || 22}px`,
            fontStyle: fontStyle || 'italic',
            textDecoration: textDecoration || undefined,
            textTransform: textTransform || undefined,
            textAlign: textAlign || 'left',
            letterSpacing: letterSpacing !== undefined ? `${letterSpacing}px` : undefined,
            lineHeight: lineHeight !== undefined ? lineHeight : 1.35,
            wordBreak: 'break-word',
            overflowWrap: 'break-word',
            background: fill && fill !== 'transparent' ? fill : undefined,
            borderRadius: borderRadius !== undefined ? `${borderRadius}px` : undefined,
            border: stroke ? `${strokeWidth || 1}px ${borderDashStyle} ${stroke}` : undefined,
            borderLeft: stroke ? `${strokeWidth || 4}px ${borderDashStyle} ${stroke}` : '4px solid #6366f1',
            boxSizing: 'border-box',
          }}
        >
          <div className="whitespace-pre-wrap">
            “{content ? renderRichInlineText(content) : 'Kutipan inspiratif atau testimonial pelanggan.'}”
          </div>
          {subTitle && <div className="text-xs not-italic text-slate-400 mt-2 font-normal">— {subTitle}</div>}
        </div>
      );
    }

    case 'circle':
      return (
        <div
          className={`w-full h-full rounded-full select-none ${shadowClass}`}
          style={{
            background: fill || '#3b82f6',
            border: stroke ? `${strokeWidth || 1}px ${borderDashStyle} ${stroke}` : 'none',
          }}
        />
      );

    case 'line':
      return (
        <div className="w-full h-full flex items-center select-none">
          <div
            className="w-full"
            style={{
              height: `${strokeWidth || 2}px`,
              backgroundColor: stroke || '#94a3b8',
              borderTop:
                strokeDash !== 'solid' ? `${strokeWidth || 2}px ${borderDashStyle} ${stroke || '#94a3b8'}` : undefined,
            }}
          />
        </div>
      );

    case 'card': {
      const renderCardBody = () => {
        if (!content) return null;

        const hasStructuredMarkers =
          content.includes('\n') ||
          content.includes('★') ||
          content.includes('[ Tombol:') ||
          content.includes('[ Masukkan') ||
          content.includes('•') ||
          content.includes('✓') ||
          content.includes('☑') ||
          content.includes('☐') ||
          content.includes('🔒') ||
          content.includes('Rp ');

        if (!hasStructuredMarkers) {
          const autoCardFontSize = calculateAutoFitFontSize(
            fontSize || 14,
            content.length,
            width,
            height
          );
          return (
            <div
              className="text-sm font-medium leading-relaxed"
              style={{ fontSize: `${autoCardFontSize}px` }}
            >
              {content}
            </div>
          );
        }

        const lines = content.split('\n').map(l => l.trim()).filter(Boolean);
        return (
          <div className="flex flex-col justify-between h-full gap-2 text-left">
            <div className="space-y-1.5 flex-1 min-h-0 overflow-y-auto">
              {lines.map((line, idx) => {
                // Button marker: [ Tombol: Beli Sekarang ]
                const buttonMatch = line.match(/^\[\s*Tombol:\s*(.+?)\s*\]$/i);
                if (buttonMatch) {
                  return (
                    <div
                      key={idx}
                      className="w-full mt-2.5 py-2 px-3 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 text-white font-bold text-xs text-center shadow-lg shadow-indigo-600/30 flex items-center justify-center gap-1.5 cursor-pointer transition-all hover:scale-[1.02] active:scale-[0.98]"
                    >
                      <span>{buttonMatch[1]}</span>
                      <Icons.ArrowRight className="w-3.5 h-3.5" />
                    </div>
                  );
                }

                // Input marker: [ Masukkan Email Anda... ]
                const inputMatch = line.match(/^\[\s*Masukkan\s*(.+?)\s*\]$/i);
                if (inputMatch) {
                  return (
                    <div
                      key={idx}
                      className="w-full h-8 px-2.5 rounded-lg bg-slate-900/90 border border-slate-700/80 flex items-center gap-2 text-xs text-slate-400 my-1"
                    >
                      <Icons.Search className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                      <span className="truncate text-[11px]">{inputMatch[1]}</span>
                    </div>
                  );
                }

                // Star rating: ★★★★★ 5.0 RATING
                if (line.includes('★')) {
                  const ratingLabel = line.replace(/★/g, '').trim();
                  return (
                    <div key={idx} className="flex items-center gap-1.5 mb-1">
                      <div className="flex items-center gap-0.5 text-amber-400">
                        {[1, 2, 3, 4, 5].map(s => (
                          <Icons.Star key={s} className="w-3.5 h-3.5 fill-amber-400" />
                        ))}
                      </div>
                      {ratingLabel && (
                        <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-300 font-mono">
                          {ratingLabel}
                        </span>
                      )}
                    </div>
                  );
                }

                // Checkbox items: ☑ or ☐
                if (line.startsWith('☑') || line.startsWith('☐')) {
                  const isChecked = line.startsWith('☑');
                  const cleanText = line.replace(/^[☑☐]\s*/, '');
                  return (
                    <div key={idx} className="flex items-center gap-2 text-xs text-slate-200">
                      <div className={`w-4 h-4 rounded flex items-center justify-center shrink-0 ${isChecked ? 'bg-indigo-600 text-white' : 'border border-slate-600 bg-slate-800/80 text-transparent'}`}>
                        <Icons.Check className={`w-3 h-3 stroke-[3] ${isChecked ? 'block' : 'opacity-0'}`} />
                      </div>
                      <span className={`leading-snug ${isChecked ? 'line-through text-slate-400' : 'text-slate-200 font-medium'}`}>{cleanText}</span>
                    </div>
                  );
                }

                // Bullet point or checkmark
                if (line.startsWith('•') || line.startsWith('✓') || line.startsWith('-')) {
                  const cleanText = line.replace(/^[•✓-]\s*/, '');
                  return (
                    <div key={idx} className="flex items-center gap-2 text-[11px] text-slate-200 py-0.5">
                      <div className="w-4 h-4 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center shrink-0">
                        <Icons.Check className="w-2.5 h-2.5 stroke-[3]" />
                      </div>
                      <span className="leading-snug font-medium">{cleanText}</span>
                    </div>
                  );
                }

                // Price line: Rp 1.499.000 / lisensi tahunan
                if (/^Rp\s*[\d.,]+/i.test(line)) {
                  const parts = line.split('/');
                  return (
                    <div key={idx} className="flex items-baseline gap-1.5 my-1.5">
                      <span className="text-2xl font-black text-white font-mono tracking-tight drop-shadow-sm">{parts[0]?.trim()}</span>
                      {parts[1] && <span className="text-[10px] text-slate-400 font-medium">/{parts[1].trim()}</span>}
                    </div>
                  );
                }

                // First line as prominent heading if idx === 0
                if (idx === 0) {
                  return (
                    <div key={idx} className="flex items-center justify-between pb-1.5 mb-1 border-b border-indigo-500/20">
                      <span className="text-xs font-black uppercase tracking-wider bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">
                        {line}
                      </span>
                      {element.badgeText && (
                        <span className="text-[8px] font-extrabold px-1.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/40">
                          {element.badgeText}
                        </span>
                      )}
                    </div>
                  );
                }

                // General line (quote or regular text)
                return (
                  <div key={idx} className="text-xs text-slate-300 leading-relaxed">
                    {line}
                  </div>
                );
              })}
            </div>
          </div>
        );
      };

      return (
        <div
          className={`w-full h-full p-4 overflow-hidden select-none border transition-all ${glassClass} ${shadowClass}`}
          style={{
            background: fill || 'linear-gradient(145deg, #0f172a 0%, #1e1b4b 100%)',
            border: stroke ? `${strokeWidth || 1}px ${borderDashStyle} ${stroke}` : '1px solid rgba(99, 102, 241, 0.25)',
            borderRadius: `${borderRadius !== undefined ? borderRadius : 18}px`,
            color: color || '#f8fafc',
            textAlign: textAlign || 'left',
            boxShadow: '0 8px 30px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.08)',
          }}
        >
          {renderCardBody()}
        </div>
      );
    }

    case 'rect':
    default: {
      const autoRectFontSize = content
        ? calculateAutoFitFontSize(fontSize || 14, content.length, width, height)
        : 14;
      return (
        <div
          className={`w-full h-full p-4 overflow-hidden select-none border transition-all ${glassClass} ${shadowClass}`}
          style={{
            background: fill || 'linear-gradient(145deg, #0f172a 0%, #1e1b4b 100%)',
            border:
              stroke && stroke !== 'transparent' && strokeWidth !== 0
                ? `${strokeWidth || 1}px ${borderDashStyle} ${stroke}`
                : stroke === 'transparent' || strokeWidth === 0
                  ? 'none'
                  : '1px solid rgba(99, 102, 241, 0.25)',
            borderRadius: `${borderRadius !== undefined ? borderRadius : 18}px`,
            color: color || '#f8fafc',
            textAlign: textAlign || 'left',
            boxShadow: '0 8px 30px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.08)',
          }}
        >
          {content && (
            <div
              className="text-sm font-medium leading-relaxed whitespace-pre-wrap"
              style={{ fontSize: `${autoRectFontSize}px` }}
            >
              {content}
            </div>
          )}
        </div>
      );
    }
  }
};
