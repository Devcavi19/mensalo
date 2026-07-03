"use client";

import { useState } from "react";

export default function CopyField({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  const [copied, setCopied] = useState(false);

  function legacyCopy() {
    // Fallback for when the async Clipboard API is unavailable or blocked
    const textarea = document.createElement("textarea");
    textarea.value = value;
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } finally {
      document.body.removeChild(textarea);
    }
    return ok;
  }

  async function copy() {
    let ok = false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(value);
        ok = true;
      } else {
        ok = legacyCopy();
      }
    } catch {
      // Clipboard API rejected (permissions policy, transient failure, …) —
      // try the legacy path before giving up.
      try {
        ok = legacyCopy();
      } catch {
        ok = false;
      }
    }

    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    }
  }

  return (
    <div className="rounded-xl border border-[rgba(212,175,55,0.22)] bg-[rgba(5,13,28,0.5)] px-4 py-3">
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[0.7rem] uppercase tracking-wider text-[color:var(--color-muted)]">
            {label}
          </p>
          <p className="truncate font-medium text-cream-50">{value}</p>
        </div>
        <button
          type="button"
          onClick={copy}
          className="shrink-0 rounded-lg border border-[rgba(212,175,55,0.3)] px-3 py-1.5 text-sm text-gold-400 transition hover:bg-[rgba(212,175,55,0.08)]"
        >
          {copied ? "Copied ✓" : "Copy"}
        </button>
      </div>
      {copied && (
        <p
          role="status"
          aria-live="polite"
          className="mt-2 text-xs font-medium text-emerald-400"
        >
          Successfully copied to clipboard!
        </p>
      )}
    </div>
  );
}
