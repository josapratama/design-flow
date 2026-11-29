import pptxgen from 'pptxgenjs';
import { DesignProject, Slide } from '../types';
import { getQrCodePngDataUrl } from '../utils/qrGenerator';

export type PptxExportMode = 'high_fidelity' | 'vector';

export interface PptxExportOptions {
  mode?: PptxExportMode;
  slideImagesMap?: Map<string, string>;
  watermarkText?: string;
}

/**
 * Generates and downloads a real, editable Microsoft PowerPoint presentation (.pptx).
 * Supports two modes:
 * - 'high_fidelity': 100% pixel-perfect slide capture matching web/PDF + native speaker notes.
 * - 'vector': Native PowerPoint shapes, text boxes, and elements.
 */
export async function exportToPowerPoint(
  project: DesignProject,
  slidesToExport?: Slide[],
  options?: PptxExportOptions,
): Promise<void> {
  const pptx = new pptxgen();

  pptx.title = project.title;
  pptx.author = 'DesignFlow Studio';

  const slides = slidesToExport && slidesToExport.length > 0 ? slidesToExport : project.slides;
  const firstSlide = slides[0] || project.slides[0];

  const rawW = firstSlide?.width || 1920;
  const rawH = firstSlide?.height || 1080;
  const aspect = rawW / rawH;

  let pageW = 10;
  let pageH = 5.625;

  if (rawH > rawW) {
    // 9:16 Portrait Mobile / Story
    pageW = 5.625;
    pageH = 10;
    pptx.defineLayout({ name: 'LAYOUT_PORTRAIT_9x16', width: pageW, height: pageH });
    pptx.layout = 'LAYOUT_PORTRAIT_9x16';
  } else if (Math.abs(aspect - 1) < 0.15) {
    // 1:1 Square
    pageW = 8;
    pageH = 8;
    pptx.defineLayout({ name: 'LAYOUT_SQUARE_1x1', width: pageW, height: pageH });
    pptx.layout = 'LAYOUT_SQUARE_1x1';
  } else if (Math.abs(aspect - 4 / 3) < 0.1) {
    // 4:3 Classic Slides
    pageW = 10;
    pageH = 7.5;
    pptx.layout = 'LAYOUT_4x3';
  } else {
    // 16:9 Widescreen (default)
    pageW = 10;
    pageH = 5.625;
    pptx.layout = 'LAYOUT_16x9';
  }

  for (const [slideIndex, slideData] of slides.entries()) {
    const slide = pptx.addSlide();

    // Speaker Notes
    if (slideData.notes) {
      slide.addNotes(slideData.notes);
    }

    // High Fidelity Mode: 100% pixel-perfect capture from DOM identical to PDF
    if (options?.mode === 'high_fidelity' && options.slideImagesMap?.has(slideData.id)) {
      const imgData = options.slideImagesMap.get(slideData.id);
      if (imgData) {
        const slideW = slideData.width || rawW;
        const slideH = slideData.height || rawH;
        const slideAspect = slideW / slideH;
        const pageAspect = pageW / pageH;
        let imgW = pageW;
        let imgH = pageH;
        let imgX = 0;
        let imgY = 0;

        if (Math.abs(slideAspect - pageAspect) > 0.02) {
          if (slideAspect < pageAspect) {
            imgH = pageH;
            imgW = pageH * slideAspect;
            imgX = (pageW - imgW) / 2;
          } else {
            imgW = pageW;
            imgH = pageW / slideAspect;
            imgY = (pageH - imgH) / 2;
          }
        }

        slide.addImage({
          data: imgData,
          x: imgX,
          y: imgY,
          w: imgW,
          h: imgH,
        });
      }
      continue;
    }

    // Background color or wallpaper
    if (slideData.wallpaper) {
      try {
        if (slideData.wallpaper.startsWith('data:image')) {
          slide.background = { data: slideData.wallpaper };
        } else {
          slide.background = { path: slideData.wallpaper };
        }
      } catch {
        slide.background = { color: '0F172A' };
      }
    } else if (slideData.background) {
      if (slideData.background.startsWith('#')) {
        slide.background = { color: slideData.background.replace('#', '') };
      } else {
        // Extract dominant hex color from gradients (e.g. linear-gradient(135deg, #1e1b4b 0%, #4c1d95 100%))
        const hexMatch = slideData.background.match(/#[0-9a-fA-F]{6}/);
        slide.background = { color: hexMatch ? hexMatch[0].replace('#', '') : '0F172A' };
      }
    }

    // Speaker Notes
    if (slideData.notes) {
      slide.addNotes(slideData.notes);
    }

    // Slide Transitions (Native PowerPoint transition)
    if (slideData.transition && slideData.transition !== 'none') {
      try {
        (slide as any).transition = {
          type:
            slideData.transition === 'slide'
              ? 'push'
              : slideData.transition === 'zoom'
                ? 'wheel'
                : 'fade',
        };
      } catch (err) {
        console.warn('Gagal set slide transition pptx:', err);
      }
    }

    // Scale factors: dynamically derived from page layout (pageW x pageH inches)
    const sWidth = slideData.width || rawW;
    const sHeight = slideData.height || rawH;
    const scaleX = pageW / sWidth;
    const scaleY = pageH / sHeight;
    // Mathematical font conversion: pageW * 72 pt / sWidth
    const fontScale = (pageW * 72) / sWidth;

    for (const el of slideData.elements) {
      if (el.hidden) continue;

      const posX = el.x * scaleX;
      const posY = el.y * scaleY;
      const w = el.width * scaleX;
      const h = el.height * scaleY;

      switch (el.type) {
        case 'image': {
          if (el.imageUrl) {
            try {
              if (el.imageUrl.startsWith('data:image')) {
                slide.addImage({
                  data: el.imageUrl,
                  x: posX,
                  y: posY,
                  w: w,
                  h: h,
                });
              } else {
                slide.addImage({
                  path: el.imageUrl,
                  x: posX,
                  y: posY,
                  w: w,
                  h: h,
                });
              }
            } catch (err) {
              console.warn('Gagal menambahkan gambar ke slide pptx:', err);
            }
          }
          break;
        }

        case 'heading':
        case 'text': {
          const fs = el.fontSize ? Math.max(9, Math.round(el.fontSize * fontScale)) : 16;
          slide.addText(el.content || '', {
            x: posX,
            y: posY,
            w: Math.max(0.5, w + 0.1),
            h: Math.max(0.25, h),
            fontSize: fs,
            fontFace: el.fontFamily || 'Inter',
            bold: el.fontWeight === 'bold' || el.fontWeight === 'extrabold',
            italic: el.fontStyle === 'italic',
            color: cleanHex(el.color || '#FFFFFF'),
            align: (el.textAlign as any) || 'left',
            valign: 'top',
            margin: 0,
            wrap: true,
            shrinkText: true,
            lineSpacingMultiple: 1.15,
          });
          break;
        }

        case 'quote': {
          // Add accent vertical bar
          slide.addShape(pptx.ShapeType.rect, {
            x: posX,
            y: posY,
            w: 0.08,
            h: h,
            fill: { color: '6366F1' },
            line: { color: '6366F1', width: 0 },
          });

          const quoteTextRuns: any[] = [
            {
              text: `“${el.content || 'Kutipan'}”`,
              options: {
                italic: true,
                fontSize: el.fontSize ? Math.round(el.fontSize * 0.45) : 16,
                color: cleanHex(el.color || '#E2E8F0'),
                breakLine: !!el.subTitle,
              },
            },
          ];

          if (el.subTitle) {
            quoteTextRuns.push({
              text: `\n— ${el.subTitle}`,
              options: {
                italic: false,
                fontSize: el.fontSize ? Math.round(el.fontSize * 0.35) : 12,
                color: '94A3B8',
              },
            });
          }

          slide.addText(quoteTextRuns, {
            x: posX + 0.18,
            y: posY,
            w: Math.max(0.5, w - 0.2),
            h: h,
            align: (el.textAlign as any) || 'left',
            valign: 'top',
          });
          break;
        }

        case 'button': {
          // Add button shape + label
          slide.addShape(pptx.ShapeType.roundRect, {
            x: posX,
            y: posY,
            w: w,
            h: h,
            fill: { color: cleanHex(el.fill || '#6366F1') },
            line: el.stroke ? { color: cleanHex(el.stroke), width: el.strokeWidth || 1 } : undefined,
          });
          slide.addText(el.content || 'Button', {
            x: posX,
            y: posY,
            w: w,
            h: h,
            fontSize: 14,
            bold: true,
            color: cleanHex(el.color || '#FFFFFF'),
            align: 'center',
            valign: 'middle',
          });
          break;
        }

        case 'badge-shape': {
          slide.addShape(pptx.ShapeType.roundRect, {
            x: posX,
            y: posY,
            w: w,
            h: h,
            fill: el.fill ? { color: cleanHex(el.fill) } : { color: '4F46E5' },
            line: el.stroke ? { color: cleanHex(el.stroke), width: el.strokeWidth || 1 } : undefined,
            rectRadius: 0.5,
          });
          slide.addText(el.content || el.badgeText || 'BADGE', {
            x: posX,
            y: posY,
            w: w,
            h: h,
            fontSize: el.fontSize ? Math.round(el.fontSize * 0.45) : 11,
            bold: true,
            color: cleanHex(el.color || '#FFFFFF'),
            align: 'center',
            valign: 'middle',
          });
          break;
        }

        case 'circle': {
          slide.addShape(pptx.ShapeType.ellipse, {
            x: posX,
            y: posY,
            w: w,
            h: h,
            fill: el.fill ? { color: cleanHex(el.fill) } : undefined,
            line: el.stroke ? { color: cleanHex(el.stroke), width: el.strokeWidth || 1 } : undefined,
          });
          break;
        }

        case 'line': {
          slide.addShape(pptx.ShapeType.line, {
            x: posX,
            y: posY,
            w: w,
            h: h,
            line: { color: cleanHex(el.stroke || '#94A3B8'), width: el.strokeWidth || 2 },
          });
          break;
        }

        case 'triangle': {
          slide.addShape(pptx.ShapeType.triangle, {
            x: posX,
            y: posY,
            w: w,
            h: h,
            fill: el.fill ? { color: cleanHex(el.fill) } : { color: '6366F1' },
            line: el.stroke ? { color: cleanHex(el.stroke), width: el.strokeWidth || 1 } : undefined,
          });
          break;
        }

        case 'star': {
          slide.addShape(pptx.ShapeType.star5, {
            x: posX,
            y: posY,
            w: w,
            h: h,
            fill: el.fill ? { color: cleanHex(el.fill) } : { color: 'F59E0B' },
            line: el.stroke ? { color: cleanHex(el.stroke), width: el.strokeWidth || 1 } : undefined,
          });
          break;
        }

        case 'hexagon': {
          slide.addShape(pptx.ShapeType.hexagon, {
            x: posX,
            y: posY,
            w: w,
            h: h,
            fill: el.fill ? { color: cleanHex(el.fill) } : { color: '8B5CF6' },
            line: el.stroke ? { color: cleanHex(el.stroke), width: el.strokeWidth || 1 } : undefined,
          });
          break;
        }

        case 'arrow': {
          slide.addShape(pptx.ShapeType.rightArrow, {
            x: posX,
            y: posY,
            w: w,
            h: h,
            fill: el.fill ? { color: cleanHex(el.fill) } : { color: '3B82F6' },
            line: el.stroke ? { color: cleanHex(el.stroke), width: el.strokeWidth || 1 } : undefined,
          });
          break;
        }

        case 'chart': {
          const rawData = el.chartData && el.chartData.length > 0 ? el.chartData : [
            { label: 'Q1', value: 35 },
            { label: 'Q2', value: 65 },
            { label: 'Q3', value: 45 },
            { label: 'Q4', value: 90 },
          ];
          const pptxChartType =
            el.chartType === 'line'
              ? pptx.ChartType.line
              : el.chartType === 'donut'
              ? pptx.ChartType.doughnut
              : pptx.ChartType.bar;

          const chartData = [
            {
              name: el.content || 'Data',
              labels: rawData.map((d: any) => d.label),
              values: rawData.map((d: any) => d.value),
            },
          ];

          try {
            slide.addChart(pptxChartType, chartData, {
              x: posX,
              y: posY,
              w: w,
              h: h,
              showTitle: true,
              title: el.content || 'Grafik Analisis',
              titleFontSize: 12,
              titleColor: 'FFFFFF',
              chartColors: ['6366F1', '38BDF8', '10B981', 'F43F5E'],
            });
          } catch (chartErr) {
            console.warn('Fallback ke shape container:', chartErr);
            slide.addShape(pptx.ShapeType.roundRect, {
              x: posX,
              y: posY,
              w: w,
              h: h,
              fill: { color: '0F172A' },
              line: { color: '334155', width: 1 },
            });
          }
          break;
        }

        case 'table': {
          const defaultTableText = `Indikator | Target | Realisasi | Status\nAkurasi Model | 95.0% | 99.4% | Tercapai\nLatensi Inferensi | < 20ms | 11.8ms | Optimal\nThroughput | 2.0x | 3.4x | Melampaui`;
          const tableRaw = el.content || defaultTableText;
          const rows = tableRaw
            .split('\n')
            .map((r: string) => r.trim())
            .filter((r: string) => r.length > 0)
            .map((r: string) => r.split('|').map((c: string) => c.trim()));

          if (rows.length > 0) {
            const tableData = rows.map((row: string[], rIdx: number) =>
              row.map((cell: string) => ({
                text: cell,
                options: {
                  bold: rIdx === 0,
                  color: rIdx === 0 ? 'A5B4FC' : cleanHex(el.color || '#F8FAFC'),
                  fill: rIdx === 0 ? { color: '1E1B4B' } : rIdx % 2 === 1 ? { color: '1E293B' } : { color: '0F172A' },
                  fontSize: el.fontSize ? Math.round(el.fontSize * 0.45) : 11,
                  align: 'left' as const,
                },
              }))
            );

            try {
              slide.addTable(tableData, {
                x: posX,
                y: posY,
                w: w,
                h: h,
                border: { type: 'solid', color: '334155', pt: 1 },
              });
            } catch (tblErr) {
              console.warn('Gagal menambahkan tabel pptx:', tblErr);
              slide.addShape(pptx.ShapeType.roundRect, {
                x: posX,
                y: posY,
                w: w,
                h: h,
                fill: { color: '0F172A' },
              });
            }
          }
          break;
        }

        case 'metric-card': {
          slide.addShape(pptx.ShapeType.roundRect, {
            x: posX,
            y: posY,
            w: w,
            h: h,
            fill: el.fill ? { color: cleanHex(el.fill) } : { color: '1E293B' },
            line: el.stroke ? { color: cleanHex(el.stroke), width: el.strokeWidth || 1 } : undefined,
          });

          // Big Metric Number
          slide.addText(el.content || '0', {
            x: posX,
            y: posY + (el.subTitle ? 0.08 : h * 0.25),
            w: w,
            h: el.subTitle ? h * 0.55 : h * 0.5,
            fontSize: el.fontSize ? Math.round(el.fontSize * 0.55) : 24,
            bold: true,
            color: cleanHex(el.color || '#38BDF8'),
            align: 'center',
            valign: 'middle',
          });

          // Subtitle
          if (el.subTitle) {
            slide.addText(el.subTitle, {
              x: posX,
              y: posY + h * 0.55,
              w: w,
              h: h * 0.35,
              fontSize: 11,
              color: '94A3B8',
              align: 'center',
              valign: 'top',
            });
          }
          break;
        }

        case 'avatar': {
          if (el.imageUrl) {
            try {
              slide.addImage({
                path: el.imageUrl,
                x: posX,
                y: posY,
                w: w,
                h: h,
                rounding: true,
              });
            } catch (avErr) {
              console.warn('Gagal menambahkan avatar image:', avErr);
              slide.addShape(pptx.ShapeType.ellipse, {
                x: posX,
                y: posY,
                w: w,
                h: h,
                fill: { color: cleanHex(el.fill || '#1E293B') },
                line: { color: cleanHex(el.stroke || '#6366F1'), width: el.strokeWidth || 2 },
              });
              slide.addText(el.content || 'DF', {
                x: posX,
                y: posY,
                w: w,
                h: h,
                fontSize: Math.round(Math.min(w, h) * 16) || 14,
                color: cleanHex(el.color || '#FFFFFF'),
                bold: true,
                align: 'center',
                valign: 'middle',
              });
            }
          } else {
            slide.addShape(pptx.ShapeType.ellipse, {
              x: posX,
              y: posY,
              w: w,
              h: h,
              fill: { color: cleanHex(el.fill || '#1E293B') },
              line: { color: cleanHex(el.stroke || '#6366F1'), width: el.strokeWidth || 2 },
            });
            slide.addText(el.content || 'DF', {
              x: posX,
              y: posY,
              w: w,
              h: h,
              fontSize: Math.round(Math.min(w, h) * 16) || 14,
              color: cleanHex(el.color || '#FFFFFF'),
              bold: true,
              align: 'center',
              valign: 'middle',
            });
          }

          // Online status badge dot
          slide.addShape(pptx.ShapeType.ellipse, {
            x: posX + w * 0.72,
            y: posY + h * 0.72,
            w: Math.max(0.12, w * 0.22),
            h: Math.max(0.12, h * 0.22),
            fill: { color: '10B981' },
            line: { color: '0F172A', width: 1.5 },
          });
          break;
        }

        case 'icon': {
          slide.addShape(pptx.ShapeType.ellipse, {
            x: posX,
            y: posY,
            w: w,
            h: h,
            fill: el.fill ? { color: cleanHex(el.fill) } : { color: '1E293B' },
            line: el.stroke ? { color: cleanHex(el.stroke), width: el.strokeWidth || 1 } : undefined,
          });

          slide.addText(el.iconName ? `★ ${el.iconName}` : '✦', {
            x: posX,
            y: posY,
            w: w,
            h: h,
            fontSize: Math.round(Math.min(w, h) * 14) || 16,
            color: cleanHex(el.color || '#818CF8'),
            align: 'center',
            valign: 'middle',
            bold: true,
          });
          break;
        }

        case 'toggle': {
          const isActive = el.content !== 'off';
          slide.addShape(pptx.ShapeType.roundRect, {
            x: posX,
            y: posY,
            w: w,
            h: h,
            rectRadius: 0.5,
            fill: { color: isActive ? cleanHex(el.fill || '#6366F1') : '334155' },
          });

          const knobSize = h * 0.75;
          const knobX = isActive ? posX + w - knobSize - (h * 0.12) : posX + (h * 0.12);
          const knobY = posY + (h * 0.125);
          slide.addShape(pptx.ShapeType.ellipse, {
            x: knobX,
            y: knobY,
            w: knobSize,
            h: knobSize,
            fill: { color: 'FFFFFF' },
          });
          break;
        }

        case 'heart': {
          slide.addShape(pptx.ShapeType.heart, {
            x: posX,
            y: posY,
            w: w,
            h: h,
            fill: el.fill ? { color: cleanHex(el.fill) } : { color: 'F43F5E' },
            line: el.stroke ? { color: cleanHex(el.stroke), width: el.strokeWidth || 1 } : undefined,
          });
          break;
        }

        case 'diamond': {
          slide.addShape(pptx.ShapeType.diamond, {
            x: posX,
            y: posY,
            w: w,
            h: h,
            fill: el.fill ? { color: cleanHex(el.fill) } : { color: '6366F1' },
            line: el.stroke ? { color: cleanHex(el.stroke), width: el.strokeWidth || 1 } : undefined,
          });
          break;
        }

        case 'speech-bubble': {
          slide.addShape(pptx.ShapeType.wedgeRoundRectCallout, {
            x: posX,
            y: posY,
            w: w,
            h: h,
            fill: el.fill ? { color: cleanHex(el.fill) } : { color: '1E293B' },
            line: el.stroke ? { color: cleanHex(el.stroke), width: el.strokeWidth || 1 } : { color: '6366F1', width: 1.5 },
          });
          if (el.content) {
            slide.addText(el.content, {
              x: posX,
              y: posY,
              w: w,
              h: h * 0.75,
              fontSize: el.fontSize ? Math.round(el.fontSize * 0.45) : 13,
              color: cleanHex(el.color || '#F8FAFC'),
              align: 'center',
              valign: 'middle',
            });
          }
          break;
        }

        case 'progress-bar': {
          const val = Math.min(100, Math.max(0, parseInt(el.content || '75', 10) || 75));
          // Outer container
          slide.addShape(pptx.ShapeType.roundRect, {
            x: posX,
            y: posY,
            w: w,
            h: h,
            fill: { color: '0F172A' },
            line: { color: '334155', width: 1 },
            rectRadius: 0.15,
          });
          // Label and % text
          slide.addText(
            [
              { text: el.subTitle || 'Progres Tugas', options: { color: 'CBD5E1', bold: true } },
              { text: `   ${val}%`, options: { color: '818CF8', bold: true } },
            ],
            {
              x: posX + 0.1,
              y: posY + 0.05,
              w: w - 0.2,
              h: h * 0.45,
              fontSize: 10,
              align: 'left',
              valign: 'middle',
            }
          );
          // Bar background
          const barTrackY = posY + h * 0.55;
          const barTrackH = Math.max(0.08, h * 0.25);
          slide.addShape(pptx.ShapeType.roundRect, {
            x: posX + 0.1,
            y: barTrackY,
            w: w - 0.2,
            h: barTrackH,
            fill: { color: '1E293B' },
            rectRadius: 0.5,
          });
          // Active bar
          slide.addShape(pptx.ShapeType.roundRect, {
            x: posX + 0.1,
            y: barTrackY,
            w: Math.max(0.1, (w - 0.2) * (val / 100)),
            h: barTrackH,
            fill: { color: '6366F1' },
            rectRadius: 0.5,
          });
          break;
        }

        case 'rating': {
          const score = Math.min(5, Math.max(1, Math.round(parseFloat(el.content || '5') || 5)));
          slide.addShape(pptx.ShapeType.roundRect, {
            x: posX,
            y: posY,
            w: w,
            h: h,
            fill: { color: '0F172A' },
            line: { color: '334155', width: 1 },
            rectRadius: 0.2,
          });
          const starsText = '★'.repeat(score) + '☆'.repeat(5 - score);
          slide.addText(
            [
              { text: starsText, options: { color: 'F59E0B', fontSize: 14 } },
              { text: el.subTitle ? `  ${el.subTitle}` : '', options: { color: '94A3B8', fontSize: 10 } },
            ],
            {
              x: posX + 0.1,
              y: posY,
              w: w - 0.2,
              h: h,
              align: 'left',
              valign: 'middle',
            }
          );
          break;
        }

        case 'alert-box': {
          slide.addShape(pptx.ShapeType.roundRect, {
            x: posX,
            y: posY,
            w: w,
            h: h,
            fill: { color: '1E1B4B' },
            line: { color: '6366F1', width: 1.5 },
            rectRadius: 0.15,
          });
          slide.addText(
            [
              { text: '💡  ', options: { fontSize: 12 } },
              { text: el.content || 'Informasi penting', options: { color: 'E2E8F0', fontSize: 11 } },
            ],
            {
              x: posX + 0.1,
              y: posY,
              w: w - 0.2,
              h: h,
              align: 'left',
              valign: 'middle',
            }
          );
          break;
        }

        case 'chat-bubble': {
          slide.addShape(pptx.ShapeType.roundRect, {
            x: posX,
            y: posY,
            w: w,
            h: h,
            fill: { color: '1E293B' },
            line: { color: '475569', width: 1 },
            rectRadius: 0.2,
          });
          slide.addText(
            [
              { text: (el.subTitle || 'User') + '\n', options: { color: '818CF8', bold: true, fontSize: 10 } },
              { text: el.content || 'Pesan chat...', options: { color: 'F8FAFC', fontSize: 11 } },
            ],
            {
              x: posX + 0.12,
              y: posY + 0.08,
              w: w - 0.24,
              h: h - 0.16,
              align: 'left',
              valign: 'top',
            }
          );
          break;
        }

        case 'code-snippet': {
          slide.addShape(pptx.ShapeType.roundRect, {
            x: posX,
            y: posY,
            w: w,
            h: h,
            fill: { color: '0A0F1D' },
            line: { color: '1E293B', width: 1 },
            rectRadius: 0.1,
          });
          slide.addText(el.content || 'console.log("Hello World");', {
            x: posX + 0.1,
            y: posY + 0.08,
            w: w - 0.2,
            h: h - 0.16,
            fontFace: 'Courier New',
            fontSize: 10,
            color: '38BDF8',
            align: 'left',
            valign: 'top',
          });
          break;
        }

        case 'qr-code': {
          const qrPng = getQrCodePngDataUrl(
            el.content || 'https://designflow.app',
            320,
            el.color || '#000000',
            el.fill || '#FFFFFF'
          );
          slide.addShape(pptx.ShapeType.roundRect, {
            x: posX,
            y: posY,
            w: w,
            h: h,
            fill: { color: cleanHex(el.fill || '#FFFFFF') },
            line: el.stroke ? { color: cleanHex(el.stroke), width: el.strokeWidth || 1 } : undefined,
            rectRadius: 0.12,
          });
          const captionHeight = el.subTitle ? 0.22 : 0;
          const qrSize = Math.max(0.3, Math.min(w - 0.16, h - 0.16 - captionHeight));
          try {
            slide.addImage({
              data: qrPng,
              x: posX + (w - qrSize) / 2,
              y: posY + 0.08,
              w: qrSize,
              h: qrSize,
            });
          } catch {}
          if (el.subTitle) {
            slide.addText(el.subTitle, {
              x: posX + 0.05,
              y: posY + h - 0.24,
              w: w - 0.1,
              h: 0.2,
              fontSize: 9,
              bold: true,
              color: cleanHex(el.color || '#0F172A'),
              align: 'center',
              valign: 'middle',
            });
          }
          break;
        }

        case 'card': {
          slide.addShape(pptx.ShapeType.roundRect, {
            x: posX,
            y: posY,
            w: w,
            h: h,
            fill: el.fill ? { color: cleanHex(el.fill) } : { color: '1E293B' },
            line: el.stroke ? { color: cleanHex(el.stroke), width: el.strokeWidth || 1 } : { color: '334155', width: 1 },
            rectRadius: 0.15,
          });

          if (el.content) {
            slide.addText(el.content, {
              x: posX,
              y: posY,
              w: w,
              h: h,
              fontSize: el.fontSize ? Math.round(el.fontSize * 0.45) : 14,
              color: cleanHex(el.color || '#FFFFFF'),
              bold: el.fontWeight === 'bold',
              align: (el.textAlign as any) || 'center',
              valign: 'middle',
            });
          }
          break;
        }

        case 'navbar': {
          slide.addShape(pptx.ShapeType.roundRect, {
            x: posX,
            y: posY,
            w: w,
            h: h,
            fill: el.fill ? { color: cleanHex(el.fill) } : { color: '0F172A' },
            line: el.stroke ? { color: cleanHex(el.stroke), width: el.strokeWidth || 1 } : { color: '1E293B', width: 1 },
            rectRadius: 0.1,
          });
          const brand = el.subTitle || 'App Branding';
          const navLinks = (el.content && el.content.trim() ? el.content : 'Home, Fitur, Harga')
            .split(/[,|]/)
            .map((s: string) => s.trim())
            .filter(Boolean);
          const cta = el.value !== undefined ? el.value : 'Masuk';
          slide.addText(`⚡ ${brand}`, {
            x: posX + 0.15,
            y: posY,
            w: Math.max(1.5, w * 0.35),
            h: h,
            fontSize: 12,
            bold: true,
            color: cleanHex(el.color || '#818CF8'),
            align: 'left',
            valign: 'middle',
          });
          const linksText = navLinks.join('    ') + (cta ? `    [${cta}]` : '');
          slide.addText(linksText, {
            x: posX + w * 0.4,
            y: posY,
            w: w * 0.58,
            h: h,
            fontSize: 10,
            color: 'CBD5E1',
            align: 'right',
            valign: 'middle',
          });
          break;
        }

        case 'bottom-nav': {
          slide.addShape(pptx.ShapeType.roundRect, {
            x: posX,
            y: posY,
            w: w,
            h: h,
            fill: el.fill ? { color: cleanHex(el.fill) } : { color: '0F172A' },
            line: el.stroke ? { color: cleanHex(el.stroke), width: el.strokeWidth || 1 } : { color: '1E293B', width: 1 },
            rectRadius: 0.1,
          });
          const tabs = (el.content && el.content.trim() ? el.content : 'Beranda, Eksplor, Dompet, Profil')
            .split(/[,|]/)
            .map((s: string) => s.trim())
            .filter(Boolean);
          slide.addText(tabs.join('    •    '), {
            x: posX,
            y: posY,
            w: w,
            h: h,
            fontSize: 10,
            bold: true,
            color: '818CF8',
            align: 'center',
            valign: 'middle',
          });
          break;
        }

        case 'radial-progress': {
          slide.addShape(pptx.ShapeType.roundRect, {
            x: posX,
            y: posY,
            w: w,
            h: h,
            fill: el.fill ? { color: cleanHex(el.fill) } : { color: '0F172A' },
            line: el.stroke ? { color: cleanHex(el.stroke), width: 1 } : { color: '334155', width: 1 },
            rectRadius: 0.15,
          });
          const pct = Math.min(100, Math.max(0, parseInt(el.content || '78', 10) || 78));
          slide.addText(`${pct}%`, {
            x: posX,
            y: posY + h * 0.15,
            w: w,
            h: h * 0.45,
            fontSize: 24,
            bold: true,
            color: cleanHex(el.color || '#6366F1'),
            align: 'center',
            valign: 'middle',
          });
          if (el.subTitle) {
            slide.addText(el.subTitle, {
              x: posX + 0.1,
              y: posY + h * 0.62,
              w: Math.max(0.5, w - 0.2),
              h: h * 0.3,
              fontSize: 10,
              bold: true,
              color: 'CBD5E1',
              align: 'center',
              valign: 'top',
            });
          }
          break;
        }

        case 'credit-card': {
          slide.addShape(pptx.ShapeType.roundRect, {
            x: posX,
            y: posY,
            w: w,
            h: h,
            fill: el.fill ? { color: cleanHex(el.fill) } : { color: '4F46E5' },
            line: { color: 'FFFFFF', width: 0.5 },
            rectRadius: 0.15,
          });
          // Gold Chip
          slide.addShape(pptx.ShapeType.roundRect, {
            x: posX + 0.2,
            y: posY + 0.2,
            w: 0.4,
            h: 0.28,
            fill: { color: 'F59E0B' },
            rectRadius: 0.05,
          });
          slide.addText('📶', {
            x: posX + w - 0.6,
            y: posY + 0.15,
            w: 0.4,
            h: 0.3,
            fontSize: 12,
            color: 'FFFFFF',
            align: 'right',
          });
          slide.addText(el.content || '•••• •••• •••• 5892', {
            x: posX + 0.2,
            y: posY + h * 0.42,
            w: w - 0.4,
            h: 0.4,
            fontSize: 14,
            bold: true,
            color: 'FFFFFF',
            align: 'left',
          });
          slide.addText(`${el.subTitle || 'CARDHOLDER'}        ${el.value || '09/29'}`, {
            x: posX + 0.2,
            y: posY + h - 0.45,
            w: w - 0.4,
            h: 0.3,
            fontSize: 9,
            bold: true,
            color: 'CBD5E1',
            align: 'left',
          });
          break;
        }

        case 'kpi-gauge': {
          slide.addShape(pptx.ShapeType.roundRect, {
            x: posX,
            y: posY,
            w: w,
            h: h,
            fill: el.fill ? { color: cleanHex(el.fill) } : { color: '0F172A' },
            line: { color: '334155', width: 1 },
            rectRadius: 0.15,
          });
          slide.addText(el.content || '94', {
            x: posX,
            y: posY + 0.15,
            w: w,
            h: h * 0.45,
            fontSize: 30,
            bold: true,
            color: '38BDF8',
            align: 'center',
            valign: 'middle',
          });
          slide.addText(el.subTitle || 'Skor Performa', {
            x: posX,
            y: posY + h * 0.55,
            w: w,
            h: 0.3,
            fontSize: 11,
            bold: true,
            color: 'FFFFFF',
            align: 'center',
          });
          slide.addText(`● ${el.value || 'Sangat Prima'}`, {
            x: posX,
            y: posY + h * 0.75,
            w: w,
            h: 0.25,
            fontSize: 9,
            color: '10B981',
            align: 'center',
          });
          break;
        }

        case 'poll-card': {
          slide.addShape(pptx.ShapeType.roundRect, {
            x: posX,
            y: posY,
            w: w,
            h: h,
            fill: el.fill ? { color: cleanHex(el.fill) } : { color: '0F172A' },
            line: { color: '334155', width: 1 },
            rectRadius: 0.12,
          });
          slide.addText(`📊 ${el.content || 'Pertanyaan Polling'}`, {
            x: posX + 0.15,
            y: posY + 0.1,
            w: w - 0.3,
            h: 0.35,
            fontSize: 11,
            bold: true,
            color: 'FFFFFF',
            align: 'left',
          });
          const opts = (el.subTitle || 'Opsi A (60%) | Opsi B (40%)').split('|').map((s: string) => s.trim()).filter(Boolean);
          opts.forEach((opt: string, i: number) => {
            const barY = posY + 0.45 + i * 0.4;
            if (barY < posY + h - 0.3) {
              slide.addShape(pptx.ShapeType.roundRect, {
                x: posX + 0.15,
                y: barY,
                w: w - 0.3,
                h: 0.32,
                fill: { color: '1E293B' },
                line: { color: '334155', width: 0.5 },
                rectRadius: 0.08,
              });
              slide.addText(`${opt}   ✓`, {
                x: posX + 0.25,
                y: barY,
                w: w - 0.5,
                h: 0.32,
                fontSize: 9,
                color: 'E2E8F0',
                valign: 'middle',
              });
            }
          });
          break;
        }

        case 'stepper': {
          slide.addShape(pptx.ShapeType.roundRect, {
            x: posX,
            y: posY,
            w: w,
            h: h,
            fill: el.fill ? { color: cleanHex(el.fill) } : { color: '0F172A' },
            line: { color: '334155', width: 1 },
            rectRadius: 0.1,
          });
          const steps = (el.content || '1. Akun | 2. Verifikasi | 3. Selesai').split('|').map((s: string) => s.trim()).filter(Boolean);
          const stepW = (w - 0.4) / steps.length;
          steps.forEach((st: string, i: number) => {
            slide.addText(st, {
              x: posX + 0.2 + i * stepW,
              y: posY,
              w: stepW,
              h: h,
              fontSize: 10,
              bold: true,
              color: i === 0 ? '6366F1' : 'CBD5E1',
              align: 'center',
              valign: 'middle',
            });
          });
          break;
        }

        case 'browser-mockup': {
          slide.addShape(pptx.ShapeType.roundRect, {
            x: posX,
            y: posY,
            w: w,
            h: h,
            fill: { color: '0A0F1D' },
            line: { color: '334155', width: 1 },
            rectRadius: 0.12,
          });
          // Browser Header
          slide.addShape(pptx.ShapeType.roundRect, {
            x: posX,
            y: posY,
            w: w,
            h: 0.35,
            fill: { color: '1E293B' },
            rectRadius: 0.12,
          });
          slide.addText(`● ● ●   ${el.subTitle || 'https://designflow.app'}`, {
            x: posX + 0.15,
            y: posY,
            w: w - 0.3,
            h: 0.35,
            fontSize: 9,
            color: '94A3B8',
            valign: 'middle',
          });
          slide.addText(el.content || 'Pratinjau Halaman Web', {
            x: posX + 0.2,
            y: posY + 0.4,
            w: w - 0.4,
            h: h - 0.5,
            fontSize: 12,
            color: 'CBD5E1',
            align: 'center',
            valign: 'middle',
          });
          break;
        }

        case 'toast-notification': {
          slide.addShape(pptx.ShapeType.roundRect, {
            x: posX,
            y: posY,
            w: w,
            h: h,
            fill: { color: '0F172A' },
            line: { color: '334155', width: 1 },
            rectRadius: 0.15,
          });
          slide.addText(`✓  ${el.subTitle || 'Notifikasi'}: ${el.content || 'Berhasil'}`, {
            x: posX + 0.15,
            y: posY,
            w: w - 0.3,
            h: h,
            fontSize: 10,
            bold: true,
            color: '34D399',
            align: 'left',
            valign: 'middle',
          });
          break;
        }

        case 'code-tabs': {
          slide.addShape(pptx.ShapeType.roundRect, {
            x: posX,
            y: posY,
            w: w,
            h: h,
            fill: { color: '0A0F1D' },
            line: { color: '334155', width: 1 },
            rectRadius: 0.12,
          });
          // Tab Header
          slide.addShape(pptx.ShapeType.roundRect, {
            x: posX,
            y: posY,
            w: w,
            h: 0.35,
            fill: { color: '1E293B' },
            rectRadius: 0.12,
          });
          const langs = (el.subTitle || 'TypeScript | Python | cURL').split('|').map((s: string) => s.trim()).filter(Boolean);
          slide.addText(langs.join('    '), {
            x: posX + 0.15,
            y: posY,
            w: w - 0.3,
            h: 0.35,
            fontSize: 9,
            bold: true,
            color: '818CF8',
            valign: 'middle',
          });
          slide.addText(el.content || 'const client = new DesignFlowClient();', {
            x: posX + 0.2,
            y: posY + 0.4,
            w: w - 0.4,
            h: h - 0.5,
            fontSize: 10,
            color: 'C7D2FE',
            valign: 'top',
          });
          break;
        }

        case 'audio-player': {
          slide.addShape(pptx.ShapeType.roundRect, {
            x: posX,
            y: posY,
            w: w,
            h: h,
            fill: { color: '0F172A' },
            line: { color: '334155', width: 1 },
            rectRadius: 0.15,
          });
          slide.addText(`▶  ${el.subTitle || 'Audio Track'}  (${el.value || '02:18 / 05:40'})`, {
            x: posX + 0.15,
            y: posY,
            w: w - 0.3,
            h: h,
            fontSize: 11,
            bold: true,
            color: '818CF8',
            align: 'left',
            valign: 'middle',
          });
          break;
        }

        case 'segmented-control': {
          slide.addShape(pptx.ShapeType.roundRect, {
            x: posX,
            y: posY,
            w: w,
            h: h,
            fill: { color: '0F172A' },
            line: { color: '334155', width: 1 },
            rectRadius: 0.12,
          });
          const opts = (el.content || 'Bulanan | Tahunan | Seumur Hidup').split('|').map((s: string) => s.trim()).filter(Boolean);
          slide.addText(opts.join('   |   '), {
            x: posX,
            y: posY,
            w: w,
            h: h,
            fontSize: 10,
            bold: true,
            color: 'E2E8F0',
            align: 'center',
            valign: 'middle',
          });
          break;
        }

        case 'avatar-stack': {
          slide.addShape(pptx.ShapeType.roundRect, {
            x: posX,
            y: posY,
            w: w,
            h: h,
            fill: { color: '0F172A' },
            line: { color: '334155', width: 1 },
            rectRadius: 0.12,
          });
          const names = (el.content || 'Alex | Maya | Budi | Sarah').split('|').map((s: string) => s.trim()).filter(Boolean);
          const title = el.subTitle || 'Tim Desain';
          slide.addText(`👥 [ ${names.slice(0, 3).join(', ')} ]  ${el.value || '+5'}  •  ${title}`, {
            x: posX + 0.15,
            y: posY,
            w: w - 0.3,
            h: h,
            fontSize: 10,
            bold: true,
            color: 'CBD5E1',
            align: 'left',
            valign: 'middle',
          });
          break;
        }

        case 'slider': {
          slide.addShape(pptx.ShapeType.roundRect, {
            x: posX,
            y: posY,
            w: w,
            h: h,
            fill: { color: '0F172A' },
            line: { color: '334155', width: 1 },
            rectRadius: 0.12,
          });
          const val = Math.min(100, Math.max(0, parseInt(el.content || '65', 10) || 65));
          const label = el.subTitle || 'Kapasitas Server';
          slide.addText(`${label}  (${val}%)`, {
            x: posX + 0.15,
            y: posY + 0.08,
            w: w - 0.3,
            h: 0.25,
            fontSize: 10,
            bold: true,
            color: '818CF8',
            align: 'left',
          });
          const trackY = posY + h * 0.52;
          const trackH = 0.08;
          const trackW = w - 0.3;
          slide.addShape(pptx.ShapeType.roundRect, {
            x: posX + 0.15,
            y: trackY,
            w: trackW,
            h: trackH,
            fill: { color: '1E293B' },
            rectRadius: 0.04,
          });
          slide.addShape(pptx.ShapeType.roundRect, {
            x: posX + 0.15,
            y: trackY,
            w: Math.max(0.05, trackW * (val / 100)),
            h: trackH,
            fill: { color: '6366F1' },
            rectRadius: 0.04,
          });
          slide.addShape(pptx.ShapeType.ellipse, {
            x: posX + 0.15 + (trackW * (val / 100)) - 0.08,
            y: trackY - 0.04,
            w: 0.16,
            h: 0.16,
            fill: { color: 'FFFFFF' },
            line: { color: '4F46E5', width: 1.5 },
          });
          break;
        }

        case 'rating': {
          slide.addShape(pptx.ShapeType.roundRect, {
            x: posX,
            y: posY,
            w: w,
            h: h,
            fill: { color: '0F172A' },
            line: { color: '334155', width: 1 },
            rectRadius: 0.12,
          });
          const score = el.content || '4.9';
          const label = el.subTitle || '(2.5k ulasan)';
          slide.addText(`⭐ ⭐ ⭐ ⭐ ⭐   ${score}   ${label}`, {
            x: posX + 0.15,
            y: posY,
            w: w - 0.3,
            h: h,
            fontSize: 11,
            bold: true,
            color: 'FBBF24',
            align: 'left',
            valign: 'middle',
          });
          break;
        }

        case 'accordion-item': {
          slide.addShape(pptx.ShapeType.roundRect, {
            x: posX,
            y: posY,
            w: w,
            h: h,
            fill: { color: '1E293B' },
            line: { color: '334155', width: 1 },
            rectRadius: 0.12,
          });
          const isOpen = el.value !== 'closed';
          const title = el.subTitle || 'Pertanyaan yang Sering Diajukan (FAQ)';
          const chevron = isOpen ? '▲' : '▼';

          if (!isOpen) {
            slide.addText(`${title}   ${chevron}`, {
              x: posX + 0.15,
              y: posY,
              w: w - 0.3,
              h: h,
              fontSize: 10,
              bold: true,
              color: 'F1F5F9',
              align: 'left',
              valign: 'middle',
            });
          } else {
            slide.addText(`${title}   ${chevron}`, {
              x: posX + 0.15,
              y: posY + 0.08,
              w: w - 0.3,
              h: 0.3,
              fontSize: 10,
              bold: true,
              color: '818CF8',
              align: 'left',
            });
            const answer = el.content || 'Jawaban lengkap dan penjelasan rinci mengenai topik terkait.';
            slide.addText(answer, {
              x: posX + 0.15,
              y: posY + 0.38,
              w: w - 0.3,
              h: Math.max(0.3, h - 0.45),
              fontSize: 9,
              color: 'CBD5E1',
              align: 'left',
            });
          }
          break;
        }

        case 'rect':
        default: {
          const minDim = Math.min(el.width, el.height) || 1;
          const isCircle =
            (el as any).type === 'circle' ||
            (el.borderRadius !== undefined && (el.borderRadius >= minDim / 2 || el.borderRadius >= 500));

          const shapeType = isCircle
            ? pptx.ShapeType.ellipse
            : el.borderRadius && el.borderRadius > 0
              ? pptx.ShapeType.roundRect
              : pptx.ShapeType.rect;

          const transparency = extractTransparency(el.fill, el.opacity);

          slide.addShape(shapeType, {
            x: posX,
            y: posY,
            w: w,
            h: h,
            fill: el.fill ? { color: cleanHex(el.fill), transparency } : { color: '1E293B', transparency },
            line: el.stroke ? { color: cleanHex(el.stroke), width: el.strokeWidth || 1 } : undefined,
            rectRadius: !isCircle && el.borderRadius ? Math.min(0.5, el.borderRadius / minDim) : undefined,
          });

          if (el.content) {
            slide.addText(el.content, {
              x: posX,
              y: posY,
              w: w,
              h: h,
              fontSize: el.fontSize ? Math.max(8, Math.round(el.fontSize * fontScale)) : 12,
              fontFace: el.fontFamily || 'Inter',
              color: cleanHex(el.color || '#FFFFFF'),
              bold: el.fontWeight === 'bold',
              align: (el.textAlign as any) || 'center',
              valign: 'middle',
              margin: 0,
              wrap: true,
            });
          }
          break;
        }
      }
    }

    // Export Speaker Notes (Native PowerPoint Notes Pane)
    if (slideData.notes && slideData.notes.trim()) {
      try {
        slide.addNotes(slideData.notes.trim());
      } catch (noteErr) {
        console.warn('Gagal menambahkan speaker notes pptx:', noteErr);
      }
    }

    // Watermark overlay for Vector mode
    if (options?.watermarkText && options.watermarkText.trim()) {
      try {
        slide.addText(options.watermarkText.trim().toUpperCase(), {
          x: 0.5,
          y: Math.max(0.5, pageH * 0.25),
          w: Math.max(1, pageW - 1.0),
          h: Math.max(1, pageH * 0.5),
          align: 'center',
          valign: 'middle',
          rotate: 330,
          fontSize: Math.max(24, Math.round(pageW * 4.5)),
          bold: true,
          color: '94A3B8',
          transparency: 75,
        });
      } catch (wmErr) {
        console.warn('Gagal menambahkan watermark pptx:', wmErr);
      }
    }

    // Dynamic Slide Numbers in PPTX export
    const showSlideNum = project.showSlideNumbers ?? false;
    const skipCover = project.skipCoverSlideNumber ?? true;
    const isCover = slideIndex === 0;

    if (showSlideNum && !(skipCover && isCover)) {
      try {
        const format = project.slideNumberFormat ?? 'current_total';
        const position = project.slideNumberPosition ?? 'bottom-right';
        const slideNumText =
          format === 'current'
            ? `${slideIndex + 1}`
            : `${slideIndex + 1} / ${slides.length}`;

        let numX = pageW - 1.5;
        let numY = pageH - 0.45;
        let numAlign: 'left' | 'center' | 'right' = 'right';

        if (position === 'bottom-left') {
          numX = 0.3;
          numY = pageH - 0.45;
          numAlign = 'left';
        } else if (position === 'bottom-center') {
          numX = (pageW - 1.2) / 2;
          numY = pageH - 0.45;
          numAlign = 'center';
        } else if (position === 'top-right') {
          numX = pageW - 1.5;
          numY = 0.3;
          numAlign = 'right';
        }

        slide.addText(slideNumText, {
          x: numX,
          y: numY,
          w: 1.2,
          h: 0.35,
          fontSize: 10,
          fontFace: 'Arial',
          bold: true,
          color: '94A3B8',
          align: numAlign,
          valign: 'middle',
          fill: { color: '0F172A', transparency: 30 },
        });
      } catch (numErr) {
        console.warn('Gagal menambahkan nomor slide pptx:', numErr);
      }
    }
  }

  const fileName = `${(project.title || 'presentasi').toLowerCase().replace(/[^a-z0-9]/g, '_')}_presentation.pptx`;
  await pptx.writeFile({ fileName });
}

function extractTransparency(colorStr?: string, opacity?: number): number {
  let alpha = 1.0;
  if (opacity !== undefined && opacity !== null) {
    alpha = opacity;
  }
  if (colorStr) {
    const trimmed = colorStr.trim();
    if (trimmed.startsWith('#') && trimmed.length === 9) {
      const hexA = trimmed.substring(7, 9);
      const parsedA = parseInt(hexA, 16) / 255;
      alpha *= parsedA;
    } else if (trimmed.startsWith('rgba')) {
      const match = trimmed.match(/rgba\s*\(\s*\d+\s*,\s*\d+\s*,\s*\d+\s*,\s*([\d.]+)\s*\)/);
      if (match && match[1]) {
        alpha *= parseFloat(match[1]);
      }
    }
  }
  return Math.min(100, Math.max(0, Math.round((1 - alpha) * 100)));
}

function cleanHex(hex?: string): string {
  if (!hex) return 'FFFFFF';
  let cleaned = hex.trim();
  if (cleaned.startsWith('rgba')) {
    const match = cleaned.match(/rgba\s*\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/);
    if (match) {
      const r = parseInt(match[1]).toString(16).padStart(2, '0');
      const g = parseInt(match[2]).toString(16).padStart(2, '0');
      const b = parseInt(match[3]).toString(16).padStart(2, '0');
      return (r + g + b).toUpperCase();
    }
  }
  if (cleaned.startsWith('rgb')) {
    const match = cleaned.match(/rgb\s*\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/);
    if (match) {
      const r = parseInt(match[1]).toString(16).padStart(2, '0');
      const g = parseInt(match[2]).toString(16).padStart(2, '0');
      const b = parseInt(match[3]).toString(16).padStart(2, '0');
      return (r + g + b).toUpperCase();
    }
  }
  cleaned = cleaned.replace('#', '').trim();
  if (cleaned.length === 3) {
    cleaned = cleaned.split('').map(c => c + c).join('');
  }
  return cleaned.substring(0, 6).toUpperCase();
}
