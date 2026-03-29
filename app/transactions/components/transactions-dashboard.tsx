import { formatUsdFromCents } from "@/helpers/format";
import type { TransactionsDashboardData } from "../transactions-types";
import { EmployeesRanking } from "./employees-ranking";
import { PayloadPanel } from "./payload-panel";
import { StatCard } from "./stat-card";

type TransactionsDashboardProps = {
  data: TransactionsDashboardData;
  yearLabel: string;
};

export function TransactionsDashboard({ data, yearLabel }: TransactionsDashboardProps) {
  const { meta, payload } = data;
  const topOneAmount = meta.employeesByAmount[0]?.amount;

  return (
    <div className="mt-8 flex flex-col gap-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <StatCard label="Total transactions (all years)" value={meta.totalTransactions} />
        <StatCard
          label={`Transactions in year (${yearLabel})`}
          value={meta.totalYearTransactions}
        />
        <StatCard
          label="Top 1 total amount (year)"
          value={
            topOneAmount != null ? formatUsdFromCents(topOneAmount) : "—"
          }
          hint="Sum of amounts for the #1 employee in the filtered year."
        />
        <StatCard
          label="Top user transactions (year)"
          value={meta.totalTransactionsFromTopUser}
          hint="Employee with the highest volume in the filtered year."
        />
        <StatCard
          label="Alpha-type transactions (top user)"
          value={meta.totalOnlyAlphaTransactionsFromTopUser}
        />
        <StatCard
          label="Total alpha amount (top user)"
          value={formatUsdFromCents(payload.totalAlphaAmount)}
          hint="Sum of alpha-type transaction amounts included in the payload result."
        />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <EmployeesRanking employees={meta.employeesByAmount} />
        <PayloadPanel payload={payload} />
      </div>
    </div>
  );
}
