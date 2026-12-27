/** What a passage must keep, one rule at a time. The same rules check what a student
 *  writes, prove the examples of the lessons, and tell a hunt where its slip is. */

import type { VoiceName } from "../../engine/voiceLeading";
import { note } from "../../workbook/notes";
import { SpelledPitch, diaOf, midiOf, nameHeOf } from "../../workbook/pitch";
import { FN_HE, Fn, fnOf } from "./axis";
import { stepsOf } from "./greek";
import { KINDS, Kind, centreOf, isKind, rootOf } from "./kinds";
import { Music, readMusic } from "./music";
import { ORNAMENT_HE, Ornament, ornaments } from "./ornament";
import { isRow } from "./rows";
import { JAZZ_RULE_HE, JazzWant, checkJazz, isJazz } from "./changes";
import { CYCLE_HE, Cycle, SEMI_HE, TENSION_HE, Tension, cycleOf, mod12, tensionLevel, tensionOf } from "./sonority";
import { ScaleId, scaleOf, scalePcs, spell } from "./scales";

type Where = { /** only these columns */ cols?: number[]; /** only these voices */ voices?: VoiceName[] };

export type Want = Where &
  (
    | { rule: "scale"; tonic: string; scale: ScaleId }
    | { rule: "tell"; tonic: string; scale: ScaleId; times?: number }
    | { rule: "all"; tonic: string; scale: ScaleId }
    | { rule: "open"; notes: string; bass?: string }
    | { rule: "close"; notes: string; bass?: string }
    | { rule: "chords"; are: Kind[] }
    | { rule: "kinds"; are: Kind[] }
    | { rule: "path"; tension: Tension[] }
    | { rule: "sizes"; semis: number[] }
    | { rule: "curve"; shape: "up" | "down" | "arch" }
    | { rule: "roots"; cycle: Cycle[] }
    | { rule: "rootline"; notes: string }
    | { rule: "contrary" }
    | { rule: "mirror"; axis: string }
    | { rule: "parallel" }
    | { rule: "planing"; tonic: string; scale: ScaleId }
    | { rule: "leap"; max: number }
    | { rule: "still" }
    | { rule: "low"; min: number }
    | { rule: "without"; tension: Tension[] }
    | { rule: "count"; n: number }
    | { rule: "has"; notes: string; only?: boolean }
    | { rule: "bass"; notes: string }
    | { rule: "top"; notes: string }
    | { rule: "row"; notes: string }
    /** the notes of one voice, one after the other */
    | { rule: "line"; notes: string }
    /** what the melody is in every column: a chord tone or an ornament */
    | { rule: "ornaments"; are: (Ornament | "chord" | null)[] }
    | { rule: "once" }
    | { rule: "hold"; notes: string }
    | { rule: "span"; max: number }
    | { rule: "apart"; semis: number }
    | { rule: "peak" }
    | { rule: "gaps"; min: number }
    /** the function of every chord, by the axis its centre belongs to */
    | { rule: "fn"; tonic: string; are: (Fn | null)[] }
    /** how far a line may go at every step, in semitones */
    | { rule: "moves"; semis: number[] }
    /** the distances inside a chord, from the bottom */
    | { rule: "stack"; semis: number[] }
    /** every step of a line is wider, or narrower, than the one before it */
    | { rule: "widen"; how: "wider" | "narrower" }
    /** the highest note comes at the golden section: "+" after the longer part, "-" after the shorter */
    | { rule: "golden"; sign: "+" | "-"; within?: number }
    /** what the chord symbols ask of the music under them */
    | JazzWant
  );
export type RuleId = Want["rule"];

