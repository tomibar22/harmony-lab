import { describe, expect, it } from "vitest";
import { note, noteText } from "../../workbook/notes";
import { midiOf, pitchFromDia } from "../../workbook/pitch";
import { BB_UNITS } from "../../bartok/registry";
import { JZ_UNITS } from "../../jazz/registry";
import { misfit, readSymbol } from "../../twentieth/engine/symbols";
import { TC_UNITS } from "../../twentieth/registry";
import { Meter, Q, barOf } from "../counterpoint/score";
import { Ask, Climb, Piece, again, compose, nudge, others, put, sing, summit } from "./compose";
import { EXAMPLES, rhythmsOf } from "./examples";
import { CLIMBS, levelText, missingText, saysOf, storyOf, textOf, titlesOf } from "./explain";
import { toMidi, toMusicXml } from "./files";
import { Under, handOf } from "./hands";
import { KINDS, Kind, Motif, SCALES, ScaleId, familyOf, homeOf, isShape, languageOf, midiOfTone, moveHome, octaveOf, pitchOfTone, toTone } from "./motif";
import { symbolOf } from "./blues";
import { captions, layPiece, perform } from "./page";
import { BLUES, CLIMAX, LENGTHS, Length, dice, pcOf, phrasesOf } from "./plan";

const motif = (notes: string, durs: string, upbeat = 0): Motif => {
  const d = durs.split(" ").map(Number);
  return { notes: notes.split(" ").map((t, i) => ({ p: note(t), dur: d[i % d.length] })), upbeat };
};
const askOf = (id: string, more: Partial<Ask> = {}): Ask => {
  const e = EXAMPLES.find((x) => x.id === id)!;
  return {
    motif: { notes: e.notes.split(" ").map((t, i) => ({ p: note(t), dur: rhythmsOf(e)[i] * Q })), upbeat: e.upbeat * Q },
    home: homeOf(e.scale, e.sharps), meter: e.meter, length: 13, climb: "steady", kinds: KINDS, ...more,
  };
};
const C = homeOf("major", 0);
const heard = (m: Motif, k: Kind, h = C, meter: Meter = [4, 4]) => {
  const s = familyOf(m, h, meter)[k];
  return isShape(s) ? s.notes.map((n) => `${midiOfTone(n, h)}:${n.dur}`).join(" ") : s.none;
};

