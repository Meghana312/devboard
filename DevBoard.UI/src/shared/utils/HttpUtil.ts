// HTTP utility for handling all API requests
import { ApiError } from "../defs/SharedTypes";

interface RequestConfig {
    endpoint: string;
    method: "GET" | "POST" | "PUT" | "DELETE" | "PATCH";
    body?: unknown;
    requiresAuth?: boolean;
}

const API_BASE_URL =
    ((import.meta as any).env.VITE_API_URL as string) ||
    "https://localhost:7098/api";

class HttpUtility {
    /**
     * Execute HTTP request with proper headers and error handling
     */
    async request<T>(config: RequestConfig): Promise<T> {
        const { endpoint, method, body, requiresAuth = true } = config;

        const headers: HeadersInit = {
            "Content-Type": "application/json",
        };

        // Inject JWT token if auth is required
        if (requiresAuth) {
            const token = localStorage.getItem("token");
            if (token) {
                headers["Authorization"] = `Bearer ${token}`;
            }
        }

        const url = `${API_BASE_URL}${endpoint}`;

        try {
            const response = await fetch(url, {
                method,
                headers,
                body: body ? JSON.stringify(body) : undefined,
            });

            // Handle non-200 responses
            if (!response.ok) {
                const errorText = await response.text().catch(() => '');
                let errorMessage = `HTTP ${response.status}: ${response.statusText}`;
                try {
                    const errorData = JSON.parse(errorText);
                    errorMessage = errorData.message || errorMessage;
                } catch {
                    if (errorText) errorMessage = errorText;
                }
                const error = new Error(errorMessage);
                (error as any).status = response.status;
                throw error;
            }

            const text = await response.text();
            try {
                return text ? JSON.parse(text) : (undefined as T);
            } catch {
                return undefined as T;
            }
        } catch (error) {
            console.error(`API Error [${method} ${url}]:`, error);
            const apiError: ApiError = {
                message:
                    error instanceof Error ? error.message : "Unknown error occurred",
                status: (error as any).status || 0,
            };
            throw apiError;
        }
    }

    /**
     * GET request
     */
    async get<T>(endpoint: string, requiresAuth = true): Promise<T> {
        return this.request<T>({ endpoint, method: "GET", requiresAuth });
    }

    /**
     * POST request
     */
    async post<T>(
        endpoint: string,
        body: unknown,
        requiresAuth = true,
    ): Promise<T> {
        return this.request<T>({ endpoint, method: "POST", body, requiresAuth });
    }

    /**
     * PUT request
     */
    async put<T>(
        endpoint: string,
        body: unknown,
        requiresAuth = true,
    ): Promise<T> {
        return this.request<T>({ endpoint, method: "PUT", body, requiresAuth });
    }

    /**
     * DELETE request
     */
    async delete<T>(endpoint: string, requiresAuth = true): Promise<T> {
        return this.request<T>({ endpoint, method: "DELETE", requiresAuth });
    }

    /**
     * PATCH request
     */
    async patch<T>(
        endpoint: string,
        body: unknown,
        requiresAuth = true,
    ): Promise<T> {
        return this.request<T>({ endpoint, method: "PATCH", body, requiresAuth });
    }
}

export const httpUtil = new HttpUtility();