/** The names of the slips, as a hunt offers them. */
export const RULE_HE: Record<RuleId, string> = {
  scale: "צליל שלא שייך לסולם",
  tell: "הצליל האופייני חסר",
  all: "לא כל הצלילים נשמעו",
  open: "פתיחה לא נכונה",
  close: "סיום לא נכון",
  chords: "אקורד מסוג אחר",
  kinds: "אקורד מסוג אחר",
  path: "מתח לא מתאים",
  sizes: "מרווח לא מתאים",
  curve: "קו המתח נשבר",
  roots: "צעד שורשים ממחזור אחר",
  rootline: "שורש לא נכון",
  contrary: "אין תנועה נגדית",
  mirror: "המראה נשברת",
  parallel: "אקורד עם מבנה שונה",
  planing: "קול שלא זז עם כולם",
  leap: "קפיצה גדולה מדי",
  still: "צליל שחוזר",
  low: "צפוף מדי למטה",
  gaps: "שני קולות קרובים מדי",
  without: "מרווח שלא רצינו",
  count: "מספר צלילים לא נכון",
  has: "צליל חסר",
  bass: "הבס לא נכון",
  top: "הקול העליון לא נכון",
  row: "צליל שלא במקומו בשורה",
  line: "צליל אחר ממה שתוכנן",
  ornaments: "קישוט מסוג אחר",
  once: "צליל שחזר מוקדם מדי",
  hold: "הצליל המוחזק נעלם",
  span: "רחב מדי",
  apart: "מרחק לא נכון בין הקולות",
  peak: "השיא חוזר",
  fn: "אקורד מציר אחר",
  moves: "צעד בגודל אחר",
  stack: "מבנה אחר",
  widen: "ההתרחבות נשברת",
  golden: "השיא לא במקום",
  ...JAZZ_RULE_HE,
};

export type Remark = { rule: RuleId; cols: number[]; message: string };

const he = (p: SpelledPitch) => nameHeOf(p);
export const pcsOfText = (text: string) => text.split(/\s+/).map((t) => mod12(midiOf(note(/\d$/.test(t) ? t : `${t}4`))));
const namesHe = (text: string) => text.split(/\s+/).map((t) => he(note(/\d$/.test(t) ? t : `${t}4`))).join("–");
const kindsHe = (ks: Kind[]) => [...new Set(ks.map((k) => KINDS[k]))].join(" או ");

/** All the notes a rule looks at, column by column, low to high. */
function seen(m: Music, w: Where): { cols: number[]; chord: (c: number) => SpelledPitch[]; fresh: (c: number) => SpelledPitch[]; lines: { name: VoiceName; notes: { p: SpelledPitch; col: number }[] }[] } {
  const r = readMusic(m);
  const on = r.names.map((n, v) => ({ n, v })).filter(({ n }) => !w.voices || w.voices.includes(n));
  const cols = w.cols ?? r.onsets.map((_, c) => c);
  const chord = (c: number) =>
    w.voices
      ? on
          .flatMap(({ v }) => {
            let k = 0;
            while (k + 1 < r.cols[v].length && r.cols[v][k + 1] <= c) k += 1;
            const x = r.voices[v].notes[k];
            return x.p ? [x.p, ...(x.more ?? [])] : [];
          })
          .sort((p, q) => midiOf(p) - midiOf(q))
      : r.chords[c];
  const fresh = (c: number) =>
    on.flatMap(({ v }) => {
      const k = r.cols[v].indexOf(c);
      const x = k < 0 ? null : r.voices[v].notes[k];
      return x?.p ? [x.p, ...(x.more ?? [])] : [];
    });
  const lines = on.map(({ n, v }) => ({
    name: n,
    notes: r.voices[v].notes.flatMap((x, k) => (x.p && !(k > 0 && r.voices[v].notes[k - 1].tie) && cols.includes(r.cols[v][k]) ? [{ p: x.p, col: r.cols[v][k] }] : [])),
  }));
  return { cols: cols.filter((c) => chord(c).length), chord, fresh, lines };
}

