/**
 * Maps a hex color to a human-readable Indonesian color name by finding the
 * nearest named color in RGB space. Used for tooltips and labels on color
 * swatches so users see "Indigo" instead of just "#6366f1".
 */

interface NamedColor {
  name: string;
  hex: string;
}

const NAMED_COLORS: NamedColor[] = [
  { name: 'Hitam', hex: '#000000' },
  { name: 'Putih', hex: '#ffffff' },
  { name: 'Indigo', hex: '#6366f1' },
  { name: 'Indigo Gelap', hex: '#4f46e5' },
  { name: 'Biru', hex: '#3b82f6' },
  { name: 'Biru Langit', hex: '#0ea5e9' },
  { name: 'Cyan', hex: '#06b6d4' },
  { name: 'Teal', hex: '#14b8a6' },
  { name: 'Emerald', hex: '#10b981' },
  { name: 'Hijau', hex: '#22c55e' },
  { name: 'Hijau Limau', hex: '#84cc16' },
  { name: 'Amber', hex: '#f59e0b' },
  { name: 'Oranye', hex: '#f97316' },
  { name: 'Merah', hex: '#ef4444' },
  { name: 'Rose', hex: '#f43f5e' },
  { name: 'Merah Muda', hex: '#ec4899' },
  { name: 'Ungu', hex: '#a855f7' },
  { name: 'Violet', hex: '#8b5cf6' },
  { name: 'Slate Gelap', hex: '#0f172a' },
  { name: 'Slate', hex: '#64748b' },
  { name: 'Slate Terang', hex: '#f1f5f9' },
  { name: 'Abu', hex: '#9ca3af' },
  { name: 'Stone', hex: '#78716c' },
  { name: 'Cokelat', hex: '#92400e' },
  { name: 'Kuning', hex: '#eab308' },
  { name: 'Navy', hex: '#1e3a8a' },
  { name: 'Krim', hex: '#fef3c7' },
  { name: 'Transparan', hex: '#ffffff' },
];

function hexToRgb(hex: string): [number, number, number] {
  let h = hex.replace('#', '');
  if (h.length === 3) h = h.split('').map((c) => c + c).join('');
  return [
    parseInt(h.slice(0, 2), 16) || 0,
    parseInt(h.slice(2, 4), 16) || 0,
    parseInt(h.slice(4, 6), 16) || 0,
  ];
}

function colorDistance(
  a: [number, number, number],
  b: [number, number, number],
): number {
  return Math.sqrt((a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2 + (a[2] - b[2]) ** 2);
}

export function getColorName(hex: string): string {
  if (!hex || hex === 'transparent') return 'Transparan';
  const rgb = hexToRgb(hex);
  let closest = NAMED_COLORS[0];
  let minDist = Infinity;
  for (const named of NAMED_COLORS) {
    const dist = colorDistance(rgb, hexToRgb(named.hex));
    if (dist < minDist) {
      minDist = dist;
      closest = named;
    }
  }
  return closest.name;
}
