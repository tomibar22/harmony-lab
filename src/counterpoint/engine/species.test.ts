import { describe, expect, it } from "vitest";
import { Mode } from "../../workbook/pitch";
import { chordsIn } from "./chorale";
import { readPiece } from "./piece";
import { Role, analyse } from "./species";

const C: [string, Mode] = ["דו", "major"];
const Am: [string, Mode] = ["לה", "minor"];
const inside = { starts: false, ends: false } as const;
const run = (voices: string[], key = C, opt: object = inside) => analyse(readPiece({ key, voices, ...opt }));
const errors = (voices: string[], key = C, opt: object = inside) => [...new Set(run(voices, key, opt).remarks.filter((r) => r.severity === "error").map((r) => r.rule))];
const warnings = (voices: string[], key = C, opt: object = inside) => [...new Set(run(voices, key, opt).remarks.filter((r) => r.severity === "warning").map((r) => r.rule))];
const roles = (voices: string[], v = 0, key = C, opt: object = inside) => run(voices, key, opt).roles[v].map((r: Role | null) => r ?? "rest");

describe("first species, two voices", () => {
  it("takes consonances only", () => {
    expect(errors(["1 E4 G4 A4", "cf C4 B3 C4"])).toEqual([]);
    expect(errors(["1 E4 F4 E4", "cf C4 C4 C4"])).toContain("dissonance");
    expect(errors(["1 E4 F4 G4", "cf C4 B3 C4"])).toContain("dissonance"); // diminished fifth
  });
  it("hears parallels, also in contrary motion, and hidden ones", () => {
    expect(errors(["1 G4 A4", "cf C4 D4"])).toEqual(["parallel-fifths"]);
    expect(errors(["1 C5 D5", "cf C4 D4"])).toEqual(["parallel-octaves"]);
    expect(errors(["1 G4 D5", "cf C4 G3"])).toEqual(["parallel-fifths"]);
    expect(errors(["1 E4 A4", "cf C4 D4"])).toEqual(["direct"]);
    expect(errors(["1 C5 A4", "cf C4 D4"])).toEqual([]); // contrary motion
  });
  it("keeps the voices apart and inside a singable distance", () => {
    expect(errors(["1 E4 C4", "cf C4 E4"])).toEqual(["crossing"]);
    expect(errors(["1 E4 E4 G4", "cf C4 E4 E4"])).toEqual(["unison"]);
    expect(errors(["1 E5 A5", "cf C4 C4"])).toContain("spacing");
    expect(warnings(["1 E4 A4", "cf C4 F4"])).toContain("together");
    expect(warnings(["1 E4 A4", "cf C4 F4"])).toContain("overlap");
  });
  it("counts parallel thirds: four are many, five too many", () => {
    expect(warnings(["1 E4 F4 G4 A4", "cf C4 D4 E4 F4"])).toEqual(["interval-run"]);
    expect(errors(["1 E4 F4 G4 A4 B4", "cf C4 D4 E4 F4 G4"])).toEqual(["interval-run"]);
    expect(run(["1 E4 F4 G4 A4 B4", "cf C4 D4 E4 F4 G4"]).remarks.filter((r) => r.rule === "interval-run")).toHaveLength(1);
  });
  it("begins on a perfect consonance and closes with 7 and 2", () => {
    const cf = "cf C4 D4 F4 E4 D4 C4";
    expect(errors(["1 C5 B4 A4 C5 B4 C5", cf], C, {})).toEqual([]);
    expect(errors(["1 E4 B4 A4 C5 B4 C5", cf], C, {})).toEqual(["frame"]);
    expect(errors(["1 C5 B4 A4 G4 A4 C5", cf], C, {})).toContain("frame");
    expect(errors([cf, "1 F3 B3 A3 C4 B3 C4"], C, {})).toContain("frame"); // a fifth below: another key
  });
  it("raises 7 in minor at the cadence only", () => {
    const cf = "cf A4 B4 C5 A4 B4 A4";
    expect(errors([cf, "1 A3 G3 A3 F3 G#3 A3"], Am, {})).toEqual(["melodic"]);
    expect(errors([cf, "1 A3 G3 A3 A3 G#3 A3"], Am, {})).toEqual([]);
    expect(errors([cf, "1 A3 G3 A3 A3 G3 A3"], Am, {})).toEqual(["frame"]);
    expect(errors([cf, "1 A3 G#3 A3 A3 G#3 A3"], Am, {})).toEqual(["scale"]);
  });
});

