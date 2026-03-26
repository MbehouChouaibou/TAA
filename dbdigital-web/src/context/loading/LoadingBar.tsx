"use client";

import { cn } from "@/lib/utils";
import { useLoadingBar } from "@/context/loading/LoadingBarContext";
import type { LoadingBarProps } from "@/types/loading";

export const LoadingBar = ({ className }: LoadingBarProps) => {
  const { progress, isActive } = useLoadingBar();

  return (
    <div
      className={cn("relative h-1 w-full overflow-hidden", className)}
      aria-hidden={!isActive}
    >
      <div
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={isActive ? Math.round(progress) : 0}
        className={cn(
          "h-full bg-gradient-to-r from-primary via-sky-400 to-primary transition-all duration-300 ease-out",
          isActive ? "opacity-100" : "opacity-0"
        )}
        style={{ width: `${progress}%` }}
      />
    </div>
  );
};
