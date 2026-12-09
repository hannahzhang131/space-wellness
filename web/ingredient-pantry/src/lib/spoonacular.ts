import type {
  DishSearchHit,
  PantryRecipeSummary,
  RecipeDetail,
  RecipeIngredient,
} from "./types";

const BASE = "https://api.spoonacular.com";

function apiKey(): string {
  const key = process.env.SPOONACULAR_API_KEY;
  if (!key) {
    throw new Error("SPOONACULAR_API_KEY is not set");
  }
  return key;
}

export async function findByIngredients(
  ingredients: string[],
): Promise<PantryRecipeSummary[]> {
  if (ingredients.length < 1) return [];
  const params = new URLSearchParams({
    apiKey: apiKey(),
    ingredients: ingredients.join(","),
    number: "12",
    ranking: "1",
    ignorePantry: "true",
  });
  const res = await fetch(`${BASE}/recipes/findByIngredients?${params}`, {
    next: { revalidate: 3600 },
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Spoonacular findByIngredients: ${res.status} ${text}`);
  }
  return res.json();
}

export async function searchRecipesByName(
  query: string,
): Promise<DishSearchHit[]> {
  const params = new URLSearchParams({
    apiKey: apiKey(),
    query: query.trim(),
    number: "8",
    addRecipeInformation: "false",
  });
  const res = await fetch(`${BASE}/recipes/complexSearch?${params}`, {
    next: { revalidate: 3600 },
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Spoonacular complexSearch: ${res.status} ${text}`);
  }
  const data = (await res.json()) as { results?: DishSearchHit[] };
  return data.results ?? [];
}

function stripHtml(html: string): string {
  return html
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export async function getRecipeInformation(id: number): Promise<RecipeDetail> {
  const params = new URLSearchParams({
    apiKey: apiKey(),
    includeNutrition: "false",
  });
  const res = await fetch(`${BASE}/recipes/${id}/information?${params}`, {
    next: { revalidate: 3600 },
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Spoonacular recipe info: ${res.status} ${text}`);
  }
  const data = await res.json();
  const ingredients: RecipeIngredient[] = (data.extendedIngredients ?? []).map(
    (ing: {
      id?: number;
      name?: string;
      original?: string;
      amount?: number;
      unit?: string;
    }) => ({
      id: ing.id,
      name: ing.name ?? "",
      original: ing.original ?? ing.name ?? "",
      amount: ing.amount,
      unit: ing.unit,
    }),
  );

  return {
    id: data.id,
    title: data.title,
    image: data.image,
    readyInMinutes: data.readyInMinutes,
    servings: data.servings,
    summary: stripHtml(data.summary ?? ""),
    instructions: stripHtml(data.instructions ?? ""),
    ingredients,
    sourceUrl: data.sourceUrl,
  };
}