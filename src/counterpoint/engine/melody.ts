/** A single line, before any second voice joins it: the cantus firmus.
 *
 *  "error" is what the line cannot do and still be a cantus; "warning" is
 *  advice, and never blocks a solution. `chordIndex` is the note a remark
 *  belongs to, `notes` every note it is about. Later units reuse the same
 *  checks for the added voices, where some of them are looser. */

import { Violation, melodicFault } from "../../engine/voiceLeading";
import { Key, SpelledPitch, degreePitch, diaOf, intervalBetween, ivNameHe, midiOf, nameHeOf } from "../../workbook/pitch";

export type LineRemark = Violation & { notes: number[] };

const spelled = (p: { letter: number; alter: number }, q: { letter: number; alter: number }) =>
  p.letter === q.letter && p.alter === q.alter;

/** Signed staff steps from one note to the next: +1 a step up, -2 a third down. */
export const movesOf = (line: SpelledPitch[]): number[] => line.slice(1).map((q, i) => diaOf(q) - diaOf(line[i]));

export const isLeap = (move: number) => Math.abs(move) >= 2;

/** Notes a leap arrives at. */
export const leapsOf = (line: SpelledPitch[]): number[] => movesOf(line).flatMap((m, i) => (isLeap(m) ? [i + 1] : []));

/** The highest note's places in the line; one is what we want. */
export function peaksOf(line: SpelledPitch[]): number[] {
  const top = Math.max(...line.map(midiOf));
  return line.flatMap((p, i) => (midiOf(p) === top ? [i] : []));
}

/** Where the line changes direction, with both of its ends. */
export function turnsOf(line: SpelledPitch[]): number[] {
  const moves = movesOf(line).map(Math.sign);
  return line.flatMap((_, i) => (i === 0 || i === line.length - 1 || moves[i - 1] !== moves[i] ? [i] : []));
}

const COUNT_HE = ["", "", "שני", "שלושה", "ארבעה", "חמישה", "שישה", "שבעה", "שמונה", "תשעה", "עשרה"];

