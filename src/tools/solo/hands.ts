/** The left hand of a pianist who plays alone: a root, a voicing without it, and the ways to join them.
 *  No UI here. Every chord is checked against its symbol in the tests. */

import { pile, simple, toneOf } from "../../jazz/engine/voicings";
import { ScaleId, scaleOf, spell } from "../../twentieth/engine/scales";
import { SortId, Sym, memberOf, readSymbol, rootPc, sortOf } from "../../twentieth/engine/symbols";
import { noteText } from "../../workbook/notes";
import { SpelledPitch, midiOf, spellScale } from "../../workbook/pitch";
import { Bar, Home, belongs, homeKey, mod12, scaleSet } from "./chart";

export type Place = { sym: string; s: Sym; beats: number; /** quarters from the start */ at: number; bar: number };
export const placesOf = (bars: Bar[]): Place[] => {
  let at = 0;
  return bars.flatMap((b, bar) => b.map(({ sym, beats }) => { const p = { sym, s: readSymbol(sym), beats, at, bar }; at += beats; return p; }));
};

/* ---------------- a voicing without the root ---------------- */

/** Two ways to hold every chord: the third at the bottom, or the seventh. */
const FORMS: Record<SortId, [string, string]> = {
  "": ["3 5 1", "5 1 3"], "6": ["3 5 6 9", "6 9 3 5"], "69": ["3 5 6 9", "6 9 3 5"],
  maj7: ["3 5 7 9", "7 9 3 5"], maj9: ["3 5 7 9", "7 9 3 5"], maj13: ["3 13 7 9", "7 9 3 13"], "maj7#11": ["3 ♯11 7 9", "7 9 3 ♯11"], "maj7#5": ["3 ♯5 7 9", "7 9 3 ♯5"],
  m: ["3 5 1", "5 1 3"], m6: ["3 5 6 9", "6 9 3 5"], m7: ["3 5 7 9", "7 9 3 5"], m9: ["3 5 7 9", "7 9 3 5"], m11: ["3 11 7 9", "7 9 3 11"], mM7: ["3 5 7 9", "7 9 3 5"],
  m7b5: ["3 5 7 1", "7 1 3 5"], dim7: ["3 5 7 1", "7 1 3 5"],
  "7": ["3 13 7 9", "7 9 3 13"], "9": ["3 5 7 9", "7 9 3 5"], "13": ["3 13 7 9", "7 9 3 13"], "7#11": ["3 ♯11 7 9", "7 9 3 ♯11"], "13#11": ["3 ♯11 13 7", "7 3 ♯11 13"],
  "7b9": ["3 5 7 ♭9", "7 ♭9 3 5"], "7#9": ["3 5 7 ♯9", "7 ♯9 3 5"], "13b9": ["3 13 7 ♭9", "7 ♭9 3 13"], "13b9#11": ["3 13 7 ♭9", "7 ♭9 3 13"], "7#5": ["3 ♯5 7 9", "7 9 3 ♯5"], "7b13": ["3 ♭13 7 9", "7 9 3 ♭13"], "7alt": ["3 ♭13 7 ♯9", "7 ♯9 3 ♭13"],
  "7sus": ["4 13 7 9", "7 9 4 13"], susb9: ["4 5 7 ♭9", "7 ♭9 4 5"],
};
/** Where the lowest finger may stand: under middle C, but not so low that four notes growl. */
export const FLOOR: [number, number] = [46, 59];

const isSmall = (s: Sym) => sortOf(s).must.includes(3);
/** The members this chord takes here: its colour depends on the key and on what comes next. */
export function membersAt(places: Place[], i: number, home: Home): [string, string] {
  const { s, sym } = places[i];
  const own = scaleSet(home);
  // the ninth of iii would be a note from outside the key
  if (s.sort === "m7" && belongs(sym, home) && !own.has(mod12(rootPc(s) + 2))) return ["3 5 7 1", "7 1 3 5"];
  // a plain dominant that goes to a minor chord keeps its bright ninth and thirteenth to itself
  const next = places.slice(i + 1).find((p) => p.sym !== sym);
  if (s.sort === "7" && next && isSmall(next.s) && mod12(rootPc(next.s) - rootPc(s)) === 5) return ["3 5 7 1", "7 1 3 5"];
  return FORMS[s.sort];
}

