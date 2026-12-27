/** What was read and solved in every unit, kept in the browser. The solved exercises themselves are
 *  kept by the workbooks (hl-wb-<unit>); here is the rest, and the sum of it all. */

import { useSyncExternalStore } from "react";
import { BOOKS, Book, keyOfUnit } from "./books";
import { EN } from "./lang";

export type Log = {
  /** the last time it was open */
  at: number;
  /** the end of the lesson came into view */
  read?: 1;
  /** how many items every exercise of its workbook has, known once the workbook was opened */
  ex?: Record<string, number>;
};
type Logs = Record<string, Log>;
export type Last = { href: string; key: string; workbook: boolean; /** the section one was in */ sec?: string; secTitle?: string; /** its name is English */ en?: boolean };

const LOG = "hl-log";
const LAST = "hl-last";
const parse = <T,>(name: string, none: T): T => {
  try {
    return (JSON.parse(localStorage.getItem(name) ?? "null") as T) ?? none;
  } catch {
    return none;
  }
};
export const save = (name: string, value: unknown) => {
  try {
    localStorage.setItem(name, JSON.stringify(value));
  } catch {
    /* no room, or a private window */
  }
};

/* ---------------- telling the pages that something changed ---------------- */

let version = 0;
const ears = new Set<() => void>();
export function touch() {
  version += 1;
  ears.forEach((f) => f());
}
const listen = (f: () => void) => {
  ears.add(f);
  const other = (e: StorageEvent) => e.key?.startsWith("hl-") && touch();
  window.addEventListener("storage", other);
  return () => {
    ears.delete(f);
    window.removeEventListener("storage", other);
  };
};
/** Draws again when progress changes, here or in another tab. */
export const useProgressVersion = () => useSyncExternalStore(listen, () => version, () => 0);

/* ---------------- writing ---------------- */

export function logUnit(key: string, patch: Partial<Log> = {}) {
  const all = parse<Logs>(LOG, {});
  all[key] = { ...all[key], ...patch, at: Date.now() };
  save(LOG, all);
  touch();
}
export function logCount(key: string, ex: string, count: number) {
  const all = parse<Logs>(LOG, {});
  if (all[key]?.ex?.[ex] === count) return;
  all[key] = { ...all[key], at: all[key]?.at ?? Date.now(), ex: { ...all[key]?.ex, [ex]: count } };
  save(LOG, all);
  touch();
}
export const setLast = (last: Last) => save(LAST, { ...last, en: EN });
/** The name of the section is left out when it was kept in the other language. */
export const getLast = () => {
  const last = parse<Last | null>(LAST, null);
  return last && !!last.en !== EN ? { ...last, secTitle: undefined } : last;
};

/* ---------------- reading ---------------- */

export type Solved = Record<string, boolean[]>;
export const solvedIn = (key: string) => parse<Solved>(`hl-wb-${key}`, {});

export type UnitState = { opened: boolean; read: boolean; solved: number; /** 0 when it is not known yet */ total: number; done: boolean };
export function unitState(key: string): UnitState {
  const log = parse<Logs>(LOG, {})[key] as Log | undefined;
  const solved = Object.values(solvedIn(key)).reduce((n, a) => n + a.filter(Boolean).length, 0);
  const total = Object.values(log?.ex ?? {}).reduce((a, b) => a + b, 0);
  return { opened: !!log || solved > 0, read: !!log?.read, solved, total, done: total > 0 && solved >= total };
}
export type BookState = { opened: number; read: number; solved: number; units: number };
export function bookState(b: Book): BookState {
  const all = b.units.filter((u) => u.ready).map((u) => unitState(keyOfUnit(b, u)));
  return { units: all.length, opened: all.filter((s) => s.opened).length, read: all.filter((s) => s.read || s.done).length, solved: all.reduce((n, s) => n + s.solved, 0) };
}
export const anyProgress = () => BOOKS.some((b) => bookState(b).opened > 0);
