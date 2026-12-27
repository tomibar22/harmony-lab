/** Ten minutes a day: five questions for the ear, one rhythm to tap, one progression to play.
 *  The day chooses, so that nobody has to; the same day always chooses the same. */

import { BOOKS, bookOf, keyOfUnit, unitHref } from "./books";
import { Question, dice, draw } from "./ear/pool";
import { anyProgress, save, touch, unitState } from "./progress";
import type { DrumItem, RhWorkbook } from "./rhythm/workbook/tasks";
import type { FeelId, Hush } from "./tools/band/groove";
import { readChart, round } from "./tools/solo/chart";
import { ROADS, Road } from "./tools/solo/roads";

export const PARTS = ["ear", "beat", "keys"] as const;
export type Part = (typeof PARTS)[number];
export const PART_HE: Record<Part, string> = { ear: "שמיעה", beat: "מקצב", keys: "מהלך" };

/** Days since a certain Monday, by the clock of whoever is looking. */
export const dayOf = (d = new Date()) => Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5) - 19723;

/* ---------------- what was done ---------------- */

const STORE = "hl-daily";
type Days = Record<string, Part[]>;
const days = (): Days => {
  try {
    return (JSON.parse(localStorage.getItem(STORE) ?? "null") as Days | null) ?? {};
  } catch {
    return {};
  }
};
export const doneOn = (day: number): Part[] => days()[day] ?? [];
export function mark(day: number, part: Part) {
  const all = days();
  if (all[day]?.includes(part)) return;
  all[day] = [...(all[day] ?? []), part];
  save(STORE, Object.fromEntries(Object.entries(all).filter(([d]) => Number(d) > day - 90)));
  touch();
}

/* ---------------- what the day brings ---------------- */

const reached = (key: string) => unitState(key).opened;
const early = (key: string) => BOOKS.some((b) => b.units.slice(0, 3).some((u) => keyOfUnit(b, u) === key));

export async function earOf(day: number, n = 5): Promise<Question[]> {
  const books = BOOKS.map((b) => b.id);
  const own = anyProgress() ? await draw(n, { books, only: reached, rand: dice(day) }) : [];
  return own.length === n ? own : draw(n, { books, only: early, rand: dice(day) });
}

export type DayBeat = { item: DrumItem; href: string; unit: string; num: number };
const RHYTHMS = import.meta.glob<Record<string, RhWorkbook>>("./rhythm/unit*/wb*data.ts");
export async function beatOfDay(day: number): Promise<DayBeat> {
  const book = bookOf("rhythm");
  const known = book.units.filter((u) => reached(keyOfUnit(book, u)));
  const from = known.length >= 3 ? known : book.units.slice(0, 6);
  // walk through the units, and through the tasks of each
  for (let k = day; ; k++) {
    const unit = from[k % from.length];
    const [data] = Object.values(await RHYTHMS[`./rhythm/unit${unit.id}/wb${unit.id}data.ts`]());
    const all = data.exercises.flatMap((e) => e.items.flatMap((item, i) => (item.kind === "drum" ? [{ item, href: `${unitHref(book, unit)}/workbook?x=${e.id}.${i + 1}`, unit: unit.title, num: unit.num }] : [])));
    if (all.length) return all[Math.floor(k / from.length) % all.length];
  }
}

export type DayKeys = { road: Road; home: Road["home"]; feel: FeelId; hush: Hush };
const FEEL: FeelId[] = ["swing", "bossa", "two", "swing", "waltz", "salsa", "ballad"];
/** Short progressions, each day a fourth higher; every third day the band falls silent for two bars out of eight. */
export function keysOf(day: number): DayKeys {
  const short = ROADS.filter((r) => readChart(r.text, r.home).bars.length <= 12 && !r.tune);
  const road = short[day % short.length];
  return { road, home: round(road.home)[day % 12], feel: FEEL[day % 7], hush: day % 3 ? "none" : "two" };
}
