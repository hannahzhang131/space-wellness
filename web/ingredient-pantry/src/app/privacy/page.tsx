import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy",
  description: "How Ingredient Pantry handles your searches and payments.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <article className="prose prose-green max-w-none space-y-4 text-[var(--color-ink)]">
      <h1 className="text-2xl font-semibold">Privacy</h1>
      <p className="text-[var(--color-muted)]">
        Ingredient Pantry is a simple web tool by OceanInk. We keep data collection
        minimal.
      </p>
      <h2 className="text-lg font-semibold">Searches</h2>
      <p className="text-[var(--color-muted)]">
        Recipe searches are sent to our server to call Spoonacular. We do not sell
        your ingredient lists. Free users get 5 lifetime searches stored in your
        browser; Pro unlock status and saved searches are stored locally unless you
        sign in (future).
      </p>
      <h2 className="text-lg font-semibold">Payments</h2>
      <p className="text-[var(--color-muted)]">
        Pro purchases are processed by Stripe. We do not store card numbers; Stripe
        handles payment data. Pro status for the web app is stored on your device
        after a successful checkout.
      </p>
      <p>
        <Link href="/" className="text-[var(--color-primary)] underline">
          Back home
        </Link>
      </p>
    </article>
  );
}