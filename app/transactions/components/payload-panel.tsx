"use client";

import { useState } from "react";
import type {
  SubmitTaskApiResponse,
  TransactionsDashboardPayload,
} from "../transactions-types";

type PayloadPanelProps = {
  payload: TransactionsDashboardPayload;
};

export function PayloadPanel({ payload }: PayloadPanelProps) {
  const { id, result } = payload;
  const [submitting, setSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitRawMessage, setSubmitRawMessage] = useState<string | null>(null);

  async function handleSubmitTask() {
    setSubmitting(true);
    setSubmitError(null);
    setSubmitResult(null);
    setSubmitRawMessage(null);

    try {
      const res = await fetch("/api/transactions/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const body = (await res.json()) as SubmitTaskApiResponse & { error?: string; raw?: string };

      if (!res.ok) {
        setSubmitError(body.error || `Error ${res.status}`);
        setSubmitRawMessage(typeof body.raw === "string" ? body.raw : null);
        return;
      }

      setSubmitResult(body.data);
      setSubmitRawMessage(body.raw);
    } catch {
      setSubmitError("Request failed");
    } finally {
      setSubmitting(false);
    }
  }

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

      <div className="mt-6 border-t border-black/8 pt-6 dark:border-white/10">
        <button
          type="button"
          onClick={handleSubmitTask}
          disabled={submitting}
          className="inline-flex w-full items-center justify-center rounded-lg border border-black/8 bg-zinc-900 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-60 dark:border-white/15 dark:bg-zinc-50 dark:text-zinc-950 dark:hover:bg-zinc-200 dark:disabled:opacity-60 sm:w-auto"
        >
          {submitting ? "Submitting…" : "Submit Task"}
        </button>

        {submitError ? (
          <div className="mt-4" role="alert">
            <h3 className="text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
              Submit error
            </h3>
            <dl className="mt-3 space-y-3 text-sm">
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                  Treated message
                </dt>
                <dd className="mt-2">
                  <p className="rounded-md border border-red-200/80 bg-red-50 p-3 font-mono text-xs leading-relaxed break-all whitespace-pre-wrap overflow-x-auto text-red-800 dark:border-red-900/50 dark:bg-red-950/40 dark:text-red-200">
                    {submitError}
                  </p>
                </dd>
              </div>
              {submitRawMessage ? (
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                    Raw message
                  </dt>
                  <dd className="mt-2">
                    <p className="rounded-md border border-red-200/80 bg-red-50 p-3 font-mono text-xs leading-relaxed break-all whitespace-pre-wrap overflow-x-auto text-red-800 dark:border-red-900/50 dark:bg-red-950/40 dark:text-red-200">
                      {submitRawMessage}
                    </p>
                  </dd>
                </div>
              ) : null}
            </dl>
          </div>
        ) : null}

        {submitResult ? (
          <div className="mt-4">
            <h3 className="text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
              Submit response
            </h3>
            <dl className="mt-3 space-y-3 text-sm">
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                  Treated message
                </dt>
                <dd className="mt-2">
                  <p className="rounded-md border border-black/8 bg-zinc-50/80 p-3 font-mono text-xs leading-relaxed break-all whitespace-pre-wrap overflow-x-auto text-zinc-800 dark:border-white/10 dark:bg-black/40 dark:text-zinc-200">
                    {submitResult}
                  </p>
                </dd>
              </div>
              {submitRawMessage ? (
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                    Raw message
                  </dt>
                  <dd className="mt-2">
                    <p className="rounded-md border border-black/8 bg-zinc-50/80 p-3 font-mono text-xs leading-relaxed break-all whitespace-pre-wrap overflow-x-auto text-zinc-800 dark:border-white/10 dark:bg-black/40 dark:text-zinc-200">
                      {submitRawMessage}
                    </p>
                  </dd>
                </div>
              ) : null}
            </dl>
          </div>
        ) : null}
      </div>
    </section>
  );
}
