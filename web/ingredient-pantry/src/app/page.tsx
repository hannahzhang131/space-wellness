import { HomeSearch } from "@/components/HomeSearch";
import { TrialStatus } from "@/components/TrialStatus";

export default function HomePage() {
  return (
    <div className="space-y-8">
      <section className="space-y-3 text-center">
        <h1 className="text-3xl font-semibold tracking-tight text-[var(--color-ink)] sm:text-4xl">
          Cook from what you have
        </h1>
        <p className="mx-auto max-w-lg text-[var(--color-muted)]">
          Tell us what is in your kitchen, or the dish you want to make. We will
          show recipes and what to buy.
        </p>
        <TrialStatus />
      </section>

      <section className="rounded-3xl border border-[var(--color-border)] bg-white p-6 shadow-sm sm:p-8">
        <HomeSearch />
      </section>
    </div>
  );
}