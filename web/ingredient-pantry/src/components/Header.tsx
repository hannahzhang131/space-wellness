import { LogoMark } from "@/components/LogoMark";
import Link from "next/link";

export function Header() {
  return (
    <header className="border-b border-[var(--color-border)] bg-[var(--color-surface)]/80 backdrop-blur-sm">
      <div className="mx-auto flex max-w-3xl items-center justify-between gap-4 px-4 py-4">
        <Link href="/" className="group flex items-center gap-3">
          <LogoMark size={40} />
          <span>
            <span className="font-display block text-lg leading-tight text-[var(--color-ink)]">
              Ingredient Pantry
            </span>
            <span className="text-sm text-[var(--color-muted)] group-hover:text-[var(--color-primary)]">
              Cook from what you have
            </span>
          </span>
        </Link>
        <nav className="flex items-center gap-3 text-sm">
          <Link
            href="/saved"
            className="text-[var(--color-muted)] hover:text-[var(--color-primary)]"
          >
            Saved
          </Link>
          <Link
            href="/unlock"
            className="rounded-full bg-[var(--color-primary)] px-3 py-1.5 font-medium text-white hover:bg-[var(--color-primary-dark)]"
          >
            Pro
          </Link>
        </nav>
      </div>
    </header>
  );
}