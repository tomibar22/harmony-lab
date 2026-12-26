/** The exercises of the rhythm book as data, and how their answers are found. No UI here.
 *  Passages of notes use the tasks of the third book; what is here is for strokes in time. */

import type { TcItem } from "../../twentieth/workbook/tasks";
import type { Session } from "../Drum";
import { Beat, Sign, figures, groupOf, hits, linesOf, readLine, signsOf, startsAt, timeOf, withSigns } from "../engine/line";
import { BeatRemark, BeatRule, BeatWant, checkBeat } from "../engine/rules";

/** Fill a grid until it does what is asked. The pattern here is a model solution. */
export type BuildItem = Beat & { kind: "build"; prompt: string; /** the groove that is changed */ from?: Beat; /** the grid one starts from, for the line that is written */ start: string; /** which of two hands is written */ hand?: 0 | 1; /** the model can be heard, and is to be written down */ hear?: true; /** these places cannot be changed */ lock?: number[]; /** high and low, by turns of the same touch */ low?: true; want: BeatWant[]; why: string };
/** Play along, and be weighed. */
export type DrumItem = Beat & { kind: "drum"; prompt: string; from?: Beat; session?: Session; why: string };
/** Heard, and not seen. */
export type WhichItem = Beat & { kind: "which"; prompt: string; from?: Beat; options: string[]; answer: number; /** the grooves of the answers, when each has one */ beats?: Beat[]; /** seen as well as heard */ shown?: true; why: string };
export type Spot =
  | { on: true } | { off: true }
  /** strokes that fall together with another layer, or that do not */
  | { meets: "time" | "pulse" | "left" } | { misses: "time" | "pulse" | "left" }
  /** where the ear begins to count: after the largest silence */
  | { starts: true }
  /** strokes in figures of so many */
  | { size: number }
  | { accents: true }
  | { cells: number[] };
/** Touch the strokes that answer. */
export type SpotItem = Beat & { kind: "spot"; prompt: string; find: Spot; why: string };
/** One stroke went astray: which, and what does it break. */
export type SlipItem = Beat & { kind: "slip"; prompt: string; want: BeatWant[]; plant: BeatRule | null; fix?: string | [string, string]; why: string };
/** A question about a groove that is seen and heard. */
export type AskItem = { kind: "ask"; prompt: string; options: string[]; answer: number; beat?: Beat; why: string };
export type OwnItem = BuildItem | DrumItem | WhichItem | SpotItem | SlipItem | AskItem;
export type RhItem = TcItem | OwnItem;
export type RhExercise = { id: string; title: string; instructions: string; items: RhItem[] };
export type RhWorkbook = { unit: number; title: string; lede: string; exercises: RhExercise[] };

const OWN = new Set(["build", "drum", "which", "spot", "slip", "ask"]);
export const isOwn = (x: RhItem): x is OwnItem => OWN.has(x.kind);

export const beatOf = (x: Beat): Beat => ({ play: x.play, ...(x.time !== undefined && { time: x.time }), ...(x.pulse !== undefined && { pulse: x.pulse }), ...(x.bar && { bar: x.bar }), ...(x.unit && { unit: x.unit }), ...(x.feel && { feel: x.feel }), ...(x.bpm && { bpm: x.bpm }), ...(x.bend && { bend: x.bend }) });

/* ---------------- building ---------------- */

/** The groove with another line in the hand that is written. */
export function withLine(it: BuildItem, text: string): Beat {
  const b = beatOf(it);
  return { ...b, play: typeof b.play === "string" ? text : it.hand ? [b.play[0], text] : [text, b.play[1]] };
}
export const checkBuild = (it: BuildItem, text: string): BeatRemark[] => checkBeat(withLine(it, text), it.want.map((w) => ({ line: it.hand ?? 0, ...w })));
export const modelOf = (it: BuildItem): string => linesOf(it)[it.hand ?? 0];
/** What a touch makes of a place. */
export function turned(it: BuildItem, text: string, cell: number): string {
  if (it.lock?.includes(cell)) return text;
  const next = (s: Sign): Sign => (it.low ? (s === "." ? "x" : s === "x" ? "o" : ".") : s === "." ? "x" : ".");
  return withSigns(text, signsOf(text).map((s, i) => (i === cell ? next(s) : s)));
}

/* ---------------- finding ---------------- */

export function spotAnswer(it: SpotItem): number[] {
  const text = linesOf(it)[0];
  const line = readLine(text);
  const h = hits(text);
  const f = it.find;
  if ("cells" in f) return f.cells;
  if ("on" in f) return h.filter((c) => groupOf(line, c).first === c);
  if ("off" in f) return h.filter((c) => groupOf(line, c).first !== c);
  if ("starts" in f) return startsAt(text);
  if ("size" in f) return figures(text).filter((x) => x.length === f.size).flat().sort((a, b) => a - b);
  if ("accents" in f) return line.strokes.filter((s) => s.sign === "X" || s.sign === "O").map((s) => s.cell);
  const other = "meets" in f ? f.meets : f.misses;
  const base = other === "left" ? linesOf(it)[1] : other === "time" ? it.time! : it.pulse || Array.from({ length: line.beats }, () => "x").join(" ");
  const there = readLine(base);
  const at = (c: number) => there.strokes.some((s) => Math.abs((timeOf(line, c) % there.beats) - s.t) < 1e-6);
  return h.filter((c) => at(c) === "meets" in f);
}

export const slipAnswer = (it: SlipItem): BeatRemark | null => (it.plant ? (checkBeat(it, it.want).find((r) => r.rule === it.plant) ?? null) : null);
export const slipOptions = (items: RhItem[]): (BeatRule | "none")[] => [...new Set(items.flatMap((i) => (i.kind === "slip" && i.plant ? [i.plant] : []))), "none"];
