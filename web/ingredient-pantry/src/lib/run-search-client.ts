import {
  consumeTrial,
  isPro,
  saveSearch,
  trialRemaining,
} from "@/lib/client-access";
import { parseIngredientInput } from "@/lib/parse-ingredients";
import type { DishSearchHit, PantryRecipeSummary } from "@/lib/types";

export function notifyAccessChange() {
  window.dispatchEvent(new Event("ip-access-change"));
}

export type SearchError =
  | "no_trial"
  | "validation"
  | "api"
  | { message: string };

export async function runPantrySearch(
  ingredientsText: string,
  options: { chargeTrial: boolean; save: boolean },
): Promise<
  | { ok: true; ingredients: string[]; recipes: PantryRecipeSummary[] }
  | { ok: false; error: SearchError }
> {
  const list = parseIngredientInput(ingredientsText);
  if (list.length < 1) {
    return { ok: false, error: "validation" };
  }

  if (options.chargeTrial) {
    if (!isPro() && trialRemaining() < 1) {
      return { ok: false, error: "no_trial" };
    }
    if (!consumeTrial()) {
      return { ok: false, error: "no_trial" };
    }
    notifyAccessChange();
  }

  const res = await fetch("/api/by-ingredients", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ingredients: ingredientsText }),
  });
  const data = await res.json();
  if (!res.ok) {
    return {
      ok: false,
      error: { message: data.error ?? "Search failed" },
    };
  }

  const recipes = data.recipes as PantryRecipeSummary[];
  const joined = list.join(",");
  const q = encodeURIComponent(joined);
  sessionStorage.setItem(`ip-pantry-${q}`, JSON.stringify(recipes));

  if (options.save) {
    saveSearch({ type: "pantry", ingredients: list.join(", ") });
  }

  return { ok: true, ingredients: list, recipes };
}

export async function runDishSearch(
  query: string,
  options: { chargeTrial: boolean; save: boolean },
): Promise<
  | { ok: true; query: string; recipes: DishSearchHit[] }
  | { ok: false; error: SearchError }
> {
  const q = query.trim();
  if (q.length < 2) {
    return { ok: false, error: "validation" };
  }

  if (options.chargeTrial) {
    if (!isPro() && trialRemaining() < 1) {
      return { ok: false, error: "no_trial" };
    }
    if (!consumeTrial()) {
      return { ok: false, error: "no_trial" };
    }
    notifyAccessChange();
  }

  const res = await fetch("/api/by-dish", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query: q }),
  });
  const data = await res.json();
  if (!res.ok) {
    return {
      ok: false,
      error: { message: data.error ?? "Search failed" },
    };
  }

  const recipes = data.recipes as DishSearchHit[];
  const enc = encodeURIComponent(q);
  sessionStorage.setItem(`ip-dish-${enc}`, JSON.stringify(recipes));

  if (options.save) {
    saveSearch({ type: "dish", query: q });
  }

  return { ok: true, query: q, recipes };
}

export function pantryResultsPath(ingredients: string[]) {
  return `/results/pantry?ingredients=${encodeURIComponent(ingredients.join(","))}`;
}

export function dishResultsPath(query: string) {
  return `/results/dish?q=${encodeURIComponent(query)}`;
}