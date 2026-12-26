/** What every note of a line does over its chords. No UI here.
 *
 *  A line is a list of sounding notes in quarters. Every note gets one role, and
 *  the more telling reading wins: a note that wraps a target is a wrap even when it
 *  happens to belong to the chord, and a note of the next chord that comes early is
 *  early and not wrong. */

import { SortId, Sym, isDominant, memberOf, rootPc, sortOf } from "../../twentieth/engine/symbols";
import { spell } from "../../twentieth/engine/scales";
import { simple } from "../../jazz/engine/voicings";
import { SpelledPitch, midiOf, pitchFromDia, diaOf } from "../../workbook/pitch";
import { Home, mod12 } from "../solo/chart";
import { Place, fieldOf } from "../solo/hands";

export type Note = { p: SpelledPitch; at: number; dur: number };
/** chord: root, third, fifth, seventh (or sixth). colour: 9, 11, 13 where the chord welcomes them.
 *  tense: an altered note over a dominant. step: a scale note on its way. near: a half step into its target.
 *  wrap: one of two notes around a target. ahead: the next chord, early. held: the last chord, still here. */
export type Role = "chord" | "colour" | "tense" | "step" | "near" | "wrap" | "ahead" | "held" | "free";
export type Told = { role: Role; /** the chord it is heard against */ place: number; member: string; /** the note it leads to */ to?: number };

const EPS = 1e-6;

const FOUR: Record<string, number[]> = {
  "": [0, 4, 7], m: [0, 3, 7], "6": [0, 4, 7, 9], "69": [0, 4, 7, 9], m6: [0, 3, 7, 9], "maj7#5": [0, 4, 8, 11], mM7: [0, 3, 7, 11], m7b5: [0, 3, 6, 10], dim7: [0, 3, 6, 9],
  "7#5": [0, 4, 8, 10], "7alt": [0, 4, 10], "7sus": [0, 5, 7, 10], susb9: [0, 5, 7, 10],
};
/** Semitones over the root of the notes that are the chord itself. */
export function chordSemis(s: Sym): number[] {
  const own = FOUR[s.sort] ?? (isDominant(s) ? [0, 4, 7, 10] : sortOf(s).must.includes(3) ? [0, 3, 7, 10] : [0, 4, 7, 11]);
  const bass = s.bass ? mod12(midiOf(s.bass) - rootPc(s)) : null;
  return bass === null || own.includes(bass) ? own : [...own, bass];
}
const SUS = new Set<SortId>(["7sus", "susb9"]);
/** 9, 11 and 13, where they sit well. */
export function colourSemis(s: Sym): number[] {
  const own = chordSemis(s);
  const { must } = sortOf(s);
  const all = s.sort === "m7b5" ? [2, 5, 8] : s.sort === "dim7" ? [2, 5, 8, 11] : s.sort === "7sus" ? [2, 4, 9] : s.sort === "susb9" ? [9] : isDominant(s) ? (s.sort === "7alt" ? [] : must.includes(6) ? [2, 6, 9] : [2, 9]) : must.includes(3) ? [2, 5, 9, ...(s.sort === "m6" || s.sort === "mM7" ? [11] : []), ...(s.sort === "m" ? [10] : [])] : [2, 6, 9, 11];
  return all.filter((x) => !own.includes(x));
}
export const tenseSemis = (s: Sym): number[] => {
  const calm = [...chordSemis(s), ...colourSemis(s)];
  return isDominant(s) || SUS.has(s.sort) ? [1, 3, 6, 8].filter((x) => !calm.includes(x)) : [];
};
const semiOver = (s: Sym, midi: number) => mod12(midi - rootPc(s));
export const inChord = (s: Sym, midi: number) => chordSemis(s).includes(semiOver(s, midi));

