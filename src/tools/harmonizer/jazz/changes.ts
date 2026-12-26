/** A melody, and the chord symbols that may stand under it. In jazz a chord holds
 *  a bar or half of one, and the melody is its colour: a ninth, a thirteenth, a
 *  sharpened eleventh. So the search asks two things of every chord: how the notes
 *  of its bar sit on it, and where it comes from and goes to. */

import { misfit, readSymbol, sortOf } from "../../../twentieth/engine/symbols";
import { simple } from "../../../jazz/engine/voicings";
import { Key, SpelledPitch, midiOf } from "../../../workbook/pitch";
import { Meter, barsOf } from "../time";

export type Family = "maj" | "min" | "dom" | "hd" | "dim";
/** a chord a bar; ii–V and substitutes; three homes */
export type Load = 1 | 2 | 3;
export type Idea = "near" | "chain" | "new";

export type Tune = { key: Key; notes: { p: SpelledPitch; at: number; dur: number }[]; meter: Meter; /** quarters before the first barline */ upbeat: number; total: number; /** moments at which a phrase ends */ ends: number[] };
export type Change = { start: number; dur: number; /** semitones above the tonic */ rel: number; q: Family; /** "Bb", "F#" */ root: string; /** "7b9" */ sort: string };
export type Chart = { idea: Idea; load: Load; changes: Change[] };

export const mod12 = (n: number) => ((n % 12) + 12) % 12;
const EPS = 1e-6;
export const symOf = (c: Pick<Change, "root" | "sort">) => c.root + c.sort;
/** what a chord is, whatever its colour */
export const idOf = (c: Pick<Change, "rel" | "q">) => `${c.rel}${c.q}`;

export function tuneOf(key: Key, notes: { p: SpelledPitch; dur: number }[], ends: readonly number[], meter: Meter, upbeat: number): Tune {
  let at = 0;
  const placed = notes.map((n) => { const x = { p: n.p, at, dur: n.dur }; at += n.dur; return x; });
  return { key, notes: placed, meter, upbeat, total: at, ends: ends.map((i) => placed[i].at + placed[i].dur) };
}

/* ---------------- names ---------------- */

const LETTER = [0, 2, 4, 5, 7, 9, 11];
/** the degree each distance is written on, for chords that rise and for all the others */
const DEGREE = [1, 2, 2, 3, 3, 4, 5, 5, 6, 6, 7, 7];
const RISING = [1, 1, 2, 2, 3, 4, 4, 5, 5, 6, 6, 7];
/** The root as it stands on a lead sheet in this key. */
export function rootName(key: Key, rel: number, q: Family): string {
  const t = { ...key.tonic, octave: 4 };
  const up = q === "dim" || (rel === 6 && q !== "dom" && q !== "maj") || (key.mode === "minor" && rel === 9);
  const d = (up ? RISING : DEGREE)[rel] - 1;
  const p = { letter: (t.letter + d) % 7, alter: 0, octave: 4 + Math.floor((t.letter + d) / 7) };
  let r = simple({ ...p, alter: midiOf(t) + rel - midiOf(p) });
  // nobody reads C flat, unless it belongs to the key
  const own = (key.mode === "major" ? [0, 2, 4, 5, 7, 9, 11] : [0, 2, 3, 5, 7, 8, 10]).includes(rel);
  if (!own && [["C", -1], ["F", -1], ["E", 1], ["B", 1]].some(([l, a]) => "CDEFGAB"[r.letter] === l && r.alter === a)) {
    const letter = (r.letter + (r.alter < 0 ? 6 : 1)) % 7;
    r = { ...r, letter, alter: mod12(midiOf(r) - LETTER[letter] + 6) - 6 };
  }
  return `${"CDEFGAB"[r.letter]}${r.alter > 0 ? "#" : r.alter < 0 ? "b" : ""}`;
}

/* ---------------- how a melody sits on a chord ---------------- */

