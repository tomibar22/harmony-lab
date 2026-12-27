import { describe, expect, it } from "vitest";
import { cutSymbol } from "../components/engraveText";
import { splitMusic } from "../components/musicText";
import { changesOf, shownSymbols, strikesOf, symbolAt } from "../twentieth/engine/changes";
import { CLAVE, Music, readMusic, seqOf, swung } from "../twentieth/engine/music";
import { checkMusic } from "../twentieth/engine/rules";
import { SCALES, scalePcs } from "../twentieth/engine/scales";
import { SORTS, SortId, memberOf, misfit, readSymbol, showSymbol, sortOf } from "../twentieth/engine/symbols";
import { note } from "../workbook/notes";
import { SpelledPitch, midiOf } from "../workbook/pitch";
import { DIMS, FOUR_ROOTS, HALVES, MOVERS, PHRASES, SIX_KEYS, blockMusic, dimMusic, halfMusic, moveMusic, sixMusic, MINOR_BASSES, colourSymbol, guideMusic, minorVoicing, placeOf, planeMusic, rootlessMusic, subMusic, thirdsMusic, upperOver } from "./engine/build";
import { CENTRES, FIVE, FORMS, GIANT, PATTERNS, ROADS, TUNE, centresOf, chartMusic, compMusic, giantChanges, hitsAt, leftMusic } from "./engine/forms";
import { MONTUNO, SALSA, handsOf, montunoMusic } from "./engine/montuno";
import { bassName, slashOf } from "./engine/slash";
import { Open, spreadMusic } from "./engine/spread";
import { KEYS, pile, toneOf, twoFiveOne } from "./engine/voicings";

const midis = (t: string) => t.split(" ").map((x) => midiOf(note(x)));
const fits = (sym: string, t: string) => misfit(readSymbol(sym), midis(t)) === null;

describe("chord symbols", () => {
  it("writes them as they are printed, and cuts them back into parts", () => {
    expect(showSymbol("Bb7b9")).toBe("B♭7♭9");
    expect(showSymbol("F#m7b5")).toBe("F♯m7♭5");
    expect(showSymbol("CmM7")).toBe("Cm(maj7)");
    expect(showSymbol("Db/C")).toBe("D♭/C");
    expect(showSymbol("Bdim7")).toBe("B°7");
    for (const id of Object.keys(SORTS) as SortId[]) {
      const { root, body, small } = cutSymbol(showSymbol(`Bb${id}`));
      expect(root, id).toBe("B♭");
      expect(root + body + small, id).toBe(showSymbol(`Bb${id}`));
      // a symbol inside Hebrew is one run, from left to right
      if (id) expect(splitMusic(`האקורד ${showSymbol(`Eb${id}`)} כאן`)[1], id).toBe(showSymbol(`Eb${id}`));
    }
  });
  it("refuses a symbol it does not know", () => expect(() => readSymbol("Cm7b9")).toThrow());
  it("knows what belongs", () => {
    expect(fits("C13", "Bb3 D4 E4 A4")).toBe(true);
    // the same four notes under another symbol: nobody guesses
    expect(fits("Gb7alt", "Bb3 D4 E4 A4")).toBe(true);
    expect(fits("C7alt", "Bb3 D4 E4 A4")).toBe(false);
    expect(fits("Cm7", "C3 E4 Bb4")).toBe(false);
    expect(fits("C7sus", "C3 Bb3 D4 F4")).toBe(true);
    expect(fits("C7sus", "C3 Bb3 E4 F4")).toBe(false);
    expect(fits("G7alt", "G2 F3 B3 D4")).toBe(false);
    expect(fits("Db/C", "C3 F4 Ab4 Db5")).toBe(true);
  });
  it("keeps every required and allowed note inside the scale of the chord, but for the passing sixths and sevenths", () => {
    const free: Partial<Record<SortId, number[]>> = { "69": [6], maj7: [6], maj9: [6], maj13: [6], "maj7#5": [], m7b5: [8], "7#9": [8], "7b13": [2, 7], m6: [], susb9: [9] };
    for (const [id, s] of Object.entries(SORTS)) for (const x of [...s.must, ...s.may, ...(s.some ?? [])]) if (!free[id as SortId]?.includes(x)) expect(SCALES[s.scale].semis as readonly number[], `${id} ${x}`).toContain(x);
  });
  it("names the members", () => {
    expect(midis("E4 Bb4 D5 A5 Db5 Eb5 F#5 Ab5").map((m) => memberOf(readSymbol("C7"), m)).join(" ")).toBe("3 7 9 13 ♭9 ♯9 ♯11 ♭13");
    expect(memberOf(readSymbol("Bm7b5"), midiOf(note("F4")))).toBe("5");
    expect(memberOf(readSymbol("Bdim7"), midiOf(note("Ab4")))).toBe("7");
  });
});

