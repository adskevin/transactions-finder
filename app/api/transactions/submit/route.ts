import { NextRequest, NextResponse } from "next/server";
import type { TransactionsDashboardPayload } from "@/app/transactions/transactions-types";
import { submitTask, TaskServiceError } from "@/services/tasks/tasks.service";
import { httpClient } from "@/lib/http-client";

const DEFAULT_ERROR_BY_STATUS: Record<number, string> = {
  400: "Incorrect value in result; no ID specified; value is invalid",
  404: "Value not found for specified ID",
  503: "Error communicating with database",
};
const SUCCESS_RESPONSE_BY_EXTERNAL_TEXT: Record<string, string> = {
  Correct: "Success",
};

function isTransactionsDashboardPayload(body: unknown): body is TransactionsDashboardPayload {
  if (body === null || typeof body !== "object") return false;
  const o = body as Record<string, unknown>;
  if (typeof o.id !== "string" || !Array.isArray(o.result)) return false;
  return o.result.every((item) => typeof item === "string");
}

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  if (!isTransactionsDashboardPayload(body)) {
    return NextResponse.json(
      { error: "Expected JSON: { id: string, result: string[] }" },
      { status: 400 },
    );
  }

  try {
    const result = await submitTask(body, httpClient);
    const normalizedSuccess = SUCCESS_RESPONSE_BY_EXTERNAL_TEXT[result] ?? "Success";
    return NextResponse.json({ data: normalizedSuccess, raw: result }, { status: 200 });
  } catch (e) {
    const status = e instanceof TaskServiceError ? e.status : 503;
    const normalizedStatus = [400, 404, 503].includes(status) ? status : 503;
    const rawMessage = e instanceof Error ? e.message : "Submit failed";
    const fallbackMessage =
      DEFAULT_ERROR_BY_STATUS[normalizedStatus] ?? DEFAULT_ERROR_BY_STATUS[503];
    const normalizedErrorMessage = fallbackMessage;

    if (normalizedStatus === 400) {
      return NextResponse.json({ error: normalizedErrorMessage, raw: rawMessage }, { status: 400 });
    }

    if (normalizedStatus === 404) {
      return NextResponse.json({ error: normalizedErrorMessage, raw: rawMessage }, { status: 404 });
    }

    return NextResponse.json({ error: normalizedErrorMessage, raw: rawMessage }, { status: 503 });
  }
}
