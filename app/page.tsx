import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col bg-zinc-50 dark:bg-black">
      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-8 px-4 py-16">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-black dark:text-zinc-50">
            File-based routing
          </h1>
          <p className="mt-3 max-w-xl text-base leading-7 text-zinc-600 dark:text-zinc-400">
            No App Router do Next.js, cada URL corresponde a ficheiros em{" "}
            <code className="rounded bg-black/5 px-1.5 py-0.5 font-mono text-sm dark:bg-white/10">
              app/
            </code>
            . Rotas API ficam em{" "}
            <code className="rounded bg-black/5 px-1.5 py-0.5 font-mono text-sm dark:bg-white/10">
              app/api/.../route.ts
            </code>
            .
          </p>
        </div>
        <section className="rounded-lg border border-black/8 bg-white p-6 dark:border-white/10 dark:bg-zinc-950">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
            Frontend
          </h2>
          <ul className="mt-4 list-inside list-disc space-y-2 text-sm text-zinc-700 dark:text-zinc-300">
            <li>
              <Link
                href="/transactions"
                className="font-medium text-zinc-950 underline-offset-4 hover:underline dark:text-zinc-50"
              >
                /transactions
              </Link>{" "}
              —{" "}
              <code className="font-mono text-xs">app/transactions/page.tsx</code>
            </li>
            <li>
              Adiciona pastas com{" "}
              <code className="rounded bg-black/5 px-1 font-mono text-xs dark:bg-white/10">
                page.tsx
              </code>{" "}
              para novas páginas;{" "}
              <code className="rounded bg-black/5 px-1 font-mono text-xs dark:bg-white/10">
                layout.tsx
              </code>{" "}
              para layouts partilhados.
            </li>
          </ul>
        </section>
        <section className="rounded-lg border border-black/8 bg-white p-6 dark:border-white/10 dark:bg-zinc-950">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
            API
          </h2>
          <ul className="mt-4 list-inside list-disc space-y-2 text-sm text-zinc-700 dark:text-zinc-300">
            <li>
              <code className="font-mono text-xs">GET /api/health</code> —{" "}
              <code className="font-mono text-xs">app/api/health/route.ts</code>
            </li>
            <li>
              <code className="font-mono text-xs">GET /api/transactions</code> —{" "}
              <code className="font-mono text-xs">
                app/api/transactions/route.ts
              </code>
            </li>
          </ul>
        </section>
      </main>
    </div>
  );
}
