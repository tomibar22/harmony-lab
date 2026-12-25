/** Exercises in two and three voices: reading and checking. No UI. */

import type { Clefs, PVoice } from "../../components/Passage";
import { gridOf } from "../../components/Passage";
import { RuleId } from "../../engine/voiceLeading";
import { vertical } from "../../engine/counterpoint";
import { note } from "../../workbook/notes";
import { SpelledPitch, degreePitch, diaOf, midiOf, nameHeOf } from "../../workbook/pitch";
import { echoOf, entries } from "../engine/imitation";
import { Part, Piece, PieceText, readPiece, tieAfter } from "../engine/piece";
import { agreeing, Analysis, Remark, Role, analyse, motionOf } from "../engine/species";
import { Reduction, boneNotes, soundsIn, strangers, strayNotes } from "../engine/surface";

/** What a writing task asks for beyond the rules: at least so many of each. */
export type Ask = Partial<Record<Exclude<Role, "free">, number>> & {
  /** one note for every bar of the first open voice, "-" for none: the skeleton that must stay */
  keep?: string[];
  /** two voices to be heard inside the one line that is written, and the letters
   *  of the chord in each equal stretch: every other note must belong, or move on by step */
  unfold?: { voices: string[]; chords: string };
  /** at least so many notes from outside the key */
  chromatic?: number;
  /** how the bass should close: on {1} from {5}, on {5}, or on {6} */
  cadence?: "full" | "half" | "deceptive";
  /** the bass moves by step at least so many times */
  flow?: number;
  /** names the first open voice must have in these bars (from 1), e.g. { 1: "E", 3: "C" } */
  must?: Record<number, string>;
  /** notes the bass must reach at given moments (in quarters), e.g. [[7, "D"]] under a fermata */
  goals?: [number, string][];
  /** the largest melodic step allowed, e.g. 3 for a third */
  narrow?: number;
  /** suspensions whose resolution is decorated (fifth species) */
  ornament?: number;
  /** the highest note of this voice, reached once */
  peak?: string;
  /** a climax in this half */
  half?: "first" | "second";
};

/** The music an exercise is drawn from, printed above it. Every note written
 *  under it must sound there, in the same stretch and in the voice named by `of`. */
export type Over = PieceText & { of?: number[]; caption?: string; under?: string };

export type WriteItem = PieceText & {
  over?: Over;
  /** something to look at above the page, without being held to it */
  show?: Over;
  kind: "write";
  prompt: string;
  /** which voices are to be written; the model stands in `voices` */
  open: number[];
  /** notes of the open voices printed in advance: hints[voice] = note numbers */
  hints?: Record<number, number[]>;
  /** a faulty voice to repair, standing on the page at first; needs hints */
  start?: Record<number, string>;
  /** the writer chooses the note values as well (fifth species) */
  rhythm?: true;
  ask?: Ask;
  remark?: string;
};

export type LabelAsk = "interval" | "role" | "motion" | "chord" | "function" | "harmony" | "tie" | "species" | "against" | "given";
export type LabelItem = PieceText & {
  kind: "label";
  prompt: string;
  ask: LabelAsk;
  /** the voice whose notes are labelled */
  voice: number;
  /** for "given": the label of every note of the voice, "-" for none, and the choices */
  answers?: string[];
  palette?: string[];
  /** notes labelled in advance, by number */
  fixed?: number[];
  why?: string;
};

export type TapAsk = "dissonant" | "suspension" | "resolution" | "preparation" | "passing" | "neighbour" | "perfect" | "peak" | "leap" | "incomplete" | "ornament" | "skeleton" | "echo";
export type TapItem = PieceText & {
  /** for "skeleton": what is left of this music once the ornaments are gone */
  bones?: Reduction;
  kind: "tap";
  prompt: string;
  /** the voice whose notes are tapped */
  voice: number;
  /** what to find; or the notes themselves, when the question is about meaning */
  ask: TapAsk | number[];
  why: string;
};

export type HuntItem = PieceText & { over?: Over; kind: "hunt"; plant: RuleId | null; fix?: string[]; why: string };

export type EarItem = PieceText & {
  kind: "ear";
  prompt: string;
  options: string[];
  answer: number;
  why: string;
  /** the one thing wrong with what is played */
  plant?: RuleId;
  /** whole passages to recognise: options are other versions of `voices` */
  scores?: string[][];
};

