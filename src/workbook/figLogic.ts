/** Figuration exercises: reading, checking, engraving data. No UI. */

import { PVoice, gridOf } from "../components/Passage";
import { FigureKind, Surface, checkFiguration, figuresOf } from "../engine/figuration";
import { rulesFor } from "../engine/tonal";
import { VOICES, Violation } from "../engine/voiceLeading";
import { line as notesOf } from "./notes";
import { gridFromChords, rhythm, satbVoices } from "./passage";
import { SpelledPitch, midiOf } from "./pitch";
import { Fig, FigHuntItem, FigLabelItem, FigWriteItem, Passage4, checkPassage, readMusic } from "./tasks";

export type FigPassage = Passage4 & {
  /** row of the decorated voice */
  row: number;
  line: SpelledPitch[];
  durs: number[];
  ties: boolean[];
  /** harmony of each note, and first note of each harmony */
  span: number[];
  first: number[];
};

export function readFig(f: Fig): FigPassage {
  const m = readMusic(f);
  const v = rhythm(f.values);
  const line = notesOf(f.line);
  if (v.durs.length !== line.length) throw new Error(`${line.length} notes for ${v.durs.length} values (${f.line})`);
  if (v.bars.join() !== m.rhythm.bars.join()) throw new Error(`the decorated voice has other bars (${f.values})`);
  const onsets = (durs: number[]) => durs.map((_, i) => durs.slice(0, i).reduce((s, d) => s + d, 0));
  const [slow, fast] = [onsets(m.rhythm.durs), onsets(v.durs)];
  const near = (a: number, b: number) => Math.abs(a - b) < 1e-6;
  const first = slow.map((t) => fast.findIndex((u) => near(t, u)));
  if (first.includes(-1)) throw new Error(`a chord enters in the middle of a note (${f.values})`);
  const span = fast.map((t) => slow.filter((u) => u < t + 1e-6).length - 1);
  return { ...m, row: VOICES.indexOf(f.voice), line, durs: v.durs, ties: v.ties, span, first };
}

const heldOver = (ties: boolean[], line: (SpelledPitch | null)[], k: number) =>
  ties[k] && !!line[k] && !!line[k + 1] && midiOf(line[k]!) === midiOf(line[k + 1]!);

/** The passage as it sounds; without a line, the bare skeleton. */
export function figVoices(m: FigPassage, line?: (SpelledPitch | null)[]): PVoice[] {
  const bare = satbVoices(gridFromChords(m.chords), m.rhythm.durs);
  if (!line) return bare;
  return bare.map((v, i) =>
    i === m.row ? { ...v, notes: line.map((p, k) => ({ p, dur: m.durs[k], tie: heldOver(m.ties, line, k) })) } : v
  );
}

/** One column per note of the decorated voice: it never moves slower than the chords. */
export const figOnsets = (m: FigPassage) => gridOf(figVoices(m, m.line)).onsets;

/** Something per chord, spread over the columns. */
export const perColumn = <T,>(m: FigPassage, xs: T[]): (T | null)[] =>
  m.line.map((_, k) => (m.first.includes(k) ? xs[m.span[k]] : null));

const surface = (f: Fig, m: FigPassage, line: SpelledPitch[]): Surface => ({
  key: m.key,
  specs: m.specs,
  chords: m.chords,
  voice: f.voice,
  line,
  span: m.span,
  ties: m.ties,
});

export const figKinds = (f: Fig, line?: SpelledPitch[]): (FigureKind | null)[] => {
  const m = readFig(f);
  return f.pedal ? m.line.map(() => null) : figuresOf(surface(f, m, line ?? m.line));
};

export function checkFig(f: Fig, unit: number, line?: SpelledPitch[]): Violation[] {
  const m = readFig(f);
  // a pedal is a layer of its own: only the four voices above and beside it are judged
  if (f.pedal) return checkPassage(f, unit);
  return checkFiguration(surface(f, m, line ?? m.line), {
    rules: rulesFor(unit, f.rules),
    sequence: f.sequence,
    closes: !f.open,
  });
}

/* ================= names ================= */

