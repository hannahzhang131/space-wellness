# Ingredient Pantry — Stripe ($4.99 one-time)

## 1. Stripe Dashboard

1. [Stripe Dashboard](https://dashboard.stripe.com) → **Products** → Add product  
   - Name: `Ingredient Pantry Pro`  
   - Price: **$4.99 USD**, **One time**  
2. Copy the **Price ID** (`price_...`) → `STRIPE_PRICE_ID`  
3. **Developers → API keys** → Secret key → `STRIPE_SECRET_KEY`  
   - Use **test** keys until you go live.

## 2. Local `.env.local`

```bash
STRIPE_SECRET_KEY=sk_test_...
STRIPE_PRICE_ID=price_...
NEXT_PUBLIC_SITE_URL=http://localhost:3000
SPOONACULAR_API_KEY=...
```

Test card: `4242 4242 4242 4242`, any future expiry, any CVC.

Flow: `/unlock` → Stripe Checkout → `/unlock/success` → verifies session → Pro on this browser.

## 3. Vercel (production)

Add the same env vars in the project settings. Set:

`NEXT_PUBLIC_SITE_URL=https://ingredientspantry.com`

Use **live** Stripe keys and a **live** price when you are ready to charge real cards.

## 4. Notes

- Pro is stored in **localStorage** on the device that completed checkout (same model as free trial).  
- Webhook is optional later for email receipts / cross-device licenses.