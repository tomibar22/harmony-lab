/** What a sonority is made of: its intervals, their tension, and how it is stacked.
 *  Everything here is measured by sound (pitch class), never by spelling. */

import { SpelledPitch, midiOf } from "../../workbook/pitch";

export const mod12 = (n: number) => ((n % 12) + 12) % 12;

/** The working classes of interval tension, from rest to bite. */
export type Tension = "open" | "soft" | "fourth" | "mild" | "tritone" | "sharp";

const CLASS: Tension[] = ["open", "sharp", "mild", "soft", "soft", "fourth", "tritone", "open", "soft", "soft", "mild", "sharp"];
export const tensionOf = (semis: number): Tension => CLASS[mod12(Math.abs(semis))];

export const TENSION_HE: Record<Tension, string> = {
  open: "קונסוננס פתוח",
  soft: "קונסוננס רך",
  fourth: "קוורטה זכה",
  mild: "דיסוננס מתון",
  tritone: "טריטון",
  sharp: "דיסוננס חריף",
};

/** Names by size in semitones, up to an octave. */
export const SEMI_HE = ["פרימה", "סקונדה קטנה", "סקונדה גדולה", "טרצה קטנה", "טרצה גדולה", "קוורטה זכה", "טריטון", "קווינטה זכה", "סקסטה קטנה", "סקסטה גדולה", "ספטימה קטנה", "ספטימה גדולה", "אוקטבה"];
export const semiHe = (n: number) => (n <= 12 ? SEMI_HE[n] : n === 13 ? "נונה קטנה" : n === 14 ? "נונה גדולה" : `${SEMI_HE[n % 12 || 12]} ועוד אוקטבה`);

export type Pair = { low: number; high: number; semis: number; tension: Tension };

/** Every pair of different notes in a chord. Notes come from low to high. */
export function pairsOf(midis: number[]): Pair[] {
  const m = [...new Set(midis)].sort((a, b) => a - b);
  return m.flatMap((low, i) => m.slice(i + 1).map((high) => ({ low, high, semis: high - low, tension: tensionOf(high - low) })));
}

const BITE: Record<Tension, number> = { open: 0, soft: 0.5, fourth: 1, mild: 2.4, tritone: 2.8, sharp: 5 };

/** One number for the tension of a chord. A pair that is spread over more than an
 *  octave bites less, and a fourth whose upper note is only a doubling of a lower one is at rest. */
export function tensionLevel(midis: number[]): number {
  const held = (p: Pair) => p.tension === "fourth" && midis.some((m) => m < p.low && mod12(m) === mod12(p.high));
  const ps = pairsOf(midis).map((p) => (held(p) ? { ...p, tension: "open" as Tension } : p));
  if (!ps.length) return 0;
  const sum = ps.reduce((s, p) => s + BITE[p.tension] * (p.semis > 24 ? 0.55 : p.semis > 12 ? 0.75 : 1), 0);
  return Math.round((sum / Math.sqrt(ps.length)) * 100) / 100;
}

export const pcsOf = (midis: number[]) => [...new Set(midis.map(mod12))].sort((a, b) => a - b);
export const midisOf = (ps: SpelledPitch[]) => ps.map(midiOf).sort((a, b) => a - b);

const count = (midis: number[], t: Tension) => {
  const pcs = pcsOf(midis);
  return pcs.flatMap((a, i) => pcs.slice(i + 1).map((b) => tensionOf(b - a))).filter((x) => x === t).length;
};
export const hasSharp = (midis: number[]) => count(midis, "sharp") > 0;
export const hasTritone = (midis: number[]) => count(midis, "tritone") > 0;

/** The four drawers of the first unit: with or without a sharp dissonance, with or without a tritone. */
export type Drawer = "calm" | "restless" | "sharp" | "both";
export const drawerOf = (midis: number[]): Drawer => {
  const [s, t] = [hasSharp(midis), hasTritone(midis)];
  return s && t ? "both" : s ? "sharp" : t ? "restless" : "calm";
};
export const DRAWER_HE: Record<Drawer, string> = { calm: "בלי שניהם", restless: "רק טריטון", sharp: "רק חריף", both: "חריף וטריטון" };

