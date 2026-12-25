import { describe, expect, it } from "vitest";
import { findKey, Key } from "../workbook/pitch";
import { chordsOf, Lines, words } from "../workbook/notes";
import { parseChord, parseProgression } from "./chords";
import { checkSyntax } from "./syntax";
import { checkWriting, errorsOf, rulesFor, RULE_UNIT } from "./tonal";

const C = findKey("דו", "major");
const Am = findKey("לה", "minor");
const Cm = findKey("דו", "minor");

const run = (key: Key, rn: string, lines: Lines, unit = 28, sequence?: [number, number]) =>
  checkWriting(chordsOf(lines), words(rn).map((l) => parseChord(l, key)), { rules: rulesFor(unit), sequence });
const rules = (v: { rule: string }[]) => [...new Set(v.map((x) => x.rule))].sort();

describe("leading tone", () => {
  it("rises in the soprano", () => {
    expect(run(C, "I V I", { s: "C5 B4 C5", a: "G4 G4 G4", t: "E4 D4 E4", b: "C3 G3 C3" })).toEqual([]);
    const v = run(C, "V I", { s: "B4 G4", a: "G4 E4", t: "D4 C4", b: "G3 C3" });
    expect(rules(errorsOf(v))).toContain("leading-tone");
  });
  it("may drop to 5̂ or leap to 3̂ in an inner voice", () => {
    expect(rules(errorsOf(run(C, "V I", { s: "D5 C5", a: "B4 G4", t: "G4 E4", b: "G3 C4" })))).toEqual([]);
    expect(rules(errorsOf(run(C, "V I", { s: "G4 G4", a: "D4 E4", t: "B3 C4", b: "G2 C3" })))).toEqual([]);
  });
  it("in the bass resolves up, unless it passes down to VI", () => {
    expect(rules(run(C, "V6 I", { s: "G4 G4", a: "D4 C4", t: "G3 E3", b: "B2 C3" }))).toEqual([]);
    expect(rules(run(C, "V6 I6", { s: "G4 G4", a: "D4 C4", t: "G3 G3", b: "B2 E3" }))).toContain("leading-tone");
    expect(rules(run(C, "V6 vi", { s: "D5 C5", a: "G4 E4", t: "G4 C4", b: "B2 A2" }))).not.toContain("leading-tone");
  });
  it("is free inside an expanded dominant and in a sequence", () => {
    expect(rules(run(C, "V V7", { s: "B4 D5", a: "G4 B4", t: "D4 F4", b: "G3 G3" }))).not.toContain("leading-tone");
    const seq: Lines = { s: "F4 E4", a: "D4 B3", t: "B3 G3", b: "B2 E3" };
    expect(rules(run(C, "vii° iii", seq))).not.toContain("leading-tone");
  });
  it("is never doubled when it leads", () => {
    const v = run(C, "V", { s: "B4", a: "G4", t: "D4", b: "G3" });
    expect(v).toEqual([]);
    expect(rules(run(C, "V6", { s: "B4", a: "G4", t: "D4", b: "B2" }))).toContain("doubled-leading-tone");
  });
});

describe("sevenths", () => {
  it("resolve down by step", () => {
    expect(run(C, "V7 I", { s: "F4 E4", a: "D4 C4", t: "B3 C4", b: "G3 C3" })).toEqual([]);
    const up = run(C, "V7 I", { s: "F4 G4", a: "D4 E4", t: "B3 C4", b: "G2 C3" });
    expect(rules(errorsOf(up))).toContain("seventh-resolution");
  });
  it("may move to another voice before resolving", () => {
    const ok = run(C, "V7 V65 I", { s: "F4 G4 G4", a: "D4 F4 E4", t: "B3 D4 C4", b: "G3 B2 C3" });
    expect(rules(errorsOf(ok))).toEqual([]);
  });
  it("may rise with the bass in V43–I6", () => {
    const ok = run(C, "V43 I6", { s: "F4 G4", a: "B3 C4", t: "G3 G3", b: "D3 E3" });
    expect(rules(errorsOf(ok))).toEqual([]);
  });
  it("in IIm7 are prepared", () => {
    const good = run(C, "I ii42 V65", { s: "G4 A4 G4", a: "E4 F4 D4", t: "C4 D4 G3", b: "C3 C3 B2" });
    expect(rules(errorsOf(good)).filter((r) => r.startsWith("seventh"))).toEqual([]);
    const leap = run(C, "I6 ii7", { s: "G4 C5", a: "G4 F4", t: "C4 A3", b: "E3 D3" });
    expect(rules(errorsOf(leap))).toContain("seventh-preparation");
  });
  it("are not doubled", () => {
    expect(rules(run(C, "V7", { s: "F4", a: "B3", t: "F3", b: "G2" }))).toContain("doubled-dissonance");
  });
});

