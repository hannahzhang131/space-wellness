import Image from "next/image";
import Link from "next/link";

export function RecipeCard({
  id,
  title,
  image,
  meta,
  have,
}: {
  id: number;
  title: string;
  image: string;
  meta?: string;
  /** Comma-separated ingredients the user already has (pantry flow). */
  have?: string;
}) {
  const qs = have ? `?have=${encodeURIComponent(have)}` : "";
  return (
    <Link
      href={`/recipe/${id}${qs}`}
      className="flex gap-4 rounded-2xl border border-[var(--color-border)] bg-white p-3 transition hover:border-[var(--color-primary)]/40 hover:shadow-sm"
    >
      <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-[var(--color-surface)]">
        {image ? (
          <Image src={image} alt="" fill className="object-cover" sizes="80px" />
        ) : null}
      </div>
      <div className="min-w-0 flex-1 py-0.5">
        <h2 className="font-medium leading-snug text-[var(--color-ink)]">
          {title}
        </h2>
        {meta ? (
          <p className="mt-1 text-sm text-[var(--color-muted)]">{meta}</p>
        ) : null}
      </div>
    </Link>
  );
}