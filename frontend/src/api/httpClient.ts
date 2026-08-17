const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "";

export class HttpClientError extends Error {
  public status: number;
  public details?: any;
  constructor(status: number, message: string, details?: any) {
    super(message);
    this.name = "HttpClientError";
    this.status = status;
    this.details = details;
  }
}

async function fetchApi<T>(
  endpoint: string,
  options: { method?: string; headers?: HeadersInit; body?: any } = {},
): Promise<T> {
  const token = localStorage.getItem("token");
  const headers = new Headers({ "Content-Type": "application/json" });
  if (token) headers.set("Authorization", `Bearer ${token}`);

  let response: Response;
  try {
    response = await fetch(`${API_BASE_URL}${endpoint}`, {
      method: options.method ?? "GET",
      headers,
      body: options.body ? JSON.stringify(options.body) : undefined,
    });
  } catch (error) {
    throw new HttpClientError(0, "Network error", error);
  }

  if (response.status === 204) return undefined as unknown as T;

  if (!response.ok) {
    let errorMessage = "An error occurred";
    try {
      const errorData = await response.json();
      errorMessage = errorData.message || errorData.error || errorMessage;
    } catch {}
    throw new HttpClientError(response.status, errorMessage);
  }

  return response.json();
}

export const httpClient = {
  get: <T>(endpoint: string) => fetchApi<T>(endpoint, { method: "GET" }),
  post: <T>(endpoint: string, data: any) =>
    fetchApi<T>(endpoint, { method: "POST", body: data }),
  put: <T>(endpoint: string, data: any) =>
    fetchApi<T>(endpoint, { method: "PUT", body: data }),
  delete: <T>(endpoint: string) => fetchApi<T>(endpoint, { method: "DELETE" }),
};
