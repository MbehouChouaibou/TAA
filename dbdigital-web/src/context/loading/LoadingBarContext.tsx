// src/context/loading/LoadingBarContext.tsx
"use client";

import * as React from "react";
import type { LoadingBarContextValue } from "@/types/ui/loading-bar";
import { setLoadingBarRef } from "@/context/loading/loadingBarRef";

const LoadingBarContext = React.createContext<
  LoadingBarContextValue | undefined
>(undefined);

const clamp = (value: number) => Math.min(100, Math.max(0, value));

export const LoadingBarProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [progress, setProgress] = React.useState(0);
  const [isActive, setIsActive] = React.useState(false);

  const timerRef = React.useRef<NodeJS.Timeout | null>(null);
  const activeCountRef = React.useRef(0);

  const clearTimer = React.useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const start = React.useCallback(() => {
    clearTimer();
    activeCountRef.current += 1;
    setIsActive(true);
    setProgress((prev) => {
      if (prev > 0 && prev < 80) return prev;
      return 10;
    });
  }, [clearTimer]);

  const setProgressValue = React.useCallback((value: number) => {
    clearTimer();
    activeCountRef.current = Math.max(activeCountRef.current, 1);
    setIsActive(true);
    setProgress(clamp(value));
  }, [clearTimer]);

  const finish = React.useCallback(() => {
    activeCountRef.current = Math.max(0, activeCountRef.current - 1);

    if (activeCountRef.current > 0) {
      setProgress((prev) => (prev < 92 ? 92 : prev));
      return;
    }

    clearTimer();
    setProgress(100);
    timerRef.current = setTimeout(() => {
      setIsActive(false);
      setProgress(0);
    }, 300);
  }, [clearTimer]);

  React.useEffect(() => {
    if (!isActive) return;

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 90) return prev;
        return prev + Math.random() * 5;
      });
    }, 400);

    return () => clearInterval(interval);
  }, [isActive]);

  const run = React.useCallback(
    async <T,>(fn: () => Promise<T>) => {
      start();
      try {
        const result = await fn();
        finish();
        return result;
      } catch (error) {
        finish();
        throw error;
      }
    },
    [start, finish]
  );

  const value = React.useMemo<LoadingBarContextValue>(
    () => ({
      progress,
      isActive,
      start,
      setProgress: setProgressValue,
      finish,
      run,
    }),
    [progress, isActive, start, setProgressValue, finish, run]
  );

  React.useEffect(() => {
    setLoadingBarRef(value);
    return () => setLoadingBarRef(null);
  }, [value]);

  return (
    <LoadingBarContext.Provider value={value}>
      {children}
    </LoadingBarContext.Provider>
  );
};

export const useLoadingBar = () => {
  const ctx = React.useContext(LoadingBarContext);
  if (!ctx) {
    throw new Error("useLoadingBar must be used within LoadingBarProvider");
  }
  return ctx;
};