/** What must be true of every piece the workshop hands over. */
function inspect(p: Piece) {
  const { ask } = p;
  const bar = barOf(ask.meter);
  const s = sing(p);
  // the motif opens the piece exactly as it was written
  expect(s.slice(0, ask.motif.notes.length).map((n) => noteText(n.p))).toEqual(ask.motif.notes.map((n) => noteText(n.p)));
  expect(s.slice(0, ask.motif.notes.length - 1).map((n) => n.dur)).toEqual(ask.motif.notes.slice(0, -1).map((n) => n.dur));
  // no holes, no overlaps, and the length that was asked for
  expect(s[0].at + ask.motif.upbeat).toBe(0);
  s.forEach((n, i) => { expect(n.dur).toBeGreaterThan(0); if (i) expect(n.at).toBe(s[i - 1].at + s[i - 1].dur); });
  const last = s[s.length - 1];
  expect(last.at + last.dur).toBe(ask.length * bar);
  expect([last.p.letter, last.p.alter]).toEqual([ask.home.tonic.letter, ask.home.tonic.alter]);
  // the highest note is alone, on the golden section
  expect(p.climax).toBe(CLIMAX[ask.length]);
  expect(summit(p)).toMatchObject({ alone: true, inPlace: true });
  // only the forms that were asked for
  for (const c of p.cells) if (KINDS.includes(c.shape.kind as Kind) && c.shape.kind !== "O") expect(ask.kinds).toContain(c.shape.kind);
  s.forEach((n) => { expect(midiOf(n.p)).toBeGreaterThanOrEqual(48); expect(midiOf(n.p)).toBeLessThanOrEqual(93); expect(Math.abs(n.p.alter)).toBeLessThanOrEqual(2); });
}
function inspectHands(p: Piece) {
  const bar = barOf(p.ask.meter);
  const s = sing(p);
  for (const under of ["chords", "broken", "echo"] as Under[]) {
    const h = handOf(p, under);
    expect(h[0].at).toBe(0);
    h.forEach((n, i) => {
      expect(n.ps.length).toBeGreaterThan(0);
      if (i) expect(n.at).toBe(h[i - 1].at + h[i - 1].dur);
      const ms = n.ps.map(midiOf);
      expect(Math.max(...ms) - Math.min(...ms)).toBeLessThanOrEqual(16);
      // the left hand stays under the melody
      for (const x of s) if (x.at < n.at + n.dur && x.at + x.dur > n.at) expect(Math.max(...ms)).toBeLessThan(midiOf(x.p));
    });
    const end = h[h.length - 1];
    expect(end.at + end.dur).toBe(p.ask.length * bar);
    expect(midiOf(end.ps[0]) % 12).toBe(pcOf(p.ask.home.tonic));
    expect(end.ps[0]).toMatchObject(p.ask.home.tonic);
    const sheet = layPiece(p, h);
    const all = sheet.bars.reduce((a, b) => a + b, 0);
    sheet.voices.forEach((v) => expect(v.notes.reduce((a, n) => a + n.dur, 0)).toBeCloseTo(all));
    expect(sheet.spans).toHaveLength(p.cells.length);
    sheet.spans.forEach(([a, b]) => { expect(a).toBeGreaterThanOrEqual(0); expect(b).toBeGreaterThanOrEqual(a); });
    expect(sheet.barCols.every((c) => c >= 0)).toBe(true);
    const words = captions(p, sheet, under);
    expect(words.brackets.every((b) => b.text)).toBe(true);
    const play = perform(p, h, sheet, { song: true, hand: true });
    expect(play.every((e) => e.time >= 0 && e.dur > 0 && (e.vel ?? 0.5) > 0.1 && (e.vel ?? 0.5) <= 1)).toBe(true);
    // every column of the page lights up, in order
    const lights = play.filter((e) => e.idx !== undefined);
    expect(lights.map((e) => e.idx)).toEqual(sheet.onsets.map((_, i) => i));
    lights.forEach((e, i) => i && expect(e.time).toBeGreaterThan(lights[i - 1].time));
    expect(play.filter((e) => (e.midi as number) > 0)).toHaveLength(s.length + h.reduce((a, n) => a + n.ps.length, 0));
  }
}

describe("the family", () => {
  const m = motif("C5 D5 F5 E5", "4 4 4 4");
  it("turns, stretches and cuts by the scale", () => {
    expect(heard(m, "I")).toBe("72:4 71:4 67:4 69:4");
    expect(heard(m, "R")).toBe("72:4 74:4 71:4 69:4");
    expect(heard(m, "wide")).toBe("72:4 76:4 81:4 77:4");
    expect(heard(m, "aug")).toBe("72:8 74:8 77:8 76:8");
    expect(heard(m, "dim")).toBe("72:2 74:2 77:2 76:2");
    expect(heard(m, "head")).toBe("72:4 74:4");
    expect(heard(m, "tail")).toBe("77:4 76:4");
  });
  it("is exact in the chromatic language", () => {
    const b = motif("Bb4 A4 C5 B4", "4");
    const h = homeOf("chromatic", -2);
    expect(heard(b, "I", h)).toBe("70:4 71:4 68:4 69:4");
    expect(heard(b, "R", h)).toBe("same");
    expect(heard(b, "RI", h)).toBe("same");
  });
  it("says why a form is missing", () => {
    expect(heard(motif("C5 D5 E5", "1 1 2"), "dim")).toBe("values");
    expect(heard(motif("C5 D5 E5 F5", "8 8 8 8"), "aug")).toBe("values");
  });
});

