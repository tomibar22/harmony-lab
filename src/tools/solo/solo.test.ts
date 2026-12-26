import { describe, expect, it } from "vitest";
import { misfit, readSymbol, rootPc, sortOf } from "../../twentieth/engine/symbols";
import { readMusic } from "../../twentieth/engine/music";
import { midiOf } from "../../workbook/pitch";
import { toMusicXml } from "../harmonizer/musicxml";
import { TOUR } from "../piano/drills";
import { Home, barText, belongs, carryChart, chartText, coloursOf, guessHome, homeKey, ideasAfter, mod12, readChart, readChord, round } from "./chart";
import { FLOOR, LEN, StyleId, fieldOf } from "./hands";
import { sing } from "./line";
import { Right, STYLES, Wish, heardAt, pageOf, soundOf, unpack } from "./page";
import { add, change, drop, fromLink, linkOf, newId, readMine, rootsIn, split, twice } from "./mine";
import { ROADS } from "./roads";
import { judge, storyOf, tellCell } from "./words";

const C: Home = { sharps: 0, mode: "major" };
const Am: Home = { sharps: 0, mode: "minor" };

describe("reading a progression", () => {
  const SAME: [string, string][] = [
    ["Dm7", "Dm7"], ["D-7", "Dm7"], ["Dmin7", "Dm7"], ["dm7", "Dm7"], ["CΔ", "Cmaj7"], ["CΔ7", "Cmaj7"], ["CM7", "Cmaj7"], ["Cma7", "Cmaj7"], ["Cmaj", "Cmaj7"], ["C^7", "Cmaj7"], ["C", "C"], ["Bø", "Bm7b5"], ["Bm7♭5", "Bm7b5"], ["B-7b5", "Bm7b5"], ["Bh7", "Bm7b5"],
    ["B♭7", "Bb7"], ["bb7", "Bb7"], ["F♯o7", "F#dim7"], ["F#dim", "F#dim7"], ["G7(b9)", "G7b9"], ["G7#5#9", "G7alt"], ["Galt", "G7alt"], ["G7alt", "G7alt"], ["G+7", "G7#5"], ["G7sus4", "G7sus"], ["Gsus", "G7sus"], ["G9sus4", "G7sus"], ["C6/9", "C69"], ["C69", "C69"],
    ["Am(maj7)", "AmmM7".replace("mm", "m")], ["AmM7", "AmM7"], ["A-Δ7", "AmM7"], ["Cmaj7/E", "Cmaj7/E"], ["Dm7/g", "Dm7/G"], ["C7b5", "C7#11"], ["E7#9", "E7#9"], ["Cm6", "Cm6"], ["Cmi6", "Cm6"], ["Cm9", "Cm9"],
  ];
  it.each(SAME)("%s", (a, b) => expect(readChord(a, C)).toBe(b));
  it.each([["ii7", "Dm7"], ["V7", "G7"], ["Imaj7", "Cmaj7"], ["I", "Cmaj7"], ["iim7", "Dm7"], ["bVImaj7", "Abmaj7"], ["bII7", "Db7"], ["vi", "Am7"], ["VI7b9", "A7b9"], ["viiø", "Bm7b5"], ["#ivø7", "F#m7b5"], ["#io7", "C#dim7"]])("degree %s in C", (a, b) => expect(readChord(a, C)).toBe(b));
  it.each([["ii", "Bm7b5"], ["V", "E7b9"], ["i", "Am6"], ["VI", "Fmaj7"], ["iv7", "Dm7"], ["bII", "Bbmaj7"]])("degree %s in A minor", (a, b) => expect(readChord(a, Am)).toBe(b));
  it.each(["H7", "Dm8", "שלום", "C//E", "Cfoo", "7", "G7b99"])("%s is not a chord", (a) => expect(readChord(a, C)).toBeNull());
  it("shares out the beats", () => {
    const lens = (t: string) => readChart(t, C).bars.map((b) => b.map((s) => s.beats).join());
    expect(lens("Dm7 G7 | Cmaj7")).toEqual(["2,2", "4"]);
    expect(lens("Dm7 G7 Db7 | C . . G7 | C Am7 Dm7 G7")).toEqual(["2,1,1", "3,1", "1,1,1,1"]);
    expect(lens("Dm7 G7 Cmaj7")).toEqual(["4", "4", "4"]);
    expect(lens("Dm7 G7\nCmaj7 | %")).toEqual(["2,2", "4", "4"]);
    expect(lens("|: Dm7 | G7 :|")).toEqual(["4", "4"]);
    expect(lens("Dm7 | . G7")).toEqual(["4", "2,2"]);
  });
  it("says what it could not read, and keeps the rest", () => {
    const t = readChart("Dm7 xx | Cmaj7", C);
    expect(t.slips).toHaveLength(1);
    expect(t.slips[0]).toMatchObject({ bar: 1, word: "xx" });
    expect(chartText(t.bars)).toBe("Dm7 | Cmaj7");
    expect(readChart("A7 D7 G7 C7 F7 | C", C).slips).toHaveLength(1);
    expect(readChart("", C)).toEqual({ bars: [], slips: [] });
    expect(readChart("% | C", C).bars).toHaveLength(1);
    expect(readChart(Array(60).fill("C7").join("|"), C).bars).toHaveLength(48);
  });
  it("writes what it reads", () => {
    for (const r of ROADS) {
      const t = readChart(r.text, r.home);
      expect(t.slips, r.id).toEqual([]);
      expect(readChart(chartText(t.bars), r.home).bars).toEqual(t.bars);
    }
    for (const x of ["A7 . . D7", "A7 D7 . G7", "A7 . D7 G7", "A7 D7 G7 C7"]) expect(barText(readChart(`${x} | C`, C).bars[0])).toBe(x);
  });
});

