# Deploy Ingredient Pantry on Vercel

## Import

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