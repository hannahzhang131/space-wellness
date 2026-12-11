import { siteUrl } from "@/lib/site-url";
import Link from "next/link";
import { JsonLd } from "./JsonLd";

export type Crumb = { name: string; path: string };

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const base = siteUrl();
  return (
    <>
      <nav aria-label="Breadcrumb" className="text-sm text-[var(--color-muted)]">
        <ol className="flex flex-wrap items-center gap-1">
          {items.map((item, i) => (
            <li key={item.path} className="flex items-center gap-1">
              {i > 0 ? <span aria-hidden>›</span> : null}
              {i < items.length - 1 ? (
                <Link href={item.path} className="hover:text-[var(--color-primary)] hover:underline">
                  {item.name}
                </Link>
              ) : (
                <span className="text-[var(--color-ink)]">{item.name}</span>
              )}
            </li>
          ))}
        </ol>
      </nav>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: items.map((item, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: item.name,
            item: `${base}${item.path}`,
          })),
        }}
      />
    </>
  );
}
