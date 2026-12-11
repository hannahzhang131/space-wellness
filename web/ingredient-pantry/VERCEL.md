# Deploy Ingredient Pantry on Vercel

## Terminal (CLI) — recommended if you prefer command line

From the folder that contains `package.json` (`web/ingredient-pantry`):

```bash
npm install -g vercel
cd ~/space-wellness/web/ingredient-pantry
vercel login
vercel link
```

When `vercel link` asks:

- Set up and deploy? **Y**
- Which scope? your account
- Link to existing project? **N** (first time) or **Y** (redeploy)
- Project name? e.g. `ingredient-pantry`
- In which directory is your code? **./** (current directory)

Add production env vars (paste value when prompted; repeat for each):

```bash
vercel env add SPOONACULAR_API_KEY production
vercel env add STRIPE_SECRET_KEY production
vercel env add STRIPE_PRICE_ID production
vercel env add NEXT_PUBLIC_SITE_URL production
vercel env add NEXT_PUBLIC_DEV_UNLOCK_HINT production
```

Use for `NEXT_PUBLIC_SITE_URL`: `https://ingredientspantry.com`  
Use for `NEXT_PUBLIC_DEV_UNLOCK_HINT`: `0`

Deploy:

```bash
vercel --prod
```

CLI prints the live URL. Add custom domain (once):

```bash
vercel domains add ingredientspantry.com
```

Follow DNS instructions Vercel prints.

---

## Dashboard import

1. [vercel.com](https://vercel.com) → Add New Project → import **hannahzhang131/space-wellness**
2. **Root Directory:** `web/ingredient-pantry` (required)
3. Framework: Next.js (auto)

## Environment variables (Production)

| Variable | Value |
|----------|--------|
| `SPOONACULAR_API_KEY` | your Spoonacular key |
| `STRIPE_SECRET_KEY` | `rk_live_...` or `sk_live_...` from Stripe → API keys |
| `STRIPE_PRICE_ID` | `price_...` for $4.99 one-time (Live mode) |
| `NEXT_PUBLIC_SITE_URL` | `https://ingredientspantry.com` |
| `NEXT_PUBLIC_DEV_UNLOCK_HINT` | `0` |

Do **not** set `NEXT_PUBLIC_DEV_UNLOCK_HINT=1` on production.

Optional: `NEXT_PUBLIC_STRIPE_PAYMENT_LINK` — only if you use a Stripe Payment Link URL in addition to Checkout.

## Domain

Vercel project → Settings → Domains → add **ingredientspantry.com** (DNS as Vercel instructs).

## After deploy

1. Open `https://ingredientspantry.com` — run one pantry search.
2. Open `/unlock` — button should say **Unlock — $4.99** (not “coming soon”).
3. Complete one test payment with a real card if you accept Live charges, or wait until Stripe Sandbox is enabled.

## Local Mac (optional)

If `~/space-wellness` git is broken (`origin/main` missing or no `web/` folder), fresh clone once:

```bash
cd ~
git clone https://github.com/hannahzhang131/space-wellness.git space-wellness-github
cd space-wellness-github/web/ingredient-pantry
cp .env.example .env.local
```

Edit `.env.local` (Spoonacular + `NEXT_PUBLIC_DEV_UNLOCK_HINT=1`), then `npm install && npm run dev`.