"use client";

export function createIncrementAction() {
  return { type: "INCREMENT" as const };
}

export function createDecrementAction() {
  return { type: "DECREMENT" as const };
}

export function createResetAction() {
  return { type: "RESET" as const };
}

export type CounterAction = ReturnType<typeof createIncrementAction> | ReturnType<typeof createDecrementAction> | ReturnType<typeof createResetAction>;
