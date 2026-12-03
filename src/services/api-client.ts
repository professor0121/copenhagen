import axios, { AxiosError, type AxiosInstance } from "axios";
import { API_TIMEOUT_MS } from "@/lib/constants";

export interface ApiError {
  message: string;
  status?: number;
  code?: string;
}

function normalizeApiError(error: unknown): ApiError {
  if (axios.isAxiosError(error)) {
    const axiosErr = error as AxiosError<{ message?: string }>;
    return {
      message:
        axiosErr.response?.data?.message ??
        axiosErr.message ??
        "An unexpected network error occurred.",
      status: axiosErr.response?.status,
      code: axiosErr.code,
    };
  }

  if (error instanceof Error) {
    return { message: error.message };
  }

  return { message: "An unknown error occurred." };
}

export const apiClient: AxiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL || "",
  timeout: API_TIMEOUT_MS,
  headers: {
    "Content-Type": "application/json",
  },
});

apiClient.interceptors.request.use(
  (config) => config,
  (error: unknown) => Promise.reject(normalizeApiError(error))
);

apiClient.interceptors.response.use(
  (response) => response,
  (error: unknown) => Promise.reject(normalizeApiError(error))
);

