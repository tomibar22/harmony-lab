/** Chord-aware part-writing rules: what a leading tone, a seventh, a cadential
 *  six-four or a chromatic tone owes the next chord.
 *
 *  `voiceLeading.ts` looks at four voices as four lines; here every chord also
 *  has a `ChordSpec`, so the checker knows which tone is which. The two layers
 *  meet in `checkWriting`, the single entry point the workbooks use.
 *
 *  Every rule belongs to the unit that teaches it (`RULE_UNIT`), so a student in
 *  unit 7 never gets a remark about something that only appears in unit 13. */

import { SpelledPitch, midiOf, nameHeOf, pitchFromDia, diaOf } from "../workbook/pitch";
import { ChordSpec, bassTone, chroma, leaving, mod12, sameChord } from "./chords";
import { dimSlide } from "./syntax";
import {
  RuleId,
  SatbChord,
  VOICES,
  VOICE_HE,
  Violation,
  VoiceName,
  checkHidden,
  checkOverlap,
  checkParallels,
  checkRanges,
  checkSpacingOrder,
  crossRelations,
  isHeld,
  leadingToneMove,
  melodicFault,
  stepsDown,
} from "./voiceLeading";

/* ================= rule profile ================= */

/** First unit in which a rule is taught - from there on it is checked. */
export const RULE_UNIT: Record<RuleId, number> = {
  dissonance: 5,
  direct: 5,
  frame: 5,
  "interval-run": 5,
  unison: 5,
  line: 5,
  range: 6,
  spacing: 6,
  crossing: 6,
  "wrong-tone": 6,
  "wrong-bass": 6,
  incomplete: 6,
  doubling: 6,
  spelling: 6,
  "parallel-fifths": 6,
  "parallel-octaves": 6,
  "hidden-fifths": 6,
  "hidden-octaves": 6,
  overlap: 6,
  "leading-tone": 7,
  "doubled-leading-tone": 7,
  "seventh-resolution": 7,
  "doubled-dissonance": 7,
  melodic: 7,
  "melodic-leap": 7,
  "weak-strong": 7,
  syntax: 7,
  "unequal-fifths": 8,
  "six-four": 11,
  "seventh-preparation": 13,
  figure: 18,
  eighths: 18,
  imitation: 24,
  stranger: 30,
  skeleton: 18,
  inflection: 18,
  resolution: 19,
  "doubled-resolution": 19,
  "cross-relation": 20,
  borrowed: 22,
  "chromatic-tone": 24,
  // a single line: the counterpoint book checks these by itself
  scale: 5,
  repeat: 5,
  climax: 5,
  leap: 5,
  leaps: 5,
  outline: 5,
  run: 5,
  variety: 5,
  pattern: 5,
  static: 5,
  preparation: 5,
  "weak-suspension": 5,
  together: 5,
  perfects: 5,
  syncopation: 5,
  rhythm: 5,
  task: 1,
};

export type RuleSet = ReadonlySet<RuleId>;

/** The rules a workbook of the given unit checks, with per-task exceptions. */
export function rulesFor(unit: number, opts?: { on?: RuleId[]; off?: RuleId[] }): RuleSet {
  const set = new Set((Object.keys(RULE_UNIT) as RuleId[]).filter((r) => RULE_UNIT[r] <= unit));
  opts?.on?.forEach((r) => set.add(r));
  opts?.off?.forEach((r) => set.delete(r));
  return set;
}

/* ================= helpers ================= */

const inHe = (v: VoiceName) => `ב${VOICE_HE[v]}`;
const has = (spec: ChordSpec, pc: number) => spec.tones.some((t) => chroma(t) === pc);
const holders = (c: SatbChord, pc: number) => VOICES.filter((v) => chroma(c[v]) === pc);
const nameOfPc = (spec: ChordSpec, pc: number) => {
  const t = spec.tones.find((x) => chroma(x) === pc);
  return t ? nameHeOf(t) : "";
};