export const SORTS_OF: Record<Family, string[]> = {
  maj: ["maj7", "maj9", "maj13", "6", "69", "maj7#11"],
  min: ["m7", "m9", "m11", "m6", "mM7"],
  dom: ["7", "9", "13", "7b9", "13b9", "7#9", "7#11", "13#11", "7b13", "7alt", "7sus"],
  hd: ["m7b5"],
  dim: ["dim7"],
};
/** what a colour costs by itself: the plain one is free */
const DEAR: Record<string, number> = {
  maj7: 0, maj9: 0.05, maj13: 0.05, "6": 0.1, "69": 0.12, "maj7#11": 0.15, m7: 0, m9: 0.04, m11: 0.08, m6: 0.25, mM7: 0.5, m7b5: 0, dim7: 0,
  "7": 0, "9": 0.04, "13": 0.05, "7b9": 0.12, "13b9": 0.2, "7#9": 0.25, "7#11": 0.2, "13#11": 0.24, "7b13": 0.22, "7alt": 0.28, "7sus": 0.3,
};

export type Heard = { x: number; w: number; strong: boolean; soft: boolean };
/** The notes that sound inside a stretch: how heavy each one is, and whether it only passes. */
export function heardIn(t: Tune, start: number, dur: number): Heard[] {
  return t.notes.flatMap((n, i): Heard[] => {
    const from = Math.max(n.at, start);
    const long = Math.min(n.at + n.dur, start + dur) - from;
    if (long < EPS) return [];
    const next = t.notes[i + 1];
    const opens = from - start < EPS;
    const beat = Math.abs(from - Math.round(from)) < EPS;
    const strong = long >= 1.5 - EPS || (opens && long >= 1 - EPS) || (n.at + n.dur >= t.total - EPS);
    return [{ x: mod12(midiOf(n.p)), w: long * (opens ? 1.5 : beat ? 1 : 0.7), strong, soft: !strong && !!next && Math.abs(midiOf(next.p) - midiOf(n.p)) <= 2 }];
  });
}

type Info = { rootless: Set<number>; own: Set<number> };
const INFO = new Map<string, Info>();
const infoOf = (sort: string): Info => {
  let i = INFO.get(sort);
  if (!i) {
    const s = sortOf(readSymbol(`C${sort}`));
    i = { own: new Set([...s.must, ...s.may]), rootless: new Set(s.must) };
    INFO.set(sort, i);
  }
  return i;
};
/** How gladly this colour carries these notes: 0 gladly, above 1 not at all. */
/** (a note that is held and does not belong is out of the question) */
export function fitOf(sort: string, root: number, heard: Heard[]): number {
  const { own } = infoOf(sort);
  let [bad, all] = [0, 0];
  let clash = 0;
  for (const h of heard) {
    const x = mod12(h.x - root);
    all += h.w;
    // a root over a major seventh, a plain third doubled: allowed, but there is better
    if (own.has(x)) bad += h.w * (x === 0 ? (sort.startsWith("maj") ? 0.4 : 0.12) : x === 7 ? 0.06 : 0);
    else if (h.strong) { bad += h.w * 1.4; clash += 3; }
    else bad += h.w * (h.soft ? 0.25 : 0.6);
  }
  return DEAR[sort] + (all ? bad / all : 0) + clash;
}
export const strongFit = (sort: string, root: number, heard: Heard[]) => heard.every((h) => !h.strong || infoOf(sort).own.has(mod12(h.x - root)));

/* ---------------- where a chord comes from and goes to ---------------- */

const FAMILIES: Family[] = ["maj", "min", "dom", "hd", "dim"];
type Kind = { rel: number; q: Family; id: string };
const KINDS: Kind[] = Array.from({ length: 12 }, (_, rel) => FAMILIES.map((q) => ({ rel, q, id: `${rel}${q}` }))).flat();

