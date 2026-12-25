import { describe, expect, it } from "vitest";
import { note } from "../workbook/notes";
import { midiOf } from "../workbook/pitch";
import { axisOf, fnOf, tieOf } from "../twentieth/engine/axis";
import { acousticOf, greekNotes, greekOf, stepsOf } from "../twentieth/engine/greek";
import { centreOf, isKind } from "../twentieth/engine/kinds";
import { checkRule } from "../twentieth/engine/rules";
import { describe as say } from "./engine/describe";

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
    expect(checkRule({ s: "q E4 F4 G4 Bb4" }, { rule: "widen", how: "wider" })).toEqual([]);
    expect(checkRule({ s: "q E4 F4 G4 A4" }, { rule: "widen", how: "wider" }).length).toBe(1);
  });
  it("look for the summit at the golden section", () => {
    const up = "q C4 D4 E4 F4 G4 C5 G4 E4";
    expect(checkRule({ s: up }, { rule: "golden", sign: "+" })).toEqual([]);
    expect(checkRule({ s: up }, { rule: "golden", sign: "-" }).length).toBe(1);
  });
});
