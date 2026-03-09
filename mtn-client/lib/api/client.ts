import axios from "axios";
import { API_BASE_URL } from "@/lib/config";
import { clearAccessToken, clearUserIdentity, getAccessToken } from "@/lib/storage";

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
  },
});

apiClient.interceptors.request.use((config) => {
  const token = getAccessToken();

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

// Handle 401 responses globally - redirect to login
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (axios.isAxiosError(error) && error.response?.status === 401) {
      clearAccessToken();
      clearUserIdentity();
      
      // Redirect to login (only in browser)
      if (typeof window !== "undefined") {
        window.location.href = "/login";
      }
    }
    return Promise.reject(error);
  }
);

type ApiErrorResponse = {
  status?: number;
  error?: string;
  message?: string;
  path?: string;
  timestamp?: string;
};

export function getErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    // Network error (no response from server)
    if (error.code === "ERR_NETWORK") {
      return "Unable to connect to server. Please check your connection.";
    }

    // Timeout
    if (error.code === "ECONNABORTED") {
      return "Request timed out. Please try again.";
    }

    // Server responded with error
    const data = error.response?.data as ApiErrorResponse | undefined;
    
    if (data?.message) {
      return data.message;
    }

    // Fallback based on status code
    const status = error.response?.status;
    if (status) {
      switch (status) {
        case 400:
          return "Invalid request. Please check your input.";
        case 401:
          return "Session expired. Please login again.";
        case 403:
          return "You don't have permission to perform this action.";
        case 404:
          return "The requested resource was not found.";
        case 500:
          return "Server error. Please try again later.";
        default:
          return `Request failed (${status})`;
      }
    }

    return error.message || "Unexpected API error";
  }

  if (error instanceof Error) {
    return error.message;
  }

  return "Unexpected error occurred";
}
