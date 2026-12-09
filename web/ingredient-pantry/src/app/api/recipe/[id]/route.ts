import { getRecipeInformation } from "@/lib/spoonacular";
import { NextResponse } from "next/server";

type Params = { params: Promise<{ id: string }> };

export async function GET(_req: Request, { params }: Params) {
  try {
    const { id } = await params;
    const num = Number(id);
    if (!Number.isFinite(num) || num < 1) {
      return NextResponse.json({ error: "Invalid recipe id" }, { status: 400 });
    }
    const recipe = await getRecipeInformation(num);
    return NextResponse.json({ recipe });
  } catch (e) {
    const message = e instanceof Error ? e.message : "Load failed";
    const status = message.includes("not set") ? 503 : 502;
    return NextResponse.json({ error: message }, { status });
  }
}