export type QuizItem = {
  kind: "quiz";
  prompt: string;
  options: string[];
  answer: number;
  why: string;
  /** notes painted in the score: [voice, note] */
  marks?: [number, number][];
  numbers?: boolean;
  piece?: PieceText;
  spans?: [number, number, string][];
  tags?: [number, string][];
  /** passages to choose from, one per option */
  scores?: PieceText[];
};

export type PieceItem = WriteItem | LabelItem | TapItem | HuntItem | EarItem | QuizItem;

/* ---------------- on the page ---------------- */

/** Which staff each voice stands on, and which way its stems go. */
export function layout(parts: Part[]): { staff: 0 | 1; stem?: 1 | -1 }[] {
  const mean = (p: Part) => {
    const l = p.notes.filter((x): x is SpelledPitch => !!x).map(diaOf);
    return l.length ? l.reduce((a, b) => a + b, 0) / l.length : 28;
  };
  const last = parts.length - 1;
  if (parts.length === 4) return [{ staff: 0, stem: 1 }, { staff: 0, stem: -1 }, { staff: 1, stem: 1 }, { staff: 1, stem: -1 }];
  const staff = parts.map((p, v): 0 | 1 => (v === 0 ? 0 : v === last ? 1 : mean(p) >= 26.5 ? 0 : 1));
  return staff.map((s, v) => {
    const mates = staff.flatMap((x, i) => (x === s ? [i] : []));
    return mates.length > 1 ? { staff: s, stem: mates[0] === v ? 1 : -1 } : { staff: s };
  });
}

/** For each staff the clef that needs the fewest ledger lines. */
export function clefsOf(parts: Part[], look = layout(parts)): Clefs {
  const cost = (staff: 0 | 1, low: number) =>
    parts.reduce((s, p, v) => s + (look[v].staff !== staff ? 0 : p.notes.reduce((n, x) => n + (x ? Math.floor(Math.max(0, low - diaOf(x), diaOf(x) - low - 8) / 2) : 0), 0)), 0);
  const upper = cost(0, 18) < cost(0, 30) ? "bass" : "treble";
  return [upper, upper === "bass" || cost(1, 18) <= cost(1, 30) ? "bass" : "treble"];
}

export function pieceVoices(piece: Piece, look = layout(piece.parts)): PVoice[] {
  return piece.parts.map((part, v) => {
    const ties = tieAfter(part, piece.bar);
    return { ...look[v], notes: part.notes.map((p, i) => ({ p, dur: part.durs[i], rest: part.rests[i], tie: ties[i] })) };
  });
}

export const barsOf = (piece: Piece): number[] => {
  const full = Array.from({ length: piece.bars }, () => piece.bar);
  if (piece.pickup) full.unshift(piece.pickup);
  const over = full.reduce((a, b) => a + b, 0) - piece.parts[0].durs.reduce((a, b) => a + b, 0);
  if (over > 1e-6) full[full.length - 1] -= over;
  return full;
};
export const meterOf = (piece: Piece): [number, number] => piece.meter ?? [piece.bar, 4];

/** Quarters a minute: whole notes alone go by faster than running quarters. */
export const bpmOf = (piece: Piece): number => {
  if (piece.bpm) return piece.bpm;
  const all = piece.parts.map((p) => p.sp);
  return all.includes("3") || all.includes("5") || all.includes("3t") ? 126 : all.includes("x") ? 92 : all.includes("2") || all.includes("4") ? 144 : 168;
};

const near = (a: number, b: number) => Math.abs(a - b) < 1e-6;

/** the note of each voice sounding at each column of the page: at[col][voice] */
export function soundingAt(piece: Piece): (number | null)[][] {
  const grid = gridOf(pieceVoices(piece), barsOf(piece));
  const starts = piece.parts.map((p) => p.durs.reduce<number[]>((l, d) => [...l, l[l.length - 1] + d], [0]));
  return grid.onsets.map((t) =>
    starts.map((l) => {
      for (let i = 0; i < l.length - 1; i++) if (l[i] <= t + 1e-6 && l[i + 1] > t + 1e-6) return i;
      return null;
    })
  );
}

const lowHigh = (a: SpelledPitch, b: SpelledPitch): [SpelledPitch, SpelledPitch] => (midiOf(a) <= midiOf(b) ? [a, b] : [b, a]);

/** Two voices: the interval at each column. */
export function intervalRow(piece: Piece): (string | null)[] {
  return soundingAt(piece).map(([i, j]) => {
    const [p, q] = [i === null ? null : piece.parts[0].notes[i], j === null ? null : piece.parts[1].notes[j]];
    let size = p && q ? Math.abs(vertical(...lowHigh(p, q)).size) : 0;
    // soprano and bass stand octaves apart: only the kind of interval matters
    while (piece.chorale && size > 10) size -= 7;
    return size ? String(size) : null;
  });
}