describe("melodic lines", () => {
  it("reject the augmented second of the minor mode", () => {
    const v = run(Am, "iv V", { s: "F4 G#4", a: "D4 E4", t: "A3 B3", b: "D3 E3" });
    expect(rules(errorsOf(v))).toContain("melodic");
  });
  it("accept a chromatic half step and a diminished fourth", () => {
    const v = run(C, "ii V7/V", { s: "A4 A4", a: "F4 F#4", t: "D4 C4", b: "D3 D3" });
    expect(rules(v)).not.toContain("melodic");
  });
});

describe("cadential six-four", () => {
  it("resolves downward over the same bass", () => {
    const ok = run(C, "ii6 Cad64 V7 I", {
      s: "D5 C5 B4 C5",
      a: "A4 G4 F4 E4",
      t: "D4 E4 D4 C4",
      b: "F3 G3 G3 C3",
    });
    expect(rules(errorsOf(ok))).toEqual([]);
  });
  it("complains when the fourth goes up", () => {
    const v = run(C, "Cad64 V", { s: "C5 D5", a: "G4 G4", t: "E4 B3", b: "G3 G3" });
    expect(rules(errorsOf(v))).toContain("six-four");
  });
  it("doubles its bass", () => {
    expect(rules(run(C, "Cad64", { s: "C5", a: "E4", t: "C4", b: "G3" }))).toContain("doubling");
  });
});

describe("chromatic chords", () => {
  it("flags a cross relation and accepts the same line in one voice", () => {
    const bad = run(C, "IV V7/V", { s: "F5 D5", a: "A4 A4", t: "C4 F#4", b: "F3 D3" });
    expect(rules(bad)).toContain("cross-relation");
    const good = run(C, "IV V7/V", { s: "C5 C5", a: "A4 A4", t: "F4 F#4", b: "F3 D3" });
    expect(rules(good)).not.toContain("cross-relation");
  });
  it("opens the augmented sixth to an octave", () => {
    const ok = run(Cm, "It6 V", { s: "F#4 G4", a: "C4 D4", t: "C4 B3", b: "Ab2 G2" });
    expect(rules(errorsOf(ok))).toEqual([]);
    const bad = run(Cm, "It6 V", { s: "F#4 D4", a: "C4 B3", t: "C4 G3", b: "Ab2 G2" });
    expect(rules(errorsOf(bad))).toContain("leading-tone");
  });
  it("lets the Neapolitan clash with V", () => {
    const v = run(Cm, "♭II6 V", { s: "Db5 B4", a: "Ab4 G4", t: "F4 D4", b: "F3 G3" });
    expect(rules(v)).not.toContain("cross-relation");
    expect(rules(errorsOf(v))).toEqual([]);
  });
  it("lets a chain of dominants slide by half step", () => {
    const v = run(C, "V7/V V7 I", { s: "F#4 F4 E4", a: "D4 D4 C4", t: "C4 B3 G3", b: "D3 G2 C3" });
    expect(rules(errorsOf(v))).toEqual([]);
  });
});

describe("spelling", () => {
  it("comments on the wrong enharmonic instead of failing", () => {
    const v = run(Am, "V i", { s: "Ab4 A4", a: "E4 E4", t: "B3 C4", b: "E3 A2" });
    expect(rules(errorsOf(v))).toEqual([]);
    expect(rules(v)).toEqual(["spelling"]);
  });
});

describe("rule profile", () => {
  it("teaches nothing ahead of time", () => {
    const six = rulesFor(6);
    expect(six.has("leading-tone")).toBe(false);
    expect(rulesFor(7).has("leading-tone")).toBe(true);
    expect(rulesFor(12).has("seventh-preparation")).toBe(false);
    for (const unit of [6, 9, 13, 20, 28])
      for (const r of rulesFor(unit)) expect(RULE_UNIT[r]).toBeLessThanOrEqual(unit);
  });
});