const TONE_HE = ["היסוד", "הטרצה", "הקווינטה", "הספטימה", "הנונה"];
function toneHe(spec: ChordSpec, idx: number): string {
  if (spec.kind === "aug6" || spec.kind === "cad64") return `הצליל ${nameHeOf(spec.tones[idx])}`;
  return `${TONE_HE[idx]} (${nameHeOf(spec.tones[idx])})`;
}

/** Rewrite a note with the spelling its chord calls for, same key on the piano. */
export function respell(p: SpelledPitch, spec: ChordSpec): SpelledPitch {
  const tone = spec.tones.find((t) => chroma(t) === chroma(p));
  if (!tone || (tone.letter === p.letter && tone.alter === p.alter)) return p;
  for (const o of [p.octave - 1, p.octave, p.octave + 1]) {
    const q = { ...tone, octave: o };
    if (midiOf(q) === midiOf(p)) return q;
  }
  return p;
}

const mapVoices = (c: SatbChord, f: (p: SpelledPitch) => SpelledPitch): SatbChord => ({
  s: f(c.s),
  a: f(c.a),
  t: f(c.t),
  b: f(c.b),
});

/* ================= one chord ================= */

/** Tones, bass, completeness, and what must not be doubled. */
export function checkContent(chord: SatbChord, spec: ChordSpec, i = 0): Violation[] {
  const out: Violation[] = [];
  const err = (rule: RuleId, voices: VoiceName[], message: string) =>
    out.push({ rule, severity: "error", chordIndex: i, voices, message });

  let foreign = false;
  for (const v of VOICES) {
    if (has(spec, chroma(chord[v]))) continue;
    foreign = true;
    err("wrong-tone", [v], `${nameHeOf(chord[v])} ${inHe(v)} אינו צליל של האקורד`);
  }
  const bass = bassTone(spec);
  if (has(spec, chroma(chord.b)) && chroma(chord.b) !== chroma(bass))
    err("wrong-bass", ["b"], `בבס צריך להיות ${nameHeOf(bass)}`);

  if (!foreign) {
    spec.tones.forEach((t, idx) => {
      if (holders(chord, chroma(t)).length || spec.optional.includes(idx)) return;
      err("incomplete", [...VOICES], `באקורד חסר צליל: ${toneHe(spec, idx)}`);
    });
  }

  for (const v of VOICES) {
    const want = respell(chord[v], spec);
    if (want === chord[v]) continue;
    out.push({
      rule: "spelling",
      severity: "warning",
      chordIndex: i,
      voices: [v],
      message: `הקליד נכון, הכתיב לא: ${inHe(v)} כותבים כאן ${nameHeOf(want)}, לא ${nameHeOf(chord[v])}`,
    });
  }

  const doubled = (pc: number) => holders(chord, pc).length > 1;
  if (spec.ltPc != null && spec.resolvePc != null && doubled(spec.ltPc))
    err(
      "doubled-leading-tone",
      holders(chord, spec.ltPc),
      `${nameOfPc(spec, spec.ltPc)} הוא צליל מוביל - לא מכפילים אותו`
    );
  const dissonant = [spec.seventhPc, ...(spec.kind === "cad64" ? [] : spec.downPcs), ...spec.upPcs];
  for (const pc of new Set(dissonant)) {
    if (pc == null || !doubled(pc)) continue;
    const what = pc === spec.seventhPc ? "הספטימה" : "צליל דיסוננטי או כרומטי";
    err("doubled-dissonance", holders(chord, pc), `לא מכפילים את ${nameOfPc(spec, pc)}: ${what} נפתר בקול אחד בלבד`);
  }
  if (spec.bassIdx === 2 && !spec.isSeventh && !doubled(chroma(bass)) && !foreign)
    err("doubling", [...VOICES], `באקורד 6/4 מכפילים את הבס (${nameHeOf(bass)})`);
  return out;
}

