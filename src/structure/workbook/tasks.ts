/** The exercises of the structure book as data, and how their answers are found. No UI here. */

import type { VoiceName } from "../../engine/voiceLeading";
import type { EarItem, LabelItem, QuizItem, TcItem } from "../../twentieth/workbook/tasks";
import { Music, readMusic } from "../../twentieth/engine/music";
import { Need, Seed } from "../engine/grow";
import { LNote, Layered, ROLE_HE, Role, notesOf, plain, surfaceOf } from "../engine/layers";

type Named = { key?: string };
/** Touch the notes that are in a layer, or that do one thing. */
export type PeelItem = Layered & Named & { kind: "peel"; prompt: string; find: { deep: number } | { role: Role } | { notes: number[] }; voice?: VoiceName; /** notes that one may take or leave */ free?: number[]; why: string };
/** Say what every marked note does. */
export type NameItem = Layered & Named & { kind: "name"; prompt: string; voice?: VoiceName; at: number[]; palette?: Role[]; why: string };
/** Which skeleton is under this music? The right one comes from the music itself. */
export type SkelItem = Layered & Named & { kind: "skel"; prompt: string; /** the depth of the right answer */ depth?: number; not: Music[]; answer: number; /** the music is seen too */ seen?: true; why: string };
/** Grow a skeleton until it has what is asked. */
export type GrowItem = Named & { kind: "grow"; prompt: string; seed: Seed; need: Need; why: string };
/** A question about a picture of layers. */
export type ReadItem = Layered & Named & { kind: "read"; prompt: string; options: string[]; answer: number; depth?: number; /** without the printed music */ bare?: true; why: string };
export type OwnItem = PeelItem | NameItem | SkelItem | GrowItem | ReadItem;
export type StItem = TcItem | OwnItem;
export type StExercise = { id: string; title: string; instructions: string; items: StItem[] };
export type StWorkbook = { unit: number; title: string; lede: string; exercises: StExercise[] };

const OWN = new Set(["peel", "name", "skel", "grow", "read"]);
export const isOwn = (x: StItem): x is OwnItem => OWN.has(x.kind);

export const voiceOf = (it: PeelItem | NameItem): LNote[] => notesOf(it).filter((n) => n.voice === (it.voice ?? "s"));
/** The notes that answer, by their numbers in the voice. */
export function peelAnswer(it: PeelItem): number[] {
  const f = it.find;
  if ("notes" in f) return f.notes;
  return voiceOf(it).filter((n) => ("deep" in f ? n.lv <= f.deep : n.role === f.role)).map((n) => n.n);
}
/** The note of the voice that begins at a column, or is still sounding there. */
export const noteAtCol = (it: PeelItem, col: number): number | null => voiceOf(it).filter((n) => n.col <= col).pop()?.n ?? null;

/** short enough to stand above a note */
const short = (r: Role) => (r === "A" ? "קפיצה" : ROLE_HE[r]);
export function asLabel(it: NameItem): LabelItem {
  const notes = voiceOf(it).filter((n) => it.at.includes(n.n));
  const given = readMusic(it).onsets.map((_, c) => { const n = notes.find((m) => m.col === c); return n ? short(n.role!) : null; });
  const palette = it.palette ?? [...new Set(notes.map((n) => n.role!))];
  return { ...surfaceOf(it), kind: "label", key: it.key, prompt: it.prompt, ask: { given }, palette: palette.map(short), why: it.why };
}
const LETTERS = ["א", "ב", "ג", "ד"];
export function asChoice(it: SkelItem): EarItem | QuizItem {
  // the skeletons have no meter, even where the music has one
  const lone = (m: Music): Music => ({ sig: it.sig, bpm: 60, s: m.s, a: m.a, t: m.t, b: m.b, meter: undefined, rn: undefined });
  const right = lone(plain(it, it.depth ?? 0));
  const scores: Music[] = [...it.not.slice(0, it.answer).map(lone), right, ...it.not.slice(it.answer).map(lone)];
  const same = { prompt: it.prompt, options: scores.map((_, i) => LETTERS[i]), answer: it.answer, why: it.why, scores };
  const m = surfaceOf(it);
  return it.seen ? { kind: "quiz", key: it.key, music: m, ...same } : { ...m, kind: "ear", ...same };
}
