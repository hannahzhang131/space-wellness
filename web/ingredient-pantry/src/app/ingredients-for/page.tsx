import { Breadcrumbs } from "@/components/Breadcrumbs";
import { dishGuides } from "@/lib/seo-pages";
import type { Metadata } from "next";
import Link from "next/link";

const title = "Shopping lists by dish";
const description =
  "Ingredient shopping lists for popular dishes like lasagna, chicken curry, banana bread and chili. Check off what you have and copy the rest.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/ingredients-for" },
  openGraph: { title, description, url: "/ingredients-for" },
};

export default function IngredientsForIndexPage() {
  return (
    <div className="space-y-8">
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: title, path: "/ingredients-for" },
        ]}
      />
      <header className="space-y-3">
        <h1 className="text-3xl text-[var(--color-ink)]">{title}</h1>
        <p className="text-[var(--color-muted)]">
          Pick a dish to see what to buy. Don&apos;t see yours?{" "}
          <Link href="/" className="text-[var(--color-primary)] underline">
            Search any dish
          </Link>
          .
        </p>
      </header>
      <ul className="grid gap-3 sm:grid-cols-2">
        {dishGuides.map((d) => (
          <li key={d.slug}>
            <Link
              href={`/ingredients-for/${d.slug}`}
              className="block rounded-2xl border border-[var(--color-border)] bg-white px-4 py-3 text-[var(--color-ink)] transition hover:border-[var(--color-primary)]/40 hover:shadow-sm"
            >
              Ingredients for {d.dish}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
