/** What the left hand does under the melody: still chords, moving ones, or an answer. */

import { simple } from "../../jazz/engine/voicings";
import { spellLine } from "../../twentieth/engine/motif";
import { memberOf, readSymbol } from "../../twentieth/engine/symbols";
import { SpelledPitch, keyOf, midiOf } from "../../workbook/pitch";
import { Q, barOf } from "../counterpoint/score";
import { Change, Family as Sound, SORTS_OF } from "../harmonizer/jazz/changes";
import { plain, rootless } from "../harmonizer/jazz/ways";
import { symbolOf } from "./blues";
import { Piece, Sung, sing, soundOf } from "./compose";
import { Kind, Shape, familyOf, isShape } from "./motif";
import { Chord, pcOf } from "./plan";

export type Under = "none" | "jazz" | "chords" | "broken" | "echo";
/** a silent place has no notes */
export type Struck = { ps: SpelledPitch[]; at: number; dur: number; /** part of an answer to the melody */ echo?: Kind; /** the walking bass, a voice of its own */ low?: boolean };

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
            const q = soundOf(n.s + shift, n.a, home, c);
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

/* ---------------- a trio: the bass walks, the left hand comes in between ---------------- */

/** One note to a beat: the root when the chord comes in, chord notes on the way, and a step into the next root. */
function walk(p: Piece, roof: (from: number, to: number) => number): Struck[] {
  const { meter } = p.ask;
  const bar = barOf(meter);
  const beat = meter[1] === 8 ? 6 : 4;
  const beats = bar / beat;
  type N = { m: number; q: SpelledPitch };
  const range = (c: Chord, i: number): N[] => placesOf(c, i, 28, 47).map((q) => ({ q, m: midiOf(q) }));
  const under = (n: N, b: number, k: number) => n.m < roof(b * bar + k * beat, b * bar + (k + 1) * beat);
  type Road = { cost: number; notes: N[] };
  let roads: Road[] = [{ cost: 0, notes: [] }];
  const last = p.chords.length - 1;
  p.chords.forEach((c, b) => {
    const next = p.chords[b + 1];
    const same = b > 0 && pcOf(c.tones[0]) === pcOf(p.chords[b - 1].tones[0]);
    const tones = c.tones.flatMap((_, i) => range(c, i).map((n) => ({ ...n, i })));
    const step = (from: number, to: number) => { const d = Math.abs(to - from); return d === 0 ? 1.6 : d <= 2 ? 0 : d <= 4 ? 0.25 : d <= 7 ? 0.5 : d === 12 ? 0.9 : 1.6; };
    for (let k = 0; k < (b === last ? 1 : beats); k++) {
      const into: N[] = [];
      if (k === beats - 1 && k > 0) for (const r of range(next, 0)) for (const d of [-2, -1, 1, 2]) {
        const n = { letter: mod(r.q.letter + Math.sign(d), 7), alter: 0, octave: r.q.octave + (d > 0 && r.q.letter === 6 ? 1 : d < 0 && r.q.letter === 0 ? -1 : 0) };
        into.push({ m: r.m + d, q: plain(simple({ ...n, alter: r.m + d - midiOf(n) })) });
      }
      const options = k === 0
        ? tones.filter((x) => x.i === 0 || (same && x.i === 2)).map((n) => ({ n, own: n.i ? 0.5 : 0 }))
        : [...tones.map((n) => ({ n, own: k === beats - 1 ? 0.5 : n.i === 0 ? 0.35 : 0 })), ...into.filter((n) => n.m >= 28 && n.m <= 48).map((n) => ({ n, own: 0 }))];
      const best = new Map<string, Road>();
      for (const r of roads) for (const { n, own } of options) {
        const [a, z] = r.notes.slice(-2);
        const from = z ?? a;
        const turn = z && a && Math.sign(z.m - a.m) !== Math.sign(n.m - z.m) ? 0.15 : 0;
        // over a chord that stays, one bar goes up and the next one down
        const way = k === 1 && beats > 2 && from && Math.sign(n.m - from.m) !== (b % 2 ? -1 : 1) ? 0.6 : 0;
        const back = z && a && a.m === n.m ? 0.7 : 0;
        // the last beat leans on the root that comes
        const lean = k === 0 && b && beats > 1 && from ? (Math.abs(n.m - from.m) <= 2 ? -0.5 : 0) : 0;
        const cost = r.cost + own + (from ? step(from.m, n.m) : Math.abs(n.m - 38) * 0.05) + turn + way + back + lean + Math.abs(n.m - 38) * 0.03 + (under(n, b, k) ? 0 : 20);
        const id = `${n.m} ${from?.m}`;
        if (!best.has(id) || best.get(id)!.cost > cost) best.set(id, { cost, notes: [...r.notes, n] });
      }
      roads = [...best.values()].sort((x, y) => x.cost - y.cost).slice(0, 60);
    }
  });
  return roads[0].notes.map((n, i) => ({ ps: [n.q], at: i * beat, dur: i === last * beats ? bar : beat, low: true }));
}