describe("second species, two voices", () => {
  it("allows a dissonance only in passing, on the weak half", () => {
    expect(roles(["2 E4 F4 | G4 A4", "cf C4 | E4"])).toEqual(["free", "passing", "free", "passing"]);
    expect(errors(["2 E4 F4 | E4 G4", "cf C4 | C4"])).toEqual(["dissonance"]); // a neighbour
    expect(errors(["2 E4 F4 | A4 G4", "cf C4 | F4"])).toEqual(["dissonance"]); // left by leap
    expect(errors(["2 F4 E4 | G4 A4", "cf C4 | E4"])).toEqual(["dissonance"]); // on the downbeat
  });
  it("hears fifths and octaves from downbeat to downbeat", () => {
    expect(errors(["2 G4 C5 | A4 F4", "cf C4 | D4"])).toEqual(["parallel-fifths"]);
    expect(errors(["2 C5 E5 | D5 B4", "cf C4 | D4"])).toEqual(["parallel-octaves"]);
    // the second fifth comes and goes by step, against the cantus
    expect(errors(["2 A4 G4 | F4 E4", "cf D4 | B3".replace("B3", "B3"), ])).not.toContain("parallel-fifths");
    expect(errors(["2 E4 G4 | A4 F4", "cf C4 | D4"])).toContain("parallel-fifths");
    expect(errors(["2 G4 C5 | B4 A4", "cf C4 | E4"])).toEqual([]);
    expect(errors(["2 G4 C5 | B4 G4", "cf C4 | E4"])).toEqual(["parallel-fifths"]);
  });
  it("lets voices meet on the weak half", () => {
    expect(errors(["2 E4 C4 | D4 F4".replace("D4 F4", "D4 E4"), "cf C4 | B3"])).toEqual([]);
    expect(errors(["2 E4 F4 | G4 E4", "cf C4 | G4"])).toContain("unison");
  });
});

describe("third species, two voices", () => {
  it("knows its ornaments", () => {
    expect(roles(["3 E4 F4 G4 A4 | G4 E4 F4 G4", "cf C4 | E4".replace("E4", "C4")])).toEqual(["free", "passing", "free", "free", "free", "free", "passing", "free"]);
    expect(roles(["3 C5 D5 C5 B4 | A4 B4 C5 A4", "cf C4 | F4"]).slice(0, 4)).toEqual(["free", "neighbour", "free", "passing"]);
    expect(roles(["3 G4 A4 F4 G4 | A4 F4 G4 A4", "cf C4 | F4"]).slice(0, 4)).toEqual(["free", "free", "double", "free"]);
    expect(roles(["3 C5 B4 G4 A4 | B4 C5 B4 A4", "cf C4 | G4"]).slice(0, 4)).toEqual(["free", "cambiata", "free", "free"]);
  });
  it("refuses a dissonance that is left or reached by leap", () => {
    expect(errors(["3 E4 F4 A4 G4 | A4 G4 F4 E4", "cf C4 | F4"])).toContain("dissonance");
    expect(errors(["3 C5 F4 G4 E4 | F4 E4 F4 G4", "cf C4 | D4"])).toContain("dissonance");
  });
  it("two passing dissonances may stand together, across the diminished fifth", () => {
    expect(errors(["3 D4 E4 F4 G4 | E4 F4 G4 A4", "cf B3 | C4"])).toEqual([]);
  });
  it("one note does not hide fifths, three do", () => {
    expect(errors(["3 E4 F4 G4 C5 | A4 G4 F4 E4", "cf C4 | D4"])).toEqual(["parallel-fifths"]); // third to first
    expect(errors(["3 G4 E4 F4 G4 | A4 G4 F4 E4", "cf C4 | D4"])).toEqual(["parallel-fifths"]); // fourth to first
    expect(errors(["3 G4 A4 B4 C5 | A4 G4 F4 E4", "cf C4 | D4"])).toEqual([]);
  });
  it("three quarters to a bar know no double neighbour", () => {
    expect(errors(["3t E4 F4 G4 | A4 G4 F4", "cf C4 | F4"])).toEqual([]);
    expect(roles(["3t E4 F4 E4 | F4 E4 F4", "cf C4 | D4"])[1]).toBe("neighbour");
    expect(errors(["3t C5 D5 B4 | C5 B4 A4", "cf C4 | A4".replace("A4", "E4")])).toContain("dissonance");
  });
});

