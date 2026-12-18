import { Header } from "@/components/Header";
import { siteUrl } from "@/lib/site-url";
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

const homeTitle = "What to cook for dinner? Recipes from ingredients you have";
const description =
  "Not sure what to cook? Type the ingredients you have and get easy dinner recipes, or pick a dish and get a grocery shopping list. Handy for meal prep. Free to try, no sign-up.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: {
    default: homeTitle,
    template: "%s | Ingredient Pantry",
  },
  description,
  applicationName: "Ingredient Pantry",
  openGraph: {
    type: "website",
    siteName: "Ingredient Pantry",
    locale: "en_US",
    title: homeTitle,
    description,
  },
  twitter: {
    card: "summary_large_image",
    title: homeTitle,
    description,
  },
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
        <footer className="mx-auto max-w-3xl space-y-2 px-4 pb-10 pt-4 text-center text-xs text-[var(--color-muted)]">
          <p>
            <Link href="/recipes-with" className="underline hover:text-[var(--color-primary)]">
              Recipes by ingredient
            </Link>
            <span className="mx-1">·</span>
            <Link href="/ingredients-for" className="underline hover:text-[var(--color-primary)]">
              Shopping lists by dish
            </Link>
          </p>
          <p>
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
          </p>
        </footer>
      </body>
    </html>
  );
}