describe("changes over music", () => {
  const m: Music = { meter: [4, 4], s: "q D5 F5 e E5 D5 C5 E5~ | w E5", b: "h D3 G2 | w C3", changes: "Dm7 G7 | Cmaj7" };
  it("shares a bar between its symbols", () => {
    expect(changesOf(m).map((x) => [x.text, x.at, x.end])).toEqual([["Dm7", 0, 2], ["G7", 2, 4], ["Cmaj7", 4, 8]]);
    expect(shownSymbols(m)).toEqual(["Dm7", null, "G7", null, null, null, "Cmaj7"]);
    expect(symbolAt(m, 4)).toBe("G7");
  });
  it("takes an early note for the chord that comes", () => expect(checkMusic(m, [{ rule: "inside", voices: ["s"] }])).toEqual([]));
  it("holds a chord with a dot", () => expect(changesOf({ ...m, changes: "Dm7 . | Cmaj7" }).map((x) => x.end)).toEqual([4, 8]));
});

describe("the feel", () => {
  it("makes the first eighth long and leaves beats and triplets alone", () => {
    expect([0, 1, 2.5, 1 / 3].map(swung)).toEqual([0, 1, 2.64, expect.closeTo(1 / 3, 2)]);
  });
  it("counts a bar in, and ticks on two and four", () => {
    const plain: Music = { meter: [4, 4], s: "e C5 D5 E5 F5 G5 F5 E5 D5" };
    const seq = seqOf({ ...plain, swing: true, click: true, count: true });
    expect(seq.filter((e) => e.perc).map((e) => e.time)).toEqual([0, 1, 2, 3, 5, 7]);
    expect(seq.filter((e) => e.idx !== undefined).map((e) => e.idx)).toEqual([0, 1, 2, 3, 4, 5, 6, 7]);
    expect(seq.find((e) => e.idx === 0)!.time).toBe(4);
    expect(seq.find((e) => e.idx === 1)!.time).toBeCloseTo(4.64);
    expect(readMusic(plain).onsets.length).toBe(8);
  });
});

describe("the rules of the book", () => {
  const two = { meter: [4, 4] as [number, number], changes: "Dm7 G7 | Cmaj7", b: "h D3 G2 | w C3" };
  it("asks the seventh to fall", () => {
    expect(checkMusic({ ...two, s: "h F4+C5 F4+B4 | w E4+B4" }, [{ rule: "guide" }, { rule: "fits" }])).toEqual([]);
    expect(checkMusic({ ...two, s: "h F4+C5 B4+F5 | w E4+B4" }, [{ rule: "guide" }]).map((r) => r.cols)).toEqual([[2]]);
  });
  it("lands chord tones on the beats", () => {
    const line = (s: string): Music => ({ meter: [4, 4], s, changes: "G7" });
    expect(checkMusic(line("e G5 F#5 F5 E5 D5 C5 B4 A4"), [{ rule: "lands" }])).toEqual([]);
    expect(checkMusic(line("e G5 F5 E5 D5 C5 B4 A4 G4"), [{ rule: "lands", tones: "1 3 5 7" }]).length).toBeGreaterThan(0);
  });
  it("slides along a scale", () => {
    const s = (t: string): Music => ({ s: t });
    const want = { rule: "slide" as const, tonic: "C", scale: "sixthDim" as const };
    expect(checkMusic(s("w C4+E4+G4+A4 D4+F4+G#4+B4 E4+G4+A4+C5"), [want])).toEqual([]);
    expect(checkMusic(s("w C4+E4+G4+A4 D4+F4+A4+B4"), [want]).length).toBe(1);
  });
  it("tells close from drop 2", () => {
    expect(checkMusic({ s: "w E4+G4+A4+C5" }, [{ rule: "drop", how: "close" }])).toEqual([]);
    expect(checkMusic({ s: "w A3+E4+G4+C5" }, [{ rule: "drop", how: "drop2" }])).toEqual([]);
    expect(checkMusic({ s: "w G3+E4+A4+C5" }, [{ rule: "drop", how: "drop2" }]).length).toBe(1);
  });
});

