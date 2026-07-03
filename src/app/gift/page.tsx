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

  return (
    <div className="mx-auto flex w-full max-w-lg flex-col items-stretch gap-8 px-5 py-14 sm:py-20">
      {justSent && (
        <div className="rounded-2xl border border-[rgba(212,175,55,0.3)] bg-[rgba(212,175,55,0.06)] px-6 py-5 text-center">
          <p className="font-serif text-2xl text-gold-gradient">
            Your message was sent 💌
          </p>
          <p className="mt-1 text-sm text-[color:var(--color-cream-300)]">
            Thank you for making {firstName}&apos;s day brighter.
          </p>
        </div>
      )}

      <header className="text-center">
        <h1 className="font-serif text-3xl text-cream-50 sm:text-4xl">
          {justSent ? "Care to send a small gift?" : "Send a gift"}
        </h1>
        <p className="mt-2 text-sm text-[color:var(--color-muted)]">
          Completely optional — the kind words already mean the world.
        </p>
      </header>

      <GiftPanel profile={profile} />

      <div className="text-center">
        <Link href="/" className="btn-ghost">
          ← Back to message
        </Link>
      </div>
    </div>
  );
}
