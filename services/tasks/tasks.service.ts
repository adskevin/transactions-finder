import type {
  Transaction,
  TransactionsDashboardPayload,
} from "@/app/transactions/transactions-types";
import type { HttpClient } from "@/lib/http-client";
import { HttpClientError } from "@/lib/http-client";

export type TaskPayload = {
  id: string;
  transactions: Transaction[];
};

export type SubmitTaskResponse = string;

export class TaskServiceError extends Error {
  constructor(
    message: string,
    public readonly status: number,
  ) {
    super(message);
    this.name = "TaskServiceError";
  }
}

export async function getTask(client: HttpClient): Promise<TaskPayload> {
  try {
    return await client.get<TaskPayload>("/api/v2/get-task");
  } catch (error) {
    if (error instanceof HttpClientError) {
      throw new TaskServiceError(error.message, error.status);
    }
    throw new TaskServiceError("Error communicating with database", 503);
  }
}

export async function submitTask(
  payload: TransactionsDashboardPayload,
  client: HttpClient,
): Promise<SubmitTaskResponse> {
  try {
    return await client.post<SubmitTaskResponse>("/api/v2/submit-task", payload);
  } catch (error) {
    if (error instanceof HttpClientError) {
      throw new TaskServiceError(error.message, error.status);
    }
    throw new TaskServiceError("Error communicating with database", 503);
  }
}
