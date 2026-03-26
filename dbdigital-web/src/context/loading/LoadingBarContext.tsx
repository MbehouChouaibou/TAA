"use client";

import * as React from "react";
import type { LoadingBarContextValue } from "@/types/loading";

const LoadingBarContext = React.createContext<
  LoadingBarContextValue | undefined
>(undefined);

const clampProgress = (value: number) =>
  Math.min(100, Math.max(0, value));

export const LoadingBarProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [progress, setProgressValue] = React.useState(0);
  const [isActive, setIsActive] = React.useState(false);
  const hideTimer = React.useRef<ReturnType<typeof setTimeout> | null>(
    null
  );

  const clearHideTimer = React.useCallback(() => {
    if (hideTimer.current) {
      clearTimeout(hideTimer.current);
      hideTimer.current = null;
    }
  }, []);

  const start = React.useCallback(() => {
    clearHideTimer();
    setIsActive(true);
    setProgressValue((current) =>
      current > 0 && current < 90 ? current : 15
    );
  }, [clearHideTimer]);

  const setProgress = React.useCallback(
    (value: number) => {
      clearHideTimer();
      setIsActive(true);
      setProgressValue(clampProgress(value));
    },
    [clearHideTimer]
  );

  const finish = React.useCallback(() => {
    clearHideTimer();
    setProgressValue(100);
    hideTimer.current = setTimeout(() => {
      setIsActive(false);
      setProgressValue(0);
    }, 400);
  }, [clearHideTimer]);

  React.useEffect(() => {
    if (!isActive) return;
    const interval = setInterval(() => {
      setProgressValue((current) =>
        current < 90 ? current + 4 : current
      );
    }, 500);

    return () => clearInterval(interval);
  }, [isActive]);

  const run = React.useCallback(
    async <T,>(action: () => Promise<T>) => {
      start();
      try {
        const result = await action();
        finish();
        return result;
      } catch (error) {
        finish();
        throw error;
      }
    },
    [finish, start]
  );

  const value = React.useMemo(
    () => ({
      progress,
      isActive,
      start,
      setProgress,
      finish,
      run,
    }),
    [progress, isActive, start, setProgress, finish, run]
  );

  return (
    <LoadingBarContext.Provider value={value}>
      {children}
    </LoadingBarContext.Provider>
  );
};

export const useLoadingBar = () => {
  const context = React.useContext(LoadingBarContext);
  if (!context) {
    throw new Error(
      "useLoadingBar must be used within a LoadingBarProvider"
    );
  }
  return context;
};
