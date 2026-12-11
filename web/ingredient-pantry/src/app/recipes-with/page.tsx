import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ingredientCombos } from "@/lib/seo-pages";
import type { Metadata } from "next";
import Link from "next/link";

const title = "Recipes by ingredient";
const description =
  "Find recipes for the ingredients you already have: chicken and rice, eggs and spinach, ground beef and potatoes, and more.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/recipes-with" },
  openGraph: { title, description, url: "/recipes-with" },
};

export default function RecipesWithIndexPage() {
  return (
    <div className="space-y-8">
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: title, path: "/recipes-with" },
        ]}
      />
      <header className="space-y-3">
        <h1 className="text-3xl text-[var(--color-ink)]">{title}</h1>
        <p className="text-[var(--color-muted)]">
          Common ingredient pairings and what you can cook with them. For your exact fridge,{" "}
          <Link href="/" className="text-[var(--color-primary)] underline">
            search with everything you have
          </Link>
          .
        </p>
      </header>
      <ul className="grid gap-3 sm:grid-cols-2">
        {ingredientCombos.map((c) => (
          <li key={c.slug}>
            <Link
              href={`/recipes-with/${c.slug}`}
              className="block rounded-2xl border border-[var(--color-border)] bg-white px-4 py-3 text-[var(--color-ink)] transition hover:border-[var(--color-primary)]/40 hover:shadow-sm"
            >
              Recipes with {c.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
