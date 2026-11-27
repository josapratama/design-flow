import { mkdirSync, readdirSync, statSync, unlinkSync } from "fs";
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

/**
 * Scans projects and templates data_json to find all referenced upload filenames.
 */
export function getReferencedUploadFiles(): Set<string> {
  const referenced = new Set<string>();
  const regex = /\/uploads\/([a-zA-Z0-9_\-\.]+)/g;

  try {
    const projects = db.prepare("SELECT data_json FROM projects").all() as { data_json: string }[];
    for (const p of projects) {
      let match: RegExpExecArray | null;
      while ((match = regex.exec(p.data_json)) !== null) {
        referenced.add(match[1]);
      }
    }

    const templates = db.prepare("SELECT data_json FROM templates").all() as { data_json: string }[];
    for (const t of templates) {
      let match: RegExpExecArray | null;
      while ((match = regex.exec(t.data_json)) !== null) {
        referenced.add(match[1]);
      }
    }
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

    const mime = file.type || "application/octet-stream";
    if (!ALLOWED_MIME_TYPES.has(mime) && !mime.startsWith("image/")) {
      return json({ error: `Tipe berkas '${mime}' tidak didukung. Harap unggah berkas gambar.` }, 415);
    }

    // Determine extension
    let ext = "png";
    if (mime.includes("jpeg") || mime.includes("jpg")) ext = "jpg";
    else if (mime.includes("webp")) ext = "webp";
    else if (mime.includes("svg")) ext = "svg";
    else if (mime.includes("gif")) ext = "gif";
    else if (file.name && file.name.includes(".")) {
      ext = file.name.split(".").pop()?.toLowerCase() || "png";
    }

    const safeName = `img_${Date.now()}_${Math.random().toString(36).slice(2, 9)}.${ext}`;
    const destination = `${UPLOAD_DIR}/${safeName}`;

    await Bun.write(destination, file);

    const fileUrl = `/uploads/${safeName}`;

    return json({
      ok: true,
      url: fileUrl,
      filename: safeName,
      size: file.size,
      mimeType: mime,
    });
  } catch (err: any) {
    return json({ error: err.message || "Gagal memproses unggahan berkas." }, 500);
  }
}
