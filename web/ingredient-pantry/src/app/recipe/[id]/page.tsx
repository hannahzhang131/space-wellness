import { RecipeDetailView } from "@/components/RecipeDetailView";
import { getRecipeInformation } from "@/lib/spoonacular";
import Link from "next/link";

type PageProps = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ have?: string }>;
};

export default async function RecipePage({ params, searchParams }: PageProps) {
  const { id } = await params;
  const { have } = await searchParams;
  const num = Number(id);
  if (!Number.isFinite(num) || num < 1) {
    return (
      <p>
        Invalid recipe.{" "}
        <Link href="/" className="text-[var(--color-primary)] underline">
          Home
        </Link>
      </p>
    );
  }

  let recipe;
  try {
    recipe = await getRecipeInformation(num);
  } catch {
    return (
      <div className="space-y-2">
        <p className="text-[var(--color-muted)]">
          Could not load this recipe. Check that <code>SPOONACULAR_API_KEY</code>{" "}
          is set on the server.
        </p>
        <Link href="/" className="text-[var(--color-primary)] underline">
          ← Home
        </Link>
      </div>
    );
  }

  const pantryHave = have
    ? decodeURIComponent(have)
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean)
    : undefined;

  return <RecipeDetailView recipe={recipe} pantryHave={pantryHave} />;
}