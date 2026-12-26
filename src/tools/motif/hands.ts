/** What the left hand does under the melody: still chords, moving ones, or an answer. */

import { spellLine } from "../../twentieth/engine/motif";
import { SpelledPitch, midiOf, pitchFromDia } from "../../workbook/pitch";
import { barOf } from "../counterpoint/score";
import { Piece, Sung, sing } from "./compose";
import { Kind, Shape, familyOf, isShape } from "./motif";
import { Chord, pcOf, signIn } from "./plan";

export type Under = "none" | "chords" | "broken" | "echo";
/** a silent place has no notes */
export type Struck = { ps: SpelledPitch[]; at: number; dur: number; /** part of an answer to the melody */ echo?: Kind };

const mod = (x: number, n: number) => ((x % n) + n) % n;

/** Every octave of a chord note between two borders. */
const placesOf = (c: Chord, tone: number, from: number, to: number): SpelledPitch[] =>
  [1, 2, 3, 4].map((octave) => ({ ...c.tones[tone], octave })).filter((p) => midiOf(p) >= from && midiOf(p) <= to);

/** A bass and up to two notes over it, close to where the hand was. */
function voicings(p: Piece, song: Sung[]): SpelledPitch[][] {
  const bar = barOf(p.ask.meter);
  let last: number[] = [];
  return p.chords.map((c, b) => {
    const over = song.filter((n) => n.at < (b + 1) * bar && n.at + n.dur > b * bar).map((n) => midiOf(n.p));
    const roof = Math.min(64, ...over.map((m) => m - 1));
    const n = c.tones.length;
    let best: { cost: number; ps: SpelledPitch[] } | null = null;
    for (const low of placesOf(c, c.bass, 34, Math.min(52, roof))) {
      const l = midiOf(low);
      const above = c.tones.flatMap((_, i) => placesOf(c, i, l + 3, Math.min(roof, l + 16)).map((q) => ({ i, q, m: midiOf(q) }))).sort((x, y) => x.m - y.m);
      const sets = [[], ...above.map((x) => [x]), ...above.flatMap((x, i) => above.slice(i + 1).map((y) => [x, y]))];
      for (const set of sets) {
        const ms = [l, ...set.map((x) => x.m)];
        const has = new Set([c.bass, ...set.map((x) => x.i)]);
        let cost = Math.abs(l - 43) * 0.06 + (2 - set.length) * 2;
        if (!has.has(1)) cost += 3;
        if (n === 4 && !has.has(3)) cost += 1.6;
        if (!has.has(0)) cost += 1.2;
        if (has.size < ms.length) cost += 0.8;
        // low thirds growl, and neighbours of a semitone grate
        ms.slice(1).forEach((m, i) => { const d = m - ms[i]; if (ms[i] < 48 && d < 5) cost += 1.5; if (d === 1) cost += 2; if (d === 2) cost += 0.4; });
        if (ms[ms.length - 1] - l > 12) cost += 0.7;
        if (last.length) cost += ms.reduce((a, m, i) => a + Math.abs(m - (last[i] ?? last[last.length - 1])), 0) * 0.09;
        if (!best || cost < best.cost) best = { cost, ps: [low, ...set.map((x) => x.q)] };
      }
    }
    const ps = best?.ps ?? placesOf(c, c.bass, 30, 45).slice(0, 1);
    last = ps.map(midiOf);
    return ps;
  });
}

const phraseAt = (p: Piece, bar: number) => p.phrases.find((f) => bar >= f.from && bar < f.from + f.bars)!;

/** Chords that beat faster as the climax comes near, and stand still when it is there. */
function still(p: Piece, hands: SpelledPitch[][]): Struck[] {
  const bar = barOf(p.ask.meter);
  const beat = p.ask.meter[1] === 8 ? 6 : 4;
  return hands.flatMap((ps, b) => {
    const grows = b < p.climax && phraseAt(p, b).role === "grow";
    const each = b === p.climax - 1 ? beat : grows && bar % 8 === 0 ? 8 : grows && beat === 6 ? 6 : bar;
    return Array.from({ length: bar / each }, (_, k): Struck => ({ ps, at: b * bar + k * each, dur: each }));
  });
}

