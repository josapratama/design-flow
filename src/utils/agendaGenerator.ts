import { Slide, DesignProject } from '../types';
import { genSlideId } from './id';
import { createAgendaSlide, PALETTES } from '../templates/templateBuilder';

/**
 * Scans all content slides in a project and automatically constructs
 * a cohesive, interactive Agenda / Table of Contents slide with clickable
 * prototyping hotspots linking to their respective slides.
 */
export function generateSmartAgendaSlide(project: DesignProject): Slide {
  const newId = genSlideId();

  // Filter out cover slide and closing slides
  const candidates = project.slides.filter((s, idx) => {
    if (idx === 0 && project.slides.length > 1) return false;
    const lower = (s.title || '').toLowerCase();
    if (
      lower.includes('terima kasih') ||
      lower.includes('tanya jawab') ||
      lower.includes('agenda') ||
      lower.includes('q&a')
    ) {
      return false;
    }
    return true;
  });

  const selectedSlides = (candidates.length > 0 ? candidates : project.slides).slice(0, 6);

  const items = selectedSlides.map((s, idx) => {
    const num = String(idx + 1).padStart(2, '0');
    // Extract description from a candidate subtitle text element
    const subEl = s.elements.find(
      (e) =>
        e.type === 'text' &&
        e.fontSize !== undefined &&
        e.fontSize >= 16 &&
        e.fontSize <= 28 &&
        Boolean(e.content) &&
        e.content !== s.title
    );
    const desc = subEl?.content ? subEl.content.slice(0, 75) : 'Pembahasan terperinci dan uraian poin materi inti.';
    return {
      number: num,
      title: s.title || `Topik Bagian ${num}`,
      desc,
      linkToSlideId: s.id,
    };
  });

  // Choose harmonious palette based on active slide or project background
  const activeSlide = project.slides.find((s) => s.id === project.activeSlideId) || project.slides[0];
  const isLight = Boolean(activeSlide?.background && (activeSlide.background.startsWith('#f') || activeSlide.background.startsWith('#e')));
  const palette = isLight ? PALETTES.minimalLight : PALETTES.cyberDark;

  const agendaSlide = createAgendaSlide(newId, palette, {
    kicker: 'STRUKTUR & AGENDA',
    title: 'Ikhtisar & Alur Presentasi',
    subtitle: 'Topik utama yang disajikan secara sistematis dalam sesi ini',
    items,
  });

  // Attach prototyping links to agenda cards so presenter/viewer can jump straight to the topic
  agendaSlide.elements = agendaSlide.elements.map((el) => {
    const cardMatch = el.id.match(/_card_(\d+)$/);
    const titleMatch = el.id.match(/_item_title_(\d+)$/);
    const numMatch = el.id.match(/_num_(\d+)$/);
    const idxStr = (cardMatch || titleMatch || numMatch)?.[1];
    if (idxStr !== undefined) {
      const targetItem = items[parseInt(idxStr, 10)];
      if (targetItem?.linkToSlideId) {
        return { ...el, linkToSlideId: targetItem.linkToSlideId };
      }
    }
    return el;
  });

  return agendaSlide;
}
