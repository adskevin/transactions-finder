import type { Metadata } from "next";
import { formatIsoDateTimeEnUs, formatUsdFromCents } from "@/helpers/format";
import { listTransactions } from "@/lib/transactions-store";

export const metadata: Metadata = {
  title: "Transações",
  description: "Lista de transações (exemplo de rota e dados)",
};

export default async function TransactionsPage() {
  const transactions = await listTransactions();

  return (
    <div className="flex flex-1 flex-col bg-zinc-50 dark:bg-black">
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-10">
        <h1 className="text-2xl font-semibold tracking-tight text-black dark:text-zinc-50">
          Transações
        </h1>
        <p className="mt-2 max-w-xl text-sm leading-6 text-zinc-600 dark:text-zinc-400">
          Esta página vem de{" "}
          <code className="rounded bg-black/5 px-1 py-0.5 font-mono text-xs dark:bg-white/10">
            app/transactions/page.tsx
          </code>
          . Os mesmos dados servem o endpoint{" "}
          <code className="rounded bg-black/5 px-1 py-0.5 font-mono text-xs dark:bg-white/10">
            GET /api/transactions
          </code>
          .
        </p>
        <ul className="mt-8 divide-y divide-black/8 rounded-lg border border-black/8 bg-white dark:divide-white/10 dark:border-white/10 dark:bg-zinc-950">
          {transactions.map((t) => (
            <li key={t.transactionID} className="px-4 py-4 text-sm">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="font-mono text-xs font-medium text-zinc-500 dark:text-zinc-400">
                  {t.transactionID}
                </span>
                <span className="tabular-nums font-medium text-zinc-950 dark:text-zinc-50">
                  {formatUsdFromCents(t.amount)}
                </span>
              </div>
              <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                {formatIsoDateTimeEnUs(t.timeStamp)} · tipo{" "}
                <span className="font-mono text-zinc-700 dark:text-zinc-300">
                  {t.type}
                </span>
              </p>
              <p className="mt-2 text-zinc-800 dark:text-zinc-200">
                <span className="font-medium">{t.employee.name}</span>
                <span className="text-zinc-500 dark:text-zinc-400">
                  {" "}
                  · {t.employee.id} · {t.employee.categoryCode}
                </span>
              </p>
              <p className="mt-1 text-zinc-600 dark:text-zinc-400">
                {t.location.name}
                <span className="font-mono text-xs text-zinc-500 dark:text-zinc-500">
                  {" "}
                  ({t.location.id})
                </span>
              </p>
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}
