"use client";

import { cn } from "@/lib/utils";
import { useLoadingBar } from "@/context/loading/LoadingBarContext";
import type { LoadingBarProps } from "@/types/ui/loading-bar";

export const LoadingBar = ({ className }: LoadingBarProps) => {
  const { progress, isActive } = useLoadingBar();

  return (
    <div
      className={cn(
        "fixed top-0 left-0 w-full h-1 z-50 pointer-events-none",
        className
      )}
      aria-hidden={!isActive}
    >
      <div
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={isActive ? Math.round(progress) : 0}
        className={cn(
          "h-full transition-all duration-300 ease-out",
          "bg-linear-to-r from-primary via-sky-400 to-primary",
          isActive ? "opacity-100" : "opacity-0"
        )}
        style={{
          width: `${progress}%`,
        }}
      />
    </div>
  );
};