describe("the plan", () => {
  it.each(LENGTHS)("%i bars: phrases fill the piece and one of them begins at the climax", (n) => {
    for (const wide of [false, true]) {
      const ps = phrasesOf(n, wide);
      expect(ps.reduce((a, p) => a + p.bars, 0)).toBe(n);
      expect(ps.some((p) => p.from === CLIMAX[n])).toBe(true);
      expect(Math.abs(CLIMAX[n] / n - 0.618)).toBeLessThan(0.01);
    }
  });
});

describe("whole pieces", () => {
  it.each(EXAMPLES.map((e) => e.id))("%s", (id) => {
    CLIMBS.forEach((c, i) => {
      const got = compose(askOf(id, { climb: c.id, length: ([languageOf(askOf(id).home.scale) === "jazz" ? BLUES : 13, 8, 21] as Length[])[i] }), 2);
      expect(got).toHaveLength(2);
      got.forEach((p) => { inspect(p); inspectHands(p); });
    });
  }, 40000);
  it("the longest form", () => {
    for (const id of ["question", "fifth", "bach"]) compose(askOf(id, { length: 34 }), 1).forEach((p) => { inspect(p); inspectHands(p); });
  }, 40000);
  it("holds for motifs that nobody planned", () => {
    const roll = dice(77);
    const any = <T,>(xs: T[]): T => xs[Math.floor(roll() * xs.length)];
    let made = 0;
    for (let k = 0; made < 36 && k < 400; k++) {
      const meter = any<Meter>([[4, 4], [3, 4], [2, 4], [6, 8]]);
      const scale = any(SCALES).id as ScaleId;
      const home = homeOf(scale, Math.floor(roll() * 13) - 6 || 0);
      const n = 3 + Math.floor(roll() * 4);
      const notes = Array.from({ length: n }, () => { const d = 26 + Math.floor(roll() * 14); return { p: pitchFromDia(d, home.alters[d % 7] + (roll() < 0.12 ? (home.alters[d % 7] > 0 ? -1 : 1) : 0)), dur: any([1, 2, 2, 4, 4, 6, 8, 12, 16]) }; });
      const total = notes.reduce((a, x) => a + x.dur, 0);
      const upbeat = roll() < 0.4 ? notes[0].dur : 0;
      if (upbeat >= barOf(meter) || total - upbeat > 2 * barOf(meter)) continue;
      made += 1;
      const ask: Ask = { motif: { notes, upbeat }, home, meter, length: any<Length>([8, 12, 13, 21]), climb: any<Climb>(["steady", "waves", "sudden"]), kinds: KINDS.filter(() => roll() < 0.8) };
      const what = `${notes.map((x) => `${noteText(x.p)}:${x.dur}`).join(" ")} up ${upbeat} ${home.nameHe} ${meter.join("/")} ${ask.length} ${ask.climb}`;
      const got = compose(ask, 1);
      expect(got.length, what).toBe(1);
      try { inspect(got[0]); inspectHands(got[0]); } catch (e) { throw new Error(`${what}\n${(e as Error).message}`); }
    }
    expect(made).toBe(36);
  }, 60000);
  it("gives other ideas when it is asked for more", () => {
    const ask = askOf("question");
    const look = (p: Piece) => sing(p).map((n) => `${midiOf(n.p)}:${n.dur}`).join(" ");
    const all = [...compose(ask, 3, 0), ...compose(ask, 3, 3)].map(look);
    expect(new Set(all).size).toBe(all.length);
  }, 20000);
});

