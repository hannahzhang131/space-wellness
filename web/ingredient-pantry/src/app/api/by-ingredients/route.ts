import { parseIngredientInput } from "@/lib/parse-ingredients";
import { findByIngredients } from "@/lib/spoonacular";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as { ingredients?: string };
    const list = parseIngredientInput(body.ingredients ?? "");
    if (list.length < 1) {
      return NextResponse.json(
        { error: "Add at least one ingredient." },
        { status: 400 },
      );
    }
    const recipes = await findByIngredients(list);
    return NextResponse.json({ ingredients: list, recipes });
  } catch (e) {
    const message = e instanceof Error ? e.message : "Search failed";
    const status = message.includes("not set") ? 503 : 502;
    return NextResponse.json({ error: message }, { status });
  }
}