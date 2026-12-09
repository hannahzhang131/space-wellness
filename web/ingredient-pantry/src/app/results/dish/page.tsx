"use client";

import { RecipeCard } from "@/components/RecipeCard";
import type { DishSearchHit } from "@/lib/types";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";

function DishResultsInner() {
  const params = useSearchParams();
  const q = params.get("q") ?? "";
  const [recipes, setRecipes] = useState<DishSearchHit[] | null>(null);

  useEffect(() => {
    if (!q) return;
    const cached = sessionStorage.getItem(`ip-dish-${q}`);
    if (cached) {
      try {
        setRecipes(JSON.parse(cached) as DishSearchHit[]);
      } catch {
        setRecipes([]);
      }
    }
  }, [q]);

  const label = decodeURIComponent(q);

  return (
    <div className="space-y-6">
      <Link href="/" className="text-sm text-[var(--color-primary)] hover:underline">
        ← New search
      </Link>

      <div>
        <h1 className="text-2xl font-semibold text-[var(--color-ink)]">
          Dishes matching “{label}”
        </h1>
        <p className="mt-1 text-sm text-[var(--color-muted)]">
          Pick one for the full recipe and shopping list.
        </p>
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
              <RecipeCard id={r.id} title={r.title} image={r.image} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function DishResultsPage() {
  return (
    <Suspense fallback={<p className="text-[var(--color-muted)]">Loading…</p>}>
      <DishResultsInner />
    </Suspense>
  );
}