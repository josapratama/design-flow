import { Slide, DesignElement, DesignMode } from '../types';
import { TemplateDefinition } from './decks/types';

export interface Palette {
  bg: string;
  cardBg: string;
  cardStroke?: string;
  cardStrokeWidth?: number;
  text: string;
  subtext: string;
  primary: string;
  accent: string;
  kicker: string;
  tagBg?: string;
  cardRadius?: number;
}

export const PALETTES: Record<string, Palette> = {
  cyberDark: {
    bg: '#0b0f19',
    cardBg: '#131b2e',
    cardStroke: '#1e293b',
    cardStrokeWidth: 1,
    text: '#f8fafc',
    subtext: '#94a3b8',
    primary: '#38bdf8',
    accent: '#818cf8',
    kicker: '#38bdf8',
    tagBg: '#0f2942',
    cardRadius: 16,
  },
  midnightPurple: {
    bg: '#090514',
    cardBg: '#130924',
    cardStroke: '#271447',
    cardStrokeWidth: 1,
    text: '#f8fafc',
    subtext: '#c4b5fd',
    primary: '#c084fc',
    accent: '#ec4899',
    kicker: '#d8b4fe',
    tagBg: '#2a1147',
    cardRadius: 18,
  },
  deepOcean: {
    bg: '#06121e',
    cardBg: '#0d2033',
    cardStroke: '#163854',
    cardStrokeWidth: 1,
    text: '#f0fdf4',
    subtext: '#7dd3fc',
    primary: '#06b6d4',
    accent: '#10b981',
    kicker: '#22d3ee',
    tagBg: '#0e334a',
    cardRadius: 16,
  },
  editorialLight: {
    bg: '#faf8f5',
    cardBg: '#ffffff',
    cardStroke: '#e4e4e7',
    cardStrokeWidth: 1,
    text: '#18181b',
    subtext: '#52525b',
    primary: '#2563eb',
    accent: '#f97316',
    kicker: '#2563eb',
    tagBg: '#eff6ff',
    cardRadius: 12,
  },
  cleanMinimalDark: {
    bg: '#121214',
    cardBg: '#1a1a1e',
    cardStroke: '#27272a',
    cardStrokeWidth: 1,
    text: '#ffffff',
    subtext: '#a1a1aa',
    primary: '#ffffff',
    accent: '#6366f1',
    kicker: '#a1a1aa',
    tagBg: '#27272a',
    cardRadius: 14,
  },
  corporateNavy: {
    bg: '#091428',
    cardBg: '#102140',
    cardStroke: '#1e3a66',
    cardStrokeWidth: 1,
    text: '#ffffff',
    subtext: '#93c5fd',
    primary: '#3b82f6',
    accent: '#60a5fa',
    kicker: '#60a5fa',
    tagBg: '#173059',
    cardRadius: 14,
  },
  academicBurgundy: {
    bg: '#180d13',
    cardBg: '#291420',
    cardStroke: '#431f33',
    cardStrokeWidth: 1,
    text: '#fff1f2',
    subtext: '#fda4af',
    primary: '#f43f5e',
    accent: '#fb7185',
    kicker: '#fb7185',
    tagBg: '#3d182b',
    cardRadius: 16,
  },
  emeraldFintech: {
    bg: '#061a14',
    cardBg: '#0b2e24',
    cardStroke: '#144a3b',
    cardStrokeWidth: 1,
    text: '#ecfdf5',
    subtext: '#6ee7b7',
    primary: '#10b981',
    accent: '#34d399',
    kicker: '#34d399',
    tagBg: '#0f3d30',
    cardRadius: 16,
  },
  amberWarmth: {
    bg: '#18140c',
    cardBg: '#292114',
    cardStroke: '#45351a',
    cardStrokeWidth: 1,
    text: '#fef3c7',
    subtext: '#fcd34d',
    primary: '#f59e0b',
    accent: '#fbbf24',
    kicker: '#fbbf24',
    tagBg: '#3d2e14',
    cardRadius: 16,
  },
  neoBrutalist: {
    bg: '#f8fafc',
    cardBg: '#ffffff',
    cardStroke: '#000000',
    cardStrokeWidth: 2,
    text: '#000000',
    subtext: '#334155',
    primary: '#2563eb',
    accent: '#ef4444',
    kicker: '#2563eb',
    tagBg: '#dbeafe',
    cardRadius: 6,
  },
};

export function makeEl(
  id: string,
  type: DesignElement['type'],
  x: number,
  y: number,
  width: number,
  height: number,
  props: Partial<DesignElement> = {}
): DesignElement {
  return {
    id,
    type,
    name: props.name ?? type,
    x,
    y,
    width,
    height,
    zIndex: props.zIndex ?? 1,
    content: props.content ?? '',
    fill: props.fill ?? 'transparent',
    color: props.color ?? '#f8fafc',
    fontSize: props.fontSize ?? 16,
    fontWeight: props.fontWeight ?? 'normal',
    textAlign: props.textAlign ?? 'left',
    borderRadius: props.borderRadius ?? 0,
    shadow: props.shadow,
    opacity: props.opacity ?? 1,
    ...props,
  };
}

export function makeSlide(
  id: string,
  title: string,
  background: string,
  elements: DesignElement[],
  notes: string = ''
): Slide {
  return {
    id,
    title,
    background,
    width: 1920,
    height: 1080,
    presetName: 'Slide 16:9 (FHD)',
    transition: 'fade',
    notes,
    elements,
  };
}

// ==========================================
// REUSABLE SLIDE GENERATORS FOR REAL DECKS
// ==========================================

