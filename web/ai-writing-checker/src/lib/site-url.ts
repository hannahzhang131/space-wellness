/** Public origin for canonical URLs and the sitemap (no trailing slash). */
export function siteUrl(): string {
  const fromEnv = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (fromEnv) return fromEnv.replace(/\/$/, "");
  // Canonical URLs must never point at a *.vercel.app host in production.
  if (process.env.VERCEL_ENV === "production") return "https://fixaitone.com";
  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL.replace(/\/$/, "")}`;
  }
  return "http://localhost:3000";
}