export const KIND_HE: Record<FigureKind, string> = {
  chord: "צליל אקורד",
  skip: "דילוג אקורדי",
  passing: "צליל עובר",
  neighbor: "צליל שכן",
  appoggiatura: "אפוג'טורה",
  escape: "צליל בורח",
  suspension: "השהיה",
  retardation: "השהיה עולה",
  anticipation: "אנטיציפציה",
};
/** The same, short enough to stand over a note. */
export const KIND_SHORT: Record<FigureKind, string> = {
  chord: "",
  skip: "דילוג",
  passing: "עובר",
  neighbor: "שכן",
  appoggiatura: "אפוג'",
  escape: "בורח",
  suspension: "השהיה",
  retardation: "השהיה",
  anticipation: "אנטיצ'",
};
const MANY: Record<FigureKind, string> = {
  ...KIND_HE,
  skip: "דילוגים אקורדיים",
  passing: "צלילים עוברים",
  neighbor: "צלילי שכן",
  appoggiatura: "אפוג'טורות",
  escape: "צלילים בורחים",
  suspension: "השהיות",
  anticipation: "אנטיציפציות",
};

const DECOR = (k: FigureKind | null) => k !== null && k !== "chord";
/** Notes with something to name. */
export const decorated = (kinds: (FigureKind | null)[]) => kinds.flatMap((k, i) => (DECOR(k) ? [i] : []));

const KIND_ORDER = Object.keys(KIND_HE) as FigureKind[];

/** What there is to choose from: the kinds in play, and at least four of them. */
export function figPalette(answers: (string | null)[]): FigureKind[] {
  const used = new Set(answers.filter((a): a is FigureKind => !!a));
  const rhythmic = ["suspension", "retardation", "anticipation"].some((k) => used.has(k as FigureKind));
  const spare: FigureKind[] = rhythmic
    ? ["suspension", "anticipation", "passing", "neighbor", "appoggiatura"]
    : ["passing", "neighbor", "skip", "appoggiatura", "escape"];
  for (const k of spare) if (used.size < 4) used.add(k);
  return KIND_ORDER.filter((k) => used.has(k));
}

/** What a naming exercise asks, per column; null where nothing is asked. */
export function figAnswers(item: FigLabelItem): (string | null)[] {
  if (item.chords) {
    const m = readFig(item);
    return perColumn(m, m.labels);
  }
  const kinds = figKinds(item);
  const ask = item.ask ?? decorated(kinds);
  return kinds.map((k, i) => (ask.includes(i) ? k : null));
}

/* ================= writing tasks ================= */

export const printedNotes = (item: FigWriteItem, m: FigPassage) => item.hints ?? m.first;

export function checkFigWrite(item: FigWriteItem, unit: number, line?: SpelledPitch[]): Violation[] {
  const m = readFig(item);
  const mine = line ?? m.line;
  const out = checkFig(item, unit, mine);
  if (out.some((v) => v.severity === "error")) return out;
  const kinds = figKinds(item, mine);
  const want = (chordIndex: number, message: string) =>
    out.unshift({ rule: "task", severity: "error", chordIndex, voices: [item.voice], message });
  for (const [k, kind] of Object.entries(item.exact ?? {}))
    if (kinds[Number(k)] !== kind) want(Number(k), `כאן התרגיל מבקש ${KIND_HE[kind]}`);
  for (const [kind, n] of Object.entries(item.need ?? {}) as [FigureKind, number][]) {
    const have = kinds.filter((k) => k === kind).length;
    if (have < n) want(-1, n === 1 ? `חסר בקו ${KIND_HE[kind]} אחד לפחות` : `צריך לפחות ${n} ${MANY[kind]}, ויש ${have}`);
  }
  const used = decorated(kinds);
  if (item.busy && used.length < item.busy) want(-1, "רוב התאים חוזרים על צליל השלד. קשטו עוד קצת");
  if (item.variety && new Set(used.map((k) => kinds[k])).size < item.variety)
    want(-1, `השתמשו לפחות ב־${item.variety} סוגי קישוט שונים`);
  return out;
}

export const figAnswer = (item: FigHuntItem, unit: number): Violation | null => {
  const found = checkFig(item, unit);
  return found.find((v) => v.rule === item.plant) ?? found[0] ?? null;
};

export const fixedFig = (item: FigHuntItem): Fig => ({ ...item, line: item.fix ?? item.line });

/** Notes of the line a remark is about. */
export const figSpots = (v: Violation, pairwise: boolean): number[] =>
  pairwise && v.chordIndex > 0 ? [v.chordIndex, v.chordIndex - 1] : [v.chordIndex];