export type Start = "near" | "third" | "seventh";
export type Voiced = { ps: SpelledPitch[]; names: string[]; form: 0 | 1 };
const moved = (a: number[], b: number[]) => {
  const n = Math.max(a.length, b.length);
  let sum = 0;
  for (let k = 0; k < n; k++) sum += Math.abs((a[k] ?? a[a.length - 1]) - (b[k] ?? b[b.length - 1]));
  return sum;
};
/** Every chord as near to the one before it as a hand can be, all the way through.
 *  `roof`: the lowest note of the tune over each chord, which the hand keeps under. */
export function voice(places: Place[], home: Home, start: Start = "near", roof: number[] = []): Voiced[] {
  type Step = { v: Voiced; m: number[]; cost: number; from: number };
  const table: Step[][] = [];
  places.forEach((p, i) => {
    const forms = membersAt(places, i, home);
    let row: Step[] = ([0, 1] as const).flatMap((form) =>
      [FLOOR[0], FLOOR[0] + 6].map((low) => pile(p.sym, forms[form], low)).filter((ps, k, all) => midiOf(ps[0]) <= FLOOR[1] && (!k || midiOf(ps[0]) !== midiOf(all[0][0]))).map((ps) => ({ v: { ps, names: forms[form].split(" "), form }, m: ps.map(midiOf), cost: 0, from: -1 })));
    if (!i && start !== "near") row = row.filter((x) => x.v.form === (start === "third" ? 0 : 1));
    for (const x of row) {
      const self = Math.max(0, 51 - x.m[0]) * 0.7 + Math.max(0, x.m[0] - 57) * 0.8 + (x.m[x.m.length - 1] >= (roof[i] ?? 99) ? 30 + 4 * (x.m[x.m.length - 1] - roof[i]) : 0);
      if (!i) x.cost = self + (start === "near" ? 0.2 * Math.abs(x.m[0] - 53) : 0);
      else {
        const same = places[i - 1].sym === p.sym;
        const costs = table[i - 1].map((y) => y.cost + 0.5 * moved(y.m, x.m) + (same && y.v.form === x.v.form ? 15 : 0));
        const k = costs.indexOf(Math.min(...costs));
        x.from = k;
        x.cost = self + costs[k];
      }
    }
    table.push(row);
  });
  const out: Voiced[] = [];
  let k = table.length ? table[table.length - 1].reduce((b, x, i, r) => (x.cost < r[b].cost ? i : b), 0) : -1;
  for (let i = table.length - 1; i >= 0; i--) {
    out.unshift(table[i][k].v);
    k = table[i][k].from;
  }
  return out;
}

/** The best hand for this chord, from where the hand really is. */
export function nearest(places: Place[], i: number, home: Home, from: number[] | null): Voiced {
  const forms = membersAt(places, i, home);
  const all = ([0, 1] as const).flatMap((form) => [FLOOR[0], FLOOR[0] + 6].map((low): Voiced => ({ ps: pile(places[i].sym, forms[form], low), names: forms[form].split(" "), form }))).filter((v) => midiOf(v.ps[0]) <= FLOOR[1]);
  const cost = (v: Voiced) => { const m = v.ps.map(midiOf); return from?.length ? moved(from, m) + (moved(from, m) ? 0 : i && places[i - 1].sym === places[i].sym ? 40 : 0) : Math.abs(m[0] - 53); };
  return all.reduce((a, b) => (cost(b) < cost(a) ? b : a));
}

/* ---------------- the bass ---------------- */

