import imageCompression from "browser-image-compression";
import { createBrowser } from "@/lib/supabase/browser";

/** Uploads a file to Supabase Storage (pictures compressed to WebP, max 2000 px) and returns its public URL. */
export async function upload(file: File, bucket: "media" | "docs"): Promise<string> {
  let body: File | Blob = file;
  if (file.type.startsWith("image/") && file.type !== "image/gif") {
    body = await imageCompression(file, { maxWidthOrHeight: 2000, maxSizeMB: 0.6, useWebWorker: true, fileType: "image/webp" });
  }
  const ext = body.type === "image/webp" ? "webp" : (file.name.split(".").pop() || "bin").toLowerCase();
  const base = file.name.replace(/\.[^.]+$/, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 40) || "file";
  const path = `${new Date().getFullYear()}/${crypto.randomUUID().slice(0, 8)}-${base}.${ext}`;
  const sb = createBrowser();
  const { error } = await sb.storage.from(bucket).upload(path, body, { contentType: body.type || file.type, upsert: false });
  if (error) throw error;
  return sb.storage.from(bucket).getPublicUrl(path).data.publicUrl;
}
