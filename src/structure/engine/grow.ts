/** From a skeleton to a melody: one ornament at a time, each of them right by the way it is made. */

import { parseChord } from "../../engine/chords";
import { SpelledPitch, diaOf, midiOf, pitchFromDia } from "../../workbook/pitch";
import { readMusic } from "../../twentieth/engine/music";
import { Layered, ROLE_HE, Role, lineText, notesOf, rootsOf } from "./layers";

/** A tune in the making: the skeleton it started from, and its notes so far. */
export type Seed = Pick<Layered, "sig" | "meter" | "bpm" | "tonic" | "a" | "t" | "b"> & { s: string; roots: string; mode?: "minor"; ends?: "open" | "free" };
export type Bud = { p: SpelledPitch; t: number; dur: number; lv: number };
export type Tune = Bud[];
export type Op = "up" | "down" | "pass" | "leapUp" | "leapDown" | "over" | "under";
export const OP_HE: Record<Op, string> = {
  pass: "צלילים עוברים",
  up: "שכן עליון",
  down: "שכן תחתון",
  leapUp: "קפיצה למעלה באקורד",
  leapDown: "קפיצה למטה באקורד",
  over: "שכן חלקי מלמעלה",
  under: "שכן חלקי מלמטה",
};
export const OPS = Object.keys(OP_HE) as Op[];

const SHARPS = [3, 0, 4, 1, 5, 2, 6];
/** a white-key place, with the sign that the signature gives it */
const inKey = (seed: Seed, dia: number): SpelledPitch => {
  const letter = ((dia % 7) + 7) % 7;
  const sig = seed.sig ?? 0;
  const alter = sig > 0 && SHARPS.slice(0, sig).includes(letter) ? 1 : sig < 0 && [...SHARPS].reverse().slice(0, -sig).includes(letter) ? -1 : 0;
  return pitchFromDia(dia, alter);
};

export const planted = (seed: Seed): Tune => notesOf({ ...seed, deep: { s: seed.s.split(/\s+/).filter((t) => /^[A-G]/.test(t)).map(() => "0").join(" ") } }).map(({ p, t, dur }) => ({ p, t, dur, lv: 0 }));

/** The notes of the chord that sounds at a moment. */
export function chordAt(seed: Seed, t: number): Set<number> {
  const r = readMusic({ sig: seed.sig, meter: seed.meter, s: seed.s, a: seed.a, t: seed.t, b: seed.b });
  const found = rootsOf(seed as unknown as Layered).filter((x) => r.onsets[x.col] <= t + 1e-6).pop();
  if (!found) return new Set();
  const tonic = { letter: "CDEFGAB".indexOf(seed.tonic[0]), alter: seed.tonic[1] === "b" ? -1 : seed.tonic[1] === "#" ? 1 : 0 };
  return new Set(parseChord(found.label, { tonic, mode: seed.mode ?? "major" }).tones.map((x) => ((midiOf({ ...x, octave: 4 }) % 12) + 12) % 12));
}

/** How a length is shared: the first note keeps the most. */
const SHARE: Record<string, number[]> = { "2": [0.5, 0.5], "3": [0.5, 0.25, 0.25], "4": [0.25, 0.25, 0.25, 0.25] };
const SHARE3: Record<string, number[]> = { "2": [2 / 3, 1 / 3], "3": [1 / 3, 1 / 3, 1 / 3], "4": [1 / 2, 1 / 6, 1 / 6, 1 / 6] };
const LEAST = 0.25;
function share(dur: number, n: number): number[] | null {
  const three = Math.abs(dur / 3 - Math.round((dur / 3) * 4) / 4) < 1e-6 && [3, 1.5, 6].includes(dur);
  const parts = (three ? SHARE3 : SHARE)[String(n)]?.map((x) => x * dur);
  return parts && parts.every((x) => x >= LEAST - 1e-6 && Math.abs(x * 4 - Math.round(x * 4)) < 1e-6) ? parts : null;
}