const NEAR_MAJOR: Record<string, number> = { "0maj": 0, "2min": 0, "4min": 0.3, "5maj": 0.2, "7dom": 0, "9min": 0.2, "11hd": 0.6 };
const FAR_MAJOR: Record<string, number> = {
  // dominants of the other degrees, and what comes before them
  "0dom": 0.7, "2dom": 0.6, "4dom": 0.7, "9dom": 0.55, "11dom": 0.9, "4hd": 0.8, "7min": 0.7, "6hd": 0.8, "1hd": 1.3,
  // a tritone away, with or without a chord of their own before them
  "1dom": 0.7, "3dom": 0.9, "8dom": 0.9, "10dom": 0.7, "6dom": 1, "5dom": 1, "8min": 1.2, "3min": 1, "5min": 0.7, "10min": 1.2, "6min": 1.3, "1min": 1.6,
  // borrowed
  "8maj": 0.9, "1maj": 1, "3maj": 1.1, "10maj": 1.3, "2hd": 0.8, "0min": 1.8,
  "1dim": 0.7, "3dim": 0.8, "6dim": 0.8, "8dim": 0.8, "11dim": 1.1,
};
const NEAR_MINOR: Record<string, number> = { "0min": 0, "2hd": 0, "3maj": 0.3, "5min": 0.2, "7dom": 0, "8maj": 0.2, "10dom": 0.5 };
const FAR_MINOR: Record<string, number> = {
  "0dom": 0.6, "2dom": 0.7, "3dom": 0.8, "5dom": 0.9, "7min": 0.7, "10min": 0.8, "0hd": 1.1, "9hd": 0.8, "7hd": 0.9,
  "1dom": 0.7, "8dom": 0.6, "6dom": 1, "9dom": 1.1, "4dom": 1.1, "11dom": 1.2, "2min": 0.7, "8min": 1.2, "3min": 1.2, "1min": 1.3, "6min": 1.4,
  "1maj": 0.9, "10maj": 1.2, "5maj": 1.4, "11dim": 0.8, "6dim": 0.9, "4dim": 0.9, "9dim": 0.9, "1dim": 1.1,
};
const nearOf = (minor: boolean) => (minor ? NEAR_MINOR : NEAR_MAJOR);
const homeOf = (minor: boolean) => (minor ? "0min" : "0maj");
export const inKey = (c: Pick<Change, "rel" | "q">, key: Key) => idOf(c) in nearOf(key.mode === "minor");

type Taste = { minor: boolean; load: Load; idea: Idea; /** how strongly three homes are asked for */ pull: number };
function baseCost(k: Kind, y: Taste): number {
  const near = nearOf(y.minor)[k.id];
  const far = (y.minor ? FAR_MINOR : FAR_MAJOR)[k.id];
  if (y.pull) {
    // the other two homes, their dominants, and the chords before those
    if (["4maj", "8maj"].includes(k.id)) return 0.2;
    if (["11dom", "3dom"].includes(k.id)) return 0.2;
    if (["6min", "10min"].includes(k.id)) return 0.5;
  }
  if (y.idea === "new") return near !== undefined ? 0.5 + near : (far ?? 2.4) * 0.35 + (k.id === "0min" ? 1.5 : 0);
  if (near !== undefined) return near + (y.idea === "chain" && ["0maj", "0min"].includes(k.id) ? 0.4 : 0);
  if (far === undefined) return 2.6;
  const plain = y.load === 1 ? (k.q === "dom" && [0, 2, 4, 9].includes(k.rel) ? 0.35 : 1.2) : 0;
  return far * (y.idea === "chain" ? 0.4 : 1) + plain;
}