/** Two of the voices by themselves: their intervals, and the notes at which they clash. */
export function pairRow(piece: Piece, pair: [number, number]): { sizes: (string | null)[]; clash: Record<number, Set<number>> } {
  const at = soundingAt(piece);
  const cols = colsOf(piece);
  const clash: Record<number, Set<number>> = { [pair[0]]: new Set(), [pair[1]]: new Set() };
  const sizes = at.map((here, c) => {
    const struck = pair.filter((v) => here[v] !== null && cols[v][here[v]!] === c);
    const [p, q] = pair.map((v) => (here[v] === null ? null : piece.parts[v].notes[here[v]!]));
    if (!p || !q || !struck.length) return null;
    const all = here.flatMap((i, v) => (i === null || !piece.parts[v].notes[i] ? [] : [piece.parts[v].notes[i]!]));
    const low = all.reduce((m, x) => (midiOf(x) < midiOf(m) ? x : m));
    if (!agreeing(p, q, low)) pair.forEach((v) => piece.parts[v].sp !== "cf" && struck.includes(v) && clash[v].add(here[v]!));
    let size = Math.abs(vertical(...lowHigh(p, q)).size);
    while (size > 10) size -= 7;
    return String(size);
  });
  return { sizes, clash };
}

/** Three voices: the distances above the bass, like figures. */
export function figureRow(piece: Piece): (string[] | null)[] {
  return soundingAt(piece).map((at) => {
    const p = at.map((i, v) => (i === null ? null : piece.parts[v].notes[i])).filter((x): x is SpelledPitch => !!x);
    if (p.length < 2) return null;
    const [bass, ...rest] = p.sort((a, b) => midiOf(a) - midiOf(b));
    const size = (q: SpelledPitch) => {
      const s = vertical(bass, q).size;
      return s <= 9 ? s : ((s - 1) % 7) + 1 === 1 ? 8 : ((s - 1) % 7) + 1;
    };
    return rest.map(size).sort((a, b) => b - a).map(String);
  });
}

/** Columns in which a note of a voice begins. */
export const colsOf = (piece: Piece): number[][] => gridOf(pieceVoices(piece), barsOf(piece)).cols;
export const barAt = (piece: Piece, voice: number, i: number): number => {
  const t = piece.parts[voice].durs.slice(0, i).reduce((a, b) => a + b, 0);
  return Math.floor((t - (piece.pickup ?? 0)) / piece.bar + 1e-6) + 1;
};

/* ---------------- answers ---------------- */

export type Kind = "full53" | "full63" | "thin";

const MOTION_HE = { similar: "ישרה", parallel: "מקבילה", contrary: "נגדית", oblique: "אלכסונית" } as const;
export const ROLE_HE: Record<Role, string> = { free: "קונסוננס", passing: "עובר", neighbour: "שכן", double: "שכן כפול", cambiata: "קמביאטה", suspension: "השהיה" };

const FUNCTIONS_HE = ["עובר", "שכן", "דילוג ממלא", "חלוקה", "אוקטבה", "עיקוף"] as const;

/** Second species: what the note between two downbeats does for the line. */
export function functionOf(a: SpelledPitch, b: SpelledPitch, c: SpelledPitch): (typeof FUNCTIONS_HE)[number] {
  const [x, y] = [diaOf(b) - diaOf(a), diaOf(c) - diaOf(b)];
  const [m, n] = [Math.abs(x), Math.abs(y)];
  if (m === 7) return "אוקטבה";
  if (x * y > 0) return m === 1 && n === 1 ? "עובר" : m + n === 3 ? "דילוג ממלא" : "חלוקה";
  return m === 1 && n === 1 ? "שכן" : "עיקוף";
}

const HARMONY_HE = ["דיסוננס", "אותו אקורד", "אקורד אחר"] as const;

/** Do these letters fit into one triad? */
const oneTriad = (letters: Set<number>): boolean => [...letters].some((r) => [...letters].every((x) => [0, 2, 4].includes((x - r + 7) % 7)));

const SPECIES_HE = ["שני", "שלישי", "רביעי", "מעורב"] as const;

