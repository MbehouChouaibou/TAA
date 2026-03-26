export type LoadingBarContextValue = {
  progress: number;
  isActive: boolean;
  start: () => void;
  setProgress: (value: number) => void;
  finish: () => void;
  run: <T>(action: () => Promise<T>) => Promise<T>;
};

export type LoadingBarProps = {
  className?: string;
};
