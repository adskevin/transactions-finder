import type { TransactionsDashboardPayload } from "../transactions-types";

type PayloadPanelProps = {
  payload: TransactionsDashboardPayload;
};

export function PayloadPanel({ payload }: PayloadPanelProps) {
  const { id, result } = payload;

  return (
    <section className="rounded-lg border border-black/8 bg-white p-6 dark:border-white/10 dark:bg-zinc-950">
      <h2 className="text-sm font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
        Task payload
      </h2>
      <dl className="mt-4 space-y-3 text-sm">
        <div>
          <dt className="text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
            Task ID
          </dt>
          <dd className="mt-1 font-mono text-xs text-zinc-800 dark:text-zinc-200">{id}</dd>
        </div>
        <div>
          <dt className="text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
            Transaction IDs (alpha type, top user)
          </dt>
          <dd className="mt-2">
            {result.length === 0 ? (
              <p className="text-sm text-zinc-500 dark:text-zinc-400">No results.</p>
            ) : (
              <ul className="max-h-48 overflow-y-auto rounded-md border border-black/8 bg-zinc-50/80 p-3 font-mono text-xs leading-relaxed text-zinc-800 dark:border-white/10 dark:bg-black/40 dark:text-zinc-200">
                {result.map((transactionId) => (
                  <li key={transactionId} className="break-all py-0.5">
                    {transactionId}
                  </li>
                ))}
              </ul>
            )}
          </dd>
        </div>
      </dl>
    </section>
  );
}
