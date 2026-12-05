import { mkdirSync, readdirSync, statSync, unlinkSync, existsSync } from "fs";
import { db } from "../db";

const UPLOAD_DIR = "server/uploads";
mkdirSync(UPLOAD_DIR, { recursive: true });

const ALLOWED_MIME_TYPES = new Set([
  "image/png",
  "image/jpeg",
  "image/jpg",
  "image/webp",
  "image/svg+xml",
  "image/gif",
  "image/bmp",
]);

const MAX_UPLOAD_BYTES = 10 * 1024 * 1024; // 10 MB

function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    headers: {
      "Content-Type": "application/json",
      "Access-Control-Allow-Origin": "*",
    },
    status,
  });
}

function collectUploadRefs(raw: string, out: Set<string>): void {
  const regex = /\/uploads\/([a-zA-Z0-9_\-\.]+)/g;
  let match: RegExpExecArray | null;
  while ((match = regex.exec(raw)) !== null) {
    out.add(match[1]);
  }
}

/**
 * Scans projects and templates data_json to find all referenced upload filenames.
 */
export function getReferencedUploadFiles(): Set<string> {
  const referenced = new Set<string>();

  try {
    const projects = db.prepare("SELECT data_json FROM projects").all() as { data_json: string }[];
    for (const p of projects) {
      collectUploadRefs(p.data_json, referenced);
    }

    const templates = db.prepare("SELECT data_json FROM templates").all() as { data_json: string }[];
    for (const t of templates) {
      collectUploadRefs(t.data_json, referenced);
    }

    try {
      const brandKits = db.prepare("SELECT kits_json FROM user_brand_kits").all() as { kits_json: string }[];
      for (const bk of brandKits) {
        collectUploadRefs(bk.kits_json, referenced);
      }
    } catch {}

    try {
      const versions = db.prepare("SELECT data_json FROM project_versions").all() as { data_json: string }[];
      for (const v of versions) {
        collectUploadRefs(v.data_json, referenced);
      }
    } catch {}
  } catch (err) {
    console.warn("Error scanning referenced upload files:", err);
  }

  return referenced;
}

export function getUploadStats(): {
  totalFiles: number;
  totalSizeBytes: number;
  referencedCount: number;
  orphanCount: number;
  orphanSizeBytes: number;
} {
  try {
    mkdirSync(UPLOAD_DIR, { recursive: true });
    const files = readdirSync(UPLOAD_DIR).filter((f) => !f.startsWith("."));
    const referenced = getReferencedUploadFiles();

    let totalSizeBytes = 0;
    let orphanSizeBytes = 0;
    let orphanCount = 0;
    let referencedCount = 0;

    for (const file of files) {
      const filePath = `${UPLOAD_DIR}/${file}`;
      const stat = statSync(filePath);
      totalSizeBytes += stat.size;

      if (referenced.has(file)) {
        referencedCount++;
      } else {
        orphanCount++;
        orphanSizeBytes += stat.size;
      }
    }

    return {
      totalFiles: files.length,
      totalSizeBytes,
      referencedCount,
      orphanCount,
      orphanSizeBytes,
    };
  } catch {
    return {
      totalFiles: 0,
      totalSizeBytes: 0,
      referencedCount: 0,
      orphanCount: 0,
      orphanSizeBytes: 0,
    };
  }
}

export function cleanupOrphanUploads(dryRun = false): {
  dryRun: boolean;
  deletedFiles: string[];
  freedBytes: number;
  remainingFiles: number;
} {
  mkdirSync(UPLOAD_DIR, { recursive: true });
  const files = readdirSync(UPLOAD_DIR).filter((f) => !f.startsWith("."));
  const referenced = getReferencedUploadFiles();

  const deletedFiles: string[] = [];
  let freedBytes = 0;

  for (const file of files) {
    if (!referenced.has(file)) {
      const filePath = `${UPLOAD_DIR}/${file}`;
      try {
        const stat = statSync(filePath);
        if (!dryRun) {
          unlinkSync(filePath);
        }
        deletedFiles.push(file);
        freedBytes += stat.size;
      } catch {}
    }
  }

  const remaining = dryRun ? files.length : files.length - deletedFiles.length;
  return {
    dryRun,
    deletedFiles,
    freedBytes,
    remainingFiles: remaining,
  };
}

/**
 * Verifies image binary headers (magic bytes) to guarantee authenticity.
 */