export function createCoverSlide(
  id: string,
  p: Palette,
  opts: {
    kicker: string;
    title: string;
    subtitle: string;
    author: string;
    institutionOrRole: string;
    badgeText?: string;
    notes?: string;
  }
): Slide {
  const titleLines = Math.max(1, Math.ceil(opts.title.length / 28));
  const titleHeight = Math.max(150, titleLines * 68);
  const subY = Math.max(480, 270 + titleHeight + 20);
  const subLines = Math.max(1, Math.ceil(opts.subtitle.length / 52));
  const subHeight = Math.max(70, subLines * 32);
  const authorCardY = Math.max(680, subY + subHeight + 25);

  const elements: DesignElement[] = [
    // Background glowing decorative accent shape
    makeEl(`${id}_bg_accent`, 'rect', 1250, 150, 520, 520, {
      fill: p.tagBg ?? p.cardBg,
      borderRadius: 260,
      opacity: 0.35,
      zIndex: 1,
    }),
    makeEl(`${id}_bg_accent2`, 'rect', 1450, 400, 360, 360, {
      fill: p.primary,
      borderRadius: 180,
      opacity: 0.12,
      zIndex: 1,
    }),
    // Kicker / Category tag
    makeEl(`${id}_kicker`, 'text', 160, 220, 800, 32, {
      content: opts.kicker.toUpperCase(),
      fontSize: 16,
      fontWeight: 'bold',
      color: p.kicker,
      zIndex: 2,
    }),
    // Main Display Title
    makeEl(`${id}_title`, 'text', 160, 270, 1150, titleHeight, {
      content: opts.title,
      fontSize: 56,
      fontWeight: 'bold',
      color: p.text,
      zIndex: 2,
    }),
    // Subtitle Description
    makeEl(`${id}_sub`, 'text', 160, subY, 1050, subHeight, {
      content: opts.subtitle,
      fontSize: 24,
      color: p.subtext,
      zIndex: 2,
    }),
    // Author Card Container
    makeEl(`${id}_author_card`, 'rect', 160, authorCardY, 580, 120, {
      fill: p.cardBg,
      stroke: p.cardStroke,
      strokeWidth: p.cardStrokeWidth ?? 1,
      borderRadius: p.cardRadius ?? 14,
      zIndex: 2,
    }),
    makeEl(`${id}_author_name`, 'text', 190, authorCardY + 25, 520, 35, {
      content: opts.author,
      fontSize: 20,
      fontWeight: 'bold',
      color: p.text,
      zIndex: 3,
    }),
    makeEl(`${id}_author_role`, 'text', 190, authorCardY + 65, 520, 30, {
      content: opts.institutionOrRole,
      fontSize: 16,
      color: p.subtext,
      zIndex: 3,
    }),
  ];

  if (opts.badgeText) {
    const badgeTextWidth = Math.max(220, Math.ceil((opts.badgeText.length + 4) * 9.5));
    const badgeBgWidth = badgeTextWidth + 36;
    elements.push(
      makeEl(`${id}_badge_bg`, 'rect', 160, 150, badgeBgWidth, 42, {
        fill: p.tagBg ?? p.cardBg,
        borderRadius: 21,
        stroke: p.cardStroke,
        strokeWidth: p.cardStrokeWidth ?? 1,
        zIndex: 2,
      }),
      makeEl(`${id}_badge_txt`, 'text', 178, 156, badgeTextWidth, 30, {
        content: `✦ ${opts.badgeText}`,
        fontSize: 14,
        fontWeight: 'bold',
        color: p.primary,
        zIndex: 3,
      })
    );
  }

  return makeSlide(id, 'Halaman Judul & Cover', p.bg, elements, opts.notes ?? 'Slide pembuka presentasi.');
}

export function createAgendaSlide(
  id: string,
  p: Palette,
  opts: {
    kicker?: string;
    title: string;
    subtitle?: string;
    items: Array<{ number: string; title: string; desc: string }>;
    notes?: string;
  }
): Slide {
  const elements: DesignElement[] = [
    makeEl(`${id}_kicker`, 'text', 160, 120, 600, 28, {
      content: (opts.kicker ?? 'STRUKTUR MATERI').toUpperCase(),
      fontSize: 15,
      fontWeight: 'bold',
      color: p.kicker,
      zIndex: 2,
    }),
    makeEl(`${id}_title`, 'text', 160, 155, 1200, 65, {
      content: opts.title,
      fontSize: 42,
      fontWeight: 'bold',
      color: p.text,
      zIndex: 2,
    }),
  ];

  if (opts.subtitle) {
    elements.push(
      makeEl(`${id}_sub`, 'text', 160, 225, 1200, 40, {
        content: opts.subtitle,
        fontSize: 20,
        color: p.subtext,
        zIndex: 2,
      })
    );
  }

  const startY = opts.subtitle ? 300 : 260;
  const cardWidth = 760;
  const cardHeight = 130;
  const gapY = 25;
  const gapX = 40;

  opts.items.forEach((item, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const x = 160 + col * (cardWidth + gapX);
    const y = startY + row * (cardHeight + gapY);

    elements.push(
      makeEl(`${id}_card_${idx}`, 'rect', x, y, cardWidth, cardHeight, {
        fill: p.cardBg,
        stroke: p.cardStroke,
      strokeWidth: p.cardStrokeWidth ?? 1,
        borderRadius: p.cardRadius ?? 14,
        zIndex: 2,
      }),
      makeEl(`${id}_num_${idx}`, 'text', x + 30, y + 25, 70, 50, {
        content: item.number,
        fontSize: 32,
        fontWeight: 'bold',
        color: p.primary,
        zIndex: 3,
      }),
      makeEl(`${id}_item_title_${idx}`, 'text', x + 110, y + 25, 620, 35, {
        content: item.title,
        fontSize: 22,
        fontWeight: 'bold',
        color: p.text,
        zIndex: 3,
      }),
      makeEl(`${id}_item_desc_${idx}`, 'text', x + 110, y + 65, 620, 45, {
        content: item.desc,
        fontSize: 16,
        color: p.subtext,
        zIndex: 3,
      })
    );
  });

  return makeSlide(id, 'Agenda & Daftar Isi', p.bg, elements, opts.notes ?? 'Ikhtisar bab dan topik pembahasan.');
}

