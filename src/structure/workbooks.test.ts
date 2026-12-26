/// <reference types="vite/client" />
import { describe, expect, it } from "vitest";
import { all, isMusic as anyLines, print, strings, testExample, testItem, testQuestions } from "../twentieth/bookTests";
import type { Example } from "../twentieth/lesson";
import type { Music } from "../twentieth/engine/music";
import { OPS, Seed, Tune, chordAt, graft, grown, missing, planted, wayTo } from "./engine/grow";
import { Layered, depthOf, doubts, layer, layerSeq, notesOf, plain, surfaceOf } from "./engine/layers";
import registry from "./registry.ts?raw";
import { OwnItem, StItem, StWorkbook, asChoice, asLabel, isOwn, peelAnswer } from "./workbook/tasks";

/* Every picture of this book is proved here: each note has a reason that its neighbours
 * confirm, the skeleton goes down by step, the numerals agree with the notes. */

const files = import.meta.glob<Record<string, unknown>>("./unit*/wb*data.ts", { eager: true });
const lessons = import.meta.glob<string>("./unit*/Unit*.tsx", { eager: true, query: "?raw", import: "default" });
const texts = import.meta.glob<Record<string, unknown>>("./unit*/examples.ts", { eager: true });
const books = Object.values(files).flatMap((m) => Object.values(m).filter((x): x is StWorkbook => typeof x === "object" && x !== null && "exercises" in x));

