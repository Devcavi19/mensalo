"use client";

import { useState } from "react";
import { useFormStatus } from "react-dom";
import { submitMessage } from "@/app/actions";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button type="submit" className="btn-gold w-full" disabled={pending}>
      {pending ? "Sending…" : "Send message 💌"}
    </button>
  );
}

export default function MessageForm({ error }: { error?: string }) {
  const [count, setCount] = useState(0);

  return (
    <form action={submitMessage} className="flex flex-col gap-4">
      <div>
        <label
          htmlFor="sender_name"
          className="mb-1.5 block text-sm text-[color:var(--color-cream-300)]"
        >
          Your name{" "}
          <span className="text-[color:var(--color-muted)]">
            (optional — leave blank to stay anonymous)
          </span>
        </label>
        <input
          id="sender_name"
          name="sender_name"
          type="text"
          maxLength={60}
          placeholder="A secret well-wisher…"
          className="field"
          autoComplete="off"
        />
      </div>

      <div>
        <label
          htmlFor="body"
          className="mb-1.5 block text-sm text-[color:var(--color-cream-300)]"
        >
          Your message <span className="text-gold-400">*</span>
        </label>
        <textarea
          id="body"
          name="body"
          required
          rows={5}
          maxLength={1000}
          onChange={(e) => setCount(e.target.value.length)}
          placeholder="Congratulations! Write something they'll remember…"
          className="field resize-none"
        />
        <div className="mt-1 text-right text-xs text-[color:var(--color-muted)]">
          {count}/1000
        </div>
      </div>

      {error && (
        <p className="rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-sm text-red-300">
          {error === "empty"
            ? "Please write a message before sending."
            : "Something went wrong sending your message. Please try again."}
        </p>
      )}

      <SubmitButton />
      <p className="text-center text-xs text-[color:var(--color-muted)]">
        Messages are anonymous unless you choose to sign your name.
      </p>
    </form>
  );
}
