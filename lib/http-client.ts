export interface HttpClient {
    get<T>(endpoint: string, config?: RequestInit): Promise<T>;
    post<T>(endpoint: string, body: unknown, config?: RequestInit): Promise<T>;
}

const BASE_URL = process.env.API_BASE_URL;

export const httpClient: HttpClient = {
    async get<T>(endpoint: string, config?: RequestInit): Promise<T> {
        const response = await fetch(`${BASE_URL}${endpoint}`, {
            ...config,
            method: 'GET',
            headers: { 'Content-Type': 'application/json', ...config?.headers },
        });
        return handleResponse<T>(response);
    },

    async post<T>(endpoint: string, body: unknown, config?: RequestInit): Promise<T> {
        const response = await fetch(`${BASE_URL}${endpoint}`, {
            ...config,
            method: 'POST',
            headers: { 'Content-Type': 'application/json', ...config?.headers },
            body: JSON.stringify(body),
        });
        return handleResponse<T>(response);
    },
};

async function handleResponse<T>(response: Response): Promise<T> {
    if (!response.ok) {
        const error = await response.json().catch(() => ({ message: 'Erro desconhecido' }));
        throw new Error(error.message || `HTTP Error: ${response.status}`);
    }
    return response.json();
}