/** Which species the bar beginning with this note borrows from. */
function speciesOf(part: Part, i: number, bar: number, tied: boolean): (typeof SPECIES_HE)[number] {
  const durs: number[] = [];
  for (let k = i, t = 0; t < bar - 1e-6 && k < part.durs.length; t += part.durs[k++]) durs.push(part.durs[k]);
  const shape = durs.join();
  return shape === "2,2" ? (tied ? "רביעי" : "שני") : shape === "1,1,1,1" && !tied ? "שלישי" : "מעורב";
}

const CONSONANT_HE = "קונסוננטית";

/** A tied note: which suspension it is, counted from the voice it leans on. */
function tieName(piece: Piece, voice: number, i: number, role: Role, at: (number | null)[], next: (number | null)[]): string {
  if (role !== "suspension") return CONSONANT_HE;
  const [p, q] = [piece.parts[voice].notes[i]!, piece.parts[voice].notes[i + 1]!];
  const last = piece.parts.length - 1;
  const size = (v: number, x: SpelledPitch, col: (number | null)[]) => {
    const y = piece.parts[v].notes[col[v]!];
    return y ? vertical(...lowHigh(x, y)).size : 1;
  };
  const clash = (v: number) => [2, 4, 7].includes(((size(v, p, at) - 1) % 7) + 1);
  const others = piece.parts.map((_, v) => v).filter((v) => v !== voice);
  const from = voice !== last && clash(last) ? last : (others.find(clash) ?? others[0]);
  let [a, b] = [size(from, p, at), size(from, q, next)];
  while (a > 9) [a, b] = [a - 7, b - 7];
  return `${a}–${b}`;
}

/** The right label under each note of the voice; null where nothing is asked. */
export function labelAnswer(item: LabelItem): (string | null)[] {
  const piece = readPiece(item);
  const at = soundingAt(piece);
  const cols = colsOf(piece)[item.voice];
  const notes = piece.parts[item.voice].notes;
  const ties = tieAfter(piece.parts[item.voice], piece.bar);
  const roles = item.ask === "role" || item.ask === "harmony" || item.ask === "tie" ? analyse(piece).roles[item.voice] : [];
  return notes.map((p, i) => {
    if (!p) return null;
    const c = cols[i];
    if (item.ask === "given") return item.answers![i] === "-" ? null : item.answers![i];
    if (item.ask === "interval") return intervalRow(piece)[c];
    if (item.ask === "role") return roles[i] === "free" ? null : ROLE_HE[roles[i]!]; // only dissonances need explaining
    if (item.ask === "chord") {
      const figs = figureRow(piece)[c];
      const s = figs && new Set(figs);
      return s?.has("5") && s.has("3") ? "5/3" : s?.has("6") && s.has("3") ? "6/3" : "חסר";
    }
    if (item.ask === "species") {
      const b = barAt(piece, item.voice, i);
      const first = b > 1 && b < piece.bars && barAt(piece, item.voice, i - 1) < b;
      return first ? speciesOf(piece.parts[item.voice], i, piece.bar, ties[i - 1]) : null;
    }
    if (item.ask === "against") {
      const sounding = at[c].map((n, v) => (n === null ? null : piece.parts[v].notes[n]));
      const low = sounding.filter((x): x is SpelledPitch => !!x).reduce((m, x) => (midiOf(x) < midiOf(m) ? x : m));
      const hit = sounding.flatMap((q, v) => (q && v !== item.voice && !agreeing(p, q, low) ? [piece.parts[v].sp === "cf"] : []));
      return !hit.length ? null : hit.length > 1 ? AGAINST_HE[2] : hit[0] ? AGAINST_HE[0] : AGAINST_HE[1];
    }
    if (item.ask === "tie") return i && ties[i - 1] ? tieName(piece, item.voice, i, roles[i]!, at[c], at[cols[i + 1]] ?? at[c]) : null;
    if (item.ask === "function") {
      const t = piece.parts[item.voice].durs.slice(0, i).reduce((a, b) => a + b, 0) % piece.bar;
      return t > 0 && notes[i - 1] && notes[i + 1] ? functionOf(notes[i - 1]!, p, notes[i + 1]!) : null;
    }
    if (item.ask === "harmony") {
      const t = piece.parts[item.voice].durs.slice(0, i).reduce((a, b) => a + b, 0) % piece.bar;
      if (!t || !notes[i - 1]) return null;
      if (roles[i] !== "free") return "דיסוננס";
      const both = [cols[i - 1], c].flatMap((k) => at[k].flatMap((n, v) => (n === null ? [] : [piece.parts[v].notes[n]!.letter])));
      return oneTriad(new Set(both)) ? "אותו אקורד" : "אקורד אחר";
    }
    const other = item.voice === 0 ? piece.parts.length - 1 : 0;
    if (!i || !notes[i - 1]) return null;
    const [a, b] = [piece.parts[other].notes[at[cols[i - 1]][other]!], piece.parts[other].notes[at[c][other]!]];
    return a && b ? MOTION_HE[motionOf(notes[i - 1]!, p, a, b)] : null;
  });
}