const bassAt = (s: Sym, low: number): SpelledPitch => {
  const root = s.bass ?? s.root;
  return { ...root, octave: root.octave + Math.ceil((low - midiOf(root)) / 12) };
};
/** Roots where the piano speaks clearly, each near the one before it. */
export function roots(places: Place[], [lo, hi]: [number, number] = [33, 48]): SpelledPitch[] {
  let last: number | null = null;
  return places.map(({ s }) => {
    const first = bassAt(s, lo);
    const all = [first, { ...first, octave: first.octave + 1 }].filter((p) => midiOf(p) <= hi);
    const cost = (p: SpelledPitch) => 0.5 * Math.abs(midiOf(p) - 40) + (last === null ? 0 : 0.4 * Math.abs(midiOf(p) - last)) + Math.max(0, 36 - midiOf(p));
    const best = all.sort((a, b) => cost(a) - cost(b))[0];
    last = midiOf(best);
    return best;
  });
}
/** The member that stands for the fifth in this chord. */
const fifthName = (s: Sym): string => (s.sort === "7alt" || s.sort === "7b13" ? "♭13" : s.sort === "maj7#5" || s.sort === "7#5" ? "♯5" : "5");
const pureFifth = (s: Sym) => fifthName(s) === "5" && !["m7b5", "dim7"].includes(s.sort);
const nearTo = (sym: string, name: string, m: number, [lo, hi]: [number, number]): SpelledPitch => {
  const p = toneOf(sym, name, lo);
  const all = [p, { ...p, octave: p.octave + 1 }].filter((x) => midiOf(x) <= hi && midiOf(x) !== m);
  return all.sort((a, b) => Math.abs(midiOf(a) - m) - Math.abs(midiOf(b) - m))[0] ?? p;
};

/* ---------------- the scale over a chord ---------------- */

export type Field = { tones: SpelledPitch[]; he: string };
const MODE_AT: ScaleId[] = ["ionian", "dorian", "phrygian", "lydian", "mixolydian", "aeolian", "locrian"];
/** The notes to improvise on: the key itself where the chord is at home in it, the chord's own scale elsewhere. */
export function fieldOf(p: Pick<Place, "s" | "sym">, home: Home): Field {
  const f = fieldAs(p, home);
  // a double sharp is written as the hand below writes it
  return { ...f, tones: f.tones.map((t) => (Math.abs(t.alter) > 1 ? simple(t) : t)) };
}
function fieldAs({ s, sym }: Pick<Place, "s" | "sym">, home: Home): Field {
  const root = { ...s.root, octave: 4 };
  if (home.mode === "major" && belongs(sym, home)) {
    const scale = spellScale({ ...homeKey(home).tonic, octave: 4 }, "major");
    const d = scale.slice(0, 7).findIndex((p) => mod12(midiOf(p)) === rootPc(s));
    if (d >= 0) return { tones: spell(root, MODE_AT[d]), he: scaleOf(MODE_AT[d]).he };
  }
  const id = sortOf(s).scale;
  const tones = spell(root, id);
  if (s.sort !== "dim7") return { tones, he: scaleOf(id).he };
  // eight notes on seven letters: each is written as the key or the chord writes it
  const known = [...["1", "3", "5", "7"].map((n) => toneOf(sym, n, 60)), ...spellScale({ ...homeKey(home).tonic, octave: 4 }, home.mode)];
  return { tones: tones.map((t) => { const k = known.find((x) => mod12(midiOf(x)) === mod12(midiOf(t))); return k ? { ...k, octave: k.octave + Math.round((midiOf(t) - midiOf(k)) / 12) } : t; }), he: scaleOf(id).he };
}

/* ---------------- the styles ---------------- */

export type StyleId = "ballad" | "fifths" | "stride" | "bounce" | "walking" | "harp" | "twelve";
export type What = "root" | "fifth" | "low" | "chord" | "tone" | "scale" | "approach" | "again" | "harp" | "rest";
/** One thing that the left hand does. `v` is its written value: "q.", "3e". */
export type Cell = { v: string; ps: SpelledPitch[]; what: What; place: number; tie?: true };
export const LEN: Record<string, number> = { w: 4, "h.": 3, h: 2, "q.": 1.5, q: 1, e: 0.5, "3e": 1 / 3 };

type Ctx = { places: Place[]; home: Home; voiced: Voiced[]; low: SpelledPitch[]; variant: number };
const isEnd = ({ places, home }: Ctx, i: number) => i === places.length - 1 && places[i].beats >= 2 && rootPc(places[i].s) === mod12(midiOf({ ...homeKey(home).tonic, octave: 4 })) && !(sortOf(places[i].s).must.includes(4) && sortOf(places[i].s).must.includes(10));
const again = ({ places }: Ctx, i: number) => i > 0 && places[i - 1].sym === places[i].sym;

