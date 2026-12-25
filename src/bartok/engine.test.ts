import { describe, expect, it } from "vitest";
import { FORMS, PHI, SECTIONS, heights, rowsOf, wave } from "./engine/golden";
import { note } from "../workbook/notes";
import { midiOf } from "../workbook/pitch";
import { axisOf, fnOf, tieOf } from "../twentieth/engine/axis";
import { acousticOf, greekNotes, greekOf, stepsOf } from "../twentieth/engine/greek";
import { centreOf, isKind } from "../twentieth/engine/kinds";
import { readMusic } from "../twentieth/engine/music";
import { checkMusic, checkRule } from "../twentieth/engine/rules";
import { describe as say } from "./engine/describe";
import { PIECE, READINGS } from "./unit18/piece";

const m = (t: string) => t.split(" ").map((x) => midiOf(note(x)));
const n = (t: string) => t.split(" ").map((x) => note(x));

describe("axes", () => {
  it("give every function four homes", () => {
    expect(axisOf("T", 0).sort((a, b) => a - b)).toEqual([0, 3, 6, 9]);
    expect(axisOf("D", 0).sort((a, b) => a - b)).toEqual([1, 4, 7, 10]);
    expect(axisOf("S", 0).sort((a, b) => a - b)).toEqual([2, 5, 8, 11]);
    for (let t = 0; t < 12; t++) for (const f of ["T", "D", "S"] as const) for (const pc of axisOf(f, t)) expect(fnOf(pc, t)).toBe(f);
  });
  it("tell a counterpole from a branch", () => {
    expect([tieOf(0, 6), tieOf(0, 9), tieOf(0, 3), tieOf(0, 7), tieOf(5, 5)]).toEqual(["counter", "branch", "branch", "other", "same"]);
  });
  it("find the centre of one note, of a fifth and of a chord", () => {
    expect(centreOf(m("G4"))).toBe(7);
    expect(centreOf(m("G3 C4"))).toBe(0);
    expect(centreOf(m("E4 G4 C5 Eb5"))).toBe(0);
    expect(centreOf(m("B3 D4 G4"))).toBe(7);
  });
});

describe("the major-minor family", () => {
  it("is read off one row of eight notes", () => {
    expect(greekNotes("γ")).toEqual([4, 7, 10, 12, 15]);
    expect(greekOf(m("E4 G4 C5 Eb5"))).toEqual({ root: 0, g: "γ" });
    expect(greekOf(m("C#4 E4 G4 Bb4 C5"))).toEqual({ root: 0, g: "β" });
    expect(greekOf(m("C#4 E4 G4 C5"))).toEqual({ root: 0, g: "β" });
    expect(greekOf(m("G3 C4 Eb4 F#4"))).toEqual({ root: 0, g: "δ" });
    expect(greekOf(m("Bb3 C4 Eb4 F#4 A4"))).toEqual({ root: 0, g: "ε" });
    expect(greekOf(m("C4 E4 G4 B4"))).toBeNull();
    expect(greekOf(m("C4 E4 G4 Bb4"))).toBeNull();
  });
  it("gives one answer for every root", () => {
    for (let r = 0; r < 12; r++) for (const g of ["β", "γ", "δ", "ε"] as const) expect(greekOf(greekNotes(g).map((x) => 48 + r + x))).toEqual({ root: r, g });
  });
  it("knows cells and the acoustic chord", () => {
    expect(stepsOf(m("E4 G4 C5 Eb5"))).toEqual([3, 5, 3]);
    expect(isKind(m("E4 G4 C5 Eb5"), "cells")).toBe(true);
    expect(isKind(m("C4 E4 G4"), "cells")).toBe(false);
    expect(acousticOf(m("C3 E3 G3 Bb3 D4 F#4 A4"))).toBe(0);
    expect(acousticOf(m("C3 E3 G3 Bb3 D4"))).toBeNull();
  });
  it("says so in words", () => {
    expect(say(n("E4 G4 C5 Eb5"))).toBe("אקורד מז'ור־מינור (גמא) על דו");
    expect(say(n("C4 E4 G4"))).toContain("מז'ורי");
  });
});

