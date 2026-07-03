import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Celebrate a New Graduate",
  description:
    "You've been invited to celebrate a new graduate. Leave a message, and send a small gift if you'd like.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <header className="w-full border-b border-[rgba(212,175,55,0.12)]">
          <div className="mx-auto flex max-w-2xl items-center justify-center px-5 py-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-[0.7rem] uppercase tracking-[0.3em] text-gold-400 transition hover:text-cream-100"
            >
              <span aria-hidden="true">🎓</span>
              <span>A Graduation Celebration</span>
            </Link>
          </div>
        </header>
        <main className="flex-1 w-full">{children}</main>
        <footer className="w-full py-8 text-center text-xs text-[color:var(--color-muted)]">
          <span className="font-serif tracking-wide">
            Made with pride, Class of{" "}
            <span className="text-gold-gradient">2026</span>
          </span>
          <span className="mx-2 opacity-40">·</span>
          <Link
            href="/dashboard"
            className="opacity-60 hover:opacity-100 hover:text-gold-400 transition"
          >
            owner
          </Link>
        </footer>
      </body>
    </html>
  );
}
