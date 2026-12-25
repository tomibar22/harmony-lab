/// <reference types="vite/client" />
import { describe, expect, it } from "vitest";
import { line as notesOf } from "../workbook/notes";
import { midiOf } from "../workbook/pitch";
import registry from "./registry.ts?raw";
import * as lesson1 from "./unit01/examples";
import { CpWorkbook, Line, checkLine, markAnswer, readLine, startLine } from "./workbook/lineLogic";

/* Every workbook of the counterpoint book is proved here, item by item: a model
 * solution passes the engine without a single remark, and a hunt breaks exactly
 * the rule it says it breaks. */

const files = import.meta.glob<Record<string, unknown>>("./unit*/wb*data.ts", { eager: true });
const lessons = import.meta.glob<string>("./unit*/Unit*.tsx", { eager: true, query: "?raw", import: "default" });
const books = Object.values(files).flatMap((m) =>
  Object.values(m).filter((x): x is CpWorkbook => typeof x === "object" && x !== null && "exercises" in x)
);

const DATA = new Set(["line", "fix", "start", "key", "id", "kind", "plant", "ask", "want", "peak"]);
const strings = (x: unknown): string[] =>
  typeof x === "string" ? [x] : x && typeof x === "object" ? Object.entries(x).flatMap(([k, v]) => (DATA.has(k) ? [] : strings(v))) : [];
const say = (l: Line & { want?: object }) => checkLine(l).map((v) => `${v.notes}:${v.rule} ${v.message}`);

it("finds the workbooks", () => expect(books.length).toBeGreaterThan(0));

describe.each(books.map((b) => [b.unit, b] as const))("counterpoint workbook %i", (unit, book) => {
  const id = String(unit).padStart(2, "0");

  it("has the shape of a workbook", () => {
    const n = book.exercises.length;
    expect(n).toBeGreaterThanOrEqual(5);
    expect(n).toBeLessThanOrEqual(8);
    expect(book.exercises[n - 1].items.map((i) => i.kind)).toEqual(["open"]);
    expect(new Set(book.exercises.map((e) => e.id)).size).toBe(n);
    const kinds = new Set<string>(book.exercises.flatMap((e) => e.items.map((i) => i.kind.replace(/^line-/, ""))));
    for (const k of ["ear", "write", "hunt"]) expect(kinds).toContain(k);
  });

  it("is registered and linked from its lesson", () => {
    expect(registry).toContain(`./unit${id}/Workbook${id}`);
    expect(lessons[`./unit${id}/Unit${id}.tsx`]).toContain(`unitId="${id}"`);
  });

  it("speaks the house language", () => {
    for (const s of strings(book)) {
      expect(s).not.toMatch(/\u0302/);
      expect(s).not.toMatch(/מושלמ|מושלם/);
    }
  });

  book.exercises.forEach((ex) =>
    ex.items.forEach((item, i) => {
      const name = `${ex.id} ${i + 1}`;
      if (item.kind === "line-write")
        it(`${name}: the model solution is clean, and the page starts without one`, () => {
          expect(say(item)).toEqual([]);
          const model = readLine(item).notes;
          const start = startLine(item);
          expect(start.length).toBe(model.length);
          expect(model.length).toBeGreaterThanOrEqual(item.len?.[0] ?? 8);
          expect(model.length).toBeLessThanOrEqual(item.len?.[1] ?? 16);
          item.hints?.forEach((k) => expect(midiOf(start[k]!)).toBe(midiOf(model[k])));
          if (item.start) {
            expect(checkLine(item, notesOf(item.start)).some((v) => v.severity === "error")).toBe(true);
            expect(item.hints!.length).toBeLessThan(model.length);
          } else expect(start.filter((p) => !p).length).toBeGreaterThanOrEqual(5);
        });
      if (item.kind === "line-hunt")
        it(`${name}: breaks ${item.plant ?? "nothing"}, and only that`, () => {
          expect(checkLine(item).map((v) => [v.rule, v.severity])).toEqual(item.plant ? [[item.plant, "error"]] : []);
          expect(!!item.fix).toBe(!!item.plant);
          if (item.fix) expect(say({ ...item, line: item.fix })).toEqual([]);
        });
      if (item.kind === "line-mark")
        it(`${name}: a clean line with something to mark`, () => {
          expect(say(item)).toEqual([]);
          expect(markAnswer(item).length).toBeGreaterThan(0);
        });
      if (item.kind === "line-ear")
        it(`${name}: has one answer`, () => {
          expect(checkLine(item).map((v) => v.rule)).toEqual(item.plant ? [item.plant] : []);
          expect(new Set(item.options).size).toBe(item.options.length);
          expect(item.options[item.answer]).toBeDefined();
          if (item.scores) {
            expect(item.options[item.answer]).toBe(item.line);
            const sound = item.options.map((o) => notesOf(o).map(midiOf).join());
            expect(new Set(sound).size).toBe(sound.length);
            expect(new Set(item.options.map((o) => notesOf(o).length)).size).toBe(1);
          }
        });
    })
  );

  it("never offers the same writing model twice", () => {
    const lines = book.exercises.flatMap((e) => e.items.flatMap((x) => (x.kind === "line-write" ? [x.line] : [])));
    expect(new Set(lines).size).toBe(lines.length);
  });
});

describe("the lines of lesson 1", () => {
  it("the first cantus is clean", () => expect(say(lesson1.MAIN)).toEqual([]));
  for (const e of [...lesson1.CLIMAX, ...lesson1.FLOW, ...lesson1.LEAPS, ...lesson1.BALANCE, ...lesson1.ENDINGS])
    it(`${e.label}: ${e.breaks ?? "clean"}`, () => {
      const rules = checkLine(e).map((v) => v.rule);
      if (e.breaks) expect(rules).toContain(e.breaks);
      else expect(rules).toEqual([]);
      for (const i of e.mark ?? []) expect(i).toBeLessThan(readLine(e).notes.length);
    });
  it("the line built in stages is clean, and each stage has its length", () => {
    const { STAGES } = lesson1;
    expect(say({ key: ["פה", "major"], line: STAGES[STAGES.length - 1].line })).toEqual([]);
    expect(new Set(STAGES.map((s) => s.line.split(" ").length)).size).toBe(1);
  });
});
