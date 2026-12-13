import { Breadcrumbs } from "@/components/Breadcrumbs";
import { phraseGuides } from "@/lib/phrases";
import type { Metadata } from "next";
import Link from "next/link";

const title = "Words and phrases that sound like AI";
const description = `${phraseGuides.length} words and phrases ChatGPT overuses, like "delve" and "it is worth noting", with why they stand out and what to write instead.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/phrases" },
  openGraph: { title, description, url: "/phrases" },
};

export default function PhrasesPage() {
  return (
    <div className="space-y-8">
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "AI phrases", path: "/phrases" },
        ]}
      />
      <div className="space-y-3">
        <h1 className="text-4xl leading-tight text-[var(--color-ink)]">{title}</h1>
        <p className="text-lg text-[var(--color-muted)]">
          These are the words people now spot as ChatGPT writing. None of them are wrong on their
          own. The problem is how often AI uses them, and how often they stand in for a real point.
        </p>
      </div>
      <ul className="divide-y divide-[var(--color-border)] rounded-2xl border border-[var(--color-border)] bg-white">
        {phraseGuides.map((p) => (
          <li key={p.slug}>
            <Link href={`/phrases/${p.slug}`} className="block px-5 py-4 hover:bg-[var(--color-surface)]">
              <span className="font-semibold text-[var(--color-ink)]">&ldquo;{p.phrase}&rdquo;</span>
              <span className="mt-0.5 block text-sm text-[var(--color-muted)]">
                Try instead: {p.swaps.filter((s) => !s.startsWith("(")).slice(0, 3).join(", ") || "delete it"}
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <Link
        href="/"
        className="inline-block rounded-full bg-[var(--color-primary)] px-5 py-2.5 font-semibold text-white hover:bg-[var(--color-primary-dark)]"
      >
        Check your own text
      </Link>
    </div>
  );
}
