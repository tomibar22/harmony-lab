/** Music and the skeleton under it.
 *
 *  A skeleton is written as a species exercise and can be judged as one. Here
 *  each of its notes is looked up in the music it was drawn from, so a page can
 *  point at it and a test can prove that nothing was invented. */

import { SpelledPitch, midiOf } from "../../workbook/pitch";
import { Part, Piece, PieceText, readPiece, tieAfter } from "./piece";

/** A skeleton (or any simpler version) of the music above it. */
export type Reduction = PieceText & {
  /** the voice of the music each voice was drawn from; its own number if omitted */
  of?: number[];
};

const near = (a: number, b: number) => Math.abs(a - b) < 1e-6;
const alike = (p: SpelledPitch, q: SpelledPitch) => p.letter === q.letter && p.alter === q.alter;
const onsetsOf = (part: Part): number[] => part.durs.reduce<number[]>((l, d) => [...l, l[l.length - 1] + d], [0]);

export const lengthOf = (piece: Piece): number => piece.parts[0].durs.reduce((a, b) => a + b, 0);

/** A chorale and its plain version keep the same time: each note is looked up under itself. */
const sameTime = (music: Piece, bones: Piece, of?: number[]) =>
  bones.parts.map((part, v) => {
    const source = music.parts[of?.[v] ?? v];
    const [at, from] = [onsetsOf(source), onsetsOf(part)];
    return part.notes.map((p, i) => {
      if (!p) return -1;
      const k = source.notes.findIndex((q, j) => q && at[j + 1] > from[i] + 1e-6 && at[j] < from[i + 1] - 1e-6 && alike(p, q) && midiOf(p) === midiOf(q));
      return k < 0 ? null : k;
    });
  });

/** For every note of the skeleton, the number of the note it stands for: the
 *  first one of its name in the same stretch of music, best in the same octave.
 *  null where there is none; -1 for a note that is only held on. */
export function linksOf(music: Piece, bones: Piece, of?: number[]): (number | null)[][] {
  if (bones.chorale) return sameTime(music, bones, of);
  const scale = (lengthOf(music) - (music.pickup ?? 0)) / lengthOf(bones);
  const shift = music.pickup ?? 0;
  return bones.parts.map((part, v) => {
    const source = music.parts[of?.[v] ?? v];
    const at = onsetsOf(source);
    const ties = tieAfter(part, bones.bar);
    const from = onsetsOf(part);
    let last = -1;
    return part.notes.map((p, i) => {
      if (!p || (i && ties[i - 1])) return -1;
      const bar = Math.floor(from[i] / bones.bar + 1e-6);
      const [lo, hi] = [bar * bones.bar * scale + shift - (bar ? 0 : shift), (bar + 1) * bones.bar * scale + shift];
      const here = source.notes.flatMap((q, k) => (q && k > last && at[k + 1] > lo + 1e-6 && at[k] < hi - 1e-6 && alike(p, q) ? [k] : []));
      const k = here.find((x) => midiOf(source.notes[x]!) === midiOf(p)) ?? here[0] ?? null;
      if (k !== null) last = k;
      return k;
    });
  });
}

/** Does a note of this name sound in the music while bar `bar` (from 0) of the skeleton lasts? */
export function soundsIn(music: Piece, bones: Piece, voice: number, bar: number, p: SpelledPitch): boolean {
  const scale = (lengthOf(music) - (music.pickup ?? 0)) / (bones.bars * bones.bar);
  const shift = music.pickup ?? 0;
  const source = music.parts[voice];
  const at = onsetsOf(source);
  const [lo, hi] = [bar * bones.bar * scale + (bar ? shift : 0), (bar + 1) * bones.bar * scale + shift];
  return source.notes.some((q, k) => q && at[k + 1] > lo + 1e-6 && at[k] < hi - 1e-6 && alike(p, q));
}

/** Notes of a plain chorale that do not sound in the music at their own moment. */
export const strangers = (music: Piece, bones: Piece, voice: number, of?: number[]): number[] =>
  sameTime(music, bones, of)[voice].flatMap((k, i) => (k === null ? [i] : []));

/** Notes of the music, voice by voice, that belong to the skeleton. */
export function boneNotes(music: PieceText, bones: Reduction): Set<number>[] {
  const m = readPiece(music);
  const out = m.parts.map(() => new Set<number>());
  linksOf(m, readPiece(bones), bones.of).forEach((l, v) => l.forEach((k) => k !== null && k >= 0 && out[bones.of?.[v] ?? v].add(k)));
  return out;
}

/** Notes that neither belong to the chord of their bar nor move by step: slips of the pen.
 *  `chords` gives the letters allowed in each bar, e.g. "GBD GBD CEG". */
export function strayNotes(music: Piece, chords: string, voices = music.parts.map((_, v) => v)): { voice: number; note: number }[] {
  const cells = chords.split(/\s+/).filter(Boolean);
  const unit = (lengthOf(music) - (music.pickup ?? 0)) / cells.length;
  return voices.flatMap((v) => {
    const part = music.parts[v];
    const at = onsetsOf(part);
    return part.notes.flatMap((p, i) => {
      if (!p) return [];
      const cell = cells[Math.max(0, Math.min(cells.length - 1, Math.floor((at[i] - (music.pickup ?? 0)) / unit + 1e-6)))];
      if (cell.includes("CDEFGAB"[p.letter])) return [];
      const step = (q: SpelledPitch | null | undefined) => !!q && Math.abs(q.octave * 7 + q.letter - p.octave * 7 - p.letter) <= 1 && !near(midiOf(p), midiOf(q));
      const held = part.ties?.[i] || part.ties?.[i - 1];
      return step(part.notes[i + 1]) || held ? [] : [{ voice: v, note: i }];
    });
  });
}
