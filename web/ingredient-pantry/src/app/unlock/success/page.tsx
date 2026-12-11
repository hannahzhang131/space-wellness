"use client";

import { setProUnlocked } from "@/lib/client-access";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";

function SuccessInner() {
  const params = useSearchParams();
  const sessionId = params.get("session_id");
  const [state, setState] = useState<"loading" | "ok" | "fail">("loading");

  useEffect(() => {
    const id = sessionId;
    if (!id) {
      setState("fail");
      return;
    }

    void (async (session: string) => {
      const res = await fetch(
        `/api/stripe/verify?session_id=${encodeURIComponent(session)}`,
      );
      if (!res.ok) {
        setState("fail");
        return;
      }
      setProUnlocked();
      window.dispatchEvent(new Event("ip-access-change"));
      setState("ok");
    })(id);
  }, [sessionId]);

  if (state === "loading") {
    return <p className="text-center text-[var(--color-muted)]">Confirming payment…</p>;
  }

  if (state === "fail") {
    return (
      <div className="mx-auto max-w-md space-y-4 text-center">
        <p className="text-[var(--color-ink)]">
          We could not confirm payment. If you were charged, email support with
          your receipt.
        </p>
        <Link href="/unlock" className="text-[var(--color-primary)] underline">
          Back to Pro
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-md space-y-4 text-center">
      <h1 className="font-display text-2xl text-[var(--color-ink)]">Pro unlocked</h1>
      <p className="text-[var(--color-muted)]">
        Unlimited searches and saved history are on for this browser.
      </p>
      <Link
        href="/"
        className="inline-block rounded-2xl bg-[var(--color-primary)] px-6 py-3 font-semibold text-white"
      >
        Start cooking
      </Link>
    </div>
  );
}

export default function UnlockSuccessPage() {
  return (
    <Suspense fallback={<p className="text-center text-[var(--color-muted)]">Loading…</p>}>
      <SuccessInner />
    </Suspense>
  );
}