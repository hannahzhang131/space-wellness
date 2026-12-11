# Ingredient Pantry

Web tool: **what you have → recipes**, **what you want to cook → ingredients + recipe**.

- Cool green, minimal UI (Fraunces + DM Sans)
- Spoonacular API (server-side key)
- **5 lifetime free searches** per browser
- **Pro $4.99** (Stripe Checkout): unlimited searches + saved searches on this device

## Local dev (Mac)

```bash
cd ~/space-wellness/web/ingredient-pantry
cp .env.example .env.local
```

Edit `.env.local`: `SPOONACULAR_API_KEY`, and Stripe keys (see **STRIPE_SETUP.md**).

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

**Local Mac:** set `NEXT_PUBLIC_DEV_UNLOCK_HINT=1` — `/unlock` only shows **Unlock Pro (local dev only)**. Do not test Stripe on localhost; test checkout on production (`DEV_UNLOCK_HINT=0` on Vercel).

## Stripe

See [STRIPE_SETUP.md](./STRIPE_SETUP.md).

## Deploy

Vercel: root `web/ingredient-pantry`. Env: `SPOONACULAR_API_KEY`, `STRIPE_SECRET_KEY`, `STRIPE_PRICE_ID`, `NEXT_PUBLIC_SITE_URL=https://ingredientspantry.com`, `NEXT_PUBLIC_DEV_UNLOCK_HINT=0`.