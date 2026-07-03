import Link from "next/link";
import GiftPanel from "@/components/GiftPanel";
import { getProfile } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function GiftPage({
  searchParams,
}: {
  searchParams: Promise<{ sent?: string }>;
}) {
  const [profile, params] = await Promise.all([getProfile(), searchParams]);
  const justSent = params.sent === "1";
  const firstName = profile?.name?.split(" ")[0] || "the graduate";
  const canGift = Boolean(profile?.gcash_number || profile?.gcash_qr_url);

  return (
    <div className="mx-auto flex w-full max-w-lg flex-col items-stretch gap-8 px-5 py-12 sm:py-16">
      {justSent && (
        <div className="rounded-2xl border border-[rgba(212,175,55,0.3)] bg-[rgba(212,175,55,0.06)] px-6 py-5 text-center">
          <p className="font-serif text-2xl text-gold-gradient">
            Your message was sent 💌
          </p>
          <p className="mt-1 text-sm text-[color:var(--color-cream-300)]">
            {firstName} will read it. Thank you for making their day brighter.
          </p>
        </div>
      )}

      <header className="text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-gold-400">
          {justSent ? "Step 2 of 2 · optional" : "Optional"}
        </p>
        <h1 className="mt-2 font-serif text-3xl text-cream-50 sm:text-4xl">
          Send a gift
        </h1>
        <p className="mx-auto mt-2 max-w-sm text-sm text-[color:var(--color-muted)]">
          {canGift
            ? "Only if you'd like to. Scan or copy the details below to send through GCash — the mobile wallet used across the Philippines."
            : "The kind words already mean the world."}
        </p>
      </header>

      <GiftPanel profile={profile} firstName={firstName} />

      <p className="text-center text-sm text-[color:var(--color-cream-300)]">
        That&apos;s everything — you can close this tab whenever you&apos;re
        ready. Thank you for celebrating with {firstName}. 💛
      </p>

      <div className="text-center">
        <Link href="/" className="btn-ghost">
          ← Back to your message
        </Link>
      </div>
    </div>
  );
}