/** A bass on the third beat: the fifth, or a note that sings on to the next root. */
function second(c: Ctx, i: number, sing: boolean): { p: SpelledPitch; what: What } {
  const { sym, s } = c.places[i];
  const here = midiOf(c.low[i]);
  const range: [number, number] = [31, 50];
  const next = c.low[i + 1];
  if (sing && next && midiOf(next) !== here) {
    const to = midiOf(next);
    const sus = s.sort === "7sus" || s.sort === "susb9";
    const seventh = FORMS[s.sort][0].split(" ").filter((n) => n === "7" || n === "6");
    const members = [sus ? "4" : "3", ...seventh, fifthName(s)].map((n) => nearTo(sym, n, to, range)).filter((p) => midiOf(p) !== here && mod12(midiOf(p) - to));
    const near = members.filter((p) => Math.abs(midiOf(p) - to) <= 2);
    // a step from the next root if the chord has one, and its third if not
    if (near.length || (members.length && mod12(to - here) === 7)) return { p: near[0] ?? members[0], what: "low" };
  }
  if (s.bass) return { p: { ...c.low[i], octave: c.low[i].octave + (here >= 43 ? -1 : 1) }, what: "root" };
  return { p: nearTo(sym, fifthName(s), here, range), what: "fifth" };
}

const cell = (v: string, ps: SpelledPitch[], what: What, place: number, tie?: boolean): Cell => ({ v, ps, what, place, ...(tie && { tie: true as const }) });

/** What the left hand plays while one chord lasts. */
type Way = (c: Ctx, i: number) => Cell[];
const tools = (c: Ctx, i: number) => {
  const { beats } = c.places[i];
  return {
    beats,
    R: (v: string) => cell(v, [c.low[i]], "root", i),
    C: (v: string, tie?: boolean) => cell(v, c.voiced[i].ps, "chord", i, tie),
    _: (v: string) => cell(v, [], "rest", i),
  };
};

