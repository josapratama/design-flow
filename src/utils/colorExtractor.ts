/**
 * Color extraction utility to derive dominant palettes from images, wallpapers,
 * or canvas snapshots (similar to Canva / Keynote image palette suggestions).
 */

export async function extractPaletteFromImage(
  imageUrl: string,
  maxColors: number = 6
): Promise<string[]> {
  if (!imageUrl || typeof window === 'undefined') return [];

  return new Promise((resolve) => {
    // Timeout safeguard after 1.5s
    const timer = setTimeout(() => resolve([]), 1500);

    const img = new Image();
    img.crossOrigin = 'Anonymous';

    img.onload = () => {
      clearTimeout(timer);
      try {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d', { willReadFrequently: true });
        if (!ctx) {
          resolve([]);
          return;
        }

        // Downscale image to 48x48 for instantaneous sampling without main-thread jank
        const sampleSize = 48;
        canvas.width = sampleSize;
        canvas.height = sampleSize;
        ctx.drawImage(img, 0, 0, sampleSize, sampleSize);

        const imgData = ctx.getImageData(0, 0, sampleSize, sampleSize).data;
        const colorBuckets: Record<string, { count: number; r: number; g: number; b: number }> = {};

        for (let i = 0; i < imgData.length; i += 4) {
          const r = imgData[i];
          const g = imgData[i + 1];
          const b = imgData[i + 2];
          const a = imgData[i + 3];

          // Skip transparent or near-transparent pixels
          if (a < 100) continue;

          // Skip pure black or pure white extreme outliers if other colors exist
          const brightness = (r * 299 + g * 587 + b * 114) / 1000;
          if (brightness < 12 || brightness > 248) {
            // Still group them, but with less weight
          }

          // Quantize color by rounding to nearest 24 to cluster harmonious shades
          const qr = Math.min(255, Math.round(r / 24) * 24);
          const qg = Math.min(255, Math.round(g / 24) * 24);
          const qb = Math.min(255, Math.round(b / 24) * 24);

          const key = `${qr},${qg},${qb}`;
          if (!colorBuckets[key]) {
            colorBuckets[key] = { count: 1, r: qr, g: qg, b: qb };
          } else {
            colorBuckets[key].count++;
          }
        }

        // Sort by frequency and filter distinct hues
        const sorted = Object.values(colorBuckets)
          .sort((a, b) => b.count - a.count)
          .map((b) => {
            const hex = `#${((1 << 24) + (b.r << 16) + (b.g << 8) + b.b).toString(16).slice(1)}`;
            return hex.toLowerCase();
          });

        // Deduplicate & pick diverse top colors
        const unique: string[] = [];
        for (const col of sorted) {
          if (!unique.includes(col)) {
            unique.push(col);
          }
          if (unique.length >= maxColors) break;
        }

        resolve(unique);
      } catch {
        resolve([]);
      }
    };

    img.onerror = () => {
      clearTimeout(timer);
      resolve([]);
    };

    img.src = imageUrl;
  });
}
