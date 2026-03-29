import { afterEach, describe, expect, it, vi } from "vitest";

import { POST } from "@/app/api/transactions/submit/route";
import {
  submitTask,
  TaskServiceError,
  type SubmitTaskResponse,
} from "@/services/tasks/tasks.service";

vi.mock("@/services/tasks/tasks.service", async () => {
  const actual = await vi.importActual<typeof import("@/services/tasks/tasks.service")>(
    "@/services/tasks/tasks.service",
  );

  return {
    ...actual,
    submitTask: vi.fn(),
  };
});

const mockedSubmitTask = vi.mocked(submitTask);

function createJsonRequest(body: unknown) {
  return new Request("http://localhost/api/transactions/submit", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
}

describe("POST /api/transactions/submit", () => {
  afterEach(() => {
    vi.clearAllMocks();
  });

  it("returns 400 and invalid JSON message for malformed JSON body", async () => {
    const request = new Request("http://localhost/api/transactions/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: "{invalid-json",
    });

    const response = await POST(request as never);

    expect(response.status).toBe(400);
    expect(await response.json()).toEqual({ error: "Invalid JSON body" });
  });

  it("returns 400 and expected schema message for invalid payload shape", async () => {
    const request = createJsonRequest({ id: 1, result: ["tx-1"] });

    const response = await POST(request as never);

    expect(response.status).toBe(400);
    expect(await response.json()).toEqual({
      error: "Expected JSON: { id: string, result: string[] }",
    });
  });

  it('returns 200 and maps external "Correct" to internal "Success"', async () => {
    mockedSubmitTask.mockResolvedValue("Correct" as SubmitTaskResponse);
    const request = createJsonRequest({ id: "task-1", result: ["tx-1", "tx-2"] });

    const response = await POST(request as never);

    expect(response.status).toBe(200);
    expect(response.headers.get("content-type")).toContain("application/json");
    expect(await response.json()).toEqual({ data: "Success", raw: "Correct" });
  });

  it("returns 400 and service message for TaskServiceError status 400", async () => {
    mockedSubmitTask.mockRejectedValue(
      new TaskServiceError("Incorrect value in result; no ID specified; value is invalid", 400),
    );
    const request = createJsonRequest({ id: "task-1", result: ["tx-1"] });

    const response = await POST(request as never);

    expect(response.status).toBe(400);
    expect(await response.json()).toEqual({
      error: "Incorrect value in result; no ID specified; value is invalid",
      raw: "Incorrect value in result; no ID specified; value is invalid",
    });
  });

  it("returns 404 and service message for TaskServiceError status 404", async () => {
    mockedSubmitTask.mockRejectedValue(
      new TaskServiceError("Value not found for specified ID", 404),
    );
    const request = createJsonRequest({ id: "task-1", result: ["tx-1"] });

    const response = await POST(request as never);

    expect(response.status).toBe(404);
    expect(await response.json()).toEqual({
      error: "Value not found for specified ID",
      raw: "Value not found for specified ID",
    });
  });

  it("returns 503 and service message for TaskServiceError status 503", async () => {
    mockedSubmitTask.mockRejectedValue(new TaskServiceError("Error communicating with database", 503));
    const request = createJsonRequest({ id: "task-1", result: ["tx-1"] });

    const response = await POST(request as never);

    expect(response.status).toBe(503);
    expect(await response.json()).toEqual({
      error: "Error communicating with database",
      raw: "Error communicating with database",
    });
  });

  it("returns 503 and fallback message for unknown error with empty message", async () => {
    mockedSubmitTask.mockRejectedValue(new Error(""));
    const request = createJsonRequest({ id: "task-1", result: ["tx-1"] });

    const response = await POST(request as never);

    expect(response.status).toBe(503);
    expect(await response.json()).toEqual({
      error: "Error communicating with database",
      raw: "",
    });
  });
});