/** Whom a note clashes with, in combined species over a cantus in the bass. */
export const AGAINST_HE = ["הבס", "השני", "שניהם"];

export function labelPalette(item: LabelItem): string[] {
  if (item.ask === "given") return item.palette!;
  if (item.ask === "motion") return Object.values(MOTION_HE);
  if (item.ask === "chord") return ["5/3", "6/3", "חסר"];
  if (item.ask === "harmony") return [...HARMONY_HE];
  if (item.ask === "species") return [...SPECIES_HE];
  if (item.ask === "against") return [...AGAINST_HE];
  if (item.ask === "function") return [...FUNCTIONS_HE];
  const used = new Set(labelAnswer(item).filter((x): x is string => !!x));
  if (item.ask === "tie") {
    const low = item.voice === readPiece(item).parts.length - 1;
    return [...(low ? ["2–3", "9–10", "4–5"] : ["7–6", "4–3", "9–8"]), CONSONANT_HE].filter((x) => used.has(x) || x !== "4–5").concat([...used].filter((x) => !["2–3", "9–10", "4–5", "7–6", "4–3", "9–8", CONSONANT_HE].includes(x)));
  }
  if (item.ask === "role") return Object.values(ROLE_HE).filter((x) => used.has(x) || x === ROLE_HE.passing || x === ROLE_HE.neighbour);
  const n = [...used].map(Number);
  return Array.from({ length: Math.max(...n) - Math.min(...n) + 1 }, (_, i) => String(Math.min(...n) + i));
}

/** Where a suspension comes to rest: a step lower, on the second half of the bar. */
function resolutionOf(piece: Piece, voice: number, i: number): number {
  const { notes, durs } = piece.parts[voice];
  let t = durs[i];
  let k = i + 1;
  while (k < notes.length - 1 && t < piece.bar / 2 - 1e-6) t += durs[k++];
  return k;
}

/** Numbers of the notes a tapping task looks for. */
export function tapAnswer(item: TapItem): number[] {
  if (Array.isArray(item.ask)) return item.ask;
  const { ask, voice } = item;
  const piece = readPiece(item);
  const { roles } = analyse(piece);
  const notes = piece.parts[voice].notes;
  const own = roles[voice];
  const ties = tieAfter(piece.parts[voice], piece.bar);
  const cols = colsOf(piece)[voice];
  const all = notes.flatMap((p, i) => (p ? [i] : []));
  const top = Math.max(...all.map((i) => midiOf(notes[i]!)));
  switch (ask) {
    case "skeleton": return [...boneNotes(item, item.bones!)[voice]].sort((a, b) => a - b);
    case "dissonant": return all.filter((i) => own[i] !== "free");
    case "ornament": return all.filter((i) => own[i] !== "free" && own[i] !== "suspension");
    case "suspension": return all.filter((i) => own[i] === "suspension");
    case "resolution": return all.filter((i) => own[i] === "suspension").map((i) => resolutionOf(piece, voice, i));
    case "echo": {
      // the notes of this voice that repeat the one before it
      const pair = entries(piece);
      const e = pair && echoOf(piece, { voice: pair[0] }, { voice: pair[1] });
      return e && pair![1] === voice ? e.answer.slice(0, e.count).map((n) => n.i) : [];
    }
    case "preparation": return all.filter((i) => own[i + 1] === "suspension" && ties[i]);
    case "passing": return all.filter((i) => own[i] === "passing");
    case "neighbour": return all.filter((i) => own[i] === "neighbour");
    case "perfect": {
      const row = intervalRow(piece);
      return all.filter((i) => ["1", "5", "8", "12", "15"].includes(row[cols[i]] ?? ""));
    }
    case "peak": return all.filter((i) => midiOf(notes[i]!) === top);
    case "leap": return all.filter((i) => notes[i - 1] && Math.abs(diaOf(notes[i]!) - diaOf(notes[i - 1]!)) >= 2);
    case "incomplete": {
      const figs = figureRow(piece);
      return all.filter((i) => !(figs[cols[i]]?.includes("3") && (figs[cols[i]]!.includes("5") || figs[cols[i]]!.includes("6"))));
    }
  }
}

