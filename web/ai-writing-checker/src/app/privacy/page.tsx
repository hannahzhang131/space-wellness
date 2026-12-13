import { SUPPORT_EMAIL } from "@/lib/links";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy",
  description: "AI Writing Checker runs in your browser. Your text is never uploaded or stored.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <article className="space-y-4 leading-relaxed">
      <h1 className="text-3xl text-[var(--color-ink)]">Privacy</h1>
      <p>
        AI Writing Checker is made by Oceanink Ltd. The checker on this site runs entirely in your
        browser. The text you paste is not sent to our servers or to any AI service, and we
        don&apos;t store it.
      </p>
      <p>
        We don&apos;t use accounts, ads, or tracking cookies. Our hosting provider (Vercel) keeps
        standard server logs, such as IP address and pages requested, for security and reliability.
      </p>
      <p>
        The Chrome extension follows the same rule: text is analysed on your device. If you buy Pro
        in the extension, payment is handled by ExtensionPay and Stripe; we never see your card
        details.
      </p>
      <p>
        Questions: <a href={`mailto:${SUPPORT_EMAIL}`} className="text-[var(--color-primary)] underline">{SUPPORT_EMAIL}</a>
      </p>
    </article>
  );
}