/** the trio: a hand without roots, and a bass that walks */
function inspectTrio(p: Piece) {
  const bar = barOf(p.ask.meter);
  const s = sing(p);
  const all = handOf(p, "jazz");
  const [comp, bass] = [all.filter((n) => !n.low), all.filter((n) => n.low)];
  for (const line of [comp, bass]) {
    expect(line[0].at).toBe(0);
    line.forEach((n, i) => i && expect(n.at).toBe(line[i - 1].at + line[i - 1].dur));
    const end = line[line.length - 1];
    expect(end.at + end.dur).toBe(p.ask.length * bar);
  }
  for (const n of bass) {
    const m = midiOf(n.ps[0]);
    expect(m).toBeGreaterThanOrEqual(28);
    expect(Math.abs(n.ps[0].alter)).toBeLessThanOrEqual(1);
    for (const x of [...s, ...comp]) if (x.at < n.at + n.dur && x.at + x.dur > n.at) for (const q of "p" in x ? [x.p] : x.ps) expect(m).toBeLessThan(midiOf(q));
  }
  for (const n of comp) for (const x of s) if (x.at < n.at + n.dur && x.at + x.dur > n.at) for (const q of n.ps) expect(midiOf(q)).toBeLessThan(midiOf(x.p));
  p.chords.forEach((c, b) => {
    const sym = readSymbol(symbolOf(c));
    const root = bass.find((n) => n.at === b * bar)!;
    const hand = comp.find((n) => n.at === b * bar)!.ps.map(midiOf);
    // the root, or the fifth of a chord that goes on
    if (!b || pcOf(p.chords[b - 1].tones[0]) !== pcOf(c.tones[0])) expect(midiOf(root.ps[0]) % 12).toBe(midiOf(sym.root) % 12);
    expect(misfit(sym, [...hand, 24 + (midiOf(sym.root) % 12)], true)).toBeNull();
  });
  const sheet = layPiece(p, all);
  const total = sheet.bars.reduce((a, b) => a + b, 0);
  expect(sheet.voices).toHaveLength(3);
  sheet.voices.forEach((v) => expect(v.notes.reduce((a, n) => a + n.dur, 0)).toBeCloseTo(total));
  expect((captions(p, sheet, "jazz") as { symbols: (string | null)[] }).symbols[sheet.barCols[0]]).toBeTruthy();
  if (p.ask.meter[1] === 8) return;
  const plain = perform(p, all, sheet, { song: true, hand: true }, { swing: true });
  const play = perform(p, all, sheet, { song: true, hand: true }, { swing: true, count: true });
  const lights = play.filter((e) => e.idx !== undefined);
  expect(lights.map((e) => e.idx)).toEqual(sheet.onsets.map((_, i) => i));
  lights.forEach((e, i) => i && expect(e.time).toBeGreaterThan(lights[i - 1].time));
  // the first downbeat comes after whole bars of counting
  const pre = p.ask.motif.upbeat / Q;
  const down = play.filter((e) => !e.perc && e.idx === undefined)[p.ask.motif.upbeat ? s.findIndex((n) => n.at === 0) : 0];
  expect(down.time % (bar / Q)).toBeCloseTo(0);
  expect(down.time).toBeCloseTo((pre ? 2 : 1) * (bar / Q));
  expect(plain.some((e) => e.perc)).toBe(false);
}