export function createProblemSlide(
  id: string,
  p: Palette,
  opts: {
    kicker?: string;
    title: string;
    leadText?: string;
    cards: Array<{ tag: string; title: string; desc: string; metric?: string }>;
    notes?: string;
  }
): Slide {
  const elements: DesignElement[] = [
    makeEl(`${id}_kicker`, 'text', 160, 120, 600, 28, {
      content: (opts.kicker ?? 'LATAR BELAKANG & MASALAH').toUpperCase(),
      fontSize: 15,
      fontWeight: 'bold',
      color: p.kicker,
      zIndex: 2,
    }),
    makeEl(`${id}_title`, 'text', 160, 155, 1400, 65, {
      content: opts.title,
      fontSize: 42,
      fontWeight: 'bold',
      color: p.text,
      zIndex: 2,
    }),
  ];

  if (opts.leadText) {
    elements.push(
      makeEl(`${id}_lead`, 'text', 160, 225, 1400, 50, {
        content: opts.leadText,
        fontSize: 20,
        color: p.subtext,
        zIndex: 2,
      })
    );
  }

  const startY = opts.leadText ? 310 : 260;
  const count = opts.cards.length;
  const totalW = 1600;
  const gap = 30;
  const cardW = Math.floor((totalW - (count - 1) * gap) / count);
  const cardH = 460;

  opts.cards.forEach((card, idx) => {
    const x = 160 + idx * (cardW + gap);
    elements.push(
      makeEl(`${id}_pcard_${idx}`, 'rect', x, startY, cardW, cardH, {
        fill: p.cardBg,
        stroke: p.cardStroke,
      strokeWidth: p.cardStrokeWidth ?? 1,
        borderRadius: p.cardRadius ?? 16,
        zIndex: 2,
      }),
      makeEl(`${id}_ptag_${idx}`, 'text', x + 30, startY + 30, cardW - 60, 26, {
        content: card.tag.toUpperCase(),
        fontSize: 14,
        fontWeight: 'bold',
        color: '#f87171',
        zIndex: 3,
      }),
      makeEl(`${id}_ptitle_${idx}`, 'text', x + 30, startY + 70, cardW - 60, 70, {
        content: card.title,
        fontSize: 24,
        fontWeight: 'bold',
        color: p.text,
        zIndex: 3,
      }),
      makeEl(`${id}_pdesc_${idx}`, 'text', x + 30, startY + 155, cardW - 60, 180, {
        content: card.desc,
        fontSize: 17,
        color: p.subtext,
        zIndex: 3,
      })
    );

    if (card.metric) {
      elements.push(
        makeEl(`${id}_pmetric_box_${idx}`, 'rect', x + 30, startY + 355, cardW - 60, 70, {
          fill: p.tagBg ?? '#3b161e',
          borderRadius: 10,
          zIndex: 3,
        }),
        makeEl(`${id}_pmetric_txt_${idx}`, 'text', x + 45, startY + 372, cardW - 90, 35, {
          content: card.metric,
          fontSize: 18,
          fontWeight: 'bold',
          color: '#fca5a5',
          textAlign: 'center',
          zIndex: 4,
        })
      );
    }
  });

  return makeSlide(id, 'Tantangan & Rumusan Masalah', p.bg, elements, opts.notes ?? 'Analisis urgensi dan kendala utama.');
}

export function createSolutionSlide(
  id: string,
  p: Palette,
  opts: {
    kicker?: string;
    title: string;
    leadText?: string;
    pillars: Array<{ tag: string; title: string; desc: string; highlight: string }>;
    notes?: string;
  }
): Slide {
  const elements: DesignElement[] = [
    makeEl(`${id}_kicker`, 'text', 160, 120, 600, 28, {
      content: (opts.kicker ?? 'SOLUSI TERINTEGRASI').toUpperCase(),
      fontSize: 15,
      fontWeight: 'bold',
      color: p.kicker,
      zIndex: 2,
    }),
    makeEl(`${id}_title`, 'text', 160, 155, 1400, 65, {
      content: opts.title,
      fontSize: 42,
      fontWeight: 'bold',
      color: p.text,
      zIndex: 2,
    }),
  ];

  if (opts.leadText) {
    elements.push(
      makeEl(`${id}_lead`, 'text', 160, 225, 1400, 50, {
        content: opts.leadText,
        fontSize: 20,
        color: p.subtext,
        zIndex: 2,
      })
    );
  }

  const startY = opts.leadText ? 310 : 260;
  const count = opts.pillars.length;
  const totalW = 1600;
  const gap = 30;
  const cardW = Math.floor((totalW - (count - 1) * gap) / count);
  const cardH = 460;

  opts.pillars.forEach((pillar, idx) => {
    const x = 160 + idx * (cardW + gap);
    elements.push(
      makeEl(`${id}_scard_${idx}`, 'rect', x, startY, cardW, cardH, {
        fill: p.cardBg,
        stroke: p.cardStroke,
      strokeWidth: p.cardStrokeWidth ?? 1,
        borderRadius: p.cardRadius ?? 16,
        zIndex: 2,
      }),
      makeEl(`${id}_stag_${idx}`, 'text', x + 30, startY + 30, cardW - 60, 26, {
        content: `PILAR 0${idx + 1} • ${pillar.tag.toUpperCase()}`,
        fontSize: 13,
        fontWeight: 'bold',
        color: p.primary,
        zIndex: 3,
      }),
      makeEl(`${id}_stitle_${idx}`, 'text', x + 30, startY + 70, cardW - 60, 70, {
        content: pillar.title,
        fontSize: 24,
        fontWeight: 'bold',
        color: p.text,
        zIndex: 3,
      }),
      makeEl(`${id}_sdesc_${idx}`, 'text', x + 30, startY + 155, cardW - 60, 180, {
        content: pillar.desc,
        fontSize: 17,
        color: p.subtext,
        zIndex: 3,
      }),
      makeEl(`${id}_shigh_box_${idx}`, 'rect', x + 30, startY + 355, cardW - 60, 70, {
        fill: p.tagBg ?? p.cardBg,
        borderRadius: 10,
        zIndex: 3,
      }),
      makeEl(`${id}_shigh_txt_${idx}`, 'text', x + 45, startY + 372, cardW - 90, 35, {
        content: `✓ ${pillar.highlight}`,
        fontSize: 16,
        fontWeight: 'bold',
        color: p.accent,
        textAlign: 'center',
        zIndex: 4,
      })
    );
  });

  return makeSlide(id, 'Pilar Solusi & Keunggulan', p.bg, elements, opts.notes ?? 'Arsitektur dan solusi yang ditawarkan.');
}

