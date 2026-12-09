"use client";

import { RecipeCard } from "@/components/RecipeCard";
import type { PantryRecipeSummary } from "@/lib/types";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";

function PantryResultsInner() {
  const params = useSearchParams();
  const ingredients = params.get("ingredients") ?? "";
  const [recipes, setRecipes] = useState<PantryRecipeSummary[] | null>(null);

  useEffect(() => {
    if (!ingredients) return;
    const cached = sessionStorage.getItem(`ip-pantry-${ingredients}`);
    if (cached) {
      try {
        setRecipes(JSON.parse(cached) as PantryRecipeSummary[]);
      } catch {
        setRecipes([]);
      }
    }
  }, [ingredients]);

  const label = decodeURIComponent(ingredients).replace(/,/g, ", ");

  return (
    <div className="space-y-6">
      <Link href="/" className="text-sm text-[var(--color-primary)] hover:underline">
        ← New search
      </Link>

      <div>
        <h1 className="text-2xl font-semibold text-[var(--color-ink)]">
          Recipes you can make
        </h1>
        <p className="mt-1 text-[var(--color-muted)]">Using: {label || "—"}</p>
      </div>

      {recipes === null ? (
        <p className="text-[var(--color-muted)]">Loading…</p>
      ) : recipes.length === 0 ? (
        <p className="text-[var(--color-muted)]">
          No results in session.{" "}
          <Link href="/" className="text-[var(--color-primary)] underline">
            Search again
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
                have={decodeURIComponent(ingredients)}
                meta={`Uses ${r.usedIngredientCount} of your ingredients · missing ${r.missedIngredientCount}`}
              />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function PantryResultsPage() {
  return (
    <Suspense fallback={<p className="text-[var(--color-muted)]">Loading…</p>}>
      <PantryResultsInner />
    </Suspense>
  );
}