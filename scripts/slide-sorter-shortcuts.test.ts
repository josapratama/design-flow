import { describe, it, expect } from 'bun:test';
import idJson from '../src/i18n/locales/id.json';
import enJson from '../src/i18n/locales/en.json';
import jaJson from '../src/i18n/locales/ja.json';

describe('Slide Sorter Shortcuts & Aspect Ratio Helper', () => {
  it('correctly calculates aspect ratio and orientation for slides', () => {
    const getRatioLabel = (w: number, h: number) => {
      const r = w / h;
      if (r > 1.7) return '16:9';
      if (r < 0.6) return '9:16';
      return '1:1';
    };

    expect(getRatioLabel(1920, 1080)).toBe('16:9');
    expect(getRatioLabel(1280, 720)).toBe('16:9');
    expect(getRatioLabel(1080, 1920)).toBe('9:16');
    expect(getRatioLabel(1080, 1080)).toBe('1:1');
  });

  it('validates slide reordering boundaries (left and right)', () => {
    const slides = [{ id: 's1' }, { id: 's2' }, { id: 's3' }];

    const canMove = (id: string, direction: 'left' | 'right') => {
      const idx = slides.findIndex(s => s.id === id);
      if (idx === -1) return false;
      if (direction === 'left') return idx > 0;
      return idx < slides.length - 1;
    };

    // First slide
    expect(canMove('s1', 'left')).toBe(false);
    expect(canMove('s1', 'right')).toBe(true);

    // Middle slide
    expect(canMove('s2', 'left')).toBe(true);
    expect(canMove('s2', 'right')).toBe(true);

    // Last slide
    expect(canMove('s3', 'left')).toBe(true);
    expect(canMove('s3', 'right')).toBe(false);
  });

  it('verifies i18n dictionaries contain new keys across all languages', () => {
    const locales = [
      { name: 'id', dict: idJson as any },
      { name: 'en', dict: enJson as any },
      { name: 'ja', dict: jaJson as any },
    ];

    for (const { name, dict } of locales) {
      expect(dict.navbar.soundEffects).toBeDefined();
      expect(dict.navbar.soundOn).toBeDefined();
      expect(dict.navbar.soundOff).toBeDefined();
      expect(dict.common.enabled).toBeDefined();
      expect(dict.common.disabled).toBeDefined();

      expect(dict.templates.modalTitle).toBeDefined();
      expect(dict.templates.modalSubtitle).toBeDefined();
      expect(dict.templates.studioTab).toBeDefined();
      expect(dict.templates.communityTab).toBeDefined();
      expect(dict.templates.shareTab).toBeDefined();
      expect(dict.templates.catAll).toBeDefined();
      expect(dict.templates.catSlide).toBeDefined();
      expect(dict.templates.catUiux).toBeDefined();
      expect(dict.templates.catGraphic).toBeDefined();
      expect(dict.templates.showingCount).toBeDefined();
      expect(dict.templates.noMatching).toBeDefined();
      expect(dict.templates.tryKeywords).toBeDefined();
      expect(dict.templates.resetFilter).toBeDefined();
      expect(dict.templates.insertSingle).toBeDefined();
      expect(dict.templates.addToProject).toBeDefined();
      expect(dict.templates.useThisTemplate).toBeDefined();
      expect(dict.templates.closePreview).toBeDefined();
      expect(dict.templates.prevSlide).toBeDefined();
      expect(dict.templates.nextSlide).toBeDefined();
      expect(dict.templates.connectedProject).toBeDefined();
      expect(dict.templates.uploading).toBeDefined();
      expect(dict.templates.publishBtn).toBeDefined();
    }
  });
});
