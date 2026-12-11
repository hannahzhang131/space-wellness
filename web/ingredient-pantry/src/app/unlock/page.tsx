"use client";

import { isPro, setProUnlocked } from "@/lib/client-access";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";

const localDevOnly =
  process.env.NEXT_PUBLIC_DEV_UNLOCK_HINT === "1";

function UnlockInner() {
  const searchParams = useSearchParams();
  const [pro, setPro] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const canceled = searchParams.get("canceled") === "1";

  useEffect(() => {
    setPro(isPro());
  }, []);

  async function startCheckout() {
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/stripe/checkout", { method: "POST" });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error ?? "Could not start checkout");
      }
      if (data.url) {
        window.location.href = data.url as string;
        return;
      }
      throw new Error("No checkout URL");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Checkout failed");
    } finally {
      setLoading(false);
    }
  }

  function unlockLocalDev() {
    setProUnlocked();
    setPro(true);
    window.dispatchEvent(new Event("ip-access-change"));
  }

  return (
    <div className="mx-auto max-w-md space-y-6 text-center">
      <h1 className="font-display text-2xl text-[var(--color-ink)]">
        Ingredient Pantry Pro
      </h1>
      <p className="text-[var(--color-muted)]">
        <strong className="text-[var(--color-ink)]">$4.99</strong> once — unlimited
        searches and saved pantry &amp; dish history on this device.
      </p>

      {canceled ? (
        <p className="text-sm text-[var(--color-muted)]">Checkout canceled — no charge.</p>
      ) : null}

      <ul className="space-y-2 text-left text-sm text-[var(--color-ink)]">
        <li>· Unlimited recipe searches</li>
        <li>· Save and reopen past ingredient &amp; dish searches</li>
        <li>· No subscription</li>
      </ul>

      {pro ? (
        <p className="rounded-2xl border border-[var(--color-primary)] bg-[var(--color-surface)] px-4 py-3 text-sm font-medium text-[var(--color-primary)]">
          Pro is active on this browser.
        </p>
      ) : localDevOnly ? (
        <>
          <p className="text-sm text-[var(--color-muted)]">
            You are on <strong className="text-[var(--color-ink)]">local dev</strong>.
            Stripe checkout is not tested here — use the button below to simulate Pro.
            Test real payment on <strong className="text-[var(--color-ink)]">ingredientspantry.com</strong> after deploy.
          </p>
          <button
            type="button"
            className="w-full rounded-2xl bg-[var(--color-primary)] py-3 font-semibold text-white hover:bg-[var(--color-primary-dark)]"
            onClick={unlockLocalDev}
          >
            Unlock Pro (local dev only)
          </button>
        </>
      ) : (
        <button
          type="button"
          disabled={loading}
          className="w-full rounded-2xl bg-[var(--color-primary)] py-3 font-semibold text-white hover:bg-[var(--color-primary-dark)] disabled:opacity-60"
          onClick={startCheckout}
        >
          {loading ? "Redirecting to Stripe…" : "Unlock — $4.99"}
        </button>
      )}

      {error ? (
        <p className="text-sm text-red-700" role="alert">
          {error}
        </p>
      ) : null}

      <p className="text-xs text-[var(--color-muted)]">
        Free plan includes 5 lifetime searches.{" "}
        {!localDevOnly ? "Payments processed by Stripe. " : null}
        <Link href="/" className="underline">
          Back home
        </Link>
      </p>
    </div>
  );
}

export default function UnlockPage() {
  return (
    <Suspense fallback={<p className="text-center text-sm text-[var(--color-muted)]">Loading…</p>}>
      <UnlockInner />
    </Suspense>
  );
}