describe("syntax", () => {
  it("asks a 6/4 for a pattern: passing, neighbour or arpeggiated", () => {
    const loose = (rn: string) => checkSyntax(words(rn).map((l) => parseChord(l, C))).filter((v) => v.rule === "six-four");
    for (const rn of ["I V64 I6", "I IV64 I", "I I6 I64 V I", "IV I64 IV6 V", "V IV64 I"]) expect(loose(rn), rn).toEqual([]);
    expect(loose("I vi64 V I").map((v) => v.chordIndex)).toEqual([1]);
    expect(loose("ii I64 vi V").map((v) => v.chordIndex)).toEqual([1]);
    expect(loose("I ii64 V I").map((v) => v.chordIndex)).toEqual([1]);
  });
  const verdicts = (rn: string, weights?: number[]) =>
    checkSyntax(words(rn).map((l) => parseChord(l, C)), weights).map((v) => `${v.chordIndex}:${v.severity}`);
  it("accepts the ordinary sentence", () => {
    expect(verdicts("I V43 I6 ii6 Cad64 V7 I")).toEqual([]);
    expect(verdicts("I vi IV V7/V V I")).toEqual([]);
    expect(verdicts("I V IV6 V6 I")).toEqual([]);
  });
  it("rejects retrogressions", () => {
    expect(verdicts("I V IV I")).toEqual(["2:error"]);
    expect(verdicts("I ii I")).toEqual(["2:error"]);
    expect(verdicts("I V7/V I")).toEqual(["2:error"]);
    expect(verdicts("I V42 I")).toEqual(["2:error"]);
  });
  it("hears a chord repeated into a strong beat", () => {
    expect(verdicts("I V V I", [3, 1, 3, 1])).toEqual(["2:warning"]);
    expect(verdicts("I I V I", [1, 3, 1, 3])).toEqual([]);
  });
  it("wants the cadential six-four on the stronger beat", () => {
    expect(verdicts("I IV Cad64 V I", [3, 1, 3, 1, 3])).toEqual([]);
    expect(verdicts("I Cad64 V I", [3, 1, 3, 1])).toEqual(["1:error"]);
  });
});

describe("borrowed chords", () => {
  it("lead ♭6̂ down to 5̂ in the voice that has it", () => {
    const good = run(C, "iv V", { s: "Ab4 G4", a: "F4 D4", t: "C4 B3", b: "F3 G3" });
    expect(rules(good)).not.toContain("borrowed");
    const bad = run(C, "iv I", { s: "Ab4 C5", a: "F4 G4", t: "C4 E4", b: "F3 C3" });
    expect(rules(errorsOf(bad))).toContain("borrowed");
  });
  it("may hold ♭6̂ from one borrowed chord to the next", () => {
    const held = run(C, "♭VI iv V", { s: "C5 C5 B4", a: "Ab4 Ab4 G4", t: "Eb4 F4 D4", b: "Ab3 F3 G3" });
    expect(rules(held)).not.toContain("borrowed");
  });
  it("say nothing before unit 22, nor in minor", () => {
    const bad: Lines = { s: "Ab4 C5", a: "F4 G4", t: "C4 E4", b: "F3 C3" };
    expect(rules(run(C, "iv I", bad, 21))).not.toContain("borrowed");
    expect(rules(run(Cm, "iv i", { ...bad, t: "C4 Eb4" }))).not.toContain("borrowed");
  });
});

describe("the Neapolitan", () => {
  const rn = "♭II6 V";
  it("drops from ♭2̂ to the leading tone", () => {
    expect(run(Am, rn, { s: "Bb4 G#4", a: "F4 E4", t: "D4 B3", b: "D3 E3" })).toEqual([]);
  });
  it("does not climb back to ♮2̂ in the soprano, though an inner voice may", () => {
    const bad = run(Am, rn, { s: "Bb4 B4", a: "F4 E4", t: "D4 G#3", b: "D3 E3" });
    expect(rules(errorsOf(bad))).toContain("chromatic-tone");
    const inner = run(Am, rn, { s: "F5 E5", a: "Bb4 B4", t: "D4 G#3", b: "D3 E3" });
    expect(rules(errorsOf(inner))).not.toContain("chromatic-tone");
  });
  it("hides in IV6 of the major key a third below", () => {
    const F = findKey("פה", "major");
    const [a, b] = [parseChord("♭II6", Am), parseChord("IV6", F)];
    expect(a.tones.map((t) => t.letter + ":" + t.alter)).toEqual(b.tones.map((t) => t.letter + ":" + t.alter));
  });
});