/** What comes of an ornament after note `i`, or nothing when it does not fit there. */
export function graft(seed: Seed, tune: Tune, i: number, op: Op): Tune | null {
  const a = tune[i];
  const b = tune[i + 1];
  if (!a || !b) return null;
  const from = diaOf(a.p);
  const gap = diaOf(b.p) - from;
  const lv = Math.max(a.lv, b.lv) + 1;
  let add: SpelledPitch[] = [];
  if (op === "pass") {
    if (Math.abs(gap) < 2 || Math.abs(gap) > 4) return null;
    add = Array.from({ length: Math.abs(gap) - 1 }, (_, k) => inKey(seed, from + Math.sign(gap) * (k + 1)));
  } else if (op === "up" || op === "down") add = [inKey(seed, from + (op === "up" ? 1 : -1)), a.p];
  else if (op === "over" || op === "under") {
    const x = inKey(seed, diaOf(b.p) + (op === "over" ? 1 : -1));
    if (midiOf(x) === midiOf(a.p) || Math.sign(diaOf(x) - from) === Math.sign(gap) && Math.abs(diaOf(x) - from) < Math.abs(gap)) return null;
    add = [x];
  } else {
    const chord = chordAt(seed, a.t);
    const way = op === "leapUp" ? 1 : -1;
    for (let k = 2; k <= 5 && !add.length; k++) { const p = inKey(seed, from + way * k); if (chord.has(midiOf(p) % 12)) add = [p]; }
    if (!add.length || midiOf(add[0]) === midiOf(b.p)) return null;
  }
  const parts = share(a.dur, add.length + 1);
  if (!parts || add.some((p) => midiOf(p) < 55 || midiOf(p) > 88)) return null;
  let t = a.t;
  const fresh = [a.p, ...add].map((p, k) => { const n = { p, t, dur: parts[k], lv: !k ? a.lv : k === 1 && (op === "up" || op === "down") ? lv + 1 : lv }; t += parts[k]; return n; });
  const out = [...tune.slice(0, i), ...fresh, ...tune.slice(i + 1)];
  // a neighbour comes back to its note, and an ornament has to have a reason
  return notesOf(grown(seed, out)).every((n) => n.role) ? out : null;
}

const KNOWN = new WeakMap<Tune, Layered>();
/** The tune as a passage with its layers. */
export function grown(seed: Seed, tune: Tune): Layered {
  const old = KNOWN.get(tune);
  if (old) return old;
  const bar = seed.meter ? (seed.meter[0] * 4) / seed.meter[1] : undefined;
  const made: Layered = { ...seed, s: lineText(tune, bar), deep: { s: tune.map((n) => n.lv).join(" "), b: only(seed.b) } };
  // the numerals stay with their moments when new columns come between
  const then = readMusic({ sig: seed.sig, meter: seed.meter, s: seed.s, a: seed.a, t: seed.t, b: seed.b }).onsets;
  const marks = new Map(rootsOf(seed as unknown as Layered).map((x) => [then[x.col], `${x.lv}:${x.label}`]));
  made.roots = undefined;
  made.roots = readMusic({ ...made }).onsets.map((t) => marks.get(t) ?? ".").join(" ");
  KNOWN.set(tune, made);
  return made;
}
const only = (b?: string) => {
  let tied = false;
  return (b ?? "").split(/\s+/).filter((x) => { if (!/^[A-G]/.test(x)) return false; const mine = !tied; tied = x.endsWith("~"); return mine; }).map(() => "0").join(" ");
};

export const rolesIn = (seed: Seed, tune: Tune) => notesOf(grown(seed, tune)).filter((n) => n.voice === "s").map((n) => n.role!);

export type Need = Partial<Record<Role, number>> & { /** how many notes there should be at least */ notes?: number };
/** What is still missing, in words. Nothing: it is done. */
export function missing(seed: Seed, tune: Tune, need: Need): string[] {
  const roles = rolesIn(seed, tune);
  const out = (Object.entries(need) as [Role | "notes", number][]).flatMap(([k, n]) => {
    if (k === "notes") return tune.length >= n ? [] : [`עוד ${n - tune.length} צלילים`];
    const left = n - roles.filter((r) => r === k).length;
    return left > 0 ? [left === 1 ? `עוד ${ROLE_HE[k]} אחד` : `עוד ${left}: ${ROLE_HE[k]}`] : [];
  });
  return out;
}

const left = (seed: Seed, t: Tune, need: Need) => {
  const roles = rolesIn(seed, t);
  return (Object.entries(need) as [Role | "notes", number][]).reduce((sum, [k, n]) => sum + Math.max(0, n - (k === "notes" ? t.length : roles.filter((r) => r === k).length)), 0);
};
export type Move = { i: number; op: Op };
/** One way from the skeleton to what is asked, move by move. */
export function wayTo(seed: Seed, need: Need): { moves: Move[]; tune: Tune } | null {
  let row: { moves: Move[]; tune: Tune }[] = [{ moves: [], tune: planted(seed) }];
  for (let k = 0; k < 14 && row.length; k++) {
    const done = row.find((x) => !left(seed, x.tune, need));
    if (done) return done;
    row = row
      .flatMap((x) => x.tune.flatMap((_, i) => OPS.flatMap((op) => { const tune = graft(seed, x.tune, i, op); return tune ? [{ moves: [...x.moves, { i, op }], tune }] : []; })))
      .map((x) => ({ x, d: left(seed, x.tune, need) }))
      .sort((a, b) => a.d - b.d)
      .slice(0, 8)
      .map(({ x }) => x);
  }
  return null;
}
