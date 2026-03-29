import { NextRequest, NextResponse } from "next/server";
import {
  fromYear,
  getTotalAlphaAmount,
  getTransactionsFromUser,
  getTransactionsIdList,
  groupEmployeesByTotalAmountOrdered,
  isAlphaType,
} from "@/helpers/task-filters";
import { getTask, TaskServiceError } from "@/services/tasks/tasks.service";
import { httpClient } from "@/lib/http-client";

export async function GET(request: NextRequest) {
  const DEFAULT_ERROR_BY_STATUS: Record<number, string> = {
    400: "Incorrect value in result; no ID specified; value is invalid",
    404: "Value not found for specified ID",
    503: "Error communicating with database",
  };

  try {
    const searchParams = request.nextUrl.searchParams;
    const lastYear = new Date().getFullYear() - 1;
    const year = searchParams.get("year") || lastYear;

    const task = await getTask(httpClient);

    const taskId = task.id;
    const transactionsFromYear = fromYear(task.transactions, Number(year));
    const employeesByTotalAmountOrdered = groupEmployeesByTotalAmountOrdered(transactionsFromYear);
    const topUserId = employeesByTotalAmountOrdered[0]?.id;
    const transactionsFromUser = topUserId
      ? getTransactionsFromUser(transactionsFromYear, topUserId)
      : [];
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
  } catch (e) {
    const status = e instanceof TaskServiceError ? e.status : 503;
    const normalizedStatus = [400, 404, 503].includes(status) ? status : 503;
    const message = e instanceof Error ? e.message : "Request failed";
    const fallbackMessage =
      DEFAULT_ERROR_BY_STATUS[normalizedStatus] ?? DEFAULT_ERROR_BY_STATUS[503];

    return NextResponse.json(
      { error: message || fallbackMessage },
      { status: normalizedStatus },
    );
  }
}