export function checkCantus(key: Key, line: SpelledPitch[]): LineRemark[] {
  const out: LineRemark[] = [];
  const say = (rule: Violation["rule"], severity: Violation["severity"], notes: number[], message: string, at = notes[notes.length - 1]) =>
    out.push({ rule, severity, chordIndex: at, voices: ["s"], notes, message });
  const n = line.length;
  const last = n - 1;
  const moves = movesOf(line);
  const span = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => a + i);

  /* ---- the scale ---- */
  const degree = (d: number, form: "natural" | "melodic" = "natural") => degreePitch(key, d, 4, form);
  const seventh = degree(7, "melodic");
  const sixth = degree(6, "melodic");
  const natural = [1, 2, 3, 4, 5, 6, 7].map((d) => degree(d));
  line.forEach((p, i) => {
    if (natural.some((q) => spelled(p, q))) return;
    if (key.mode === "minor" && spelled(p, seventh)) {
      if (i !== last - 1) say("scale", "error", [i], `${nameHeOf(p)} שייך רק לצליל שלפני האחרון. באמצע הקו המינור נשאר טבעי`);
    } else if (key.mode === "minor" && spelled(p, sixth)) {
      if (!(i === last - 2 && spelled(line[last - 1], seventh))) say("scale", "error", [i], `${nameHeOf(p)} מופיע רק בדרך אל ${nameHeOf(seventh)} שלפני הסיום`);
    } else say("scale", "error", [i], `${nameHeOf(p)} לא שייך לסולם`);
  });

  /* ---- beginning and end ---- */
  const tonic = degree(1);
  if (!spelled(line[0], tonic)) say("frame", "error", [0], `הקו נפתח בטוניקה, ${nameHeOf(tonic)}`);
  if (!spelled(line[last], tonic)) say("frame", "error", [last], `הקו מסתיים בטוניקה, ${nameHeOf(tonic)}`);
  else if (Math.abs(moves[last - 1]) !== 1) {
    if (moves[last - 1] !== 0) say("frame", "error", [last - 1, last], "אל הצליל האחרון נכנסים בצעד. אחרי קפיצה האוזן מחכה להמשך");
  } else if (moves[last - 1] === 1 && midiOf(line[last]) - midiOf(line[last - 1]) === 2)
    say("frame", "error", [last - 1, last], `מלמטה נכנסים לטוניקה בחצי טון: ${nameHeOf(seventh)} במקום ${nameHeOf(line[last - 1])}`, last - 1);
  if (Math.abs(moves[last - 2]) > 2) say("frame", "error", [last - 2, last - 1], "אל הצליל שלפני האחרון נכנסים בצעד, או לכל היותר בטרצה");

  /* ---- from note to note ---- */
  let bad = new Set<number>(); // moves already named as forbidden
  for (let i = 1; i < n; i++) {
    const [p, q] = [line[i - 1], line[i]];
    if (midiOf(p) === midiOf(q)) {
      say("repeat", "error", [i - 1, i], `${nameHeOf(q)} חוזר מיד, והקו נעצר`);
      continue;
    }
    const iv = intervalBetween(p, q);
    if (melodicFault(p, q) || !iv || iv.quality === "dim" || iv.quality === "aug") {
      bad = bad.add(i);
      const chromatic = diaOf(p) === diaOf(q);
      const name = chromatic ? "חצי טון כרומטי" : iv ? ivNameHe(iv.size, iv.quality) : "קפיצה של יותר מאוקטבה";
      say("melodic", "error", [i - 1, i], `${name} בין ${nameHeOf(p)} ל${nameHeOf(q)}. קשה לשיר את זה`);
    }
  }

  /* ---- leaps ---- */
  const leap = (i: number) => i >= 1 && i < n && isLeap(moves[i - 1]);
  const dir = (i: number) => Math.sign(moves[i - 1] ?? 0);
  for (let i = 1; i < n; i++) {
    if (!leap(i) || bad.has(i)) continue;
    const size = Math.abs(moves[i - 1]) + 1;
    const onward = i < last && dir(i + 1) === dir(i);
    if (leap(i + 1) && onward && !bad.has(i + 1)) say("leaps", "error", [i - 1, i, i + 1], "שתי קפיצות רצופות באותו כיוון");
    else if (leap(i + 1) && leap(i + 2) && !leap(i - 1)) say("leaps", "error", span(i - 1, i + 2), "שלוש קפיצות ברצף. הקו מתפרק לצלילים בודדים");
    else if (size >= 4 && onward && !leap(i + 1))
      say("leap", size >= 5 ? "error" : "warning", [i - 1, i, i + 1], `אחרי קפיצת ${size === 4 ? "קוורטה" : size === 5 ? "קווינטה" : size === 6 ? "סקסטה" : "אוקטבה"} ממשיכים בכיוון ההפוך, רצוי בצעד`);
    if (size >= 5 && i >= 2 && dir(i - 1) === dir(i) && !leap(i - 1))
      say("leap", "warning", [i - 2, i - 1, i], "קפיצה גדולה נשמעת טוב יותר כשהיא באה בכיוון הפוך לתנועה שלפניה");
  }
  const leaps = leapsOf(line);
  const wide = leaps.filter((i) => Math.abs(moves[i - 1]) >= 4);
  const steps = moves.filter((m) => Math.abs(m) === 1).length;
  if (!leaps.length) say("variety", "error", [], "אין אף קפיצה. קאנטוס צריך שתיים עד ארבע", -1);
  else if (leaps.length > steps) say("variety", "error", leaps, "יש יותר קפיצות מצעדים, והקו מאבד רצף", -1);
  else if (leaps.length === 1) say("variety", "warning", leaps, "יש רק קפיצה אחת. שתיים או שלוש יתנו לקו יותר אופי", -1);
  else if (leaps.length > 4) say("variety", "warning", leaps, `יש ${leaps.length} קפיצות. בדרך כלל מספיקות שלוש או ארבע`, -1);
  if (wide.length > 2) say("variety", "warning", wide, "יש יותר משתי קפיצות של קווינטה ומעלה", -1);

  /* ---- the climax ---- */
  const peaks = peaksOf(line);
  const summits = peaks.filter((i) => !peaks.includes(i - 1));
  const top = line[peaks[0]];
  if (summits.length > 1) {
    const ends = summits.every((i) => i === 0 || i === last);
    say("climax", "error", summits, ends ? "הקו לא עולה מעל הצליל הראשון, ואין לו שיא" : `הצליל הגבוה ביותר, ${nameHeOf(top)}, חוזר. שיא מופיע פעם אחת`);
  } else if (summits[0] === 0 || summits[0] === last) say("climax", "error", summits, "השיא נמצא בקצה הקו. הוא צריך להיות יעד שבאמצע הדרך");
  else if (spelled(top, seventh)) say("climax", "error", summits, `השיא על הצליל המוביל ${nameHeOf(top)}: האוזן מחכה לטוניקה שמעליו`);
  else if (summits[0] === last - 1) say("climax", "warning", summits, "השיא מגיע רגע לפני הסוף, ואין לקו זמן לרדת ממנו");

  const low = Math.min(...line.map(diaOf));
  if (Math.max(...line.map(diaOf)) - low > 9)
    say("range", "error", [line.findIndex((p) => diaOf(p) === low), peaks[0]], "יותר מדצימה בין הנמוך לגבוה", peaks[0]);

  /* ---- long motions in one direction ---- */
  const turns = turnsOf(line);
  for (let k = 1; k < turns.length; k++) {
    const [a, b] = [turns[k - 1], turns[k]];
    const tones = b - a + 1;
    if (tones < 3) continue;
    const iv = intervalBetween(line[a], line[b]);
    const inside = span(a + 1, b).some((i) => bad.has(i));
    if (!inside && iv && (iv.size === 7 || iv.size === 9 || iv.quality === "aug" || iv.quality === "dim"))
      // the more notes in between, the less the ear ties the two ends together
      say("outline", tones <= 4 ? "error" : "warning", [a, b], `${nameHeOf(line[a])} ו${nameHeOf(line[b])} הם קצות התנועה, וביניהם ${ivNameHe(iv.size, iv.quality)}`);
    if (tones >= 6) say("run", "warning", span(a, b), `${COUNT_HE[tones] ?? tones} צלילים באותו כיוון. אחרי חמישה כדאי לפנות`);
  }
  if (turns.length === 3 && leaps.length) say("variety", "warning", [], "הקו משנה כיוון רק בשיא. עוד פנייה או שתיים יוסיפו עניין", -1);

  /* ---- balance: nothing takes over ---- */
  const count = new Map<number, number[]>();
  line.forEach((p, i) => count.set(midiOf(p), [...(count.get(midiOf(p)) ?? []), i]));
  for (const at of count.values())
    if (at.length > Math.max(3, n * 0.3)) say("static", "warning", at, `${nameHeOf(line[at[0]])} מופיע ${at.length} פעמים ומשתלט על הקו`);

  const same = (a: number, b: number, len: number) => span(0, len - 1).every((x) => moves[a + x] === moves[b + x]);
  for (let i = 0; i < n; i++) {
    // three plain steps are nobody's motif, unless the next three follow at their heels
    const plain = Math.abs(moves[i]) === 1 && moves[i] === moves[i + 1] && Math.abs(moves[i + 2]) > 2;
    const three = i + 5 < n && !plain && same(i, i + 3, 2) && new Set(moves.slice(i, i + 5).map(Math.sign)).size > 1;
    const two = i + 5 < n && moves[i] === moves[i + 2] && moves[i] === moves[i + 4] && moves[i + 1] === moves[i + 3] && Math.sign(moves[i]) !== Math.sign(moves[i + 1]);
    if (!three && !two) continue;
    const exact = midiOf(line[i]) === midiOf(line[i + (three ? 3 : 2)]);
    say("pattern", "warning", span(i, i + 5), exact ? "אותה קבוצת צלילים חוזרת, כאילו הקו מתחיל מחדש" : "אותה תבנית חוזרת בגובה אחר, והקו נשמע כמו סקוונצה");
    break;
  }

  return out.sort((a, b) => (a.severity === b.severity ? a.chordIndex - b.chordIndex : a.severity === "error" ? -1 : 1));
}
