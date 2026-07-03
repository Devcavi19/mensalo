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
  title: "A Message for the Graduate",
  description:
    "Send an anonymous message and, if you'd like, a small gift to celebrate the graduate.",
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