const ballad: Way = (c, i) => {
  const { beats, R, C } = tools(c, i);
  if (beats === 1) return [R("e"), C("e")];
  const chordFirst = c.variant === 2 ? i % 2 === 1 : c.variant === 1;
  const [a, b] = beats === 4 ? ["h", "h"] : beats === 3 ? ["h", "q"] : ["q", "q"];
  return chordFirst ? [C(a), R(b)] : [R(a), C(b)];
};
const fifths: Way = (c, i) => {
  const { beats, C } = tools(c, i);
  const { s, sym } = c.places[i];
  const root = c.low[i];
  // under a note of its own in the bass, or without a pure fifth, the root stands alone
  const base = !s.bass && pureFifth(s) ? [root, toneOf(sym, "5", midiOf(root))] : [root];
  const B = (v: string) => cell(v, base, "root", i);
  return beats === 4 ? [B("h"), C("h")] : beats === 3 ? [B("h"), C("q")] : beats === 2 ? [B("q"), C("q")] : [B("e"), C("e")];
};
const stride: Way = (c, i) => {
  const { beats, R, C } = tools(c, i);
  if (beats === 1) return [R("e"), C("e")];
  if (isEnd(c, i)) return beats === 4 ? [R("q"), C("h.")] : beats === 3 ? [R("q"), C("h")] : [R("q"), C("q")];
  if (beats === 2) return [R("q"), C("q")];
  if (beats === 3) return [R("q"), C("q"), C("q")];
  const x = second(c, i, c.variant === 1 && c.places[i + 1]?.sym !== c.places[i].sym);
  const B: Cell = cell("q", [x.p], x.what, i);
  // a chord that goes on for another bar begins it from the fifth
  return again(c, i) && x.what === "fifth" && c.places[i + 1]?.sym === c.places[i].sym ? [B, C("q"), R("q"), C("q")] : [R("q"), C("q"), B, C("q")];
};
const bounce: Way = (c, i) => {
  const { beats, R, C, _ } = tools(c, i);
  const odd = c.places[i].bar % 2 === 1;
  if (c.variant === 1) {
    if (beats === 1) return [C("q")];
    if (beats === 2) return odd ? [_("e"), C("e", true), C("q")] : [C("q"), _("q")];
    if (beats === 3) return [C("q."), C("e", true), C("q")];
    return odd && !isEnd(c, i) ? [_("q"), _("e"), C("e", true), C("q"), _("q")] : [C("q."), C("e", true), C("h")];
  }
  if (beats === 1) return [R("e"), C("e")];
  if (beats === 2) return [R("e"), C("e", true), C("q")];
  if (beats === 3) return [R("q"), _("e"), C("e", true), C("q")];
  if (!odd || isEnd(c, i)) return [R("q."), C("e", true), C("h")];
  const x = second(c, i, false);
  return [R("q"), C("q"), cell("e", [x.p], x.what, i), C("e", true), C("q")];
};
const twelve: Way = (c, i) => {
  const { beats, R, C } = tools(c, i);
  if (isEnd(c, i)) return beats === 4 ? [R("q"), C("h.")] : beats === 3 ? [R("q"), C("h")] : [R("q"), C("q")];
  const three = (low: Cell | null) => [low ?? C("3e"), C("3e"), C("3e")];
  const x = second(c, i, false);
  return Array.from({ length: beats }, (_, b) => three(b === 0 ? R("3e") : b === 2 && beats === 4 ? cell("3e", [x.p], x.what, i) : null)).flat();
};
/** Root, fifth, ninth, tenth, seventh (or the fifth again, where a ninth would be strange): wide below and closer above, as the strings of a harp ring. */
const HARP: Partial<Record<SortId, string>> = {
  "": "1 5 9 3 5", m: "1 5 9 3 5", "6": "1 5 9 3 6", "69": "1 5 9 3 6", m6: "1 5 9 3 6", m7b5: "1 5 3 5 7", dim7: "1 5 3 5 7", "7b9": "1 5 ♭9 3 7", "13b9": "1 5 ♭9 3 7", "13b9#11": "1 5 ♭9 3 7", "7#9": "1 5 ♯9 3 7",
  "7alt": "1 ♭13 ♯9 3 7", "7b13": "1 ♭13 9 3 7", "7#5": "1 ♯5 9 3 7", "maj7#5": "1 ♯5 9 3 7", "7sus": "1 5 9 4 7", susb9: "1 5 ♭9 4 7",
};
export function harpOf(c: Pick<Ctx, "places" | "home" | "low">, i: number): { ps: SpelledPitch[]; names: string[] } {
  const { sym } = c.places[i];
  const s = c.places[i].s;
  const plain = membersAt(c.places, i, c.home)[0].endsWith(" 1") && (s.sort === "m7" || s.sort === "7");
  const names = (plain ? "1 5 3 5 7" : HARP[s.sort] ?? "1 5 9 3 7").split(" ");
  const root = c.low[i];
  let from = midiOf(root) + 1;
  const up = names.slice(1).map((n) => { const p = toneOf(sym, n, from); from = midiOf(p) + 1; return p; });
  return { ps: [root, ...up], names };
}
const harp: Way = (c, i) => {
  const { beats } = tools(c, i);
  const [r, a, b, d, e] = harpOf(c, i).ps;
  const run = (v: string, ...ps: SpelledPitch[]) => ps.map((p, k) => cell(v, [p], k || p !== r ? "harp" : "root", i));
  if (beats === 4) return c.variant === 1 || isEnd(c, i) ? [...run("e", r, a, b, d), ...run("h", e)] : run("e", r, a, b, d, e, d, b, a);
  if (beats === 3) return run("e", r, a, b, d, e, d);
  if (beats === 2) return run("e", r, a, d, e);
  return run("e", r, d);
};

/* ---------------- a bass that walks ---------------- */

