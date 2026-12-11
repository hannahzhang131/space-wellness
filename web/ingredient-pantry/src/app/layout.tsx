import { Header } from "@/components/Header";
import type { Metadata } from "next";
import { DM_Sans, Fraunces } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const bodyFont = DM_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const displayFont = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Ingredient Pantry — Cook from what you have",
  description:
    "Enter what is in your kitchen or the dish you want to make. Get recipes and ingredient lists — simple, web-first.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${bodyFont.variable} ${displayFont.variable} min-h-screen antialiased`}
      >
        <Header />
        <main className="mx-auto max-w-3xl px-4 py-8">{children}</main>
        <footer className="mx-auto max-w-3xl px-4 pb-10 pt-4 text-center text-xs text-[var(--color-muted)]">
          © {new Date().getFullYear()} OceanInk ·{" "}
          <a
            href="mailto:recipeconnects@oceanink.co"
            className="underline hover:text-[var(--color-primary)]"
          >
            Support
          </a>
          <span className="mx-1">·</span>
          <Link href="/privacy" className="underline hover:text-[var(--color-primary)]">
            Privacy
          </Link>
          <span className="mx-1">·</span>
          Recipe data via{" "}
          <a
            href="https://spoonacular.com/food-api"
            className="underline hover:text-[var(--color-primary)]"
            rel="noopener noreferrer"
            target="_blank"
          >
            Spoonacular
          </a>
        </footer>
      </body>
    </html>
  );
}