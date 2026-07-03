import Link from "next/link";
import { isAuthenticated } from "@/lib/auth";
import { getProfile, getMessages } from "@/lib/data";
import { logout } from "@/app/actions";
import LoginForm from "@/components/dashboard/LoginForm";
import ProfileForm from "@/components/dashboard/ProfileForm";
import MessageInbox from "@/components/dashboard/MessageInbox";

export const dynamic = "force-dynamic";

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; saved?: string }>;
}) {
  const params = await searchParams;

  if (!(await isAuthenticated())) {
    return <LoginForm error={params.error === "1"} />;
  }

  const [profile, messages] = await Promise.all([getProfile(), getMessages()]);

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-8 px-5 py-12">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="font-serif text-3xl text-gold-gradient">Dashboard</h1>
          <div className="mt-1 flex gap-4 text-sm">
            <Link href="/" className="text-[color:var(--color-muted)] hover:text-gold-400">
              View public page ↗
            </Link>
          </div>
        </div>
        <form action={logout}>
          <button type="submit" className="btn-ghost">
            Log out
          </button>
        </form>
      </header>

      {params.saved === "1" && (
        <p className="rounded-xl border border-[rgba(212,175,55,0.3)] bg-[rgba(212,175,55,0.06)] px-4 py-3 text-sm text-gold-400">
          Saved ✓ Your card is up to date.
        </p>
      )}
      {params.error === "save" && (
        <p className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
          Could not save. Check your Supabase setup and try again.
        </p>
      )}
      {params.error === "upload" && (
        <p className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
          QR upload failed. Make sure the &quot;assets&quot; storage bucket exists.
        </p>
      )}

      <ProfileForm profile={profile} />
      <MessageInbox messages={messages} />
    </div>
  );
}
