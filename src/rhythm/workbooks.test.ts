/// <reference types="vite/client" />
import { describe, expect, it } from "vitest";
import { all, isMusic, print, strings, testExample, testItem, testQuestions } from "../twentieth/bookTests";
import type { Example } from "../twentieth/lesson";
import { judge, targetsOf } from "./engine/judge";
import { Beat, barOf, beatsOf, bpmOf, hits, layersOf, linesOf, readLine } from "./engine/line";
import { momentsOf, soundsIn } from "./engine/sounds";
import { writeLine } from "./engine/notes";
import { checkBeat } from "./engine/rules";
import type { BeatExample } from "./lesson";
import registry from "./registry.ts?raw";
import { sessionOf } from "./Drum";
import { OwnItem, RhItem, RhWorkbook, beatOf, checkBuild, isOwn, modelOf, slipAnswer, spotAnswer } from "./workbook/tasks";

/* Every groove, every passage and every exercise of the rhythm book is proved here. */

const files = import.meta.glob<Record<string, unknown>>("./unit*/wb*data.ts", { eager: true });
const lessons = import.meta.glob<string>("./unit*/Unit*.tsx", { eager: true, query: "?raw", import: "default" });
const texts = import.meta.glob<Record<string, unknown>>("./unit*/examples.ts", { eager: true });
const books = Object.values(files).flatMap((m) => Object.values(m).filter((x): x is RhWorkbook => typeof x === "object" && x !== null && "exercises" in x));

const isBeat = (x: object): x is Beat => "play" in x;
const printBeat = (b: Beat) => JSON.stringify([b.play, b.time ?? "", b.pulse ?? "", b.feel ?? "", b.bend ?? ""]);
const NOT_TEXT = new Set(["play", "time", "pulse", "start", "want", "is", "as", "of", "from", "to", "unit", "fix"]);
const words = (x: unknown): string[] => (typeof x === "string" ? [x] : x && typeof x === "object" ? Object.entries(x).flatMap(([k, v]) => (NOT_TEXT.has(k) ? [] : words(v))) : []);

/** A groove whose layers are equally long, that can be written down, and that fits a hand. */
function groove(b: Beat, name: string) {
  const layers = layersOf(b);
  const beats = beatsOf(b);
  expect(beats % barOf(b), `${name}: whole bars`).toBeCloseTo(0, 5);
  for (const l of layers) {
    expect(l.line.beats, `${name}: ${l.role}`).toBeCloseTo(beats, 5);
    // no beat is cut into more than six
    for (const g of l.line.groups) expect(g.cells.length / g.span, `${name}: ${l.text}`).toBeLessThanOrEqual(6);
  }
  for (const l of linesOf(b)) expect(readLine(l).strokes.length, name).toBeGreaterThan(0);
  if (!b.bend) for (const l of layers) for (const c of writeLine(l.line, b.unit)) {
    // the notes of a beat fill the beat
    const q = c.glyphs.reduce((n, g) => n + { w: 4, h: 2, q: 1, 8: 0.5, 16: 0.25, 32: 0.125 }[g.dur]! * (g.dots ? 1.5 : 1), 0);
    const whole = c.span * { q: 1, "q.": 1.5, e: 0.5, h: 2 }[b.unit ?? "q"];
    expect(c.tuplet ? (q * c.tuplet.of) / c.tuplet.num : q, `${name}: ${l.text}`).toBeCloseTo(whole, 5);
  }
  expect(momentsOf(b).length, name).toBeGreaterThan(1);
  expect(soundsIn({ beat: b }, 0, beats).length, name).toBeGreaterThan(0);
}

it("finds the workbooks", () => expect(books.length).toBeGreaterThan(0));
testQuestions(lessons);

