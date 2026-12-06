import type { Metadata } from "next";
import Link from "next/link";
import { ButtonLink } from "../components/ui";
import "./globals.css";

export const metadata: Metadata = { title: "Побачення", description: "Побачення для пари" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="uk">
      <body className="min-h-screen font-sans">
        <div className="sticky top-0 z-10 px-3 pt-3">
          <header className="mx-auto flex max-w-2xl items-center justify-between rounded-glass border border-glass-border bg-glass px-4 py-2 shadow-glass backdrop-blur-xl backdrop-saturate-150">
            <Link href="/" className="text-lg font-semibold text-accent-strong">💕 Побачення</Link>
            <ButtonLink href="/new" className="px-4">Створити побачення</ButtonLink>
          </header>
        </div>
        <main className="mx-auto max-w-2xl px-4 py-6">{children}</main>
      </body>
    </html>
  );
}