/** From one chord to the next. A dominant falls by a fifth or by a semitone; a ii waits for its V. */
export function moveCost(a: Kind | Change, b: Kind | Change, minor: boolean, load: Load, idea: Idea = "near"): number {
  const d = mod12(b.rel - a.rel);
  if (d === 0 && a.q === b.q) return load === 1 ? 0.8 : 1.2;
  if (a.q === "dom") {
    if (d === 5) return b.q === "hd" ? 0.5 : b.q === "dim" ? 3 : 0;
    if (d === 11) return b.q === "dim" || b.q === "hd" ? 3 : idea === "chain" && load > 1 ? -0.3 : 0.15;
    // the back door, a dominant that waits one bar more, and the home that does not come
    if (a.rel === 10 && b.rel === 0 && !minor && b.q === "maj") return 0.4;
    if (d === 0 && b.q === "min") return 0.7;
    if (a.rel === 7 && (minor ? b.rel === 8 && b.q === "maj" : (b.rel === 9 || b.rel === 4) && b.q === "min")) return 0.8;
    if (d === 6 && b.q === "dom") return 0.5;
    if (d === 1 && b.q === "dim") return 0.4;
    return 3.5;
  }
  if (a.q === "dim") return b.q !== "dim" && d === 1 ? 0 : d === 11 && b.q === "min" ? 0.2 : 3.5;
  if (a.q === "hd") return b.q === "dom" && d === 5 ? -0.3 : b.q === "dom" && d === 11 ? 0.3 : 3;
  if (a.q === "min" && b.q === "dom") return d === 5 ? -0.5 : d === 11 ? 0 : 0.8;
  if (b.q === "dim") return d === 1 ? 0.2 : 1.8;
  if (d === 0) return b.q === "min" ? 0.5 : 0.9;
  if (d === 6) return 1;
  return [0, 0.5, 0.3, 0.4, 0.5, 0.3, 1, 0.5, 0.5, 0.3, 0.3, 0.4][d];
}

/* ---------------- the road ---------------- */

export type Place = { start: number; dur: number; whole: boolean; /** the other half stands before this one */ second: boolean };
export type Lock = Pick<Change, "start" | "dur" | "rel" | "q">;

/** Every bar, and the two halves it may be cut into. The upbeat has no chord. */
export function barPlaces(t: Tune): { bar: Place; halves: [Place, Place] | null }[] {
  let at = 0;
  const bars = barsOf(t.total, t.meter, t.upbeat).map((dur) => { const b = { start: at, dur }; at += dur; return b; });
  return bars.slice(t.upbeat > EPS && bars.length > 1 ? 1 : 0).map(({ start, dur }) => {
    const first = dur === t.meter[0] && dur >= 3 ? 2 : null;
    return {
      bar: { start, dur, whole: true, second: false },
      halves: first ? [{ start, dur: first, whole: false, second: false }, { start: start + first, dur: dur - first, whole: false, second: true }] : null,
    };
  });
}

type Road = { cost: number; k: Kind; place: Place; before: Road | null; home: number };

export type Wish = { load: Load; idea: Idea; locks?: Lock[]; /** charts already offered: another road is wanted */ seen?: Chart[]; /** how hard to keep away from them */ away?: number; /** the plain chart, which the new harmony leaves */ from?: Chart };

const overlaps = (a: { start: number; dur: number }, b: { start: number; dur: number }) => a.start < b.start + b.dur - EPS && b.start < a.start + a.dur - EPS;
const same = (a: { start: number; dur: number }, b: { start: number; dur: number }) => Math.abs(a.start - b.start) < EPS && Math.abs(a.dur - b.dur) < EPS;