describe("jazz", () => {
  it("counts every scale by its own steps", () => {
    expect(SCALES.map((x) => octaveOf(homeOf(x.id, 0)))).toEqual([7, 7, 7, 7, 7, 7, 6, 5, 7, 8, 12]);
    for (const { id } of SCALES) if (id !== "chromatic")
      for (let k = -6; k <= 6; k++) {
        const h = homeOf(id, k);
        for (let m = 55; m < 80; m++) for (const alter of [-1, 0, 1]) for (let l = 0; l < 7; l++) {
          const p = { letter: l, alter, octave: 4 };
          if (midiOf(p) !== m) continue;
          expect(midiOfTone(toTone(p, h), h), `${h.nameHe} ${noteText(p)}`).toBe(m);
        }
        expect(midiOf(pitchOfTone({ s: toTone({ ...h.tonic, octave: 4 }, h).s + octaveOf(h), a: 0 }, h))).toBe(midiOf({ ...h.tonic, octave: 5 }));
      }
    expect(heard(motif("F4 Ab4 Bb4 B4", "4"), "I", homeOf("blues", -1))).toBe("65:4 63:4 60:4 59:4");
    expect(heard(motif("C5 D5 E5 G5", "4"), "wide", homeOf("pentatonic", 0))).toBe("72:4 76:4 81:4 86:4");
  });
  it("moves a scale to another root", () => {
    for (const { id } of SCALES) if (id !== "chromatic") {
      const h = homeOf(id, -1);
      const root = { letter: (h.tonic.letter + 3) % 7, alter: midiOf(pitchFromDia(h.tonic.letter + 31, 0)) - midiOf({ ...h.tonic, octave: 4 }) === 6 ? -1 : 0 };
      const up = moveHome(h, root);
      const by = midiOf({ ...root, octave: 4 + (root.letter < h.tonic.letter ? 1 : 0) }) - midiOf({ ...h.tonic, octave: 4 });
      const base = toTone({ ...h.tonic, octave: 4 }, h).s;
      for (let k = 0; k < 9; k++) expect(midiOfTone({ s: base + k, a: 0 }, up) - midiOfTone({ s: base + k, a: 0 }, h), id).toBe(by);
    }
  });
  const blues = SCALES.flatMap(({ id }) => [true, false].flatMap((follow) => {
    const h = homeOf(id, -2);
    const at = (s: number) => pitchOfTone({ s: toTone({ ...h.tonic, octave: 4 }, h).s + s, a: 0 }, h);
    const notes = id === "chromatic" ? motif("Bb4 D5 C5 G4", "2 2 4 6").notes : [2, 3, 1, 0].map((s, i) => ({ p: at(s), dur: [2, 2, 4, 6][i] }));
    return compose({ motif: { notes, upbeat: 0 }, home: h, meter: [4, 4], length: BLUES, climb: "waves", kinds: KINDS, follow }, 2);
  }));
  it("writes twelve bars in every language", () => {
    expect(blues).toHaveLength(SCALES.length * 4);
    for (const p of blues) {
      inspect(p); inspectHands(p); inspectTrio(p);
      expect(p.chords[4].symbol).not.toBe(p.chords[0].symbol);
      // the second line begins like the first
      const second = p.cells.find((c) => c.at === 64)!;
      expect(second.shape.kind).toBe("O");
      expect(second.shift % octaveOf(p.ask.home)).toBe(0);
      const frame = p.chords[4].frame;
      expect(!!frame).toBe(p.ask.follow && !["chromatic", "melodic"].includes(p.ask.home.scale));
      if (!frame) continue;
      const first = sing(p).filter((n) => n.cell === 0).map((n) => midiOf(n.p) % 12);
      const tones = p.chords[4].tones.map(pcOf);
      sing(p).filter((n) => n.at >= 64 && n.at < 80).slice(0, first.length).forEach((n, i) => {
        const to = (first[i] + 5) % 12;
        // a fourth higher, unless the chord has another sign on that letter
        if (midiOf(n.p) % 12 !== to) expect(tones).toContain(midiOf(n.p) % 12);
      });
    }
  }, 20000);
  it("plays any other piece as a trio too", () => {
    for (const id of ["question", "forty", "bach", "boat", "dance", "stairs", "night"]) compose(askOf(id), 1).forEach((p) => { inspect(p); inspectTrio(p); });
  }, 20000);
});