const minorish = (s: Sym) => sortOf(s).must.includes(3);
/** Seven letters over a root. */
const onRoot = (root: SpelledPitch, semis: number[]) => semis.map((x, i) => { const n = pitchFromDia(diaOf(root) + i); return simple({ ...n, alter: midiOf(root) + x - midiOf(n) }); });
/** The scale that a line moves in over this chord: the key where it can be, and harmonic minor over a dominant that leans on a minor chord. */
export function scaleAt(places: Place[], i: number, home: Home): SpelledPitch[] {
  const { s, sym } = places[i];
  const root = { ...s.root, octave: 4 };
  if (s.sort === "m7b5") return spell(root, "locrian").map(simple);
  const next = places.slice(i + 1).find((p) => p.sym !== sym) ?? places.find((p) => p.sym !== sym);
  const toMinor = !!next && minorish(next.s) && mod12(rootPc(next.s) - rootPc(s)) === 5;
  if (s.sort === "7b9" || (toMinor && (s.sort === "7" || s.sort === "7b13"))) return onRoot(root, [0, 1, 4, 5, 7, 8, 10]);
  return fieldOf(places[i], home).tones;
}

export const placeAt = (places: Place[], t: number): number => {
  let k = 0;
  while (k + 1 < places.length && places[k + 1].at <= t + EPS) k += 1;
  return k;
};

export function readLine(line: Note[], places: Place[], home: Home): Told[] {
  const m = line.map((n) => midiOf(n.p));
  const at = line.map((n) => placeAt(places, n.at));
  const scales = places.map((_, i) => new Set(scaleAt(places, i, home).map((p) => mod12(midiOf(p)))));
  /** nothing but a breath of an eighth between a note and the next */
  const joined = (i: number) => i >= 0 && i + 1 < line.length && line[i + 1].at - (line[i].at + line[i].dur) < 0.5 + EPS;
  const out: (Told | null)[] = line.map(() => null);
  const put = (i: number, role: Role, place = at[i], to?: number) => (out[i] = { role, place, member: memberOf(places[place].s, m[i]), ...(to !== undefined && { to }) });

  // a note that begins on the last eighth of a chord and sounds on belongs to the chord it reaches
  const pushed = line.map((n, i) => { const next = places[at[i] + 1]; return !!next && next.at - n.at <= 0.5 + EPS && n.at + n.dur > next.at + EPS; });
  const heard = at.map((k, i) => (pushed[i] ? k + 1 : k));

  // 1. two notes around a target
  for (let i = 0; i + 2 < line.length; i++) {
    const [a, b, t] = [m[i] - m[i + 2], m[i + 1] - m[i + 2], places[heard[i + 2]].s];
    const around = Math.abs(a) <= 2 && Math.abs(b) <= 2 && a * b < 0;
    if (!around || !inChord(t, m[i + 2]) || !joined(i) || !joined(i + 1) || line[i].dur > 1 || line[i + 1].dur > 1) continue;
    if (inChord(places[at[i]].s, m[i]) && inChord(places[at[i + 1]].s, m[i + 1])) continue;
    if (out[i]) continue;
    put(i, "wrap", at[i], i + 2);
    put(i + 1, "wrap", at[i + 1], i + 2);
  }

  // 2. the next chord before its time
  for (let k = 1; k < places.length; k++) {
    if (places[k].sym === places[k - 1].sym) continue;
    const [was, now] = [places[k - 1], places[k]];
    const run: number[] = [];
    for (let i = line.length - 1; i >= 0; i--) {
      if (line[i].at >= now.at - EPS) continue;
      const ends = line[i].at + line[i].dur;
      if (line[i].at < now.at - Math.min(2, was.beats / 2 + 0.5) - EPS || ends < (run.length ? line[run[0]].at : now.at) - EPS || !inChord(now.s, m[i]) || out[i]) break;
      run.unshift(i);
    }
    const fresh = run.filter((i) => !inChord(was.s, m[i]));
    if (!fresh.length) continue;
    const last = run[run.length - 1];
    const after = line[last + 1];
    const goes = after && after.at - now.at < 0.5 + EPS;
    if (goes && !inChord(now.s, m[last + 1]) && !pushed[last]) continue;
    const alone = run.length === 1;
    const clear = pushed[last] || (goes && (m[last + 1] === m[last] || Math.abs(m[last + 1] - m[last]) >= 3)) || !goes || (last > 0 && !joined(last - 1)) || last === 0;
    if (alone && !clear) continue;
    // a run counts from its first note that the old chord does not have
    for (const i of run) if (i >= fresh[0] && fresh.includes(i)) put(i, "ahead", k);
  }

  // 3. everything else, from the end, because a note is known by where it goes
  for (let i = line.length - 1; i >= 0; i--) {
    if (out[i]) continue;
    const k = heard[i];
    const { s } = places[k];
    const x = semiOver(s, m[i]);
    if (inChord(s, m[i])) { put(i, pushed[i] && !inChord(places[at[i]].s, m[i]) ? "ahead" : "chord", k); continue; }
    const next = joined(i) ? i + 1 : null;
    const d = next === null ? null : m[next] - m[i];
    const welcome = colourSemis(s).includes(x);
    const before = places[k - 1];
    if (!welcome && before && before.sym !== places[k].sym && line[i].at - places[k].at < 1 - EPS && inChord(before.s, m[i]) && d !== null && Math.abs(d) <= 2 && d && inChord(s, m[next!])) { put(i, "held", k, next!); continue; }
    const outside = !scales[k].has(mod12(m[i]));
    // a sharpened fourth over a major chord is a colour when it stays, and a way up when it passes
    const passing = welcome && outside && line[i].dur <= 0.5 + EPS && d === 1;
    if (welcome && !passing) { put(i, "colour", k); continue; }
    if (tenseSemis(s).includes(x)) { put(i, "tense", k, next !== null && Math.abs(d!) <= 2 && d ? next : undefined); continue; }
    if (d !== null && Math.abs(d) === 1 && (outside || passing) && line[i].dur <= 1 + EPS) {
      const to = out[next!]!;
      if (["chord", "colour", "tense", "ahead"].includes(to.role) || (to.role === "near" && m[to.to!] - m[next!] === d)) { put(i, "near", k, to.role === "near" ? to.to : next!); continue; }
    }
    const beside = (j: number | null) => j !== null && Math.abs(m[j] - m[i]) <= 2;
    // the first of two that climb or fall into a target together
    if (d !== null && Math.abs(d) <= 2 && d && out[next!]!.role === "near" && Math.sign(m[out[next!]!.to!] - m[next!]) === Math.sign(d) && outside) { put(i, "near", k, out[next!]!.to); continue; }
    if (!outside && (beside(next) || beside(joined(i - 1) ? i - 1 : null)) && line[i].dur <= 1 + EPS) { put(i, "step", k, beside(next) ? next! : undefined); continue; }
    put(i, "free", k);
  }
  return out as Told[];
}

