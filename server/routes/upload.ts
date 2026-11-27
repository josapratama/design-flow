import { mkdirSync } from "fs";
import { getUserIdFromToken } from "../auth";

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
