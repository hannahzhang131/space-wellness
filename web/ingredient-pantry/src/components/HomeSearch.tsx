"use client";

import {
  consumeTrial,
  isPro,
  saveSearch,
  trialRemaining,
} from "@/lib/client-access";
import { parseIngredientInput } from "@/lib/parse-ingredients";
import type { DishSearchHit, PantryRecipeSummary } from "@/lib/types";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

type Mode = "pantry" | "dish";

function notifyAccessChange() {
  window.dispatchEvent(new Event("ip-access-change"));
}

export function HomeSearch() {
  const router = useRouter();
  const [mode, setMode] = useState<Mode>("pantry");
  const [pantryText, setPantryText] = useState("");
  const [dishQuery, setDishQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function runSearch() {
    setError("");
    if (!isPro() && trialRemaining() < 1) {
      setError("No free searches left. Unlock Pro for unlimited use.");
      return;
    }

    setLoading(true);
    try {
      if (mode === "pantry") {
        const list = parseIngredientInput(pantryText);
        if (list.length < 1) {
          setError("Add at least one ingredient.");
          return;
        }
        if (!consumeTrial()) {
          setError("No free searches left.");
          return;
        }
        notifyAccessChange();

        const res = await fetch("/api/by-ingredients", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ingredients: pantryText }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error ?? "Search failed");

        saveSearch({ type: "pantry", ingredients: list.join(", ") });
        const q = encodeURIComponent(list.join(","));
        sessionStorage.setItem(
          `ip-pantry-${q}`,
          JSON.stringify(data.recipes as PantryRecipeSummary[]),
        );
        router.push(`/results/pantry?ingredients=${q}`);
      } else {
        const q = dishQuery.trim();
        if (q.length < 2) {
          setError("Enter a dish name.");
          return;
        }
        if (!consumeTrial()) {
          setError("No free searches left.");
          return;
        }
        notifyAccessChange();

        const res = await fetch("/api/by-dish", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ query: q }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error ?? "Search failed");

        saveSearch({ type: "dish", query: q });
        const enc = encodeURIComponent(q);
        sessionStorage.setItem(
          `ip-dish-${enc}`,
          JSON.stringify(data.recipes as DishSearchHit[]),
        );
        router.push(`/results/dish?q=${enc}`);
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <div
        className="flex rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] p-1 text-sm"
        role="tablist"
      >
        <ModeTab
          active={mode === "pantry"}
          onClick={() => setMode("pantry")}
          label="What I have"
        />
        <ModeTab
          active={mode === "dish"}
          onClick={() => setMode("dish")}
          label="What I want to cook"
        />
      </div>

      {mode === "pantry" ? (
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-[var(--color-ink)]">
            Ingredients in your kitchen
          </span>
          <textarea
            value={pantryText}
            onChange={(e) => setPantryText(e.target.value)}
            rows={4}
            placeholder="chicken, rice, broccoli, garlic…"
            className="w-full resize-y rounded-2xl border border-[var(--color-border)] bg-white px-4 py-3 text-[var(--color-ink)] placeholder:text-[var(--color-muted)] focus:border-[var(--color-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]/20"
          />
          <span className="mt-1 block text-xs text-[var(--color-muted)]">
            Separate with commas or new lines.
          </span>
        </label>
      ) : (
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-[var(--color-ink)]">
            Dish name
          </span>
          <input
            type="text"
            value={dishQuery}
            onChange={(e) => setDishQuery(e.target.value)}
            placeholder="e.g. chicken stir fry"
            className="w-full rounded-2xl border border-[var(--color-border)] bg-white px-4 py-3 text-[var(--color-ink)] placeholder:text-[var(--color-muted)] focus:border-[var(--color-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]/20"
            onKeyDown={(e) => e.key === "Enter" && runSearch()}
          />
        </label>
      )}

      {error ? (
        <p className="text-sm text-red-700" role="alert">
          {error}{" "}
          {!isPro() && trialRemaining() < 1 ? (
            <Link href="/unlock" className="font-medium underline">
              Unlock Pro
            </Link>
          ) : null}
        </p>
      ) : null}

      <button
        type="button"
        disabled={loading}
        onClick={runSearch}
        className="w-full rounded-2xl bg-[var(--color-primary)] py-3.5 text-base font-semibold text-white transition hover:bg-[var(--color-primary-dark)] disabled:opacity-60"
      >
        {loading ? "Searching…" : mode === "pantry" ? "Find recipes" : "Find dish"}
      </button>
    </div>
  );
}

function ModeTab({
  active,
  onClick,
  label,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={active}
      onClick={onClick}
      className={`flex-1 rounded-full px-3 py-2 font-medium transition ${
        active
          ? "bg-[var(--color-primary)] text-white shadow-sm"
          : "text-[var(--color-muted)] hover:text-[var(--color-ink)]"
      }`}
    >
      {label}
    </button>
  );
}