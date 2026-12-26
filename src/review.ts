/** Exercises that went wrong once come back: tomorrow, after three days, after a week, after three.
 *  One that goes well every time is let go. */

import { unitHref, unitOfKey } from "./books";
import { save, touch } from "./progress";

/** when it is due, and how many times in a row it went well */
type Card = { due: number; step: number };
const STORE = "hl-miss";
export const DAYS = [1, 3, 7, 21];

const read = (): Record<string, Card> => {
  try {
    return (JSON.parse(localStorage.getItem(STORE) ?? "null") as Record<string, Card>) ?? {};
  } catch {
    return {};
  }
};
const idOf = (key: string, ex: string, item: number) => `${key}|${ex}|${item}`;
/** the morning of the day that is n days ahead */
export const morning = (n: number, now = Date.now()) => {
  const d = new Date(now);
  d.setHours(4, 0, 0, 0);
  if (d.getTime() > now) d.setDate(d.getDate() - 1);
  d.setDate(d.getDate() + n);
  return d.getTime();
};

/** the card after a miss, and after it went well; null when it is let go */
export const missed = (now = Date.now()): Card => ({ due: now, step: 0 });
export function solved(c: Card, now = Date.now()): Card | null {
  if (c.due > now) return c;
  return c.step >= DAYS.length ? null : { due: morning(DAYS[c.step], now), step: c.step + 1 };
}

export function logMiss(key: string, ex: string, item: number) {
  const all = read();
  const old = all[idOf(key, ex, item)];
  if (old && old.step === 0) return;
  all[idOf(key, ex, item)] = missed();
  save(STORE, all);
  touch();
}
export function logRight(key: string, ex: string, item: number) {
  const all = read();
  const id = idOf(key, ex, item);
  if (!all[id]) return;
  const next = solved(all[id]);
  if (next === all[id]) return;
  if (next) all[id] = next;
  else delete all[id];
  save(STORE, all);
  touch();
}
export function forget(id: string) {
  const all = read();
  delete all[id];
  save(STORE, all);
  touch();
}

export type Waiting = { id: string; key: string; ex: string; item: number; due: number; href: string };
/** Everything that waits, the longest first. What belongs to no unit any more is left out. */
export function waiting(): Waiting[] {
  return Object.entries(read())
    .flatMap(([id, c]): Waiting[] => {
      const [key, ex, n] = id.split("|");
      const u = unitOfKey(key);
      return u && ex && /^\d+$/.test(n) ? [{ id, key, ex, item: Number(n), due: c.due, href: `${unitHref(u.book, u.unit)}/workbook?x=${ex}.${Number(n) + 1}&r=1` }] : [];
    })
    .sort((a, b) => a.due - b.due || a.key.localeCompare(b.key));
}
export const dueNow = (now = Date.now()) => waiting().filter((w) => w.due <= now);
