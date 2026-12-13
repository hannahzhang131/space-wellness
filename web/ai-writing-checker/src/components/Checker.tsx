"use client";

import { analyzeText, type Report } from "@/lib/analyze";
import { storeUrl } from "@/lib/links";
import { guideForHit } from "@/lib/phrases";
import Link from "next/link";
import { Fragment, useMemo, useRef, useState } from "react";

const FREE_PHRASES = 3;

const SAMPLE = `In today's world, effective communication plays a crucial role in professional success. It is worth noting that many people struggle to express their ideas clearly. Furthermore, the rise of remote work has made written communication more pivotal than ever. To navigate the complexities of modern workplaces, professionals must leverage a comprehensive set of skills. In conclusion, investing in writing skills is a testament to your commitment to growth.`;

function escapeRegExp(s: string) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function Highlighted({ text, terms }: { text: string; terms: string[] }) {
  if (terms.length === 0) return <>{text}</>;
  const longestFirst = [...terms].sort((a, b) => b.length - a.length);
  const re = new RegExp(`(${longestFirst.map(escapeRegExp).join("|")})`, "gi");
  const parts = text.split(re);
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <mark key={i} className="rounded bg-[var(--color-mark)] px-0.5 text-[var(--color-ink)]">
            {part}
          </mark>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  );
}

export function Checker() {
  const [text, setText] = useState("");
  const [checked, setChecked] = useState<{ text: string; report: Report } | null>(null);

  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const run = (value: string) => setChecked({ text: value, report: analyzeText(value) });

  const report = checked?.report;
  const shown = useMemo(
    () => (report && !report.short ? report.hitPhrases.slice(0, FREE_PHRASES) : []),
    [report],
  );

  return (
    <div className="space-y-5">
      <label htmlFor="draft" className="sr-only">
        Paste your text
      </label>
      <textarea
        ref={textareaRef}
        id="draft"
        value={text}
        onChange={(e) => {
          setText(e.target.value);
          if (!e.target.value.trim()) setChecked(null);
        }}
        rows={9}
        placeholder="Paste an email, essay, cover letter, or post here…"
        className="w-full resize-y rounded-2xl border border-[var(--color-border)] bg-white p-4 text-base leading-relaxed shadow-sm outline-none focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/20"
      />
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => run(text)}
          disabled={!text.trim()}
          className="rounded-full bg-[var(--color-primary)] px-6 py-2.5 font-semibold text-white transition hover:bg-[var(--color-primary-dark)] disabled:cursor-not-allowed disabled:opacity-50"
        >
          Check my writing
        </button>
        {text ? (
          <button
            type="button"
            onClick={() => {
              setText("");
              setChecked(null);
              textareaRef.current?.focus();
            }}
            className="rounded-full border border-[var(--color-border)] bg-white px-5 py-2.5 text-sm text-[var(--color-muted)] transition hover:text-[var(--color-ink)]"
          >
            Clear
          </button>
        ) : (
          <button
            type="button"
            onClick={() => {
              setText(SAMPLE);
              run(SAMPLE);
            }}
            className="rounded-full border border-[var(--color-border)] bg-white px-5 py-2.5 text-sm text-[var(--color-muted)] transition hover:text-[var(--color-ink)]"
          >
            Try a sample
          </button>
        )}
        <span className="text-xs text-[var(--color-muted)]">Runs in your browser. Nothing is uploaded.</span>
      </div>

      {text === SAMPLE && (
        <p className="text-sm text-[var(--color-muted)]">
          This is a sample. Press <strong>Clear</strong> and paste your own text to check it.
        </p>
      )}

      {report?.short && (
        <p className="rounded-xl bg-[var(--color-surface)] p-4 text-sm text-[var(--color-muted)]">
          Paste at least a few sentences (about 80 characters) so there&apos;s enough to check.
        </p>
      )}

      {report && !report.short && checked && (
        <section
          aria-live="polite"
          className="space-y-5 rounded-2xl border border-[var(--color-border)] bg-white p-5 shadow-sm sm:p-6"
        >
          <div className="flex flex-wrap items-end gap-x-4 gap-y-1">
            <p className="font-display text-5xl leading-none text-[var(--color-ink)]">{report.score}</p>
            <div>
              <p className="font-semibold text-[var(--color-ink)]">{report.band}</p>
              <p className="text-xs text-[var(--color-muted)]">
                {report.words} words · {report.sentenceCount} sentences · avg{" "}
                {report.avgLen.toFixed(1)} words per sentence
              </p>
            </div>
          </div>

          <div className="space-y-1 text-sm">
            <p>{report.rhythmTip}</p>
            {report.runHint && <p className="text-[var(--color-muted)]">{report.runHint}</p>}
            {report.transitionHits.length > 0 && (
              <p className="text-[var(--color-muted)]">
                Stacked transitions: {report.transitionHits.join(", ")}.
              </p>
            )}
          </div>

          <div className="space-y-2">
            <h2 className="text-lg text-[var(--color-ink)]">
              {report.hitPhrases.length === 0
                ? "No stock AI phrases found"
                : `${report.hitPhrases.length} AI-sounding phrase${report.hitPhrases.length === 1 ? "" : "s"} found`}
            </h2>
            {shown.length > 0 && (
              <ul className="flex flex-wrap gap-2">
                {shown.map((hit) => {
                  const guide = guideForHit(hit);
                  return (
                    <li key={hit}>
                      {guide ? (
                        <Link
                          href={`/phrases/${guide.slug}`}
                          className="inline-block rounded-full bg-[var(--color-mark)] px-3 py-1 text-sm text-[var(--color-ink)] hover:underline"
                        >
                          {hit} · how to fix
                        </Link>
                      ) : (
                        <span className="inline-block rounded-full bg-[var(--color-mark)] px-3 py-1 text-sm">
                          {hit}
                        </span>
                      )}
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          {shown.length > 0 && (
            <p className="max-h-60 overflow-auto whitespace-pre-wrap rounded-xl bg-[var(--color-surface)] p-4 text-sm leading-relaxed">
              <Highlighted text={checked.text} terms={shown} />
            </p>
          )}

          {report.hitPhrases.length > FREE_PHRASES && (
            <div className="rounded-xl border border-dashed border-[var(--color-primary)]/40 p-4 text-sm">
              <p className="font-semibold text-[var(--color-ink)]">
                {report.hitPhrases.length - FREE_PHRASES} more phrase
                {report.hitPhrases.length - FREE_PHRASES === 1 ? "" : "s"} in this text.
              </p>
              <p className="mt-1 text-[var(--color-muted)]">
                The Chrome extension shows the full list and highlights them right inside Gmail,
                Google Docs, or any page. It&apos;s free, with 5 full checks included.
              </p>
              <a
                href={storeUrl("checker-more")}
                target="_blank"
                rel="noopener"
                className="mt-3 inline-block rounded-full bg-[var(--color-primary)] px-5 py-2 font-semibold text-white hover:bg-[var(--color-primary-dark)]"
              >
                Add to Chrome, free
              </a>
            </div>
          )}

          <p className="text-xs text-[var(--color-muted)]">
            This flags writing patterns. It can&apos;t prove whether a person or an AI wrote something.
          </p>
        </section>
      )}
    </div>
  );
}
