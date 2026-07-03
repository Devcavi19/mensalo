import { toggleRead } from "@/app/actions";
import { Message } from "@/lib/types";

function formatDate(iso: string): string {
  return new Date(iso).toLocaleString("en-PH", {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

export default function MessageInbox({ messages }: { messages: Message[] }) {
  const unread = messages.filter((m) => !m.is_read).length;

  return (
    <div className="gold-border rounded-3xl p-6 sm:p-8">
      <div className="mb-6 flex items-baseline justify-between">
        <h2 className="font-serif text-2xl text-cream-50">Inbox</h2>
        <span className="text-sm text-[color:var(--color-muted)]">
          {messages.length} total
          {unread > 0 && (
            <span className="ml-2 rounded-full bg-[rgba(212,175,55,0.18)] px-2.5 py-0.5 text-gold-400">
              {unread} new
            </span>
          )}
        </span>
      </div>

      {messages.length === 0 ? (
        <p className="py-8 text-center text-sm text-[color:var(--color-muted)]">
          No messages yet. Share your link and they&apos;ll appear here. 💌
        </p>
      ) : (
        <ul className="flex flex-col gap-3">
          {messages.map((m) => (
            <li
              key={m.id}
              className={`rounded-2xl border px-5 py-4 transition ${
                m.is_read
                  ? "border-[rgba(212,175,55,0.12)] bg-transparent"
                  : "border-[rgba(212,175,55,0.3)] bg-[rgba(212,175,55,0.05)]"
              }`}
            >
              <div className="mb-1.5 flex items-center justify-between gap-3">
                <span className="min-w-0 truncate font-medium text-gold-400">
                  {m.sender_name || "Anonymous"}
                </span>
                <span className="shrink-0 text-xs text-[color:var(--color-muted)]">
                  {formatDate(m.created_at)}
                </span>
              </div>
              <p className="whitespace-pre-wrap break-words text-cream-100">
                {m.body}
              </p>
              <form action={toggleRead} className="mt-2 text-right">
                <input type="hidden" name="id" value={m.id} />
                <input type="hidden" name="is_read" value={String(!m.is_read)} />
                <button
                  type="submit"
                  className="text-xs text-[color:var(--color-muted)] underline-offset-2 hover:text-gold-400 hover:underline"
                >
                  {m.is_read ? "Mark as unread" : "Mark as read"}
                </button>
              </form>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
