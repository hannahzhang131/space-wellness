import { Breadcrumbs } from "@/components/Breadcrumbs";
import { RecipeCard } from "@/components/RecipeCard";
import { capitalize, getDishGuide, relatedDishes } from "@/lib/seo-pages";
import { getRecipeInformation, searchRecipesByName } from "@/lib/spoonacular";
import type { DishSearchHit, RecipeDetail } from "@/lib/types";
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
  const guide = getDishGuide(slug);
  if (!guide) return {};
  const title = `Ingredients for ${guide.dish}: shopping list`;
  const description = `Everything you need to make ${guide.dish}, as a shopping list you can check off and copy. Plus other ${guide.dish} recipes to compare.`;
  const path = `/ingredients-for/${guide.slug}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path },
  };
}

export default async function IngredientsForPage({ params }: PageProps) {
  const { slug } = await params;
  const guide = getDishGuide(slug);
  if (!guide) notFound();

  let hits: DishSearchHit[] = [];
  let top: RecipeDetail | null = null;
  try {
    hits = await searchRecipesByName(guide.query);
    if (hits[0]) top = await getRecipeInformation(hits[0].id);
  } catch {
    /* render the page without live data */
  }

  const others = hits.filter((h) => h.id !== top?.id);

  return (
    <div className="space-y-8">
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Shopping lists by dish", path: "/ingredients-for" },
          { name: capitalize(guide.dish), path: `/ingredients-for/${guide.slug}` },
        ]}
      />

      <header className="space-y-3">
        <h1 className="text-3xl text-[var(--color-ink)]">Ingredients for {guide.dish}</h1>
        <p className="text-[var(--color-muted)]">{guide.blurb}</p>
        <p className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3 text-sm text-[var(--color-ink)]">
          <span className="font-semibold">Tip:</span> {guide.tip}
        </p>
      </header>

      {top ? (
        <section className="rounded-2xl border border-[var(--color-border)] bg-white p-5">
          <h2 className="text-xl text-[var(--color-ink)]">Shopping list: {top.title}</h2>
          <p className="mt-1 text-sm text-[var(--color-muted)]">
            {[
              top.servings ? `Serves ${top.servings}` : null,
              top.readyInMinutes ? `${top.readyInMinutes} min` : null,
              `${top.ingredients.length} ingredients`,
            ]
              .filter(Boolean)
              .join(" · ")}
          </p>
          <ul className="mt-4 list-disc space-y-1.5 pl-5 text-[var(--color-ink)]">
            {top.ingredients.map((ing, i) => (
              <li key={`${ing.id ?? i}-${ing.original}`}>{ing.original}</li>
            ))}
          </ul>
          <Link
            href={`/recipe/${top.id}`}
            className="mt-5 inline-block rounded-2xl bg-[var(--color-primary)] px-5 py-2.5 font-semibold text-white hover:bg-[var(--color-primary-dark)]"
          >
            Check off what you have and copy the list
          </Link>
        </section>
      ) : (
        <p className="text-[var(--color-muted)]">
          Shopping list is unavailable right now.{" "}
          <Link
            href={`/?dish=${encodeURIComponent(guide.query)}`}
            className="text-[var(--color-primary)] underline"
          >
            Search for {guide.dish}
          </Link>
        </p>
      )}

      {others.length > 0 ? (
        <section className="space-y-3">
          <h2 className="text-xl text-[var(--color-ink)]">Other {guide.dish} recipes</h2>
          <ul className="space-y-3">
            {others.map((r) => (
              <li key={r.id}>
                <RecipeCard id={r.id} title={r.title} image={r.image} />
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <section className="rounded-3xl border border-[var(--color-border)] bg-white p-6 text-center shadow-sm">
        <h2 className="text-xl text-[var(--color-ink)]">Cooking something else?</h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-[var(--color-muted)]">
          Type any dish and get its ingredients as a checklist, or start from what is
          already in your kitchen.
        </p>
        <Link
          href="/"
          className="mt-4 inline-block rounded-2xl bg-[var(--color-primary)] px-6 py-3 font-semibold text-white hover:bg-[var(--color-primary-dark)]"
        >
          Search a dish
        </Link>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl text-[var(--color-ink)]">More shopping lists</h2>
        <ul className="grid gap-2 sm:grid-cols-2">
          {relatedDishes(guide.slug).map((d) => (
            <li key={d.slug}>
              <Link
                href={`/ingredients-for/${d.slug}`}
                className="text-[var(--color-primary)] hover:underline"
              >
                Ingredients for {d.dish}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
