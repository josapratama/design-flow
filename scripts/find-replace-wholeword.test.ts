import { describe, it, expect } from 'bun:test';

describe('Find & Replace with Whole Word Match', () => {
  const replaceWithRegex = (
    text: string,
    findText: string,
    replaceText: string,
    matchCase: boolean,
    wholeWord: boolean
  ) => {
    const flags = matchCase ? 'g' : 'gi';
    const escaped = findText.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const pattern = wholeWord ? `\\b${escaped}\\b` : escaped;
    const regex = new RegExp(pattern, flags);
    return text.replace(regex, replaceText);
  };

  it('replaces substring when wholeWord is false', () => {
    const original = 'Peningkatan insight bisnis dengan data inline';
    const replaced = replaceWithRegex(original, 'in', 'ON', false, false);
    // 'in' inside Peningkatan (PeningkatON), insight (ONsight), bisnis (bisnON), inline (ONlONe)
    expect(replaced).toContain('ONsight');
    expect(replaced).toContain('PenONgkatan');
  });

  it('replaces ONLY whole words when wholeWord is true', () => {
    const original = 'Peningkatan insight bisnis in 2024 dengan data in format';
    const replaced = replaceWithRegex(original, 'in', 'pada', false, true);
    // 'in' as standalone word replaced, but 'insight' and 'Peningkatan' preserved
    expect(replaced).toBe('Peningkatan insight bisnis pada 2024 dengan data pada format');
  });

  it('respects matchCase when combined with wholeWord', () => {
    const original = 'In the beginning, in fact, IN conclusion';
    const replacedExact = replaceWithRegex(original, 'in', 'pada', true, true);
    // Only lowercase 'in' is replaced
    expect(replacedExact).toBe('In the beginning, pada fact, IN conclusion');

    const replacedCaseInsensitive = replaceWithRegex(original, 'in', 'pada', false, true);
    // All whole word variants of 'in' replaced
    expect(replacedCaseInsensitive).toBe('pada the beginning, pada fact, pada conclusion');
  });

  it('replaces text in element.value and chartData labels', () => {
    const el = {
      id: 'el-1',
      type: 'chart',
      value: 'Target Revenue 2024',
      chartData: [
        { label: 'Q1 2024', value: 100 },
        { label: 'Q2 2024', value: 150 },
        { label: 'Q3 2025', value: 200 },
      ],
    };

    const regex = new RegExp('2024', 'g');
    const replaceText = '2025';

    // Simulate store replacement logic
    let replacedCount = 0;
    let updatedValue = el.value;
    if (updatedValue) {
      const matches = updatedValue.match(regex);
      if (matches) {
        replacedCount += matches.length;
        updatedValue = updatedValue.replace(regex, replaceText);
      }
    }

    const updatedChartData = el.chartData.map((item) => {
      const matches = item.label.match(regex);
      if (matches) {
        replacedCount += matches.length;
        return { ...item, label: item.label.replace(regex, replaceText) };
      }
      return item;
    });

    expect(replacedCount).toBe(3); // 1 in value, 2 in chartData
    expect(updatedValue).toBe('Target Revenue 2025');
    expect(updatedChartData[0].label).toBe('Q1 2025');
    expect(updatedChartData[1].label).toBe('Q2 2025');
    expect(updatedChartData[2].label).toBe('Q3 2025');
  });

  it('normalizes 3-character hex shorthand when replacing colors', () => {
    const normalizeHex = (c: string): string => {
      const trimmed = c.trim().toLowerCase();
      if (/^#[0-9a-f]{3}$/i.test(trimmed)) {
        return `#${trimmed[1]}${trimmed[1]}${trimmed[2]}${trimmed[2]}${trimmed[3]}${trimmed[3]}`;
      }
      return trimmed;
    };

    expect(normalizeHex('#fff')).toBe('#ffffff');
    expect(normalizeHex('#000')).toBe('#000000');
    expect(normalizeHex('#63f')).toBe('#6633ff');
    expect(normalizeHex('#6366f1')).toBe('#6366f1');

    const fromColor = '#fff';
    const toColor = '#10b981';
    const elementFill = '#ffffff';

    const isMatch = normalizeHex(elementFill) === normalizeHex(fromColor);
    expect(isMatch).toBe(true);
  });

  it('tracks matched element IDs for in-canvas jump and selection', () => {
    const slide = {
      id: 'slide-1',
      title: 'Intro',
      elements: [
        { id: 'el-heading', content: 'Teknologi AI Modern' },
        { id: 'el-sub', subTitle: 'Revolusi Industri' },
        { id: 'el-button', value: 'Pelajari AI' },
      ],
    };

    const regex = new RegExp('AI', 'gi');
    const matchedElementIds: string[] = [];

    slide.elements.forEach((el) => {
      let matched = false;
      [el.content, el.subTitle, el.value].forEach((val) => {
        if (val && regex.test(val)) matched = true;
      });
      if (matched) matchedElementIds.push(el.id);
    });

    expect(matchedElementIds).toEqual(['el-heading', 'el-button']);
  });

  it('supports regex pattern matching in find and replace', () => {
    const text = 'Order #1024 confirmed, invoice #5099 pending';
    const regexPattern = '#\\d+';
    const regex = new RegExp(regexPattern, 'g');
    const replaced = text.replace(regex, '#REDACTED');
    expect(replaced).toBe('Order #REDACTED confirmed, invoice #REDACTED pending');
  });

  it('replaces a single occurrence without mutating other occurrences', () => {
    const original = 'Item A: pending, Item B: pending, Item C: pending';
    const regex = new RegExp('pending', 'i'); // first match only
    const replaced = original.replace(regex, 'completed');
    expect(replaced).toBe('Item A: completed, Item B: pending, Item C: pending');
  });

  it('cycles through flat sequential matches correctly', () => {
    const matches = [
      { slideId: 's1', elementId: 'e1' },
      { slideId: 's1', elementId: 'e2' },
      { slideId: 's2', elementId: 'e3' },
    ];

    let current = 0;
    // Next
    current = (current + 1) % matches.length;
    expect(current).toBe(1);
    expect(matches[current].elementId).toBe('e2');

    // Next
    current = (current + 1) % matches.length;
    expect(current).toBe(2);
    expect(matches[current].elementId).toBe('e3');

    // Next wrap-around
    current = (current + 1) % matches.length;
    expect(current).toBe(0);
    expect(matches[current].elementId).toBe('e1');

    // Previous wrap-around
    current = (current - 1 + matches.length) % matches.length;
    expect(current).toBe(2);
    expect(matches[current].elementId).toBe('e3');
  });
});
