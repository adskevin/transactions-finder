import { describe, expect, it } from "vitest";

import type { Transaction } from "@/app/transactions/transactions-types";
import {
  fromYear,
  getTotalAlphaAmount,
  getTransactionsFromUser,
  getTransactionsIdList,
  groupEmployeesByTotalAmountOrdered,
  isAlphaType,
  isTransactionFromYear,
} from "@/helpers/task-filters";

function createTransaction(overrides: Partial<Transaction>): Transaction {
  return {
    transactionID: "tx-default",
    timeStamp: "2024-01-01T00:00:00.000Z",
    amount: 100,
    type: "alpha",
    location: {
      id: "loc-1",
      name: "HQ",
    },
    employee: {
      id: "emp-1",
      name: "Maria",
      categoryCode: "A1",
    },
    ...overrides,
  };
}

describe("task filters", () => {
  it("isTransactionFromYear returns true only for the given year", () => {
    const transaction = createTransaction({
      timeStamp: "2026-03-10T12:00:00.000Z",
    });

    expect(isTransactionFromYear(transaction, 2026)).toBe(true);
    expect(isTransactionFromYear(transaction, 2025)).toBe(false);
  });

  it("fromYear filters only transactions from the given year", () => {
    const transactions: Transaction[] = [
      createTransaction({ transactionID: "tx-1", timeStamp: "2026-01-10T00:00:00.000Z" }),
      createTransaction({ transactionID: "tx-2", timeStamp: "2025-01-10T00:00:00.000Z" }),
      createTransaction({ transactionID: "tx-3", timeStamp: "2026-12-31T23:59:59.000Z" }),
    ];

    const result = fromYear(transactions, 2026);

    expect(result).toHaveLength(2);
    expect(result.map((item) => item.transactionID)).toEqual(["tx-1", "tx-3"]);
  });

  it("isAlphaType identifies alpha transactions", () => {
    const alpha = createTransaction({ type: "alpha" });
    const beta = createTransaction({ type: "beta" });

    expect(isAlphaType(alpha)).toBe(true);
    expect(isAlphaType(beta)).toBe(false);
  });

  it("groupEmployeesByTotalAmountOrdered groups by employee and sorts by amount desc", () => {
    const transactions: Transaction[] = [
      createTransaction({ transactionID: "tx-1", employee: { id: "emp-1", name: "A", categoryCode: "X" }, amount: 120 }),
      createTransaction({ transactionID: "tx-2", employee: { id: "emp-2", name: "B", categoryCode: "Y" }, amount: 300 }),
      createTransaction({ transactionID: "tx-3", employee: { id: "emp-1", name: "A", categoryCode: "X" }, amount: 30 }),
      createTransaction({ transactionID: "tx-4", employee: { id: "emp-3", name: "C", categoryCode: "Z" }, amount: 50 }),
    ];

    const result = groupEmployeesByTotalAmountOrdered(transactions);

    expect(result).toEqual([
      { id: "emp-2", amount: 300 },
      { id: "emp-1", amount: 150 },
      { id: "emp-3", amount: 50 },
    ]);
  });

  it("getTransactionsFromUser returns only transactions from the given user", () => {
    const transactions: Transaction[] = [
      createTransaction({ transactionID: "tx-1", employee: { id: "emp-1", name: "A", categoryCode: "X" } }),
      createTransaction({ transactionID: "tx-2", employee: { id: "emp-2", name: "B", categoryCode: "Y" } }),
      createTransaction({ transactionID: "tx-3", employee: { id: "emp-1", name: "A", categoryCode: "X" } }),
    ];

    const result = getTransactionsFromUser(transactions, "emp-1");

    expect(result.map((item) => item.transactionID)).toEqual(["tx-1", "tx-3"]);
  });

  it("getTransactionsIdList returns the ID list preserving original order", () => {
    const transactions: Transaction[] = [
      createTransaction({ transactionID: "tx-10" }),
      createTransaction({ transactionID: "tx-20" }),
      createTransaction({ transactionID: "tx-30" }),
    ];

    expect(getTransactionsIdList(transactions)).toEqual(["tx-10", "tx-20", "tx-30"]);
  });

  it("getTotalAlphaAmount sums all received amounts", () => {
    const transactions: Transaction[] = [
      createTransaction({ amount: 99.5 }),
      createTransaction({ amount: 0 }),
      createTransaction({ amount: 10.25 }),
    ];

    expect(getTotalAlphaAmount(transactions)).toBe(109.75);
  });
});
