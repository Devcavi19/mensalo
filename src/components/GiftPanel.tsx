/* eslint-disable @next/next/no-img-element */
import { GraduateProfile } from "@/lib/types";
import CopyField from "./CopyField";

export default function GiftPanel({
  profile,
}: {
  profile: GraduateProfile | null;
}) {
  const hasGcash = profile?.gcash_number || profile?.gcash_qr_url;

  if (!hasGcash) {
    return (
      <div className="gold-border rounded-3xl p-8 text-center">
        <p className="text-cream-100">
          The graduate hasn&apos;t set up gift details yet. 🎓
        </p>
      </div>
    );
  }

  return (
    <div className="gold-border gold-glow rounded-3xl p-8 text-center">
      <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-[rgba(212,175,55,0.35)] px-4 py-1.5 text-[0.7rem] font-medium uppercase tracking-[0.25em] text-gold-400">
        GCash
      </span>

      {profile?.gcash_qr_url && (
        <div className="mx-auto mb-6 w-fit rounded-2xl bg-white p-3 shadow-lg">
          <img
            src={profile.gcash_qr_url}
            alt="GCash QR code"
            className="mx-auto h-56 w-56 object-contain"
          />
        </div>
      )}

      <p className="mb-5 text-sm text-[color:var(--color-muted)]">
        Scan the QR in your GCash app, or send to the details below.
      </p>

      <div className="flex flex-col gap-3 text-left">
        {profile?.gcash_name && (
          <CopyField label="Account name" value={profile.gcash_name} />
        )}
        {profile?.gcash_number && (
          <CopyField label="GCash number" value={profile.gcash_number} />
        )}
      </div>
    </div>
  );
}