/** the depths of the voices are kept by voice as well, and are not music */
const isMusic = (x: object): x is Music => anyLines(x) && /[A-G][#b]*\d/.test(print(x));
const bare = <T extends object>(x: T): T => ({ ...x, deep: undefined, not: undefined });
const NOT_TEXT = new Set(["deep", "roots", "tonic", "ends", "voice"]);
const words = (x: unknown): string[] => strings(x === null || typeof x !== "object" ? x : JSON.parse(JSON.stringify(x, (k, v) => (NOT_TEXT.has(k) ? undefined : v))));
const isLayered = (x: object): x is Layered => "deep" in x && isMusic(x);
const isSeed = (x: object): x is Seed => isMusic(x) && "roots" in x && !("deep" in x);

function layered(x: Layered, name: string) {
  expect(doubts(x), name).toEqual([]);
  testExample(name, bare({ ...surfaceOf(x), label: "", note: "" }));
  const deepest = depthOf(x);
  for (let k = 0; k < deepest; k++) {
    // every layer is thinner than the one above it, and can be heard
    expect(layer(x, k).length, name).toBeLessThan(layer(x, k + 1).length);
    expect(layerSeq(x, k).every((e) => e.dur > 0), name).toBe(true);
  }
}
function seedling(x: Seed, name: string) {
  const start = planted(x);
  expect(doubts(grown(x, start)), name).toEqual([]);
  for (const n of start.slice(0, -1)) expect(chordAt(x, n.t).size, `${name}: no chord at ${n.t}`).toBeGreaterThan(2);
  const grafts = start.flatMap((_, i) => OPS.map((op) => graft(x, start, i, op)).filter((t): t is Tune => !!t));
  expect(grafts.length, name).toBeGreaterThan(3);
  for (const t of grafts) expect(doubts(grown(x, t)), name).toEqual([]);
}

it("finds the workbooks", () => expect(books.length).toBeGreaterThan(0));
testQuestions(lessons);

describe.each(Object.entries(texts))("%s", (file, m) => {
  const found = Object.entries(m).flatMap(([name, v]) => (Array.isArray(v) ? v.map((x, i) => [`${file} ${name} ${i + 1}`, x as object] as const) : []));
  it("holds what can be played, and says only true things about it", () => {
    for (const [name, x] of found) {
      if (isLayered(x)) layered(x, name);
      else if (isSeed(x)) seedling(x, name);
      else if (isMusic(x)) testExample(name, x as Example);
    }
  });
  it("speaks the house language", () => {
    for (const s of words(m)) expect(s).not.toMatch(/\u0302|מושלמ|מושלם|—|`/);
  });
});

function testOwn(name: string, item: OwnItem) {
  if (item.kind === "grow") {
    seedling(item.seed, name);
    expect(missing(item.seed, planted(item.seed), item.need).length).toBeGreaterThan(0);
    const way = wayTo(item.seed, item.need);
    expect(way, "cannot be done").not.toBeNull();
    expect(missing(item.seed, way!.tune, item.need)).toEqual([]);
    return;
  }
  layered(item, name);
  if (item.kind === "peel") {
    const a = peelAnswer(item);
    const n = notesOf(item).filter((x) => x.voice === (item.voice ?? "s")).length;
    expect(a.length).toBeGreaterThan(0);
    expect(a.length).toBeLessThan(n);
    for (const x of [...a, ...(item.free ?? [])]) expect(x).toBeLessThan(n);
    for (const x of item.free ?? []) expect(a).not.toContain(x);
  }
  if (item.kind === "name") {
    const l = asLabel(item);
    if (typeof l.ask !== "object" || !("given" in l.ask)) throw new Error();
    expect(l.ask.given.filter(Boolean).length).toBe(item.at.length);
    expect(l.palette.length).toBeGreaterThan(1);
    testItem(name, bare(l));
  }
  if (item.kind === "skel") {
    const c = asChoice(item);
    const shown = c.scores!.map(print);
    expect(new Set(shown).size).toBe(shown.length);
    expect(shown[item.answer]).toBe(print(plain(item, item.depth ?? 0)));
    for (const m of c.scores!) testExample(name, { ...(m as Music), label: "", note: "" });
    expect(c.options[c.answer]).toBeDefined();
  }
  if (item.kind === "read") {
    expect(item.options[item.answer]).toBeDefined();
    expect(new Set(item.options).size).toBe(item.options.length);
    if (item.depth !== undefined) expect(item.depth).toBeLessThanOrEqual(depthOf(item));
  }
}

describe.each(books.map((b) => [b.unit, b] as const))("Structure workbook %i", (unit, book) => {
  const id = String(unit).padStart(2, "0");
  const items = book.exercises.flatMap((e) => e.items.map((item, i) => [`${e.id} ${i + 1}`, item] as [string, StItem]));

  it("has the shape of a workbook", () => {
    const n = book.exercises.length;
    expect(n).toBeGreaterThanOrEqual(5);
    expect(n).toBeLessThanOrEqual(8);
    expect(book.exercises[n - 1].items.map((i) => i.kind)).toEqual(["open"]);
    expect(new Set(book.exercises.map((e) => e.id)).size).toBe(n);
    const kinds = new Set<string>(items.map(([, i]) => i.kind));
    // one listens, peels and makes something in every workbook
    expect(kinds).toContain("peel");
    expect(items.some(([, i]) => i.kind === "ear" || (i.kind === "skel" && !i.seen))).toBe(true);
    expect(kinds.has("grow") || kinds.has("write")).toBe(true);
    for (const e of book.exercises) if (e.items.some((i) => i.kind === "hunt")) expect(e.items.some((i) => i.kind === "hunt" && i.plant), e.id).toBe(true);
  });
  it("is registered and linked from its lesson", () => {
    expect(registry).toContain(`./unit${id}/Workbook${id}`);
    expect(lessons[`./unit${id}/Unit${id}.tsx`]).toContain(`unitId="${id}"`);
  });
  it("asks about music that was not already seen in the lesson", () => {
    const seen = new Set(all(texts[`./unit${id}/examples.ts`]).filter(isMusic).map(print));
    for (const [name, item] of items) if (item.kind !== "open") for (const m of all(item).filter(isMusic)) expect(seen.has(print(m)), `${name}: ${print(m)}`).toBe(false);
  });
  it("speaks the house language", () => {
    for (const s of words(book)) expect(s).not.toMatch(/\u0302|מושלמ|מושלם|—|`/);
  });
  it.each(items)("%s", (name, item) => (isOwn(item) ? testOwn(name, item) : testItem(name, item)));
});
