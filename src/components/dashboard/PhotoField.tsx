/* eslint-disable @next/next/no-img-element */
"use client";

import { useState } from "react";
import { compressImage } from "@/lib/compressImage";

function fmtSize(bytes: number): string {
  if (bytes >= 1024 * 1024) return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
  return `${Math.max(1, Math.round(bytes / 1024))} KB`;
}

/**
 * Graduation-photo picker. On selection the file is compressed in the browser
 * and swapped back into this same input via DataTransfer, so the normal form
 * submit uploads the small version — the large original never leaves the page.
 * While compressing, `onOptimizingChange(true)` lets the parent disable Save.
 */
export default function PhotoField({
  currentUrl,
  onOptimizingChange,
}: {
  currentUrl: string | null;
  onOptimizingChange?: (optimizing: boolean) => void;
}) {
  const [preview, setPreview] = useState<string | null>(currentUrl);
  const [note, setNote] = useState<string | null>(null);

  async function onPick(e: React.ChangeEvent<HTMLInputElement>) {
    const input = e.currentTarget; // capture before any await
    const file = input.files?.[0];
    if (!file) return;

    onOptimizingChange?.(true);
    setNote("Optimizing photo…");
    try {
      const compressed = await compressImage(file);
      if (compressed !== file) {
        const dt = new DataTransfer();
        dt.items.add(compressed);
        input.files = dt.files; // this is what the form actually submits
      }
      setPreview((prev) => {
        if (prev && prev.startsWith("blob:")) URL.revokeObjectURL(prev);
        return URL.createObjectURL(compressed);
      });
      setNote(
        compressed === file
          ? `Ready — ${fmtSize(file.size)}.`
          : `Ready — optimized from ${fmtSize(file.size)} to ${fmtSize(
              compressed.size,
            )} at high quality.`,
      );
    } catch {
      setNote("Couldn't optimize this image — the original will be uploaded.");
    } finally {
      onOptimizingChange?.(false);
    }
  }

  return (
    <div className="mt-4">
      <span className="mb-1.5 block text-sm text-[color:var(--color-cream-300)]">
        Graduation photo
      </span>

      {preview && (
        <img
          src={preview}
          alt="Graduation photo preview"
          className="mb-3 h-24 w-24 rounded-lg object-contain"
        />
      )}

      <input
        type="file"
        name="photo"
        accept="image/*"
        onChange={onPick}
        className="block w-full text-sm text-[color:var(--color-cream-300)] file:mr-4 file:rounded-lg file:border-0 file:bg-[rgba(212,175,55,0.15)] file:px-4 file:py-2 file:text-gold-400"
      />
      <input type="hidden" name="existing_photo_url" value={currentUrl ?? ""} />

      <p className="mt-1.5 text-xs text-[color:var(--color-muted)]">
        {note ??
          "The whole image is shown on the card. Large photos are optimized in your browser before upload."}
      </p>
    </div>
  );
}
