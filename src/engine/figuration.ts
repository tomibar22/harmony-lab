/** Melodic and rhythmic figuration: one voice moves faster than the harmony.
 *
 *  The surface is read twice. Every note is named by the way it enters and
 *  leaves (passing, neighbour, suspension …), and the line is reduced to the
 *  one chord tone per harmony it stands for. The reduction then goes through
 *  the ordinary part-writing rules, so figuration never hides a bad skeleton. */

import { Key, SpelledPitch, diaOf, midiOf, nameHeOf, pitchFromDia, spellScale } from "../workbook/pitch";
import { ChordSpec, chroma } from "./chords";
import { WritingOptions, checkWriting } from "./tonal";
import { RANGES, SatbChord, VOICES, VOICE_HE, Violation, VoiceName, checkParallels, melodicFault } from "./voiceLeading";

export type FigureKind =
  | "chord"
  | "skip"
  | "passing"
  | "neighbor"
  | "appoggiatura"
  | "escape"
  | "suspension"
  | "retardation"
  | "anticipation";

export type Surface = {
  key: Key;
  specs: ChordSpec[];
  /** the four voices, one chord per harmony; `voice` is replaced by the line */
  chords: SatbChord[];
  voice: VoiceName;
  line: SpelledPitch[];
  /** which harmony each note of the line begins in */
  span: number[];
  /** ties[k]: note k is held into note k+1 */
  ties?: boolean[];
};

const same = (p: SpelledPitch, q: SpelledPitch) => midiOf(p) === midiOf(q);
const isTone = (spec: ChordSpec, p: SpelledPitch) => spec.tones.some((t) => chroma(t) === chroma(p));
/** A step, or a chromatic inflection of the same letter. */
const isStep = (p: SpelledPitch, q: SpelledPitch) =>
  Math.abs(diaOf(p) - diaOf(q)) === 1 || (diaOf(p) === diaOf(q) && Math.abs(midiOf(p) - midiOf(q)) === 1);
const enters = (s: Surface, k: number) => k === 0 || s.span[k] !== s.span[k - 1];

/** What every note of the line is doing; null = it does nothing we can name. */
export function figuresOf(s: Surface): (FigureKind | null)[] {
  const { line, span, specs } = s;
  const out: (FigureKind | null)[] = [];
  const tone = (k: number) => isTone(specs[span[k]], line[k]);
  const main = reduce(s);
  for (let k = 0; k < line.length; k++) {
    const [prev, p, next] = [line[k - 1], line[k], line[k + 1]];
    if (tone(k)) {
      out.push(main[span[k]] && same(main[span[k]]!, p) ? "chord" : "skip");
      continue;
    }
    if (prev && same(prev, p)) {
      if (!enters(s, k)) out.push(out[k - 1]);
      else out.push(!tone(k - 1) ? null : heldKind(s, k));
      continue;
    }
    if (next && same(next, p) && span[k + 1] !== span[k]) {
      out.push(tone(k + 1) && !enters(s, k) ? "anticipation" : null);
      continue;
    }
    const into = !!prev && isStep(prev, p);
    const away = !!next && isStep(p, next);
    const home = line[k + 2];
    if (into && away) {
      const [d1, d2] = [midiOf(p) - midiOf(prev), midiOf(next) - midiOf(p)];
      out.push(Math.sign(d1) === Math.sign(d2) ? "passing" : "neighbor");
    } else if (into && next && home && same(home, prev) && isStep(next, home)) out.push("neighbor");
    else if (away && k > 1 && out[k - 1] === "neighbor" && same(line[k - 2], next)) out.push("neighbor");
    else if (into && next && !enters(s, k)) out.push("escape");
    else if (away) out.push("appoggiatura");
    else out.push(null);
  }
  return out;
}

/** A note held into a harmony it does not belong to. */
function heldKind(s: Surface, k: number): FigureKind | null {
  const { line, span, specs } = s;
  const p = line[k];
  for (let j = k + 1; j < line.length; j++) {
    if (same(line[j], p)) continue;
    const d = diaOf(line[j]) - diaOf(p);
    if (d === -1) return "suspension";
    // only a dominant's tones may be held back on their way up
    if (d === 1 && specs[span[k] - 1]?.ltPc != null) return "retardation";
    // the resolution may be decorated, as long as it comes in this harmony
    if (span[j + 1] !== span[k]) return null;
  }
  return null;
}

