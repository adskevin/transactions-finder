import { formatUsdFromCents } from "@/helpers/format";
import type { EmployeeByAmount } from "../transactions-types";

type EmployeesRankingProps = {
  employees: EmployeeByAmount[];
};

const TOP_N = 5;

export function EmployeesRanking({ employees }: EmployeesRankingProps) {
  const topEmployees = employees.slice(0, TOP_N);

  return (
    <section className="rounded-lg border border-black/8 bg-white p-6 dark:border-white/10 dark:bg-zinc-950">
      <h2 className="text-sm font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
        Top {TOP_N} by volume (filtered year)
      </h2>
      <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
        Sorted by total amount; rank 1 is the top user used in the stats below.
      </p>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[200px] text-left text-sm text-zinc-700 dark:text-zinc-300">
          <thead>
            <tr className="border-b border-black/8 text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:border-white/10 dark:text-zinc-400">
              <th className="pb-3 pr-4 font-medium">Rank</th>
              <th className="pb-3 text-right font-medium">Total</th>
            </tr>
          </thead>
          <tbody>
            {topEmployees.length === 0 ? (
              <tr>
                <td colSpan={2} className="py-6 text-center text-zinc-500 dark:text-zinc-400">
                  No data for the selected year.
                </td>
              </tr>
            ) : (
              topEmployees.map((row, index) => (
                <tr
                  key={row.id}
                  className="border-b border-black/5 last:border-0 dark:border-white/5"
                >
                  <td className="py-2.5 pr-4 tabular-nums text-zinc-500 dark:text-zinc-400">
                    {index + 1}
                  </td>
                  <td className="py-2.5 text-right tabular-nums font-medium text-black dark:text-zinc-50">
                    {formatUsdFromCents(row.amount)}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
