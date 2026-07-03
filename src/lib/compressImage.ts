"use client";

// Browser-side image compression. Graduation photos straight from a phone are
// often 10+ MB, which blows past Server Action / hosting body limits. We
// downscale to a sane resolution and re-encode at high quality before upload —
// the result is typically a few hundred KB with no visible loss.

const MAX_EDGE = 2000; // longest-side cap in px — keeps the photo crisp on any screen
const QUALITY = 0.85; // JPEG/WebP quality — visually near-lossless

type Decoded = {
  width: number;
  height: number;
  draw: (ctx: CanvasRenderingContext2D, w: number, h: number) => void;
  close: () => void;
};

/**
 * Downscale + re-encode an image file in the browser. Returns a new (smaller)
 * File, or the original untouched if it can't be decoded or wouldn't shrink.
 */
export async function compressImage(file: File): Promise<File> {
  // Only touch raster images we can safely re-encode. GIFs (possibly animated)
  // and non-images are passed through as-is.
  if (!file.type.startsWith("image/") || file.type === "image/gif") return file;

  let decoded: Decoded;
  try {
    decoded = await decodeImage(file);
  } catch {
    return file; // undecodable — let the original through, server still handles it
  }

  try {
    const scale = Math.min(1, MAX_EDGE / Math.max(decoded.width, decoded.height));
    const w = Math.round(decoded.width * scale);
    const h = Math.round(decoded.height * scale);

    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d");
    if (!ctx) return file;
    decoded.draw(ctx, w, h);

    // WebP gives better quality-per-byte; fall back to JPEG where unsupported.
    const useWebp = canvas
      .toDataURL("image/webp")
      .startsWith("data:image/webp");
    const type = useWebp ? "image/webp" : "image/jpeg";
    const ext = useWebp ? "webp" : "jpg";

    const blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob(resolve, type, QUALITY),
    );
    // If re-encoding didn't actually help (e.g. an already-tiny image), keep the original.
    if (!blob || blob.size >= file.size) return file;

    const base = file.name.replace(/\.[^.]+$/, "") || "photo";
    return new File([blob], `${base}.${ext}`, { type });
  } finally {
    decoded.close();
  }
}

/**
 * Decode a file to something drawable, applying EXIF orientation so portrait
 * phone photos aren't rotated. Prefers createImageBitmap; falls back to <img>.
 */
async function decodeImage(file: File): Promise<Decoded> {
  if (typeof createImageBitmap === "function") {
    try {
      const bitmap = await createImageBitmap(file, {
        imageOrientation: "from-image",
      });
      return {
        width: bitmap.width,
        height: bitmap.height,
        draw: (ctx, w, h) => ctx.drawImage(bitmap, 0, 0, w, h),
        close: () => bitmap.close(),
      };
    } catch {
      // fall through to the <img> path below
    }
  }

  const url = URL.createObjectURL(file);
  const img = new Image();
  img.src = url;
  await img.decode();
  return {
    width: img.naturalWidth,
    height: img.naturalHeight,
    draw: (ctx, w, h) => ctx.drawImage(img, 0, 0, w, h),
    close: () => URL.revokeObjectURL(url),
  };
}