/** Another note that says the same thing: the same name in the same bar as an answer. */
export function sameAnswer(item: TapItem, i: number): number {
  const answer = tapAnswer(item);
  if (answer.includes(i)) return i;
  const piece = readPiece(item);
  // the second half of a tied note is still the same note
  if (item.ask === "echo") return tieAfter(piece.parts[item.voice], piece.bar)[i - 1] && answer.includes(i - 1) ? i - 1 : i;
  if (item.ask !== "skeleton") return i;
  const l = piece.parts[item.voice].notes;
  return answer.find((k) => l[k]!.letter === l[i]?.letter && l[k]!.alter === l[i]?.alter && barAt(piece, item.voice, k) === barAt(piece, item.voice, i)) ?? i;
}

/** The rules, and then what this exercise asked for. */
export function checkWriting(item: PieceText & { ask?: Ask; open?: number[]; over?: Over }, piece: Piece = readPiece(item)): Remark[] {
  const { roles, remarks } = analyse(piece);
  const ask = item.ask ?? {};
  const open = item.open ?? [];
  const add = (message: string) => remarks.unshift({ rule: "task", severity: "error", chordIndex: -1, voices: [], at: [], message });
  const ROLE_MANY: Record<string, string> = { passing: "צלילים עוברים", neighbour: "שכנים", double: "שכן כפול", cambiata: "קמביאטה", suspension: "השהיות דיסוננטיות" };
  for (const r of ["suspension", "cambiata", "double", "neighbour", "passing"] as const) {
    const need = ask[r];
    if (!need) continue;
    // the double neighbour counts once, though two notes may clash
    const got = r === "double" ? new Set(open.flatMap((v) => roles[v].flatMap((x, i) => (x === r ? [barAt(piece, v, i)] : [])))).size : open.reduce((s, v) => s + roles[v].filter((x) => x === r).length, 0);
    if (got < need) add(need === 1 ? `התרגיל מבקש לפחות ${r === "passing" ? "צליל עובר דיסוננטי אחד" : r === "neighbour" ? "שכן דיסוננטי אחד" : r === "suspension" ? "השהיה דיסוננטית אחת" : ROLE_MANY[r]}` : `התרגיל מבקש לפחות ${need} ${ROLE_MANY[r]}, ויש כאן ${got || "אפס"}`);
  }
  if (ask.chromatic) {
    const scale = [1, 2, 3, 4, 5, 6, 7].map((d) => degreePitch(piece.key, d, 4, "natural"));
    const got = open.reduce((s, v) => s + piece.parts[v].notes.filter((p) => p && !scale.some((q) => q.letter === p.letter && q.alter === p.alter)).length, 0);
    if (got < ask.chromatic) add(ask.chromatic === 1 ? "התרגיל מבקש לפחות צליל כרומטי אחד" : `התרגיל מבקש לפחות ${ask.chromatic} צלילים כרומטיים, ויש כאן ${got || "אפס"}`);
  }
  if (item.over) {
    const music = readPiece(item.over);
    for (const v of item.open ?? piece.parts.map((_, k) => k))
      piece.parts[v].notes.forEach((p, i) => {
        if (p && (piece.chorale ? strangers(music, piece, v, item.over!.of).includes(i) : !soundsIn(music, piece, item.over!.of?.[v] ?? v, barAt(piece, v, i) - 1, p)))
          remarks.unshift({ rule: "stranger", severity: "error", chordIndex: colsOf(piece)[v][i], voices: [], at: [{ voice: v, note: i }], message: `${nameHeOf(p)} לא נשמע בקטע במקום הזה` });
      });
  }
  if (ask.keep) {
    const v = open[0];
    const bad = ask.keep.flatMap((name, b) => {
      if (name === "-") return [];
      const want = note(name);
      const here = piece.parts[v].notes.flatMap((p, i) => (p && barAt(piece, v, i) === b + 1 ? [{ p, i }] : []));
      return here.some(({ p }) => midiOf(p) === midiOf(want)) ? [] : [{ at: here.map(({ i }) => ({ voice: v, note: i })), want, b }];
    });
    for (const { at, want } of bad.reverse()) remarks.unshift({ rule: "skeleton", severity: "error", chordIndex: colsOf(piece)[v][at[0].note], voices: [], at, message: `צליל השלד ${nameHeOf(want)} נעלם מהתיבה` });
  }
  if (ask.unfold) {
    const v = open[0];
    const cols = colsOf(piece)[v];
    const inner = ask.unfold.voices.map((t) => readPiece({ key: item.key, voices: [t] }).parts[0]);
    strayNotes(piece, ask.unfold.chords, [v]).forEach(({ note: i }) =>
      remarks.unshift({ rule: "dissonance", severity: "error", chordIndex: cols[i], voices: [], at: [{ voice: v, note: i }], message: `${nameHeOf(piece.parts[v].notes[i]!)} לא שייך לאקורד, וצריך להמשיך ממנו בצעד` })
    );
    inner.forEach((p, k) => {
      let from = 0;
      p.notes.forEach((want, i) => {
        const to = from + p.durs[i];
        let t = 0;
        const here = piece.parts[v].notes.flatMap((q, j) => {
          const at = t;
          t += piece.parts[v].durs[j];
          return q && at >= from - 1e-6 && at < to - 1e-6 ? [{ q, j }] : [];
        });
        if (want && here.length && !here.some(({ q }) => midiOf(q) === midiOf(want)))
          remarks.unshift({ rule: "skeleton", severity: "error", chordIndex: cols[here[0].j], voices: [], at: here.map(({ j }) => ({ voice: v, note: j })), message: `חסר כאן ${nameHeOf(want)} מהקול ${k ? "התחתון" : "העליון"}` });
        from = to;
      });
    });
  }
  if (ask.must) {
    const v = open[0];
    const l = piece.parts[v].notes;
    for (const [b, name] of Object.entries(ask.must).reverse()) {
      const i = l.findIndex((p, k) => p && barAt(piece, v, k) === Number(b));
      const want = note(`${name}4`);
      if (i >= 0 && !(l[i]!.letter === want.letter && l[i]!.alter === want.alter))
        remarks.unshift({ rule: "task", severity: "error", chordIndex: colsOf(piece)[v][i], voices: [], at: [{ voice: v, note: i }], message: `כאן צריך לעמוד ${nameHeOf(want)}` });
    }
  }
  for (const [t, name] of [...(ask.goals ?? [])].reverse()) {
    const v = piece.parts.length - 1;
    const c = gridOf(pieceVoices(piece), barsOf(piece)).onsets.findIndex((o) => near(o, t));
    const i = soundingAt(piece)[c]?.[v] ?? -1;
    const p = piece.parts[v].notes[i];
    const want = note(`${name}4`);
    if (p && !(p.letter === want.letter && p.alter === want.alter))
      remarks.unshift({ rule: "task", severity: "error", chordIndex: c, voices: [], at: [{ voice: v, note: i }], message: `היעד כאן הוא ${nameHeOf(want)}` });
  }
  if (ask.cadence || ask.flow) {
    const v = piece.parts.length - 1;
    const l = piece.parts[v].notes.flatMap((p, i) => (p ? [{ p, i }] : []));
    const deg = (p: SpelledPitch) => [1, 2, 3, 4, 5, 6, 7].find((d) => { const q = degreePitch(piece.key, d, 4, "natural"); return q.letter === p.letter && q.alter === p.alter; });
    const [x, y] = l.slice(-2);
    const want = { full: [5, 1], half: [null, 5], deceptive: [5, 6] }[ask.cadence ?? "full"];
    if (ask.cadence && ((want[0] && deg(x.p) !== want[0]) || deg(y.p) !== want[1]))
      remarks.unshift({ rule: "task", severity: "error", chordIndex: colsOf(piece)[v][y.i], voices: [], at: [{ voice: v, note: y.i }], message: { full: "הפרזה צריכה להסתיים ב־{5-1} בבס", half: "הפרזה צריכה להיעצר על {5} בבס", deceptive: "הפרזה צריכה להסתיים ב־{5-6} בבס" }[ask.cadence] });
    const steps = l.filter(({ p }, k) => k && Math.abs(diaOf(p) - diaOf(l[k - 1].p)) === 1).length;
    if (ask.flow && steps < ask.flow) add(`הבס קופץ יותר מדי. צריך לפחות ${ask.flow} צעדים, ויש כאן ${steps || "אפס"}`);
  }
  if (ask.narrow) {
    const v = open[0];
    const l = piece.parts[v].notes;
    for (let i = l.length - 1; i > 0; i--)
      if (l[i] && l[i - 1] && Math.abs(diaOf(l[i]!) - diaOf(l[i - 1]!)) >= ask.narrow)
        remarks.unshift({ rule: "leaps", severity: "error", chordIndex: colsOf(piece)[v][i], voices: [], at: [{ voice: v, note: i - 1 }, { voice: v, note: i }], message: "הקו קופץ. אותו צליל נמצא קרוב יותר באוקטבה אחרת" });
  }
  if (ask.ornament) {
    const got = open.reduce((n, v) => n + roles[v].filter((x, i) => x === "suspension" && piece.parts[v].durs[i] < 2).length, 0);
    if (got < ask.ornament) add(ask.ornament === 1 ? "התרגיל מבקש לפחות השהיה אחת עם פתרון מעוטר" : `התרגיל מבקש לפחות ${ask.ornament} השהיות עם פתרון מעוטר, ויש כאן ${got || "אפס"}`);
  }
  if (ask.half) {
    const l = piece.parts[open[0]].notes;
    const top = Math.max(...l.map((p) => (p ? midiOf(p) : 0)));
    const at = l.findIndex((p) => p && midiOf(p) === top);
    const early = (barAt(piece, open[0], at) - 1) / (piece.bars - 1) <= 0.5;
    if (early !== (ask.half === "first")) add(ask.half === "first" ? "השיא צריך להיות בחצי הראשון" : "השיא צריך להיות בחצי השני");
  }
  return remarks;
}