/** ♭II6 likes its bass doubled, not its chromatic root. */
export function checkNeapolitanDoubling(chord: SatbChord, spec: ChordSpec, i: number): Violation[] {
  if (!isNeapolitan(spec)) return [];
  const flat2 = holders(chord, spec.rootPc);
  if (flat2.length < 2) return [];
  return [
    {
      rule: "chromatic-tone",
      severity: "warning",
      chordIndex: i,
      voices: flat2,
      message: `עדיף להכפיל את הבס (${nameHeOf(bassTone(spec))}) ולא את ${nameOfPc(spec, spec.rootPc)} הכרומטי`,
    },
  ];
}

const isNeapolitan = (s: ChordSpec) => /^♭II(6|64|$)/.test(s.id);

/* ================= two chords ================= */

type Step = { a: SatbChord; b: SatbChord; sa: ChordSpec; sb: ChordSpec; i: number };

/** ♭3̂–♯4̂ into or out of an augmented sixth: both tones live inside the chord. */
const insideAug6 = (p: SpelledPitch, q: SpelledPitch, specs: (ChordSpec | null)[]) =>
  Math.abs(midiOf(q) - midiOf(p)) === 3 &&
  specs.some((s) => s?.kind === "aug6" && s.resolvePc != null && [p, q].map(chroma).sort().join() === [mod12(s.resolvePc - 1), mod12(s.resolvePc - 4)].sort().join());

function checkMelodic({ a, b, i }: Pick<Step, "a" | "b" | "i">, specs: (ChordSpec | null)[] = []): Violation[] {
  const out: Violation[] = [];
  for (const v of VOICES) {
    const fault = melodicFault(a[v], b[v]);
    if (fault === "augmented" && v !== "b" && insideAug6(a[v], b[v], specs)) continue;
    const move = `${nameHeOf(a[v])}–${nameHeOf(b[v])}`;
    if (fault) {
      const what =
        fault === "augmented"
          ? `מרווח מלודי מוגדל ${inHe(v)}: ${move}`
          : fault === "seventh"
            ? `קפיצת ספטימה ${inHe(v)}: ${move}`
            : `קפיצה של יותר מאוקטבה ${inHe(v)}`;
      out.push({ rule: "melodic", severity: "error", chordIndex: i, voices: [v], message: what });
    } else if ((v === "a" || v === "t") && Math.abs(midiOf(b[v]) - midiOf(a[v])) > 7) {
      out.push({
        rule: "melodic-leap",
        severity: "warning",
        chordIndex: i,
        voices: [v],
        message: `קפיצה גדולה ${inHe(v)} (${move}) - בקול פנימי עדיפה תנועה קטנה`,
      });
    }
  }
  return out;
}

/** The bass of V6 or V65 may also pass down 7̂–6̂ into VI or IV6. */
const passesDown = (sb: ChordSpec, p: SpelledPitch, q: SpelledPitch) =>
  stepsDown(p, q) && sb.secondaryOf == null && (sb.degree === 6 || sb.degree === 4);

function checkLeadingTone({ a, b, sa, sb, i }: Step): Violation[] {
  if (sa.ltPc == null || sa.resolvePc == null || sa.family === sb.family) return [];
  // the duty falls due when the tone of resolution arrives
  if (!has(sb, sa.resolvePc) || (sb.kind === "cad64" && sa.secondaryOf == null && sa.kind !== "aug6")) return [];
  const out: Violation[] = [];
  for (const v of holders(a, sa.ltPc)) {
    const p = a[v];
    const q = b[v];
    const move = leadingToneMove(p, q, sa.resolvePc);
    if (move === "resolves" || move === "slides") continue;
    const inner = v === "a" || v === "t";
    if (inner && (move === "drops" || move === "leaps") && sa.kind !== "aug6") continue;
    if (inner && sb.degree === 6 && stepsDown(p, q)) continue; // V–VI, 7̂–6̂ inside
    if (v === "b" && passesDown(sb, p, q)) continue;
    const target = nameOfPc(sb, sa.resolvePc);
    out.push({
      rule: "leading-tone",
      severity: "error",
      chordIndex: i,
      voices: [v],
      message:
        sa.kind === "aug6"
          ? `הסקסטה המוגדלת נפתחת החוצה: ${nameHeOf(p)} ${inHe(v)} עולה אל ${target}`
          : `הצליל המוביל ${nameHeOf(p)} ${inHe(v)} צריך לעלות אל ${target}`,
    });
  }
  return out;
}

