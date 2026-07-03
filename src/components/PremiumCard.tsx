/* eslint-disable @next/next/no-img-element */
import { GraduateProfile } from "@/lib/types";

export default function PremiumCard({
  profile,
}: {
  profile: GraduateProfile | null;
}) {
  const name = profile?.name || "The Graduate";
  const degree = profile?.degree;
  const school = profile?.school;
  const year = profile?.graduation_year;
  const quote = profile?.quote;
  const photo = profile?.photo_url;

  return (
    <div className="gold-border gold-glow rounded-3xl p-[1.5px]">
      <div className="relative overflow-hidden rounded-3xl px-8 py-10 sm:px-10 sm:py-12">
        {/* corner flourishes */}
        <div className="pointer-events-none absolute inset-0 opacity-[0.15]">
          <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[radial-gradient(circle,var(--color-gold-500),transparent_70%)]" />
          <div className="absolute -bottom-20 -left-16 h-48 w-48 rounded-full bg-[radial-gradient(circle,var(--color-gold-500),transparent_70%)]" />
        </div>

        <div className="relative flex flex-col items-center text-center">
          {photo && (
            <img
              src={photo}
              alt={`${name} on graduation day`}
              className="mb-6 max-h-32 w-auto max-w-[55%] rounded-2xl border border-[rgba(212,175,55,0.35)] object-contain shadow-lg sm:max-h-40"
            />
          )}

          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-[rgba(212,175,55,0.35)] px-4 py-1.5 text-[0.7rem] font-medium uppercase tracking-[0.25em] text-gold-400">
            🎓 Graduate
          </span>

          <h1 className="break-words font-serif text-4xl leading-tight sm:text-5xl">
            <span className="text-gold-gradient">{name}</span>
          </h1>

          {degree && (
            <p className="mt-4 max-w-md font-serif text-lg text-cream-50 sm:text-xl">
              {degree}
            </p>
          )}

          {(school || year) && (
            <p className="mt-2 text-sm tracking-wide text-[color:var(--color-cream-300)]">
              {[school, year].filter(Boolean).join("  ·  ")}
            </p>
          )}

          <div className="my-7 flex w-full items-center gap-3">
            <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[rgba(212,175,55,0.4)] to-transparent" />
            <span className="text-gold-500">✦</span>
            <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[rgba(212,175,55,0.4)] to-transparent" />
          </div>

          {quote ? (
            <blockquote className="max-w-md font-serif text-lg italic leading-relaxed text-cream-100">
              &ldquo;{quote}&rdquo;
            </blockquote>
          ) : (
            <p className="max-w-md text-sm text-[color:var(--color-muted)]">
              Celebrating years of hard work and a bright road ahead.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
