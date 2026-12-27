/** A passage written as text, and what sounds in every column of it. No UI here. */

import { LessonExample, readExample } from "../../components/examples";
import { PVoice, gridOf } from "../../components/grid";
import type { SeqEvent } from "../../engine/audio";
import type { VoiceName } from "../../engine/voiceLeading";
import { passageSeq } from "../../workbook/passage";
import { SpelledPitch, keyOf, midiOf } from "../../workbook/pitch";
import type { CellTone } from "../../components/grid";

/** Notation as in the lessons of the harmony book (see components/examples):
 *  "h C5 D5~ | q D5+F5+A5 -". The signature is given in sharps. */
export type Music = Pick<LessonExample, "meter" | "s" | "a" | "t" | "b" | "rn" | "words" | "brackets" | "excerpt" | "tight" | "clefs" | "fermatas" | "bpm"> & {
  /** sharps of the signature, negative for flats */
  sig?: number;
  /** a meter for every bar, when they change */
  meters?: [number, number][];
  /** dynamics per column, "." where nothing changes: "p . . f" */
  dyn?: string;
  /** columns with an accent, seen and heard */
  accents?: number[];
  /** unequal beats, in eighths: [3, 3, 2], or one such list for every bar */
  groups?: number[] | number[][];
  /** strokes of a drum-like layer instead of pitches */
  beat?: true;
  /** chord symbols: a bar is shared equally by those written in it, "Dm7 G7 | Cmaj7" */
  changes?: string;
  /** written in even eighths, played long and short */
  swing?: true;
  /** a tick on the second and fourth beat, as the drummer's foot has it */
  click?: true;
  /** a bar of ticks before the music */
  count?: true;
  /** a clave under the music, in eighths over two bars: which side comes first */
  clave?: Clave;
};
export type Clave = "2-3" | "3-2";
/** The five strokes of the son clave, counted in eighths from the first of two bars. */
export const CLAVE: Record<Clave, number[]> = { "2-3": [2, 4, 8, 11, 14], "3-2": [0, 3, 6, 10, 12] };

export type Read = {
  names: VoiceName[];
  voices: PVoice[];
  tones: (CellTone | null)[][];
  bars?: number[];
  allBars: number[][];
  onsets: number[];
  cols: number[][];
  /** every note sounding in a column, held ones included, from low to high */
  chords: SpelledPitch[][];
  /** the same, voice by voice: [voice][column] */
  lines: (SpelledPitch | null)[][];
};

export const vexSig = (m: Pick<Music, "sig">) => keyOf(m.sig ?? 0, "major").vex;

const READ = new WeakMap<Music, Read>();
export function readMusic(m: Music): Read {
  const old = READ.get(m);
  if (old) return old;
  const x = readExample({ ...m, meter: m.meter ?? m.meters?.[0], key: ["דו", "major"], label: "" });
  const { onsets, cols } = gridOf(x.voices, x.bars);
  const soundsAt = (v: number, c: number) => {
    let k = 0;
    while (k + 1 < cols[v].length && cols[v][k + 1] <= c) k += 1;
    return x.voices[v].notes[k];
  };
  const chords = onsets.map((_, c) =>
    x.voices
      .flatMap((_, v) => {
        const n = soundsAt(v, c);
        return n.p ? [n.p, ...(n.more ?? [])] : [];
      })
      .sort((p, q) => midiOf(p) - midiOf(q))
  );
  const lines = x.voices.map((_, v) => onsets.map((_, c) => soundsAt(v, c).p));
  const read: Read = { ...x, onsets, cols, chords, lines };
  READ.set(m, read);
  return read;
}

const LOUD: Record<string, number> = { ppp: 0.28, pp: 0.36, p: 0.48, mp: 0.62, mf: 0.76, f: 0.92, ff: 1 };