function checkDissonance({ a, b, sa, sb, i }: Step): Violation[] {
  if (sa.kind === "cad64") return [];
  const out: Violation[] = [];
  const duties: { pc: number; he: string; dir: -1 | 1 }[] = [];
  if (sa.seventhPc != null) duties.push({ pc: sa.seventhPc, he: "הספטימה", dir: -1 });
  sa.downPcs.forEach((pc) =>
    duties.push({ pc, he: sa.kind === "ninth" && pc === chroma(sa.tones[4]) ? "הנונה" : "הצליל הכרומטי", dir: -1 })
  );
  sa.upPcs.forEach((pc) => duties.push({ pc, he: "הצליל המוגבה", dir: 1 }));

  for (const { pc, he, dir } of duties) {
    const still = has(sb, pc);
    // inside one harmony the dissonance may wander between the voices
    if ((sa.family === sb.family || sameChord(sa, sb)) && still) continue;
    for (const v of holders(a, pc)) {
      const p = a[v];
      const q = b[v];
      if (dir === 1) {
        if (diaOf(q) - diaOf(p) === 1 && midiOf(q) - midiOf(p) === 1) continue;
      } else {
        if (stepsDown(p, q)) continue;
        if (dimSlide(sa, sb) && Math.abs(midiOf(q) - midiOf(p)) === 1) continue; // the whole chord slides
        if (still && isHeld(p, q)) continue; // resolution postponed, not dodged
        // V43–I6: 4̂ may follow the bass up in parallel tenths
        const third = sa.resolvePc != null && chroma(b.b) === chroma(sb.tones[1]) && sb.bassIdx === 1;
        if (pc === sa.seventhPc && sa.bassIdx === 2 && third && midiOf(b.b) > midiOf(a.b) && midiOf(q) - midiOf(p) === 2)
          continue;
      }
      const vanished = sa.family === sb.family && pc === sa.seventhPc;
      out.push({
        rule: he === "הספטימה" || he === "הנונה" ? "seventh-resolution" : "chromatic-tone",
        severity: vanished ? "warning" : "error",
        chordIndex: i,
        voices: [v],
        message: vanished
          ? `הספטימה ${nameHeOf(p)} ${inHe(v)} נעלמה לפני שנפתרה`
          : `${he} ${nameHeOf(p)} ${inHe(v)} ${he === "הספטימה" || he === "הנונה" ? "צריכה לרדת בצעד" : dir === 1 ? "צריך לעלות בחצי טון" : "צריך לרדת בצעד"}`,
      });
    }
  }
  return out;
}

/** Sevenths of ii7, IV7 & co. are prepared; the dominant seventh is free. */
function checkPreparation({ a, b, sa, sb, i }: Step): Violation[] {
  if (sb.seventhPc == null || sb.resolvePc != null || sb.kind !== "seventh" || sameChord(sa, sb)) return [];
  const out: Violation[] = [];
  for (const v of holders(b, sb.seventhPc)) {
    if (isHeld(a[v], b[v]) || stepsDown(a[v], b[v])) continue;
    const byStep = Math.abs(diaOf(a[v]) - diaOf(b[v])) <= 1;
    out.push({
      rule: "seventh-preparation",
      severity: byStep ? "warning" : "error",
      chordIndex: i,
      voices: [v],
      message: byStep
        ? `הספטימה ${nameHeOf(b[v])} ${inHe(v)} באה בצעד מלמטה - עדיף להכין אותה באותו קול`
        : `הספטימה ${nameHeOf(b[v])} ${inHe(v)} באה בקפיצה - מכינים אותה באותו קול או יורדים אליה בצעד`,
    });
  }
  return out;
}

