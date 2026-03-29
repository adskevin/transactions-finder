import { NextRequest, NextResponse } from "next/server";
import {
  fromYear,
  getTotalAlphaAmount,
  getTransactionsFromUser,
  getTransactionsIdList,
  groupEmployeesByTotalAmountOrdered,
  isAlphaType,
} from "@/helpers/task-filters";
import { getTask } from "@/services/tasks/tasks.service";
import { httpClient } from "@/lib/http-client";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const lastYear = new Date().getFullYear() - 1;
  const year = searchParams.get("year") || lastYear;

  const task = await getTask(httpClient);

  const taskId = task.id;
  const transactionsFromYear = fromYear(task.transactions, Number(year));
  const employeesByTotalAmountOrdered = groupEmployeesByTotalAmountOrdered(transactionsFromYear);
  const transactionsFromUser = getTransactionsFromUser(
    transactionsFromYear,
    employeesByTotalAmountOrdered[0].id,
  );
  const onlyAlpha = transactionsFromUser.filter((transaction) => isAlphaType(transaction));
  const transactionsIdList = getTransactionsIdList(onlyAlpha);
  const totalAlphaAmount = getTotalAlphaAmount(onlyAlpha);

  const payload = {
    id: taskId,
    result: transactionsIdList,
  };

  const data = {
    meta: {
      totalTransactions: task.transactions.length,
      totalYearTransactions: transactionsFromYear.length,
      employeesByAmount: employeesByTotalAmountOrdered,
      totalTransactionsFromTopUser: transactionsFromUser.length,
      totalOnlyAlphaTransactionsFromTopUser: onlyAlpha.length,
      totalAlphaAmount,
    },
    payload,
  };

  return NextResponse.json({ data });
}
