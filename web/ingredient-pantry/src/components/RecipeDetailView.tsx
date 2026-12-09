"use client";

import type { RecipeDetail } from "@/lib/types";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useState } from "react";

export function RecipeDetailView({
  recipe,
  pantryHave,
}: {
  recipe: RecipeDetail;
  pantryHave?: string[];
}) {
  const haveSet = new Set(
    (pantryHave ?? []).map((s) => s.toLowerCase().trim()).filter(Boolean),
  );

  const [checked, setChecked] = useState<Record<number, boolean>>(() => {
    const init: Record<number, boolean> = {};
    recipe.ingredients.forEach((ing, i) => {
      const name = ing.name.toLowerCase();
      init[i] = [...haveSet].some((h) => name.includes(h) || h.includes(name));
    });
    return init;
  });

  const toggle = (i: number) =>
    setChecked((c) => ({ ...c, [i]: !c[i] }));

  const toBuy = recipe.ingredients.filter((_, i) => !checked[i]);

  const copyList = useCallback(() => {
    const lines = toBuy.map((ing) => `• ${ing.original}`);
    const text = `${recipe.title}\n\nTo buy:\n${lines.join("\n")}`;
    void navigator.clipboard.writeText(text);
  }, [recipe.title, toBuy]);

  return (
    <article className="space-y-8">
      <Link href="/" className="text-sm text-[var(--color-primary)] hover:underline">
        ← New search
      </Link>

      <header className="space-y-4">
        <h1 className="text-3xl font-semibold leading-tight text-[var(--color-ink)]">
          {recipe.title}
        </h1>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
          {recipe.image ? (
            <div className="relative h-48 w-full shrink-0 overflow-hidden rounded-2xl bg-[var(--color-surface)] sm:h-40 sm:w-40">
              <Image
                src={recipe.image}
                alt=""
                fill
                className="object-cover"
                sizes="(max-width: 640px) 100vw, 160px"
                priority
              />
            </div>
          ) : null}
          <div className="text-sm text-[var(--color-muted)]">
            {recipe.readyInMinutes ? (
              <p>
                <span className="font-medium text-[var(--color-ink)]">Time:</span>{" "}
                {recipe.readyInMinutes} min
              </p>
            ) : null}
            {recipe.servings ? (
              <p>
                <span className="font-medium text-[var(--color-ink)]">Servings:</span>{" "}
                {recipe.servings}
              </p>
            ) : null}
            {recipe.summary ? <p className="mt-2">{recipe.summary}</p> : null}
          </div>
        </div>
      </header>

      <section className="rounded-2xl border border-[var(--color-border)] bg-white p-5">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-semibold text-[var(--color-ink)]">
            Ingredients
          </h2>
          <button
            type="button"
            onClick={copyList}
            className="rounded-full border border-[var(--color-border)] px-3 py-1 text-sm text-[var(--color-primary)] hover:bg-[var(--color-surface)]"
          >
            Copy shopping list
          </button>
        </div>
        <p className="mb-3 text-xs text-[var(--color-muted)]">
          Check off what you already have. Unchecked items are your shopping list.
        </p>
        <ul className="space-y-2">
          {recipe.ingredients.map((ing, i) => (
            <li key={`${ing.id ?? i}-${ing.original}`}>
              <label className="flex cursor-pointer gap-3 rounded-lg px-2 py-1.5 hover:bg-[var(--color-surface)]">
                <input
                  type="checkbox"
                  checked={!!checked[i]}
                  onChange={() => toggle(i)}
                  className="mt-1 accent-[var(--color-primary)]"
                />
                <span
                  className={
                    checked[i]
                      ? "text-[var(--color-muted)] line-through"
                      : "text-[var(--color-ink)]"
                  }
                >
                  {ing.original}
                </span>
              </label>
            </li>
          ))}
        </ul>
      </section>

      {recipe.instructions ? (
        <section className="rounded-2xl border border-[var(--color-border)] bg-white p-5">
          <h2 className="mb-3 text-lg font-semibold text-[var(--color-ink)]">
            Instructions
          </h2>
          <p className="whitespace-pre-wrap leading-relaxed text-[var(--color-ink)]">
            {recipe.instructions}
          </p>
        </section>
      ) : null}

      {recipe.sourceUrl ? (
        <p className="text-xs text-[var(--color-muted)]">
          Original source:{" "}
          <a
            href={recipe.sourceUrl}
            className="underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            {recipe.sourceUrl}
          </a>
        </p>
      ) : null}
    </article>
  );
}