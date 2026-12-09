"use client";

import { trialRemaining, isPro } from "@/lib/client-access";
import { useEffect, useState } from "react";

export function TrialStatus() {
  const [label, setLabel] = useState<string>("");

  useEffect(() => {
    const refresh = () => {
      if (isPro()) {
        setLabel("Pro · unlimited searches");
      } else {
        const left = trialRemaining();
        setLabel(`${left} of 5 free searches left`);
      }
    };
    refresh();
    window.addEventListener("storage", refresh);
    window.addEventListener("ip-access-change", refresh);
    return () => {
      window.removeEventListener("storage", refresh);
      window.removeEventListener("ip-access-change", refresh);
    };
  }, []);

  if (!label) return null;

  return (
    <p className="text-center text-sm text-[var(--color-muted)]">{label}</p>
  );
}