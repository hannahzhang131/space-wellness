import { LogoMark } from "@/components/LogoMark";
import { storeUrl, SUPPORT_EMAIL } from "@/lib/links";
import { siteUrl } from "@/lib/site-url";
import type { Metadata } from "next";
import { DM_Sans, Newsreader } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const bodyFont = DM_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const displayFont = Newsreader({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600"],
});

const description =
  "Paste your text and see which words and sentences sound like ChatGPT wrote them, with suggestions to fix each one. Free, private, runs in your browser.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: {
    default: "AI Writing Checker: find phrases that sound like AI",
    template: "%s | AI Writing Checker",
  },
  description,
  applicationName: "AI Writing Checker",
  openGraph: {
    type: "website",
    siteName: "AI Writing Checker",
    locale: "en_US",
    title: "AI Writing Checker: find phrases that sound like AI",
    description,
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Writing Checker: find phrases that sound like AI",
    description,
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${bodyFont.variable} ${displayFont.variable} antialiased`}>
        <header className="border-b border-[var(--color-border)]">
          <div className="mx-auto flex max-w-3xl items-center justify-between gap-4 px-5 py-4">
            <Link href="/" className="flex items-center gap-2.5 font-display text-xl text-[var(--color-ink)]">
              <LogoMark size={32} />
              AI Writing Checker
            </Link>
            <nav className="flex items-center gap-4 text-sm">
              <Link
                href="/phrases"
                className="hidden text-[var(--color-muted)] hover:text-[var(--color-ink)] sm:inline"
              >
                AI phrases
              </Link>
              <a
                href={storeUrl("header")}
                target="_blank"
                rel="noopener"
                className="rounded-full border border-[var(--color-primary)] px-3 py-1 font-medium text-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-white"
              >
                Chrome extension
              </a>
            </nav>
          </div>
        </header>
        <main className="mx-auto max-w-3xl px-5 py-10">{children}</main>
        <footer className="border-t border-[var(--color-border)]">
          <div className="mx-auto flex max-w-3xl flex-wrap gap-x-5 gap-y-2 px-5 py-6 text-sm text-[var(--color-muted)]">
            <Link href="/phrases" className="hover:underline">
              Words that sound like AI
            </Link>
            <a href={storeUrl("footer")} target="_blank" rel="noopener" className="hover:underline">
              Chrome extension
            </a>
            <Link href="/privacy" className="hover:underline">
              Privacy
            </Link>
            <a href={`mailto:${SUPPORT_EMAIL}`} className="hover:underline">
              Support
            </a>
            <span>© Oceanink Ltd</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