describe("around the augmented sixths", () => {
  it("♭3̂–♯4̂ is a free step in the upper voices", () => {
    const v = run(Am, "i It6 V", { s: "C5 D#5 E5", a: "A4 A4 G#4", t: "E4 A3 B3", b: "A3 F3 E3" });
    expect(rules(v)).not.toContain("melodic");
    const elsewhere = run(Am, "iv V", { s: "F4 G#4", a: "D4 E4", t: "A3 B3", b: "D3 E3" });
    expect(rules(errorsOf(elsewhere))).toContain("melodic");
  });
  it("a voice exchange may carry the chromatic step from the bass upwards", () => {
    const swap = run(Am, "iv Ger65 Cad64", { s: "F4 D#4 E4", a: "D4 C4 C4", t: "A3 A3 A3", b: "D3 F3 E3" });
    expect(rules(swap)).not.toContain("cross-relation");
    const clash = run(Am, "iv It6", { s: "A4 D#5", a: "F4 A4", t: "D4 A3", b: "D3 F3" });
    expect(rules(clash)).toContain("cross-relation");
  });
});

describe("the common-tone diminished seventh", () => {
  it("raises its two chromatic neighbours back to the chord", () => {
    const good = run(C, "I CT°7 I", { s: "G4 A4 G4", a: "E4 D#4 E4", t: "G3 F#3 G3", b: "C3 C3 C3" });
    expect(good).toEqual([]);
    const bad = run(C, "I CT°7 I", { s: "G4 A4 G4", a: "E4 D#4 E4", t: "G3 F#3 E3", b: "C3 C3 C3" });
    expect(errorsOf(bad).map((v) => [v.rule, v.voices.join("")])).toEqual([["chromatic-tone", "t"]]);
  });
  it("returns to a chord that shares its bass", () => {
    const syn = (rn: string) => checkSyntax(words(rn).map((l) => parseChord(l, C)));
    expect(syn("I CT°7 I V CT°7/V V7 I")).toEqual([]);
    expect(syn("I CT°7 V I").map((v) => v.chordIndex)).toEqual([2]);
  });
});

describe("chromatic voice leading", () => {
  const syn = (rn: string, k = C) => checkSyntax(words(rn).map((l) => parseChord(l, k)));
  it("lets diminished sevenths slide by half step", () => {
    expect(syn("i iv vii°43 vii°7/V V", Am)).toEqual([]);
    const up = run(Am, "vii°43 vii°7/V V", { s: "F4 F#4 E4", a: "B3 C4 B3", t: "G#3 A3 G#3", b: "D3 D#3 E3" });
    expect(errorsOf(up)).toEqual([]);
  });
  it("closes the circle of major thirds, respelling on the way", () => {
    expect(syn("I ♭VI III♯ I")).toEqual([]);
    const v = run(C, "I ♭VI III♯ I", { s: "C5 C5 B4 C5", a: "E4 Eb4 E4 E4", t: "G3 Ab3 G#3 G3", b: "C3 Ab2 E2 C3" });
    expect(v).toEqual([]);
  });
  it("accepts the chromatic voice exchange around the dominant", () => {
    const rn = "V65 Ger65/ii ii64 vii°42 V7 I";
    expect(syn(rn)).toEqual([]);
    const v = run(C, rn, { s: "G4 G#4 A4 B4 B4 C5", a: "F4 F4 F4 F4 F4 E4", t: "D4 D4 D4 D4 D4 C4", b: "B3 Bb3 A3 Ab3 G3 C3" });
    expect(errorsOf(v)).toEqual([]);
  });
});

describe("enharmonic pivots", () => {
  const through = (keys: Key[], rn: string, lines: Lines) => {
    const specs = parseProgression(words(rn), keys);
    expect(checkSyntax(specs)).toEqual([]);
    return errorsOf(checkWriting(chordsOf(lines), specs, { rules: rulesFor(28), closes: false }));
  };
  it("a dominant seventh re-read as an augmented sixth opens instead of closing", () => {
    const keys = [C, findKey("סי", "minor")];
    expect(through(keys, "V7=Ger65 Cad64", { s: "F4 F#4", a: "D4 D4", t: "B3 B3", b: "G3 F#3" })).toEqual([]);
    const shut = through(keys, "V7=Ger65 Cad64", { s: "F4 D4", a: "D4 B3", t: "B3 F#3", b: "G3 F#3" });
    expect(rules(shut)).toContain("leading-tone");
  });
  it("one diminished seventh leads wherever its new spelling points", () => {
    const am = { s: "F4 E4", a: "D4 C4", t: "Ab3 A3", b: "B2 C3" };
    expect(through([Cm, Am], "vii°7=vii°65 i6", am)).toEqual([]);
    const ebm = { s: "Ab4 F4", a: "D4 D4", t: "F3 Bb3", b: "B2 Bb2" };
    expect(rules(through([Cm, findKey("מי♭", "minor")], "vii°7=vii°42 V7", ebm))).not.toContain("seventh-resolution");
    expect(() => parseProgression(words("vii°7=vii°7 i"), [Cm, Am])).toThrow();
  });
});