const WALK: [number, number] = [28, 50];
type Foot = { p: SpelledPitch; m: number; chord: boolean };
/** Every note from the scale and the chord in the range of a double bass. */
function feet(c: Ctx, i: number): Foot[] {
  const { s, sym } = c.places[i];
  const chord = new Set([...FORMS[s.sort][0].split(" ").filter((n) => ["3", "4", "5", "6", "7", "♯5", "♭13"].includes(n)).map((n) => mod12(midiOf(toneOf(sym, n, 40)))), rootPc(s), ...(sortOf(s).may.includes(7) && s.sort !== "7b13" ? [mod12(rootPc(s) + 7)] : [])]);
  const tones = fieldOf(c.places[i], c.home).tones;
  const extra = s.bass ? [s.bass] : [];
  const seen = new Set<number>();
  return [...tones, ...extra].flatMap((t) => [1, 2, 3].map((octave) => ({ ...t, octave }))).map((p) => ({ p, m: midiOf(p), chord: chord.has(mod12(midiOf(p))) })).filter((f) => f.m >= WALK[0] && f.m <= WALK[1] && !seen.has(f.m) && !!seen.add(f.m));
}
/** A half step into a note, written with the letter beside it. */
const lead = (to: SpelledPitch, up: 1 | -1): SpelledPitch => {
  const l = to.letter - up;
  const q = { letter: ((l % 7) + 7) % 7, alter: 0, octave: to.octave + Math.floor(l / 7) };
  const beside = { ...q, alter: midiOf(to) - up - midiOf(q) };
  // the plainer name of the two: E flat is reached from E, and C from D flat
  const same = { ...to, alter: to.alter - up };
  return Math.abs(same.alter) < Math.abs(beside.alter) ? same : beside;
};
const leap = (d: number) => (d === 0 ? 5 : d <= 2 ? 0 : d <= 4 ? 0.7 : d === 5 || d === 7 ? 1.3 : d === 12 ? 2 : d === 6 ? 3.2 : 4.5 + 0.3 * d);
/** One note to a beat, on the way from root to root: the best line through every bar. */
function walk(c: Ctx): Cell[][] {
  const n = c.places.length;
  const starts = c.places.map(({ s }) => { const p = bassAt(s, WALK[0]); return [p, { ...p, octave: p.octave + 1 }].filter((x) => midiOf(x) <= WALK[1] - 2); });
  type Road = { cells: { p: SpelledPitch; what: What }[]; cost: number };
  /** the best way through one chord, from this root to that one */
  const through = (i: number, from: SpelledPitch, to: SpelledPitch | null): Road => {
    const { beats } = c.places[i];
    const first = { p: from, what: "root" as What };
    if (beats === 1) return { cells: [first], cost: to ? leap(Math.abs(midiOf(to) - midiOf(from))) : 0 };
    const pool = feet(c, i);
    const target = to && midiOf(to);
    const toFeet: { f: Foot; what: What }[] = to
      ? [...pool.map((f) => ({ f, what: (f.chord ? "tone" : "scale") as What })), ...([1, -1] as const).map((up) => { const p = lead(to, up); return { f: { p, m: midiOf(p), chord: false }, what: "approach" as What }; }).filter((x) => x.f.m >= WALK[0] && x.f.m <= WALK[1] && !pool.some((f) => f.m === x.f.m))]
      : pool.map((f) => ({ f, what: (f.chord ? "tone" : "scale") as What }));
    const lastCost = (f: Foot, what: What) => {
      if (target === null) return f.chord ? 0 : 3;
      const d = Math.abs(f.m - target);
      return d === 0 ? 7 : d === 1 ? 0 : d === 2 ? 0.5 : (d === 5 || d === 7) && f.chord ? 1.6 : what === "approach" ? 9 : 4 + 0.4 * d;
    };
    let best: Road = { cells: [first], cost: Infinity };
    const m0 = midiOf(from);
    const inner = (depth: number, path: { f: Foot; what: What }[], cost: number) => {
      if (cost >= best.cost) return;
      const prev = path.length ? path[path.length - 1].f.m : m0;
      const before = path.length > 1 ? path[path.length - 2].f.m : path.length ? m0 : null;
      const lastBeat = depth === beats - 1;
      for (const x of lastBeat ? toFeet : pool.map((f) => ({ f, what: (f.chord ? "tone" : "scale") as What }))) {
        const d = x.f.m - prev;
        if (Math.abs(d) > 12 || !d) continue;
        let k = leap(Math.abs(d));
        // the third beat is heard as a small downbeat
        if (depth === 2 && !x.f.chord && !lastBeat) k += 1.6;
        if (before !== null) {
          if (x.f.m === before) k += 1.8;
          // after a leap a line turns back, and a scale step does not jump away
          if (Math.abs(prev - before) > 4 && Math.sign(prev - before) === Math.sign(d) && Math.abs(d) > 2) k += 2;
        }
        const was = path[path.length - 1];
        if (was && !was.f.chord && Math.abs(d) > 2) k += 1.6;
        if (!lastBeat && !x.f.chord && Math.abs(d) > 2) k += 1.4;
        if (!lastBeat && target !== null && x.f.m === target && beats > 2) k += 1.2;
        if (x.f.m < 31) k += 0.5;
        if (x.f.m > 48) k += 0.5;
        const now = [...path, x];
        if (lastBeat) {
          const total = cost + k + lastCost(x.f, x.what);
          if (total < best.cost) best = { cells: [first, ...now.map((y) => ({ p: y.f.p, what: y.what }))], cost: total };
        } else inner(depth + 1, now, cost + k);
      }
    };
    inner(1, [], 0);
    return best;
  };
  type State = { cost: number; from: number; road: Road | null };
  const table: State[][] = [starts[0]?.map((p) => ({ cost: 0.3 * Math.abs(midiOf(p) - 38), from: -1, road: null })) ?? []];
  for (let i = 1; i < n; i++) {
    table.push(starts[i].map((to) => {
      const all = table[i - 1].map((st, k) => { const road = through(i - 1, starts[i - 1][k], to); return { cost: st.cost + road.cost + 0.12 * Math.abs(midiOf(to) - 38), from: k, road }; });
      return all.sort((a, b) => a.cost - b.cost)[0];
    }));
  }
  if (!n) return [];
  const end = table[n - 1];
  let k = end.reduce((b, x, i) => (x.cost < end[b].cost ? i : b), 0);
  const roads: Road[] = Array.from({ length: n });
  roads[n - 1] = isEnd(c, n - 1) ? { cells: [{ p: starts[n - 1][k], what: "root" }], cost: 0 } : through(n - 1, starts[n - 1][k], starts[0].slice().sort((a, b) => Math.abs(midiOf(a) - 38) - Math.abs(midiOf(b) - 38))[0]);
  for (let i = n - 1; i > 0; i--) {
    roads[i - 1] = table[i][k].road!;
    k = table[i][k].from;
  }
  return roads.map((r, i) => {
    const { beats, bar } = c.places[i];
    if (r.cells.length < beats) return [cell({ 2: "h", 3: "h.", 4: "w" }[beats] ?? "q", [r.cells[0].p], "root", i)];
    const out = r.cells.map((x) => cell("q", [x.p], x.what, i));
    // a kick: the last beat is struck twice, and the second time it leans on the barline
    const next = roads[i + 1]?.cells[0].p;
    if (c.variant === 1 && bar % 2 === 1 && beats > 1 && next && c.places[i + 1].bar !== bar) {
      const last = out.pop()!;
      const p = Math.abs(midiOf(last.ps[0]) - midiOf(next)) <= 1 ? last.ps[0] : lead(next, midiOf(last.ps[0]) < midiOf(next) ? 1 : -1);
      out.push({ ...last, v: "e" }, cell("e", [p], midiOf(p) === midiOf(last.ps[0]) ? "again" : "approach", i));
    }
    return out;
  });
}

