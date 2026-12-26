/** Finds notes for the voices whose rhythm is already planned.
 *
 *  The music is written from left to right, all voices together. At every moment
 *  the search keeps the best beginnings it has found so far, and drops one as soon
 *  as it breaks a law: dissonance has to be explained by the way it moves, and the
 *  explanation is a promise the voice must keep with its next notes. */

import { intervalBetween, SpelledPitch, degreePitch, diaOf, midiOf } from "../../workbook/pitch";
import { melodicFault } from "../../engine/voiceLeading";
import { Manner, MANNERS } from "./manner";
import type { Beat, Rand } from "./rhythm";
import { Frame, Line, agrees, alike, barOf, beatOf, clashIn, consonant, degreeOf, leadingTone, momentsOf, onUnit, perfect, weightAt } from "./score";

export type Role = "free" | "passing" | "neighbour" | "double" | "cambiata" | "suspension" | "seventh" | "appoggiatura" | "chromatic" | /** a semitone or its kin, in a style that does not explain it away */ "sharp";

export type Voice =
  | { given: true; line: Line }
  | { given: false; beats: Beat[]; /** notes already decided, beat by beat */ fixed?: (SpelledPitch | null)[]; /** staff positions it may reach */ range: [number, number]; kind: number };

export type Task = Frame & { voices: Voice[]; /** both orders of the voices should work */ turn?: boolean };

/** steps the voice has promised to take next; `rest`: it then arrives on a consonance */
type Vow = { m: number[]; rest?: boolean; tag?: Role };
type Cur = { p: SpelledPitch; m: number; d: number; at: number; end: number; role: Role; /** a semitone it must follow */ pull: number; i: number };
type Link = { c: Cur; up: Link | null };
type Past = { k: number; a: number; b: number; unit: boolean; late: boolean };
type St = {
  cost: number;
  cur: (Cur | null)[];
  trail: (Link | null)[];
  vow: (Vow[] | null)[];
  hi: number[];
  lo: number[];
  tops: number[];
  past: Past[][];
  chain: { d: number; n: number }[];
  root: number;
};

export type Found = { lines: Line[]; cost: number };
export type Result = { found: Found[]; /** where the last beginnings died */ stuck: number | null };

const INF = Infinity;
const cur = (p: SpelledPitch, at: number, end: number, i: number, pull = 0): Cur => ({ p, m: midiOf(p), d: diaOf(p), at, end, role: "free", pull, i });

/** Going from one triad to another: rows and columns are degrees 1..7. */
const GOES: number[][] = [
  /*1*/ [0.5, 0.2, 0.5, 0, 0, 0.2, 0.3],
  /*2*/ [0.9, 0.5, 1, 0.8, 0, 0.8, 0.1],
  /*3*/ [0.9, 0.8, 0.6, 0.2, 1, 0, 1.2],
  /*4*/ [0.2, 0.1, 0.9, 0.5, 0, 0.9, 0.3],
  /*5*/ [0, 1.3, 0.8, 1.2, 0.5, 0.3, 0.4],
  /*6*/ [0.6, 0, 0.5, 0, 0.3, 0.5, 0.7],
  /*7*/ [0, 1.4, 0.4, 1.3, 0.5, 0.8, 0.6],
];

/** Could a note whose neighbours are known be explained as an ornament at this moment? */
export function excuses(line: Line, i: number, t: number, f: Frame, m: Manner): { role: Role; price: number }[] {
  const n = line[i];
  if (!n.p) return [];
  const [a, c] = [line[i - 1]?.p ?? null, line[i + 1]?.p ?? null];
  const semis = (p: SpelledPitch, q: SpelledPitch) => Math.abs(midiOf(p) - midiOf(q));
  const out = c ? diaOf(c) - diaOf(n.p) : 0;
  if (n.at < t) return c && out === -1 && semis(n.p, c) <= 2 && weightAt(t, f) > weightAt(n.at, f) ? [{ role: "suspension", price: 0 }] : [];
  const into = a ? diaOf(n.p) - diaOf(a) : 0;
  const w = weightAt(t, f);
  const weak = !onUnit(t, f) || (w <= 2 && n.dur <= beatOf(f.meter));
  const list: { role: Role; price: number }[] = [];
  const [stepIn, stepOut] = [!!a && Math.abs(into) === 1 && semis(a, n.p) <= 2, !!c && Math.abs(out) === 1 && semis(n.p, c) <= 2];
  if (weak && stepIn && stepOut) list.push({ role: into === out ? "passing" : "neighbour", price: onUnit(t, f) ? (m.slowPassing ? 1.1 : 1.8) : 0.1 });
  if (a && c && into === 0 && semis(a, n.p) === 1 && semis(n.p, c) <= 2) list.push({ role: "chromatic", price: 0.2 });
  // a melody may lean on the beat, or turn in small notes; the other voices bend around it
  if (stepOut && !f.cantus) list.push({ role: "appoggiatura", price: (m.appoggiatura ?? 5) + (out < 0 ? 0 : 1) });
  if (w <= 1 && (stepIn || stepOut)) list.push({ role: "neighbour", price: 1.6 });
  return list;
}

