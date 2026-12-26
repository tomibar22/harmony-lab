/** Lines of our own over a progression. No UI here.
 *
 *  First a plan: where the line breathes, and which notes it aims at. Then a search
 *  from aim to aim, where every stretch is one way of getting there: a scale, an
 *  arpeggio, a half step, a wrap, or the next chord come early. The finished line is
 *  read again by `readLine`, which does not know how it was made. */

import { simple, toneOf } from "../../jazz/engine/voicings";
import { isDominant, rootPc, sortOf } from "../../twentieth/engine/symbols";
import { spell } from "../../twentieth/engine/scales";
import { SpelledPitch, midiOf } from "../../workbook/pitch";
import { Home, mod12 } from "../solo/chart";
import { Place } from "../solo/hands";
import { Note, chordSemis, inChord, placeAt, readLine, scaleAt } from "./roles";

export type Taste = { /** 0 inside the chords, 1 with chromatic notes, 2 with altered dominants */ spice: 0 | 1 | 2; /** arrive before the beat and after it as well */ loose: boolean };
export type WayId = "scale" | "arp" | "near" | "double" | "wrap" | "ahead" | "dark";
export const RANGE: [number, number] = [59, 84];
const EPS = 1e-6;

export const seeded = (seed: number) => {
  let a = (Math.imul(seed ^ 0x9e3779b9, 0x85ebca6b) ^ 0x6d2b79f5) | 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

/* ---------------- what each chord offers ---------------- */

type Pool = { chord: number[]; arp: number[]; scale: number[]; dark: number[] | null; is: Set<number> };
const inRange = (pcs: Iterable<number>): number[] => { const s = new Set(pcs); return Array.from({ length: RANGE[1] - RANGE[0] + 1 }, (_, i) => RANGE[0] + i).filter((m) => s.has(mod12(m))); };
export function poolsOf(places: Place[], home: Home): Pool[] {
  return places.map((p, i) => {
    const r = rootPc(p.s);
    const own = chordSemis(p.s).map((x) => mod12(x + r));
    const scale = scaleAt(places, i, home).map((q) => mod12(midiOf(q)));
    // an arpeggio may go on to the ninth of the scale
    const ninth = scale.find((x) => [1, 2].includes(mod12(x - r)));
    const dark = isDominant(p.s) ? spell({ ...p.s.root, octave: 4 }, "altered").map((q) => mod12(midiOf(q))) : null;
    return { chord: inRange(own), arp: inRange(ninth === undefined || mod12(ninth - r) === 1 && !isDominant(p.s) ? own : [...own, ninth]), scale: inRange([...scale, ...(p.s.sort === "7alt" ? [] : own)]), dark: dark && inRange(dark), is: new Set(scale) };
  });
}

/* ---------------- the plan ---------------- */

export type Slot = { at: number; dur: number; aim: boolean; /** the chord it speaks for */ place: number };
type Rnd = () => number;
const some = <T,>(rnd: Rnd, xs: [T, number][]): T => {
  let x = rnd() * xs.reduce((a, [, w]) => a + w, 0);
  for (const [v, w] of xs) if ((x -= w) < 0) return v;
  return xs[xs.length - 1][0];
};

/** One breath: from where it begins to the note it lands on. */
function phrase(places: Place[], from: number, land: number, end: number, rnd: Rnd, loose: boolean): Slot[] {
  const changes = places.filter((p) => p.at > from + EPS && p.at < land - EPS).map((p) => p.at);
  const beats = [...new Set([...changes, ...Array.from({ length: 64 }, (_, i) => Math.floor(from / 2) * 2 + 2 * i).filter((t) => t > from + 0.75 && t < land - EPS)])].sort((a, b) => a - b);
  const early = (t: number) => places.some((p) => Math.abs(p.at - t) < EPS);
  const aims = [...beats, land].map((t) => {
    if (!loose) return { t, for: t };
    const off = t === land ? some(rnd, [[0, 6], [-0.5, early(t) ? 4 : 1.5]]) : some(rnd, [[0, 6], [-0.5, early(t) ? 2.5 : 0], [0.5, 2.5]]);
    return { t: t + off, for: t };
  });
  const last = aims[aims.length - 1];
  const slots: Slot[] = [];
  for (let t = from; t < last.t - EPS; t += 0.5) {
    const aim = aims.find((a) => Math.abs(a.t - t) < EPS);
    slots.push({ at: t, dur: 0.5, aim: !!aim, place: placeAt(places, aim ? Math.max(aim.for, t) : t) });
  }
  // a beat in three, somewhere where the line runs
  const triple = Array.from({ length: Math.floor(slots.length / 7) }, () => Math.floor(rnd() * slots.length));
  for (const k of triple) {
    const [a, b, c] = [slots[k], slots[k + 1], slots[k + 2]];
    if (rnd() < 0.55 && a && b && c && a.dur === 0.5 && b.dur === 0.5 && Math.abs(a.at % 1) < EPS && !b.aim) slots.splice(k, 2, { ...a, dur: 1 / 3 }, { ...a, at: a.at + 1 / 3, dur: 1 / 3, aim: false }, { ...a, at: a.at + 2 / 3, dur: 1 / 3, aim: false });
  }
  // and a longer note to lean on
  if (slots.length > 9 && rnd() < 0.6) {
    const k = slots.findIndex((s, i) => i > 2 && s.aim && s.dur === 0.5 && slots[i + 1]?.dur === 0.5 && !slots[i + 1].aim && rnd() < 0.5);
    if (k > 0) slots.splice(k, 2, { ...slots[k], dur: 1 });
  }
  // the ending: a held note, or two short ones
  const spot = placeAt(places, land);
  const close = Math.min(end, places[spot].at + places[spot].beats) - last.t;
  if (rnd() < 0.3 && last.t === land && close >= 1) slots.push({ at: last.t, dur: 0.5, aim: true, place: spot }, { at: last.t + 0.5, dur: 0.5, aim: true, place: spot });
  else slots.push({ at: last.t, dur: Math.min(close, last.t < land ? some(rnd, [[1.5, 3], [2.5, 2]]) : some(rnd, [[1, 2], [1.5, 3], [2, 2]])), aim: true, place: spot });
  return slots;
}

export function planOf(places: Place[], seed: number, taste: Taste): Slot[] {
  const rnd = seeded(seed * 7 + 3);
  const total = places.reduce((a, p) => a + p.beats, 0);
  const out: Slot[] = [];
  const parts: [number, number][] = [];
  for (let from = 0; from < total; from += 16) {
    const end = Math.min(total, from + 16);
    // two short ideas now and then, instead of one long one
    if (end - from === 16 && rnd() < 0.35) parts.push([from, from + 8], [from + 8, end]);
    else if (end - from > 8 && end - from < 16) parts.push([from, from + 8], [from + 8, end]);
    else parts.push([from, end]);
  }
  for (const [from, end] of parts) {
    const size = end - from;
    const free = out.length ? out[out.length - 1].at + out[out.length - 1].dur : -1;
    const start = some(rnd, out.length ? [[-1, 1.5], [-0.5, 2], [0, 1], [0.5, 2.5], [1, 1.5], [1.5, 1]] : [[0, 2.5], [0.5, 3], [1, 1.5], [1.5, 1]]);
    const first = Math.max(from + start, free + 1);
    const lands: [number, number][] = size >= 16 ? [[8, 3], [10, 2.5], [12, 3]] : size >= 8 ? [[4, 3], [6, 1.5]] : [[2, 1], [3, 1]];
    out.push(...phrase(places, first, from + some(rnd, lands), end - (end < total ? 1 : 0), rnd, taste.loose));
  }
  return out;
}

/* ---------------- ways from one note to the next aim ---------------- */

const nextUp = (pool: number[], m: number) => pool.find((x) => x > m);
const nextDown = (pool: number[], m: number) => { for (let i = pool.length - 1; i >= 0; i--) if (pool[i] < m) return pool[i]; return undefined; };
/** n notes along a pool from here, up or down. */
function chain(pools: number[][], from: number, up: boolean): number[] | null {
  const out: number[] = [];
  let m = from;
  for (const p of pools) {
    const x = up ? nextUp(p, m) : nextDown(p, m);
    if (x === undefined) return null;
    out.push(x);
    m = x;
  }
  return out;
}
/** All the way there without a gap: as many scale steps as there is time, and half steps squeezed in where there is too much of it. */
function scaleTo(pools: number[][], from: number, to: number, n: number, chroma: boolean): number[] | null {
  if (to === from) return null;
  const up = to > from;
  const inner: number[] = [];
  for (let m = from + (up ? 1 : -1), k = 0; m !== to; m += up ? 1 : -1) {
    if (pools[Math.min(k, pools.length - 1)].includes(m)) { inner.push(m); k += 1; }
  }
  if (inner.length === n) return inner;
  if (!chroma || inner.length > n || inner.length < n - 2) return null;
  const all = [from, ...inner, to];
  let miss = n - inner.length;
  // nearest to the aim first: that is where a half step pulls
  for (let i = all.length - 2; i >= 0 && miss; i--) if (Math.abs(all[i + 1] - all[i]) === 2) { all.splice(i + 1, 0, (all[i] + all[i + 1]) / 2); miss -= 1; }
  return miss ? null : all.slice(1, -1);
}

export type Fill = { notes: number[]; way: WayId };
type Room = { slots: Slot[]; pools: Pool[]; to: number; toPlace: number; prev: number | null; taste: Taste };
/** Every sensible way to fill these places between the last note and the aim. */
export function fills({ slots, pools, to, toPlace, prev, taste }: Room): Fill[] {
  const n = slots.length;
  if (!n) return [{ notes: [], way: "scale" }];
  const out: Fill[] = [];
  const at = (k: number) => pools[slots[Math.max(0, Math.min(n - 1, k))].place];
  const seen = new Set<string>();
  const add = (notes: number[] | null, way: WayId) => {
    if (!notes || notes.length !== n || notes.some((m) => m < RANGE[0] || m > RANGE[1])) return;
    const all = [...(prev === null ? [] : [prev]), ...notes, to];
    for (let i = 1; i < all.length; i++) if (all[i] === all[i - 1]) return;
    const id = notes.join();
    if (seen.has(id)) return;
    seen.add(id);
    out.push({ notes, way });
  };
  const chroma = taste.spice > 0;
  const goal = pools[toPlace];
  const over = goal.is.has(mod12(to + 1)) ? to + 1 : to + 2;
  const under = goal.is.has(mod12(to - 1)) ? to - 1 : to - 2;
  const tails: [number[], WayId][] = [[[], "scale"], [[to - 1], "near"], [[over, to - 1], "wrap"], [[to - 1, over], "wrap"]];
  if (goal.is.has(mod12(to + 1)) || chroma) tails.push([[to + 1], "near"]);
  if (chroma) tails.push([[to + 2, to + 1], "double"], [[to - 2, to - 1], "double"], [[over, under, to - 1], "wrap"], [[under, over, to - 1].filter((x, i, a) => a.indexOf(x) === i), "wrap"]);
  const fromPlace = slots[n - 1].place;
  if (fromPlace !== toPlace) {
    // the chord that comes is already here
    const [u1, d1] = [nextUp(goal.chord, to), nextDown(goal.chord, to)];
    if (u1 && d1) tails.push([[u1], "ahead"], [[d1], "ahead"]);
    const u2 = u1 && nextUp(goal.chord, u1), d2 = d1 && nextDown(goal.chord, d1);
    if (u2) tails.push([[u2, u1!], "ahead"]);
    if (d2) tails.push([[d2, d1!], "ahead"]);
  }
  const starts = (goalNote: number, k: number): number[] => (prev !== null ? [prev] : at(k).chord.filter((m) => Math.abs(m - goalNote) <= 12 && Math.abs(m - goalNote) > 1));
  for (const [tail, way] of tails) {
    const h = n - tail.length;
    if (h < 0) continue;
    const goalNote = tail[0] ?? to;
    if (!h) { add(tail, way); continue; }
    for (const s of starts(goalNote, 0)) {
      // without a note to come from, the first one is chosen, and the rest goes on from it
      const own = prev === null ? [s] : [];
      const left = h - own.length;
      const idx = Array.from({ length: left }, (_, i) => i + own.length);
      const put = (xs: number[] | null, w: WayId) => xs && add([...own, ...xs, ...tail], tail.length ? way : w);
      const close = (xs: number[] | null, most: number) => !!xs && Math.abs((xs.length ? xs[xs.length - 1] : s) - goalNote) <= most;
      if (!left) { if (Math.abs(s - goalNote) <= 7) put([], "arp"); continue; }
      const scales = idx.map((k) => at(k).scale);
      put(scaleTo(scales, s, goalNote, left, chroma), "scale");
      const darks = idx.map((k) => at(k).dark);
      if (taste.spice === 2 && darks.every(Boolean)) put(scaleTo(darks as number[][], s, goalNote, left, false), "dark");
      for (const up of [true, false]) {
        const arp = chain(idx.map((k) => at(k).arp), s, up);
        if (close(arp, tail.length ? 5 : 4)) put(arp, "arp");
        const plain = chain(idx.map((k) => at(k).chord), s, up);
        if (close(plain, tail.length ? 5 : 4)) put(plain, "arp");
        if (left >= 2) {
          // one step away, and back through where it came from
          const turn = chain([scales[0]], s, up);
          const rest = turn && chain(scales.slice(1), turn[0], !up);
          if (rest && close(rest, 2)) put([turn![0], ...rest], "scale");
          // a leap inside the chord, and steps the other way
          for (const x of at(own.length).chord.filter((m) => (up ? m - s : s - m) >= 5 && Math.abs(m - s) <= 9)) {
            const back = chain(scales.slice(1), x, !up);
            if (close(back, 2)) put([x, ...back!], "arp");
            if (taste.spice === 2 && darks.every(Boolean)) { const deep = chain(darks.slice(1) as number[][], x, !up); if (close(deep, 2)) put([x, ...deep!], "dark"); }
          }
          // up the chord, and one step back
          const most = chain(idx.slice(0, -1).map((k) => at(k).arp), s, up);
          const bend = most && chain([scales[left - 1]], most[most.length - 1], !up);
          if (bend && close(bend, 3)) put([...most!, ...bend], "arp");
        } else {
          const step = chain(scales, s, up);
          if (close(step, 2)) put(step, "scale");
        }
      }
      if (left === 1 && tail.length) for (const x of at(own.length).chord) if (Math.abs(x - s) <= 7 && Math.abs(x - goalNote) <= 5) put([x], "arp");
    }
  }
  return out;
}

/* ---------------- how it sounds ---------------- */

const leap = (d: number) => (d === 0 ? 6 : d <= 2 ? 0 : d <= 4 ? 0.12 : d === 5 ? 0.3 : d === 7 ? 0.6 : d === 6 ? 0.9 : d <= 9 ? 1.1 : d === 12 ? 1.8 : 3.5);
/** The price of a few notes after what was already played; `tail` is the end of the line so far. */
function price(tail: number[], more: number[]): number {
  let c = 0;
  const all = [...tail, ...more];
  for (let i = tail.length || 1; i < all.length; i++) {
    const d = all[i] - all[i - 1];
    c += leap(Math.abs(d));
    if (i > 1) {
      const e = all[i - 1] - all[i - 2];
      // after a leap a line turns back
      if (Math.abs(e) >= 5 && Math.sign(d) === Math.sign(e)) c += Math.abs(d) > 2 ? 1.6 : 0.5;
      if (Math.abs(d) >= 5 && Math.sign(d) === Math.sign(e) && Math.abs(e) > 2) c += 0.9;
      if (all[i] === all[i - 2]) c += 0.7;
    }
    // a line that keeps coming back to one note does not go anywhere
    for (let k = i - 3; k >= Math.max(0, i - 6); k--) if (all[k] === all[i]) c += 0.45;
    // the same two or three notes again and again
    if (i > 3 && all[i] === all[i - 2] && all[i - 1] === all[i - 3]) c += 3;
    if (i > 6 && all[i] === all[i - 4] && all[i - 1] === all[i - 5] && all[i - 2] === all[i - 6]) c += 1.5;
  }
  return c;
}
const AIM: Record<number, number> = { 3: 0, 4: 0, 10: 0.25, 11: 0.35, 7: 0.45, 6: 0.3, 8: 0.4, 9: 0.45, 0: 0.65, 5: 0.3 };

type State = { notes: number[]; ways: WayId[]; cost: number };
export type Line = { notes: Note[]; ways: WayId[]; seed: number };

/** The line of this number. A line that leaves a note hanging is not shown: the search tries another plan. */
export function search(places: Place[], home: Home, seed: number, taste: Taste): Line {
  let first: Line | null = null;
  for (let t = 0; t < 5; t++) {
    const { line, clean } = attempt(places, home, seed + 1000 * t, taste);
    if (clean) return { ...line, seed };
    first ??= line;
  }
  return first!;
}
function attempt(places: Place[], home: Home, seed: number, taste: Taste): { line: Line; clean: boolean } {
  const slots = planOf(places, seed, taste);
  const pools = poolsOf(places, home);
  const rnd = seeded(seed * 13 + 5);
  const noise = new Map<string, number>();
  const luck = (id: string, size: number) => { if (!noise.has(id)) noise.set(id, rnd()); return noise.get(id)! * size; };
  // what this line is fond of
  const fond = Object.fromEntries((["scale", "arp", "near", "double", "wrap", "ahead", "dark"] as WayId[]).map((w) => [w, rnd() * 0.9])) as Record<WayId, number>;
  const breaks = slots.map((s, i) => !i || s.at - (slots[i - 1].at + slots[i - 1].dur) > EPS);
  const [high, low] = [76 + rnd() * 6, 62 + rnd() * 4];
  const wave = 4 + rnd() * 4;
  const lean = rnd() * wave;
  const height = (t: number) => low + (high - low) * (0.5 + 0.5 * Math.cos(((t + lean) / wave) * Math.PI));

  const aims = slots.flatMap((s, i) => (s.aim ? [i] : []));
  let beam: State[] = [{ notes: [], ways: [], cost: 0 }];
  let from = 0;
  aims.forEach((i, a) => {
    const s = slots[i];
    const between = slots.slice(from, i);
    const fresh = from === 0 || breaks[from];
    const { chord } = pools[s.place];
    const r = rootPc(places[s.place].s);
    const next: State[] = [];
    const known = new Map<string, Fill[]>();
    const roads = (prev: number | null, to: number) => { const id = `${prev}:${to}`; if (!known.has(id)) known.set(id, fills({ slots: between, pools, to, toPlace: s.place, prev, taste })); return known.get(id)!; };
    for (const st of beam) {
      const prev = st.notes.length ? st.notes[st.notes.length - 1] : null;
      for (const to of chord) {
        if (prev !== null && Math.abs(to - prev) > (between.length ? 12 : 9)) continue;
        if (prev === null && Math.abs(to - height(s.at)) > 9) continue;
        const own = AIM[mod12(to - r)] + 0.1 * Math.abs(to - height(s.at)) + luck(`${a}:${to}`, 1.1);
        for (const f of roads(fresh ? null : prev, to)) {
          const more = [...f.notes, to];
          const used = st.ways.slice(-2).filter((w) => w === f.way).length;
          const way = between.length ? fond[f.way] - (f.way === "dark" ? 1.1 : 0) + 0.55 * used + luck(`${a}:${f.way}:${more[0]}`, 0.7) : 0;
          const enter = fresh && prev !== null ? 0.12 * Math.max(0, Math.abs(more[0] - prev) - 4) : 0;
          // a note on a beat is heard twice as clearly
          const strange = f.notes.reduce((c, m, k) => c + (Math.abs(between[k].at % 1) < EPS && !pools[between[k].place].scale.includes(m) ? 0.35 : 0), 0);
          next.push({ notes: [...st.notes, ...more], ways: [...st.ways, f.way], cost: st.cost + own + way + enter + strange + price(fresh ? [] : st.notes.slice(-6), more) });
        }
      }
    }
    // different roads stay alive, not one road with many endings
    const count = new Map<string, number>();
    beam = next.sort((x, y) => x.cost - y.cost).filter((x) => { const id = x.notes.slice(-1) + x.ways.slice(-1)[0]; const c = count.get(id) ?? 0; count.set(id, c + 1); return c < 3; }).slice(0, 36);
    from = i + 1;
  });
  const made = beam.map((b) => ({ ways: b.ways, seed, notes: spellLine(slots.map((s, i) => ({ m: b.notes[i], at: s.at, dur: s.dur, place: s.place })), places, home) }));
  const good = made.find((l) => readLine(l.notes, places, home).every((t) => t.role !== "free"));
  return { line: good ?? made[0], clean: !!good };
}

/* ---------------- names for the notes ---------------- */

/** A half step into a note, on the letter beside it unless its own is plainer. */
function leadInto(to: SpelledPitch, up: 1 | -1): SpelledPitch {
  const l = to.letter - up;
  const q = { letter: ((l % 7) + 7) % 7, alter: 0, octave: to.octave + Math.floor(l / 7) };
  const beside = { ...q, alter: midiOf(to) - up - midiOf(q) };
  const same = { ...to, alter: to.alter - up };
  return simple(Math.abs(same.alter) < Math.abs(beside.alter) ? same : beside);
}
const MEMBERS = ["1", "♭9", "9", "♯9", "3", "11", "♯11", "5", "♭13", "13", "7", "7"];
/** The name of a note by its chord, by the scale, or by where it goes. */
export function nameOver(m: number, places: Place[], place: number, home: Home, next: SpelledPitch | null): SpelledPitch {
  const { sym, s } = places[place];
  const seat = (p: SpelledPitch) => ({ ...p, octave: p.octave + Math.round((m - midiOf(p)) / 12) });
  const x = mod12(m - rootPc(s));
  if (chordSemis(s).includes(x)) {
    const small = sortOf(s).must.includes(3);
    const name = x === 3 ? (small ? "3" : "♯9") : x === 6 ? "5" : x === 8 ? "♯5" : x === 9 && s.sort === "dim7" ? "7" : x === 9 ? "6" : x === 5 ? "4" : MEMBERS[x];
    const p = seat(toneOf(sym, name, 60));
    if (midiOf(p) === m) return p;
  }
  const own = scaleAt(places, place, home).find((p) => mod12(midiOf(p)) === mod12(m));
  if (own) return seat(own);
  if (next && Math.abs(midiOf(next) - m) === 1 && !(isDominant(s) && midiOf(next) < m)) return leadInto(next, midiOf(next) > m ? 1 : -1);
  const p = seat(toneOf(sym, MEMBERS[x], 60));
  if (midiOf(p) === m) return p;
  // no name of its own here: a white key, or a flat on the way down and a sharp on the way up
  const down = !!next && midiOf(next) < m;
  return PLAIN.map((l, letter) => ({ letter, alter: mod12(m - l + 1) - 1, octave: 4 })).filter((q) => Math.abs(q.alter) <= 1).sort((a, b) => Math.abs(a.alter) - Math.abs(b.alter) || (down ? a.alter - b.alter : b.alter - a.alter)).map(seat)[0];
}
const PLAIN = [0, 2, 4, 5, 7, 9, 11];
export function spellLine(line: { m: number; at: number; dur: number; place: number }[], places: Place[], home: Home): Note[] {
  const out: Note[] = [];
  for (let i = line.length - 1; i >= 0; i--) {
    const { m, at, dur, place } = line[i];
    out.unshift({ p: nameOver(m, places, place, home, out[0]?.p ?? null), at, dur });
  }
  return out;
}

/* ---------------- other ways into one note ---------------- */

export type Way = { way: WayId; notes: Note[] };
export const WAYS: WayId[] = ["scale", "arp", "near", "double", "wrap", "ahead", "dark"];
/** The two beats before a note, written again in every way that fits; `from` is where they begin. */
export function waysInto(line: Note[], i: number, places: Place[], home: Home): { from: number; ways: Way[] } {
  const goal = line[i];
  const m = midiOf(goal.p);
  let place = placeAt(places, goal.at);
  if (places[place + 1] && places[place + 1].at - goal.at <= 0.5 + EPS && goal.at + goal.dur > places[place + 1].at + EPS) place += 1;
  if (!inChord(places[place].s, m)) return { from: goal.at, ways: [] };
  // back to the half bar before it, or to its beginning if that is all there is
  let from = Math.max(0, goal.at - 2);
  let before = line.filter((n) => n.at < from - EPS);
  let last = before[before.length - 1];
  // a long note that is still sounding keeps its place
  if (last && last.at + last.dur > from + EPS) from = last.at + last.dur;
  // eighths only: a beat of three is left whole, or begins the way after it
  const even = (t: number) => Math.abs(t * 2 - Math.round(t * 2)) < 1e-3;
  if (!even(goal.at)) return { from: goal.at, ways: [] };
  if (!even(from)) {
    from = Math.ceil(from);
    before = line.filter((n) => n.at < from - EPS);
    last = before[before.length - 1];
  }
  const count = Math.round((goal.at - from) * 2);
  if (count < 1) return { from, ways: [] };
  const slots: Slot[] = Array.from({ length: count }, (_, k) => ({ at: from + k / 2, dur: 0.5, aim: false, place: placeAt(places, from + k / 2) }));
  const pools = poolsOf(places, home);
  const joined = !!last && from - (last.at + last.dur) < EPS;
  const prev = joined ? midiOf(last.p) : null;
  const tail = joined ? before.slice(-4).map((n) => midiOf(n.p)) : [];
  const now = line.filter((n) => n.at >= from - EPS && n.at < goal.at - EPS).map((n) => midiOf(n.p)).join();
  const after = line[i + 1] ? [midiOf(line[i + 1].p)] : [];
  const all = fills({ slots, pools, to: m, toPlace: place, prev, taste: { spice: 2, loose: true } });
  const ways = WAYS.flatMap((way) => {
    const sorted = all.filter((f) => f.way === way && f.notes.join() !== now).map((f) => ({ f, c: price(tail, [...f.notes, m, ...after]) })).sort((a, b) => a.c - b.c);
    for (const { f } of sorted.slice(0, 6)) {
      const notes = spellLine(f.notes.map((x, k) => ({ m: x, at: slots[k].at, dur: 0.5, place: slots[k].place })).concat([{ m, at: goal.at, dur: goal.dur, place }]), places, home).slice(0, -1);
      const whole = [...before, ...notes, ...line.slice(i)];
      const told = readLine(whole, places, home);
      if (told.slice(before.length, before.length + notes.length).every((t) => t.role !== "free")) return [{ way, notes }];
    }
    return [];
  });
  return { from, ways };
}
