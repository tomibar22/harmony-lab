/** Every question of the workbooks that is answered by listening alone, drawn from all the books.
 *  A new workbook joins by itself: its data file is found by its name. */

import { BOOKS, Book, BookId, Unit, keyOfUnit, unitHref } from "../books";
import type { EarItem as HarmonyEar, DuoEarItem, FigEarItem } from "../workbook/tasks";
import type { LineEarItem } from "../counterpoint/workbook/lineLogic";
import type { EarItem as PieceEarItem } from "../counterpoint/workbook/pieceLogic";
import type { EarItem as MusicEar } from "../twentieth/workbook/tasks";
import type { WhichItem } from "../rhythm/workbook/tasks";
import type { SkelItem } from "../structure/workbook/tasks";
import type { HearItem } from "../orchestra/workbook/tasks";

export type Heard = HarmonyEar | DuoEarItem | FigEarItem | LineEarItem | PieceEarItem | MusicEar | WhichItem | SkelItem | HearItem;
export type Question = { book: Book; unit: Unit; key: string; ex: string; /** what the exercise says before its questions */ intro: string; item: number; data: Heard; /** opens the same exercise in its workbook */ href: string };

type Data = { unit: number; exercises: { id: string; instructions: string; items: { kind: string; prompt?: string }[] }[] };
const FILES = import.meta.glob<Record<string, unknown>>("../*/unit*/wb*data.ts");
const DIR: Record<BookId, string> = { harmony: "units", counterpoint: "counterpoint", structure: "structure", twentieth: "twentieth", bartok: "bartok", jazz: "jazz", rhythm: "rhythm", orchestra: "orchestra" };
const fileOf = (b: Book, u: Unit) => `../${DIR[b.id]}/unit${u.id}/wb${u.id}data.ts`;

const EAR = new Set(["ear", "duo-ear", "fig-ear", "line-ear", "which", "skel", "hear"]);
const byEar = (x: { kind: string; shown?: true; seen?: true }) => EAR.has(x.kind) && !x.shown && !x.seen;
/** a question that leans on the one before it says nothing alone */
const LEANS = /^(הפעם|והפעם|ועכשיו|גם כאן|ומה|ומעל|ואיך|ואיזה|ובמינור|ובמנגינה|וכאן|ושוב|עוד) ?/;
const isData = (x: unknown): x is Data => typeof x === "object" && x !== null && Array.isArray((x as Data).exercises);

/** the units that have a workbook of data; the first ones of harmony are written by hand */
export const unitsWithEar = (b: Book) => b.units.filter((u) => u.ready && fileOf(b, u) in FILES);

export async function questionsOf(book: Book, unit: Unit): Promise<Question[]> {
  const load = FILES[fileOf(book, unit)];
  const data = load && Object.values(await load()).find(isData);
  if (!data) return [];
  const key = keyOfUnit(book, unit);
  return data.exercises.flatMap((e) =>
    e.items.flatMap((x, i): Question[] => (byEar(x) && !LEANS.test(x.prompt ?? "") ? [{ book, unit, key, ex: e.id, intro: e.instructions, item: i, data: x as Heard, href: `${unitHref(book, unit)}/workbook?x=${e.id}.${i + 1}` }] : [])),
  );
}

/** Numbers that come out the same for the same seed: the questions of one day are the same all day. */
export function dice(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const shuffled = <T,>(xs: T[], rand: () => number) => {
  const a = [...xs];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
};
const idOf = (q: Question) => `${q.key}|${q.ex}|${q.item}`;
const lately: string[] = [];

/** A round: the books take turns, and no unit asks twice while others wait. */
export async function draw(n: number, x: { books: BookId[]; /** which units may ask */ only?: (key: string) => boolean; rand?: () => number }): Promise<Question[]> {
  const rand = x.rand ?? Math.random;
  const decks = shuffled(BOOKS.filter((b) => x.books.includes(b.id)), rand)
    .map((b) => ({ b, units: shuffled(unitsWithEar(b).filter((u) => !x.only || x.only(keyOfUnit(b, u))), rand) }))
    .filter((d) => d.units.length);
  const out: Question[] = [];
  const taken = new Set<string>();
  for (let turn = 0, dry = 0; out.length < n && dry < decks.length * 60 && decks.length; turn++) {
    const d = decks[turn % decks.length];
    const u = d.units.shift()!;
    d.units.push(u);
    const all = (await questionsOf(d.b, u)).filter((q) => !taken.has(idOf(q)));
    const fresh = x.rand ? all : all.filter((q) => !lately.includes(idOf(q)));
    const from = fresh.length ? fresh : all;
    if (!from.length) { dry++; continue; }
    const q = from[Math.floor(rand() * from.length)];
    out.push(q);
    taken.add(idOf(q));
  }
  if (!x.rand) { lately.push(...out.map(idOf)); lately.splice(0, Math.max(0, lately.length - 120)); }
  return out;
}