describe("changes by hand", () => {
  it("another form, a step, a phrase composed again", () => {
    for (const id of ["question", "fifth", "bach", "boat"]) {
      const [p] = compose(askOf(id), 1);
      p.cells.forEach((c, i) => {
        const more = others(p, i);
        if (i === 0) expect(more).toEqual([]);
        more.slice(0, 4).forEach((o) => {
          const q = put(p, i, o);
          const s = sing(q);
          s.forEach((n, k) => k && expect(n.at).toBe(s[k - 1].at + s[k - 1].dur));
          expect(storyOf(q, i).name).toBeTruthy();
        });
        const up = nudge(p, i, 1);
        if (up && c.shape.kind !== "home") expect(sing(up).filter((n) => n.cell === i).map((n) => midiOf(n.p))).not.toEqual(sing(p).filter((n) => n.cell === i).map((n) => midiOf(n.p)));
      });
      p.phrases.forEach((f, k) => {
        const q = again(p, k, 3);
        if (!q) return;
        inspect(q);
        // everything outside the phrase stays
        const bar = barOf(p.ask.meter);
        const out = (x: Piece) => x.cells.filter((c) => c.at < f.from * bar || c.at >= (f.from + f.bars) * bar).map((c) => `${c.at} ${c.shape.kind} ${c.shift}`);
        expect(out(q)).toEqual(out(p));
      });
    }
  }, 40000);
});

describe("files and words", () => {
  const pieces = [...["question", "fifth", "bach", "boat"].flatMap((id) => compose(askOf(id), 2)), ...compose(askOf("riff", { length: BLUES }), 1), ...compose(askOf("five", { length: BLUES, follow: false }), 1)];
  it("writes full bars in MusicXML and a sound MIDI file", () => {
    for (const p of pieces)
      for (const under of ["none", "chords", "echo", "jazz"] as Under[]) {
        const h = handOf(p, under);
        const sheet = layPiece(p, h);
        const x = toMusicXml(p, sheet, "Motif", 90);
        expect(x).not.toMatch(/undefined|NaN|null/);
        const bars = x.match(/<measure[\s\S]*?<\/measure>/g)!;
        expect(bars).toHaveLength(sheet.bars.length);
        bars.forEach((b, i) =>
          b.split(/<backup>.*?<\/backup>/).forEach((part) => {
            const sum = (part.match(/<note>.*?<\/note>/g) ?? []).filter((n) => !n.includes("<chord/>")).reduce((a, n) => a + Number(/<duration>(\d+)/.exec(n)![1]), 0);
            expect(sum).toBe(sheet.bars[i] * Q);
          })
        );
        const m = toMidi(p, h, 90);
        expect(String.fromCharCode(...m.slice(0, 4))).toBe("MThd");
        expect(m[11]).toBe(under === "none" ? 2 : 3);
        let [at, tracks] = [14, 0];
        while (at < m.length) { expect(String.fromCharCode(...m.slice(at, at + 4))).toBe("MTrk"); at += 8 + ((m[at + 4] << 24) | (m[at + 5] << 16) | (m[at + 6] << 8) | m[at + 7]); tracks += 1; }
        expect([at, tracks]).toEqual([m.length, m[11]]);
      }
  });
  it("speaks the language of the house", () => {
    const words = [
      ...pieces.flatMap((p) => [textOf(p), ...p.cells.flatMap((_, i) => { const s = storyOf(p, i); return [s.name, s.where, ...s.lines, levelText(p, i)]; })]),
      ...titlesOf(pieces), ...EXAMPLES.flatMap((e) => [e.name, e.note ?? ""]), ...CLIMBS.flatMap((c) => [c.label, c.hint]),
      ...KINDS.flatMap((k) => [saysOf(k, true), saysOf(k, false), ...(["same", "short", "values"] as const).map((none) => missingText(k, { none }))]),
    ];
    words.forEach((w) => expect(w).not.toMatch(/undefined|null|NaN|—|\u0302|מושלם|מושלמ/));
    expect(new Set(titlesOf(pieces)).size).toBe(pieces.length);
  });
  it("sends the reader to lessons that exist", () => {
    for (const p of pieces) p.cells.forEach((_, i) => { const { link } = storyOf(p, i); expect((link.book === "bartok" ? BB_UNITS : link.book === "jazz" ? JZ_UNITS : TC_UNITS).find((u) => u.id === link.id)?.ready).toBe(true); });
  });
});
