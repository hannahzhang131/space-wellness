"use client";

import { getSavedSearches, isPro, removeSavedSearch } from "@/lib/client-access";
import type { SavedSearch } from "@/lib/types";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";

export default function SavedPage() {
  const [pro, setPro] = useState(false);
  const [items, setItems] = useState<SavedSearch[]>([]);

  const refresh = useCallback(() => {
    setPro(isPro());
    setItems(getSavedSearches() as SavedSearch[]);
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  if (!pro) {
    return (
      <div className="space-y-4 text-center">
        <h1 className="text-2xl font-semibold text-[var(--color-ink)]">Saved searches</h1>
        <p className="text-[var(--color-muted)]">
          Pro saves your pantry and dish searches so you can run them again.
        </p>
        <Link
          href="/unlock"
          className="inline-block rounded-2xl bg-[var(--color-primary)] px-6 py-3 font-semibold text-white"
        >
          Unlock Pro — $4.99
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold text-[var(--color-ink)]">Saved searches</h1>
      {items.length === 0 ? (
        <p className="text-[var(--color-muted)]">Nothing saved yet. Run a search from home.</p>
      ) : (
        <ul className="space-y-3">
          {items.map((item) => (
            <li
              key={item.id}
              className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--color-border)] bg-white px-4 py-3"
            >
              <div className="min-w-0">
                {item.type === "pantry" ? (
                  <p className="font-medium text-[var(--color-ink)]">
                    Pantry: {item.ingredients}
                  </p>
                ) : (
                  <p className="font-medium text-[var(--color-ink)]">
                    Dish: {item.query}
                  </p>
                )}
                <p className="mt-1 text-xs text-[var(--color-muted)]">
                  {new Date(item.createdAt).toLocaleString()}
                </p>
              </div>
              <div className="flex shrink-0 gap-2">
                {item.type === "pantry" ? (
                  <Link
                    href={`/?pantry=${encodeURIComponent(item.ingredients)}&run=1`}
                    className="rounded-full bg-[var(--color-primary)] px-3 py-1.5 text-sm font-medium text-white"
                  >
                    Run again
                  </Link>
                ) : (
                  <Link
                    href={`/?dish=${encodeURIComponent(item.query)}&run=1`}
                    className="rounded-full bg-[var(--color-primary)] px-3 py-1.5 text-sm font-medium text-white"
                  >
                    Run again
                  </Link>
                )}
                <button
                  type="button"
                  className="rounded-full border border-[var(--color-border)] px-3 py-1.5 text-sm text-[var(--color-muted)] hover:text-red-700"
                  onClick={() => {
                    removeSavedSearch(item.id);
                    refresh();
                  }}
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}