/** The chord tone each harmony's figuration stands for; null when there is none. */
export function reduce({ specs, line, span }: Surface): (SpelledPitch | null)[] {
  return specs.map((spec, i) => line.find((p, k) => span[k] === i && isTone(spec, p)) ?? null);
}

/** Every remark about the line. `chordIndex` counts the notes of the line. */
export function checkFiguration(s: Surface, opts: WritingOptions): Violation[] {
  const { line, span, specs, chords, voice, key, ties } = s;
  const out: Violation[] = [];
  const add = (rule: Violation["rule"], k: number, message: string, severity: Violation["severity"] = "error", voices = [voice]) =>
    out.push({ rule, severity, chordIndex: k, voices, message });
  const kinds = figuresOf(s);
  const others = VOICES.filter((v) => v !== voice);
  const at = VOICES.indexOf(voice);
  const scale = spellScale({ ...key.tonic, octave: 4 }, key.mode, "natural");
  const scaleAlter = (p: SpelledPitch) => scale.find((x) => x.letter === p.letter)!.alter;
  const degree = (p: SpelledPitch) => ((((p.letter - key.tonic.letter) % 7) + 7) % 7) + 1;

  line.forEach((p, k) => {
    const chord = chords[span[k]];
    const spec = specs[span[k]];
    const next = line[k + 1];
    const kind = kinds[k];
    const name = nameHeOf(p);

    /* where it stands */
    const m = midiOf(p);
    if (m < RANGES[voice][0] || m > RANGES[voice][1]) add("range", k, `${name} חורג מטווח ה${VOICE_HE[voice]}`);
    const [up, down] = [VOICES[at - 1], VOICES[at + 1]];
    if (up && m > midiOf(chord[up])) add("crossing", k, `${name} עולה מעל ה${VOICE_HE[up]}`, "error", [up, voice]);
    if (down && m < midiOf(chord[down])) add("crossing", k, `${name} יורד מתחת ל${VOICE_HE[down]}`, "error", [voice, down]);

    /* a tie joins a note to itself */
    if (ties?.[k] && next && !same(p, next)) add("figure", k + 1, "הקשת מחזיקה את אותו צליל, ולכן אי אפשר לזוז כאן");

    /* the way in and the way out */
    const prev = line[k - 1];
    if (prev) {
      const fault = melodicFault(prev, p);
      const move = `${nameHeOf(prev)}–${name}`;
      if (fault)
        add("melodic", k, fault === "augmented" ? `מרווח מלודי מוגדל: ${move}` : fault === "seventh" ? `קפיצת ספטימה: ${move}` : `קפיצה של יותר מאוקטבה: ${move}`);
    }
    if (kind === null) {
      const held = prev && same(prev, p) && enters(s, k);
      // the same stranded note, struck once more: said already
      if (prev && same(prev, p) && !enters(s, k) && kinds[k - 1] === null) return;
      if (held && isTone(specs[span[k - 1]], prev)) add("resolution", k, `${name} נשאר תלוי: השהיה נפתרת בצעד למטה, אל ${nameHeOf(below(p, key, spec))}`);
      else if (next && isStep(p, next)) add("figure", k, `${name} זר לאקורד`);
      else add("figure", k, prev && isStep(prev, p) ? `${name} זר לאקורד, ויוצאים ממנו בקפיצה` : `${name} זר לאקורד, ולא נכנס או יוצא בצעד`);
    }
    if (kind === "suspension" && (k === 0 || kinds[k - 1] !== "suspension")) {
      const goal = line.slice(k).find((q) => diaOf(q) === diaOf(p) - 1);
      const holder = goal && others.find((v) => chroma(chord[v]) === chroma(goal) && (v !== "b" || voice === "b"));
      // over 9–8 the tone of resolution sounds in the bass anyway
      if (goal && holder && (voice === "b" || chroma(chord.b) !== chroma(goal)))
        add("doubled-resolution", k, `${nameHeOf(goal)} כבר נשמע ב${VOICE_HE[holder]}, אז אין למה לחכות`, "error", [voice, holder]);
    }

    /* accidentals */
    if (!isTone(spec, p)) {
      const clash = spec.tones.find((t) => t.letter === p.letter && t.alter !== p.alter);
      const raised = key.mode === "minor" && (degree(p) === 6 || degree(p) === 7) && p.alter === scaleAlter(p) + 1;
      if (p.alter !== scaleAlter(p) && !raised)
        add("inflection", k, `${name} כרומטי. אפשר, אבל הצבע הזה שייך ליחידות הבאות`, "warning");
      else if (clash) add("inflection", k, `באקורד הזה יש ${nameHeOf(clash)}, ולכן גם הקישוט צריך ${nameHeOf(clash)}`);
      else if (key.mode === "minor" && next && isStep(p, next) && !same(p, next)) {
        const rises = diaOf(next) > diaOf(p);
        if (degree(p) === 7 && !raised && rises)
          add("inflection", k, `בדרך אל הטוניקה צריך את הצליל המוביל: ${nameHeOf({ ...p, alter: p.alter + 1 })}`);
        else if (degree(p) === 7 && raised && !rises)
          add("inflection", k, `בירידה מהטוניקה חוזרים לצליל הטבעי: ${nameHeOf({ ...p, alter: p.alter - 1 })}`);
        else if (degree(p) === 6 && raised && !rises && spec.ltPc == null)
          add("inflection", k, `בדרך למטה ${nameHeOf({ ...p, alter: p.alter - 1 })} טבעי יותר`, "warning");
      }
    }
  });

  /* the skeleton underneath, by the ordinary rules */
  const main = reduce(s);
  const first = specs.map((_, i) => span.indexOf(i));
  // a dissonance gone astray, or a wrong accidental, unsettles its whole chord: mend the note first
  const astray = new Set(
    out
      .filter((v) => v.rule === "resolution" || (v.rule === "inflection" && v.severity === "error"))
      .filter((v) => opts.rules.has(v.rule))
      .map((v) => span[v.chordIndex])
  );
  main.forEach((p, i) => {
    if (!p && !astray.has(i)) add("skeleton", first[i], "אף צליל של האקורד לא נשמע כאן");
  });
  const bare = chords.map((c, i) => ({ ...c, [voice]: main[i] ?? c[voice] }));
  const heard = new Set(out.map((v) => `${v.rule}:${v.chordIndex}`));
  for (const v of checkWriting(bare, specs, opts)) {
    if (v.rule === "melodic" || v.rule === "melodic-leap") continue;
    if (astray.has(v.chordIndex) || (astray.has(v.chordIndex - 1) && v.voices.includes(voice))) continue;
    const k = v.voices.includes(voice)
      ? line.findIndex((p, j) => span[j] === v.chordIndex && main[v.chordIndex] && same(p, main[v.chordIndex]!))
      : first[v.chordIndex];
    if (heard.has(`${v.rule}:${k}`)) continue;
    heard.add(`${v.rule}:${k}`);
    out.push({ ...v, chordIndex: Math.max(k, first[v.chordIndex]) });
  }

  /* and the moment where one harmony meets the next */
  for (let i = 1; i < specs.length; i++) {
    const k = first[i];
    if (["suspension", "retardation"].includes(kinds[k]!) || kinds[k - 1] === "anticipation") continue;
    const [a, b] = [{ ...chords[i - 1], [voice]: line[k - 1] }, { ...chords[i], [voice]: line[k] }];
    for (const v of checkParallels(a, b, k)) {
      if (!v.voices.includes(voice) || out.some((x) => x.rule === v.rule && span[x.chordIndex] === i)) continue;
      out.push(v);
    }
  }

  return out
    .filter((v) => opts.rules.has(v.rule))
    .sort((a, b) => (a.severity === b.severity ? a.chordIndex - b.chordIndex : a.severity === "error" ? -1 : 1));
}

/** The note a step below, as the chord or the key spells it. */
function below(p: SpelledPitch, key: Key, spec: ChordSpec): SpelledPitch {
  const q = pitchFromDia(diaOf(p) - 1);
  const tone = spec.tones.find((t) => t.letter === q.letter);
  const scale = spellScale({ ...key.tonic, octave: 4 }, key.mode, "natural").find((t) => t.letter === q.letter)!;
  return { ...q, alter: (tone ?? scale).alter };
}