export function createMetricsSlide(
  id: string,
  p: Palette,
  opts: {
    kicker?: string;
    title: string;
    subtitle?: string;
    metrics: Array<{ value: string; label: string; trend?: string; desc: string }>;
    notes?: string;
  }
): Slide {
  const elements: DesignElement[] = [
    makeEl(`${id}_kicker`, 'text', 160, 120, 600, 28, {
      content: (opts.kicker ?? 'METRIK & PERFORMA').toUpperCase(),
      fontSize: 15,
      fontWeight: 'bold',
      color: p.kicker,
      zIndex: 2,
    }),
    makeEl(`${id}_title`, 'text', 160, 155, 1400, 65, {
      content: opts.title,
      fontSize: 42,
      fontWeight: 'bold',
      color: p.text,
      zIndex: 2,
    }),
  ];

  if (opts.subtitle) {
    elements.push(
      makeEl(`${id}_sub`, 'text', 160, 225, 1400, 45, {
        content: opts.subtitle,
        fontSize: 20,
        color: p.subtext,
        zIndex: 2,
      })
    );
  }

  const startY = opts.subtitle ? 310 : 260;
  const count = opts.metrics.length;
  const totalW = 1600;
  const gap = 30;
  const cardW = Math.floor((totalW - (count - 1) * gap) / count);
  const cardH = 460;

  opts.metrics.forEach((m, idx) => {
    const x = 160 + idx * (cardW + gap);
    elements.push(
      makeEl(`${id}_mcard_${idx}`, 'rect', x, startY, cardW, cardH, {
        fill: p.cardBg,
        stroke: p.cardStroke,
      strokeWidth: p.cardStrokeWidth ?? 1,
        borderRadius: p.cardRadius ?? 16,
        zIndex: 2,
      }),
      makeEl(`${id}_mval_${idx}`, 'text', x + 30, startY + 45, cardW - 60, 90, {
        content: m.value,
        fontSize: 60,
        fontWeight: 'bold',
        color: p.primary,
        zIndex: 3,
      }),
      makeEl(`${id}_mlbl_${idx}`, 'text', x + 30, startY + 145, cardW - 60, 40, {
        content: m.label,
        fontSize: 22,
        fontWeight: 'bold',
        color: p.text,
        zIndex: 3,
      }),
      makeEl(`${id}_mdesc_${idx}`, 'text', x + 30, startY + 195, cardW - 60, 150, {
        content: m.desc,
        fontSize: 17,
        color: p.subtext,
        zIndex: 3,
      })
    );

    if (m.trend) {
      elements.push(
        makeEl(`${id}_mtrend_box_${idx}`, 'rect', x + 30, startY + 365, cardW - 60, 55, {
          fill: p.tagBg ?? p.cardBg,
          borderRadius: 8,
          zIndex: 3,
        }),
        makeEl(`${id}_mtrend_txt_${idx}`, 'text', x + 40, startY + 378, cardW - 80, 30, {
          content: `▲ ${m.trend}`,
          fontSize: 16,
          fontWeight: 'bold',
          color: p.accent,
          textAlign: 'center',
          zIndex: 4,
        })
      );
    }
  });

  return makeSlide(id, 'Pencapaian & Hasil Metrik', p.bg, elements, opts.notes ?? 'Statistik dan pembuktian empiris hasil kerja.');
}

export function createPipelineSlide(
  id: string,
  p: Palette,
  opts: {
    kicker?: string;
    title: string;
    leadText?: string;
    steps: Array<{ step: string; title: string; desc: string; techBadge?: string }>;
    notes?: string;
  }
): Slide {
  const elements: DesignElement[] = [
    makeEl(`${id}_kicker`, 'text', 160, 120, 600, 28, {
      content: (opts.kicker ?? 'ARSITEKTUR & ALUR KERJA').toUpperCase(),
      fontSize: 15,
      fontWeight: 'bold',
      color: p.kicker,
      zIndex: 2,
    }),
    makeEl(`${id}_title`, 'text', 160, 155, 1400, 65, {
      content: opts.title,
      fontSize: 42,
      fontWeight: 'bold',
      color: p.text,
      zIndex: 2,
    }),
  ];

  if (opts.leadText) {
    elements.push(
      makeEl(`${id}_lead`, 'text', 160, 225, 1400, 45, {
        content: opts.leadText,
        fontSize: 20,
        color: p.subtext,
        zIndex: 2,
      })
    );
  }

  const startY = opts.leadText ? 310 : 260;
  const count = opts.steps.length;
  const totalW = 1600;
  const gap = 24;
  const cardW = Math.floor((totalW - (count - 1) * gap) / count);
  const cardH = 460;

  opts.steps.forEach((step, idx) => {
    const x = 160 + idx * (cardW + gap);
    elements.push(
      makeEl(`${id}_step_card_${idx}`, 'rect', x, startY, cardW, cardH, {
        fill: p.cardBg,
        stroke: p.cardStroke,
      strokeWidth: p.cardStrokeWidth ?? 1,
        borderRadius: p.cardRadius ?? 16,
        zIndex: 2,
      }),
      makeEl(`${id}_step_badge_${idx}`, 'rect', x + 25, startY + 25, 55, 55, {
        fill: p.primary,
        borderRadius: 28,
        zIndex: 3,
      }),
      makeEl(`${id}_step_num_${idx}`, 'text', x + 25, startY + 36, 55, 35, {
        content: step.step,
        fontSize: 20,
        fontWeight: 'bold',
        color: '#ffffff',
        textAlign: 'center',
        zIndex: 4,
      }),
      makeEl(`${id}_step_title_${idx}`, 'text', x + 25, startY + 105, cardW - 50, 65, {
        content: step.title,
        fontSize: 22,
        fontWeight: 'bold',
        color: p.text,
        zIndex: 3,
      }),
      makeEl(`${id}_step_desc_${idx}`, 'text', x + 25, startY + 180, cardW - 50, 170, {
        content: step.desc,
        fontSize: 16,
        color: p.subtext,
        zIndex: 3,
      })
    );

    if (step.techBadge) {
      elements.push(
        makeEl(`${id}_step_tech_box_${idx}`, 'rect', x + 25, startY + 370, cardW - 50, 50, {
          fill: p.tagBg ?? p.cardBg,
          borderRadius: 8,
          zIndex: 3,
        }),
        makeEl(`${id}_step_tech_txt_${idx}`, 'text', x + 35, startY + 382, cardW - 70, 26, {
          content: `⚙ ${step.techBadge}`,
          fontSize: 15,
          fontWeight: 'bold',
          color: p.accent,
          textAlign: 'center',
          zIndex: 4,
        })
      );
    }
  });

  return makeSlide(id, 'Arsitektur Pipeline & Proses', p.bg, elements, opts.notes ?? 'Tahapan implementasi sistem dari input hingga output.');
}

