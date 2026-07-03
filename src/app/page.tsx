import Link from "next/link";
import PremiumCard from "@/components/PremiumCard";
import MessageForm from "@/components/MessageForm";
import { getProfile } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function MessagePage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const [profile, params] = await Promise.all([getProfile(), searchParams]);
  const firstName = profile?.name?.split(" ")[0] || "the graduate";
  const canGift = Boolean(profile?.gcash_number || profile?.gcash_qr_url);

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col items-stretch gap-10 px-5 py-12 sm:py-16">
      {/* Who you're celebrating */}
      <PremiumCard profile={profile} />

      {/* Step 1 — the message */}
      <section
        aria-labelledby="step-message"
        className="gold-border rounded-3xl p-6 sm:p-8"
      >
        <div className="mb-6 flex items-start gap-4">
          <span className="program-num" aria-hidden="true">
            1
          </span>
          <div>
            <h2 id="step-message" className="font-serif text-2xl text-cream-50">
              Leave a message
            </h2>
            <p className="mt-1 text-sm text-[color:var(--color-muted)]">
              A note {firstName} will read and keep. Anonymous unless you sign
              your name.
            </p>
          </div>
        </div>
        <MessageForm error={params.error} />
      </section>

      {/* Step 2 — the optional gift */}
      {canGift && (
        <section
          aria-labelledby="step-gift"
          className="rounded-3xl border border-[rgba(212,175,55,0.18)] bg-[rgba(212,175,55,0.03)] p-6 text-center sm:p-8"
        >
          <div className="mb-3 flex items-center justify-center gap-3">
            <span className="program-num" aria-hidden="true">
              2
            </span>
            <h2 id="step-gift" className="font-serif text-2xl text-cream-50">
              Send a gift{" "}
              <span className="align-middle text-sm font-normal tracking-wide text-[color:var(--color-muted)]">
                (optional)
              </span>
            </h2>
          </div>
          <p className="mx-auto mb-5 max-w-sm text-sm text-[color:var(--color-muted)]">
            Want to add a little something? You can send {firstName} a gift
            through GCash. Your kind words already mean the world.
          </p>
          <Link href="/gift" className="btn-ghost">
            🎁 View gift details
          </Link>
        </section>
      )}
    </div>
  );
}