describe("fourth species, two voices", () => {
  it("prepares, suspends and resolves", () => {
    expect(roles(["4 A4 C5 | C5 B4 | B4 A4", "cf F4 | D4 | C4"])).toEqual(["free", "free", "suspension", "free", "suspension", "free"]);
    expect(errors(["4 A4 C5 | C5 B4", "cf F4 | D4"])).toEqual([]);
    expect(errors(["4 A4 C5 | C5 D5", "cf F4 | D4"])).toEqual(["resolution"]); // upwards
    expect(errors(["4 A4 C5 | C5 A4", "cf F4 | D4"])).toContain("resolution"); // by leap
    expect(errors(["4 A4 G4 | G4 F4", "cf F4 | E4".replace("E4", "D4")])).toContain("dissonance"); // prepared by a second
  });
  it("is free to leave a consonant syncopation", () => {
    expect(errors(["4 G4 E4 | E4 A4", "cf C4 | A3"])).toEqual([]);
  });
  it("refuses 7-8 below and frowns on 9-8 above", () => {
    expect(errors(["cf C5 | B4", "4 A3 C4 | C4 B3"])).toContain("doubled-resolution");
    expect(warnings(["4 E4 E4 | E4 D4".replace("E4 E4 |", "G4 E4 |"), "cf C4 | D3"])).toContain("weak-suspension");
    expect(errors(["cf D5 | C5".replace("D5 | C5", "C5 | D5"), "4 E4 C4 | C4 B3"])).toEqual([]);
  });
  it("hears octaves through a suspension", () => {
    expect(errors(["4 G4 E5 | E5 D5 | D5 C5", "cf E4 | D4 | C4".replace("E4", "C4")])).toContain("parallel-octaves");
  });
  it("counts the links of a chain", () => {
    const four = run(["4 C5 A5 | A5 G5 | G5 F5 | F5 E5 | E5 D5", "cf C4 | B4 | A4 | G4 | F4"]);
    expect(four.remarks.filter((r) => r.rule === "interval-run").map((r) => r.severity)).toEqual(["warning"]);
  });
});

describe("fifth species, two voices", () => {
  it("lets a suspension take a turn on its way down", () => {
    const cf = "cf F4 | D4";
    for (const bar of ["C5q B4e A4e B4q A4q", "C5q D5e C5e B4q A4q", "C5q A4q B4q A4q", "C5q B4q B4q A4q"])
      expect(errors([`5 A4h C5h | ${bar}`, cf])).toEqual([]);
    expect(errors([`5 A4h C5h | C5q A4q B4h`, cf])).toEqual(["rhythm"]);
    expect(errors(["5 A4h C5h | C5h B4h", cf])).toEqual([]);
    expect(errors(["5 A4h C5h | C5q B4q D5q C5q", cf])).toEqual(["resolution"]); // too early
  });
  it("closes with a decorated suspension", () => {
    expect(errors(["5 rh G4h | A4h C5h | C5q B4q A4q F4q | G4h C5h | C5q B4e A4 B4h | C5w", "cf C4 F4 A3 E4 D4 C4"], C, {})).toEqual([]);
  });
  it("keeps eighths on weak quarters, in steps, one pair to a bar", () => {
    expect(errors(["5 E4e F4 G4q A4 G4", "cf C4"])).toContain("rhythm");
    expect(errors(["5 E4q F4e G4 A4q G4", "cf C4"])).toEqual([]);
    expect(errors(["5 E4q G4e E4 F4q G4", "cf C4"])).toContain("eighths");
    expect(errors(["5 E4q F4e G4 A4q B4e C5", "cf C4"])).toContain("rhythm");
    expect(errors(["5 E4q G4h F4q", "cf C4"])).toContain("rhythm");
  });
});

