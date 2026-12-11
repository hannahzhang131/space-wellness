import type { Metadata } from "next";

const title = "Ingredient Pantry Pro";
const description =
  "Unlimited recipe searches and saved searches for a one-time $4.99. No subscription.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/unlock" },
  openGraph: { title, description, url: "/unlock" },
};

export default function UnlockLayout({ children }: { children: React.ReactNode }) {
  return children;
}
