/// <reference types="vite/client" />
import { describe, expect, it } from "vitest";
import { line as notesOf } from "../workbook/notes";
import { degreePitch, midiOf } from "../workbook/pitch";
import registry from "./registry.ts?raw";
import * as lesson1 from "./unit01/examples";
import { Example, Fit, Story, fillGap } from "./lesson";
import type { EchoItem } from "./Echo";
import { PlanItem, goalsOnly, phrasesOf } from "./Plan";
import { PieceText, readPiece } from "./engine/piece";
import { echoOf } from "./engine/imitation";
import { checkPiece } from "./engine/species";
import { linksOf, strayNotes } from "./engine/surface";
import { checkWriting, labelAnswer, labelPalette, startPiece, tapAnswer } from "./workbook/pieceLogic";
import { CpWorkbook, Line, checkLine, markAnswer, readLine, startLine } from "./workbook/lineLogic";

/* Every workbook of the counterpoint book is proved here, item by item: a model
 * solution passes the engine without a single remark, and a hunt breaks exactly
 * the rule it says it breaks. */

const files = import.meta.glob<Record<string, unknown>>("./unit*/wb*data.ts", { eager: true });
const lessons = import.meta.glob<string>("./unit*/Unit*.tsx", { eager: true, query: "?raw", import: "default" });
const books = Object.values(files).flatMap((m) =>
  Object.values(m).filter((x): x is CpWorkbook => typeof x === "object" && x !== null && "exercises" in x)
);

const DATA = new Set(["voices", "scores", "line", "fix", "start", "key", "id", "kind", "plant", "ask", "want", "peak"]);
const strings = (x: unknown): string[] =>
  typeof x === "string" ? [x] : x && typeof x === "object" ? Object.entries(x).flatMap(([k, v]) => (DATA.has(k) ? [] : strings(v))) : [];
const hear = (p: PieceText & { open?: number[] }) => checkWriting(p).map((r) => `${r.severity} ${r.rule} ${r.at.map((s) => `${s.voice}:${s.note}`)} ${r.message}`);
const say = (l: Line & { want?: object }) => checkLine(l).map((v) => `${v.notes}:${v.rule} ${v.message}`);

const texts = import.meta.glob<Record<string, unknown>>("./unit*/examples.ts", { eager: true });
/** Every piece of music inside a value, as plain text. */
const musicIn = (x: unknown): string[] => {
  if (!x || typeof x !== "object") return [];
  const own = "voices" in x && Array.isArray(x.voices) ? [x.voices.map((v: string) => v.replace(/^\S+ /, "")).join(" / ")] : "line" in x && typeof x.line === "string" ? [x.line] : [];
  return [...own, ...Object.values(x).flatMap(musicIn)];
};

