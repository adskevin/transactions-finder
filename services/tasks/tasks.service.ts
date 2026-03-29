import { HttpClient } from "@/lib/http-client";
import { Transaction } from "@/app/transactions/transactions-types";

export type TaskPayload = {
  id: string;
  transactions: Transaction[];
};

export type SubmitTaskResponse = {
  id: string;
  result: string[];
};

export async function getTask(client: HttpClient): Promise<TaskPayload> {
  return client.get<TaskPayload>("/api/v2/get-task");
}

export async function submitTask(payload: TaskPayload, client: HttpClient): Promise<SubmitTaskResponse> {
  return client.post<SubmitTaskResponse>("/api/v2/submit-task", payload);
}
