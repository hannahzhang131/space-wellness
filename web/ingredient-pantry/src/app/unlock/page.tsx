"use client";

import { isPro, setProUnlocked } from "@/lib/client-access";
import Link from "next/link";
import { useEffect, useState } from "react";

const STRIPE_LINK = process.env.NEXT_PUBLIC_STRIPE_PAYMENT_LINK ?? "";

export default function UnlockPage() {
  const [pro, setPro] = useState(false);

  useEffect(() => {
    setPro(isPro());
  }, []);

  function unlockDev() {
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
        searches and saved pantry &amp; dish history on this device.
      </p>

      <ul className="space-y-2 text-left text-sm text-[var(--color-ink)]">
        <li>· Unlimited recipe searches</li>
        <li>· Save and reopen past ingredient &amp; dish searches</li>
        <li>· No subscription</li>
      </ul>

      {pro ? (
        <p className="rounded-2xl border border-[var(--color-primary)] bg-[var(--color-surface)] px-4 py-3 text-sm font-medium text-[var(--color-primary)]">
          Pro is active on this browser.
        </p>
      ) : STRIPE_LINK ? (
        <a
          href={STRIPE_LINK}
          className="inline-block w-full rounded-2xl bg-[var(--color-primary)] py-3 font-semibold text-white hover:bg-[var(--color-primary-dark)]"
          target="_blank"
          rel="noopener noreferrer"
        >
          Unlock — $4.99
        </a>
      ) : (
        <button
          type="button"
          className="w-full rounded-2xl bg-[var(--color-primary)] py-3 font-semibold text-white hover:bg-[var(--color-primary-dark)]"
          onClick={unlockDev}
        >
          Unlock (payment link coming soon)
        </button>
      )}

      {!pro && STRIPE_LINK ? (
        <p className="text-xs text-[var(--color-muted)]">
          After payment, return here and refresh — we will wire automatic unlock in
          the next update.
        </p>
      ) : null}

      <p className="text-xs text-[var(--color-muted)]">
        Free plan includes 5 lifetime searches.{" "}
        <Link href="/" className="underline">
          Back home
        </Link>
      </p>
    </div>
  );
}