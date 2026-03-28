import Link from "next/link";

const links = [
  { href: "/", label: "Início" },
  { href: "/transactions", label: "Transações" },
] as const;

export function SiteHeader() {
  return (
    <header className="border-b border-black/8 dark:border-white/10">
      <nav
        className="mx-auto flex max-w-3xl items-center gap-6 px-4 py-3 text-sm font-medium"
        aria-label="Principal"
      >
        {links.map(({ href, label }) => (
          <Link
            key={href}
            href={href}
            className="text-zinc-600 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-50"
          >
            {label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
