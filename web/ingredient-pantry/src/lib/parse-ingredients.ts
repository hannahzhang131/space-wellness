/** Turn pasted shopping-list text into Spoonacular ingredient tokens. */
export function parseIngredientInput(raw: string): string[] {
  const parts = raw
    .split(/[\n,;]+/)
    .map((s) => s.replace(/^\s*[-*•]\s*/, "").trim())
    .filter(Boolean);

  const seen = new Set<string>();
  const out: string[] = [];
  for (const p of parts) {
    const key = p.toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      out.push(p);
    }
  }
  return out.slice(0, 20);
}