export function createComparisonSlide(
  id: string,
  p: Palette,
  opts: {
    kicker?: string;
    title: string;
    leftTitle: string;
    leftBadge?: string;
    leftPoints: string[];
    rightTitle: string;
    rightBadge?: string;
    rightPoints: string[];
    notes?: string;
  }
): Slide {
  const elements: DesignElement[] = [
    makeEl(`${id}_kicker`, 'text', 160, 120, 600, 28, {
      content: (opts.kicker ?? 'ANALISIS KOMPARATIF').toUpperCase(),
      fontSize: 15,
      fontWeight: 'bold',
      color: p.kicker,
      zIndex: 2,
    }),
    makeEl(`${id}_title`, 'text', 160, 155, 1400, 65, {
      content: opts.title,
      fontSize: 42,
      fontWeight: 'bold',
      color: p.text,
      zIndex: 2,
    }),
  ];

  const colW = 770;
  const colH = 540;
  const startY = 250;

  // Left Column (Legacy / Traditional / Competitor)
  elements.push(
    makeEl(`${id}_left_box`, 'rect', 160, startY, colW, colH, {
      fill: p.cardBg,
      stroke: '#475569',
      strokeWidth: 1,
      borderRadius: p.cardRadius ?? 16,
      zIndex: 2,
    }),
    makeEl(`${id}_left_tag`, 'text', 200, startY + 35, 400, 26, {
      content: (opts.leftBadge ?? 'METODE LAMA / KONVENSIONAL').toUpperCase(),
      fontSize: 14,
      fontWeight: 'bold',
      color: '#94a3b8',
      zIndex: 3,
    }),
    makeEl(`${id}_left_head`, 'text', 200, startY + 70, colW - 80, 50, {
      content: opts.leftTitle,
      fontSize: 28,
      fontWeight: 'bold',
      color: p.text,
      zIndex: 3,
    })
  );

  opts.leftPoints.forEach((pt, idx) => {
    elements.push(
      makeEl(`${id}_left_pt_${idx}`, 'text', 200, startY + 140 + idx * 75, colW - 80, 65, {
        content: `✕  ${pt}`,
        fontSize: 18,
        color: '#cbd5e1',
        zIndex: 3,
      })
    );
  });

  // Right Column (Our Solution / Modern Approach)
  const rightX = 990;
  elements.push(
    makeEl(`${id}_right_box`, 'rect', rightX, startY, colW, colH, {
      fill: p.cardBg,
      stroke: p.primary,
      strokeWidth: 2,
      borderRadius: p.cardRadius ?? 16,
      zIndex: 2,
    }),
    makeEl(`${id}_right_tag`, 'text', rightX + 40, startY + 35, 400, 26, {
      content: (opts.rightBadge ?? 'INOVASI & SOLUSI KAMI').toUpperCase(),
      fontSize: 14,
      fontWeight: 'bold',
      color: p.primary,
      zIndex: 3,
    }),
    makeEl(`${id}_right_head`, 'text', rightX + 40, startY + 70, colW - 80, 50, {
      content: opts.rightTitle,
      fontSize: 28,
      fontWeight: 'bold',
      color: p.text,
      zIndex: 3,
    })
  );

  opts.rightPoints.forEach((pt, idx) => {
    elements.push(
      makeEl(`${id}_right_pt_${idx}`, 'text', rightX + 40, startY + 140 + idx * 75, colW - 80, 65, {
        content: `✓  ${pt}`,
        fontSize: 18,
        fontWeight: 'bold',
        color: p.primary,
        zIndex: 3,
      })
    );
  });

  return makeSlide(id, 'Perbandingan Solusi', p.bg, elements, opts.notes ?? 'Diferensiasi kompetitif dan keunggulan spesifik.');
}

export function createTimelineSlide(
  id: string,
  p: Palette,
  opts: {
    kicker?: string;
    title: string;
    leadText?: string;
    phases: Array<{ phase: string; period: string; title: string; deliverables: string; status: string }>;
    notes?: string;
  }
): Slide {
  const elements: DesignElement[] = [
    makeEl(`${id}_kicker`, 'text', 160, 120, 600, 28, {
      content: (opts.kicker ?? 'PETA JALAN & RENCANA KERJA').toUpperCase(),
      fontSize: 15,
      fontWeight: 'bold',
      color: p.kicker,
      zIndex: 2,
    }),
    makeEl(`${id}_title`, 'text', 160, 155, 1400, 65, {
      content: opts.title,
      fontSize: 42,
      fontWeight: 'bold',
      color: p.text,
      zIndex: 2,
    }),
  ];

  if (opts.leadText) {
    elements.push(
      makeEl(`${id}_lead`, 'text', 160, 225, 1400, 45, {
        content: opts.leadText,
        fontSize: 20,
        color: p.subtext,
        zIndex: 2,
      })
    );
  }

  const startY = opts.leadText ? 310 : 260;
  const count = opts.phases.length;
  const totalW = 1600;
  const gap = 24;
  const cardW = Math.floor((totalW - (count - 1) * gap) / count);
  const cardH = 460;

  opts.phases.forEach((ph, idx) => {
    const x = 160 + idx * (cardW + gap);
    elements.push(
      makeEl(`${id}_time_card_${idx}`, 'rect', x, startY, cardW, cardH, {
        fill: p.cardBg,
        stroke: p.cardStroke,
      strokeWidth: p.cardStrokeWidth ?? 1,
        borderRadius: p.cardRadius ?? 16,
        zIndex: 2,
      }),
      makeEl(`${id}_time_phase_${idx}`, 'text', x + 25, startY + 25, cardW - 50, 28, {
        content: ph.phase.toUpperCase(),
        fontSize: 14,
        fontWeight: 'bold',
        color: p.primary,
        zIndex: 3,
      }),
      makeEl(`${id}_time_period_${idx}`, 'text', x + 25, startY + 55, cardW - 50, 35, {
        content: ph.period,
        fontSize: 22,
        fontWeight: 'bold',
        color: p.text,
        zIndex: 3,
      }),
      makeEl(`${id}_time_title_${idx}`, 'text', x + 25, startY + 105, cardW - 50, 60, {
        content: ph.title,
        fontSize: 18,
        fontWeight: 'bold',
        color: p.text,
        zIndex: 3,
      }),
      makeEl(`${id}_time_deliv_${idx}`, 'text', x + 25, startY + 175, cardW - 50, 180, {
        content: ph.deliverables,
        fontSize: 16,
        color: p.subtext,
        zIndex: 3,
      }),
      makeEl(`${id}_time_status_box_${idx}`, 'rect', x + 25, startY + 375, cardW - 50, 45, {
        fill: p.tagBg ?? p.cardBg,
        borderRadius: 8,
        zIndex: 3,
      }),
      makeEl(`${id}_time_status_txt_${idx}`, 'text', x + 35, startY + 386, cardW - 70, 24, {
        content: ph.status,
        fontSize: 14,
        fontWeight: 'bold',
        color: p.accent,
        textAlign: 'center',
        zIndex: 4,
      })
    );
  });

  return makeSlide(id, 'Peta Jalan & Jadwal Rilis', p.bg, elements, opts.notes ?? 'Milestones eksekusi per kuartal / tahap.');
}

