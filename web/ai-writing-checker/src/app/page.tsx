import { Checker } from "@/components/Checker";
import { JsonLd } from "@/components/JsonLd";
import { storeUrl } from "@/lib/links";
import { phraseGuides } from "@/lib/phrases";
import { siteUrl } from "@/lib/site-url";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const faqs = [
  {
    q: "Is this an AI detector?",
    a: "Not exactly. AI detectors give you a percentage and stop there, and they often disagree with themselves. This tool points to the specific words and sentence patterns that make writing sound machine-made, so you know what to change.",
  },
  {
    q: "Is my text uploaded anywhere?",
    a: "No. The check runs entirely in your browser. Your text isn't sent to us or to any AI service, and nothing is stored.",
  },
  {
    q: "Who is it for?",
    a: "Anyone who uses ChatGPT or Claude to help draft and wants the final version to sound like them: students writing essays and emails to professors, people sending cover letters or client emails, and teachers or editors reviewing text.",
  },
  {
    q: "What's the difference between the site and the Chrome extension?",
    a: "The site shows your score and the first few phrases. The free extension works inside Gmail, Google Docs, and any web page, and includes 5 full checks with every phrase listed and highlighted. After that, Pro is a one-time $4.99.",
  },
];

export default function HomePage() {
  const base = siteUrl();
  return (
    <div className="space-y-14">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: "AI Writing Checker",
          url: `${base}/`,
          applicationCategory: "UtilitiesApplication",
          operatingSystem: "Any",
          description:
            "Find words and sentence patterns that make writing sound AI-generated, with suggestions to fix each one.",
          offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }}
      />

      <section className="space-y-6">
        <div className="space-y-3">
          <h1 className="text-4xl leading-tight text-[var(--color-ink)] sm:text-5xl">
            Does your writing sound like AI?
          </h1>
          <p className="max-w-xl text-lg text-[var(--color-muted)]">
            Paste your draft. We&apos;ll point out the exact phrases and sentence patterns that give
            it away, so you can fix them before you hit send.
          </p>
        </div>
        <Checker />
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl text-[var(--color-ink)]">Words that make writing sound like ChatGPT</h2>
        <p className="text-[var(--color-muted)]">
          Each one links to why it reads as AI and what to say instead.
        </p>
        <ul className="flex flex-wrap gap-2">
          {phraseGuides.slice(0, 16).map((p) => (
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
          See all {phraseGuides.length} phrases
        </Link>
      </section>

      <section className="space-y-4 rounded-2xl bg-[var(--color-surface)] p-6">
        <h2 className="text-2xl text-[var(--color-ink)]">Check text where you write it</h2>
        <p className="text-[var(--color-muted)]">
          The Chrome extension checks any page, or a selection, without copying and pasting. It
          highlights every phrase in place and lets you add your own words to watch for.
        </p>
        <a
          href={storeUrl("home-section")}
          target="_blank"
          rel="noopener"
          className="inline-block rounded-full bg-[var(--color-primary)] px-5 py-2.5 font-semibold text-white hover:bg-[var(--color-primary-dark)]"
        >
          Add to Chrome, free
        </a>
      </section>

      <section className="space-y-5">
        <h2 className="text-2xl text-[var(--color-ink)]">Questions</h2>
        <dl className="space-y-5">
          {faqs.map((f) => (
            <div key={f.q}>
              <dt className="font-semibold text-[var(--color-ink)]">{f.q}</dt>
              <dd className="mt-1 text-[var(--color-muted)]">{f.a}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
