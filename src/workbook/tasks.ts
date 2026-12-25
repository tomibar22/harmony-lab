/** Data model of the writing workbooks, and the pure logic that checks answers.
 *
 *  A unit's workbook is plain data: every item names a key, a rhythm, the
 *  harmony and four model lines. The same functions grade the student in the
 *  browser and prove the data sound in `tasks.test.ts`. */

import { ChordSpec, chroma, figuresFor, keyPath, parseChord, parseProgression, pivotOf } from "../engine/chords";
import type { FigureKind } from "../engine/figuration";
import { checkSyntax } from "../engine/syntax";
import { WritingOptions, checkWriting, rulesFor } from "../engine/tonal";
import { RuleId, SatbChord, VOICES, Violation, VoiceName } from "../engine/voiceLeading";
import { Lines, chordsOf, words } from "./notes";
import { Meter, Rhythm, rhythm, weightsOf } from "./passage";
import { Key, Mode, findKey } from "./pitch";

export type KeyRef = [tonicHe: string, mode: Mode];

export type Music = {
  key: KeyRef;
  meter?: Meter;
  /** one value per chord, bars split by "|": "h h | w" */
  rhythm: string;
  /** chord labels, one per note: "I V65 I"; a pivot has two names, "vi=ii" */
  rn: string;
  /** where the pivots lead, one key each */
  to?: KeyRef[];
  lines: Lines;
};

export type RuleTweaks = { on?: RuleId[]; off?: RuleId[] };

export type ConstraintContext = {
  chords: SatbChord[];
  specs: ChordSpec[];
  labels: string[];
  key: Key;
};
/** A demand of the task beyond the rules. Returns null when it is met. */
export type Constraint = (ctx: ConstraintContext) => { message: string; at?: number; voices?: VoiceName[] } | null;

export type WriteItem = Music & {
  kind: "write";
  prompt: string;
  /** voices printed in advance: "b", "sb", or "" */
  given: string;
  /** single notes printed in advance, per voice: { s: [0, 3] } */
  hints?: Partial<Record<VoiceName, number[]>>;
  /** labels = numerals printed; figures = figured bass; choose = student picks */
  harmony: "labels" | "figures" | "choose";
  /** what the student may pick from when harmony is "choose" */
  palette?: string;
  /** chords already labelled in a "choose" task */
  fixed?: number[];
  /** figured-bass override per chord, "-" for none: "- 6 6/4 5/3" */
  figs?: string;
  want?: Constraint[];
  rules?: RuleTweaks;
  sequence?: [number, number];
  /** the passage stops short of a real ending */
  open?: boolean;
  /** a word about the model solution, shown next to it */
  remark?: string;
};

export type HuntItem = Music & {
  kind: "hunt";
  prompt?: string;
  /** the rule broken on purpose; null when all is well */
  plant: RuleId | null;
  /** a corrected version of the voices that needed it */
  fix?: Partial<Lines>;
  why: string;
  rules?: RuleTweaks;
  sequence?: [number, number];
  open?: boolean;
};

export type LabelItem = Music & {
  kind: "label";
  prompt: string;
  palette: string;
  fixed?: number[];
  sequence?: [number, number];
  /** other labels that are just as right, per chord index */
  also?: Record<number, string[]>;
  why?: string;
  open?: boolean;
  rules?: RuleTweaks;
};

export type Choice = { text: string; why?: string };

export type EarItem = Music & {
  kind: "ear";
  prompt: string;
  options: string[];
  answer: number;
  why: string;
  bpm?: number;
  open?: boolean;
  sequence?: [number, number];
  rules?: RuleTweaks;
};

export type QuizItem = {
  kind: "quiz";
  prompt: string;
  options: string[];
  answer: number;
  why: string;
  /** optional score the question is about */
  music?: Music & {
    showRn?: boolean;
    brackets?: { from: number; to: number; text: string }[];
    marks?: [voice: VoiceName, chord: number][];
    open?: boolean;
    sequence?: [number, number];
    rules?: RuleTweaks;
  };
};

/** Two voices: a cantus firmus in whole notes and a line against it. */
export type Duo = {
  key: KeyRef;
  cantus: string;
  /** the counterpoint; in second species it may open with a half rest, "r" */
  line: string;
  above: boolean;
  species: 1 | 2;
  /** false for a fragment without the opening, or without the ending */
  starts?: boolean;
  ends?: boolean;
};

