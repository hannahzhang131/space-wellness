const STORE_BASE =
  "https://chromewebstore.google.com/detail/ai-writing-checker/eghflkillfmaonlnkbagejdfgcnbfame";

/** utm_source shows up as a traffic source in the Chrome Web Store dashboard. */
export function storeUrl(campaign: string): string {
  return `${STORE_BASE}?utm_source=web&utm_campaign=${encodeURIComponent(campaign)}`;
}

export const SUPPORT_EMAIL = "hannahzhang131@gmail.com";