describe("three voices", () => {
  it("wants triads and sixth chords", () => {
    expect(errors(["1 G4", "1 E4", "cf C4"])).toEqual([]);
    expect(errors(["1 C5", "1 G4", "cf E4"])).toEqual([]);
    expect(errors(["1 E5", "1 C5", "cf G4"])).toEqual(["dissonance"]); // six-four
    expect(errors(["1 F4", "1 D4", "cf B3"])).toEqual(["dissonance"]); // diminished fifth above the bass
    expect(errors(["1 B4", "1 F4", "cf D4"])).toEqual([]); // the same three notes as a sixth chord
    expect(errors(["1 C5", "1 B4", "cf E4"])).toContain("dissonance");
  });
  it("doubles no leading tone and leaves nothing empty for long", () => {
    expect(errors(["1 B4", "1 G4", "cf B3"])).toContain("doubled-leading-tone");
    expect(errors(["1 C5", "1 C4", "cf C3"])).toContain("incomplete");
    expect(warnings(["1 C5", "1 G4", "cf C4"])).toContain("incomplete");
  });
  it("lets inner voices slide into a perfect interval when the third voice opposes", () => {
    expect(errors(["1 C5 A4", "1 E4 F4", "cf A3 D4"])).toEqual([]);
    // middle and bass go up into a fifth: fine while the top comes down, not while it stays
    expect(errors(["1 E5 C5", "1 C4 E4", "cf C3 A3"])).toEqual([]);
    expect(errors(["1 C5 C5", "1 C4 E4", "cf E3 A3"])).toEqual(["direct"]);
  });
  it("closes with a full chord holding 7 and 2", () => {
    const cf = "cf C3 D3 F3 E3 D3 C3";
    expect(errors(["1 C5 B4 A4 C5 B4 C5", "1 E4 F4 C4 G4 F4 E4", cf], C, {})).toEqual([]);
    expect(errors(["1 C5 B4 A4 C5 B4 C5", "1 E4 F4 C4 G4 B3 C4", cf], C, {})).toContain("doubled-leading-tone");
    expect(errors(["1 C5 B4 A4 C5 A4 C5", "1 E4 F4 C4 G4 F4 E4", cf], C, {})).toContain("frame");
  });
  it("does not sound the resolution early", () => {
    expect(errors(["4 A4 C5 | C5 B4", "1 C4 | F4", "cf F3 | D3"])).toEqual([]);
    expect(errors(["4 A4 C5 | C5 B4", "1 C4 | B3", "cf F3 | D3"])).toContain("doubled-resolution");
    expect(errors(["4 A4 C5 | C5 B4", "1 F4 | A4", "cf F3 | D3"])).toEqual(["dissonance"]); // the fifth clashes with the resolution
  });
  it("hears the bass suspension by the voice above it", () => {
    expect(errors(["1 A4 | G4", "cf E4 | D4", "4 A3 C4 | C4 B3"])).toEqual([]);
  });
  it("follows the bass when fourths and fifths alternate above it", () => {
    expect(errors(["cf E5 | D5 | C5", "4 G4 A4 | A4 G4 | G4 F4", "1 C4 | B3 | A3"])).toEqual([]);
  });
});

describe("chromatic lines", () => {
  const X = { light: true, chromatic: true } as const;
  it("lets a semitone on one letter pass", () => {
    expect(errors(["2 F4 F#4 | G4", "cf D4 | B3"], C, { ends: false, starts: false, ...X })).toEqual([]);
    expect(errors(["2 F4 F#4 | G4", "cf D4 | B3"])).toContain("melodic");
  });
  it("wants an altered note to go where it leans", () => {
    expect(errors(["1 F4 F#4 F4", "cf D4 D4 D4"], C, { ends: false, starts: false, ...X })).toEqual(["chromatic-tone"]);
    expect(errors(["1 C5 A4 A4", "cf A3 C#4 F3"], C, { ends: false, starts: false, ...X })).toContain("chromatic-tone");
  });
  it("keeps the change in one voice", () => {
    expect(errors(["1 C5 A4 A4", "1 E4 E4 F4", "cf A3 C#4 D4"], C, { ends: false, starts: false, ...X })).toContain("cross-relation");
    expect(errors(["1 G4 A4 A4", "1 E4 E4 F4", "cf C4 C#4 D4"], C, { ends: false, starts: false, ...X })).toEqual([]);
  });
});

