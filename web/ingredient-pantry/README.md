# Ingredient Pantry

Web tool: **what you have → recipes**, **what you want to cook → ingredients + recipe**.

- Cool green, minimal UI
- Spoonacular API (server-side key)
- 5 lifetime free searches per browser; Pro ($4.99, Stripe TBD) = unlimited + saved searches

## Local dev

```bash
cd web/ingredient-pantry
cp .env.example .env.local
# Add SPOONACULAR_API_KEY=...
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Optional: `NEXT_PUBLIC_DEV_UNLOCK_HINT=1` in `.env.local` to enable the placeholder unlock button on `/unlock`.

## Deploy

Vercel (recommended): root directory `web/ingredient-pantry`, set `SPOONACULAR_API_KEY` in project env.

Point `ingredientspantry.com` DNS to Vercel when ready.