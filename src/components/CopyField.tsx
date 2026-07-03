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

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // clipboard blocked — no-op, value is still visible to copy manually
    }
  }

  return (
    <div className="flex items-center justify-between gap-3 rounded-xl border border-[rgba(212,175,55,0.22)] bg-[rgba(5,13,28,0.5)] px-4 py-3">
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
  );
}
