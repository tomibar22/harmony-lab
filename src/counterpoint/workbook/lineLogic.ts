/** Single-line exercises of the counterpoint book: reading and checking. No UI. */

import { Violation } from "../../engine/voiceLeading";
import { line as notesOf, note } from "../../workbook/notes";
import { Key, Mode, SpelledPitch, findKey, midiOf, nameHeOf } from "../../workbook/pitch";
import { OpenItem } from "../../workbook/tasks";
import type { PieceItem } from "./pieceLogic";
import { LineRemark, checkCantus, leapsOf, movesOf, peaksOf, turnsOf } from "../engine/melody";

export type Line = {
  key: [string, Mode];
  line: string;
  /** written on the bass staff */
  low?: boolean;
};

/** What a writing task asks for beyond the rules of the line itself. */
export type Want = {
  /** this very note is the climax */
  peak?: string;
  /** the climax falls in this half of the line */
  half?: "first" | "second";
  /** how the last note is reached: down from {2} or up from {7} */
  end?: 2 | 7;
};

export type LineWriteItem = Line & {
  kind: "line-write";
  prompt: string;
  /** notes printed in advance; when given, the length is fixed */
  hints?: number[];
  /** a faulty line to repair: what stands on the page at first */
  start?: string;
  /** shortest and longest line accepted */
  len?: [number, number];
  want?: Want;
  remark?: string;
};

export type LineHuntItem = Line & {
  kind: "line-hunt";
  plant: Violation["rule"] | null;
  fix?: string;
  why: string;
};

export type LineMarkItem = Line & { kind: "line-mark"; ask: "peak" | "leaps" | "turns"; prompt: string; why: string };

export type LineEarItem = Line & {
  kind: "line-ear";
  prompt: string;
  /** the one thing wrong with what is played, when that is the question */
  plant?: Violation["rule"];
  /** answers in words, or whole lines to recognise on the page */
  options: string[];
  scores?: boolean;
  answer: number;
  why: string;
};

export type LineItem = LineWriteItem | LineHuntItem | LineMarkItem | LineEarItem;
export type CpItem = LineItem | PieceItem | OpenItem;
export type CpExercise = { id: string; title: string; instructions: string; items: CpItem[] };
export type CpWorkbook = { unit: number; title: string; lede: string; exercises: CpExercise[] };

export const readLine = (l: Line): { key: Key; notes: SpelledPitch[] } => ({ key: findKey(...l.key), notes: notesOf(l.line) });

/** The rules of the line, and then what this exercise asked for. */
export function checkLine(item: Line & { want?: Want }, notes: SpelledPitch[] = readLine(item).notes): LineRemark[] {
  const { key } = readLine(item);
  const out = checkCantus(key, notes);
  const want = item.want ?? {};
  const ask = (at: number[], message: string) =>
    out.unshift({ rule: "task", severity: "error", chordIndex: at.length ? at[at.length - 1] : -1, voices: ["s"], notes: at, message });
  const peak = peaksOf(notes)[0];
  if (want.end) {
    const up = movesOf(notes)[notes.length - 2] > 0;
    if (up !== (want.end === 7)) ask([notes.length - 2], want.end === 7 ? "כאן ביקשנו סיום מלמטה, דרך {7}" : "כאן ביקשנו סיום מלמעלה, דרך {2}");
  }
  // a climax on the very middle note belongs to both halves
  const middle = (notes.length - 1) / 2;
  if (want.half && (want.half === "first" ? peak > middle : peak < middle))
    ask([peak], want.half === "first" ? "השיא צריך להיות בחצי הראשון של הקו" : "השיא צריך להיות בחצי השני של הקו");
  if (want.peak && midiOf(note(want.peak)) !== midiOf(notes[peak])) ask([peak], `ביקשנו שיא על ${nameHeOf(note(want.peak))}`);
  return out;
}

/** The notes a reading task expects to be tapped. */
export function markAnswer(item: LineMarkItem): number[] {
  const { notes } = readLine(item);
  if (item.ask === "peak") return peaksOf(notes);
  if (item.ask === "leaps") return leapsOf(notes);
  return turnsOf(notes).slice(1, -1);
}

export const startLine = (item: LineWriteItem): (SpelledPitch | null)[] => {
  const model = readLine(item).notes;
  if (item.start) return notesOf(item.start);
  return model.map((p, i) => (item.hints?.includes(i) ? p : null));
};