function checkCadential({ a, b, sa, sb, i }: Step): Violation[] {
  const out: Violation[] = [];
  const add = (severity: Violation["severity"], voices: VoiceName[], message: string, at = i) =>
    out.push({ rule: "six-four", severity, chordIndex: at, voices, message });

  if (sb.kind === "cad64" && sa.kind !== "cad64") {
    const fourth = chroma(sb.tones[0]);
    for (const v of holders(b, fourth))
      if (Math.abs(diaOf(a[v]) - diaOf(b[v])) > 1)
        add("warning", [v], `הקוורטה ${nameHeOf(b[v])} ${inHe(v)} באה בקפיצה - עדיף צליל משותף או צעד`);
  }
  if (sa.kind !== "cad64" || sb.kind === "cad64") return out;
  // V on the same bass - or the bass itself steps down to the seventh, V42
  const falls = chroma(b.b) === sb.seventhPc && stepsDown(a.b, b.b);
  if (sb.family !== `D${sa.rootPc}` || !(chroma(b.b) === chroma(a.b) || falls)) {
    add("error", ["b"], "הקוורט־סקסט הקדנציאלי נפתר אל V על אותו בס");
    return out;
  }
  const [root, third] = [chroma(sa.tones[0]), chroma(sa.tones[1])];
  for (const v of ["s", "a", "t"] as VoiceName[]) {
    const pc = chroma(a[v]);
    if (pc === root && !stepsDown(a[v], b[v]))
      add("error", [v], `הקוורטה ${nameHeOf(a[v])} ${inHe(v)} נפתרת בצעד למטה, אל ${nameHeOf(sb.tones[1])}`);
    if (pc === third && !stepsDown(a[v], b[v]))
      add("warning", [v], `הסקסטה ${nameHeOf(a[v])} ${inHe(v)} רוצה לרדת בצעד, אל ${nameOfPc(sb, mod12(root + 2))}`);
  }
  return out;
}

const PAIRS: [VoiceName, VoiceName][] = [
  ["s", "a"],
  ["s", "t"],
  ["s", "b"],
  ["a", "t"],
  ["a", "b"],
  ["t", "b"],
];

/** Diminished fifth moving in the same direction into a perfect one. */
function checkUnequalFifths({ a, b, sa, sb, i }: Step): Violation[] {
  const out: Violation[] = [];
  for (const [hi, lo] of PAIRS) {
    const gap = mod12(midiOf(a[hi]) - midiOf(a[lo]));
    const steps = (((diaOf(a[hi]) - diaOf(a[lo])) % 7) + 7) % 7;
    if (gap !== 6 || steps !== 4) continue;
    if (mod12(midiOf(b[hi]) - midiOf(b[lo])) !== 7) continue;
    const mh = midiOf(b[hi]) - midiOf(a[hi]);
    const ml = midiOf(b[lo]) - midiOf(a[lo]);
    if (mh === 0 || ml === 0 || Math.sign(mh) !== Math.sign(ml)) continue;
    // 2̂–3̂ in the bass excuses it: vii°6–I6 and V43–I6 in parallel tenths
    const tenths = sa.resolvePc != null && sb.bassIdx === 1 && sb.rootPc === sa.resolvePc;
    if (tenths && lo !== "b") continue;
    out.push({
      rule: "unequal-fifths",
      severity: hi === "s" && lo === "b" ? "error" : "warning",
      chordIndex: i,
      voices: [hi, lo],
      message: `קווינטה מוקטנת עוברת לזכה בין ${VOICE_HE[hi]} ל${VOICE_HE[lo]}`,
    });
  }
  return out;
}