describe("chorale texture", () => {
  it("lets the harmony start afresh after a fermata, but not the voices", () => {
    const G = ["סול", "major"] as [string, "major"];
    const rules = (tenor: string, halts?: number[]) =>
      analyse(readPiece({ key: ["דו", "major"], chorale: true, pickup: 1, halts, voices: ["x E5q | D5 C5 D5 E5 | D5 C5 B4q C5q | D5 E5 F5 E5 | D5 D5 C5q", "x G4q | G4 A4 G4 G4 | G4 A4 G#4q A4q | G4 G4 F4 G4 | G4 F4 E4q", tenor, "x C3q | B2 A2 B2 C3 | B2 A2 E3q A2q | B2 C3 D3 E3 | F3 G3 C3q"] })).remarks.map((r) => r.rule);
    expect(rules("x C4q | D4 E4 D4 C4 | D4 E4 E4q E4q | D4 C4 B3 C4 | B3 B3 C4q", [7, 15])).toEqual([]);
    expect(rules("x C4q | D4 E4 D4 C4 | D4 E4 E4q F4q | D4 C4 B3 C4 | B3 B3 C4q", [7, 15])).toEqual(["parallel-fifths"]);
    // a leading tone left hanging: a mistake inside a phrase, a breath at a fermata
    const hang = (halts?: number[]) => analyse(readPiece({ key: G, chorale: true, pickup: 1, starts: false, ends: false, halts, voices: ["x F#5q | D5h D5h", "x D5q | B4h G4h", "x A4q | G4h B3h", "x D4q | G3h G3h"] })).remarks.map((r) => r.rule);
    expect(hang()).toContain("leading-tone");
    expect(hang([0])).not.toContain("leading-tone");
  });
  const C = ["דו", "major"] as [string, "major"];
  const four = (...voices: string[]) => readPiece({ key: C, chorale: true, pickup: 1, voices });
  const good = ["x E5q | D5 C5 D5 E5 | F5 D5 C5h", "x G4q | G4 A4 G4 G4 | A4 B4 C5h", "x C4q | D4 E4 F4 E4 | D4 D4 E4h", "x C3q | B2 A2 B2 C3 | F3 G3 C3h"];
  it("reads the chords off the notes", () => expect(chordsIn(four(...good)).map((c) => c?.id)).toEqual(["I", "V6", "vi", "V65", "I", "ii6", "V", "I"]));
  it("has nothing to say about four good lines", () => expect(analyse(four(...good)).remarks).toEqual([]));
  it("hears parallel octaves between bass and soprano", () => {
    const p = readPiece({ key: C, chorale: true, starts: false, voices: ["x E5h F5h", "x G4h A4h", "x C4h C4h", "x E3h F3h"] });
    expect(analyse(p).remarks.map((r) => r.rule)).toEqual(["parallel-octaves"]);
  });
  it("judges soprano and bass as two lines", () => {
    const two = (s: string, b: string) => analyse(readPiece({ key: C, chorale: true, starts: false, voices: [`x ${s}`, `x ${b}`] })).remarks.map((r) => r.rule);
    expect(two("E5q D5 C5h", "C3q G3 C3h")).toEqual([]);
    expect(two("E5q D5 C5h", "C3q E3 C3h")).toEqual(["dissonance"]);
    expect(two("C5q D5 E5h", "C3q D3 E3h")).toEqual(["parallel-octaves", "parallel-octaves"]);
  });
});

describe("combined species", () => {
  const F = { starts: false, ends: false } as const;
  const e = (...voices: string[]) => errors(voices, C, F);
  it("lets two voices pass together when they agree", () => {
    expect(e("2 E4 D4 | C4", "2 C4 B3 | A3", "cf C3 F3")).toEqual([]);
    expect(e("2 E4 D4 | C4", "2 G3 C4 | A3", "cf C3 F3")).toEqual(["dissonance"]);
  });
  it("holds the quicker voice to steps against the slower one too", () => {
    expect(e("3 E5 D5 C5 B4 | A4", "2 G4 E4 | F4", "cf C4 F3")).toEqual([]);
    expect(e("3 C5 G4 F4 E4 | F4", "2 E4 D4 | C4", "cf C3 A2")).toEqual([]);
    expect(e("3 G4 A4 G4 E4 | F4", "2 E4 D4 | C4", "cf C3 A2")).toEqual(["dissonance"]);
  });
  it("rests on the second beat under a syncopation", () => {
    expect(e("4 G4 C5 | C5 B4 | C5", "2 E4 C4 | D4 G4 | E4", "cf E3 G3 C3")).toEqual([]);
    expect(e("4 G4 C5 | C5 B4 | C5", "2 E4 C4 | E4 F4 | G4", "cf E3 G3 C3")).toEqual(["dissonance"]);
  });
  it("is content with one quiet quarter after the resolution", () => {
    expect(e("4 G4 C5 | C5 B4 | C5", "3 E4 F4 G4 E4 | F4 D4 E4 F4 | E4", "cf E3 D3 C3")).toEqual([]);
    expect(e("4 G4 C5 | C5 B4 | C5", "3 E4 F4 G4 E4 | F4 E4 G4 A4 | G4", "cf E3 D3 E3")).toContain("dissonance");
  });
});
