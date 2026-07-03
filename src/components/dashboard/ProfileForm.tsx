/* eslint-disable @next/next/no-img-element */
"use client";

import { useState } from "react";
import { useFormStatus } from "react-dom";
import { saveProfile } from "@/app/actions";
import { GraduateProfile } from "@/lib/types";
import PhotoField from "@/components/dashboard/PhotoField";

function Field({
  label,
  name,
  defaultValue,
  placeholder,
  type = "text",
}: {
  label: string;
  name: string;
  defaultValue?: string | null;
  placeholder?: string;
  type?: string;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm text-[color:var(--color-cream-300)]">
        {label}
      </span>
      <input
        name={name}
        type={type}
        defaultValue={defaultValue ?? ""}
        placeholder={placeholder}
        className="field"
      />
    </label>
  );
}

function SubmitButton({ optimizing }: { optimizing: boolean }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      className="btn-gold mt-8 w-full"
      disabled={pending || optimizing}
    >
      {pending ? "Saving…" : optimizing ? "Optimizing photo…" : "Save card"}
    </button>
  );
}

export default function ProfileForm({
  profile,
}: {
  profile: GraduateProfile | null;
}) {
  // PhotoField compresses the selected photo in the browser and swaps the small
  // version into its file input, so the normal server action uploads that. We
  // just block Save while that is in flight so the raw file can't be submitted.
  const [optimizing, setOptimizing] = useState(false);

  return (
    <form action={saveProfile} className="gold-border rounded-3xl p-6 sm:p-8">
      <h2 className="mb-6 font-serif text-2xl text-cream-50">Your card</h2>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Full name" name="name" defaultValue={profile?.name} placeholder="Juan Dela Cruz" />
        <Field label="Degree" name="degree" defaultValue={profile?.degree} placeholder="BS Computer Science" />
        <Field label="School" name="school" defaultValue={profile?.school} placeholder="University of the Philippines" />
        <Field label="Graduation year" name="graduation_year" defaultValue={profile?.graduation_year} placeholder="2026" />
      </div>

      <label className="mt-4 block">
        <span className="mb-1.5 block text-sm text-[color:var(--color-cream-300)]">
          Short note / quote
        </span>
        <textarea
          name="quote"
          rows={3}
          defaultValue={profile?.quote ?? ""}
          placeholder="A line that captures the moment…"
          className="field resize-none"
        />
      </label>

      <PhotoField
        currentUrl={profile?.photo_url ?? null}
        onOptimizingChange={setOptimizing}
      />

      <h2 className="mb-4 mt-8 font-serif text-2xl text-cream-50">GCash gift details</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="GCash name" name="gcash_name" defaultValue={profile?.gcash_name} placeholder="JUAN D." />
        <Field label="GCash number" name="gcash_number" defaultValue={profile?.gcash_number} placeholder="0917 123 4567" />
      </div>

      <div className="mt-4">
        <span className="mb-1.5 block text-sm text-[color:var(--color-cream-300)]">
          GCash QR code
        </span>
        {profile?.gcash_qr_url && (
          <div className="mb-3 flex items-center gap-3">
            <img
              src={profile.gcash_qr_url}
              alt="Current GCash QR"
              className="h-20 w-20 rounded-lg bg-white object-contain p-1"
            />
            <span className="text-xs text-[color:var(--color-muted)]">
              Current QR — upload a new file to replace it.
            </span>
          </div>
        )}
        <input
          type="file"
          name="gcash_qr"
          accept="image/*"
          className="block w-full text-sm text-[color:var(--color-cream-300)] file:mr-4 file:rounded-lg file:border-0 file:bg-[rgba(212,175,55,0.15)] file:px-4 file:py-2 file:text-gold-400"
        />
        <input type="hidden" name="existing_qr_url" value={profile?.gcash_qr_url ?? ""} />
      </div>

      <SubmitButton optimizing={optimizing} />
    </form>
  );
}
