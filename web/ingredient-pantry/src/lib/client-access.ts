export const TRIAL_LIMIT = 5;
const TRIAL_KEY = "ip_trial_uses";
const PRO_KEY = "ip_pro";
const SAVED_KEY = "ip_saved_searches";

export function isPro(): boolean {
  if (typeof window === "undefined") return false;
  return localStorage.getItem(PRO_KEY) === "1";
}

export function trialUses(): number {
  if (typeof window === "undefined") return 0;
  const n = Number(localStorage.getItem(TRIAL_KEY) ?? "0");
  return Number.isFinite(n) && n >= 0 ? Math.min(n, TRIAL_LIMIT) : 0;
}

export function trialRemaining(): number {
  if (isPro()) return TRIAL_LIMIT;
  return Math.max(0, TRIAL_LIMIT - trialUses());
}

/** Returns false if user cannot run another search. */
export function consumeTrial(): boolean {
  if (isPro()) return true;
  const used = trialUses();
  if (used >= TRIAL_LIMIT) return false;
  localStorage.setItem(TRIAL_KEY, String(used + 1));
  return true;
}

export function setProUnlocked(): void {
  localStorage.setItem(PRO_KEY, "1");
}

export function saveSearch(
  entry:
    | { type: "pantry"; ingredients: string }
    | { type: "dish"; query: string },
): void {
  if (!isPro()) return;
  const raw = localStorage.getItem(SAVED_KEY);
  const list = raw ? (JSON.parse(raw) as unknown[]) : [];
  const id = crypto.randomUUID();
  const row = {
    id,
    ...entry,
    createdAt: new Date().toISOString(),
  };
  list.unshift(row);
  localStorage.setItem(SAVED_KEY, JSON.stringify(list.slice(0, 50)));
}

export function getSavedSearches(): unknown[] {
  if (!isPro()) return [];
  const raw = localStorage.getItem(SAVED_KEY);
  if (!raw) return [];
  try {
    return JSON.parse(raw) as unknown[];
  } catch {
    return [];
  }
}

export function removeSavedSearch(id: string): void {
  if (!isPro()) return;
  const raw = localStorage.getItem(SAVED_KEY);
  if (!raw) return;
  try {
    const list = JSON.parse(raw) as { id: string }[];
    localStorage.setItem(
      SAVED_KEY,
      JSON.stringify(list.filter((row) => row.id !== id)),
    );
  } catch {
    /* ignore */
  }
}