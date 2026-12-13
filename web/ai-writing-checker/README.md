# AI Writing Checker (web)

Web version of the `extensions/ai-text-hint` Chrome extension: a paste-and-check tool plus one SEO page per AI phrase (`/phrases/[slug]`).

Everything runs in the browser and every page is static, so there are no API keys or server costs.

## Local

```bash
npm install
npm run dev
```

## Deploy on Vercel

1. Vercel → **Add New → Project** → import `space-wellness`.
2. **Root Directory**: `web/ai-writing-checker`. Framework is detected as Next.js.
3. Environment variable: `NEXT_PUBLIC_SITE_URL` = `https://fixaitone.com` (Production). Production falls back to this domain if the variable is missing.
4. Deploy, then **Settings → Domains** → add `fixaitone.com` and `www.fixaitone.com` (redirect www to the bare domain).

## Keeping in sync with the extension

`src/lib/analyze.ts` mirrors `extensions/ai-text-hint/analyze.js`. If you change phrase lists or scoring in one, change the other. Every English phrase in the analyzer should have a guide in `src/lib/phrases.ts`.