export function checkRule(m: Music, w: Want): Remark[] {
  const s = seen(m, w);
  const say = (cols: number | number[], message: string): Remark => ({ rule: w.rule, cols: [cols].flat(), message });
  const midis = (c: number) => s.chord(c).map(midiOf);
  const last = s.cols[s.cols.length - 1];
  if (isJazz(w)) return checkJazz(m, w, s).map((r) => say(r.cols, r.message));
  switch (w.rule) {
    case "scale": {
      const pcs = scalePcs(`${w.tonic}4`, w.scale);
      return s.cols.flatMap((c) => s.fresh(c).filter((p) => !pcs.includes(mod12(midiOf(p)))).map((p) => say(c, `${he(p)} לא שייך לסולם`)));
    }
    case "tell": {
      const t = spell(`${w.tonic}4`, w.scale)[scaleOf(w.scale).tell! - 1];
      const n = s.cols.flatMap((c) => s.fresh(c)).filter((p) => mod12(midiOf(p)) === mod12(midiOf(t))).length;
      return n >= (w.times ?? 1) ? [] : [say([], n ? `הצליל האופייני, ${he(t)}, צריך להישמע לפחות ${w.times === 2 ? "פעמיים" : `${w.times} פעמים`}` : `הצליל האופייני, ${he(t)}, לא נשמע`)];
    }
    case "all": {
      const heard = new Set(s.cols.flatMap((c) => midis(c).map(mod12)));
      const missing = spell(`${w.tonic}4`, w.scale).filter((p) => !heard.has(mod12(midiOf(p))));
      return missing.length ? [say([], `עוד לא נשמעו: ${missing.map(he).join(", ")}`)] : [];
    }
    case "open":
    case "close": {
      const c = w.rule === "open" ? s.cols[0] : last;
      const pcs = pcsOfText(w.notes);
      const got = midis(c).map(mod12);
      const word = w.rule === "open" ? "הפתיחה" : "הסיום";
      if (got.some((x) => !pcs.includes(x)) || !got.includes(pcs[0])) return [say(c, `${word} על ${namesHe(w.notes)}`)];
      return w.bass && got[0] !== pcsOfText(w.bass)[0] ? [say(c, `${word} עם ${namesHe(w.bass)} בבס`)] : [];
    }
    case "chords":
      return s.cols.filter((c) => !w.are.some((k) => isKind(midis(c), k))).map((c) => say(c, `כאן צריך ${kindsHe(w.are)}`));
    case "kinds":
      return s.cols.flatMap((c, i) => (w.are[i] && !isKind(midis(c), w.are[i]) ? [say(c, `כאן צריך ${KINDS[w.are[i]]}`)] : []));
    case "path":
      return s.cols.flatMap((c, i) => {
        const x = midis(c);
        return w.tension[i] && (x.length < 2 || tensionOf(x[x.length - 1] - x[0]) !== w.tension[i]) ? [say(c, `כאן צריך ${TENSION_HE[w.tension[i]]}`)] : [];
      });
    case "sizes":
      return s.cols.flatMap((c, i) => {
        const x = midis(c);
        return w.semis[i] !== undefined && mod12(x[x.length - 1] - x[0]) !== mod12(w.semis[i]) ? [say(c, `כאן צריך ${SEMI_HE[w.semis[i]]}`)] : [];
      });
    case "curve": {
      const level = s.cols.map((c) => tensionLevel(midis(c)));
      const top = w.shape === "up" ? level.length - 1 : w.shape === "down" ? 0 : level.indexOf(Math.max(...level));
      if (w.shape === "arch" && (top === 0 || top === level.length - 1)) return [say(s.cols[top], "השיא צריך להיות באמצע הדרך")];
      return level.slice(1).flatMap((x, i) => (i < top ? (x > level[i] ? [] : [say(s.cols[i + 1], "כאן המתח צריך לעלות")]) : x < level[i] ? [] : [say(s.cols[i + 1], "כאן המתח צריך לרדת")]));
    }
    case "roots": {
      const roots = s.cols.map((c) => rootOf(midis(c)));
      return roots.slice(1).flatMap((r, i) => {
        const from = roots[i];
        if (r === null || from === null) return [say(s.cols[r === null ? i + 1 : i], "לא ברור מה השורש כאן")];
        return w.cycle.includes(cycleOf(from, r)) ? [] : [say(s.cols[i + 1], `השורש צריך לזוז ב${w.cycle.map((x) => CYCLE_HE[x]).join(" או ב")}`)];
      });
    }
    case "rootline": {
      const want = pcsOfText(w.notes);
      return s.cols.flatMap((c, i) => (rootOf(midis(c)) === want[i] ? [] : [say(c, `כאן השורש הוא ${namesHe(w.notes.split(/\s+/)[i])}`)]));
    }
    case "contrary": {
      const ends = s.cols.map((c) => [midis(c)[0], midis(c)[midis(c).length - 1]]);
      return ends.slice(1).flatMap(([lo, hi], i) => ((lo - ends[i][0]) * (hi - ends[i][1]) < 0 ? [] : [say(s.cols[i + 1], "הקולות החיצוניים צריכים לזוז בכיוונים הפוכים")]));
    }
    case "mirror": {
      const axis = midiOf(note(w.axis));
      return s.cols.flatMap((c) => {
        const x = midis(c);
        return x.every((n) => x.includes(2 * axis - n)) ? [] : [say(c, `הקולות לא במרחק שווה מ${he(note(w.axis))}`)];
      });
    }
    case "parallel": {
      const steps = (c: number) => midis(c).slice(1).map((x) => x - midis(c)[0]).join();
      const first = steps(s.cols[0]);
      return s.cols.filter((c) => steps(c) !== first).map((c) => say(c, "המרווחים כאן שונים מאלה של האקורד הראשון"));
    }
    case "planing": {
      const pcs = spell(`${w.tonic}0`, w.scale).map((p) => mod12(midiOf(p)));
      const place = (x: number) => pcs.indexOf(mod12(x));
      const shape = (c: number) => midis(c).slice(1).map((x) => (place(x) - place(midis(c)[0]) + pcs.length) % pcs.length).join();
      const first = shape(s.cols[0]);
      return s.cols.filter((c) => midis(c).some((x) => place(x) < 0) || shape(c) !== first).map((c) => say(c, "לא כל הקולות זזו אותו מספר צעדים בסולם"));
    }
    case "leap":
      return s.lines.flatMap((l) => l.notes.slice(1).flatMap((n, i) => (Math.abs(midiOf(n.p) - midiOf(l.notes[i].p)) > w.max ? [say(n.col, `הקפיצה אל ${he(n.p)} גדולה מ${SEMI_HE[w.max]}`)] : [])));
    case "still":
      return s.lines.flatMap((l) => l.notes.slice(1).flatMap((n, i) => (midiOf(n.p) === midiOf(l.notes[i].p) ? [say(n.col, `${he(n.p)} חוזר מיד`)] : [])));
    case "low":
      return s.cols.flatMap((c) => {
        const x = midis(c);
        return x.length > 1 && x[1] - x[0] < w.min ? [say(c, `בין שני הצלילים הנמוכים צריכה להיות לפחות ${SEMI_HE[w.min]}`)] : [];
      });
    case "gaps":
      return s.cols.flatMap((c) => {
        const x = midis(c);
        return x.slice(1).some((n, i) => n - x[i] < w.min) ? [say(c, `בין כל שני צלילים שכנים צריכה להיות לפחות ${SEMI_HE[w.min] ?? "נונה"}`)] : [];
      });
    case "without":
      return s.cols.flatMap((c) => {
        const x = midis(c);
        const bad = w.tension.find((t) => x.some((a, i) => x.slice(i + 1).some((b) => tensionOf(b - a) === t)));
        return bad ? [say(c, `נשמע כאן ${TENSION_HE[bad]}`)] : [];
      });
    case "count":
      return s.cols.flatMap((c) => {
        const n = new Set(midis(c).map(mod12)).size;
        return n === w.n ? [] : [say(c, `צריך כאן ${w.n} צלילים שונים, ויש ${n}`)];
      });
    case "has": {
      const want = w.notes.split(/\s+/);
      if (w.only) {
        const pcs = want.map((t) => pcsOfText(t)[0]);
        const out = s.lines.flatMap((l) => l.notes.filter((n) => !pcs.includes(mod12(midiOf(n.p)))));
        if (out.length) return out.map((n) => say(n.col, `${he(n.p)} לא שייך לצלילים שנבחרו`));
      }
      const missing = want.filter((t) => !s.cols.some((c) => midis(c).map(mod12).includes(pcsOfText(t)[0])));
      return missing.length ? [say(s.cols.length === 1 ? s.cols[0] : [], `חסר ${missing.map(namesHe).join(", ")}`)] : [];
    }
    case "bass":
    case "top": {
      const want = w.notes.split(/\s+/);
      return s.cols.flatMap((c, i) => {
        const x = midis(c);
        const got = mod12(w.rule === "bass" ? x[0] : x[x.length - 1]);
        const t = want[want.length === 1 ? 0 : i];
        return !t || got === pcsOfText(t)[0] ? [] : [say(c, `${w.rule === "bass" ? "הבס" : "הקול העליון"} כאן הוא ${namesHe(t)}`)];
      });
    }
    case "row": {
      const want = pcsOfText(w.notes);
      const got = s.lines.flatMap((l) => l.notes);
      return got.flatMap((n, i) => (mod12(midiOf(n.p)) === want[i % want.length] ? [] : [say(n.col, `בשורה מגיע כאן ${namesHe(w.notes.split(/\s+/)[i % want.length])}`)]));
    }
    case "line": {
      const want = w.notes.split(/\s+/);
      return s.lines.flatMap((l) => l.notes).flatMap((n, i) => (want[i] && mod12(midiOf(n.p)) !== pcsOfText(want[i])[0] ? [say(n.col, `כאן צריך ${namesHe(want[i])}`)] : []));
    }
    case "ornaments": {
      const got = ornaments(m, w.voices?.[0]);
      return s.cols.flatMap((c, i) => (w.are[i] && got[c] !== w.are[i] ? [say(c, w.are[i] === "chord" ? "כאן צריך צליל של האקורד" : `כאן צריך קישוט מסוג ${ORNAMENT_HE[w.are[i] as Ornament]}`)] : []));
    }
    case "once": {
      const heard = new Set<number>();
      return s.cols.flatMap((c) => {
        const now = s.fresh(c);
        const again = now.filter((p) => heard.has(mod12(midiOf(p))));
        now.forEach((p) => heard.add(mod12(midiOf(p))));
        if (heard.size === 12) heard.clear();
        return again.map((p) => say(c, `${he(p)} כבר נשמע, ועוד לא נשמעו כל שנים־עשר הצלילים`));
      });
    }
    case "hold": {
      const want = pcsOfText(w.notes);
      return s.cols.filter((c) => want.some((x) => !midis(c).map(mod12).includes(x))).map((c) => say(c, `${namesHe(w.notes)} צריך להמשיך גם כאן`));
    }
    case "span":
      return s.cols.flatMap((c) => {
        const x = midis(c);
        return x[x.length - 1] - x[0] > w.max ? [say(c, "האקורד רחב מדי")] : [];
      });
    case "apart":
      return s.cols.flatMap((c) => {
        const x = midis(c);
        return x.length > 1 && mod12(x[x.length - 1] - x[0]) !== mod12(w.semis) ? [say(c, `המרחק בין הקולות צריך להיות ${SEMI_HE[w.semis]}`)] : [];
      });
    case "peak":
      return s.lines.flatMap((l) => {
        const top = Math.max(...l.notes.map((n) => midiOf(n.p)));
        const at = l.notes.filter((n) => midiOf(n.p) === top);
        return at.length > 1 ? [say(at[1].col, "הצליל הגבוה ביותר צריך להופיע פעם אחת")] : [];
      });
    case "fn": {
      const home = pcsOfText(w.tonic)[0];
      return s.cols.flatMap((c, i) => {
        const want = w.are[w.are.length === 1 ? 0 : i];
        const at = centreOf(midis(c));
        return !want || (at !== null && fnOf(at, home) === want) ? [] : [say(c, `כאן צריך ${FN_HE[want]}, מהציר שלה`)];
      });
    }
    case "moves":
      return s.lines.flatMap((l) => l.notes.slice(1).flatMap((n, i) => {
        const by = Math.abs(midiOf(n.p) - midiOf(l.notes[i].p));
        return w.semis.includes(by) ? [] : [say(n.col, `הצעד אל ${he(n.p)} הוא ${by === 1 ? "חצי טון" : `${by} חצאי טונים`}`)];
      }));
    case "stack":
      return s.cols.flatMap((c) => (stepsOf(midis(c)).join() === w.semis.join() ? [] : [say(c, `מלמטה למעלה צריך ${w.semis.map((x) => SEMI_HE[x] ?? "נונה קטנה").join(", ")}`)]));
    case "widen":
      return s.lines.flatMap((l) => {
        const by = l.notes.slice(1).map((n, i) => Math.abs(midiOf(n.p) - midiOf(l.notes[i].p)));
        return by.slice(1).flatMap((x, i) => ((w.how === "wider" ? x > by[i] : x < by[i]) ? [] : [say(l.notes[i + 2].col, `כאן המרווח צריך להיות ${w.how === "wider" ? "גדול יותר" : "קטן יותר"} מקודמו`)]));
      });
    case "golden": {
      const r = readMusic(m);
      const long = Math.max(...r.voices.map((v) => v.notes.reduce((a, n) => a + n.dur, 0)));
      const at = long * (w.sign === "+" ? 0.618 : 0.382);
      const top = Math.max(...s.cols.flatMap(midis));
      const c = s.cols.find((x) => midis(x).includes(top))!;
      return Math.abs(r.onsets[c] - at) <= (w.within ?? 1) ? [] : [say(c, `השיא צריך להגיע ${w.sign === "+" ? "אחרי החלק הארוך" : "אחרי החלק הקצר"}`)];
    }
  }
}

export const checkMusic = (m: Music, want: Want[]): Remark[] => want.flatMap((w) => checkRule(m, w));

/** A row in text that really holds the twelve notes. */
export const goodRow = (text: string) => isRow(pcsOfText(text));

/** The distance between two spelled notes on the staff, for moving lines. */
export const staffSteps = (a: SpelledPitch, b: SpelledPitch) => diaOf(b) - diaOf(a);