export function createTeamSlide(
  id: string,
  p: Palette,
  opts: {
    kicker?: string;
    title: string;
    subtitle?: string;
    members: Array<{ name: string; role: string; background: string; tag: string }>;
    notes?: string;
  }
): Slide {
  const elements: DesignElement[] = [
    makeEl(`${id}_kicker`, 'text', 160, 120, 600, 28, {
      content: (opts.kicker ?? 'TIM & KEPEMIMPINAN').toUpperCase(),
      fontSize: 15,
      fontWeight: 'bold',
      color: p.kicker,
      zIndex: 2,
    }),
    makeEl(`${id}_title`, 'text', 160, 155, 1400, 65, {
      content: opts.title,
      fontSize: 42,
      fontWeight: 'bold',
      color: p.text,
      zIndex: 2,
    }),
  ];

  if (opts.subtitle) {
    elements.push(
      makeEl(`${id}_sub`, 'text', 160, 225, 1400, 45, {
        content: opts.subtitle,
        fontSize: 20,
        color: p.subtext,
        zIndex: 2,
      })
    );
  }

  const startY = opts.subtitle ? 310 : 260;
  const count = opts.members.length;
  const totalW = 1600;
  const gap = 30;
  const cardW = Math.floor((totalW - (count - 1) * gap) / count);
  const cardH = 460;

  opts.members.forEach((m, idx) => {
    const x = 160 + idx * (cardW + gap);
    elements.push(
      makeEl(`${id}_mcard_${idx}`, 'rect', x, startY, cardW, cardH, {
        fill: p.cardBg,
        stroke: p.cardStroke,
      strokeWidth: p.cardStrokeWidth ?? 1,
        borderRadius: p.cardRadius ?? 16,
        zIndex: 2,
      }),
      // Avatar placeholder circle
      makeEl(`${id}_avatar_${idx}`, 'rect', x + 30, startY + 30, 80, 80, {
        fill: p.primary,
        borderRadius: 40,
        zIndex: 3,
      }),
      makeEl(`${id}_avatar_initial_${idx}`, 'text', x + 30, startY + 50, 80, 40, {
        content: m.name.charAt(0),
        fontSize: 32,
        fontWeight: 'bold',
        color: '#ffffff',
        textAlign: 'center',
        zIndex: 4,
      }),
      makeEl(`${id}_mname_${idx}`, 'text', x + 30, startY + 135, cardW - 60, 40, {
        content: m.name,
        fontSize: 24,
        fontWeight: 'bold',
        color: p.text,
        zIndex: 3,
      }),
      makeEl(`${id}_mrole_${idx}`, 'text', x + 30, startY + 175, cardW - 60, 30, {
        content: m.role,
        fontSize: 16,
        fontWeight: 'bold',
        color: p.primary,
        zIndex: 3,
      }),
      makeEl(`${id}_mdesc_${idx}`, 'text', x + 30, startY + 215, cardW - 60, 140, {
        content: m.background,
        fontSize: 16,
        color: p.subtext,
        zIndex: 3,
      }),
      makeEl(`${id}_mtag_box_${idx}`, 'rect', x + 30, startY + 375, cardW - 60, 45, {
        fill: p.tagBg ?? p.cardBg,
        borderRadius: 8,
        zIndex: 3,
      }),
      makeEl(`${id}_mtag_txt_${idx}`, 'text', x + 40, startY + 386, cardW - 80, 24, {
        content: m.tag,
        fontSize: 14,
        fontWeight: 'bold',
        color: p.accent,
        textAlign: 'center',
        zIndex: 4,
      })
    );
  });

  return makeSlide(id, 'Tim & Dewan Pembimbing', p.bg, elements, opts.notes ?? 'Profil pimpinan dan kapabilitas tim pelaksana.');
}

export function createQuoteSlide(
  id: string,
  p: Palette,
  opts: {
    kicker?: string;
    quote: string;
    author: string;
    role: string;
    companyOrContext?: string;
    company?: string;
    metricHighlight?: string;
    notes?: string;
  }
): Slide {
  const companyName = opts.companyOrContext ?? opts.company ?? '';
  const elements: DesignElement[] = [
    makeEl(`${id}_kicker`, 'text', 160, 120, 600, 28, {
      content: (opts.kicker ?? 'VALIDASI & TESTIMONI').toUpperCase(),
      fontSize: 15,
      fontWeight: 'bold',
      color: p.kicker,
      zIndex: 2,
    }),
    makeEl(`${id}_card`, 'rect', 160, 200, 1600, 580, {
      fill: p.cardBg,
      stroke: p.cardStroke,
      strokeWidth: p.cardStrokeWidth ?? 1,
      borderRadius: p.cardRadius ?? 20,
      zIndex: 2,
    }),
    makeEl(`${id}_quotemark`, 'text', 230, 240, 120, 100, {
      content: '“',
      fontSize: 120,
      fontWeight: 'bold',
      color: p.primary,
      opacity: 0.5,
      zIndex: 3,
    }),
    makeEl(`${id}_quote_txt`, 'text', 230, 330, 1460, 200, {
      content: opts.quote,
      fontSize: 34,
      fontWeight: 'bold',
      color: p.text,
      zIndex: 3,
    }),
    makeEl(`${id}_author_name`, 'text', 230, 580, 700, 40, {
      content: opts.author,
      fontSize: 24,
      fontWeight: 'bold',
      color: p.primary,
      zIndex: 3,
    }),
    makeEl(`${id}_author_role`, 'text', 230, 625, 700, 35, {
      content: `${opts.role} • ${companyName}`,
      fontSize: 18,
      color: p.subtext,
      zIndex: 3,
    }),
  ];

  if (opts.metricHighlight) {
    elements.push(
      makeEl(`${id}_metric_box`, 'rect', 1240, 560, 450, 130, {
        fill: p.tagBg ?? p.bg,
        borderRadius: 14,
        zIndex: 3,
      }),
      makeEl(`${id}_metric_txt`, 'text', 1260, 600, 410, 50, {
        content: `★  ${opts.metricHighlight}`,
        fontSize: 22,
        fontWeight: 'bold',
        color: p.accent,
        textAlign: 'center',
        zIndex: 4,
      })
    );
  }

  return makeSlide(id, 'Testimoni & Pengakuan', p.bg, elements, opts.notes ?? 'Dukungan eksternal dan dampak langsung yang dirasakan.');
}