/** Where the left hand comes in and for how long, in sixteenths; the rest is air. The first is
 *  on the bar, so that the chord is heard with its symbol. */
const HITS: Record<number, [number, number][][]> = {
  16: [[[0, 6], [6, 2]], [[0, 6], [6, 2]], [[0, 4], [10, 2]], [[0, 6], [6, 2], [14, 2]]],
  12: [[[0, 6], [6, 2]], [[0, 8]], [[0, 4], [10, 2]]],
  8: [[[0, 6], [6, 2]], [[0, 4]]],
};

function trio(p: Piece, song: Sung[]): Struck[] {
  const { home, meter } = p.ask;
  const bar = barOf(meter);
  const minor = home.scale === "minor" || home.scale === "melodic";
  const inside = song.filter((n) => n.at + n.dur > 0);
  const tune = { key: keyOf(home.sharps, minor ? "minor" : "major"), notes: inside.map((n) => ({ p: n.p, at: Math.max(0, n.at) / Q, dur: (n.dur + Math.min(0, n.at)) / Q })), meter, upbeat: 0, total: (p.chords.length * bar) / Q, ends: [] };
  const changes = p.chords.map((c, b): Change => {
    const s = readSymbol(symbolOf(c));
    const q = (Object.keys(SORTS_OF) as Sound[]).find((k) => SORTS_OF[k].includes(s.sort)) ?? "maj";
    return { start: (b * bar) / Q, dur: bar / Q, rel: mod(midiOf(s.root) - pcOf(home.tonic), 12), q, root: symbolOf(c).slice(0, symbolOf(c).length - s.sort.length), sort: s.sort };
  });
  const hands = rootless(tune, changes);
  // the last chord is open: of two neighbours only the one that the chord cannot do without
  const [end, sym] = [hands[hands.length - 1], readSymbol(symbolOf(p.chords[p.chords.length - 1]))];
  const needed = (q: SpelledPitch) => ["3", "6", "7"].includes(memberOf(sym, midiOf(q)));
  hands[hands.length - 1] = end.filter((q) => needed(q) || !end.some((x) => needed(x) && Math.abs(midiOf(x) - midiOf(q)) <= 2));
  const comp = hands.flatMap((ps, b): Struck[] => {
    const quiet = b === hands.length - 1 || b === p.climax || !ps.length;
    const hits: [number, number][] = quiet ? [[0, bar]] : meter[1] === 8 ? [[0, 6], [6, 6]] : HITS[bar][(b * 3 + p.cells.length) % HITS[bar].length];
    return hits.flatMap(([at, dur], k): Struck[] => {
      const next = hits[k + 1]?.[0] ?? bar;
      return [{ ps, at: b * bar + at, dur }, ...(at + dur < next ? [{ ps: [], at: b * bar + at + dur, dur: next - at - dur }] : [])];
    });
  });
  const roof = (from: number, to: number) => Math.min(...song.filter((n) => n.at < to && n.at + n.dur > from).map((n) => midiOf(n.p)), ...(hands[Math.floor(from / bar)] ?? []).map(midiOf));
  return [...comp, ...walk(p, roof)];
}

export function handOf(p: Piece, under: Under): Struck[] {
  if (under === "none") return [];
  const song = sing(p);
  if (under === "echo") return answer(p, song);
  if (under === "jazz") return trio(p, song);
  const hands = voicings(p, song);
  return under === "chords" ? still(p, hands) : moving(p, hands);
}
