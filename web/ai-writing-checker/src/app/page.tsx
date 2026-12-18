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

const audiences = [
  {
    title: "Students",
    body: "Use it as an essay checker before you submit: see whether your essay, personal statement or email to a professor sounds like ChatGPT, and which sentences to rewrite in your own voice.",
  },
  {
    title: "At work",
    body: "An email tone checker for cover letters, LinkedIn posts, client emails and reports: catch the stiff, robotic tone that makes AI-assisted writing obvious, and make it sound human.",
  },
  {
    title: "Writers and editors",
    body: "An AI content checker for drafts, blog posts and submissions: spot AI clichés and filler (\"delve\", \"tapestry\", \"at its core\"), whether you wrote it or are reviewing someone else's.",
  },
];

const faqs = [
  {
    q: "Is this an AI detector or ChatGPT checker?",
    a: "It's an AI text checker, but not a detector that only gives a percentage. Detectors stop at a score and often disagree with themselves. This tool points to the specific words and sentence patterns that make writing sound AI-generated, so you know what to change.",
  },
  {
    q: "Will it help my essay pass Turnitin, GPTZero or other AI detectors?",
    a: "It can't promise that, and no honest tool can: detectors are inconsistent and change often. What it does is show the stock phrases and patterns detectors and readers tend to flag, like \"delve into\" or \"in today's world\", so you can rewrite them in your own words.",
  },
  {
    q: "Is it an AI humanizer?",
    a: "No. AI humanizers rewrite your text with another AI, which often makes it worse. This tool shows you what sounds robotic and suggests plainer wording, and you decide what to change, so the result still sounds like you.",
  },
  {
    q: "How do I make ChatGPT text sound more human?",
    a: "Cut filler openers (\"it is important to note that\"), swap formal words for plain ones (use instead of utilize), drop stacked transitions like furthermore and moreover, and add a specific detail only you would know. Paste your draft above to find the spots to fix.",
  },
  {
    q: "How do I write less like AI and more like a human?",
    a: "Write the way you'd say it out loud: shorter sentences, plain words, one idea at a time, and a real example instead of a general claim. AI drafts lean on the same openers and transitions, so the quickest win is cutting the phrases this checker highlights.",
  },
  {
    q: "Does it check grammar?",
    a: "No. Grammar checkers fix spelling and punctuation; this checks tone, the phrases that make correct writing still sound like AI. Use it alongside your usual grammar check.",
  },
  {
    q: "Can it help with email etiquette?",
    a: "It helps with the tone side. Good email etiquette means getting to the point, keeping it short and sounding like a person; AI drafts tend to be stiff and over-formal. Paste a work email or an email to a professor to catch the AI-sounding phrases (\"ensure that\", \"it is important to note\", \"furthermore\") before you send it.",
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
            "Free AI tone checker: find the words and sentence patterns that make an essay, email or cover letter sound AI-generated, with suggestions to fix each one.",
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
            Paste your essay, email or cover letter. This free AI tone checker points out the exact
            phrases and sentence patterns that sound robotic, so you can write less like AI and more
            like a human before you hit send.
          </p>
        </div>
        <Checker />
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl text-[var(--color-ink)]">Who uses it</h2>
        <div className="grid gap-4 sm:grid-cols-3">
          {audiences.map((a) => (
            <div key={a.title} className="rounded-2xl border border-[var(--color-border)] bg-white p-5">
              <h3 className="font-semibold text-[var(--color-ink)]">{a.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">{a.body}</p>
            </div>
          ))}
        </div>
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
