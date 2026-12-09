"use client";

import { getSavedSearches, isPro } from "@/lib/client-access";
import type { SavedSearch } from "@/lib/types";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function SavedPage() {
  const [pro, setPro] = useState(false);
  const [items, setItems] = useState<SavedSearch[]>([]);

  useEffect(() => {
    setPro(isPro());
    setItems(getSavedSearches() as SavedSearch[]);
  }, []);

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
              className="rounded-2xl border border-[var(--color-border)] bg-white px-4 py-3"
            >
              {item.type === "pantry" ? (
                <Link
                  href={`/?pantry=${encodeURIComponent(item.ingredients)}`}
                  className="font-medium text-[var(--color-primary)] hover:underline"
                >
                  Pantry: {item.ingredients}
                </Link>
              ) : (
                <Link
                  href={`/?dish=${encodeURIComponent(item.query)}`}
                  className="font-medium text-[var(--color-primary)] hover:underline"
                >
                  Dish: {item.query}
                </Link>
              )}
              <p className="mt-1 text-xs text-[var(--color-muted)]">
                {new Date(item.createdAt).toLocaleString()}
              </p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}