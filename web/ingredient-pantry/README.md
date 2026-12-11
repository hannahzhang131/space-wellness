# Ingredient Pantry

Web tool: **what you have → recipes**, **what you want to cook → ingredients + recipe**.

## Local dev (Mac)

```bash
cd ~/space-wellness/web/ingredient-pantry
cp .env.example .env.local
```

Set `SPOONACULAR_API_KEY`. Keep `NEXT_PUBLIC_DEV_UNLOCK_HINT=1` and leave payment link empty — `/unlock` uses **payment link coming soon** → Pro on this browser (no Stripe test needed).

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Stripe later

Checkout API routes remain in the repo for a future deploy. Until you can test payments safely, use local Pro unlock above or a **Payment Link** in `NEXT_PUBLIC_STRIPE_PAYMENT_LINK` when ready.

## Deploy (Vercel)

Root directory: `web/ingredient-pantry`. Env: `SPOONACULAR_API_KEY`, `NEXT_PUBLIC_SITE_URL=https://ingredientspantry.com`.