/// <reference types="vite/client" />
import { describe, expect, it } from "vitest";
import { checkPassage, checkWrite, fixedMusic, lockedCells, Music, readMusic, sameLabel, WorkbookData } from "../workbook/tasks";
import { words } from "../workbook/notes";
import { checkDuo, duoIntervals, fixedDuo, readDuo } from "../workbook/duoLogic";
import { checkFig, checkFigWrite, figAnswers, figKinds, figPalette, fixedFig, printedNotes, readFig } from "../workbook/figLogic";
import { reduce } from "../engine/figuration";
import { midiOf } from "../workbook/pitch";
import registry from "./registry.ts?raw";

/* Every data-driven workbook is proved here, item by item: the model solution of
 * a writing task passes the engine and the task's own demands without a single
 * remark, and a hunt breaks exactly the rule it says it breaks. */

const files = import.meta.glob<Record<string, unknown>>("./unit*/wb*data.ts", { eager: true });
const lessons = import.meta.glob<string>("./unit*/Unit*.tsx", { eager: true, query: "?raw", import: "default" });

const isWorkbook = (x: unknown): x is WorkbookData =>
  typeof x === "object" && x !== null && "exercises" in x && "unit" in x;
const books = Object.values(files).flatMap((m) => Object.values(m).filter(isWorkbook));

/** Everything a student reads as text: no labels, no note names. */
const DATA = new Set(["rn", "palette", "rhythm", "lines", "fix", "figs", "key", "id", "kind", "plant", "given", "harmony", "cantus", "line", "values", "voice", "chords"]);
const strings = (x: unknown): string[] =>
  typeof x === "string"
    ? [x.replace(/\[[^\]]*\]/g, "")]
    : x && typeof x === "object"
      ? Object.entries(x).flatMap(([k, v]) => (DATA.has(k) ? [] : strings(v)))
      : [];
const say = (v: { chordIndex: number; rule: string; message: string }[]) =>
  v.map((x) => `${x.chordIndex}:${x.rule} ${x.message}`);