/* ---------------- all together ---------------- */

const EACH: Record<Exclude<StyleId, "walking">, Way> = { ballad, fifths, stride, bounce, harp, twelve };
export type Hands = { places: Place[]; voiced: Voiced[]; low: SpelledPitch[]; cells: Cell[] };
export function play(bars: Bar[], home: Home, style: StyleId, variant = 0, start: Start = "near", roof?: number[]): Hands {
  const places = placesOf(bars);
  const voiced = voice(places, home, start, roof);
  // arpeggios begin a little lower, and fifths need room under them
  const low = roots(places, style === "harp" ? [34, 45] : style === "fifths" ? [33, 44] : [33, 48]);
  const c: Ctx = { places, home, voiced, low, variant };
  const cells = style === "walking" ? walk(c).flat() : places.flatMap((_, i) => EACH[style](c, i));
  return { places, voiced, low, cells };
}
/** The bars of a hand as text for the engraver: "h D2 F3+A3+C4+E4 | …". */
export function written(cells: Cell[]): string {
  let t = 0;
  let out = "";
  for (const x of cells) {
    if (t > 1e-6 && Math.abs(t / 4 - Math.round(t / 4)) < 1e-6) out += " |";
    out += ` ${x.v} ${x.ps.length ? x.ps.map(noteText).join("+") : "-"}${x.tie ? "~" : ""}`;
    t += LEN[x.v];
  }
  return out.trim();
}
export const memberName = (s: Sym, p: SpelledPitch) => memberOf(s, midiOf(p));
