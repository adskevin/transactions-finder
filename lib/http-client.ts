export interface HttpClient {
  get<T>(endpoint: string, config?: RequestInit): Promise<T>;
  post<T>(endpoint: string, body: unknown, config?: RequestInit): Promise<T>;
}

const BASE_URL = process.env.API_BASE_URL;

export class HttpClientError extends Error {
  constructor(
    message: string,
    public readonly status: number,
    public readonly data?: unknown,
  ) {
    super(message);
    this.name = "HttpClientError";
  }
}

function getBaseUrlOrThrow(): string {
  if (!BASE_URL) {
    throw new HttpClientError("Error communicating with database", 503);
  }
  return BASE_URL;
}

async function parseResponseBody(response: Response): Promise<unknown> {
  const contentType = response.headers.get("content-type") ?? "";
  const raw = await response.text();

  if (!raw) return null;
  if (!contentType.includes("application/json")) return raw;

  try {
    return JSON.parse(raw) as unknown;
  } catch {
    return raw;
  }
}

async function handleResponse<T>(response: Response): Promise<T> {
  const body = await parseResponseBody(response);

  if (!response.ok) {
    const message =
      typeof body === "object" &&
      body !== null &&
      "message" in body &&
      typeof (body as { message?: unknown }).message === "string"
        ? (body as { message: string }).message
        : typeof body === "string" && body.length > 0
          ? body
          : `HTTP Error: ${response.status}`;

    throw new HttpClientError(message, response.status, body);
  }

  return body as T;
}

export const httpClient: HttpClient = {
  async get<T>(endpoint: string, config?: RequestInit): Promise<T> {
    const baseUrl = getBaseUrlOrThrow();
    const response = await fetch(`${baseUrl}${endpoint}`, {
      ...config,
      method: "GET",
      headers: { "Content-Type": "application/json", ...config?.headers },
    });

    return handleResponse<T>(response);
  },

  async post<T>(endpoint: string, body: unknown, config?: RequestInit): Promise<T> {
    const baseUrl = getBaseUrlOrThrow();
    const response = await fetch(`${baseUrl}${endpoint}`, {
      ...config,
      method: "POST",
      headers: { "Content-Type": "application/json", ...config?.headers },
      body: JSON.stringify(body),
    });

    return handleResponse<T>(response);
  },
};