function road(t: Tune, w: Wish, pull: number): Road | null {
  const minor = t.key.mode === "minor";
  const tonic = mod12(midiOf({ ...t.key.tonic, octave: 4 }));
  const y: Taste = { minor, load: w.load, idea: w.idea, pull };
  const places = barPlaces(t);
  const home = homeOf(minor);
  const end = t.total;
  const base = new Map(KINDS.map((k) => [k.id, baseCost(k, y)]));

  /** the chords that may stand in one place, with all that they cost there by themselves */
  const at = (p: Place): { k: Kind; cost: number }[] => {
    const lock = w.locks?.find((l) => same(l, p));
    const heard = heardIn(t, p.start, p.dur);
    const share = p.dur / t.meter[0];
    const last = Math.abs(p.start + p.dur - end) < EPS;
    const rests = last || t.ends.some((e) => e > p.start + EPS && e <= p.start + p.dur + EPS);
    const olds = (w.seen ?? []).map((c) => c.changes.find((x) => overlaps(x, p))).filter((x) => !!x).map((x) => idOf(x!));
    const plain = w.from?.changes.find((x) => overlaps(x, p));
    return KINDS.flatMap((k) => {
      if (lock) return idOf(lock) === k.id ? [{ k, cost: 0 }] : [];
      const root = mod12(tonic + k.rel);
      const fit = Math.min(...SORTS_OF[k.q].map((s) => fitOf(s, root, heard)));
      // no colour of this chord carries the long notes: only when there is nothing else
      let cost = 3 * fit * (0.5 + share / 2) + base.get(k.id)! + (fit > 2.5 ? 12 : 0);
      if (last) cost += k.id === home ? -2 : 5;
      else if (rests) cost += k.id === home || k.id === "7dom" ? -0.3 : 0.4;
      else if (k.id === home && p.start > t.upbeat + EPS) cost += 0.35;
      if (Math.abs(p.start - t.upbeat) < EPS && !last) cost += k.id === home ? 0 : k.id in nearOf(minor) ? (w.idea === "near" ? 0.7 : 0.3) : w.idea === "new" ? 0.4 : 1.5;
      if (!last) cost += 0.55 * (w.away ?? 1) * olds.filter((o) => o === k.id).length;
      if (w.idea === "new" && plain && !last && plain.rel === k.rel) cost += 1.1;
      return cost < 30 ? [{ k, cost }] : [];
    });
  };

  const step = (r: Road | null, p: Place, o: { k: Kind; cost: number }): Road => {
    let cost = (r?.cost ?? 0) + o.cost;
    let centre = r?.home ?? 0;
    if (r) {
      cost += moveCost(r.k, o.k, minor, w.load, w.idea);
      // the last step home wants a dominant behind it
      if (p.start + p.dur > end - EPS && o.k.id === home) cost += r.k.q === "dom" ? -0.6 : r.k.id === home ? 0.5 : 0.9;
      const locked = w.locks?.some((l) => same(l, p));
      // one chord in two halves of a bar is one chord
      if (p.second && r.k.id === o.k.id && !locked) cost += 9;
      if (r.before && r.before.k.id === o.k.id && o.k.q !== "dom") cost += 0.6;
      if (pull && r.k.q === "dom" && mod12(o.k.rel - r.k.rel) === 5 && (o.k.q === "maj" || o.k.id === home) && [0, 4, 8].includes(o.k.rel) && o.k.rel !== centre) {
        cost -= pull;
        centre = o.k.rel;
      }
    }
    return { cost, k: o.k, place: p, before: r, home: centre };
  };
  const prune = (rs: Road[]) => {
    const best = new Map<string, Road>();
    for (const r of rs) {
      const id = `${r.k.id} ${r.before?.k.id} ${r.home}`;
      if (!best.has(id) || best.get(id)!.cost > r.cost) best.set(id, r);
    }
    return [...best.values()].sort((a, b) => a.cost - b.cost).slice(0, 110);
  };
  const split = w.load === 1 ? 1.9 : w.load === 2 ? 0.25 : 0.05;
  let roads: (Road | null)[] = [null];
  for (const { bar, halves } of places) {
    const next: Road[] = [];
    const cut = w.locks?.some((l) => overlaps(l, bar) && !same(l, bar));
    const full = w.locks?.some((l) => same(l, bar));
    if (!cut) { const os = at(bar); for (const r of roads) for (const o of os) next.push(step(r, bar, o)); }
    if (halves && !full) {
      const [a, b] = halves.map(at);
      const mid = prune(roads.flatMap((r) => a.map((o) => step(r, halves[0], { ...o, cost: o.cost + split }))));
      for (const r of mid) for (const o of b) next.push(step(r, halves[1], o));
    }
    roads = prune(next);
    if (!roads.length) return null;
  }
  return roads[0];
}

const kindsOf = (r: Road): Road[] => { const out: Road[] = []; for (let k: Road | null = r; k; k = k.before) out.unshift(k); return out; };

