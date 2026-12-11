import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Pro unlocked | Ingredient Pantry" },
  alternates: { canonical: "/unlock/success" },
  robots: { index: false, follow: false },
};

export default function UnlockSuccessLayout({ children }: { children: React.ReactNode }) {
  return children;
}
