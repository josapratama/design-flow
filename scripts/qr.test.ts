import { test, expect } from "bun:test";
import jsQR from "jsqr";
import { generateQrMatrix } from "../src/utils/qrGenerator";

/**
 * Rasterizes the QR module matrix to RGBA pixel data with a quiet zone, then
 * decodes it with jsQR (a real, strict-ish QR decoder). This proves the generated
 * codes are actually scannable, not just structurally plausible.
 */
function matrixToRgba(
  matrix: boolean[][],
  modulePx = 8,
  quiet = 4,
): { data: Uint8ClampedArray; size: number } {
  const n = matrix.length;
  const total = n + quiet * 2;
  const w = total * modulePx;
  const data = new Uint8ClampedArray(w * w * 4);
  for (let i = 0; i < data.length; i += 4) {
    data[i] = 255;
    data[i + 1] = 255;
    data[i + 2] = 255;
    data[i + 3] = 255;
  }
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      if (matrix[r][c]) {
        const x0 = (c + quiet) * modulePx;
        const y0 = (r + quiet) * modulePx;
        for (let dy = 0; dy < modulePx; dy++) {
          for (let dx = 0; dx < modulePx; dx++) {
            const idx = ((y0 + dy) * w + (x0 + dx)) * 4;
            data[idx] = 0;
            data[idx + 1] = 0;
            data[idx + 2] = 0;
            data[idx + 3] = 255;
          }
        }
      }
    }
  }
  return { data, size: w };
}

function decodesTo(text: string): boolean {
  const { data, size } = matrixToRgba(generateQrMatrix(text));
  const code = jsQR(data, size, size);
  return Boolean(code) && code!.data === text;
}

test("QR encodes and decodes a short URL", () => {
  expect(decodesTo("https://designflow.app")).toBe(true);
});

test("QR encodes and decodes plain text", () => {
  expect(decodesTo("Hello QR")).toBe(true);
});

test("QR encodes and decodes a URL with a query string", () => {
  expect(decodesTo("https://example.com/path?x=1&y=2")).toBe(true);
});

test("QR encodes and decodes a longer URL", () => {
  expect(decodesTo("https://github.com/nayuki/QR-Code-generator")).toBe(true);
});

test("QR encodes and decodes localized ASCII text", () => {
  expect(decodesTo("Sidang Skripsi 2025")).toBe(true);
});

test("QR encodes and decodes multibyte (Japanese) text", () => {
  expect(decodesTo("プレゼン 2025")).toBe(true);
});

test("QR encodes and decodes long share/remote URLs (>160 bytes, Version 8+)", () => {
  const longUrl =
    "https://design-flow.josapratama.com/?remote=1&session=remote_abc12345&project=proj_very_long_identifier_9876543210&token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9_extra_long_payload";
  expect(longUrl.length).toBeGreaterThan(160);
  expect(decodesTo(longUrl)).toBe(true);
});
