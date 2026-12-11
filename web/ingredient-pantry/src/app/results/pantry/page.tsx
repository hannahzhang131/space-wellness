"use client";

import { RecipeCard } from "@/components/RecipeCard";
import { runPantrySearch } from "@/lib/run-search-client";
import type { PantryRecipeSummary } from "@/lib/types";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";

function PantryResultsInner() {
  const params = useSearchParams();
  const ingredients = params.get("ingredients") ?? "";
  const [recipes, setRecipes] = useState<PantryRecipeSummary[] | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!ingredients) return;

    async function load() {
      const cached = sessionStorage.getItem(`ip-pantry-${ingredients}`);
      if (cached) {
        try {
          setRecipes(JSON.parse(cached) as PantryRecipeSummary[]);
          return;
        } catch {
          /* refetch below */
        }
      }

      const text = decodeURIComponent(ingredients);
      const result = await runPantrySearch(text, {
        chargeTrial: false,
        save: false,
      });
      if (result.ok) {
        setRecipes(result.recipes);
      } else if (typeof result.error === "object") {
        setError(result.error.message);
        setRecipes([]);
      } else {
        setRecipes([]);
      }
    }

    void load();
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

      {error ? <p className="text-sm text-red-700">{error}</p> : null}

      {recipes === null ? (
        <p className="text-[var(--color-muted)]">Loading…</p>
      ) : recipes.length === 0 ? (
        <p className="text-[var(--color-muted)]">
          No recipes found.{" "}
          <Link href="/" className="text-[var(--color-primary)] underline">
            Try another search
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