describe("keys", () => {
  it("finds the home of every progression that has one", () => {
    for (const r of ROADS.filter((x) => !["chain", "bluesm", "thirds"].includes(x.id))) expect(guessHome(readChart(r.text, r.home).bars), r.id).toEqual(r.home);
  });
  it("goes through twelve keys by fourths and comes home the same", () => {
    for (const r of ROADS) {
      const bars = readChart(r.text, r.home).bars;
      const keys = round(r.home);
      expect(new Set(keys.map((k) => k.sharps)).size).toBe(12);
      for (const k of keys) {
        const there = carryChart(bars, r.home, k);
        const back = carryChart(there, k, r.home);
        there.flat().forEach((x) => expect(() => readSymbol(x.sym)).not.toThrow());
        expect(back.flat().map((x) => rootPc(readSymbol(x.sym)))).toEqual(bars.flat().map((x) => rootPc(readSymbol(x.sym))));
        expect(there.flat().every((x) => !/^(E#|B#|Fb|.##|.bb)/.test(x.sym)) || k.sharps === 6, `${r.id} ${k.sharps}: ${chartText(there)}`).toBe(true);
      }
    }
  });
  it("offers chords that can be read, in every key", () => {
    for (const h of TOUR) for (const q of [null, "m7", "7", "maj7", "m7b5", "dim7", "m6", "7alt", "7sus", "6", "", "m"]) for (const root of ["C", "F#", "Bb", "Eb"]) {
      const ideas = ideasAfter(q === null ? null : root + q, h);
      expect(ideas.length).toBeGreaterThan(1);
      ideas.flatMap((i) => i.syms).forEach((s) => expect(readChord(s, h), s).toBe(s));
      if (q !== null) coloursOf(root + q).forEach((s) => expect(() => readSymbol(s)).not.toThrow());
    }
    expect(ideasAfter("Dm7", C)[0].syms).toEqual(["G7"]);
    expect(ideasAfter("G7", C)[0].syms).toEqual(["Cmaj7"]);
    expect(ideasAfter("Bm7b5", Am)[0].syms).toEqual(["E7b9"]);
  });
});

const wish = (id: string, style: StyleId, variant: number, home?: Home, right: Right = "line", seed = 0): Wish => {
  const r = ROADS.find((x) => x.id === id)!;
  const bars = readChart(r.text, r.home).bars;
  return { bars: home ? carryChart(bars, r.home, home) : bars, home: home ?? r.home, style, variant, start: "near", right, seed, tune: r.tune ? { text: r.tune, home: r.home } : undefined };
};
const EVERY = STYLES.flatMap((s) => (s.variants ?? [""]).map((_, v) => [s.id, v] as [StyleId, number]));

describe.each(EVERY)("the left hand: %s %i", (style, variant) => {
  it("fits every chord, bar and register, in every key", () => {
    for (const r of ROADS) for (const home of round(r.home)) {
      const at = `${r.id} ${home.sharps}`;
      const { hands, music, total } = pageOf(wish(r.id, style, variant, home, "none"));
      expect(hands.cells.reduce((a, c) => a + LEN[c.v], 0), at).toBeCloseTo(total);
      readMusic(music).allBars.forEach((v) => v.forEach((b) => expect(b).toBeCloseTo(4)));
      hands.voiced.forEach((v, i) => {
        const m = v.ps.map(midiOf);
        const { s } = hands.places[i];
        expect(misfit({ ...s, bass: undefined }, [...m, rootPc(s) + 24]), `${at} ${hands.places[i].sym} ${v.names}`).toBeNull();
        expect(m[0]).toBeGreaterThanOrEqual(FLOOR[0]);
        expect(m[0]).toBeLessThanOrEqual(FLOOR[1]);
        expect(m[m.length - 1] - m[0]).toBeLessThanOrEqual(12);
        m.forEach((x, k) => k && expect(x).toBeGreaterThan(m[k - 1]));
      });
      const heard = new Set(hands.cells.map((c) => c.place));
      expect(heard.size).toBe(hands.places.length);
      for (const c of hands.cells) {
        const m = c.ps.map(midiOf);
        if (!m.length) continue;
        const p = hands.places[c.place];
        expect(m[0]).toBeGreaterThanOrEqual(28);
        if (c.what === "root") expect(mod12(m[0])).toBe(p.s.bass ? mod12(midiOf(p.s.bass)) : rootPc(p.s));
        if (c.what === "harp" || c.what === "fifth" || c.what === "tone") expect(misfit(p.s, m, true), `${at} ${p.sym} ${c.what}`).toBeNull();
        // nothing close together in the depths
        m.forEach((x, k) => k && m[k - 1] < 45 && x < 48 && expect(x - m[k - 1]).toBeGreaterThanOrEqual(7));
      }
    }
  });
});

describe("the hand moves little", () => {
  it("ii–V–I keeps two notes and moves the others by a step", () => {
    for (const home of round(C)) for (const start of ["near", "third", "seventh"] as const) {
      const v = pageOf({ ...wish("251", "ballad", 0, home, "none"), start }).hands.voiced.map((x) => x.ps.map(midiOf));
      for (const [a, b] of [[v[0], v[1]], [v[1], v[2]]]) {
        const moves = a.map((x, k) => Math.abs(x - b[k]));
        expect(Math.max(...moves), `${home.sharps} ${start}`).toBeLessThanOrEqual(2);
      }
    }
  });
  it("starts from the note that was asked for", () => {
    for (const home of round(C)) {
      expect(pageOf({ ...wish("251", "ballad", 0, home), start: "third" }).hands.voiced[0].form).toBe(0);
      expect(pageOf({ ...wish("251", "ballad", 0, home), start: "seventh" }).hands.voiced[0].form).toBe(1);
    }
  });
  it("does not stand still on a chord that goes on", () => {
    const v = pageOf(wish("chain", "ballad", 0)).hands.voiced;
    for (let i = 0; i < 8; i += 2) expect(v[i].form).not.toBe(v[i + 1].form);
  });
});

describe("arpeggios and walking", () => {
  it("an arpeggio has no small interval under C3", () => {
    for (const r of ROADS) for (const home of round(r.home)) {
      const { hands } = pageOf(wish(r.id, "harp", 0, home, "none"));
      hands.cells.forEach((c, i) => {
        const next = hands.cells[i + 1];
        if (!next || next.place !== c.place) return;
        const [a, b] = [midiOf(c.ps[0]), midiOf(next.ps[0])].sort((x, y) => x - y);
        if (a < 48 && b < 48) expect(b - a, `${r.id} ${home.sharps} ${hands.places[c.place].sym}`).toBeGreaterThanOrEqual(6);
      });
    }
  });
  it("a walking bass says the root, never stands, and steps into the next chord", () => {
    let [close, all] = [0, 0];
    for (const r of ROADS) for (const home of round(r.home)) for (const variant of [0, 1]) {
      const { hands } = pageOf(wish(r.id, "walking", variant, home, "none"));
      const { cells, places } = hands;
      cells.forEach((c, i) => {
        const first = cells.findIndex((x) => x.place === c.place) === i;
        if (first) expect(c.what).toBe("root");
        const next = cells[i + 1];
        if (!next) return;
        const d = Math.abs(midiOf(next.ps[0]) - midiOf(c.ps[0]));
        if (next.what !== "again" && places[c.place].beats > 1) expect(d, `${r.id} ${home.sharps} ${places[c.place].sym}`).toBeGreaterThan(0);
        expect(d).toBeLessThanOrEqual(12);
        if (next.place !== c.place && places[c.place].beats > 1) {
          all++;
          if (d <= 2) close++;
        }
        if (c.what === "scale") {
          const pcs = fieldOf(places[c.place], home).tones.map((p) => mod12(midiOf(p)));
          expect(pcs).toContain(mod12(midiOf(c.ps[0])));
        }
      });
    }
    expect(close / all).toBeGreaterThan(0.75);
  });
});

describe("the right hand", () => {
  it("a made-up line leans on the chord and stays above the other hand", () => {
    for (const r of ROADS) for (const home of [r.home, round(r.home)[5]]) for (const seed of [0, 1, 2]) for (const calm of [true, false]) {
      const { hands } = pageOf(wish(r.id, "ballad", 0, home, "none"));
      const { notes } = sing(hands, home, seed, calm);
      for (const n of notes) {
        const p = hands.places[n.place];
        const x = mod12(midiOf(n.p) - rootPc(p.s));
        const { must, may } = sortOf(p.s);
        expect(Math.abs(n.p.alter)).toBeLessThan(2);
        if (n.strong) expect(x === 0 || must.includes(x) || may.includes(x), `${r.id} ${home.sharps} ${seed} ${p.sym} +${x}`).toBe(true);
        expect(midiOf(n.p)).toBeGreaterThan(midiOf(hands.voiced[n.place].ps.slice(-1)[0]));
      }
    }
  });
  it("another number, another line; the same number, the same line", () => {
    const a = pageOf(wish("251", "ballad", 0, C, "line", 1)).music.s;
    expect(pageOf(wish("251", "ballad", 0, C, "line", 1)).music.s).toBe(a);
    expect(new Set([1, 2, 3, 4, 5, 6].map((s) => pageOf(wish("251", "ballad", 0, C, "line", s)).music.s)).size).toBeGreaterThan(4);
  });
  it("tunes agree with their chords and do not touch the left hand", () => {
    for (const r of ROADS.filter((x) => x.tune)) for (const home of round(r.home)) {
      const { music, hands } = pageOf(wish(r.id, "ballad", 0, home, "tune"));
      const v = readMusic(music);
      let t = 0;
      for (const n of v.voices[0].notes) {
        const place = hands.places.filter((p) => p.at <= t + 1e-6).slice(-1)[0];
        t += n.dur;
        if (!n.p) continue;
        const x = mod12(midiOf(n.p) - rootPc(place.s));
        const { must, may } = sortOf(place.s);
        if (n.dur >= 2) expect(x === 0 || must.includes(x) || may.includes(x), `${r.id} ${place.sym} +${x}`).toBe(true);
        expect(midiOf(n.p), `${r.id} ${home.sharps} ${place.sym}`).toBeGreaterThan(midiOf(hands.voiced[hands.places.indexOf(place)].ps.slice(-1)[0]));
        expect(midiOf(n.p)).toBeLessThanOrEqual(90);
      }
    }
  });
});

describe("the page and its sound", () => {
  it("every way to play every progression can be written and heard", () => {
    for (const r of ROADS) for (const [style, variant] of EVERY) for (const right of ["line", "guides", "none", ...(r.tune ? ["tune"] : [])] as Right[]) {
      const p = pageOf(wish(r.id, style, variant, undefined, right));
      const v = readMusic(p.music);
      v.allBars.forEach((bars) => expect(bars).toHaveLength(p.total / 4));
      const seq = soundOf([p, p], STYLES.find((s) => s.id === style)!, { left: true, right: true });
      const idx = seq.flatMap((e) => (e.idx === undefined ? [] : [unpack(e.idx)]));
      expect(idx.filter((x) => x.page === 1)).toHaveLength(v.onsets.length);
      expect(Math.max(...seq.map((e) => e.time + e.dur))).toBeLessThanOrEqual(4 + 2 * p.total + 0.2);
      expect(seq.every((e) => e.dur > 0 && (e.vel ?? 0.5) <= 1)).toBe(true);
    }
  });
  it("symbols outside the presets work too", () => {
    const { bars, slips } = readChart("Cmaj7/E Am7 Dm7 G7sus | C6/9 . . Csusb9 | F#m11 B13b9 | Em(maj7) | Ebmaj7#5 Ab7#11 | Dmaj7#11 | G13#11 G7#5 | C Fm | Bbmaj13 A7b13", C);
    expect(slips).toEqual([]);
    for (const [style, variant] of EVERY) {
      const p = pageOf({ bars, home: C, style, variant, start: "near", right: "line", seed: 3 });
      expect(readMusic(p.music).allBars.every((v) => v.every((b) => Math.abs(b - 4) < 1e-6))).toBe(true);
      for (const c of p.hands.cells) for (const q of c.ps) expect(Math.abs(q.alter)).toBeLessThan(2);
    }
    expect(belongs("Dm7", C)).toBe(true);
    expect(LEN.q).toBe(1);
  });
});

describe("a progression of one's own", () => {
  const bars = readChart("Dm7 G7 | Cmaj7 | A7 . . D7", C).bars;
  it("every bar still has four beats after every change", () => {
    const whole = (b: typeof bars) => b.forEach((x) => expect(x.reduce((a, s) => a + s.beats, 0)).toBe(4));
    bars.forEach((b, bar) => b.forEach((s, k) => {
      whole(change(bars, { bar, k }, "F7"));
      const d = drop(bars, { bar, k });
      whole(d.bars);
      expect(d.bars[d.at.bar]?.[d.at.k]).toBeDefined();
      const h = split(bars, { bar, k }, "E7");
      if (s.beats === 1) return void expect(h).toBeNull();
      whole(h!.bars);
      expect(h!.bars[h!.at.bar][h!.at.k].sym).toBe("E7");
      expect(readChart(chartText(h!.bars), C).bars).toEqual(h!.bars);
      expect(readChart(chartText(d.bars), C).bars).toEqual(d.bars);
    }));
    whole(add(bars, 0, ["Em7", "A7"])!.bars);
    expect(twice(bars, 1)).toHaveLength(4);
    const full = Array.from({ length: 48 }, () => bars[1]);
    expect(add(full, 3, ["C6"])).toBeNull();
    expect(twice(full, 3)).toBeNull();
  });
  it("travels in a link and comes back the same", () => {
    for (const r of ROADS) {
      const m = { name: r.name, text: chartText(readChart(r.text, r.home).bars), home: r.home };
      expect(fromLink(linkOf(m))).toEqual({ ...m, auto: false });
    }
    expect(fromLink("#/tool/solo")).toBeNull();
    expect(fromLink("#/tool/solo?c=<script>&k=99M")).toBeNull();
    expect(fromLink("#/tool/solo?c=Dm7|G7|C6")).toMatchObject({ home: C, auto: true });
  });
  it("does not trust what was kept", () => {
    expect(readMine(null)).toEqual([]);
    expect(readMine([{ id: "my-1" }, 5, null, { id: "my-2", name: "x", text: "Dm7 | zzz | G7", home: C, auto: true }])).toEqual([{ id: "my-2", name: "x", text: "Dm7 | G7", home: C, auto: true }]);
    expect(newId([{ id: "my-2", name: "", text: "", home: C, auto: true }])).toBe("my-3");
  });
  it("offers twelve roots in every key", () => {
    for (const h of TOUR) expect(new Set(rootsIn(h).map((r) => rootPc(readSymbol(r)))).size).toBe(12);
  });
});

describe("listening", () => {
  it("accepts its own voicings in every key, and either form", () => {
    for (const r of ROADS) for (const home of round(r.home)) {
      const { hands } = pageOf(wish(r.id, "ballad", 0, home, "none"));
      hands.places.forEach((p, i) => {
        const ms = hands.voiced[i].ps.map(midiOf);
        const before = i ? hands.voiced[i - 1].ps.map(midiOf) : null;
        expect(judge(p, hands.voiced[i], ms, before).ok).toBe(true);
        expect(judge(p, hands.voiced[i], [...ms.slice(2).map((m) => m - 12), ...ms.slice(0, 2)], null).ok, `${r.id} ${p.sym}`).toBe(true);
        expect(judge(p, hands.voiced[i], ms.slice(1), before).ok).toBe(false);
        expect(storyOf(hands, i, home).hold).toBeTruthy();
      });
    }
  });
  it("hears a wrong note, a missing note and another colour", () => {
    const { hands } = pageOf(wish("251", "ballad", 0, C, "none"));
    const at = (i: number, ...m: number[]) => judge(hands.places[i], hands.voiced[i], m, null);
    expect(at(0, 53, 57, 61, 64).ok).toBe(false);
    expect(at(0, 53, 57, 60).say).toContain("חסר");
    expect(at(1, 53, 56, 59, 64).ok).toBe(false);
    expect(at(2, 52, 57, 59, 62).say).toContain("צבע");
  });
  it("has something to say of every note of every bass", () => {
    for (const r of ROADS) for (const [style, variant] of EVERY) {
      const { hands } = pageOf(wish(r.id, style, variant, undefined, "none"));
      hands.cells.forEach((c, k) => c.ps.length && c.what !== "chord" && expect(tellCell(hands, k)).toBeTruthy());
    }
  });
});

describe("the file for a notation program", () => {
  it("has whole bars, a symbol for every chord, and no unknown length", () => {
    for (const r of ROADS) for (const [style, variant] of EVERY.filter(([s]) => s !== "twelve")) for (const right of ["line", "guides", "none"] as Right[]) {
      const p = pageOf(wish(r.id, style, variant, undefined, right));
      const m = readMusic(p.music);
      const colOf = heardAt(p);
      const x = toMusicXml({ key: homeKey(r.home), meter: [4, 4], page: { voices: m.voices, bars: m.bars!, onsets: m.onsets, colOf }, labels: [], symbols: p.hands.places.map((q) => q.sym), ends: new Set(), title: r.name, part: "Piano" });
      expect(x).not.toMatch(/undefined|NaN/);
      expect(x.match(/<harmony /g)).toHaveLength(p.hands.places.length);
      expect(x.match(/<measure /g)).toHaveLength(p.total / 4);
    }
  });
});
