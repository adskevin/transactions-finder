"use client";

import { useEffect, useState } from "react";
import { TransactionsDashboard } from "./components/transactions-dashboard";
import type { TransactionsApiResponse } from "./transactions-types";

export default function TransactionsPage() {
  const defaultYear = new Date().getFullYear() - 1;
  const [year, setYear] = useState(defaultYear);
  const [yearInput, setYearInput] = useState(String(defaultYear));
  const [response, setResponse] = useState<TransactionsApiResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  function submitSelectedYear() {
    const parsedYear = Number(yearInput);

    if (!Number.isInteger(parsedYear) || parsedYear < 1900) {
      setError("Please provide a valid year (1900 or later).");
      return;
    }

    setLoading(true);
    setError(null);
    setYear(parsedYear);
  }

  useEffect(() => {
    let cancelled = false;

    async function loadTransactions() {
      try {
        const res = await fetch(`/api/transactions?year=${year}`);
        const body = (await res.json()) as TransactionsApiResponse & { error?: string };

        if (!res.ok) {
          throw new Error(typeof body.error === "string" ? body.error : `Error ${res.status}`);
        }

        if (!cancelled) {
          setResponse(body);
        }
      } catch (e: unknown) {
        if (!cancelled) {
          setError(e instanceof Error ? e.message : "Failed to load data.");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    void loadTransactions();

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
          Explore yearly transaction analytics, review the generated payload, and submit the result
          with mapped API responses.
        </p>
        <form
          onSubmit={(event) => {
            event.preventDefault();
            submitSelectedYear();
          }}
          className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-end"
        >
          <label className="flex flex-col gap-1 text-sm text-zinc-600 dark:text-zinc-300">
            Year
            <input
              type="number"
              min={1900}
              value={yearInput}
              onChange={(event) => setYearInput(event.target.value)}
              className="w-full rounded-md border border-black/10 bg-white px-3 py-2 text-sm text-zinc-900 outline-none ring-0 transition focus:border-zinc-400 dark:border-white/15 dark:bg-zinc-900 dark:text-zinc-100 dark:focus:border-zinc-500 sm:w-40"
            />
          </label>
          <button
            type="submit"
            className="inline-flex items-center justify-center rounded-md border border-black/10 bg-zinc-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-zinc-800 dark:border-white/15 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
          >
            Load year
          </button>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            Current year: <span className="font-medium">{year}</span>
          </p>
        </form>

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
          <p className="mt-8 text-sm text-zinc-500 dark:text-zinc-400">No data in the response.</p>
        )}
      </main>
    </div>
  );
}