/* ---------------- stacks ---------------- */

export type Stack = { root: number; steps: number[] };

/** All the ways to pile the pitch classes on one another using only the given steps. */
export function stacksOf(midis: number[], steps: number[]): Stack[] {
  const pcs = pcsOf(midis);
  const out: Stack[] = [];
  const walk = (root: number, at: number, left: number[], path: number[]) => {
    if (!left.length) {
      out.push({ root, steps: path });
      return;
    }
    for (const s of steps) {
      const next = mod12(at + s);
      if (left.includes(next)) walk(root, next, left.filter((x) => x !== next), [...path, s]);
    }
  };
  if (pcs.length > 1 && pcs.length <= 12) for (const r of pcs) walk(r, r, pcs.filter((x) => x !== r), []);
  return out;
}

export const inThirds = (m: number[]) => stacksOf(m, [3, 4]);
export const inFourths = (m: number[]) => stacksOf(m, [5, 6]);
/** Seconds, gathered into the narrowest cluster: no gap wider than a whole tone inside it. */
export const inSeconds = (m: number[]) => stacksOf(m, [1, 2]).filter((s) => s.steps.reduce((a, b) => a + b, 0) <= 11);

export type Triad = "M" | "m" | "d" | "A";
const TRIADS: Record<string, Triad> = { "4,3": "M", "3,4": "m", "3,3": "d", "4,4": "A" };
export const TRIAD_HE: Record<Triad, string> = { M: "מז'ורי", m: "מינורי", d: "מוקטן", A: "מוגדל" };

export function triadOf(midis: number[]): { root: number; q: Triad } | null {
  if (pcsOf(midis).length !== 3) return null;
  const all = inThirds(midis);
  if (!all.length) return null;
  const bass = mod12(Math.min(...midis));
  const s = all.find((x) => x.root === bass) ?? all[0];
  return { root: s.root, q: TRIADS[s.steps.join()] };
}

/** The seven kinds of seventh chord. */
export type Seventh = "M7" | "7" | "m7" | "mM7" | "ø7" | "°7" | "+M7";
const SEVENTHS: Record<string, Seventh> = { "4,3,4": "M7", "4,3,3": "7", "3,4,3": "m7", "3,4,4": "mM7", "3,3,4": "ø7", "3,3,3": "°7", "4,4,3": "+M7" };
export const SEVENTH_HE: Record<Seventh, string> = {
  M7: "גדול עם ספטימה גדולה",
  "7": "דומיננטי",
  m7: "קטן עם ספטימה קטנה",
  mM7: "קטן עם ספטימה גדולה",
  "ø7": "חצי מוקטן",
  "°7": "מוקטן",
  "+M7": "מוגדל עם ספטימה גדולה",
};
/** One word for each, where the room is short. */
export const SEVENTH_WORD: Record<Seventh, string> = { M7: "גדול", "7": "דומיננטי", m7: "קטן", mM7: "קטן־גדול", "ø7": "חצי מוקטן", "°7": "מוקטן", "+M7": "מוגדל" };
export function seventhOf(midis: number[]): { root: number; q: Seventh } | null {
  if (pcsOf(midis).length !== 4) return null;
  const all = inThirds(midis).filter((s) => SEVENTHS[s.steps.join()]);
  if (!all.length) return null;
  const bass = mod12(Math.min(...midis));
  const s = all.find((x) => x.root === bass) ?? all[0];
  return { root: s.root, q: SEVENTHS[s.steps.join()] };
}

/** A tertian chord with every one of its members: 5 notes are a ninth, 6 an eleventh, 7 a thirteenth. */
export function thirdsOf(midis: number[]): Stack | null {
  const all = inThirds(midis);
  const bass = mod12(Math.min(...midis));
  return all.find((x) => x.root === bass) ?? all[0] ?? null;
}