it("finds the workbooks", () => expect(books.length).toBeGreaterThan(0));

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
  }
});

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

  it("asks about music that was not already seen, with its answer, in the lesson", () => {
    const seen = new Set(musicIn(texts[`./unit${id}/examples.ts`]));
    for (const e of book.exercises) for (const [i, item] of e.items.entries()) for (const m of musicIn(item)) expect(seen.has(m), `${e.id} ${i + 1}: ${m}`).toBe(false);
    // a model solution is not printed whole in another exercise of the same workbook
    const shown = new Set(book.exercises.flatMap((e) => e.items.filter((i) => i.kind !== "write" && i.kind !== "line-write").flatMap((i) => musicIn("over" in i ? { ...i, over: null } : i))));
    for (const e of book.exercises)
      for (const [i, item] of e.items.entries()) if (item.kind === "write" || item.kind === "line-write") expect(shown.has("line" in item ? item.line : musicIn({ voices: item.voices })[0]), `${e.id} ${i + 1}`).toBe(false);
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
      if (item.kind === "write")
        it(`${name}: the model solution is clean, and the page starts without one`, () => {
          expect(hear(item)).toEqual([]);
          const [model, start] = [readPiece(item), startPiece(item)];
          for (const v of item.open) expect(model.parts[v].sp).not.toBe("cf");
          for (const [v, l] of Object.entries(item.hints ?? {})) for (const i of l) expect(model.parts[+v].notes[i]).toBeTruthy();
          const own = item.open.flatMap((v) => start.parts[v].notes.map((p, i) => ({ p, rest: start.parts[v].rests[i] })));
          if (item.start) {
            expect(checkWriting(item, start).some((r) => r.severity === "error")).toBe(true);
            for (const v of item.open) expect((item.hints?.[v] ?? []).length).toBeLessThan(model.parts[v].notes.length);
            for (const v of item.open) for (const i of item.hints?.[v] ?? []) expect(midiOf(start.parts[v].notes[i]!)).toBe(midiOf(model.parts[v].notes[i]!));
          } else expect(own.filter((x) => !x.p && !x.rest).length).toBeGreaterThanOrEqual(3);
          expect(!!item.rhythm).toBe(!!item.rhythm && model.parts[item.open[0]].sp === "5");
        });
      if (item.kind === "hunt")
        it(`${name}: breaks ${item.plant ?? "nothing"}, and only that`, () => {
          const found = checkWriting(item);
          expect(found.map((r) => `${r.severity} ${r.rule}`)).toEqual(item.plant ? [`error ${item.plant}`] : []);
          expect(!!item.fix).toBe(!!item.plant);
          if (item.fix) expect(hear({ ...item, voices: item.fix })).toEqual([]);
        });
      if (item.kind === "label")
        it(`${name}: has something to label`, () => {
          expect(hear(item)).toEqual([]);
          const asked = labelAnswer(item).filter((x, i) => x && !item.fixed?.includes(i));
          expect(asked.length).toBeGreaterThanOrEqual(4);
          expect(new Set(asked).size).toBeGreaterThan(1);
          for (const a of asked) expect(labelPalette(item)).toContain(a);
        });
      if ("over" in item && item.over && item.kind === "write")
        it(`${name}: the model is in the music`, () => {
          const links = linksOf(readPiece(item.over!), readPiece(item), item.over!.of);
          for (const v of item.open) expect(links[v]).not.toContain(null);
        });
      if (item.kind === "tap")
        it(`${name}: has something to find`, () => {
          expect(hear(item)).toEqual([]);
          expect(tapAnswer(item).length).toBeGreaterThan(0);
        });
      if (item.kind === "ear")
        it(`${name}: has one answer`, () => {
          expect(checkWriting(item).map((r) => r.rule)).toEqual(item.plant ? [item.plant] : []);
          expect(new Set(item.options).size).toBe(item.options.length);
          expect(item.options[item.answer]).toBeDefined();
          if (item.scores) {
            expect(item.scores.length).toBe(item.options.length);
            expect(item.scores[item.answer]).toEqual(item.voices);
            for (const v of item.scores) expect(hear({ ...item, voices: v })).toEqual([]);
          }
        });
      if (item.kind === "quiz")
        it(`${name}: has one answer`, () => {
          expect(new Set(item.options).size).toBe(item.options.length);
          expect(item.options[item.answer]).toBeDefined();
          if (item.piece) {
            const piece = readPiece(item.piece);
            for (const [v, i] of item.marks ?? []) expect(piece.parts[v].notes[i]).toBeTruthy();
            // only the right skeleton is in the music
            if (item.scores) {
              expect(item.scores.length).toBe(item.options.length);
              item.scores.forEach((s, i) => expect(linksOf(piece, readPiece(s)).flat().includes(null)).toBe(i !== item.answer));
            }
          }
        });
    })
  );

  it("never offers the same writing model twice", () => {
    const lines = book.exercises.flatMap((e) => e.items.flatMap((x) => (x.kind === "line-write" ? [x.line] : x.kind === "write" ? [x.voices.join()] : [])));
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

/* Every passage of a lesson is what the lesson says it is. */
const shown = import.meta.glob<Record<string, unknown>>("./unit*/examples.ts", { eager: true });
describe.each(Object.entries(shown).filter(([p]) => !p.includes("unit01")))("the passages of %s", (_, mod) => {
  for (const [group, list] of Object.entries(mod)) {
    if (!Array.isArray(list)) continue;
    (list as Story[]).filter((e) => e && "steps" in e).forEach((e, i) => {
      const music = readPiece(e.music);
      if (e.chords) it(`${group} ${i + 1}, ${e.label}: every note belongs`, () => expect(strayNotes(music, e.chords!)).toEqual([]));
      for (const s of e.steps)
        it(`${group} ${i + 1}, ${e.label}, ${s.label}: comes from the music`, () => {
          const bones = readPiece(s);
          expect(checkPiece(bones).filter((r) => !s.allow?.includes(r.rule)).map((r) => `${r.rule} ${r.message}`)).toEqual([]);
          if (!s.loose) expect(linksOf(music, bones, s.of).flatMap((l, v) => l.flatMap((k, n) => (k === null ? [`${v}:${n}`] : [])))).toEqual([]);
          expect(e.note + s.note + e.credit).not.toMatch(/מושלמ|מושלם/);
        });
    });
    (list as PlanItem[]).filter((e) => e && "goals" in e).forEach((e) =>
      it(`${group}, ${e.label}: a clean chorale whose phrases land where the map says`, () => {
        const piece = readPiece(e.music);
        expect(checkPiece(piece).map((r) => `${r.rule} ${r.message}`)).toEqual([]);
        expect(phrasesOf(e.music).length).toBe(e.goals.length);
        const bass = readPiece(goalsOnly(e.music)).parts.slice(-1)[0].notes;
        expect(bass.slice(1).map((p) => p!.letter)).toEqual(e.goals.map((g) => degreePitch(piece.key, g.d, 3).letter));
        expect(bass[bass.length - 1]!.letter).toBe(piece.key.tonic.letter);
      })
    );
    (list as EchoItem[]).filter((e) => e && "answer" in e).forEach((e) =>
      it(`${group}, ${e.label}: the second voice repeats as much as the page says`, () => {
        const echo = echoOf(readPiece(e), e.lead, e.answer);
        expect(echo.count).toBe(e.count);
        expect(echo.delay).toBeGreaterThan(0);
      })
    );
    (list as (Example | Fit)[]).filter((e) => e && "voices" in e).forEach((e, i) => {
      if ("gap" in e)
        it(`${group} ${i + 1}: some notes fit and some do not`, () => {
          const verdict = e.tries.map((t) => checkPiece(readPiece(fillGap(e, t))).filter((r) => !e.allow?.includes(r.rule)));
          expect(new Set(e.tries).size).toBe(e.tries.length);
          expect(verdict.some((v) => !v.length)).toBe(true);
          expect(verdict.some((v) => v.some((r) => r.severity === "error"))).toBe(true);
          for (const t of Object.keys(e.good ?? {})) expect(verdict[e.tries.indexOf(t)]).toEqual([]);
        });
      else
        it(`${group} ${i + 1}, ${e.label}: ${e.breaks ?? "clean"}`, () => {
          const piece = readPiece(e);
          const found = checkPiece(piece).filter((r) => !e.allow?.includes(r.rule)).map((r) => `${r.rule} ${r.message}`);
          if (e.breaks) for (const f of found) expect(f.split(" ")[0]).toBe(e.breaks);
          else expect(found).toEqual([]);
          if (e.breaks) expect(found.length).toBeGreaterThan(0);
          for (const [v, k] of e.mark ?? []) expect(piece.parts[v].notes[k]).toBeTruthy();
          expect(e.note).not.toMatch(/מושלמ|מושלם/);
        });
    });
  }
});
