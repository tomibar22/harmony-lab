import { describe, expect, it } from "vitest";
import { findKey, nameHeOf } from "../workbook/pitch";
import { ChordSpec, bassTone, displayLabel, figuresFor, leaving, parseChord, parseLabel, parseProgression } from "./chords";

const C = findKey("דו", "major");
const Cm = findKey("דו", "minor");
const Am = findKey("לה", "minor");
const Fsm = findKey("פה♯", "minor");

const tones = (label: string, key = C) => parseChord(label, key).tones.map(nameHeOf).join(" ");

describe("parseChord", () => {
  it("reads diatonic triads and their inversions", () => {
    expect(tones("I")).toBe("דו מי סול");
    expect(tones("ii6")).toBe("רה פה לה");
    expect(nameHeOf(bassTone(parseChord("ii6", C)))).toBe("פה");
    expect(tones("vii°6")).toBe("סי רה פה");
    expect(nameHeOf(bassTone(parseChord("V42", C)))).toBe("פה");
  });

  it("raises the leading tone in minor, and only where the label says so", () => {
    expect(tones("V7", Am)).toBe("מי סול♯ סי רה");
    expect(tones("v6", Am)).toBe("מי סול סי");
    expect(tones("vii°7", Am)).toBe("סול♯ סי רה פה");
    expect(tones("VII", Am)).toBe("סול סי רה");
    expect(tones("III⁺", Am)).toBe("דו מי סול♯");
    expect(tones("V7", Fsm)).toBe("דו♯ מי♯ סול♯ סי");
    expect(tones("iiø65", Am)).toBe("סי רה פה לה");
  });

  it("gives other sevenths the quality of the key", () => {
    expect(tones("I7")).toBe("דו מי סול סי");
    expect(tones("IV7")).toBe("פה לה דו מי");
    expect(tones("VII7", Am)).toBe("סול סי רה פה");
    expect(tones("VI7", Am)).toBe("פה לה דו מי");
  });

  it("reads mixture straight from the label", () => {
    expect(tones("iv")).toBe("פה לה♭ דו");
    expect(tones("♭VI")).toBe("לה♭ דו מי♭");
    expect(tones("♭III")).toBe("מי♭ סול סי♭");
    expect(tones("iiø7")).toBe("רה פה לה♭ דו");
    expect(tones("VI", Cm)).toBe("לה♭ דו מי♭");
  });

  it("accepts the lesson's sharp for a chord with a raised third", () => {
    expect(tones("III♯")).toBe("מי סול♯ סי");
    expect(tones("♭vi")).toBe("לה♭ דו♭ מי♭");
    expect(parseChord("I♯5", C).upPcs).toEqual([8]);
  });

  it("reads applied dominants in the key of their target", () => {
    expect(tones("V7/V")).toBe("רה פה♯ לה דו");
    expect(tones("V65/ii")).toBe("לה דו♯ מי סול");
    expect(tones("vii°7/ii")).toBe("דו♯ מי סול סי♭");
    expect(tones("vii°7/V")).toBe("פה♯ לה דו מי♭");
    expect(tones("V7/iv", Cm)).toBe("דו מי סול סי♭");
    expect(parseChord("V7/V", C).resolvePc).toBe(7);
  });

  it("reads the chromatic predominants", () => {
    expect(tones("♭II6")).toBe("רה♭ פה לה♭");
    expect(tones("♭II6", Cm)).toBe("רה♭ פה לה♭");
    expect(tones("It6")).toBe("לה♭ דו פה♯");
    expect(tones("Ger65")).toBe("לה♭ דו מי♭ פה♯");
    expect(tones("Fr43")).toBe("לה♭ דו רה פה♯");
  });

  it("takes the ninth from the key", () => {
    expect(tones("V97")).toBe("סול סי רה פה לה");
    expect(tones("V97", Cm)).toBe("סול סי רה פה לה♭");
    expect(tones("iii97")).toBe("מי סול סי רה פה");
    expect(tones("ii97")).toBe("רה פה לה דו מי");
  });
  it("reads ninths, altered fifths and the common-tone diminished seventh", () => {
    expect(tones("V97")).toBe("סול סי רה פה לה");
    expect(tones("V97", Cm)).toBe("סול סי רה פה לה♭");
    expect(tones("V7♭9")).toBe("סול סי רה פה לה♭");
    expect(tones("V7♯5")).toBe("סול סי רה♯ פה");
    expect(tones("V7♭5")).toBe("סול סי רה♭ פה");
    expect(tones("CT°7")).toBe("רה♯ פה♯ לה דו");
  });

  it("keeps V and vii° of one key in the same family", () => {
    expect(parseChord("V65", C).family).toBe(parseChord("vii°6", C).family);
    expect(parseChord("V7/V", C).family).not.toBe(parseChord("V7", C).family);
  });

  it("splits labels for engraving", () => {
    expect(parseLabel("♭II6")).toMatchObject({ acc: "♭", roman: "II", figs: ["6"] });
    expect(parseLabel("V65/ii")).toMatchObject({ roman: "V", figs: ["6", "5"], target: "ii" });
    expect(parseLabel("viiø7")).toMatchObject({ quality: "ø" });
    expect(displayLabel("Cad64")).toBe("V64");
  });
});

describe("figuresFor", () => {
  const figs = (label: string, key = C) => figuresFor(parseChord(label, key), key).join(",");
  it("writes the usual abbreviations", () => {
    expect(figs("I")).toBe("");
    expect(figs("I6")).toBe("6");
    expect(figs("Cad64")).toBe("6,4");
    expect(figs("V7")).toBe("7");
    expect(figs("V65")).toBe("6,5");
    expect(figs("V43")).toBe("4,3");
    expect(figs("V42")).toBe("4,2");
  });
  it("adds accidentals the signature does not cover", () => {
    expect(figs("V", Am)).toBe("♯");
    expect(figs("V7", Am)).toBe("7,♯");
    expect(figs("V", Cm)).toBe("♮");
    expect(figs("V42", Am)).toBe("♯4,2");
    expect(figs("V43", Am)).toBe("♯6,4,3");
    expect(figs("vii°6", Am)).toBe("♯6");
    expect(figs("It6", Cm)).toBe("♯6");
    expect(figs("Ger65", Cm)).toBe("♯6,5");
  });
});

describe("pivots", () => {
  const G = findKey("סול", "major");
  it("reads what follows a pivot in the new key", () => {
    const [, pivot, v7, i] = parseProgression(["I", "vi=ii", "V7", "I"], [C, G]) as ChordSpec[];
    expect(pivot.degree).toBe(6);
    expect(leaving(pivot).degree).toBe(2);
    expect(v7.rootPc).toBe(2);
    expect(i.rootPc).toBe(7);
  });
  it("comes home through a second pivot", () => {
    const all = parseProgression(["I", "V=I", "V7", "I=V", "V7", "I"], [C, G, C]) as ChordSpec[];
    expect(all.map((s) => s.rootPc)).toEqual([0, 7, 2, 7, 7, 0]);
  });
  it("refuses two names that are not one chord", () => {
    expect(() => parseProgression(["ii=ii"], [C, G])).toThrow();
  });
});