export type DuoEarItem = Duo & {
  kind: "duo-ear";
  prompt: string;
  options: string[];
  answer: number;
  why: string;
  bpm?: number;
};

export type DuoQuizItem = Duo & {
  kind: "duo-quiz";
  prompt: string;
  options: string[];
  answer: number;
  why: string;
  /** print the intervals between the staves */
  intervals?: boolean;
  /** notes of the counterpoint to point at */
  marks?: number[];
};

/** Write the number of each interval. */
export type DuoLabelItem = Duo & { kind: "duo-label"; prompt: string; palette: string; fixed?: number[]; why?: string };

export type DuoWriteItem = Duo & {
  kind: "duo-write";
  prompt: string;
  /** notes of the line printed in advance */
  hints?: number[];
  remark?: string;
};

export type DuoHuntItem = Duo & {
  kind: "duo-hunt";
  prompt?: string;
  plant: RuleId | null;
  /** the line, corrected */
  fix?: string;
  why: string;
};

export type DuoItem = DuoEarItem | DuoQuizItem | DuoLabelItem | DuoWriteItem | DuoHuntItem;

/** Four voices, one of which is decorated. `rn` + `rhythm` + `lines` are the skeleton. */
export type Fig = Music & {
  voice: VoiceName;
  /** rhythm of the decorated voice, "~" ties a note to the next: "h h~ | q q h" */
  values: string;
  /** the decorated voice itself */
  line: string;
  /** the line is a pedal point: it stands still, and the harmony ignores it */
  pedal?: boolean;
  rules?: RuleTweaks;
  open?: boolean;
  sequence?: [number, number];
};

type Ask = { prompt: string; options: string[]; answer: number; why: string };

export type FigEarItem = Fig & Ask & { kind: "fig-ear"; bpm?: number };

export type FigQuizItem = Fig & Ask & { kind: "fig-quiz"; marks?: number[]; showRn?: boolean };

/** Name the marked notes, or - with `chords` - the harmony under the line. */
export type FigLabelItem = Fig & {
  kind: "fig-label";
  prompt: string;
  /** notes to name; every decorating note when omitted */
  ask?: number[];
  /** chord labels to choose from: then the question is the harmony */
  chords?: string;
  fixed?: number[];
  why?: string;
};

export type FigWriteItem = Fig & {
  kind: "fig-write";
  prompt: string;
  /** notes of the line printed in advance; the first note of every chord when omitted */
  hints?: number[];
  /** figured bass, one entry per note of the line, "-" for none: "- 4 3 -" */
  figs?: string;
  /** how many of a kind the task wants, at least */
  need?: Partial<Record<FigureKind, number>>;
  /** what a certain note has to be */
  exact?: Record<number, FigureKind>;
  /** how many decorating notes, and of how many kinds */
  busy?: number;
  variety?: number;
  remark?: string;
};

export type FigHuntItem = Fig & { kind: "fig-hunt"; prompt?: string; plant: RuleId | null; fix?: string; why: string };

export type FigItem = FigEarItem | FigQuizItem | FigLabelItem | FigWriteItem | FigHuntItem;

export type OpenItem = {
  kind: "open";
  prompt: string;
  steps: string[];
  /** a seed to listen to before starting */
  music?: Music & { showRn?: boolean };
};

export type Item = WriteItem | HuntItem | LabelItem | EarItem | QuizItem | OpenItem | DuoItem | FigItem;

export type Exercise = { id: string; title: string; instructions: string; items: Item[] };

export type WorkbookData = {
  unit: number;
  title: string;
  lede: string;
  exercises: Exercise[];
};

/* ================= reading a passage ================= */

export type Passage4 = {
  key: Key;
  /** the home key, and every key the pivots lead to */
  keys: Key[];
  meter?: Meter;
  rhythm: Rhythm;
  labels: string[];
  specs: ChordSpec[];
  chords: SatbChord[];
  weights: number[];
};

export function readMusic(m: Music): Passage4 {
  const key = findKey(...m.key);
  const keys = [key, ...(m.to ?? []).map((k) => findKey(...k))];
  const r = rhythm(m.rhythm);
  const labels = words(m.rn);
  const chords = chordsOf(m.lines);
  if (labels.length !== chords.length || r.durs.length !== chords.length)
    throw new Error(`uneven passage: ${labels.length} labels, ${chords.length} chords, ${r.durs.length} values (${m.rn})`);
  return {
    key,
    meter: m.meter ?? [4, 4],
    rhythm: r,
    labels,
    specs: parseProgression(labels, keys) as ChordSpec[],
    keys,
    chords,
    weights: weightsOf(r, m.meter ?? [4, 4]),
  };
}

