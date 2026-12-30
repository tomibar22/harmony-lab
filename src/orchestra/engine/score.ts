/** A score as text: a list of parts, each an instrument and a line of notes. Always written at the sounding
 *  pitch; what the player reads is worked out here. No UI here.
 *
 *  A line: "q C5 D5 | h E5+G5 -". A value holds until the next one ("q.", "3e" for an eighth of a triplet).
 *  After a note: "~" ties it to the next, "'" is staccato, "!" an accent. "(" before a note opens a slur, ")" after
 *  one closes it. A dynamic ("p", "mf", "ff") stands alone and holds; "<" and ">" between two dynamics swell or
 *  fade. "C4/" slides to the note after it. A way of playing in brackets holds until the next: "[pizz]", "[arco]", "[trem]", "[sord]", "[harm]"…
 *  A chord on one stem is "C4+E4+G4"; a rest is "-". */

import { SpelledPitch, diaOf, midiOf, pitchFromDia } from "../../workbook/pitch";
import { note } from "../../workbook/notes";
import { Art, Clef, Instrument, inst } from "./instruments";
import { DYNAMICS, MF, dynIndex } from "./balance";

export type Part = {
  inst: string;
  s: string;
  /** what stands at its side, when not the instrument's name: "כינור I" */
  name?: string;
  /** one player of a string section */
  solo?: boolean;
  /** how many play it: "a2" */
  players?: number;
  /** one hand of a keyboard or a harp, on a staff of its own: the right one above, the left one under it */
  hand?: "r" | "l";
  /** the voice of the source it plays, when it was arranged from one */
  from?: string;
};

export type OrchScore = {
  parts: Part[];
  meter?: [number, number];
  /** sharps of the concert signature, negative for flats */
  sig?: number;
  bpm?: number;
};

export type ONote = {
  /** null is a rest */
  p: SpelledPitch[] | null;
  start: number;
  dur: number;
  tie?: boolean;
  /** slides to the next note */
  gliss?: boolean;
  stacc?: boolean;
  accent?: boolean;
  slurFrom?: boolean;
  slurTo?: boolean;
  /** inside a slur, so it joins the one after */
  legato?: boolean;
  art: Art;
  dyn: number;
  /** a dynamic written here, and a swell starting here */
  mark?: string;
  hair?: "<" | ">";
  /** the way of playing changed here */
  artMark?: Art;
};

export type OPart = Part & { i: Instrument; notes: ONote[]; bars: number[] };

