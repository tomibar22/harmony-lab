import { describe, expect, it } from "vitest";
import { Mode, findKey } from "../workbook/pitch";
import { line, note, words } from "../workbook/notes";
import { checkCounterpoint, intervalLabel } from "./counterpoint";

type Opt = { above?: boolean; species?: 1 | 2; starts?: boolean; ends?: boolean; key?: [string, Mode] };
const run = (cantus: string, mine: string, o: Opt = {}) =>
  checkCounterpoint({
    key: findKey(...(o.key ?? ["דו", "major"])),
    cantus: line(cantus),
    line: words(mine).map((t) => (t === "r" ? null : note(t))),
    above: o.above ?? true,
    species: o.species ?? 1,
    starts: o.starts,
    ends: o.ends,
  }).map((v) => `${v.chordIndex}:${v.rule}`);
const bit = { starts: false, ends: false };

describe("first species", () => {
  it("accepts a sound line, above and below", () => {
    expect(run("C3 E3 D3 C3", "C4 C4 B3 C4")).toEqual([]);
    expect(run("A4 C5 B4 A4", "A3 A3 G#3 A3", { above: false, key: ["לה", "minor"] })).toEqual([]);
  });
  it("hears the fourth as a dissonance", () => {
    expect(run("C3 D3", "E3 G3", bit)).toEqual(["1:dissonance"]);
    expect(run("C5 B4", "G4 F4", { ...bit, above: false })).toEqual(["0:dissonance", "1:dissonance"]);
  });
  it("forbids parallel and direct perfect intervals", () => {
    expect(run("C3 D3", "G3 A3", bit)).toEqual(["1:parallel-fifths"]);
    expect(run("C3 D3", "C4 D4", bit)).toEqual(["1:parallel-octaves"]);
    expect(run("C3 D3", "E3 A3", bit)).toEqual(["1:direct"]);
    expect(run("E3 D3", "G3 A3", bit)).toEqual([]);
  });
  it("lets a held note into any perfect interval", () => {
    expect(run("E3 C3", "C4 C4", bit)).toEqual([]);
  });
  it("counts parallel thirds up to three", () => {
    expect(run("C3 D3 E3", "E3 F3 G3", bit)).toEqual([]);
    expect(run("C3 D3 E3 F3", "E3 F3 G3 A3", bit)).toEqual(["3:interval-run"]);
  });
  it("wants 2-1 against 7-1 at the end", () => {
    expect(run("D3 C3", "G3 C4", { starts: false })).toContain("0:frame");
    expect(run("D4 C4", "Bb3 C4", { starts: false, key: ["דו", "minor"] })).toContain("0:frame");
    expect(run("B3 C4", "D4 C4", { starts: false })).toEqual([]);
  });
  it("opens on a perfect interval, with the tonic below", () => {
    expect(run("C3 D3", "E4 D4", { ends: false })).toContain("0:frame");
    expect(run("C4 D4", "F3 F3", { ends: false, above: false })).toContain("0:frame");
  });
  it("keeps raised degrees of minor for the cadence", () => {
    expect(run("A3 E3 A3", "C4 G#4 A4", { ...bit, key: ["לה", "minor"] })).toContain("1:wrong-tone");
  });
});

describe("second species", () => {
  const two = { ...bit, species: 2 as const };
  it("lets a dissonance pass, and only pass", () => {
    expect(run("C3 E3", "E4 D4 C4 G3", two)).toEqual([]);
    expect(run("C3 E3", "E4 D4 E4 G4", two)).toContain("1:dissonance");
    expect(run("C3 E3", "E4 D4 B3 G3", two)).toContain("1:dissonance");
  });
  it("wants a consonance on the downbeat", () => {
    expect(run("C3 D3", "E4 C4 E4 F4", two)).toContain("2:dissonance");
  });
  it("hears octaves through the weak beat", () => {
    expect(run("D3 C3", "D4 B3 C4 E4", two)).toContain("2:parallel-octaves");
  });
  it("accepts accented fifths only after a turn by step", () => {
    expect(run("E3 D3", "B3 G3 A3 F3", two)).toEqual([]);
    expect(run("D3 E3", "A3 D4 B3 G3", two)).toContain("2:parallel-fifths");
  });
  it("allows a unison on the weak beat", () => {
    expect(run("C4 D4", "E4 C4 A4 F4", { ...two })).not.toContain("1:unison");
    expect(run("E4 D4 C4", "G4 E4 D4 F4 E4 G4", { ...two })).toContain("2:unison");
  });
});

it("numbers intervals by their real size", () => {
  expect(intervalLabel(note("C3"), note("E4"))).toBe("10");
  expect(intervalLabel(note("C4"), note("C4"))).toBe("1");
  expect(intervalLabel(note("C3"), note("C4"))).toBe("8");
});