describe("what the lessons say of the scales", () => {
  const pcs = (t: string, id: Parameters<typeof scalePcs>[1]) => scalePcs(`${t}4`, id);
  const same = (a: number[], b: number[]) => [...a].sort((x, y) => x - y).join() === [...b].sort((x, y) => x - y).join();
  it("finds six chords in one melodic minor", () => {
    const c = pcs("C", "melodicMinor");
    for (const [t, id] of [["D", "dorianFlat2"], ["Eb", "lydianAug"], ["F", "overtone"], ["A", "locrianNat2"], ["B", "altered"]] as const) expect(same(c, pcs(t, id)), id).toBe(true);
  });
  it("makes the sixth-diminished scale of two chords", () => {
    const both = [...midis("C4 E4 G4 A4"), ...midis("B4 D4 F4 Ab4")].map((x) => x % 12);
    expect(same(pcs("C", "sixthDim"), both)).toBe(true);
    expect(same(pcs("C", "minorSixthDim"), [...midis("C4 Eb4 G4 A4"), ...midis("B4 D4 F4 Ab4")].map((x) => x % 12))).toBe(true);
  });
  it("has three diminished scales and two of whole tones", () => {
    expect(new Set(KEYS.map((k) => [...pcs(k, "octatonic")].sort((a, b) => a - b).join())).size).toBe(3);
    expect(new Set(KEYS.map((k) => [...pcs(k, "wholeTone")].sort((a, b) => a - b).join())).size).toBe(2);
    expect(same(pcs("G", "octatonic"), pcs("Ab", "wholeHalf"))).toBe(true);
  });
  it("lowers one note of a diminished chord and gets a dominant, four times", () => {
    const dim = midis("B3 D4 F4 Ab4");
    const roots = dim.map((_, i) => (dim[i] + 11) % 12);
    roots.forEach((r, i) => {
      const name = KEYS[r];
      expect(misfit(readSymbol(`${name}7`), dim.map((x, k) => (k === i ? x - 1 : x))), name).toBeNull();
    });
  });
});

describe("building from a symbol", () => {
  it("spells and stacks", () => {
    const t = (sym: string, x: string) => pile(sym, x, 52).map((p) => `${"CDEFGAB"[p.letter]}${p.alter}${p.octave}`).join(" ");
    expect(t("Dm7", "3 5 7 9")).toBe("F03 A03 C04 E04");
    expect(t("Bb7", "7 9 3 13")).toBe("A-13 C04 D04 G04");
  });
  it("fits its symbol in every key", () => {
    for (let pc = 0; pc < 12; pc++) for (const minor of [false, true]) for (const x of twoFiveOne(pc, minor)) {
      const names = ["1", "3", "7"].map((n) => (n === "7" && x.endsWith("m6") ? "6" : n)).concat(x.endsWith("alt") ? ["♭9"] : x.endsWith("b5") ? ["5"] : []);
      expect(misfit(readSymbol(x), names.map((n) => midiOf(toneOf(x, n, 48)))), x).toBeNull();
      for (const n of names) expect(Math.abs(toneOf(x, n, 48).alter)).toBeLessThanOrEqual(1);
      expect(sortOf(readSymbol(x))).toBeDefined();
    }
  });
});

