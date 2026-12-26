import { describe, expect, it } from "vitest";
import { midiOf } from "../workbook/pitch";
import type { Chord, Example } from "./lesson";
import { shownSymbols } from "./engine/changes";
import { Music, readMusic } from "./engine/music";
import { checkMusic } from "./engine/rules";
import { TcItem, TcWorkbook, checkKeys, checkWritten, fixOf, keysNotes, labelAnswer, scoresOf, startOf, tapAnswer } from "./workbook/tasks";

/* Every example and every exercise of a book is proved here: what a text says
 * of its music is checked against the music, a model solution passes without a
 * remark, and a hunt breaks exactly the rule it says it breaks. The book gives
 * its own files, so that every book stays apart from the others. */

export const isMusic = (x: object): x is Music => ["s", "a", "t", "b"].some((k) => typeof (x as Record<string, unknown>)[k] === "string");
export const all = (x: unknown): object[] => (!x || typeof x !== "object" ? [] : [x, ...Object.values(x).flatMap(all)]);
export const print = (m: Music) => ["s", "a", "t", "b"].map((k) => (m as Record<string, string>)[k] ?? "").join(" / ");
const DATA = new Set(["s", "a", "t", "b", "rn", "dyn", "kind", "id", "rule", "given", "model", "notes", "tonic", "scale", "range", "credit", "changes", "to", "tones"]);
export const strings = (x: unknown): string[] => (typeof x === "string" ? [x] : x && typeof x === "object" ? Object.entries(x).flatMap(([k, v]) => (DATA.has(k) ? [] : strings(v))) : []);

/** Every bar is as long as its meter says, in every voice. */
function sound(m: Music, name: string) {
  const r = readMusic(m);
  for (const b of r.allBars) expect(b, name).toEqual(r.allBars[0]);
  if (m.meter || m.meters) {
    const full = (i: number) => { const [n, d] = m.meters?.[i] ?? m.meter!; return (n * 4) / d; };
    const bars = r.allBars[0];
    bars.forEach((b, i) => (i === 0 || i === bars.length - 1 ? expect(b, `${name}, bar ${i + 1}`).toBeLessThanOrEqual(full(i) + 1e-6) : expect(b, `${name}, bar ${i + 1}`).toBeCloseTo(full(i), 5)));
    if (!m.excerpt && bars.length > 1 && Math.abs(bars[0] - full(0)) < 1e-6) expect(bars[bars.length - 1], `${name}: last bar`).toBeCloseTo(full(bars.length - 1), 5);
  }
  for (const v of r.voices) for (const n of v.notes) for (const p of n.p ? [n.p, ...(n.more ?? [])] : []) expect(midiOf(p), name).toSatisfy((x: number) => x >= 28 && x <= 96);
  for (const row of [m.rn, m.dyn]) if (row) expect(row.split(/\s+/).filter((t) => t !== "|").length, `${name}: ${row}`).toBe(r.onsets.length);
  if (m.words) expect(m.words.length, `${name}: words`).toBeLessThanOrEqual(r.onsets.length);
}

const MANY = new Set(["ear", "quiz"]);

type Files = Record<string, Record<string, unknown>>;
export type BookFiles = { name: string; /** the data of the workbooks */ files: Files; /** the lessons, as text */ lessons: Record<string, string>; /** the examples of the lessons */ texts: Files; /** the list of units, as text */ registry: string };

export function testBook({ name: bookName, files, lessons, texts, registry }: BookFiles) {
  const books = Object.values(files).flatMap((m) => Object.values(m).filter((x): x is TcWorkbook => typeof x === "object" && x !== null && "exercises" in x));

  it("finds the workbooks", () => expect(books.length).toBeGreaterThan(0));

  describe.each(Object.entries(texts))("%s", (file, m) => {
    const found = Object.entries(m).flatMap(([name, v]) => (Array.isArray(v) ? v.map((x, i) => [`${name} ${i + 1}`, x] as const) : []));
    it("holds music that can be played, and says only true things about it", () => {
      for (const [name, x] of found) {
        testExample(`${file} ${name}`, x as Example);
        const c = x as Chord;
        if (typeof c.notes === "string" && typeof c.note === "string") expect(new Set(c.notes.split(/\s+/)).size).toBeGreaterThan(1);
      }
    });
    it("speaks the house language", () => {
      for (const s of strings(m)) expect(s).not.toMatch(/\u0302|מושלמ|מושלם|—/);
    });
  });

  testQuestions(lessons);

  describe.each(books.map((b) => [b.unit, b] as const))(`${bookName} workbook %i`, (unit, book) => {
    const id = String(unit).padStart(2, "0");
    const items = book.exercises.flatMap((e) => e.items.map((item, i) => [`${e.id} ${i + 1}`, item] as [string, TcItem]));

    it("has the shape of a workbook", () => {
      const n = book.exercises.length;
      expect(n).toBeGreaterThanOrEqual(5);
      expect(n).toBeLessThanOrEqual(8);
      expect(book.exercises[n - 1].items.map((i) => i.kind)).toEqual(["open"]);
      expect(new Set(book.exercises.map((e) => e.id)).size).toBe(n);
      const kinds = new Set<string>(items.map(([, i]) => i.kind));
      expect(kinds).toContain("ear");
      expect(kinds).toContain("hunt");
      expect(kinds.has("write") || kinds.has("keys")).toBe(true);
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
      for (const s of strings(book)) expect(s).not.toMatch(/\u0302|מושלמ|מושלם|—/);
    });

    it.each(items)("%s", testItem);
  });
}

