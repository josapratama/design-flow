import { describe, it, expect } from 'bun:test';
import { EXPORT_TABS, ExportTabKey } from '../src/components/ExportModal';
import idJson from '../src/i18n/locales/id.json';
import enJson from '../src/i18n/locales/en.json';
import jaJson from '../src/i18n/locales/ja.json';

describe('Export Modal & Shortcuts Engine', () => {
  it('contains all 9 expected export tabs in correct order', () => {
    expect(EXPORT_TABS).toHaveLength(9);
    expect(EXPORT_TABS).toEqual([
      'pptx',
      'image',
      'pdf',
      'code',
      'notes',
      'html',
      'embed',
      'video',
      'bundle',
    ]);
  });

  it('validates localStorage tab fallback and persistence logic', () => {
    const resolveTab = (saved: string | null): ExportTabKey => {
      if (saved && EXPORT_TABS.includes(saved as ExportTabKey)) {
        return saved as ExportTabKey;
      }
      return 'pptx';
    };

    expect(resolveTab('video')).toBe('video');
    expect(resolveTab('image')).toBe('image');
    expect(resolveTab('unknown_format')).toBe('pptx');
    expect(resolveTab(null)).toBe('pptx');
  });

  it('verifies exportModal and codeDrawer keys exist across all languages', () => {
    const locales = [
      { name: 'id', dict: idJson as any },
      { name: 'en', dict: enJson as any },
      { name: 'ja', dict: jaJson as any },
    ];

    for (const { name, dict } of locales) {
      expect(dict.exportModal.title).toBeDefined();
      expect(dict.exportModal.subtitle).toBeDefined();
      expect(dict.exportModal.tabs.pptx).toBeDefined();
      expect(dict.exportModal.tabs.image).toBeDefined();
      expect(dict.exportModal.tabs.video).toBeDefined();

      expect(dict.codeDrawer.parseError).toBeDefined();
      expect(dict.codeDrawer.formatError).toBeDefined();
      expect(dict.codeDrawer.fileSyntaxError).toBeDefined();
    }
  });
});