/** The sound of a passage. Thick chords are not louder than thin ones. */
export function seqOf(m: Music, only?: number): SeqEvent[] {
  const r = readMusic(m);
  const voices = only === undefined ? r.voices : [r.voices[only]];
  const thick = Math.max(1, ...r.chords.map((c) => c.length));
  const scale = Math.sqrt(voices.length) / Math.sqrt(Math.max(2, thick) * 0.8);
  const marks = m.dyn?.split(/\s+/).filter((t) => t !== "|");
  let now = 0.8;
  const level = r.onsets.map((_, c) => (now = LOUD[marks?.[c] ?? ""] ?? now));
  const at = (t: number) => {
    let c = 0;
    while (c + 1 < r.onsets.length && r.onsets[c + 1] <= t + 1e-6) c += 1;
    return level[c];
  };
  const strong = new Set(m.accents?.map((c) => r.onsets[c]));
  const push = (t: number) => (!m.accents ? 1 : strong.has(t) ? 1.3 : 0.7);
  const seq = passageSeq(voices, r.onsets).map((e): SeqEvent => (Array.isArray(e.midi) && !e.midi.length ? e : { ...e, vel: Math.min(1, (e.vel ?? 0.6) * scale * push(e.time) * (marks ? at(e.time) / 0.8 : 1)), ...(m.beat && { perc: true }) }));
  return m.swing || m.click || m.count || m.clave ? feel(seq, m, r) : seq;
}

/** Where a moment of even eighths falls when it swings. Triplets are left as they are. */
export function swung(t: number): number {
  const beat = Math.floor(t + 1e-6);
  const f = Math.round((t - beat) * 1000) / 1000;
  const LONG = 0.64;
  return beat + (f === 0.5 ? LONG : f === 0.25 ? LONG / 2 : f === 0.75 ? (1 + LONG) / 2 : f);
}

function feel(seq: SeqEvent[], m: Music, r: Read): SeqEvent[] {
  const bar = m.meter ? (m.meter[0] * 4) / m.meter[1] : 4;
  const total = Math.max(...r.voices.map((v) => v.notes.reduce((a, n) => a + n.dur, 0)));
  return groove(seq, { bar, total, lead: r.bars && r.bars[0] < bar ? bar - r.bars[0] : 0, swing: m.swing, click: m.click, count: m.count, clave: m.clave });
}

/** Long and short eighths, the foot on two and four, and a bar counted in. All in quarters;
 *  `lead` is what an upbeat leaves out of its bar. */
export function groove(seq: SeqEvent[], g: { bar: number; total: number; lead: number; swing?: boolean; click?: boolean; count?: boolean; clave?: Clave }): SeqEvent[] {
  const { bar, total, lead } = g;
  // the beats are counted from the barline, not from the upbeat
  const at = (t: number) => (g.swing ? swung(t + lead) : t + lead);
  const out = !g.swing ? seq : seq.map((e) => {
    const time = at(e.time) - at(0);
    // the short note is the one that speaks
    const lean = Array.isArray(e.midi) ? 1 : (e.time + lead) % 1 ? 1.08 : 0.94;
    return { ...e, time, dur: Math.max(0.1, at(e.time + e.dur) - at(0) - time), ...(e.vel !== undefined && { vel: Math.min(1, e.vel * lean) }) };
  });
  const tick = (time: number, vel: number): SeqEvent => ({ midi: 0, time, dur: 0.05, vel, perc: true });
  const foot = g.click ? Array.from({ length: Math.ceil(total + lead) }, (_, i) => i).filter((i) => (bar === 3 ? i % 3 > 0 : (i % bar) % 2 === 1) && i >= lead && i - lead < total).map((i) => tick(i - at(0), 0.34)) : [];
  if (g.clave) for (let two = 0; two < total + lead; two += 8) for (const x of CLAVE[g.clave]) { const time = two + x / 2 - lead; if (time >= -1e-6 && time < total - 1e-6) foot.push({ ...tick(time, 0.5), perc: "wood" }); }
  if (!g.count) return [...out, ...foot];
  // a whole bar, and then the beats that the upbeat leaves out of its own
  const from = bar + at(0);
  const count = Array.from({ length: Math.ceil(from - 1e-6) }, (_, i) => tick(i, i % bar ? 0.4 : 0.7));
  return [...count, ...[...out, ...foot].map((e) => ({ ...e, time: e.time + from }))];
}

/** A chord on its own: "C3 G3 E4", one column, split between the two staves at middle C. */
export function chordMusic(text: string | SpelledPitch[], sig = 0): Music {
  const names = typeof text === "string" ? text.split(/\s+/) : text.map((p) => `${"CDEFGAB"[p.letter]}${p.alter > 0 ? "#".repeat(p.alter) : "b".repeat(-p.alter)}${p.octave}`);
  const high = names.filter((n) => Number(n.slice(-1)) >= 4);
  const low = names.filter((n) => Number(n.slice(-1)) < 4);
  return { sig, ...(high.length && { s: `w ${high.join("+")}` }), ...(low.length && { b: `w ${low.join("+")}` }) };
}
