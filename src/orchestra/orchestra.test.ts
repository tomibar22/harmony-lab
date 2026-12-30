import { describe, expect, it } from "vitest";
import { INSTRUMENTS, inst } from "./engine/instruments";
import { OrchScore, hitsOf, outOfRange, readScore, shift, written, writtenSig } from "./engine/score";
import { note, noteText } from "../workbook/notes";
import { stopsOf } from "./engine/strings";
import { checkAssign, isOwn, reachAnswer, transposeAnswer, wayOf } from "./workbook/tasks";
import type { OrWorkbook } from "./workbook/tasks";

const EXAMPLES = import.meta.glob<Record<string, unknown>>("./unit*/examples.ts", { eager: true });
const BOOKS = import.meta.glob<Record<string, unknown>>("./unit*/wb*data.ts", { eager: true });

const isScore = (x: unknown): x is OrchScore => typeof x === "object" && x !== null && Array.isArray((x as OrchScore).parts);
const scoresIn = (mod: Record<string, unknown>) => Object.entries(mod).flatMap(([name, v]) => (Array.isArray(v) ? v : [v]).filter(isScore).map((s, k) => [`${name}[${k}]`, s] as const));

/** Every bar of every part as long as the meter says, and every note inside what its instrument plays. */
function checkScore(s: OrchScore & { label?: string; edge?: true }) {
  const meter = s.meter ?? [4, 4];
  const bar = (meter[0] * 4) / meter[1];
  for (const p of readScore(s)) {
    const full = p.bars.slice(1, -1);
    for (const [k, b] of full.entries()) expect(b, `${p.inst} bar ${k + 2}`).toBeCloseTo(bar, 5);
    expect(p.bars[p.bars.length - 1], `${p.inst} last bar`).toBeLessThanOrEqual(bar + 1e-6);
  }
  const lengths = readScore(s).map((p) => p.notes.reduce((a, n) => a + n.dur, 0));
  expect(new Set(lengths.map((l) => Math.round(l * 1000))).size, "parts of one length").toBe(1);
  const out = outOfRange(s).filter((o) => o.reach === "out");
  expect(out, "out of range").toEqual([]);
  if (!s.edge) expect(outOfRange(s).map((o) => `${readScore(s)[o.part].inst} ${o.midi}`), "only for fine players").toEqual([]);
  expect(hitsOf(s).length).toBeGreaterThan(0);
}

describe("instruments", () => {
  it("are sane", () => {
    for (const i of INSTRUMENTS) {
      expect(i.safe[0]).toBeGreaterThanOrEqual(i.edge[0]);
      expect(i.safe[1]).toBeLessThanOrEqual(i.edge[1]);
      for (const r of i.registers) expect(r.from).toBeLessThanOrEqual(r.to);
    }
  });
  it("write what they should", () => {
    expect(noteText(written(inst("cl"), note("C5")))).toBe("D5");
    expect(noteText(written(inst("hn"), note("C4")))).toBe("G4");
    expect(noteText(written(inst("tpt"), note("Bb4")))).toBe("C5");
    expect(noteText(written(inst("eh"), note("F4")))).toBe("C5");
    expect(noteText(written(inst("asax"), note("Eb4")))).toBe("C5");
    expect(noteText(written(inst("cb"), note("E1")))).toBe("E2");
    expect(noteText(shift(note("F#4"), [1, 2]))).toBe("G#4");
    expect(writtenSig(inst("cl"), -2)).toBe(0);
    expect(writtenSig(inst("hn"), 0)).toBe(1);
    expect(writtenSig(inst("cl"), 2)).toBe(4);
  });
  it("know which notes go together on strings", () => {
    expect(stopsOf("vn", [55, 76]).ok).not.toBe("no");
    expect(stopsOf("vn", [69, 76]).ok).toBe("easy");
    expect(stopsOf("vn", [55, 84]).ok).toBe("no");
    expect(stopsOf("vc", [36, 64]).ok).toBe("no");
    expect(stopsOf("vc", [36, 52]).ok).not.toBe("no");
  });
  it("tell the four ways of placing two pairs", () => {
    expect(wayOf([60, 64], [67, 72])).toBe("juxta");
    expect(wayOf([60, 67], [64, 72])).toBe("inter");
    expect(wayOf([60, 72], [64, 67])).toBe("enclose");
    expect(wayOf([60, 67], [67, 72])).toBe("overlap");
  });
});

describe("the scores of the lessons", () => {
  for (const [file, mod] of Object.entries(EXAMPLES))
    for (const [name, s] of scoresIn(mod)) it(`${file} ${name}`, () => checkScore(s as OrchScore));
});

describe("the workbooks", () => {
  for (const [file, mod] of Object.entries(BOOKS)) {
    const wb = Object.values(mod).find((x): x is OrWorkbook => typeof x === "object" && x !== null && Array.isArray((x as OrWorkbook).exercises))!;
    it(`${file} holds together`, () => {
      for (const ex of wb.exercises)
        for (const [k, it] of ex.items.entries()) {
          const where = `${ex.id} ${k + 1}`;
          if (!isOwn(it)) {
            if (it.kind === "quiz") expect(it.answer, where).toBeLessThan(it.options.length);
            continue;
          }
          switch (it.kind) {
            case "hear": expect(it.answer, where).toBeLessThan(it.options.length); checkScore(it.score); break;
            case "reach": expect(reachAnswer(it).length, where).toBeGreaterThan(0); break;
            case "transpose": expect(it.options.filter((o) => note(o) && o === transposeAnswer(it)).length + it.options.filter((o) => o !== transposeAnswer(it)).length, where).toBe(it.options.length); expect(it.options.some((o) => noteText(note(o)) === transposeAnswer(it)), where).toBe(true); break;
            case "assign": expect(checkAssign(it, it.model).filter((r) => !r.ok), where).toEqual([]); break;
          }
        }
    });
  }
});
