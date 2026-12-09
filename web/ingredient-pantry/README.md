# Ingredient Pantry

Web tool: **what you have → recipes**, **what you want to cook → ingredients + recipe**.

## Get the code on your Mac

The app lives **inside the GitHub repo**, not in your home folder.

```bash
cd ~
git clone https://github.com/hannahzhang131/space-wellness.git
cd space-wellness
git checkout cursor/ingredient-pantry-a3ad   # or main if merged
cd web/ingredient-pantry
```

## Local dev

```bash
cp .env.example .env.local
```

Edit `.env.local` and set:

```
SPOONACULAR_API_KEY=your_key_here
```

Then:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Optional local Pro test: `NEXT_PUBLIC_DEV_UNLOCK_HINT=1` in `.env.local`, then use the button on `/unlock`.

## Deploy (Vercel)

1. Import **hannahzhang131/space-wellness**
2. Set **Root Directory** to `web/ingredient-pantry`
3. Environment: `SPOONACULAR_API_KEY`, `NEXT_PUBLIC_SITE_URL=https://ingredientspantry.com`
4. Add `NEXT_PUBLIC_STRIPE_PAYMENT_LINK` when Stripe Payment Link is ready

Point **ingredientspantry.com** DNS to Vercel.

## Product

- Cool green minimal UI (`src/app/globals.css` variables)
- 5 lifetime searches per browser; Pro $4.99 = unlimited + saved searches
- Spoonacular API key stays server-side only