import { siteUrl } from "@/lib/site-url";
import { getStripe, stripePriceId } from "@/lib/stripe";
import { NextResponse } from "next/server";

export async function POST() {
  try {
    const stripe = getStripe();
    const base = siteUrl();

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: [{ price: stripePriceId(), quantity: 1 }],
      success_url: `${base}/unlock/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${base}/unlock?canceled=1`,
      allow_promotion_codes: true,
    });

    if (!session.url) {
      return NextResponse.json(
        { error: "Checkout session missing URL" },
        { status: 500 },
      );
    }

    return NextResponse.json({ url: session.url });
  } catch (e) {
    const message = e instanceof Error ? e.message : "Checkout failed";
    const status = message.includes("not set") ? 503 : 502;
    return NextResponse.json({ error: message }, { status });
  }
}