export function detectImageFormat(buf: Uint8Array): { valid: boolean; ext: string; mime: string } {
  if (
    buf.length >= 8 &&
    buf[0] === 0x89 &&
    buf[1] === 0x50 &&
    buf[2] === 0x4e &&
    buf[3] === 0x47 &&
    buf[4] === 0x0d &&
    buf[5] === 0x0a &&
    buf[6] === 0x1a &&
    buf[7] === 0x0a
  ) {
    return { valid: true, ext: "png", mime: "image/png" };
  }
  if (buf.length >= 3 && buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) {
    return { valid: true, ext: "jpg", mime: "image/jpeg" };
  }
  if (buf.length >= 6 && buf[0] === 0x47 && buf[1] === 0x49 && buf[2] === 0x46 && buf[3] === 0x38) {
    return { valid: true, ext: "gif", mime: "image/gif" };
  }
  if (
    buf.length >= 12 &&
    buf[0] === 0x52 &&
    buf[1] === 0x49 &&
    buf[2] === 0x46 &&
    buf[3] === 0x46 &&
    buf[8] === 0x57 &&
    buf[9] === 0x45 &&
    buf[10] === 0x42 &&
    buf[11] === 0x50
  ) {
    return { valid: true, ext: "webp", mime: "image/webp" };
  }
  if (buf.length >= 2 && buf[0] === 0x42 && buf[1] === 0x4d) {
    return { valid: true, ext: "bmp", mime: "image/bmp" };
  }
  // Check for Font formats (WOFF2, WOFF, TTF, OTF)
  if (buf.length >= 4 && buf[0] === 0x77 && buf[1] === 0x4f && buf[2] === 0x46 && buf[3] === 0x32) {
    return { valid: true, ext: "woff2", mime: "font/woff2" };
  }
  if (buf.length >= 4 && buf[0] === 0x77 && buf[1] === 0x4f && buf[2] === 0x46 && buf[3] === 0x46) {
    return { valid: true, ext: "woff", mime: "font/woff" };
  }
  if (buf.length >= 4 && buf[0] === 0x00 && buf[1] === 0x01 && buf[2] === 0x00 && buf[3] === 0x00) {
    return { valid: true, ext: "ttf", mime: "font/ttf" };
  }
  if (buf.length >= 4 && buf[0] === 0x4f && buf[1] === 0x54 && buf[2] === 0x54 && buf[3] === 0x4f) {
    return { valid: true, ext: "otf", mime: "font/otf" };
  }
  // Check for SVG
  const text = new TextDecoder().decode(buf.slice(0, Math.min(buf.length, 1024)));
  if (text.includes("<svg") || (text.includes("<?xml") && text.includes("<svg"))) {
    return { valid: true, ext: "svg", mime: "image/svg+xml" };
  }
  return { valid: false, ext: "", mime: "" };
}

/**
 * Strips script tags, foreignObject, and inline JS event handlers from SVG to prevent stored XSS.
 */
export function sanitizeSvg(svgContent: string): string {
  return svgContent
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, "")
    .replace(/<foreignObject\b[^<]*(?:(?!<\/foreignObject>)<[^<]*)*<\/foreignObject>/gi, "")
    .replace(/<(?:iframe|embed|object)\b[^<]*(?:(?!<\/(?:iframe|embed|object)>)<[^<]*)*<\/(?:iframe|embed|object)>/gi, "")
    .replace(/<(?:iframe|embed|object)\b[^>]*\/?>/gi, "")
    .replace(/<(?:animate|set)\b[^>]*(?:href|xlink:href|on[a-z]+)[^>]*\/?>/gi, "")
    .replace(/\s+on[a-z]+\s*=\s*(?:'[^']*'|"[^"]*"|[^\s>]+)/gi, "")
    .replace(/(?:href|xlink:href)\s*=\s*['"]\s*(?:javascript:|vbscript:|data:text\/html|data:image\/svg\+xml)[^'"]*['"]/gi, "")
    .replace(/url\s*\(\s*['"]?\s*(?:javascript:|vbscript:|data:text\/html)[^)]*\)/gi, "none");
}

export async function handleUpload(req: Request): Promise<Response> {
  if (req.method !== "POST") {
    return json({ error: "Method not allowed" }, 405);
  }

  try {
    const formData = await req.formData();
    const file = formData.get("file");

    if (!file || !(file instanceof Blob)) {
      return json({ error: "Berkas tidak ditemukan dalam form data (field: 'file')." }, 400);
    }

    if (file.size > MAX_UPLOAD_BYTES) {
      return json({ error: "Ukuran berkas melebihi batas 10 MB." }, 413);
    }

    const rawBuffer = new Uint8Array(await file.arrayBuffer());
    if (rawBuffer.length === 0) {
      return json({ error: "Berkas kosong tidak dapat diunggah." }, 400);
    }

    // Binary Magic Bytes Validation
    const detected = detectImageFormat(rawBuffer);
    if (!detected.valid) {
      return json(
        { error: "Format berkas tidak valid atau bukan gambar/font yang didukung (PNG, JPG, WebP, GIF, SVG, BMP, WOFF2, WOFF, TTF, OTF)." },
        415,
      );
    }

    let finalBuffer = rawBuffer;
    let finalMime = detected.mime;
    let finalExt = detected.ext;

    // Sanitize SVG if uploaded
    if (detected.ext === "svg") {
      const originalSvg = new TextDecoder().decode(rawBuffer);
      const cleanedSvg = sanitizeSvg(originalSvg);
      finalBuffer = new TextEncoder().encode(cleanedSvg);
    }

    // Content-addressable SHA-256 deduplication
    const hasher = new Bun.CryptoHasher("sha256");
    hasher.update(finalBuffer);
    const hash = hasher.digest("hex").slice(0, 16);
    const isFont = finalExt === "woff2" || finalExt === "woff" || finalExt === "ttf" || finalExt === "otf";
    const safeName = `${isFont ? "font" : "img"}_${hash}.${finalExt}`;
    const destination = `${UPLOAD_DIR}/${safeName}`;

    const alreadyExists = existsSync(destination);
    if (!alreadyExists) {
      await Bun.write(destination, finalBuffer);
    }

    const fileUrl = `/uploads/${safeName}`;

    return json({
      ok: true,
      url: fileUrl,
      filename: safeName,
      size: finalBuffer.length,
      mimeType: finalMime,
      deduplicated: alreadyExists,
    });
  } catch (err: any) {
    return json({ error: err.message || "Gagal memproses unggahan berkas." }, 500);
  }
}
