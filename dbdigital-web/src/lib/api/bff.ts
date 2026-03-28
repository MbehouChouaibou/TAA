// src/lib/api/bff.ts
"use client";

import axios, { AxiosError, AxiosInstance } from "axios";
import { getLoadingBarRef } from "@/context/loading/loadingBarRef";

type ErrorData = {
  error?: string;
  message?: string;
};

const extractErrorMessage = (data: unknown): string | undefined => {
  if (typeof data === "object" && data !== null) {
    const typed = data as ErrorData;
    if (typed.error) return typed.error;
    if (typed.message) return typed.message;
  }
  return undefined;
};

// 🔥 Create instance
const api: AxiosInstance = axios.create({
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

// 🔥 Track concurrent requests
let activeRequests = 0;

const startLoading = () => {
  activeRequests++;
  getLoadingBarRef()?.start();
};

const stopLoading = () => {
  activeRequests = Math.max(0, activeRequests - 1);
  if (activeRequests === 0) {
    getLoadingBarRef()?.finish();
  }
};

// 🔥 REQUEST INTERCEPTOR
api.interceptors.request.use(
  (config) => {
    startLoading();
    return config;
  },
  (error) => {
    stopLoading();
    return Promise.reject(error);
  }
);

// 🔥 RESPONSE INTERCEPTOR
api.interceptors.response.use(
  (response) => {
    stopLoading();
    return response;
  },
  (error: AxiosError<unknown>) => {
    stopLoading();

    // 🔥 Normalize error message
    const message =
      extractErrorMessage(error.response?.data) ||
      error.message ||
      "Something went wrong";

    return Promise.reject(new Error(message));
  }
);

// ✅ EXPORT (named, matches your usage)
export { api };
