"use client";

import { trialRemaining, isPro } from "@/lib/client-access";
import {
  dishResultsPath,
  pantryResultsPath,
  runDishSearch,
  runPantrySearch,
} from "@/lib/run-search-client";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useRef, useState } from "react";

type Mode = "pantry" | "dish";

function HomeSearchInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const autoRan = useRef(false);

  const [mode, setMode] = useState<Mode>("pantry");
  const [pantryText, setPantryText] = useState("");
  const [dishQuery, setDishQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const pantry = searchParams.get("pantry");
    const dish = searchParams.get("dish");
    if (pantry) {
      setMode("pantry");
      setPantryText(pantry);
    } else if (dish) {
      setMode("dish");
      setDishQuery(dish);
    }

    const shouldRun = searchParams.get("run") === "1";
    if (!shouldRun || autoRan.current) return;
    if (!pantry && !dish) return;
    autoRan.current = true;
    void runSearch({
      pantryOverride: pantry ?? undefined,
      dishOverride: dish ?? undefined,
      chargeTrial: true,
      save: false,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps -- run once on ?run=1
  }, [searchParams]);

  async function runSearch(opts?: {
    pantryOverride?: string;
    dishOverride?: string;
    chargeTrial?: boolean;
    save?: boolean;
  }) {
    setError("");
    const chargeTrial = opts?.chargeTrial ?? true;
    const save = opts?.save ?? true;
    const activePantry = opts?.pantryOverride ?? pantryText;
    const activeDish = opts?.dishOverride ?? dishQuery;
    const activeMode = opts?.pantryOverride
      ? "pantry"
      : opts?.dishOverride
        ? "dish"
        : mode;

    if (chargeTrial && !isPro() && trialRemaining() < 1) {
      setError("No free searches left. Unlock Pro for unlimited use.");
      return;
    }

    setLoading(true);
    try {
      if (activeMode === "pantry") {
        const result = await runPantrySearch(activePantry, {
          chargeTrial,
          save,
        });
        if (!result.ok) {
          if (result.error === "validation") {
            setError("Add at least one ingredient.");
          } else if (result.error === "no_trial") {
            setError("No free searches left.");
          } else if (typeof result.error === "object") {
            setError(result.error.message);
          }
          return;
        }
        router.push(pantryResultsPath(result.ingredients));
      } else {
        const result = await runDishSearch(activeDish, { chargeTrial, save });
        if (!result.ok) {
          if (result.error === "validation") {
            setError("Enter a dish name.");
          } else if (result.error === "no_trial") {
            setError("No free searches left.");
          } else if (typeof result.error === "object") {
            setError(result.error.message);
          }
          return;
        }
        router.push(dishResultsPath(result.query));
      }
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
        onClick={() => runSearch()}
        className="w-full rounded-2xl bg-[var(--color-primary)] py-3.5 text-base font-semibold text-white transition hover:bg-[var(--color-primary-dark)] disabled:opacity-60"
      >
        {loading ? "Searching…" : mode === "pantry" ? "Find recipes" : "Find dish"}
      </button>
    </div>
  );
}

export function HomeSearch() {
  return (
    <Suspense
      fallback={
        <p className="text-center text-sm text-[var(--color-muted)]">Loading…</p>
      }
    >
      <HomeSearchInner />
    </Suspense>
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