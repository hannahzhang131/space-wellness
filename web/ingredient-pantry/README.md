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

Optional: `NEXT_PUBLIC_DEV_UNLOCK_HINT=1` shows Dev unlock on `/unlock` for local testing without Stripe.

## Stripe

See [STRIPE_SETUP.md](./STRIPE_SETUP.md).

## Deploy

Vercel: root `web/ingredient-pantry`. Env: `SPOONACULAR_API_KEY`, `STRIPE_SECRET_KEY`, `STRIPE_PRICE_ID`, `NEXT_PUBLIC_SITE_URL=https://ingredientspantry.com`, `NEXT_PUBLIC_DEV_UNLOCK_HINT=0`.