/** The colour of every chord: what the melody asks for, and what the next chord likes to hear. */
export function colour(t: Tune, changes: Omit<Change, "sort">[], load: Load): Change[] {
  const minor = t.key.mode === "minor";
  return changes.map((c, i) => {
    const next = changes[i + 1];
    const root = mod12(midiOf(readSymbol(c.root).root));
    const heard = heardIn(t, c.start, c.dur);
    const d = next ? mod12(next.rel - c.rel) : -1;
    const like = (s: string): number => {
      if (c.q === "dom") {
        if (d === 11) return s === "7#11" || s === "13#11" ? (load > 1 ? -0.3 : 0) : ["7b9", "7alt", "7b13", "13b9", "7#9"].includes(s) ? 0.6 : 0;
        if (d === 5 && (next.q === "min" || next.q === "hd")) return s === "7b9" ? -0.35 : s === "7alt" && load > 1 ? -0.35 : ["9", "13", "7#11", "13#11"].includes(s) ? 0.4 : 0;
        if (load > 1 && d === 5) return s === "13" ? -0.18 : s === "9" ? -0.12 : 0;
      }
      if (c.q === "min" && c.rel === 0 && minor) return s === "m6" ? (next ? -0.4 : -0.7) : 0;
      if (c.q === "min" && load > 1) return s === "m9" ? -0.08 : 0;
      if (c.q === "maj" && c.rel === 0 && !next) return s === "69" || s === "6" ? -0.3 : 0;
      if (c.q === "maj" && load > 1) return s === "maj9" ? -0.08 : 0;
      return 0;
    };
    const best = SORTS_OF[c.q].map((s) => ({ s, cost: 2.5 * fitOf(s, root, heard) + like(s) })).sort((a, b) => a.cost - b.cost)[0];
    return { ...c, sort: best.s };
  });
}

const written = (t: Tune, w: Wish, r: Road): Chart => {
  const raw = kindsOf(r).map(({ k, place }) => ({ start: place.start, dur: place.dur, rel: k.rel, q: k.q, root: rootName(t.key, k.rel, k.q) }));
  return { idea: w.idea, load: w.load, changes: colour(t, raw, w.load) };
};
/** How many homes a chart comes to rest in, each through its own dominant. */
export function centresIn(changes: Pick<Change, "rel" | "q">[]): number[] {
  const at = changes.flatMap((c, i) => {
    const p = changes[i - 1];
    return p?.q === "dom" && mod12(c.rel - p.rel) === 5 && (c.q === "maj" || (c.rel === 0 && c.q === "min")) ? [c.rel] : [];
  });
  return [...new Set(at)];
}

/** One chart for one wish. Three homes are asked for more and more loudly, until they come. */
export function harmonize(t: Tune, w: Wish): Chart | null {
  if (w.load < 3 || w.idea === "chain") { const r = road(t, w, 0); return r && written(t, w, r); }
  let out: Chart | null = null;
  for (const pull of [1.6, 2.6, 3.8, 5.5]) {
    const r = road(t, w, pull);
    if (!r) break;
    out = written(t, w, r);
    if (centresIn(out.changes).filter((c) => [0, 4, 8].includes(c)).length >= 3) break;
  }
  return out;
}

/** Three charts for one melody: near home, a long chain, and a harmony that nobody expected. */
export function charts(t: Tune, load: Load, seen: Chart[] = [], locks?: Lock[]): Chart[] {
  const look = (c: Chart) => c.changes.map((x) => `${x.start}${idOf(x)}`).join();
  const had = new Set(seen.map(look));
  const out: Chart[] = [];
  const from = seen.find((c) => c.idea === "near");
  for (const idea of ["near", "chain", "new"] as Idea[]) {
    for (const away of [1, 2.5, 5]) {
      const c = harmonize(t, { load, idea, locks, seen: [...seen, ...out], from: from ?? out[0], away });
      if (!c || had.has(look(c))) continue;
      had.add(look(c));
      out.push(c);
      break;
    }
  }
  return out;
}

/* ---------------- one chord changed by hand ---------------- */

export type Swap = { change: Change[]; /** how many chords of the chart it replaces, from the chosen one on */ over: number; he: string };

