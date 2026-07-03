/* eslint-disable @next/next/no-img-element */
import { GraduateProfile } from "@/lib/types";
import CopyField from "./CopyField";

export default function GiftPanel({
  profile,
  firstName = "the graduate",
}: {
  profile: GraduateProfile | null;
  firstName?: string;
}) {
  const hasGcash = profile?.gcash_number || profile?.gcash_qr_url;

  if (!hasGcash) {
    return (
      <div className="gold-border rounded-3xl p-8 text-center">
        <p className="text-cream-100">
          You&apos;re all set — your message is on its way. 🎓
        </p>
        <p className="mt-2 text-sm text-[color:var(--color-muted)]">
          {firstName} hasn&apos;t added gift details, and that&apos;s completely
          okay.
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
        <div className="mx-auto mb-4 w-fit rounded-2xl bg-white p-3 shadow-lg">
          <img
            src={profile.gcash_qr_url}
            alt={`GCash QR code to send a gift to ${firstName}`}
            className="mx-auto h-56 w-56 object-contain"
          />
        </div>
      )}

      <p className="mb-5 text-sm text-[color:var(--color-muted)]">
        {profile?.gcash_qr_url
          ? "Open your GCash app, tap Scan QR, and point it at the code above — or use the details below."
          : "Open your GCash app, choose Send Money, and use the details below."}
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