describe("the labs, in every key", () => {
  const clean = (m: Music, w: Parameters<typeof checkMusic>[1], name: string, only?: (c: number) => boolean) => {
    const cols = only && readMusic(m).onsets.map((_, c) => c).filter(only);
    expect(checkMusic(m, cols ? w.map((x) => ({ ...x, cols })) : w).map((r) => r.message), name).toEqual([]);
    for (const c of readMusic(m).chords) for (const p of c) expect(midiOf(p), name).toSatisfy((x: number) => x >= 28 && x <= 96);
  };
  const HOMES = KEYS.map((_, i) => i);
  it("1: two voices that fall in turns", () => {
    for (const h of HOMES) for (const f of [0, 1]) clean(guideMusic(h, f), [{ rule: "fits" }, { rule: "guide" }, { rule: "gaps", min: 4, voices: ["s"] }], `${KEYS[h]} ${f}`);
  });
  it("2: every tower of colours is what its symbol says", () => {
    const pick = (l: string[][]): string[][] => l.reduce<string[][]>((a, g) => a.flatMap((x) => [x, ...g.map((y) => [...x, y])]), [[]]);
    for (const [base, groups] of [["maj7", [["9"], ["♯11"], ["13"]]], ["m7", [["9"], ["11"], ["13"]]], ["7", [["9", "♭9", "♯9"], ["♯11"], ["13", "♭13"]]]] as const)
      for (const on of pick(groups.map((g) => [...g]))) {
        const sym = colourSymbol("C", base, on)!;
        expect(misfit(readSymbol(sym), ["1", "3", "7", ...on].map((x) => midiOf(toneOf(`C${base}`, x, 48)))), `${sym} ${on}`).toBeNull();
      }
    expect(colourSymbol("C", "maj7", ["11"])).toBeNull();
  });
  it("3: names a triad over a bass", () => {
    for (const t of [0, 5, 7, 10]) for (const b of HOMES) {
      const as = slashOf(t, b).as;
      if (!as || as === "/") continue;
      const heard = [48 + b, 72 + t, 76 + t, 79 + t];
      expect(misfit(readSymbol(bassName(t, b) + as), heard, true), `${KEYS[t]}/${bassName(t, b)}`).toBeNull();
    }
  });
  it("4: a left hand without roots", () => {
    for (const h of HOMES) for (const f of [0, 1]) for (const minor of [false, true]) {
      const { music, low, high } = rootlessMusic(h, f, minor, true);
      clean(music, [{ rule: "fits" }, { rule: "guide" }, { rule: "smooth", max: 3, voices: ["s"] }], `${KEYS[h]} ${f} ${minor}`);
      expect(low).toBeGreaterThanOrEqual(43);
      expect(high).toBeLessThanOrEqual(74);
    }
  });
  it("5: any of the four dominants may be changed", () => {
    for (let k = 0; k < 16; k++) clean(subMusic([0, 1, 2, 3].map((i) => !!(k & (1 << i)))), [{ rule: "fits" }], `${k}`);
  });
  it("6: finds the note that rubs", () => {
    expect(placeOf("Cmaj7", 65)).toBe("care");
    expect(placeOf("G7", 72)).toBe("care");
    expect(placeOf("Cmaj7#11", 66)).toBe("chord");
    expect([62, 64, 65, 67, 69, 71, 72].map((m) => placeOf("Dm7", m)).join(" ")).toBe("chord scale chord scale chord scale chord");
    expect(placeOf("Dm7", 61)).toBe("out");
  });
  it("7: four notes under six symbols", () => {
    for (const t of HOMES) MINOR_BASSES.forEach((_, k) => {
      const { music, sym } = minorVoicing(t, k);
      clean(music, [{ rule: "fits", loose: true }, { rule: "scale", tonic: KEYS[t], scale: "melodicMinor" }], sym);
      if (!sym.endsWith("m7b5")) clean(music, [{ rule: "fits" }], sym);
    });
  });
  it("8: a shape that climbs inside one scale", () => {
    FOUR_ROOTS.forEach((x, k) => clean(thirdsMusic(k), [{ rule: "scale", tonic: "G", scale: "octatonic" }, { rule: "fits", loose: true }, { rule: "parallel", voices: ["s"] }], x));
  });
  it("9: triads over a dominant", () => {
    const yes = (minor: boolean) => HOMES.filter((x) => upperOver(x, minor).sym).map((x) => upperOver(x, minor).name);
    expect(yes(false)).toEqual(["I", "II", "♭III", "♯IV", "♭VI", "VI"]);
    expect(yes(true)).toEqual(["i", "♭ii", "♭iii", "♯iv", "v", "vi"]);
    expect(["II", "♭VI", "VI"].map((n) => upperOver(HOMES.find((x) => upperOver(x, false).name === n)!, false).sym)).toEqual(["C13#11", "C7alt", "C13b9"]);
    expect(upperOver(6, true).sym).toBe("C13b9");
    for (const x of HOMES) for (const m of [false, true]) if (upperOver(x, m).sym) clean(upperOver(x, m).music, [{ rule: "fits" }, { rule: "upper", are: [upperOver(x, m).name], voices: ["s"] }], upperOver(x, m).name);
  });
  it("10: one shape in motion", () => {
    for (const s of [0, 1, 2]) {
      clean(planeMusic(s, 0), [{ rule: "scale", tonic: "D", scale: "dorian" }], `${s}`);
      for (const w of [1, 2]) clean(planeMusic(s, w), [{ rule: "parallel", voices: ["s"] }], `${s} ${w}`);
    }
  });
  it("11: a diminished chord opens to four dominants", () => {
    const got = DIMS.map((_, d) => [0, 1, 2, 3].map((k) => dimMusic(d, k)));
    for (const x of got.flat()) clean(x.music, [{ rule: "fits" }, { rule: "count", n: 4 }], x.sym);
    expect(got[0].map((x) => x.sym)).toEqual(["Bb7", "Db7", "E7", "G7"]);
    expect(new Set(got.flat().map((x) => x.sym)).size).toBe(12);
  });
  it("12: how many semitones bring the chord to the beat", () => {
    const five = (w: number, from: number, adds: boolean[]) => [0, 2, 4, 6, 8].every((c) => halfMusic(w, from, adds).good[c]);
    // G7: one, between the root and the seventh, from every note of the chord
    for (const from of [0, 1, 3, 5]) {
      expect(five(0, from, [true, false, false]), HALVES[0].names[from]).toBe(true);
      expect(five(0, from, [false, false, false])).toBe(false);
    }
    // from the others nothing is added, and the next bar begins on the chord
    for (const from of [2, 4, 6]) expect(halfMusic(0, from, [false, false, false]).good[8], HALVES[0].names[from]).toBe(true);
    // the major scale: one, between the sixth and the fifth
    for (const from of [0, 2, 3, 5]) expect(five(1, from, [true]), HALVES[1].names[from]).toBe(true);
  });
  it("13: a sixth chord and a diminished one, by turns", () => {
    for (const t of SIX_KEYS) for (const minor of [false, true]) {
      const six = `${KEYS[t]}${minor ? "m6" : "6"}`;
      const dim = `${KEYS[(t + 11) % 12]}dim7`;
      for (let k = 0; k < 8; k++) clean(sixMusic(t, minor, "step", k), [{ rule: "fits", to: k % 2 ? dim : six }, { rule: "count", n: 4 }, { rule: "drop", how: "close" }], `${six} ${k}`);
      clean(sixMusic(t, minor, "up"), [{ rule: "slide", tonic: KEYS[t], scale: minor ? "minorSixthDim" : "sixthDim", voices: ["s"] }], six);
      clean(sixMusic(t, minor, "apart"), [{ rule: "contrary" }, { rule: "fits", loose: true, to: [six, dim, six, dim, six, dim, six, dim, six].join(" ") }], six);
    }
  });
  it("14: voicings that walk", () => {
    MOVERS.forEach((m, k) => {
      const w = { tonic: KEYS[m.tonic], scale: (m.minor ? "minorSixthDim" : "sixthDim") as "sixthDim" };
      clean(moveMusic(k, null), [{ rule: "slide", ...w, voices: ["s"] }, { rule: "fits", to: m.sym, cols: [0, 2, 4], loose: true }], m.sym);
      clean(moveMusic(k, null), [{ rule: "fits", to: m.six, voices: ["s"], cols: [0, 2, 4] }], m.sym);
      for (const b of [0, 1, 2, 3]) clean(moveMusic(k, b), [{ rule: "scale", ...w, voices: ["s"] }, { rule: "count", n: 4, voices: ["s"] }], `${m.sym} ${b}`);
    });
  });
  it("15: a melody in blocks", () => {
    PHRASES.forEach((p, k) => {
      clean(blockMusic(k, "close"), [{ rule: "drop", how: "close", voices: ["s"] }, { rule: "count", n: 4, voices: ["s"] }], p.he);
      clean(blockMusic(k, "drop2"), [{ rule: "drop", how: "drop2", voices: ["s", "t"] }], p.he);
      clean(blockMusic(k, "octave"), [{ rule: "apart", semis: 0, voices: ["s", "t"] }], p.he);
    });
  });
  it("16: three left hands under one tune", () => {
    ROADS.forEach((r, k) => {
      for (const how of ["shell", "tenth", "stride"] as const) {
        const m = leftMusic(k, how, true);
        clean(m, [{ rule: "clear", min: 1 }, { rule: "inside", voices: ["b"] }], `${r.he} ${how}`);
        clean(leftMusic(k, how, false), [{ rule: "fits", loose: true }, { rule: "low", min: 3 }], `${r.he} ${how}`, how === "stride" ? (c) => readMusic(leftMusic(k, how, false)).chords[c].length > 1 : undefined);
      }
    });
  });
  it("17: chords exactly where they were put", () => {
    const places = (h: boolean[]) => [0, 1].map((b) => h.slice(b * 8, b * 8 + 8).flatMap((x, i) => (x ? [1 + i / 2] : [])));
    const some = [...PATTERNS.map((p) => p.hits), hitsAt(), hitsAt(0), hitsAt(15), hitsAt(1, 2, 3, 4, 5), hitsAt(6, 7, 8, 9), Array(16).fill(true), hitsAt(0, 5, 7, 12)];
    for (const h of some) for (const feel of [0, 1]) {
      const m = compMusic(h, feel);
      expect(strikesOf(m, ["s"])).toEqual([...places(h), ...places(h)]);
      expect(readMusic(m).bars).toEqual([4, 4, 4, 4]);
      const r = readMusic(m);
      const struck = r.onsets.map((_, c) => c).filter((c) => r.lines[0][c]);
      const x = checkMusic(m, [{ rule: "fits", voices: ["s"], cols: struck }]);
      // a tie into a bar already belongs to it, and nothing else may be foreign
      expect(x, JSON.stringify(h)).toEqual([]);
    }
  });
  it("18: charts of twelve, eight and eight bars", () => {
    expect(FORMS.map((f) => new Set(f.stages.map((s) => s.changes.split("|").length)))).toEqual([new Set([12]), new Set([8]), new Set([8])]);
    for (const f of FORMS) for (const s of f.stages) clean(chartMusic(s.changes), [{ rule: "fits", loose: true }, { rule: "inside", voices: ["b"] }], `${f.he} ${s.he}`);
  });
  it("19: three homes in every key", () => {
    expect(giantChanges(0, 3)).toBe("Dm7 Eb7 | Abmaj7 B7 | Emaj7 G7 | Cmaj7");
    for (const t of CENTRES) {
      const c = centresOf(t);
      expect(c.map((x, i) => (c[(i + 1) % 3] - x + 12) % 12)).toEqual([8, 8, 8]);
      GIANT.forEach((_, k) => clean(chartMusic(giantChanges(t, k), 104), [{ rule: "fits", loose: true }, { rule: "smooth", max: 7, voices: ["s"] }], `${KEYS[t]} ${k}`));
    }
  });
  it("20: one tune in five ways", () => {
    const top = (m: Music) => { const r = readMusic(m); return r.voices[0].notes.map((n) => { const all = n.p ? [n.p, ...(n.more ?? [])].map(midiOf) : []; return Math.max(...all); }); };
    const tune = top({ meter: [4, 4], s: TUNE });
    FIVE.forEach((x) => {
      const got = top(x.music);
      expect(got, x.he).toEqual(tune);
      clean(x.music, [{ rule: "fits", loose: true, voices: x.music.t ? ["t", "b"] : ["b"] }], x.he);
    });
    clean(FIVE[2].music, [{ rule: "fits" }], "upper", (c) => readMusic(FIVE[2].music).chords[c].length > 4);
    clean(FIVE[4].music, [{ rule: "fits" }], "new");
  });
  it("21: four voices, and which of them went down", () => {
    const pcs = (c: SpelledPitch[]) => c.map((p) => midiOf(p) % 12).sort((a, b) => a - b).join();
    for (let k = 0; k < 12; k++) for (const minor of [false, true]) {
      const close = spreadMusic(k, minor, "close").chords;
      for (const how of ["close", "drop2", "drop3", "drop24"] as Open[]) {
        const { music, chords } = spreadMusic(k, minor, how);
        const name = `${KEYS[k]} ${minor} ${how}`;
        clean(music, [{ rule: "fits" }, { rule: "guide" }], name);
        chords.forEach((c, i) => {
          expect(pcs(c), name).toBe(pcs(close[i]));
          expect(midiOf(c[4]), name).toBe(midiOf(close[i][4]));
          const m = c.map(midiOf);
          expect(new Set(m).size, name).toBe(5);
          expect(m[1] - m[0], name).toBeGreaterThanOrEqual(7);
          expect(m[0], name).toBeGreaterThanOrEqual(31);
          expect(m[4], name).toBeLessThanOrEqual(79);
        });
      }
    }
  });
  it("22: a figure that faces the clave, and a bass that comes early", () => {
    const eighths = (at: number[]) => [0, 1].map((b) => at.filter((x) => x >> 3 === b).map((x) => 1 + (x % 8) / 2));
    const turn = (at: number[]) => at.map((x) => (x + 8) % 16).sort((a, b) => a - b);
    expect(turn(CLAVE["2-3"])).toEqual(CLAVE["3-2"]);
    expect(turn(MONTUNO["2-3"])).toEqual(MONTUNO["3-2"]);
    for (const road of SALSA) for (const way of ["2-3", "3-2"] as const) for (const left of ["double", "bass"] as const) {
      const m = montunoMusic(road, way, left);
      const bars = road.halves.length / 2;
      expect(readMusic(m).bars).toEqual(Array(bars).fill(4));
      clean(m, [{ rule: "strikes", at: eighths(MONTUNO[way]), voices: ["s"] }], `${road.he} ${way}`);
      if (left === "bass") clean(m, [{ rule: "strikes", at: [[1, 2.5, 4], ...Array(bars - 1).fill([2.5, 4])], voices: ["b"] }], road.he);
      // what the hands play is what is written over them, or what comes an eighth later
      const r = readMusic(m);
      const struck = handsOf(road, way).map((s) => r.onsets.findIndex((o) => Math.abs(o - s.at / 2) < 1e-6)).slice(0, -1);
      clean(m, [{ rule: "fits", loose: true, voices: ["s"], cols: struck }], `${road.he} ${way} ${left}`);
      handsOf(road, way).forEach((s, i, all) => { if (i && all[i - 1].outer === s.outer) expect(s.at % 16, `${way} ${s.at}`).toBe(way === "2-3" ? 0 : 8); });
    }
  });
});