/* ---------------- the whole line in numbers ---------------- */

/** Families of roles that share a colour on the page. */
export type Family = "chord" | "colour" | "tense" | "lead" | "shift" | "free";
export const FAMILY: Record<Role, Family> = { chord: "chord", colour: "colour", step: "colour", tense: "tense", near: "lead", wrap: "lead", ahead: "shift", held: "shift", free: "free" };
/** Shares in the solos of thirteen improvisers, rests left out: Bunks and others, "Harmonic tags", about 314,000 notes.
 *  Rounded; what is left over had no tag. */
export const PLAYERS: Record<Family, number> = { chord: 57, colour: 16, tense: 6, lead: 11, shift: 5, free: 5 };

export type Sum = { of: Record<Family, number>; total: number; /** chord notes on the beat and between beats, out of all the notes there */ on: [number, number]; off: [number, number] };
export function sumOf(line: Note[], told: Told[]): Sum {
  const of: Record<Family, number> = { chord: 0, colour: 0, tense: 0, lead: 0, shift: 0, free: 0 };
  const [on, off]: [number, number][] = [[0, 0], [0, 0]];
  told.forEach((t, i) => {
    of[FAMILY[t.role]] += 1;
    const side = Math.abs(line[i].at - Math.round(line[i].at)) < EPS ? on : off;
    side[1] += 1;
    if (t.role === "chord") side[0] += 1;
  });
  return { of, total: line.length, on, off };
}
