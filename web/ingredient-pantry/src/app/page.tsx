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

const uses = [
  {
    title: "What to cook for dinner",
    body: "Type what's in your fridge and pantry, like chicken, rice and broccoli, and get dinner recipes you can make tonight, with the fewest extra ingredients first.",
  },
  {
    title: "Grocery shopping list",
    body: "Pick a dish and get the ingredients needed as a shopping list. Tick off what you already have and copy the rest to your notes before you go shopping.",
  },
  {
    title: "Meal prep for the week",
    body: "Planning meal prep? Find recipes that reuse the same ingredients, save the ones you like, and copy each recipe's shopping list for one grocery run.",
  },
];

const faqs = [
  {
    q: "What can I cook with the ingredients I have?",
    a: "Type the ingredients you have at home into the search box. You'll get recipes sorted so the ones that need the fewest extra ingredients come first, each with a list of what's missing.",
  },
  {
    q: "How do I get the ingredients needed for a dish?",
    a: "Switch to \"What I want to cook\", type the dish name, and you'll get a full ingredient list you can check off and copy as your grocery shopping list.",
  },
  {
    q: "Can I use it for meal prep?",
    a: "Yes. Search the ingredients you plan to buy in bulk to find several recipes that share them, save the ones you want to cook this week, and copy each shopping list.",
  },
  {
    q: "Is it free?",
    a: "You can try 5 searches free with no sign-up. Pro is a one-time $4.99 for unlimited searches.",
  },
];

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
            "Decide what to cook for dinner from the ingredients you have, or get a grocery shopping list for any dish. Handy for meal prep.",
          offers: [
            { "@type": "Offer", price: "0", priceCurrency: "USD", name: "Free (5 searches)" },
            { "@type": "Offer", price: "4.99", priceCurrency: "USD", name: "Pro (one-time)" },
          ],
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }}
      />

      <section className="space-y-3 text-center">
        <h1 className="text-3xl text-[var(--color-ink)] sm:text-4xl">
          What to cook with what you have
        </h1>
        <p className="mx-auto max-w-lg text-[var(--color-muted)]">
          Tell us what is in your kitchen and get dinner recipes you can make
          now, or pick a dish and get the grocery shopping list.
        </p>
        <TrialStatus />
      </section>

      <section className="rounded-3xl border border-[var(--color-border)] bg-white p-6 shadow-sm sm:p-8">
        <HomeSearch />
      </section>

      <section className="grid gap-4 sm:grid-cols-3">
        {uses.map((u) => (
          <div key={u.title} className="rounded-2xl border border-[var(--color-border)] bg-white p-5">
            <h2 className="font-semibold text-[var(--color-ink)]">{u.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">{u.body}</p>
          </div>
        ))}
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

      <section className="space-y-5">
        <h2 className="text-xl text-[var(--color-ink)]">Questions</h2>
        <dl className="space-y-5">
          {faqs.map((f) => (
            <div key={f.q}>
              <dt className="font-semibold text-[var(--color-ink)]">{f.q}</dt>
              <dd className="mt-1 text-sm text-[var(--color-muted)]">{f.a}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