/** Which cells are printed: locked[voice][chord]. */
export function lockedCells(item: WriteItem, n: number): boolean[][] {
  return VOICES.map((v) =>
    Array.from({ length: n }, (_, i) => item.given.includes(v) || (item.hints?.[v]?.includes(i) ?? false))
  );
}

/** Figures printed under a figured bass. */
export function printedFigures(item: WriteItem, m: Passage4): string[][] {
  const override = item.figs ? words(item.figs) : null;
  return m.specs.map((s, i) => {
    const o = override?.[i];
    if (!o || o === "=") return figuresFor(s, m.key);
    return o === "-" ? [] : o.split("/");
  });
}

/* ================= checking ================= */

const CONTENT: RuleId[] = ["wrong-tone", "wrong-bass", "incomplete", "crossing", "range"];
export const PAIRWISE: RuleId[] = [
  "parallel-fifths", "parallel-octaves", "hidden-fifths", "hidden-octaves", "overlap", "leading-tone",
  "seventh-resolution", "seventh-preparation", "melodic", "melodic-leap", "unequal-fifths", "cross-relation", "borrowed",
  "six-four", "direct", "interval-run",
];

const optionsFor = (
  unit: number,
  x: { rules?: RuleTweaks; sequence?: [number, number]; open?: boolean }
): WritingOptions => ({ rules: rulesFor(unit, x.rules), sequence: x.sequence, closes: !x.open });

/** Everything there is to say about an attempt, most basic problems first. */
export function checkWrite(
  item: WriteItem,
  unit: number,
  chords: SatbChord[],
  labels: (string | null)[]
): Violation[] {
  const m = readMusic(item);
  const opts = optionsFor(unit, item);
  const specs = parseProgression(labels, m.keys);
  const out: Violation[] = [];
  const pivots = labels.filter(pivotOf).length;
  if (pivots !== m.keys.length - 1 && labels.every(Boolean))
    out.push({
      rule: "task",
      severity: "error",
      chordIndex: -1,
      voices: [],
      message: pivots < m.keys.length - 1 ? `חסר אקורד ציר, הדלת אל ${m.keys[pivots + 1].nameHe}` : "יותר מדי אקורדי ציר: עוברים בכל דלת פעם אחת",
    });

  labels.forEach((l, i) => {
    if (!l)
      out.push({ rule: "task", severity: "error", chordIndex: i, voices: [], message: "עוד לא נבחרה דרגה לאקורד הזה" });
  });
  out.push(...checkWriting(chords, specs, opts));
  if (item.harmony === "choose") {
    // inside a sequence the pattern outranks the usual successions
    const free = (i: number) => !!item.sequence && i >= item.sequence[0] && i <= item.sequence[1];
    out.push(...checkSyntax(specs, m.weights).filter((v) => opts.rules.has(v.rule) && !(v.rule === "syntax" && free(v.chordIndex))));
  }

  if (specs.every((s): s is ChordSpec => !!s)) {
    for (const want of item.want ?? []) {
      const miss = want({ chords, specs, labels: labels as string[], key: m.key });
      if (miss)
        out.push({
          rule: "task",
          severity: "error",
          chordIndex: miss.at ?? -1,
          voices: miss.voices ?? [],
          message: miss.message,
        });
    }
  }

  // a wrong note makes its neighbours complain too: fix the note first
  const broken = new Set(out.filter((v) => v.severity === "error" && CONTENT.includes(v.rule)).map((v) => v.chordIndex));
  return out
    .filter((v) => !(PAIRWISE.includes(v.rule) && (broken.has(v.chordIndex) || broken.has(v.chordIndex - 1))))
    .sort((a, b) => (a.severity === b.severity ? a.chordIndex - b.chordIndex : a.severity === "error" ? -1 : 1));
}

export const checkPassage = (
  m: Music & { rules?: RuleTweaks; sequence?: [number, number]; open?: boolean },
  unit: number
): Violation[] => {
  const p = readMusic(m);
  return checkWriting(p.chords, p.specs, optionsFor(unit, m));
};