const UNIT: Record<string, number> = { w: 4, h: 2, q: 1, e: 0.5, s: 0.25, t: 0.125 };
const ARTS = new Set<string>(["arco", "pizz", "trem", "pont", "tasto", "sord", "legno", "harm", "spicc", "flz", "mute", "stopped", "open"]);
const NOTE = /^(\(?)([A-G](?:##?|bb?)?-?\d(?:\+[A-G](?:##?|bb?)?-?\d)*|-)(['!]*)(~?)(\/?)(\)?)(['!]*)$/;

export function readPart(part: Part): OPart {
  const i = inst(part.inst);
  let dur = 1;
  let dyn = MF;
  let art: Art = "arco";
  let mark: string | undefined;
  let hair: "<" | ">" | undefined;
  let artMark: Art | undefined;
  let slur = false;
  let t = 0;
  const notes: ONote[] = [];
  const bars = [0];
  for (const w of part.s.split(/\s+/).filter(Boolean)) {
    if (w === "|") { bars.push(0); continue; }
    const value = /^(3?)([whqest])(\.?)$/.exec(w);
    if (value) { dur = (UNIT[value[2]] * (value[3] ? 1.5 : 1) * (value[1] ? 2 : 3)) / 3; continue; }
    if ((DYNAMICS as readonly string[]).includes(w) || w === "sfz" || w === "fp") { dyn = w === "sfz" ? 6 : w === "fp" ? 2 : dynIndex(w); mark = w; continue; }
    if (w === "<" || w === ">") { hair = w; continue; }
    const a = /^\[(\w+)\]$/.exec(w);
    if (a) {
      if (!ARTS.has(a[1])) throw new Error(`no such way of playing: "${w}"`);
      art = a[1] as Art;
      artMark = art;
      continue;
    }
    const m = NOTE.exec(w);
    if (!m) throw new Error(`unreadable note: "${w}" in ${part.inst}`);
    const [, open, name, signs1, tie, slide, close, signs2] = m;
    const signs = signs1 + signs2;
    const from = !!open;
    if (from) slur = true;
    notes.push({
      p: name === "-" ? null : name.split("+").map(note),
      start: t, dur, art, dyn,
      ...(tie && { tie: true }), ...(slide && { gliss: true }), ...(signs.includes("'") && { stacc: true }), ...(signs.includes("!") && { accent: true }),
      ...(from && { slurFrom: true }), ...(close && { slurTo: true }), ...(slur && !close && { legato: true }),
      ...(mark && { mark }), ...(hair && { hair }), ...(artMark && { artMark }),
    });
    if (close) slur = false;
    mark = undefined; hair = undefined; artMark = undefined;
    t += dur;
    bars[bars.length - 1] += dur;
  }
  return { ...part, i, notes, bars: bars.map((b) => Math.round(b * 1e6) / 1e6) };
}

const READ = new WeakMap<OrchScore, OPart[]>();
export function readScore(s: OrchScore): OPart[] {
  const old = READ.get(s);
  if (old) return old;
  const parts = s.parts.map(readPart);
  READ.set(s, parts);
  return parts;
}

/** A pitch moved by [diatonic steps, semitones], spelled as it should be. */
export function shift(p: SpelledPitch, [dia, semis]: [number, number]): SpelledPitch {
  const base = pitchFromDia(diaOf(p) + dia, 0);
  return { ...base, alter: midiOf(p) + semis - midiOf(base) };
}

/** What the player of this instrument reads for a sounding pitch. */
export const written = (i: Instrument, p: SpelledPitch): SpelledPitch => (i.writes ? shift(p, i.writes) : p);
/** And back: what sounds for a written pitch. */
export const sounding = (i: Instrument, p: SpelledPitch): SpelledPitch => (i.writes ? shift(p, [-i.writes[0], -i.writes[1]]) : p);

const FIFTHS = [0, 2, 4, -1, 1, 3, 5]; // C D E F G A B
/** The signature of a transposing part: the concert one, moved by the instrument's interval. */
export function writtenSig(i: Instrument, sig: number): number {
  if (!i.writes || i.writes[1] % 12 === 0) return sig;
  const c = shift({ letter: 0, alter: 0, octave: 4 }, i.writes);
  let s = sig + FIFTHS[c.letter] + 7 * c.alter;
  // a signature of more than six is written the other way round
  if (s > 6) s -= 12;
  if (s < -6) s += 12;
  return s;
}

/** The clef a part is best read in: the one that needs the fewest ledger lines. */
export function clefFor(i: Instrument, pitches: number[]): Clef {
  if (i.drum) return "percussion";
  if (!pitches.length) return i.clefs[0];
  const MID: Record<Clef, number> = { treble: 71, alto: 60, tenor: 57, bass: 50, percussion: 60 };
  const cost = (c: Clef) => pitches.reduce((a, m) => a + Math.max(0, Math.abs(m - MID[c]) - 9), 0);
  // a player changes clef only when it saves a good deal of ledger lines
  return i.clefs.reduce((best, c) => (cost(c) < cost(best) - 6 * pitches.length ? c : best), i.clefs[0]);
}

export type Hit = { /** semitones it slides by, over its length */ glide?: number; part: number; inst: string; midi: number[]; time: number; dur: number; dyn: number; dynTo?: number; art: Art; stacc?: boolean; accent?: boolean; legato?: boolean; solo?: boolean; players?: number; start: number };

/** What sounds: one hit per note, ties joined, in beats. `only` mutes every other part. */
export function hitsOf(s: OrchScore, only?: (part: number) => boolean): Hit[] {
  const out: Hit[] = [];
  readScore(s).forEach((p, pi) => {
    if (only && !only(pi)) return;
    for (let k = 0; k < p.notes.length; k++) {
      const n = p.notes[k];
      if (!n.p) continue;
      if (k > 0 && p.notes[k - 1].tie && p.notes[k - 1].p) continue;
      let dur = n.dur;
      for (let j = k; p.notes[j]?.tie && p.notes[j + 1]; j++) dur += p.notes[j + 1].dur;
      // a swell runs to the next dynamic that is written
      let dynTo: number | undefined;
      if (n.hair) dynTo = p.notes.slice(k + 1).find((x) => x.mark)?.dyn ?? Math.max(0, Math.min(7, n.dyn + (n.hair === "<" ? 2 : -2)));
      const to = n.gliss ? p.notes.slice(k + 1).find((x) => x.p)?.p : undefined;
      out.push({ ...(to && { glide: midiOf(to[0]) - midiOf(n.p[0]) }), part: pi, inst: p.inst, midi: n.p.map(midiOf), time: n.start, dur, dyn: n.dyn, ...(dynTo !== undefined && { dynTo }), art: n.art, stacc: n.stacc, accent: n.accent, legato: n.legato, solo: p.solo, players: p.players, start: n.start });
    }
  });
  return out.sort((a, b) => a.time - b.time);
}

/** How long a score is, in beats. */
export const lengthOf = (s: OrchScore) => Math.max(0, ...readScore(s).map((p) => p.notes.reduce((a, n) => a + n.dur, 0)));

/** Every pitch of a part outside what its instrument plays, and those only a fine player reaches. */
export function outOfRange(s: OrchScore): { part: number; note: number; midi: number; reach: "edge" | "out" }[] {
  const out: { part: number; note: number; midi: number; reach: "edge" | "out" }[] = [];
  readScore(s).forEach((p, pi) =>
    p.notes.forEach((n, ni) =>
      n.p?.forEach((q) => {
        const m = midiOf(q);
        if (m < p.i.edge[0] || m > p.i.edge[1]) out.push({ part: pi, note: ni, midi: m, reach: "out" });
        else if (m < p.i.safe[0] || m > p.i.safe[1]) out.push({ part: pi, note: ni, midi: m, reach: "edge" });
      })
    )
  );
  return out;
}