/** A chord by fourths: "P" and "A" for every step, from the bottom of the pile. */
export function fourthsOf(midis: number[]): { root: number; form: string } | null {
  const all = inFourths(midis).filter((s) => s.steps.filter((x) => x === 6).length <= 1);
  if (!all.length) return null;
  // the fewer augmented fourths the better; then the pile that stands on the bass
  const bass = mod12(Math.min(...midis));
  const aug = (s: Stack) => s.steps.filter((x) => x === 6).length;
  const s = [...all].sort((a, b) => aug(a) - aug(b) || Number(b.root === bass) - Number(a.root === bass))[0];
  return { root: s.root, form: s.steps.map((x) => (x === 5 ? "P" : "A")).join("") };
}
export const FOURTHS_HE: Record<string, string> = { PP: "זכה וזכה", PA: "זכה ומוגדלת", AP: "מוגדלת וזכה" };

/** A chord by seconds: "M" and "m" for every step, from the bottom. */
export function secondsOf(midis: number[]): { root: number; form: string } | null {
  const all = inSeconds(midis);
  if (!all.length) return null;
  const s = [...all].sort((a, b) => a.steps.reduce((x, y) => x + y, 0) - b.steps.reduce((x, y) => x + y, 0))[0];
  return { root: s.root, form: s.steps.map((x) => (x === 2 ? "M" : "m")).join("") };
}

/** A triad and what was laid beside it. The triad stands on the bass when it can. */
export function addedOf(midis: number[]): { root: number; q: Triad; added: number[] } | null {
  const pcs = pcsOf(midis);
  if (pcs.length < 4 || pcs.length > 6) return null;
  const bass = mod12(Math.min(...midis));
  const found: { root: number; q: Triad; added: number[] }[] = [];
  for (const root of [bass, ...pcs.filter((p) => p !== bass)])
    for (const [q, third, fifth] of [["M", 4, 7], ["m", 3, 7]] as const)
      if (pcs.includes(root) && pcs.includes(mod12(root + third)) && pcs.includes(mod12(root + fifth)))
        found.push({ root, q, added: pcs.map((p) => mod12(p - root)).filter((x) => x !== 0 && x !== third && x !== fifth).sort((a, b) => a - b) });
  return found[0] ?? null;
}

export type Family = "thirds" | "fourths" | "seconds" | "added" | "mixed";
export const FAMILY_HE: Record<Family, string> = { thirds: "טרצות", fourths: "קוורטות", seconds: "סקונדות", added: "משולש עם צליל מוסף", mixed: "מרווחים מעורבים" };

/** The simplest way to explain how a chord is built. */
export function familyOf(midis: number[]): Family {
  if (inThirds(midis).length) return "thirds";
  if (fourthsOf(midis)) return "fourths";
  if (secondsOf(midis)) return "seconds";
  if (addedOf(midis)) return "added";
  return "mixed";
}

/** Symmetrical: the steps upward from the lowest note are the steps downward from the highest. */
export const isMirror = (midis: number[]) => {
  const m = [...new Set(midis)].sort((a, b) => a - b);
  const steps = m.slice(1).map((x, i) => x - m[i]);
  return steps.join() === [...steps].reverse().join();
};

/** The cycle that joins two roots: by fifths, by thirds, by seconds, or by the tritone. */
export type Cycle = "fifths" | "thirds" | "seconds" | "tritone" | "none";
export const cycleOf = (a: number, b: number): Cycle => (["none", "seconds", "seconds", "thirds", "thirds", "fifths", "tritone"] as const)[Math.min(mod12(b - a), mod12(a - b))];
export const CYCLE_HE: Record<Cycle, string> = { fifths: "קווינטות", thirds: "טרצות", seconds: "סקונדות", tritone: "טריטון", none: "אותו שורש" };
