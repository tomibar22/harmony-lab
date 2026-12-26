import type { BookId } from "../books";
import { save, touch } from "../progress";

/** first answers of every book: how many were right, out of how many */
export type EarScore = Partial<Record<BookId, [number, number]>>;
const STORE = "hl-ear";
export const earScore = (): EarScore => {
  try {
    return (JSON.parse(localStorage.getItem(STORE) ?? "null") as EarScore) ?? {};
  } catch {
    return {};
  }
};
export function logEar(book: BookId, ok: boolean) {
  const all = earScore();
  const [r, n] = all[book] ?? [0, 0];
  // the past fades: what counts is about the last forty answers
  const k = n >= 40 ? 39 / 40 : 1;
  all[book] = [r * k + (ok ? 1 : 0), n * k + 1];
  save(STORE, all);
  touch();
}