/** The page as the student first sees it. */
export function startPiece(item: WriteItem): Piece {
  const model = readPiece(item);
  const begun = item.start ? readPiece({ ...item, voices: item.voices.map((v, i) => item.start![i] ?? v) }) : null;
  return {
    ...model,
    parts: model.parts.map((part, v) => {
      if (!item.open.includes(v)) return part;
      if (begun) return begun.parts[v];
      if (item.rhythm) {
        // halves everywhere, until the writer decides otherwise
        const notes: Part = { sp: part.sp, notes: [], durs: [], rests: [] };
        for (let b = 0; b < model.bars; b++) {
          const final = model.ends && b === model.bars - 1;
          for (const d of final ? [model.bar] : [2, 2]) {
            notes.rests.push(model.starts && b === 0 && notes.notes.length === 0 && part.rests[0]);
            notes.notes.push(null);
            notes.durs.push(d);
          }
        }
        return notes;
      }
      return { ...part, notes: part.notes.map((p, i) => (item.hints?.[v]?.includes(i) ? p : null)) };
    }),
  };
}

export const isPrinted = (item: WriteItem, v: number, i: number): boolean => !item.open.includes(v) || (item.hints?.[v]?.includes(i) ?? false);

/** Another rhythm for one bar: a note stays where it still has a place. */
export function setBarRhythm(piece: Piece, v: number, bar: number, durs: number[]): Piece {
  const part = piece.parts[v];
  const next: Part = { sp: part.sp, notes: [], durs: [], rests: [] };
  const late = piece.starts && bar === 0 && part.rests[0];
  let t = 0;
  let done = false;
  const old = part.notes.map((p, i) => {
    const x = { p, rest: part.rests[i], dur: part.durs[i], t };
    t += part.durs[i];
    return x;
  });
  const [from, to] = [bar * piece.bar, (bar + 1) * piece.bar];
  for (const x of old) {
    if (x.t < from - 1e-6 || x.t >= to - 1e-6) {
      next.notes.push(x.p);
      next.durs.push(x.dur);
      next.rests.push(x.rest);
      continue;
    }
    if (done) continue;
    done = true;
    let at = from;
    durs.forEach((d, k) => {
      const was = old.find((y) => near(y.t, at));
      next.notes.push(was && !was.rest ? was.p : null);
      next.durs.push(d);
      next.rests.push(late && k === 0);
      at += d;
    });
    if (late) next.notes[next.notes.length - durs.length] = null;
  }
  return { ...piece, parts: piece.parts.map((p, i) => (i === v ? next : p)) };
}

/** Note values offered for a bar of florid counterpoint. */
export const BAR_SHAPES: number[][] = [[2, 2], [2, 1, 1], [1, 1, 2], [1, 1, 1, 1], [2, 1, 0.5, 0.5], [1, 0.5, 0.5, 2], [1, 0.5, 0.5, 1, 1], [1, 1, 1, 0.5, 0.5]];
/** When another florid voice keeps the beat, a note may last longer. */
export const shapesOf = (piece: Piece): number[][] => (piece.parts.filter((p) => p.sp === "5").length > 1 ? [...BAR_SHAPES, [3, 1], [3, 0.5, 0.5]] : BAR_SHAPES);
export const FIRST_SHAPES: number[][] = [[2, 2], [2, 1, 1], [1, 1, 1, 1]];

export type { Analysis, Remark };
