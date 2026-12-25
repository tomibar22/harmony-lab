import { describe, expect, it } from "vitest";
import { midiOf, nameHeOf } from "../workbook/pitch";
import { note } from "../workbook/notes";
import { familyOf, fourthsOf, secondsOf, seventhOf, stacksOf, tensionLevel, tensionOf, triadOf } from "./engine/sonority";
import { isKind, rootOf } from "./engine/kinds";
import { motifText, stretchMotif, turnMotif, widenMotif } from "./engine/motif";
import { crossings, ornaments } from "./engine/ornament";
import { MODES, SCALES, ScaleId, primaries, scaleTriads, signatureOf, spell } from "./engine/scales";
import { formOf, isRow, reflectSpelled, rowPcs, shapeOf } from "./engine/rows";
import { commonTriads } from "./engine/homes";
import { DOORS, World, WORLDS, dress, seam, worldsMusic } from "./engine/worlds";
import { readMusic } from "./engine/music";
import { describe as say } from "./engine/describe";

const m = (t: string) => t.split(" ").map((x) => midiOf(note(x)));

describe("tension", () => {
  it("keeps an interval and its inversion in one class", () => {
    for (let i = 1; i < 12; i++) if (i !== 5 && i !== 7) expect(tensionOf(i)).toBe(tensionOf(12 - i));
  });
  it("softens a chord that is spread", () => {
    expect(tensionLevel(m("C3 B3 E4 D5"))).toBeLessThan(tensionLevel(m("B3 C4 D4 E4")));
    expect(tensionLevel(m("C4 G4 C5"))).toBe(0);
  });
});

describe("chords", () => {
  it("knows how a chord is built", () => {
    expect(triadOf(m("E3 G3 C4"))).toEqual({ root: 0, q: "M" });
    expect(seventhOf(m("G3 B3 D4 F4"))?.q).toBe("7");
    expect(familyOf(m("C4 F4 Bb4"))).toBe("fourths");
    expect(fourthsOf(m("C4 F#4 B4"))?.form).toBe("AP");
    expect(fourthsOf(m("C4 F4 B4"))?.form).toBe("PA");
    expect(secondsOf(m("C4 D4 E4"))?.form).toBe("MM");
    expect(isKind(m("C4 E4 G4 A4"), "add6")).toBe(true);
    expect(isKind(m("A3 C4 E4 G4"), "add6")).toBe(false);
    expect(isKind(m("C3 E3 G3 F#4 A#4 C#5"), "poly")).toBe(true);
    expect(isKind(m("D4 E4 F4"), "Mmm")).toBe(true);
    expect(rootOf(m("B3 D4 G4"))).toBe(7);
  });
  it("finds seven sorts of seventh chord and twelve of ninth chord by stacking thirds", () => {
    const pile = (n: number): number[][] => (n === 0 ? [[]] : pile(n - 1).flatMap((x) => [[...x, 3], [...x, 4]]));
    const real = (steps: number[]) => { let t = 0; const at = [0, ...steps.map((s) => (t += s))]; return new Set(at.map((x) => x % 12)).size === at.length; };
    const sevenths = pile(3).filter(real);
    expect(sevenths.length).toBe(7);
    const ninths = pile(4).filter(real).filter((s) => sevenths.some((x) => x.join() === s.slice(0, 3).join()));
    expect(ninths.length).toBe(12);
  });
  it("describes them in one line", () => {
    const d = (t: string) => say(t.split(" ").map(note));
    expect(d("C4 E4 G4")).toBe("משולש מז'ורי על דו");
    expect(d("G3 D4 F4 B4")).toBe("ספטאקורד דומיננטי על סול");
    expect(d("D3 G3 C4 F4")).toBe("שלוש קוורטות זכות מרה");
    expect(d("C4 G4")).toBe("קווינטה זכה: קונסוננס פתוח");
    expect(d("C3 E3 G3 F#4 A#4 C#5")).toBe("שני משולשים: דו מז'ורי ומעליו פה♯ מז'ורי");
  });
});

