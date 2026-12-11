import { Breadcrumbs } from "@/components/Breadcrumbs";
import { RecipeCard } from "@/components/RecipeCard";
import { capitalize, getCombo, relatedCombos } from "@/lib/seo-pages";
import { findByIngredients } from "@/lib/spoonacular";
import type { PantryRecipeSummary } from "@/lib/types";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

export const revalidate = 3600;

export function generateStaticParams() {
  return [];
}

type PageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const combo = getCombo(slug);
  if (!combo) return {};
  const title = `Recipes with ${combo.label}`;
  const description = `Recipes you can make with ${combo.label}, sorted so the ones needing the fewest extra ingredients come first. Free, no sign-up.`;
  const path = `/recipes-with/${combo.slug}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path },
  };
}

export default async function RecipesWithPage({ params }: PageProps) {
  const { slug } = await params;
  const combo = getCombo(slug);
  if (!combo) notFound();

  let recipes: PantryRecipeSummary[] = [];
  let failed = false;
  try {
    recipes = await findByIngredients(combo.ingredients);
  } catch {
    failed = true;
  }

  const have = combo.ingredients.join(", ");

  return (
    <div className="space-y-8">
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Recipes by ingredient", path: "/recipes-with" },
          { name: capitalize(combo.label), path: `/recipes-with/${combo.slug}` },
        ]}
      />

      <header className="space-y-3">
        <h1 className="text-3xl text-[var(--color-ink)]">Recipes with {combo.label}</h1>
        <p className="text-[var(--color-muted)]">{combo.blurb}</p>
        <p className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3 text-sm text-[var(--color-ink)]">
          <span className="font-semibold">Tip:</span> {combo.tip}
        </p>
      </header>

      <section className="space-y-3">
        <h2 className="text-xl text-[var(--color-ink)]">
          What you can make with {combo.label}
        </h2>
        {failed || recipes.length === 0 ? (
          <p className="text-[var(--color-muted)]">
            Recipe list is unavailable right now.{" "}
            <Link href={`/?pantry=${encodeURIComponent(have)}`} className="text-[var(--color-primary)] underline">
              Search with these ingredients
            </Link>
          </p>
        ) : (
          <ul className="space-y-3">
            {recipes.map((r) => (
              <li key={r.id}>
                <RecipeCard
                  id={r.id}
                  title={r.title}
                  image={r.image}
                  have={have}
                  meta={`Uses ${r.usedIngredientCount} of these ingredients · ${r.missedIngredientCount} more needed`}
                />
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="rounded-3xl border border-[var(--color-border)] bg-white p-6 text-center shadow-sm">
        <h2 className="text-xl text-[var(--color-ink)]">Have more in the fridge?</h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-[var(--color-muted)]">
          Add everything you have and Ingredient Pantry matches recipes to all of it, with a
          shopping list for anything missing.
        </p>
        <Link
          href={`/?pantry=${encodeURIComponent(have)}`}
          className="mt-4 inline-block rounded-2xl bg-[var(--color-primary)] px-6 py-3 font-semibold text-white hover:bg-[var(--color-primary-dark)]"
        >
          Search with my ingredients
        </Link>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl text-[var(--color-ink)]">More ingredient combinations</h2>
        <ul className="grid gap-2 sm:grid-cols-2">
          {relatedCombos(combo.slug).map((c) => (
            <li key={c.slug}>
              <Link
                href={`/recipes-with/${c.slug}`}
                className="text-[var(--color-primary)] hover:underline"
              >
                Recipes with {c.label}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