export function search(task: Task, rand: Rand, width = 90, noise = 0.5): Result {
  const f: Frame = task;
  const m = MANNERS[f.style];
  const { key, voices } = task;
  const n = voices.length;
  const strict = f.cantus && f.style === "book";
  const beat = beatOf(f.meter);
  const bar = barOf(f.meter);
  const given = voices.findIndex((v) => v.given);
  const melody = (voices[given] as { line: Line }).line;
  const sung = melody.filter((x) => x.p);
  const minor = key.mode === "minor";
  const lead = leadingTone(key);
  const six = degreePitch(key, 6, 4, "melodic");
  const natural = [1, 2, 3, 4, 5, 6, 7].map((d) => degreePitch(key, d, 4, "natural"));
  const alterOf = new Map(natural.map((p) => [p.letter, p.alter]));

  /* ---- how it closes ---- */
  const [lastP, prevP] = [sung[sung.length - 1].p!, sung[sung.length - 2]?.p ?? sung[0].p!];
  const [endDeg, preDeg] = [degreeOf(key, lastP), degreeOf(key, prevP)];
  const inKey = alike(lastP, natural[endDeg - 1]);
  const full = inKey && [1, 3, 5].includes(endDeg) && !(given === n - 1 && endDeg !== 1);
  const root = full ? 1 : [2, 5, 7].includes(endDeg) ? 5 : given === n - 1 ? endDeg : endDeg === 4 ? 4 : 6;
  const formal = strict && endDeg === 1 && ((preDeg === 2 && diaOf(lastP) - diaOf(prevP) === -1) || (preDeg === 7 && alike(prevP, lead) && diaOf(lastP) - diaOf(prevP) === 1));
  const chordOf = (r: number) => [0, 2, 4].map((x) => ((r - 1 + x) % 7) + 1);
  const opening = degreeOf(key, sung[0].p!);
  const opensHome = alike(sung[0].p!, natural[opening - 1]) && [1, 3, 5].includes(opening) && !f.upbeat;

  /* ---- the notes of the given voice, with their excuses ---- */
  const times = momentsOf(voices.map((v) => (v.given ? v.line : v.beats.map((b) => ({ p: b.rest ? null : lastP, at: b.at, dur: b.dur })))));
  type Ready = { alters: { letter: number; alter: number; pull: number; price: number; six?: boolean }[]; noise: Map<number, number> };
  /** letters the melody bends just around this moment */
  const bent = (t: number, end: number) => {
    const out = new Map<number, number>();
    for (const x of melody) if (x.p && x.at < end + f.unit / 2 && x.at + x.dur > t - f.unit && x.p.alter !== alterOf.get(x.p.letter)) out.set(x.p.letter, x.p.alter);
    return out;
  };
  const plans = voices.map((v) => {
    if (v.given) return null;
    const notes = v.beats.filter((b) => !b.rest);
    return v.beats.map((b, i): Ready => {
      const near = bent(b.at, b.at + b.dur);
      const pen = notes.indexOf(b) >= notes.length - (f.cantus ? 3 : 2) || b.at + b.dur >= sung[sung.length - 1].at;
      const alters: Ready["alters"] = [];
      for (let letter = 0; letter < 7; letter++) {
        const own = alterOf.get(letter)!;
        const other = near.get(letter);
        if (other === undefined) alters.push({ letter, alter: own, pull: 0, price: 0 });
        else if (!(minor && (letter === lead.letter || letter === six.letter))) alters.push({ letter, alter: other, pull: 0, price: 0.3 });
        if (minor && letter === lead.letter && lead.alter !== own && (pen || m.raised !== null || other !== undefined)) alters.push({ letter, alter: lead.alter, pull: 1, price: pen ? 0 : (m.raised ?? 0.4) });
        if (minor && letter === six.letter && six.alter !== own && (pen || m.raised !== null || other !== undefined)) alters.push({ letter, alter: six.alter, pull: 0, price: pen ? 0.3 : (m.raised ?? 0.4) + 0.3, six: true });
      }
      const table = new Map<number, number>();
      for (let d = 0; d < 60; d++) table.set(d, rand() * noise);
      return { alters, noise: table, i } as Ready;
    });
  });

  /* ---- one voice takes its next note ---- */
  const lineCost = (v: number, link: Link | null, c: Cur, s: St, voice: Extract<Voice, { given: false }>): number => {
    if (!link) return 0;
    const q = link.c;
    const low = v === n - 1;
    const step = c.d - q.d;
    const size = Math.abs(step);
    const quick = q.end - q.at < f.unit / 2 && voice.kind > 2;
    let cost = 0;
    if (q.pull) {
      if (c.m !== q.m + q.pull || step !== q.pull) return INF;
      return 0;
    }
    if (c.m === q.m) {
      // the resolution may be heard a little early; otherwise a repeated note stands still
      if (s.vow[v]) return 0;
      if (strict && voice.kind > 1) return INF;
      const again = link.up?.c.m === c.m;
      return again ? (strict ? INF : 3) : voice.kind === 1 ? 1.1 : f.style === "classical" || f.style === "baroque" ? 1.3 : 2.2;
    }
    if (step === 0 && (!c.pull || m.chromatic === null)) return INF;
    if (melodicFault(q.p, c.p)) return INF;
    const iv = intervalBetween(q.p, c.p);
    if (!iv || (step !== 0 && (iv.quality === "aug" || iv.quality === "dim"))) return INF;
    if (size === 5 && !m.sixths && (step < 0 || iv.quality === "major")) cost += strict ? 2.5 : 4;
    const leap = [0, 0, 0.55, 1, 1.5, 2.4, 9, 2.2][size] ?? 9;
    cost += leap * m.leaps * (low ? 0.6 : 1);
    if (quick && size > 2) cost += 0.8;
    if (strict && voice.kind === 5) {
      if (q.end - q.at <= 2 && size !== 1) return INF;
      if (c.end - c.at <= 2 && size > 1) return INF;
      if (size >= 4 && q.end - q.at < 8) cost += 2;
    }
    if (!strict && c.end - c.at === 1 && size > 1) return INF;
    if (!strict && q.end - q.at === 1 && size > 1) return INF;
    const up = link.up;
    if (up) {
      const was = q.d - up.c.d;
      const on = Math.sign(was) === Math.sign(step);
      if (on && Math.abs(was) >= 2 && size >= 2) {
        const sum = agrees(up.c.p, c.p) && Math.abs(c.d - up.c.d) <= 7 && (consonant(up.c.p, c.p) || Math.abs(c.d - up.c.d) === 3);
        if (!sum || (strict && voice.kind !== 2 && voice.kind !== 4)) return INF;
        cost += 1.4 * (low ? 0.6 : 1);
        if (up.up && Math.sign(up.c.d - up.up.c.d) === Math.sign(step) && Math.abs(up.c.d - up.up.c.d) >= 2) return INF;
      } else if (on && Math.abs(was) >= 3) cost += Math.abs(was) >= 5 ? 3 : strict ? 1.8 : 0.9;
      else if (on && size >= 3) cost += strict ? 1.2 : 0.5;
      if (up.c.m === c.m) cost += 0.45; // back where it was
      if (up.up) {
        const older = up.up;
        if (up.c.m === c.m && older.c.m === q.m) cost += 2.6;
        // a tritone marked by the turning points
        if (Math.sign(up.c.d - older.c.d) !== Math.sign(was) && on && Math.abs(c.m - up.c.m) === 6) cost += 0.7;
        let run = 1;
        for (let l: Link | null = link; l?.up && Math.sign(l.c.d - l.up.c.d) === Math.sign(step); l = l.up) run += 1;
        if (run > 6) cost += 0.7 * (run - 6);
        // the same three-note turn again
        if (older.up?.up && older.c.m === c.m && older.up.c.m === q.m && older.up.up.c.m === up.c.m) cost += 2.2;
        // the same shape bar after bar, in even notes
        if (strict && voice.kind === 3 && c.at % f.unit === 12) {
          const l = [c, link.c, up.c, older.c];
          const o: Cur[] = [];
          for (let x = older.up; x && o.length < 4; x = x.up) o.push(x.c);
          if (o.length === 4 && [0, 1, 2].every((k) => l[k].d - l[k + 1].d === o[k].d - o[k + 1].d)) cost += 2.5;
        }
        // the same tone keeps coming back
        let seen = 0;
        let l: Link | null = link;
        for (let k = 0; k < 8 && l; k++, l = l.up) seen += l.c.m === c.m ? 1 : 0;
        if (seen > 1) cost += 0.5 * (seen - 1);
      }
    }
    const [hi, lo] = [Math.max(s.hi[v], c.d), Math.min(s.lo[v], c.d)];
    if (hi - lo > 11) return INF;
    if (hi - lo > 9 && (c.d > s.hi[v] || c.d < s.lo[v])) cost += low ? 0.6 : 1.6;
    return cost;
  };

  /** two voices that have both arrived: do they get on? */
  const pairCost = (s: St, from: St, i: number, j: number, t: number): number => {
    const [a, b] = [s.cur[i], s.cur[j]];
    if (!a || !b) return 0;
    const [x, y] = [from.cur[i], from.cur[j]];
    if (a.at !== t && b.at !== t) return 0;
    const outer = i === 0 && j === n - 1;
    const inside = t > sung[0].at + 0 && t < sung[sung.length - 1].at;
    const unit = onUnit(t, f);
    let cost = 0;
    if (a.m < b.m) return INF;
    const gap = a.d - b.d;
    if (a.m === b.m && inside) {
      if (strict && unit && a.at === t && b.at === t) return INF;
      if (strict && unit) cost += 2;
      cost += unit ? 3 : 1;
    }
    if (n === 2) {
      if (gap > 11) return INF;
      if (gap > 9) cost += 0.8;
    } else if (j < n - 1) {
      if (j === i + 1 ? gap > 9 : gap > 14) return INF;
      if (j === i + 1 && gap > 7) cost += 0.9;
    } else if (outer && gap > 16) return INF;
    else if (outer && gap > 14) cost += 0.6;
    if (j === i + 1 && n > 2 && j === n - 1 && gap > 12) cost += 0.5;
    if (!x || !y) return cost;
    if (j === i + 1 && (a.m < y.m || b.m > x.m)) cost += strict ? 1.4 : 0.8;
    const [da, db] = [Math.sign(a.m - x.m), Math.sign(b.m - y.m)];
    const k = perfect(a.p, b.p);
    if (a.p.letter === y.p.letter && a.p.alter !== y.p.alter && a.at === t) return m.chromatic === null ? INF : cost + 3;
    if (b.p.letter === x.p.letter && b.p.alter !== x.p.alter && b.at === t) return m.chromatic === null ? INF : cost + 3;
    if (a.p.letter === b.p.letter && a.p.alter !== b.p.alter) return INF;
    if (da && db && a.at === t && b.at === t) {
      if (k && k === perfect(x.p, y.p)) return INF;
      if (da !== db) cost -= 0.25;
      else if (k) {
        const step = Math.abs(a.d - x.d) === 1;
        const home = !inside && j === n - 1 && Math.abs(b.d - y.d) >= 3 && step;
        if (outer && (n === 2 || !home) && (m.direct || !step)) return INF;
        cost += home ? 0 : outer ? 1.6 : step ? 0.7 : 1.8;
      } else cost += 0.1;
      if (Math.abs(a.d - x.d) >= 2 && Math.abs(b.d - y.d) >= 2 && (outer || n === 2)) cost += da === db ? 1.6 : 0.6;
    }
    // what stood between the two a moment ago: too little to hide a pair of fifths
    const past = s.past[pairAt(i, j)];
    if (k) {
      const one = past[past.length - 2];
      const both = (o: Past) => o.a !== a.m && o.b !== b.m;
      if (one && one.k === k && both(one) && (unit || past[past.length - 1].late)) {
        if (strict || k === 1 || past[past.length - 1].late) return INF;
        cost += 3;
      }
      const down = unit && a.at === t && b.at === t ? past.slice(0, -2).reverse().find((o) => o.unit) : undefined;
      if (down && down.k === k && both(down)) cost += past.length > 4 ? 0.8 : 1.4;
      if (inside) cost += n === 2 ? (unit ? (k === 1 ? 1.5 : 0.8) : 0.15) : 0.15;
    }
    if (task.turn && k === 5 && inside) return unit ? INF : cost + 2;
    return cost;
  };
  const pairAt = (i: number, j: number) => i * n + j;

  /* ---- a moment is complete: is everything explained? ---- */
  const settle = (s: St, from: St, t: number): St[] => {
    const here = s.cur.flatMap((c, v) => (c ? [v] : []));
    const gone = here.filter((v) => s.cur[v]!.role !== "free" && s.cur[v]!.at < t);
    const rest = here.filter((v) => !gone.includes(v));
    const w = weightAt(t, f);
    const unit = onUnit(t, f);
    const low = here.reduce((a, v) => (s.cur[v]!.m < s.cur[a]!.m ? v : a), here[0]);
    const clash = (l: number[]) => clashIn(l.map((v) => s.cur[v]!.p), !l.includes(low));
    const done: St[] = [];

    type Way = { v: number; role: Role; vow: Vow[] | null; price: number };
    const waysOf = (v: number): Way[] => {
      const c = s.cur[v]!;
      const voice = voices[v];
      if (voice.given) {
        if (c.role !== "free") return [];
        return excuses(voice.line, c.i, t, f, m).map((x) => ({ v, role: x.role, vow: null, price: x.role === "suspension" ? -m.suspension : x.price }));
      }
      const { beats } = voice;
      const next = beats[c.i + 1];
      const owed = s.vow[v];
      if (!next) return [];
      const span = beats[c.i].dur;
      if (c.at < t) {
        // held over: it was a consonance, and now it has to go down
        if (owed || c.pull || w <= weightAt(c.at, f) || (f.cantus && !unit) || (strict && voice.kind !== 4 && voice.kind !== 5)) return [];
        const half = t + f.unit / 2;
        const after = beats[c.i + 2];
        const vow: Vow[] = [];
        if (voice.kind === 5 && next.at < half && after) {
          if (after.at === half) vow.push({ m: [-1, 0], rest: true }, { m: [-2, 1], rest: true });
          else if (beats[c.i + 3]?.at === half) vow.push({ m: [-1, -1, 1], rest: true });
          else if (!f.cantus) vow.push({ m: [-1], rest: true });
        } else vow.push({ m: [-1], rest: true });
        if (!vow.length) return [];
        return [{ v, role: "suspension", vow, price: -m.suspension }];
      }
      if (owed?.some((o) => o.rest && !o.m.length)) return []; // here it was to come to rest
      if (owed?.some((o) => o.tag === "double")) return [{ v, role: "double", vow: owed, price: 0 }];
      const q = s.trail[v]!.up?.c;
      const out: Way[] = [];
      if (c.pull && q && q.d === c.d) return [{ v, role: "chromatic", vow: null, price: 0.1 }];
      const into = q ? c.d - q.d : 0;
      const stepped = !!q && Math.abs(into) === 1;
      const weak = !unit || (m.slowPassing && !f.cantus && w <= 2 && span <= beat && f.unit <= beat);
      const promised = owed?.filter((o) => o.m.length) ?? null;
      if (weak && stepped) {
        const slow = unit ? 0.7 : 0;
        const dirs = promised?.length ? promised : null;
        const pass: Vow = { m: [into] };
        const back: Vow = { m: [-into] };
        const may = (o: Vow) => !dirs || dirs.some((x) => x.m[0] === o.m[0]);
        if (may(pass)) out.push({ v, role: "passing", vow: dirs ? dirs.filter((x) => x.m[0] === into) : [pass], price: 0.1 + slow });
        if (may(back) && (!strict || span <= 4)) out.push({ v, role: "neighbour", vow: dirs ? dirs.filter((x) => x.m[0] === -into) : [back], price: 0.4 + slow });
        const even = [1, 2, 3].every((k) => beats[c.i + k] && (beats[c.i + k].dur === span || (k === 3 && !beats[c.i + 4])));
        const place = ((t - f.upbeat) % f.unit) / (f.unit / 4);
        if (!dirs && !unit && span === f.unit / 4 && voice.kind !== 2) {
          if (even && (place === 1 || place === 3) && q!.end - q!.at === span) out.push({ v, role: "cambiata", vow: [{ m: [2 * into, -into, -into] }], price: 0.1 });
          if (place === 1 && beats[c.i - 1]?.dur === span && beats[c.i + 1]?.dur === span && beats[c.i + 2]?.dur === span) out.push({ v, role: "double", vow: [{ m: [-2 * into, into], tag: "double" }], price: 0.2 });
        }
      }
      if (!promised?.length) {
        if (m.seventh !== null && n > 1 && t > from_ && !out.length) out.push({ v, role: "seventh", vow: [{ m: [-1], rest: true }], price: m.seventh + (stepped || !q ? 0 : 0.5) + (w >= 3 ? 0 : 0.4) });
        if (m.appoggiatura !== null && unit && span <= f.unit && q) out.push({ v, role: "appoggiatura", vow: [{ m: [-1], rest: true }], price: m.appoggiatura });
      }
      return out;
    };

    const close = (ways: Way[]) => {
      const c = [...s.cur];
      const vow = [...s.vow];
      let cost = s.cost;
      for (const x of ways) {
        c[x.v] = { ...c[x.v]!, role: x.role };
        cost += x.price;
        if (!voices[x.v].given) vow[x.v] = x.vow;
      }
      // a promise fulfilled is forgotten
      here.forEach((v) => {
        if (vow[v] && !ways.some((x) => x.v === v) && s.cur[v]!.at === t) {
          vow[v] = vow[v]!.filter((o) => o.m.length);
          if (!vow[v]!.length) vow[v] = null;
        }
      });
      // three dissonances in a row have nothing to stand on
      for (const x of ways) {
        const l = s.trail[x.v];
        if (l?.up && l.up.c.role !== "free" && l.up.up && l.up.up.c.role !== "free" && x.role !== "suspension") return;
      }
      if (ways.length > 1) {
        const [x, y] = [c[ways[0].v]!, c[ways[1].v]!];
        if (x.at === t && y.at === t && !(ways[0].v === low || ways[1].v === low ? consonant(x.p, y.p) : agrees(x.p, y.p))) {
          if (strict) return;
          cost += 2;
        }
      }
      const base = here.filter((v) => c[v]!.role === "free");
      const next: St = { ...s, cur: c, vow, cost, trail: s.trail.map((l, v) => (l && c[v] !== s.cur[v] ? { c: c[v]!, up: l.up } : l)) };
      // the chord that is heard, and where it came from
      if ((unit || w >= 3) && base.length) {
        const letters = new Set(base.map((v) => degreeOf(key, c[v]!.p)));
        const b = degreeOf(key, c[base.reduce((x, v) => (c[v]!.m < c[x]!.m ? v : x), base[0])]!.p);
        let best = [9, s.root];
        for (let r = 1; r <= 7; r++) {
          const chord = chordOf(r);
          if ([...letters].some((x) => !chord.includes(x))) continue;
          const place = b === r ? 0 : b === chord[1] ? 0.25 : 0.9;
          const go = s.root ? GOES[s.root - 1][r - 1] : r === 1 ? 0 : 0.6;
          const x = go + place + (letters.has(chord[1]) ? 0 : 0.35);
          if (x < best[0]) best = [x, r];
        }
        next.cost += Math.min(2.5, best[0]) * m.harmony;
        next.root = best[1];
        if (n > 2 && here.length === n && t > sung[0].at && t < sung[sung.length - 1].at) next.cost += letters.size === 3 ? 0 : letters.size === 2 ? 0.9 : 4;
        const leads = base.filter((v) => alike(c[v]!.p, lead));
        if (leads.length > 1) return;
      }
      done.push(next);
    };

    if (!clash(rest)) {
      close([]);
    } else {
      const able = rest.map((v) => waysOf(v)).filter((l) => l.length);
      const flat = able.flat();
      const solo = flat.filter((x) => rest.length > 1 && !clash(rest.filter((v) => v !== x.v)));
      if (solo.length) solo.forEach((x) => close([x]));
      if (!solo.length || n > 2)
        for (let i = 0; i < able.length; i++)
          for (let j = i + 1; j < able.length; j++)
            if (rest.length > 2 && !solo.some((x) => x.v === able[i][0].v || x.v === able[j][0].v) && !clash(rest.filter((v) => v !== able[i][0].v && v !== able[j][0].v)))
              for (const x of able[i]) for (const y of able[j]) close([x, y]);
      if (!done.length && able.length > 2 && rest.length > 3)
        for (const l of able.map((_, k) => able.filter((_, j) => j !== k))) if (l.length === 3 && !clash(rest.filter((v) => !l.some((x) => x[0].v === v)))) close(l.map((x) => x[0]));
    }
    // book-keeping between pairs, once for all the branches
    const past = s.past.map((l) => l);
    const chain = s.chain.map((x) => x);
    let extra = 0;
    for (let i = 0; i < n; i++)
      for (let j = i + 1; j < n; j++) {
        const [a, b] = [s.cur[i], s.cur[j]];
        if (!a || !b || (a.at !== t && b.at !== t)) continue;
        const at = pairAt(i, j);
        const [x, y] = [from.cur[i], from.cur[j]];
        const late = done[0] ? [done[0].cur[i]!, done[0].cur[j]!].some((c) => c.role === "suspension" && c.at < t) : false;
        past[at] = [...past[at], { k: perfect(a.p, b.p), a: a.m, b: b.m, unit, late }].slice(-7);
        if (unit) {
          const d = (a.d - b.d) % 7;
          const good = (d === 2 || d === 5) && !!x && !!y && a.m !== x.m && b.m !== y.m;
          const now = good && chain[at].d === d ? { d, n: chain[at].n + 1 } : { d, n: 1 };
          chain[at] = now;
          if (now.n > 4 && strict) return [];
          if (now.n > 3) extra += (now.n - 3) * 1.6 * m.chains;
        }
      }
    return done.map((x) => ({ ...x, past, chain, cost: x.cost + extra }));
  };
  const from_ = sung[0].at;

  /* ---- from left to right ---- */
  const none = Array.from({ length: n }, () => null);
  let beam: St[] = [
    { cost: 0, cur: none, trail: none, vow: none, hi: none.map(() => -99), lo: none.map(() => 99), tops: none.map(() => 0), past: Array.from({ length: n * n }, () => []), chain: Array.from({ length: n * n }, () => ({ d: -1, n: 0 })), root: 0 },
  ];
  // the lowest voice first, then the highest, then those between them
  const order = [n - 1, ...Array.from({ length: n - 1 }, (_, i) => i)];
  const pointer = voices.map(() => 0);
  for (const t of times) {
    const moving: { v: number; i: number }[] = [];
    voices.forEach((v, k) => {
      const list = v.given ? v.line : v.beats;
      while (pointer[k] < list.length && list[pointer[k]].at < t) pointer[k] += 1;
      if (list[pointer[k]]?.at === t) moving.push({ v: k, i: pointer[k] });
    });
    let open = beam.map((s) => {
      const c = s.cur.map((x) => (x && x.end > t ? x : null));
      return { from: s, s: { ...s, cur: c } as St };
    });
    const known = moving.filter((x) => voices[x.v].given);
    for (const { v, i } of known) {
      const note = (voices[v] as { line: Line }).line[i];
      open = open.map(({ from, s }) => {
        const c = [...s.cur];
        c[v] = note.p ? cur(note.p, note.at, note.at + note.dur, i) : null;
        return { from, s: { ...s, cur: c } };
      });
    }
    const added = order.flatMap((v) => moving.filter((x) => x.v === v && !voices[v].given));
    const settled = new Set(voices.map((_, v) => v).filter((v) => !added.some((x) => x.v === v)));
    // pairs that are already complete: a held voice and the melody
    open = open.flatMap((o) => {
      let cost = 0;
      for (const i of settled) for (const j of settled) if (i < j) cost += pairCost(o.s, o.from, i, j, t);
      return cost < INF ? [{ from: o.from, s: { ...o.s, cost: o.s.cost + cost } }] : [];
    });
    for (const { v, i } of added) {
      const voice = voices[v] as Extract<Voice, { given: false }>;
      const b = voice.beats[i];
      if (b.rest) {
        settled.add(v);
        continue;
      }
      const plan = plans[v]![i];
      const isLast = i === voice.beats.length - 1;
      const isPen = i === voice.beats.length - 2;
      const isFirst = !voice.beats.slice(0, i).some((x) => !x.rest);
      const set = voice.fixed?.[i];
      const grown: typeof open = [];
      for (const { from, s } of open) {
        const link = s.trail[v];
        const q = link?.c;
        const vow = s.vow[v];
        const try_ = (p: SpelledPitch, pull: number, price: number, raisedSix = false) => {
          const c = cur(p, b.at, b.at + b.dur, i, pull);
          if (c.d < voice.range[0] || c.d > voice.range[1]) return;
          let promise: Vow[] | null = null;
          if (vow && q) {
            const kept = vow.filter((o) => o.m[0] === c.d - q.d && (o.m[0] !== 0 || c.m === q.m));
            if (!kept.length) return;
            promise = kept.map((o) => ({ ...o, m: o.m.slice(1) }));
          }
          // the raised sixth leads to the raised seventh, and to nothing else
          if (minor && q && alike(q.p, six) && !alike(six, natural[5]) && !(alike(p, lead) && c.d === q.d + 1)) return;
          if (raisedSix && q && alike(q.p, lead)) return;
          const deg = degreeOf(key, p);
          if (isLast && !set) {
            const chord = chordOf(root);
            if (!chord.includes(deg)) return;
            if (v === n - 1 && deg !== root) return;
            if (n === 2 && deg !== root && f.cantus && full) return;
            if (q && c.d !== q.d && Math.abs(c.d - q.d) > 1 && v !== n - 1) price += 1.2;
          }
          if (isPen && !set && formal) {
            const want = preDeg === 2 ? 7 : 2;
            if (n === 2 ? deg !== want || (want === 7 && !alike(p, lead)) : ![7, 2, 5, 4].includes(deg) || (deg === 7 && !alike(p, lead))) return;
          } else if (isPen && full && deg === 7 && !alike(p, lead)) price += 4;
          if (isFirst && !set && t < from_ + bar && opensHome) {
            const early = t < from_ + f.unit;
            if (early && ![1, 3, 5].includes(deg)) return;
            if (early && v === n - 1 && deg !== 1) {
              if (strict) return;
              price += 1;
            }
            if (strict && early && n === 2 && voice.beats[0].at === b.at && deg === 3) return;
          }
          const cost = lineCost(v, link, c, s, voice);
          if (cost === INF || price === INF) return;
          const curs = [...s.cur];
          curs[v] = c;
          const trail = [...s.trail];
          trail[v] = { c, up: link };
          const vows = [...s.vow];
          vows[v] = promise;
          const next: St = { ...s, cur: curs, trail, vow: vows, cost: s.cost + cost + price + (set ? 0 : plan.noise.get(c.d) ?? 0) };
          if (c.d > s.hi[v] || c.d < s.lo[v] || c.d === s.hi[v]) {
            next.hi = s.hi.map((x, k) => (k === v ? Math.max(x, c.d) : x));
            next.lo = s.lo.map((x, k) => (k === v ? Math.min(x, c.d) : x));
            next.tops = s.tops.map((x, k) => (k === v ? (c.d > s.hi[v] ? 1 : c.d === s.hi[v] && q?.d !== c.d ? x + 1 : x) : x));
          }
          let pairs = 0;
          for (const u of settled) pairs += u < v ? pairCost(next, from, u, v, t) : pairCost(next, from, v, u, t);
          if (pairs === INF) return;
          next.cost += pairs;
          grown.push({ from, s: next });
        };
        if (set) {
          const pull = minor && alike(set, lead) && !alike(lead, natural[6]) ? 1 : 0;
          try_(set, isLast ? 0 : pull, 0);
          continue;
        }
        const from0 = q ? Math.max(voice.range[0], q.d - 7) : voice.range[0];
        const to = q ? Math.min(voice.range[1], q.d + 7) : voice.range[1];
        const middle = (voice.range[0] + voice.range[1]) / 2;
        for (let d = from0; d <= to; d++) {
          if (vow && q && !vow.some((o) => o.m[0] === d - q.d)) continue;
          for (const a of plan.alters) {
            if (a.letter !== ((d % 7) + 7) % 7) continue;
            if (isLast && a.pull) continue;
            try_({ letter: a.letter, alter: a.alter, octave: Math.floor(d / 7) }, a.pull, a.price + (q ? 0.04 * Math.abs(d - middle) : 0.15 * Math.abs(d - middle)), a.six);
          }
        }
        // a semitone on the way between two notes of the scale
        if (m.chromatic !== null && q && !q.pull && !vow && !isLast && q.role === "free" && !onUnit(t, f) && b.dur <= beat && q.p.alter === alterOf.get(q.p.letter))
          for (const dir of [1, -1]) {
            const goal = q.d + dir;
            const letter = ((goal % 7) + 7) % 7;
            const aim = midiOf({ letter, alter: alterOf.get(letter)!, octave: Math.floor(goal / 7) });
            if (Math.abs(aim - q.m) !== 2) continue;
            const alter = q.p.alter + dir;
            if (Math.abs(alter) < 2) try_({ ...q.p, alter }, dir, m.chromatic);
          }
      }
      settled.add(v);
      open = cut(grown, width * 3);
    }
    const closed = open.flatMap(({ from, s }) => settle(s, from, t));
    if (!closed.length) return { found: [], stuck: t };
    beam = prune(closed, width);
  }

  /* ---- looking back at the whole ---- */
  const found: { s: St; cost: number }[] = [];
  for (const s of beam) {
    let cost = s.cost;
    if (s.vow.some((v) => v?.length)) continue;
    if (s.cur.some((c) => c?.role !== "free")) continue;
    const pens = s.trail.map((l, v) => (voices[v].given ? cur(prevP, 0, 0, 0) : (l?.up?.c ?? l!.c)));
    const fins = s.trail.map((l, v) => (voices[v].given ? cur(lastP, 0, 0, 0) : l!.c));
    if (formal) {
      const at7 = pens.findIndex((c) => alike(c.p, lead));
      const at2 = pens.findIndex((c) => degreeOf(key, c.p) === 2);
      if (at7 < 0 || at2 < 0 || fins[at7].d - pens[at7].d !== 1 || fins[at2].d - pens[at2].d !== -1) continue;
      if (n > 2) {
        if (new Set(pens.map((c) => c.p.letter)).size < 3) continue;
        if ([3, 5].some((x) => fins.filter((c) => degreeOf(key, c.p) === x).length > 1)) continue;
      }
    } else if (full) {
      const at7 = pens.findIndex((c) => alike(c.p, lead));
      const bass = degreeOf(key, pens[n - 1].p);
      if (at7 < 0) cost += 1.5 + m.harmony;
      else if (fins[at7].d - pens[at7].d !== 1) cost += at7 === 0 || at7 === n - 1 || !m.sixths ? 6 : 1.2;
      if (n > 2 && bass !== 5) cost += m.harmony;
      if (n > 2 && ![...fins].some((c) => degreeOf(key, c.p) === 3)) cost += strict ? 0 : 1;
    }
    s.tops.forEach((x, v) => {
      if (!voices[v].given && x > 1 && v !== n - 1) cost += strict ? 1.8 : Math.min(2, 0.5 * (x - 1));
    });
    voices.forEach((x, v) => {
      if (!x.given && s.hi[v] - s.lo[v] < 3 && x.beats.length > 6) cost += 3;
    });
    found.push({ s, cost });
  }
  found.sort((a, b) => a.cost - b.cost);
  return {
    found: found.map(({ s, cost }) => ({
      cost,
      lines: voices.map((v, k): Line => {
        if (v.given) return v.line;
        const notes: SpelledPitch[] = [];
        for (let l = s.trail[k]; l; l = l.up) notes.unshift(l.c.p);
        let at = 0;
        return v.beats.map((b) => ({ p: b.rest ? null : notes[at++], at: b.at, dur: b.dur }));
      }),
    })),
    stuck: found.length ? null : times[times.length - 1],
  };

  function cut<T extends { s: St }>(l: T[], many: number): T[] {
    return l.length <= many ? l : l.sort((a, b) => a.s.cost - b.s.cost).slice(0, many);
  }
  /** Beginnings that stand at the same place with the same duties are one: the cheapest stays. */
  function prune(l: St[], many: number): St[] {
    l.sort((a, b) => a.cost - b.cost);
    const seen = new Set<string>();
    const out: St[] = [];
    for (const s of l) {
      let id = `${s.root}`;
      for (let v = 0; v < n; v++) {
        if (voices[v].given) continue;
        const c = s.cur[v];
        const vow = s.vow[v];
        id += `|${c?.m ?? "-"}${c?.p.letter ?? ""}${c && c.role !== "free" ? c.role[0] : ""}<${s.trail[v]?.up?.c.m ?? ""}${vow ? vow.map((o) => o.m.join()).join(";") : ""}`;
      }
      if (seen.has(id)) continue;
      seen.add(id);
      out.push(s);
      if (out.length >= many) break;
    }
    return out;
  }
}
