"use client";

import { isPro, setProUnlocked } from "@/lib/client-access";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function UnlockPage() {
  const [pro, setPro] = useState(false);

  useEffect(() => {
    setPro(isPro());
  }, []);

  function unlockPlaceholder() {
    // Stripe Checkout will replace this. For local testing only.
    if (process.env.NEXT_PUBLIC_DEV_UNLOCK_HINT === "1") {
      setProUnlocked();
      setPro(true);
      window.dispatchEvent(new Event("ip-access-change"));
    }
  }

  return (
    <div className="mx-auto max-w-md space-y-6 text-center">
      <h1 className="text-2xl font-semibold text-[var(--color-ink)]">
        Ingredient Pantry Pro
      </h1>
      <p className="text-[var(--color-muted)]">
        <strong className="text-[var(--color-ink)]">$4.99</strong> once — unlimited
        searches and saved pantry & dish history on this device.
      </p>

      <ul className="space-y-2 text-left text-sm text-[var(--color-ink)]">
        <li>· Unlimited recipe searches</li>
        <li>· Save and reopen past ingredient & dish searches</li>
        <li>· No subscription</li>
      </ul>

      {pro ? (
        <p className="rounded-2xl border border-[var(--color-primary)] bg-[var(--color-surface)] px-4 py-3 text-sm font-medium text-[var(--color-primary)]">
          Pro is active on this browser.
        </p>
      ) : (
        <button
          type="button"
          className="w-full rounded-2xl bg-[var(--color-primary)] py-3 font-semibold text-white hover:bg-[var(--color-primary-dark)]"
          onClick={unlockPlaceholder}
        >
          Unlock (payment coming soon)
        </button>
      )}

      <p className="text-xs text-[var(--color-muted)]">
        Free plan includes 5 lifetime searches.{" "}
        <Link href="/" className="underline">
          Back home
        </Link>
      </p>
    </div>
  );
}