import { login } from "@/app/actions";

export default function LoginForm({ error }: { error?: boolean }) {
  return (
    <div className="mx-auto flex min-h-[70vh] w-full max-w-sm flex-col justify-center px-5">
      <div className="gold-border gold-glow rounded-3xl p-8">
        <h1 className="mb-1 text-center font-serif text-3xl text-gold-gradient">
          Owner access
        </h1>
        <p className="mb-6 text-center text-sm text-[color:var(--color-muted)]">
          Enter your password to edit your card and read messages.
        </p>
        <form action={login} className="flex flex-col gap-4">
          <input
            name="password"
            type="password"
            required
            autoFocus
            placeholder="Password"
            className="field"
          />
          {error && (
            <p className="text-center text-sm text-red-300">
              Incorrect password. Try again.
            </p>
          )}
          <button type="submit" className="btn-gold w-full">
            Enter
          </button>
        </form>
      </div>
    </div>
  );
}
