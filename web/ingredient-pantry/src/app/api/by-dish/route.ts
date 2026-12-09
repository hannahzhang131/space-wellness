import { searchRecipesByName } from "@/lib/spoonacular";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as { query?: string };
    const query = (body.query ?? "").trim();
    if (query.length < 2) {
      return NextResponse.json(
        { error: "Enter a dish name (at least 2 characters)." },
        { status: 400 },
      );
    }
    const recipes = await searchRecipesByName(query);
    return NextResponse.json({ query, recipes });
  } catch (e) {
    const message = e instanceof Error ? e.message : "Search failed";
    const status = message.includes("not set") ? 503 : 502;
    return NextResponse.json({ error: message }, { status });
  }
}