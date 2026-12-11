import { HomeSearch } from "@/components/HomeSearch";
import { JsonLd } from "@/components/JsonLd";
import { TrialStatus } from "@/components/TrialStatus";
import { dishGuides, ingredientCombos } from "@/lib/seo-pages";
import { siteUrl } from "@/lib/site-url";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const popularCombos = ingredientCombos.slice(0, 8);
const popularDishes = dishGuides.slice(0, 8);

export default function HomePage() {
  const base = siteUrl();
  return (
    <div className="space-y-10">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: "Ingredient Pantry",
          url: `${base}/`,
          applicationCategory: "LifestyleApplication",
          operatingSystem: "Any",
          description:
            "Find recipes from the ingredients you have, or get a shopping list for any dish.",
          offers: [
            { "@type": "Offer", price: "0", priceCurrency: "USD", name: "Free (5 searches)" },
            { "@type": "Offer", price: "4.99", priceCurrency: "USD", name: "Pro (one-time)" },
          ],
        }}
      />

      <section className="space-y-3 text-center">
        <h1 className="text-3xl text-[var(--color-ink)] sm:text-4xl">
          Cook from what you have
        </h1>
        <p className="mx-auto max-w-lg text-[var(--color-muted)]">
          Tell us what is in your kitchen, or the dish you want to make. We will
          show recipes and what to buy.
        </p>
        <TrialStatus />
      </section>

      <section className="rounded-3xl border border-[var(--color-border)] bg-white p-6 shadow-sm sm:p-8">
        <HomeSearch />
      </section>

      <section className="grid gap-8 sm:grid-cols-2">
        <div className="space-y-3">
          <h2 className="text-xl text-[var(--color-ink)]">Popular ingredient combos</h2>
          <ul className="space-y-1.5 text-sm">
            {popularCombos.map((c) => (
              <li key={c.slug}>
                <Link href={`/recipes-with/${c.slug}`} className="text-[var(--color-primary)] hover:underline">
                  Recipes with {c.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/recipes-with" className="inline-block text-sm text-[var(--color-muted)] underline">
            See all
          </Link>
        </div>
        <div className="space-y-3">
          <h2 className="text-xl text-[var(--color-ink)]">Shopping lists for</h2>
          <ul className="space-y-1.5 text-sm">
            {popularDishes.map((d) => (
              <li key={d.slug}>
                <Link href={`/ingredients-for/${d.slug}`} className="text-[var(--color-primary)] hover:underline">
                  Ingredients for {d.dish}
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/ingredients-for" className="inline-block text-sm text-[var(--color-muted)] underline">
            See all
          </Link>
        </div>
      </section>
    </div>
  );
}
