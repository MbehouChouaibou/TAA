// src/context/loading/loadingBarRef.ts
import type { LoadingBarContextValue } from "@/types/ui/loading-bar";

let loadingBarRef: LoadingBarContextValue | null = null;

export function setLoadingBarRef(value: LoadingBarContextValue | null) {
  loadingBarRef = value;
}

export function getLoadingBarRef() {
  return loadingBarRef;
}