describe("scales", () => {
  it("spells every scale with letters that go up", () => {
    for (const id of Object.keys(SCALES) as ScaleId[]) {
      const s = spell("C4", id);
      expect(s.length).toBe(SCALES[id].semis.length);
      s.forEach((p, i) => expect(midiOf(p) - 60).toBe(SCALES[id].semis[i]));
      for (const p of s) expect(Math.abs(p.alter)).toBeLessThanOrEqual(1);
    }
  });
  it("orders the modes from the brightest to the darkest", () => {
    const sum = MODES.map((id) => SCALES[id].semis.reduce((a, b) => a + b, 0));
    for (let i = 1; i < sum.length; i++) expect(sum[i]).toBe(sum[i - 1] - 1);
  });
  it("finds the two chords that give a mode away, and its diminished chord", () => {
    expect(primaries("lydian")).toEqual({ main: [2, 7], dim: 4 });
    expect(primaries("mixolydian")).toEqual({ main: [5, 7], dim: 3 });
    expect(primaries("dorian")).toEqual({ main: [2, 4], dim: 6 });
    expect(primaries("phrygian")).toEqual({ main: [2, 7], dim: 5 });
  });
  it("prints the signature of a mode", () => {
    expect(signatureOf(note("D4"), "dorian")).toBe(0);
    expect(signatureOf(note("F4"), "lydian")).toBe(0);
    expect(signatureOf(note("E4"), "phrygian")).toBe(0);
    expect(signatureOf(note("G4"), "dorian")).toBe(-1);
    expect(signatureOf(note("A4"), "mixolydian")).toBe(2);
  });
  it("gives the triads of the double harmonic scale", () => {
    expect(scaleTriads("C4", "doubleHarmonic").map((t) => t.q).slice(0, 2)).toEqual(["M", "M"]);
  });
});

describe("rows and mirrors", () => {
  const berg = rowPcs("G Bb D F# A C E G# B C# D# F");
  it("holds twelve notes in every form", () => {
    for (const f of ["O", "R", "I", "RI"] as const) expect(isRow(formOf(berg, f, 3))).toBe(true);
    expect(formOf(berg, "I")[1]).toBe(4);
    expect(formOf(berg, "R")[11]).toBe(7);
  });
  it("mirrors spelled notes round an axis", () => {
    const f = (t: string) => { const p = reflectSpelled(note(t), note("D4")); return `${nameHeOf(p)}${p.octave}`; };
    expect(f("E4")).toBe("דו4");
    expect(f("F#4")).toBe("סי♭3");
    expect(f("A4")).toBe("סול3");
  });
  it("piles whole-tone chords from any note", () => expect(stacksOf(m("C4 D4 E4"), [2]).length).toBe(1));
});