/** Everything that may stand in the place of a chord, and the ways to cut its bar in two. */
export function swapsAt(t: Tune, c: Chart, i: number, most = 8): Swap[] {
  const minor = t.key.mode === "minor";
  const tonic = mod12(midiOf({ ...t.key.tonic, octave: 4 }));
  const [prev, now, next] = [c.changes[i - 1], c.changes[i], c.changes[i + 1]];
  const make = (rel: number, q: Family, start = now.start, dur = now.dur) => ({ start, dur, rel, q, root: rootName(t.key, rel, q) });
  const fits = (rel: number, q: Family, start = now.start, dur = now.dur) => {
    const heard = heardIn(t, start, dur);
    return Math.min(...SORTS_OF[q].map((s) => (strongFit(s, mod12(tonic + rel), heard) ? fitOf(s, mod12(tonic + rel), heard) : 9)));
  };
  /** the chosen chord again, coloured beside its neighbours */
  const dress = (xs: Omit<Change, "sort">[]) => colour(t, [...(prev ? [prev] : []), ...xs, ...(next ? [next] : [])], c.load).slice(prev ? 1 : 0).slice(0, xs.length);
  const out: Swap[] = [];
  const cut = barPlaces(t).find((b) => same(b.bar, now))?.halves;
  if (cut) {
    const [a, b] = cut;
    if (now.q === "dom") {
      const rel = mod12(now.rel - 5);
      const q: Family = next && (next.q === "min" || next.q === "hd") && mod12(next.rel - now.rel) === 5 ? "hd" : "min";
      for (const x of q === "hd" ? (["hd", "min"] as Family[]) : [q])
        if (fits(rel, x, a.start, a.dur) < 1 && fits(now.rel, "dom", b.start, b.dur) < 1) { out.push({ change: dress([make(rel, x, a.start, a.dur), make(now.rel, "dom", b.start, b.dur)]), over: 1, he: "ii לפניו" }); break; }
    }
    if (next && next.q !== "dim" && fits(now.rel, now.q, a.start, a.dur) < 1) {
      const adds: [number, Family, string][] = [[mod12(next.rel + 7), "dom", "דומיננטה לבא"], [mod12(next.rel + 1), "dom", "תחליף טריטון לבא"], [mod12(next.rel + 11), "dim", "מוקטן מחבר"]];
      for (const [rel, q, he] of adds)
        if (!(rel === now.rel && q === now.q) && (q !== "dim" || mod12(next.rel - now.rel) === 2) && fits(rel, q, b.start, b.dur) < 1) out.push({ change: dress([make(now.rel, now.q, a.start, a.dur), make(rel, q, b.start, b.dur)]), over: 1, he });
    }
  }
  const joined = !cut && next && barPlaces(t).find((b) => b.halves && same(b.halves[0], now));
  if (joined) for (const k of [next, now]) if (fits(k.rel, k.q, joined.bar.start, joined.bar.dur) < 1) out.push({ change: dress([make(k.rel, k.q, joined.bar.start, joined.bar.dur)]), over: 2, he: "אקורד אחד לכל התיבה" });
  const singles = KINDS.filter((k) => k.id !== idOf(now)).map((k) => {
    const sub = now.q === "dom" && k.q === "dom" && mod12(k.rel - now.rel) === 6;
    const cost = 3 * fits(k.rel, k.q) + ((minor ? FAR_MINOR : FAR_MAJOR)[k.id] ?? nearOf(minor)[k.id] ?? 2.4) + (prev ? moveCost(prev, k, minor, c.load) : 0) + (next ? moveCost(k, next, minor, c.load) : k.id === homeOf(minor) ? 0 : 1.5) - (sub ? 0.8 : 0);
    return { k, cost, sub };
  }).filter((x) => x.cost < 9).sort((a, b) => a.cost - b.cost).slice(0, most);
  return [...out, ...singles.map(({ k, sub }): Swap => ({ change: dress([make(k.rel, k.q)]), over: 1, he: sub ? "תחליף טריטון" : "" }))];
}
export const swapIn = (c: Chart, i: number, s: Swap): Chart => ({ ...c, changes: [...c.changes.slice(0, i), ...s.change, ...c.changes.slice(i + s.over)] });

/** The same check that the lessons use: does the melody belong to the symbols? The first strong note that does not. */
export function stranger(t: Tune, c: Change): number | null {
  const s = readSymbol(symOf(c));
  const root = mod12(midiOf(s.root));
  const bad = heardIn(t, c.start, c.dur).find((h) => h.strong && misfit(s, [root + 48, 60 + h.x], true));
  return bad ? bad.x : null;
}
