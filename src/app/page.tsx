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

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col items-stretch gap-10 px-5 py-14 sm:py-20">
      <header className="text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-[color:var(--color-muted)]">
          A note for
        </p>
        <h2 className="mt-2 font-serif text-2xl text-cream-50 sm:text-3xl">
          Celebrate <span className="text-gold-gradient">{firstName}</span>
        </h2>
      </header>

      <PremiumCard profile={profile} />

      <section className="gold-border rounded-3xl p-6 sm:p-8">
        <h3 className="mb-1 font-serif text-2xl text-cream-50">
          Leave a message
        </h3>
        <p className="mb-6 text-sm text-[color:var(--color-muted)]">
          Share a memory, a wish, or a word of encouragement.
        </p>
        <MessageForm error={params.error} />
      </section>

      <div className="text-center">
        <Link href="/gift" className="btn-ghost">
          🎁 Send a gift instead
        </Link>
      </div>
    </div>
  );
}
