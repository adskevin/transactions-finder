"use client";

import { useEffect, useMemo, useState } from "react";
import { TransactionsDashboard } from "./components/transactions-dashboard";
import type { TransactionsApiResponse } from "./transactions-types";

export default function TransactionsPage() {
  const year = useMemo(() => new Date().getFullYear() - 1, []);
  const [response, setResponse] = useState<TransactionsApiResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    fetch(`/api/transactions?year=${year}`)
      .then(async (res) => {
        const body = (await res.json()) as TransactionsApiResponse & { error?: string };
        if (!res.ok) {
          throw new Error(
            typeof body.error === "string" ? body.error : `Error ${res.status}`,
          );
        }
        return body;
      })
      .then((body) => {
        if (!cancelled) {
          setResponse(body);
        }
      })
      .catch((e: unknown) => {
        if (!cancelled) {
          setError(e instanceof Error ? e.message : "Failed to load data.");
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [year]);

  return (
    <div className="flex flex-1 flex-col bg-zinc-50 dark:bg-black">
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-10">
        <h1 className="text-2xl font-semibold tracking-tight text-black dark:text-zinc-50">
          Transactions
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-zinc-600 dark:text-zinc-400">
          Summary of data from{" "}
          <code className="rounded bg-black/5 px-1 py-0.5 font-mono text-xs dark:bg-white/10">
            GET /api/transactions
          </code>{" "}
          for year{" "}
          <span className="font-medium text-zinc-800 dark:text-zinc-200">{year}</span>.
        </p>

        {loading ? (
          <p className="mt-8 text-sm text-zinc-500 dark:text-zinc-400">Loading…</p>
        ) : error ? (
          <div
            className="mt-8 rounded-lg border border-red-200/80 bg-red-50 p-4 text-sm text-red-800 dark:border-red-900/50 dark:bg-red-950/40 dark:text-red-200"
            role="alert"
          >
            {error}
          </div>
        ) : response?.data ? (
          <TransactionsDashboard data={response.data} yearLabel={String(year)} />
        ) : (
          <p className="mt-8 text-sm text-zinc-500 dark:text-zinc-400">
            No data in the response.
          </p>
        )}
      </main>
    </div>
  );
}