/** A passage of a lesson: it can be played, and what is said of it is true. */
export function testExample(name: string, e: Example) {
  for (const y of all(e).filter(isMusic)) sound(y, name);
  if (e.is) {
    const bad = checkMusic(e, e.is);
    expect(bad.filter((r) => r.rule !== e.breaks).map((r) => `${r.rule} ${r.cols}: ${r.message}`), name).toEqual([]);
    if (e.breaks) expect(bad.length, `${name} breaks nothing`).toBeGreaterThan(0);
  }
  e.mark?.forEach((c) => expect(readMusic(e).chords[c], name).toBeDefined());
}

/** The quick questions of every lesson. */
export function testQuestions(lessons: Record<string, string>) {
  it("asks quick questions that can be answered, each of them once", () => {
    for (const [file, text] of Object.entries(lessons)) {
      const lists = [...text.matchAll(/const (\w+): Question\[\] = \[\n([\s\S]*?)\n\];/g)];
      expect(lists.length, file).toBeGreaterThan(0);
      for (const [, name, body] of lists) {
        const qs = body.split("\n").map((l) => ({ prompt: l.match(/prompt: (.*?), options:/)?.[1], options: [...(l.match(/options: \[(.*?)\]/)?.[1] ?? "").matchAll(/"([^"]*)"/g)].map((m) => m[1]), answer: l.match(/answer: "([^"]*)"/)?.[1] }));
        expect(qs.length, `${file} ${name}`).toBeGreaterThanOrEqual(5);
        expect(new Set(qs.map((q) => q.prompt)).size, `${file} ${name}`).toBe(qs.length);
        for (const q of qs) {
          expect(q.options, `${file} ${name} ${q.prompt}`).toContain(q.answer);
          expect(new Set(q.options).size).toBe(q.options.length);
        }
      }
      expect(text, file).not.toMatch(/\u0302|מושלמ|מושלם|—/);
    }
  });
}

/** One exercise: its answer is right, and is needed. */
export function testItem(name: string, item: TcItem) {
  for (const m of all(item).filter(isMusic)) sound({ ...item, ...m } as Music, name);
  const say = (m: Music, w: Parameters<typeof checkMusic>[1]) => checkMusic(m, w).map((r) => `${r.rule} ${r.cols}: ${r.message}`);
  if (item.kind === "keys") {
    const { given, model } = keysNotes(item);
    expect(checkKeys(item, model.map(midiOf)).map((r) => r.message)).toEqual([]);
    const g = given.map(midiOf);
    for (const x of g) expect(model.map(midiOf)).toContain(x);
    expect(model.length).toBeGreaterThan(g.length);
    const [from, to] = item.range.map((t) => midiOf(keysNotes({ ...item, model: t }).model[0]));
    for (const x of model.map(midiOf)) expect(x).toSatisfy((y: number) => y >= from && y <= to);
    if (g.length) expect(checkKeys(item, g).length).toBeGreaterThan(0);
    for (const t of item.range) expect(t).toMatch(/^[A-G]\d$/);
  }
  if (item.kind === "write") {
    expect(say(item, item.want)).toEqual([]);
    const r = readMusic(item);
    const start = startOf(item);
    const model = r.voices.map((v) => v.notes.map((n) => n.p));
    expect(checkWritten(item, model)).toEqual([]);
    for (const v of item.open) {
      expect(r.names).toContain(v);
      expect(start[r.names.indexOf(v)].filter((p) => !p).length).toBeGreaterThanOrEqual(3);
      for (const n of r.voices[r.names.indexOf(v)].notes) expect(n.more).toBeUndefined();
    }
    // the rules ask for something: raising every open note by a semitone does not pass
    const off = model.map((l, v) => l.map((p) => (p && item.open.includes(r.names[v]) ? { ...p, alter: p.alter + (p.alter < 1 ? 1 : -1) } : p)));
    expect(checkWritten(item, off).length, "everything passes").toBeGreaterThan(0);
  }
  if (item.kind === "label") {
    const a = labelAnswer(item);
    expect(a.length).toBe(readMusic(item).onsets.length);
    const asked = a.filter((x, c) => x && !item.fixed?.includes(c));
    expect(asked.length).toBeGreaterThanOrEqual(3);
    for (const x of a) if (x) expect(item.palette).toContain(x);
    expect(new Set(asked).size).toBeGreaterThan(1);
    expect(new Set(item.palette).size).toBe(item.palette.length);
  }
  if (item.kind === "tap") {
    const a = tapAnswer(item);
    expect(a.length).toBeGreaterThan(0);
    expect(a.length).toBeLessThan(readMusic(item).onsets.length);
  }
  if (item.kind === "hunt") {
    const found = checkMusic(item, item.want);
    expect(found.map((r) => r.rule), say(item, item.want).join("; ")).toEqual(item.plant ? [item.plant] : []);
    expect(!!item.fix).toBe(!!item.plant);
    if (item.fix) expect(say(fixOf(item), item.want)).toEqual([]);
  }
  if (MANY.has(item.kind) && "options" in item) {
    expect(item.options[item.answer]).toBeDefined();
    expect(new Set(item.options).size).toBe(item.options.length);
    if (item.scores) expect(item.scores.length).toBe(item.options.length);
    if (item.is) expect(say(item.kind === "ear" ? item : (item.music ?? item.scores![item.answer]), item.is)).toEqual([]);
  }
  if (item.kind === "ear" && item.scores) {
    expect(print(item.scores[item.answer])).toBe(print(item));
    expect(new Set(item.scores.map(print)).size).toBe(item.scores.length);
    // every one of them can be engraved, with its bars and its symbols
    for (const m of scoresOf(item)!) {
      expect(() => shownSymbols(m)).not.toThrow();
      expect(readMusic(m).bars).toEqual(readMusic(item).bars);
    }
  }
}
