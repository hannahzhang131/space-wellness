export type PantryRecipeSummary = {
  id: number;
  title: string;
  image: string;
  usedIngredientCount: number;
  missedIngredientCount: number;
  likes: number;
};

export type DishSearchHit = {
  id: number;
  title: string;
  image: string;
};

export type RecipeIngredient = {
  id?: number;
  name: string;
  original: string;
  amount?: number;
  unit?: string;
};

export type RecipeDetail = {
  id: number;
  title: string;
  image: string;
  readyInMinutes?: number;
  servings?: number;
  summary: string;
  instructions: string;
  ingredients: RecipeIngredient[];
  sourceUrl?: string;
};

export type SavedSearch =
  | { id: string; type: "pantry"; ingredients: string; createdAt: string }
  | { id: string; type: "dish"; query: string; createdAt: string };