describe("ornaments and motifs", () => {
  const under = { meter: [4, 4] as [number, number], b: "w C3+E3+G3 | w F3+A3+C4" };
  it("tells every kind of ornament by how it comes and goes", () => {
    const of = (s: string) => ornaments({ ...under, s }).filter((x) => x && x !== "chord");
    expect(of("q C5 D5 E5 G5 | A5 B5 h C6")).toEqual(["passing", "passing"]);
    expect(of("q E5 F5 E5 G5 | A5 G5 h A5")).toEqual(["neighbor", "neighbor"]);
    expect(of("q E5 F5 C5 E5 | F5 G5 h C5")).toEqual(["escape", "escape"]);
    expect(of("h F#5 G5 | q E5 F5 h A5")).toEqual(["appoggiatura", "appoggiatura"]);
    expect(of("h C5 G5~ | G5 F5")).toEqual(["suspension"]);
    expect(of("h. E5 q F5 | w F5")).toEqual(["anticipation"]);
    expect(of("q G5 C#5 E5 C5 | w C5")).toEqual(["free"]);
  });
  it("hears a cross relation only between two voices", () => {
    expect(crossings({ s: "h G4+C5+E5 Bb4+Eb5+G5", b: "h C3 Eb3" })).toEqual([1]);
    expect(crossings({ s: "h E4+G4+C5 Eb4+G4+C5", b: "h C3 C3" })).toEqual([]);
  });
  it("turns, stretches and widens a motif", () => {
    const x = [62, 64, 67, 62].map((midi, i) => ({ midi, dur: i ? 1 : 0.5 }));
    const says = (y: typeof x) => y.map((n) => n.midi);
    expect(says(turnMotif(x, "I"))).toEqual([62, 60, 57, 62]);
    expect(says(turnMotif(x, "RI"))).toEqual([62, 57, 60, 62]);
    expect(says(widenMotif(x, 1))).toEqual([62, 65, 69, 63]);
    expect(says(widenMotif(x, -1))).toEqual([62, 63, 65, 61]);
    expect(motifText(stretchMotif([62, 64].map((midi) => ({ midi, dur: 1 })), 2), 4)).toBe("h D4 h E4");
    expect(motifText([{ midi: 62, dur: 1 }], 4, 1)).toBe("q - q D4 h -");
  });
});

describe("cells and homes", () => {
  it("knows one cell in every place and turned over", () => {
    const cell = shapeOf([0, 3, 4]);
    for (const x of [[1, 2, 5], [6, 9, 10], [11, 8, 7], [4, 0, 3]]) expect(shapeOf(x)).toBe(cell);
    expect(shapeOf([0, 5, 10])).not.toBe(cell);
    expect(shapeOf([0, 4, 7])).toBe(shapeOf([0, 3, 7])); // a minor triad is a major one turned over
  });
  it("finds the chords two keys share", () => {
    expect([1, 2, 3, 6].map((fifths) => commonTriads(0, (fifths * 7) % 12).length)).toEqual([4, 2, 0, 0]);
    expect(commonTriads(0, 2)).toEqual([{ root: 4, q: "m", from: 3, to: 2 }, { root: 7, q: "M", from: 5, to: 4 }]);
  });
});

describe("from world to world", () => {
  const chords = (x: Parameters<typeof readMusic>[0]) => readMusic(x).chords.map((c) => c.map(midiOf));
  it("opens every door on the right kind of chord", () => {
    expect(DOORS).toHaveLength(6);
    for (const d of DOORS) {
      const [a, , c, e] = chords(d.music);
      expect(isKind(a, d.from === "משולש" ? "M" : d.from === "ספטאקורד" ? "m7" : "ninth"), d.from).toBe(true);
      for (const x of [c, e]) expect(isKind(x, d.to === "קוורטות" ? "P4" : "seconds"), `${d.from} ${d.to}`).toBe(true);
    }
  });
  it("dresses every note of the tune as it says, with the tune on top", () => {
    const kinds = ["Mm", "P4", "seconds", "poly", "fifth"] as const;
    for (const w of [0, 1, 2, 3, 4] as World[]) for (const n of ["C5", "D5", "E5", "G5", "A5"]) {
      const x = dress(n, w).join("+").split("+").map((t) => midiOf(note(t))).sort((a, b) => a - b);
      expect(isKind(x, kinds[w]), `${n} ${WORLDS[w]} ${dress(n, w)}`).toBe(true);
      expect(x[x.length - 1]).toBe(midiOf(note(n)));
    }
  });
  it("names what stays across a seam", () => {
    expect(seam(0, [0, 4, 1])).toEqual([]);
    expect(seam(0, [0, 0, 0])).toEqual([]);
    expect(seam(1, [0, 4, 1])).toEqual([4]);
    expect(chords(worldsMusic([0, 4, 1]))).toHaveLength(11);
  });
});