/** V7–I6 with the seventh falling onto the doubled bass. */
function checkSeventhIntoBass({ a, b, sa, sb, i }: Step): Violation[] {
  if (sa.seventhPc == null || sa.resolvePc == null || sb.bassIdx !== 1 || chroma(a.b) === sa.seventhPc) return [];
  const out: Violation[] = [];
  for (const v of holders(a, sa.seventhPc)) {
    if (v === "b" || chroma(b[v]) !== chroma(b.b) || !stepsDown(a[v], b[v])) continue;
    if (midiOf(b.b) >= midiOf(a.b)) continue; // contrary or oblique motion
    out.push({
      rule: "hidden-octaves",
      severity: v === "s" ? "error" : "warning",
      chordIndex: i,
      voices: [v, "b"],
      message: `אוקטבה סמויה: הספטימה ${inHe(v)} והבס יורדים יחד אל ${nameHeOf(b.b)}`,
    });
  }
  return out;
}

/** ♭2̂ falls. Straight up to ♮2̂ it sounds like a correction, above all in the soprano. */
function checkNeapolitanLine({ a, b, sa, sb, i }: Step): Violation[] {
  if (!isNeapolitan(sa) || isNeapolitan(sb)) return [];
  if (chroma(a.s) !== sa.rootPc || midiOf(b.s) - midiOf(a.s) !== 1) return [];
  return [
    {
      rule: "chromatic-tone",
      severity: "error",
      chordIndex: i,
      voices: ["s"],
      message: `${nameHeOf(a.s)}–${nameHeOf(b.s)} בסופרן: הסקונדה המונמכת רוצה לרדת, לא לחזור מיד לגובה הרגיל שלה`,
    },
  ];
}

/** ♭6̂ borrowed from minor leans on 5̂: when 5̂ arrives, the voice that held it goes there. */
function checkBorrowed({ a, b, sa, sb, i }: Step): Violation[] {
  if (sa.flat6 == null || has(sb, sa.flat6)) return [];
  const goal = mod12(sa.flat6 - 1);
  const from = holders(a, sa.flat6);
  if (!from.length || !has(sb, goal) || from.some((v) => stepsDown(a[v], b[v]))) return [];
  return [
    {
      rule: "borrowed",
      severity: "error",
      chordIndex: i,
      voices: from,
      message: `${nameOfPc(sa, sa.flat6)} השאול ${inHe(from[0])} צריך לרדת בחצי טון אל ${nameOfPc(sb, goal)}, באותו קול`,
    },
  ];
}

function checkCrossRelation({ a, b, sa, sb, i }: Step): Violation[] {
  const out: Violation[] = [];
  const seen = new Set<string>();
  for (const { from, to, eased } of crossRelations(a, b)) {
    if (eased) continue;
    // ♭2̂–♮2̂ after the Neapolitan is part of its sound
    if (/^♭II(6|$)/.test(sa.id) && chroma(a[from]) === sa.rootPc) continue;
    // the bass trades places with the voice that brings ♯4̂
    if (sb.kind === "aug6" && chroma(a[from]) === chroma(a.b) && chroma(b[to]) === sb.ltPc && chroma(a[to]) === chroma(b.b))
      continue;
    // the same voice carries the inflection as well: nothing to hear
    if (b[from].letter === a[from].letter && b[from].alter === b[to].alter) continue;
    const key = `${nameHeOf(a[from])}${nameHeOf(b[to])}`;
    if (seen.has(key)) continue;
    seen.add(key);
    const outer = (v: VoiceName) => v === "s" || v === "b";
    out.push({
      rule: "cross-relation",
      severity: outer(from) || outer(to) ? "error" : "warning",
      chordIndex: i,
      voices: [from, to],
      message: `הצלבה כרומטית: ${nameHeOf(a[from])} ${inHe(from)} ואחריו ${nameHeOf(b[to])} ${inHe(to)} - עדיף חצי הטון באותו קול`,
    });
  }
  return out;
}