describe("the new rules", () => {
  it("hold a line to its cells", () => {
    expect(checkRule({ s: "q C4 D4 F4 C5" }, { rule: "moves", semis: [2, 3, 5] }).map((r) => r.cols)).toEqual([[3]]);
    expect(checkRule({ s: "q G4 B4 D5 F#5" }, { rule: "has", notes: "G B D F#", only: true })).toEqual([]);
    expect(checkRule({ s: "q G4 B4 E5 F#5" }, { rule: "has", notes: "G B D F#", only: true }).map((r) => r.cols)).toEqual([[2]]);
    expect(checkRule({ s: "q E4 F4 G4 Bb4" }, { rule: "widen", how: "wider" })).toEqual([]);
    expect(checkRule({ s: "q E4 F4 G4 A4" }, { rule: "widen", how: "wider" }).length).toBe(1);
  });
  it("look for the summit at the golden section", () => {
    const up = "q C4 D4 E4 F4 G4 C5 G4 E4";
    expect(checkRule({ s: up }, { rule: "golden", sign: "+" })).toEqual([]);
    expect(checkRule({ s: up }, { rule: "golden", sign: "-" }).length).toBe(1);
  });
});

describe("the golden section", () => {
  it("cuts what rises long first, and what falls short first", () => {
    expect(wave(34, 2).parts!.map((p) => [p.len, p.parts!.map((q) => q.len)])).toEqual([[21, [13, 8]], [13, [5, 8]]]);
    expect(wave(21, 1, "-").parts!.map((p) => p.len)).toEqual([8, 13]);
  });
  it("fills every row of the ruler", () => {
    for (const f of [...FORMS, ...SECTIONS]) for (const row of rowsOf(f.part)) expect(row.reduce((a, x) => a + x.len, 0), f.label).toBe(f.part.len);
  });
  it("puts the summit of a wave at the cut", () => {
    for (const n of [13, 21, 34]) for (const sign of ["+", "-"] as const) {
      const w = wave(n, 2, sign);
      const h = heights(w, 11);
      expect(h).toHaveLength(n);
      expect(h.indexOf(11)).toBe(w.parts![0].len);
      expect(h.filter((x) => x === 11)).toHaveLength(1);
      expect(Math.min(...h)).toBeGreaterThanOrEqual(0);
    }
  });
  it("finds the events of the real works within a bar of the section", () => {
    for (const f of SECTIONS) expect(Math.abs(f.event!.at - f.part.len * PHI), f.label).toBeLessThan(1);
  });

  it("the piece of the last unit is what its five readings say", () => {
    const cols = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
    const r = readMusic(PIECE);
    expect(r.onsets.length).toBe(34);
    expect(r.onsets[19]).toBe(21);
    const tops = r.chords.map((c) => midiOf(c[c.length - 1]));
    expect(tops.filter((x) => x === Math.max(...tops))).toEqual([tops[19]]);
    expect(checkMusic(PIECE, [
      { rule: "golden", sign: "+", within: 0.5 },
      { rule: "scale", tonic: "F#", scale: "octatonic", cols: cols(0, 18) },
      { rule: "scale", tonic: "C", scale: "overtone", cols: cols(19, 33) },
      { rule: "fn", tonic: "C", are: ["T", "T", "T", "T", "S", "T"], voices: ["b"], cols: [0, 10, 13, 19, 26, 30] },
    ])).toEqual([]);
    for (const x of READINGS) {
      expect(x.brackets[0].from).toBe(0);
      expect(x.brackets[x.brackets.length - 1].to).toBe(33);
      x.brackets.slice(1).forEach((b, i) => expect(b.from).toBe(x.brackets[i].to + 1));
    }
  });
});