export function createFinancialSlide(
  id: string,
  p: Palette,
  opts: {
    kicker?: string;
    title: string;
    leadText?: string;
    cards: Array<{ title: string; mainStat: string; subStat: string; desc: string }>;
    notes?: string;
  }
): Slide {
  const elements: DesignElement[] = [
    makeEl(`${id}_kicker`, 'text', 160, 120, 600, 28, {
      content: (opts.kicker ?? 'PROYEKSI KEUANGAN & PERTUMBUHAN').toUpperCase(),
      fontSize: 15,
      fontWeight: 'bold',
      color: p.kicker,
      zIndex: 2,
    }),
    makeEl(`${id}_title`, 'text', 160, 155, 1400, 65, {
      content: opts.title,
      fontSize: 42,
      fontWeight: 'bold',
      color: p.text,
      zIndex: 2,
    }),
  ];

  if (opts.leadText) {
    elements.push(
      makeEl(`${id}_lead`, 'text', 160, 225, 1400, 45, {
        content: opts.leadText,
        fontSize: 20,
        color: p.subtext,
        zIndex: 2,
      })
    );
  }

  const startY = opts.leadText ? 310 : 260;
  const count = opts.cards.length;
  const totalW = 1600;
  const gap = 30;
  const cardW = Math.floor((totalW - (count - 1) * gap) / count);
  const cardH = 460;

  opts.cards.forEach((card, idx) => {
    const x = 160 + idx * (cardW + gap);
    elements.push(
      makeEl(`${id}_fcard_${idx}`, 'rect', x, startY, cardW, cardH, {
        fill: p.cardBg,
        stroke: p.cardStroke,
      strokeWidth: p.cardStrokeWidth ?? 1,
        borderRadius: p.cardRadius ?? 16,
        zIndex: 2,
      }),
      makeEl(`${id}_ftitle_${idx}`, 'text', x + 30, startY + 35, cardW - 60, 35, {
        content: card.title.toUpperCase(),
        fontSize: 15,
        fontWeight: 'bold',
        color: p.primary,
        zIndex: 3,
      }),
      makeEl(`${id}_fstat_${idx}`, 'text', x + 30, startY + 80, cardW - 60, 80, {
        content: card.mainStat,
        fontSize: 52,
        fontWeight: 'bold',
        color: p.text,
        zIndex: 3,
      }),
      makeEl(`${id}_fsub_${idx}`, 'text', x + 30, startY + 170, cardW - 60, 35, {
        content: card.subStat,
        fontSize: 18,
        fontWeight: 'bold',
        color: p.accent,
        zIndex: 3,
      }),
      makeEl(`${id}_fdesc_${idx}`, 'text', x + 30, startY + 220, cardW - 60, 180, {
        content: card.desc,
        fontSize: 16,
        color: p.subtext,
        zIndex: 3,
      })
    );
  });

  return makeSlide(id, 'Model Finansial & Skalabilitas', p.bg, elements, opts.notes ?? 'Proyeksi pendapatan, margin, dan efisiensi modal.');
}