describe.each(Object.entries(texts))("%s", (file, m) => {
  const found = Object.entries(m).flatMap(([name, v]) => (Array.isArray(v) ? v.map((x, i) => [`${file} ${name} ${i + 1}`, x as object] as const) : []));
  it("holds what can be played, and says only true things about it", () => {
    for (const [name, x] of found) {
      if (isBeat(x)) {
        groove(x, name);
        const e = x as BeatExample;
        const bad = e.is ? checkBeat(e, e.is) : [];
        expect(bad.filter((r) => r.rule !== e.breaks).map((r) => `${r.rule} ${r.cells}: ${r.message}`), name).toEqual([]);
        if (e.breaks) expect(bad.length, `${name} breaks nothing`).toBeGreaterThan(0);
      } else if (isMusic(x)) testExample(name, x as Example);
    }
  });
  it("speaks the house language", () => {
    for (const s of [...strings(m), ...words(m)]) expect(s).not.toMatch(/\u0302|מושלמ|מושלם|—|`/);
  });
});

function testOwn(name: string, item: OwnItem) {
  for (const b of all(item).filter(isBeat)) groove(b, name);
  if (item.kind === "build") {
    expect(item.want.length).toBeGreaterThan(0);
    expect(checkBuild(item, modelOf(item)).map((r) => `${r.rule}: ${r.message}`)).toEqual([]);
    expect(checkBuild(item, item.start).length, "the start already passes").toBeGreaterThan(0);
    const shape = (t: string) => t.replace(/[^\s|*\d]/g, ".");
    expect(shape(item.start)).toBe(shape(modelOf(item)));
    for (const c of item.lock ?? []) expect(hits(item.start).includes(c), `locked place ${c}`).toBe(hits(modelOf(item)).includes(c));
    if (!item.low) expect(modelOf(item), "a touch only gives x").not.toMatch(/[oXOgb]/);
  }
  if (item.kind === "drum") {
    const beat = beatOf(item);
    const s = item.session ?? sessionOf(beat);
    expect((s.bars * barOf(beat)) % beatsOf(beat), "whole rounds").toBeCloseTo(0, 5);
    for (const b of s.silent ?? []) expect(b).toBeLessThan(s.bars);
    const spb = 60 / bpmOf(beat);
    const t = targetsOf(beat, s.bars);
    expect(t.length).toBeGreaterThan(3);
    // a good player with a slow device passes; one who only keeps the beat does not
    const two = linesOf(beat).length > 1;
    const good = t.map((x, i) => ({ s: x.t * spb + 0.06 + (i % 3) * 0.012, ...(two && { hand: x.hand }) }));
    expect(judge(t, good, spb, s.silent).ok).toBe(true);
    const beats = Array.from({ length: s.bars * barOf(beat) }, (_, i) => ({ s: i * spb, ...(two && { hand: 0 as const }) }));
    const plain = t.length === beats.length && t.every((x) => Math.abs(x.t - Math.round(x.t)) < 1e-6);
    if (!plain) expect(judge(t, beats, spb, s.silent).ok, "keeping the beat is enough").toBe(false);
    // the shortest way between two strokes can be played
    for (const h of [0, 1]) { const at = t.filter((x) => x.hand === h).map((x) => x.t * spb); at.slice(1).forEach((x, i) => expect(x - at[i], "too fast").toBeGreaterThan(0.11)); }
  }
  if (item.kind === "spot") {
    const a = spotAnswer(item);
    expect(a.length).toBeGreaterThan(0);
    if (!("cells" in item.find)) expect(a.length).toBeLessThan(hits(linesOf(item)[0]).length);
  }
  if (item.kind === "slip") {
    const found = checkBeat(item, item.want);
    expect(found.map((r) => r.rule), found.map((r) => r.message).join("; ")).toEqual(item.plant ? [item.plant] : []);
    expect(!!item.fix).toBe(!!item.plant);
    if (item.plant) expect(slipAnswer(item)!.cells.length).toBeGreaterThan(0);
    if (item.fix) {
      groove({ ...beatOf(item), play: item.fix }, name);
      expect(checkBeat({ play: item.fix }, item.want)).toEqual([]);
    }
  }
  if (item.kind === "which" || item.kind === "ask") {
    expect(item.options[item.answer]).toBeDefined();
    expect(new Set(item.options).size).toBe(item.options.length);
  }
  if (item.kind === "which" && item.beats) {
    expect(item.beats.length).toBe(item.options.length);
    expect(printBeat(item.beats[item.answer])).toBe(printBeat(beatOf(item)));
    expect(new Set(item.beats.map(printBeat)).size).toBe(item.beats.length);
  }
}

describe.each(books.map((b) => [b.unit, b] as const))("Rhythm workbook %i", (unit, book) => {
  const id = String(unit).padStart(2, "0");
  const items = book.exercises.flatMap((e) => e.items.map((item, i) => [`${e.id} ${i + 1}`, item] as [string, RhItem]));

  it("has the shape of a workbook", () => {
    const n = book.exercises.length;
    expect(n).toBeGreaterThanOrEqual(5);
    expect(n).toBeLessThanOrEqual(8);
    expect(book.exercises[n - 1].items.map((i) => i.kind)).toEqual(["open"]);
    expect(new Set(book.exercises.map((e) => e.id)).size).toBe(n);
    const kinds = new Set<string>(items.map(([, i]) => i.kind));
    // one plays, listens, and makes something in every workbook
    expect(kinds).toContain("drum");
    expect(kinds.has("which") || kinds.has("ear")).toBe(true);
    expect(kinds.has("build") || kinds.has("write")).toBe(true);
    for (const e of book.exercises) for (const k of ["hunt", "slip"]) if (e.items.some((i) => i.kind === k)) expect(e.items.some((i) => i.kind === k && "plant" in i && i.plant), e.id).toBe(true);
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
    for (const s of [...strings(book), ...words(book)]) expect(s).not.toMatch(/\u0302|מושלמ|מושלם|—|`/);
  });

  it.each(items)("%s", (name, item) => (isOwn(item) ? testOwn(name, item) : testItem(name, item)));
});
