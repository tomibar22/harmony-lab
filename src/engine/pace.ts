import { useSyncExternalStore } from "react";

/** How fast the examples of the lessons play, and whether they go round. One choice for all of
 *  them, as long as the app is open: whoever slows one example down wants the next one slow too. */
export type Pace = { rate: number; loop: boolean };
export const RATES = [1, 0.8, 0.6, 0.45];

let now: Pace = { rate: 1, loop: false };
const listeners = new Set<() => void>();
export const paceNow = () => now;
export function setPace(next: Partial<Pace>) {
  now = { ...now, ...next };
  listeners.forEach((f) => f());
}
export const usePace = () => useSyncExternalStore((f) => (listeners.add(f), () => listeners.delete(f)), paceNow, paceNow);
