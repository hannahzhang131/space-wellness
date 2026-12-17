import { Breadcrumbs } from "@/components/Breadcrumbs";
import { storeUrl } from "@/lib/links";
import {
  getPhraseGuide,
  phraseGuides,
  phraseLabel,
  realSwaps,
  relatedPhrases,
} from "@/lib/phrases";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

type PageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return phraseGuides.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const guide = getPhraseGuide(slug);
  if (!guide) return {};
  const label = phraseLabel(guide);
  const swaps = realSwaps(guide).slice(0, 3);
  const title = `"${label}": meaning and better ways to say it`;
  const description = `"${label}" means ${guide.meaning}.${
    swaps.length ? ` Try instead: ${swaps.join(", ")}.` : ""
  } Why it reads like ChatGPT, with a before/after example.`;
  return {
    title,
    description,
    alternates: { canonical: `/phrases/${guide.slug}` },
    // Kept for in-app links from the checker, but out of search: these rank for unrelated phrase lookups.
    robots: { index: false, follow: true },
    openGraph: { title, description, url: `/phrases/${guide.slug}`, type: "article" },
  };
}

export default async function PhrasePage({ params }: PageProps) {
  const { slug } = await params;
  const guide = getPhraseGuide(slug);
  if (!guide) notFound();
  const label = phraseLabel(guide);

  return (
    <article className="space-y-8">
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "AI phrases", path: "/phrases" },
          { name: label, path: `/phrases/${guide.slug}` },
        ]}
      />

      <header className="space-y-3">
        <h1 className="text-4xl leading-tight text-[var(--color-ink)]">
          &ldquo;{label}&rdquo;: meaning and better ways to say it
        </h1>
        <p className="text-lg leading-relaxed text-[var(--color-muted)]">
          <span className="font-semibold text-[var(--color-ink)]">Meaning:</span> {guide.meaning}.
        </p>
      </header>

      <section className="space-y-3">
        <h2 className="text-2xl text-[var(--color-ink)]">Better ways to say it</h2>
        <ul className="flex flex-wrap gap-2">
          {guide.swaps.map((s) => (
            <li
              key={s}
              className="rounded-full border border-[var(--color-border)] bg-white px-3 py-1 text-sm"
            >
              {s}
            </li>
          ))}
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-2xl text-[var(--color-ink)]">Why it sounds like AI</h2>
        <p className="leading-relaxed text-[var(--color-muted)]">{guide.why}</p>
      </section>

      <section className="space-y-3">
        <h2 className="text-2xl text-[var(--color-ink)]">Before and after</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl border border-[var(--color-border)] bg-white p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-[var(--color-muted)]">
              Sounds like AI
            </p>
            <p className="mt-2 leading-relaxed">{guide.before}</p>
          </div>
          <div className="rounded-2xl border border-[var(--color-primary)]/30 bg-white p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-[var(--color-primary)]">
              Sounds like you
            </p>
            <p className="mt-2 leading-relaxed">{guide.after}</p>
          </div>
        </div>
        <p className="text-sm text-[var(--color-muted)]">
          The fix is rarely a fancier synonym. Usually it&apos;s saying the specific thing the
          phrase was standing in for, or cutting it.
        </p>
      </section>

      <section className="space-y-3 rounded-2xl bg-[var(--color-surface)] p-6">
        <h2 className="text-xl text-[var(--color-ink)]">Find this in your own writing</h2>
        <p className="text-[var(--color-muted)]">
          Paste a draft to see whether it uses &ldquo;{label}&rdquo; and {phraseGuides.length - 1}{" "}
          other AI tells, plus a check on sentence rhythm.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/"
            className="rounded-full bg-[var(--color-primary)] px-5 py-2.5 font-semibold text-white hover:bg-[var(--color-primary-dark)]"
          >
            Check my text
          </Link>
          <a
            href={storeUrl(`phrase-${guide.slug}`)}
            target="_blank"
            rel="noopener"
            className="rounded-full border border-[var(--color-primary)] px-5 py-2.5 font-semibold text-[var(--color-primary)] hover:bg-white"
          >
            Get the Chrome extension
          </a>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl text-[var(--color-ink)]">Other phrases that give AI away</h2>
        <ul className="flex flex-wrap gap-2">
          {relatedPhrases(guide.slug).map((p) => (
            <li key={p.slug}>
              <Link
                href={`/phrases/${p.slug}`}
                className="inline-block rounded-full border border-[var(--color-border)] bg-white px-3 py-1 text-sm hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
              >
                {p.phrase}
              </Link>
            </li>
          ))}
        </ul>
        <Link href="/phrases" className="inline-block text-sm text-[var(--color-primary)] underline">
          All AI phrases
        </Link>
      </section>
    </article>
  );
}