/** The planted error of a hunt, as the engine finds it. */
export function huntAnswer(item: HuntItem, unit: number): Violation | null {
  const found = checkPassage(item, unit);
  return found.find((v) => v.rule === item.plant) ?? found[0] ?? null;
}

export const fixedMusic = (item: HuntItem): Music => ({ ...item, lines: { ...item.lines, ...item.fix } });

/** The key in which chord i is named. */
export const keyAt = (m: Passage4, i: number): Key => m.keys[Math.min(keyPath(m.labels)[i], m.keys.length - 1)];

/** What to call the keys beside the numerals; nothing to say while there is one. */
export const keyNames = (m: Passage4): string[] | undefined =>
  m.keys.length > 1 ? m.keys.map((k) => k.nameHe.replace(/ מז'ור$/, "")) : undefined;

/** Is a chosen label as good as the expected one? Compared by sound and bass. */
export function sameLabel(key: Key, x: string, y: string): boolean {
  if (x === y) return true;
  if (pivotOf(x) || pivotOf(y)) return false;
  const [a, b] = [parseChord(x, key), parseChord(y, key)];
  const set = (s: ChordSpec) => [...new Set(s.tones.map(chroma))].sort((p, q) => p - q).join();
  return a.kind === b.kind && a.secondaryOf === b.secondaryOf && set(a) === set(b) && a.bassIdx === b.bassIdx;
}

/* ================= names of rules, for the hunt chips ================= */

export const RULE_HE: Record<RuleId, string> = {
  range: "חריגה מטווח",
  spacing: "פריסה רחבה מדי",
  crossing: "הצלבת קולות",
  "wrong-tone": "צליל זר לאקורד",
  "wrong-bass": "בס שגוי",
  incomplete: "אקורד חסר",
  doubling: "הכפלה שגויה",
  spelling: "כתיב אנהרמוני",
  "parallel-fifths": "קווינטות מקבילות",
  "parallel-octaves": "אוקטבות מקבילות",
  "hidden-fifths": "קווינטה סמויה",
  "hidden-octaves": "אוקטבה סמויה",
  overlap: "חפיפת קולות",
  "leading-tone": "צליל מוביל שלא נפתר",
  "doubled-leading-tone": "צליל מוביל מוכפל",
  "seventh-resolution": "ספטימה שלא נפתרה",
  "seventh-preparation": "ספטימה בלי הכנה",
  "doubled-dissonance": "ספטימה מוכפלת",
  melodic: "מרווח מלודי אסור",
  "melodic-leap": "קפיצה בקול פנימי",
  "unequal-fifths": "קווינטה מוקטנת אל זכה",
  "cross-relation": "הצלבה כרומטית",
  borrowed: "הצליל השאול לא נפתר",
  "six-four": "6/4 שלא נפתר נכון",
  "chromatic-tone": "צליל כרומטי לא מטופל",
  syntax: "סדר אקורדים שגוי",
  "weak-strong": "חזרה אל פעמה חזקה",
  dissonance: "דיסוננס אסור",
  direct: "תנועה ישרה אל מרווח זך",
  frame: "פתיחה או סיום שגויים",
  "interval-run": "יותר מדי מרווחים מקבילים",
  unison: "פרימה באמצע הדרך",
  line: "קו לא מאוזן",
  figure: "צליל זר לא מוסבר",
  eighths: "שמיניות לא בצעד",
  imitation: "החיקוי נשבר",
  stranger: "צליל שלא נמצא בקטע",
  skeleton: "השלד נעלם",
  inflection: "סימן היתק שגוי",
  resolution: "השהיה שלא נפתרה",
  "doubled-resolution": "הפתרון כבר נשמע",
  scale: "צליל זר לסולם",
  repeat: "צליל שחוזר ברצף",
  climax: "שיא לא ברור",
  leap: "קפיצה בלי איזון",
  leaps: "קפיצות צמודות",
  outline: "דיסוננס בין קצות התנועה",
  run: "יותר מדי באותו כיוון",
  variety: "יחס לא טוב בין צעדים לקפיצות",
  pattern: "תבנית שחוזרת",
  static: "צליל שמשתלט על הקו",
  preparation: "השהיה בלי הכנה",
  "weak-suspension": "השהיה חלשה",
  together: "שתי קפיצות יחד",
  perfects: "יותר מדי מרווחים זכים",
  syncopation: "הסינקופה נשברת",
  rhythm: "מקצב שנעצר",
  task: "דרישת התרגיל",
};