/* ================= the whole passage ================= */

export type WritingOptions = {
  rules: RuleSet;
  /** chord index ranges that repeat a sequence model: inside them the pattern
   *  outranks the leading tone's duties */
  sequence?: [number, number];
  /** is the last chord a real ending? (default true) */
  closes?: boolean;
};

const SEQUENCE_FREE: RuleId[] = ["leading-tone", "doubled-leading-tone", "unequal-fifths", "melodic", "syntax"];

/** Everything two neighbouring chords may do to each other. Both are expected in
 *  the spelling of their own chords; `ending` marks the last move of a piece. */
export function moveViolations(
  from: SatbChord,
  b: SatbChord,
  before: ChordSpec | null,
  sb: ChordSpec | null,
  i = 1,
  ending = false
): Violation[] {
  const out: Violation[] = [];
  // an enharmonic pivot leaves with the spelling of the key it leads to
  const reread = before?.as;
  const a = reread ? mapVoices(from, (p) => respell(p, reread)) : from;
  for (const v of checkParallels(a, b, i)) {
    const [hi, lo] = v.voices;
    const contrary = Math.sign(midiOf(b[hi]) - midiOf(a[hi])) !== Math.sign(midiOf(b[lo]) - midiOf(a[lo]));
    out.push(
      contrary && ending && v.rule === "parallel-octaves"
        ? { ...v, severity: "warning", message: `${v.message} - נסבל רק כהדגשה של סיום` }
        : v
    );
  }
  out.push(...checkHidden(a, b, i), ...checkOverlap(a, b, i), ...checkMelodic({ a, b, i }, [before, sb]));
  if (!before || !sb) return out;
  const step: Step = { a, b, sa: leaving(before), sb, i };
  out.push(
    ...checkLeadingTone(step),
    ...checkDissonance(step),
    ...checkPreparation(step),
    ...checkCadential(step),
    ...checkUnequalFifths(step),
    ...checkSeventhIntoBass(step),
    ...checkCrossRelation(step),
    ...checkBorrowed(step),
    ...checkNeapolitanLine(step)
  );
  return out;
}

/** Full check of a four-voice passage against its chords. */
export function checkWriting(
  chords: SatbChord[],
  specs: (ChordSpec | null)[],
  { rules, sequence, closes = true }: WritingOptions
): Violation[] {
  const out: Violation[] = [];
  chords.forEach((c, i) => {
    out.push(...checkRanges(c, i), ...checkSpacingOrder(c, i));
    const spec = specs[i];
    if (spec) out.push(...checkContent(c, spec, i), ...checkNeapolitanDoubling(c, spec, i));
  });

  // from here on, judge the lines by the intended spelling
  const clean = chords.map((c, i) => {
    const spec = specs[i];
    return spec ? mapVoices(c, (p) => respell(p, spec)) : c;
  });

  for (let i = 1; i < clean.length; i++)
    out.push(...moveViolations(clean[i - 1], clean[i], specs[i - 1], specs[i], i, closes && i === clean.length - 1));

  const inSequence = (v: Violation) =>
    !!sequence && v.chordIndex >= sequence[0] && v.chordIndex <= sequence[1] && SEQUENCE_FREE.includes(v.rule);
  return out.filter((v) => rules.has(v.rule) && !inSequence(v));
}

export const errorsOf = (v: Violation[]) => v.filter((x) => x.severity === "error");

/** Octave-shifted spelled pitch nearest to a reference - used by note entry. */
export function nearestTo(letter: number, alter: number, ref: SpelledPitch): SpelledPitch {
  const refDia = diaOf(ref);
  const base = Math.floor(refDia / 7) * 7 + letter;
  const dia = [base - 7, base, base + 7].reduce((best, d) =>
    Math.abs(d - refDia) < Math.abs(best - refDia) ? d : best
  );
  return pitchFromDia(dia, alter);
}
