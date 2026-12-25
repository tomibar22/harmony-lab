/** Notated examples for lessons: rhythm, ties and four voices, written as text.
 *  No UI here, so that a test can check every example of every unit. */

import type { CellTone, Clefs, PNote, PVoice } from "./Passage";
import { VOICES, VoiceName } from "../engine/voiceLeading";
import { VOICE_STAFF } from "../workbook/passage";
import { note } from "../workbook/notes";
import { Mode, SpelledPitch } from "../workbook/pitch";

export type LessonExample = {
  key: [string, Mode];
  /** keys the pivot chords lead to */
  to?: [string, Mode][];
  /** a new key signature from this measure on (counted from 0), on a new line */
  turn?: { at: number; key: [string, Mode] };
  meter?: [number, number];
  /** "h E5 C5~ | C5! q B4 A4 | w -": a value holds until the next one,
   *  "~" ties to the next note, "!" marks a dissonance, "-" is a rest,
   *  "(C5)B4" has a grace note, "F5^G5" is a trill,
   *  "3e" is an eighth of a triplet,
   *  "D5+B4+F4" is a chord on one stem, "_" is an unwritten silence of a voice */
  s?: string;
  a?: string;
  t?: string;
  b?: string;
  /** one entry per column (every moment in which a voice moves); "." is empty */
  rn?: string;
  figs?: string;
  /** a word above a column */
  words?: (string | null)[];
  brackets?: { from: number; to: number; text: string }[];
  /** plain chords under the ornaments, for the checker: voice → notes, one per numeral */
  plain?: Partial<Record<VoiceName, string>>;
  /** from the repertoire, and the music goes on after it */
  excerpt?: boolean;
  tight?: boolean;
  clefs?: Clefs;
  /** columns that end a phrase under a fermata */
  fermatas?: number[];
  /** columns of a sequence, where the pattern outweighs some of the rules */
  sequence?: [number, number];
  bpm?: number;
  label: string;
};

const UNIT: Record<string, number> = { w: 4, h: 2, q: 1, e: 0.5, s: 0.25, t: 0.125 };

type VoiceLine = { notes: PNote[]; tones: (CellTone | null)[]; bars: number[] };

export function readVoice(text: string): VoiceLine {
  let dur = 4;
  const notes: PNote[] = [];
  const tones: (CellTone | null)[] = [];
  const bars = [0];
  for (const w of text.split(/\s+/).filter(Boolean)) {
    if (w === "|") {
      bars.push(0);
      continue;
    }
    const value = /^(3?)([whqest])(\.?)$/.exec(w);
    if (value) {
      dur = (UNIT[value[2]] * (value[3] ? 1.5 : 1) * (value[1] ? 2 : 3)) / 3;
      continue;
    }
    const m = /^(?:\(([^)]+)\))?(-|_|[A-G](?:##?|bb?)?\d)((?:\+[A-G](?:##?|bb?)?\d)*)(?:\^([A-G](?:##?|bb?)?\d))?(!?)(~?)$/.exec(w);
    if (!m) throw new Error(`unreadable note: "${w}"`);
    const [, grace, name, more, trill, mark, tie] = m;
    notes.push(
      name === "_"
        ? { p: null, dur }
        : name === "-"
        ? { p: null, dur, rest: true }
        : { p: note(name), dur, ...(more && { more: more.slice(1).split("+").map(note) }), ...(tie && { tie: true }), ...(grace && { grace: note(grace) }), ...(trill && { trill: note(trill) }) }
    );
    tones.push(mark ? "mark" : null);
    bars[bars.length - 1] += dur;
  }
  return { notes, tones, bars: bars.map((b) => Math.round(b * 1e6) / 1e6) };
}

export type ReadExample = {
  voices: PVoice[];
  names: VoiceName[];
  tones: (CellTone | null)[][];
  bars?: number[];
  allBars: number[][];
};

export function readExample(x: LessonExample): ReadExample {
  const names = VOICES.filter((v) => x[v]);
  const lines = names.map((v) => readVoice(x[v]!));
  const alone = (v: VoiceName) => names.filter((n) => VOICE_STAFF[n].staff === VOICE_STAFF[v].staff).length === 1;
  return {
    names,
    voices: names.map((v, i) => ({
      staff: VOICE_STAFF[v].staff,
      ...(alone(v) ? {} : { stem: VOICE_STAFF[v].stem }),
      notes: lines[i].notes,
    })),
    tones: lines.map((l) => l.tones),
    bars: x.meter ? lines[0].bars : undefined,
    allBars: lines.map((l) => l.bars),
  };
}

/** What each voice sounds at a moment (a held note included). */
export function soundingAt(v: PVoice, at: number): SpelledPitch | null {
  return noteAt(v, at)?.p ?? null;
}

export function noteAt(v: PVoice, at: number): PNote | null {
  let t = 0;
  for (const n of v.notes) {
    if (at < t + n.dur - 1e-6) return n;
    t += n.dur;
  }
  return null;
}

export const tokens = (text: string | undefined): (string | null)[] | undefined =>
  text?.split(/\s+/).filter((t) => t && t !== "|").map((t) => (t === "." ? null : t));
