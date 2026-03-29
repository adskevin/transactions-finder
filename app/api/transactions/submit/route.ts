import { NextRequest, NextResponse } from "next/server";
import { httpClient } from "@/lib/http-client";
import { submitTask, type TaskPayload } from "@/services/tasks/tasks.service";

// To validate, in a real solution, I would use some schema validator like zod or yup
function isTaskPayload(body: unknown): body is TaskPayload {
  if (body === null || typeof body !== "object") return false;
  const o = body as Record<string, unknown>;
  return typeof o.id === "string" && Array.isArray(o.transactions);
}

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  if (!isTaskPayload(body)) {
    return NextResponse.json(
      { error: "Expected JSON: { id: string, transactions: Transaction[] }" },
      { status: 400 },
    );
  }

  try {
    const data = await submitTask(body, httpClient);
    return NextResponse.json({ data });
  } catch (e) {
    const message = e instanceof Error ? e.message : "Submit failed";
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