export function createWireframeSlide(
  id: string,
  p: Palette,
  opts: {
    kicker?: string;
    title: string;
    deviceType?: 'browser' | 'mobile';
    screenTitle: string;
    sidebarItems?: string[];
    contentCards: Array<{ title: string; subtitle: string; metric?: string }>;
    notes?: string;
  }
): Slide {
  const elements: DesignElement[] = [
    makeEl(`${id}_kicker`, 'text', 160, 100, 600, 28, {
      content: (opts.kicker ?? 'PROTOTYPE INTERFACE / WIREFRAME').toUpperCase(),
      fontSize: 15,
      fontWeight: 'bold',
      color: p.kicker,
      zIndex: 2,
    }),
    makeEl(`${id}_title`, 'text', 160, 135, 1400, 60, {
      content: opts.title,
      fontSize: 38,
      fontWeight: 'bold',
      color: p.text,
      zIndex: 2,
    }),
  ];

  const frameX = 160;
  const frameY = 210;
  const frameW = 1600;
  const frameH = 750;

  // Browser Mockup Chrome
  elements.push(
    makeEl(`${id}_mock_bg`, 'rect', frameX, frameY, frameW, frameH, {
      fill: p.cardBg,
      stroke: p.cardStroke,
      strokeWidth: p.cardStrokeWidth ?? 1,
      borderRadius: 16,
      zIndex: 2,
    }),
    makeEl(`${id}_mock_header`, 'rect', frameX, frameY, frameW, 55, {
      fill: p.tagBg ?? '#0a101d',
      borderRadius: 16,
      zIndex: 3,
    }),
    // Window control dots
    makeEl(`${id}_dot_1`, 'rect', frameX + 25, frameY + 22, 12, 12, { fill: '#ef4444', borderRadius: 6, zIndex: 4 }),
    makeEl(`${id}_dot_2`, 'rect', frameX + 45, frameY + 22, 12, 12, { fill: '#f59e0b', borderRadius: 6, zIndex: 4 }),
    makeEl(`${id}_dot_3`, 'rect', frameX + 65, frameY + 22, 12, 12, { fill: '#10b981', borderRadius: 6, zIndex: 4 }),
    makeEl(`${id}_mock_url`, 'rect', frameX + 110, frameY + 12, 600, 32, {
      fill: p.cardBg,
      borderRadius: 6,
      zIndex: 4,
    }),
    makeEl(`${id}_mock_url_txt`, 'text', frameX + 130, frameY + 18, 550, 22, {
      content: `https://app.designflow.io/${opts.screenTitle.toLowerCase().replace(/\s+/g, '-')}`,
      fontSize: 13,
      color: p.subtext,
      zIndex: 5,
    }),
    // Left Sidebar
    makeEl(`${id}_mock_sidebar`, 'rect', frameX, frameY + 55, 260, frameH - 55, {
      fill: p.tagBg ?? '#0f172a',
      zIndex: 3,
    })
  );

  (opts.sidebarItems ?? ['Dashboard', 'Analytics', 'Workflows', 'Settings']).forEach((item, idx) => {
    elements.push(
      makeEl(`${id}_mock_nav_${idx}`, 'text', frameX + 30, frameY + 80 + idx * 45, 200, 30, {
        content: `•  ${item}`,
        fontSize: 16,
        fontWeight: idx === 0 ? 'bold' : 'normal',
        color: idx === 0 ? p.primary : p.subtext,
        zIndex: 4,
      })
    );
  });

  // Content Area Cards
  const contentX = frameX + 290;
  const contentY = frameY + 80;
  const contentW = frameW - 320;

  opts.contentCards.forEach((c, idx) => {
    const cardY = contentY + idx * 180;
    elements.push(
      makeEl(`${id}_card_${idx}`, 'rect', contentX, cardY, contentW, 160, {
        fill: p.bg,
        stroke: p.cardStroke,
      strokeWidth: p.cardStrokeWidth ?? 1,
        borderRadius: 12,
        zIndex: 3,
      }),
      makeEl(`${id}_card_t_${idx}`, 'text', contentX + 30, cardY + 25, contentW - 200, 35, {
        content: c.title,
        fontSize: 22,
        fontWeight: 'bold',
        color: p.text,
        zIndex: 4,
      }),
      makeEl(`${id}_card_st_${idx}`, 'text', contentX + 30, cardY + 65, contentW - 200, 70, {
        content: c.subtitle,
        fontSize: 16,
        color: p.subtext,
        zIndex: 4,
      })
    );

    if (c.metric) {
      elements.push(
        makeEl(`${id}_card_m_${idx}`, 'text', contentX + contentW - 180, cardY + 45, 150, 70, {
          content: c.metric,
          fontSize: 36,
          fontWeight: 'bold',
          color: p.accent,
          textAlign: 'right',
          zIndex: 4,
        })
      );
    }
  });

  return makeSlide(id, 'Wireframe Antarmuka Aplikasi', p.bg, elements, opts.notes ?? 'Demonstrasi arsitektur UI/UX interaktif.');
}

export function createClosingSlide(
  id: string,
  p: Palette,
  opts: {
    kicker?: string;
    title?: string;
    message: string;
    contact: { email: string; phone?: string; website: string; address?: string };
    notes?: string;
  }
): Slide {
  const closingTitle = opts.title ?? 'Terima Kasih Atas Perhatian Anda';
  const titleLines = Math.max(1, Math.ceil(closingTitle.length / 26));
  const titleHeight = Math.max(90, titleLines * 68);
  const msgY = Math.max(380, 245 + titleHeight + 24);
  const msgLines = Math.max(1, Math.ceil(opts.message.length / 50));
  const msgHeight = Math.max(70, msgLines * 30);
  const contactCardY = Math.max(520, msgY + msgHeight + 25);
  const contactCardH = opts.contact.phone ? 200 : 160;

  const elements: DesignElement[] = [
    // Background glowing decorative accent shape
    makeEl(`${id}_bg_accent`, 'rect', 1200, 180, 560, 560, {
      fill: p.tagBg ?? p.cardBg,
      borderRadius: 280,
      opacity: 0.3,
      zIndex: 1,
    }),
    makeEl(`${id}_kicker`, 'text', 160, 200, 600, 28, {
      content: (opts.kicker ?? 'PENUTUP & TANYA JAWAB').toUpperCase(),
      fontSize: 16,
      fontWeight: 'bold',
      color: p.kicker,
      zIndex: 2,
    }),
    makeEl(`${id}_title`, 'text', 160, 245, 1100, titleHeight, {
      content: closingTitle,
      fontSize: 54,
      fontWeight: 'bold',
      color: p.text,
      zIndex: 2,
    }),
    makeEl(`${id}_msg`, 'text', 160, msgY, 1000, msgHeight, {
      content: opts.message,
      fontSize: 22,
      color: p.subtext,
      zIndex: 2,
    }),
    // Contact Info Box
    makeEl(`${id}_contact_card`, 'rect', 160, contactCardY, 850, contactCardH, {
      fill: p.cardBg,
      stroke: p.cardStroke,
      strokeWidth: p.cardStrokeWidth ?? 1,
      borderRadius: p.cardRadius ?? 16,
      zIndex: 2,
    }),
    makeEl(`${id}_c_email`, 'text', 200, contactCardY + 35, 750, 35, {
      content: `✉  Email: ${opts.contact.email}`,
      fontSize: 20,
      fontWeight: 'bold',
      color: p.primary,
      zIndex: 3,
    }),
    makeEl(`${id}_c_web`, 'text', 200, contactCardY + 85, 750, 35, {
      content: `🌐  Website: ${opts.contact.website}`,
      fontSize: 20,
      color: p.text,
      zIndex: 3,
    }),
  ];

  if (opts.contact.phone) {
    elements.push(
      makeEl(`${id}_c_phone`, 'text', 200, contactCardY + 135, 750, 35, {
        content: `📞  Telepon: ${opts.contact.phone}`,
        fontSize: 18,
        color: p.subtext,
        zIndex: 3,
      })
    );
  }

  return makeSlide(id, 'Halaman Penutup & Kontak', p.bg, elements, opts.notes ?? 'Sesi tanya jawab dan saluran komunikasi tindak lanjut.');
}