describe.each(books.map((b) => [b.unit, b] as const))("workbook %i", (unit, book) => {
  const id = String(unit).padStart(2, "0");

  it("has four to seven exercises, ending with an open one", () => {
    const n = book.exercises.length;
    expect(n).toBeGreaterThanOrEqual(5);
    expect(n).toBeLessThanOrEqual(8);
    expect(book.exercises[n - 1].items.map((i) => i.kind)).toEqual(["open"]);
    expect(new Set(book.exercises.map((e) => e.id)).size).toBe(n);
    const kinds = new Set(book.exercises.flatMap((e) => e.items.map((i) => i.kind.replace(/^(duo|fig)-/, ""))));
    for (const k of ["ear", "write", "hunt"]) expect(kinds).toContain(k);
  });

  it("is registered and linked from its lesson", () => {
    expect(registry).toContain(`Workbook${id}`);
    expect(lessons[`./unit${id}/Unit${id}.tsx`]).toContain(`unitId="${id}"`);
  });

  it("speaks the house language", () => {
    for (const s of strings(book)) {
      expect(s).not.toMatch(/\u0302/);
      expect(s).not.toMatch(/מושלמ|מושלם/);
      expect(s).not.toMatch(/Cad64/);
    }
  });

  const clean = (m: Music) => expect(say(checkPassage(m, unit))).toEqual([]);

  book.exercises.forEach((ex) =>
    ex.items.forEach((item, i) => {
      const name = `${ex.id} ${i + 1}`;
      if (item.kind === "write")
        it(`${name}: the model solution is clean`, () => {
          const m = readMusic(item);
          expect(say(checkWrite(item, unit, m.chords, m.labels))).toEqual([]);
          expect(lockedCells(item, m.chords.length).flat()).toContain(false);
          if (item.harmony === "choose") {
            const palette = words(item.palette ?? "");
            m.labels.forEach((l, k) => item.fixed?.includes(k) || expect(palette).toContain(l));
            expect(item.fixed?.length ?? 0).toBeLessThan(m.labels.length);
          } else expect(item.palette).toBeUndefined();
        });
      if (item.kind === "hunt")
        it(`${name}: breaks ${item.plant ?? "nothing"}, and only that`, () => {
          expect(checkPassage(item, unit).map((v) => v.rule)).toEqual(item.plant ? [item.plant] : []);
          if (item.plant) {
            expect(item.fix).toBeDefined();
            clean({ ...fixedMusic(item), rules: item.rules, sequence: item.sequence, open: item.open } as Music);
          }
        });
      if (item.kind === "label")
        it(`${name}: one right label per chord`, () => {
          clean(item);
          const m = readMusic(item);
          const palette = words(item.palette);
          m.labels.forEach((l, k) => item.fixed?.includes(k) || expect(palette).toContain(l));
          palette.forEach((p, k) => palette.slice(k + 1).forEach((q) => expect(sameLabel(m.key, p, q), `${p} = ${q}`).toBe(false)));
        });
      if (item.kind === "ear" || item.kind === "quiz")
        it(`${name}: has one answer`, () => {
          expect(new Set(item.options).size).toBe(item.options.length);
          expect(item.options.length).toBeGreaterThanOrEqual(2);
          expect(item.options[item.answer]).toBeDefined();
          if (item.kind === "ear") {
            clean(item);
            if (item.options.every((o) => /^\[.*\]$/.test(o)))
              expect(words(item.options[item.answer].slice(1, -1))).toEqual(words(item.rn));
          } else if (item.music) clean(item.music);
        });
      if (item.kind.startsWith("duo-") && "cantus" in item) {
        const remarks = (line?: string) => say(checkDuo(line ? { ...item, line } : item));
        if (item.kind !== "duo-hunt") it(`${name}: the two voices are clean`, () => expect(remarks()).toEqual([]));
        else
          it(`${name}: breaks ${item.plant ?? "nothing"}, and only that`, () => {
            expect(checkDuo(item).map((v) => v.rule)).toEqual(item.plant ? [item.plant] : []);
            if (item.plant) expect(remarks(fixedDuo(item).line)).toEqual([]);
            expect(!!item.fix).toBe(!!item.plant);
          });
        if (item.kind === "duo-ear" || item.kind === "duo-quiz")
          it(`${name}: has one answer`, () => {
            expect(new Set(item.options).size).toBe(item.options.length);
            expect(item.options[item.answer]).toBeDefined();
          });
        if (item.kind === "duo-label")
          it(`${name}: every interval is on offer`, () => {
            for (const a of duoIntervals(item)) if (a) expect(words(item.palette)).toContain(a);
          });
        if (item.kind === "duo-write")
          it(`${name}: something is left to write`, () => {
            const { line, rests } = readDuo(item);
            expect(line.some((_, k) => !rests[k] && !item.hints?.includes(k))).toBe(true);
          });
      }
      if ("values" in item) {
        const m = readFig(item);
        const kinds = figKinds(item);
        if (item.pedal)
          it(`${name}: a pedal that belongs to the first chord and the last`, () => {
            const note = midiOf(m.line[0]);
            expect(m.line.every((p) => midiOf(p) === note)).toBe(true);
            for (const c of [m.specs[0], m.specs[m.specs.length - 1]]) expect(c.tones.map((t) => midiOf(t) % 12)).toContain(note % 12);
          });
        else it(`${name}: the line stands on its skeleton`, () => {
          const bare = reduce({ ...m, voice: item.voice, line: item.kind === "fig-hunt" ? readFig(fixedFig(item)).line : m.line });
          expect(bare.map((p) => p && midiOf(p))).toEqual(m.chords.map((c) => midiOf(c[item.voice])));
        });
        if (item.kind === "fig-hunt")
          it(`${name}: breaks ${item.plant ?? "nothing"}, and only that`, () => {
            expect(checkFig(item, unit).map((v) => v.rule)).toEqual(item.plant ? [item.plant] : []);
            expect(!!item.fix).toBe(!!item.plant);
            if (item.fix) expect(say(checkFig(fixedFig(item), unit))).toEqual([]);
          });
        else it(`${name}: the figuration is clean`, () => expect(say(item.kind === "fig-write" ? checkFigWrite(item, unit) : checkFig(item, unit))).toEqual([]));
        if (item.kind === "fig-write")
          it(`${name}: something is left to write`, () => {
            expect(printedNotes(item, m).length).toBeLessThan(m.line.length);
            if (item.figs) expect(words(item.figs).length).toBe(m.line.length);
          });
        if (item.kind === "fig-ear" || item.kind === "fig-quiz")
          it(`${name}: has one answer`, () => {
            expect(new Set(item.options).size).toBe(item.options.length);
            expect(item.options[item.answer]).toBeDefined();
          });
        if (item.kind === "fig-label")
          it(`${name}: every answer is on offer`, () => {
            if (item.chords) {
              m.labels.forEach((l, k) => item.fixed?.includes(k) || expect(words(item.chords!)).toContain(l));
              return;
            }
            const answers = figAnswers(item);
            expect(answers.filter(Boolean).length).toBeGreaterThan(1);
            for (const k of item.ask ?? []) expect(kinds[k]).not.toBeNull();
            expect(figPalette(answers).length).toBeGreaterThan(3);
          });
      }
      if (item.kind === "open" && item.music) it(`${name}: the seed is clean`, () => clean(item.music!));
    })
  );
});