/** The same chords one note at a time, up and down again. */
function moving(p: Piece, hands: SpelledPitch[][]): Struck[] {
  const bar = barOf(p.ask.meter);
  return hands.flatMap((ps, b): Struck[] => {
    if (b === hands.length - 1 || ps.length < 2) return [{ ps, at: b * bar, dur: bar }];
    const n = bar / 2;
    const wave = ps.length === 2 ? [0, 1] : n % 3 === 0 && n < 8 ? [0, 1, 2, 1, 2, 1] : [0, 1, 2, 1];
    return Array.from({ length: n }, (_, k) => ({ ps: [ps[wave[k % wave.length]]], at: b * bar + k * 2, dur: 2 }));
  });
}

/** A second voice: it holds the bass, and where the melody rests on a long note it answers with the motif. */
function answer(p: Piece, song: Sung[]): Struck[] {
  const { home, meter, motif } = p.ask;
  const bar = barOf(meter);
  const half = meter[0] === 3 ? null : bar / 2;
  const fam = familyOf(motif, home, meter);
  const forms = (["O", "I", "head", "dim", "tail"] as Kind[]).flatMap((k): Shape[] => { const s = fam[k]; return isShape(s) ? [s] : []; });
  const flat = (s: number, a: number, c: Chord): SpelledPitch => {
    const letter = mod(s, 7);
    return pitchFromDia(s, (a === 0 ? signIn(c, letter) : null) ?? home.alters[letter] + a);
  };
  type Voice = { m: number; p: SpelledPitch | null; at: number; dur: number; echo?: Kind };
  type Option = { notes: Voice[]; cost: number; kind: Kind | "bass" };
  const above = (t: number) => song.find((n) => n.at <= t && n.at + n.dur > t);
  const rub = (m: number, t: number, dur: number) => {
    const over = song.filter((n) => n.at < t + dur && n.at + n.dur > t).map((n) => midiOf(n.p));
    if (over.some((x) => x <= m + 2)) return 20;
    const now = above(t);
    return now && [1, 2, 6, 10, 11].includes(mod(midiOf(now.p) - m, 12)) ? 0.55 : 0;
  };
  const optionsIn = (b: number): Option[] => {
    const c = p.chords[b];
    const from = b * bar;
    const pcs = c.tones.map(pcOf);
    const bass = placesOf(c, c.bass, 36, 55).map((q) => ({ q, m: midiOf(q) }));
    const out: Option[] = bass.map(({ q, m }) => ({ kind: "bass", cost: 0.9 + rub(m, from, bar) + Math.abs(m - 45) * 0.04, notes: [{ m, p: q, at: from, dur: bar }] }));
    if (b === 0 || b === p.chords.length - 1 || b === p.climax) return out;
    const starts = [0, ...(half ? [half] : []), ...(bar === 12 && !half ? [4] : [])];
    for (const s of forms) {
      for (const off of starts) {
        const room = bar - off;
        if (s.total - s.pre > room || s.pre > off) continue;
        for (let shift = -40; shift <= 10; shift++) {
          let t = from + off - s.pre;
          const notes = s.notes.map((n, i): Voice => {
            const q = home.scale === "chromatic" ? null : flat(n.s + shift, n.a, c);
            const dur = i === s.notes.length - 1 ? from + bar - t : n.dur;
            const v = { m: q ? midiOf(q) : n.s + shift, p: q, at: t, dur, echo: s.kind as Kind };
            t += n.dur;
            return v;
          });
          const ms = notes.map((n) => n.m);
          if (Math.min(...ms) < 38 || Math.max(...ms) > 62) continue;
          for (const low of off - s.pre > 0 ? bass : [null]) {
            const all = low ? [{ m: low.m, p: low.q, at: from, dur: off - s.pre }, ...notes] : notes;
            let cost = low ? 0 : pcs.indexOf(mod(ms[0], 12)) === c.bass ? 0 : pcs.includes(mod(ms[0], 12)) ? 0.5 : 2;
            notes.forEach((n, i) => {
              const strong = mod(n.at, bar) === 0 || (half !== null && mod(n.at, bar) === half) || i === notes.length - 1;
              if (!pcs.includes(mod(n.m, 12))) cost += (strong ? 0.8 : 0.25) * Math.min(1.4, n.dur / 4);
              cost += rub(n.m, n.at, n.dur);
              // moving while the melody waits is what an answer is for
              cost += song.some((x) => x.at === n.at) ? 0.18 : -0.28;
            });
            if (low) cost += rub(low.m, from, off) + (Math.abs(ms[0] - low.m) > 9 ? 0.5 : 0);
            const place = p.cells.find((x) => x.at <= from && x.at + x.len > from);
            if (place?.shape.kind === s.kind && off === 0) cost += 0.5;
            out.push({ notes: all, cost: cost - (s.kind === "O" || s.kind === "I" ? 0.5 : 0.1), kind: s.kind as Kind });
          }
        }
      }
    }
    return out.sort((x, y) => x.cost - y.cost).slice(0, 40);
  };
  type Road = { cost: number; option: Option; before: Road | null; run: number };
  let roads: Road[] = [];
  const LEAP = [0.5, 0, 0, 0.1, 0.1, 0.1, 1.5, 0.2, 0.6, 0.6, 1.5, 1.8, 0.5];
  p.chords.forEach((_, b) => {
    const next = optionsIn(b).flatMap((o): Road[] => {
      if (!roads.length) return [{ cost: o.cost, option: o, before: null, run: 1 }];
      return roads.map((r) => {
        const last = r.option.notes[r.option.notes.length - 1];
        const same = r.option.kind === o.kind;
        const run = same ? r.run + 1 : 1;
        const tune = [above(b * bar - 1), above(b * bar)];
        const oct = tune[0] && tune[1] && mod(midiOf(tune[0].p) - last.m, 12) === 0 && mod(midiOf(tune[1].p) - o.notes[0].m, 12) === 0 && last.m !== o.notes[0].m;
        return { cost: r.cost + o.cost + (LEAP[Math.abs(o.notes[0].m - last.m)] ?? 3) + (run > 2 ? 0.7 : 0) + (oct ? 1.5 : 0), option: o, before: r, run };
      });
    });
    const best = new Map<Option, Road>();
    next.forEach((r) => { if (!best.has(r.option) || best.get(r.option)!.cost > r.cost) best.set(r.option, r); });
    roads = [...best.values()].sort((x, y) => x.cost - y.cost).slice(0, 40);
  });
  const line: Voice[] = [];
  for (let r: Road | null = roads[0]; r; r = r.before) line.unshift(...r.option.notes);
  const names = home.scale === "chromatic" ? spellLine(line.map((n) => n.m)) : null;
  // the home note is written like the home note of the melody
  if (names) for (const i of [0, line.length - 1]) names[i] = [0, 1, 2, 3, 4].map((octave) => ({ ...home.tonic, octave })).find((q) => midiOf(q) === line[i].m) ?? names[i];
  return line.map((n, i) => ({ ps: [names ? names[i] : n.p!], at: n.at, dur: n.dur, ...(n.echo && { echo: n.echo }) }));
}

export function handOf(p: Piece, under: Under): Struck[] {
  if (under === "none") return [];
  const song = sing(p);
  if (under === "echo") return answer(p, song);
  const hands = voicings(p, song);
  return under === "chords" ? still(p, hands) : moving(p, hands);
}
