/** Words: what a note does, and what sets one idea apart from the others. */

import { IV_NUMBER_HE, IV_QUALITY_HE, SpelledPitch, diaOf, intervalBetween, midiOf, nameHeOf } from "../../workbook/pitch";
import type { Idea } from "./compose";
import { bondStory, bondText } from "./modern";
import { Reading, barNumber, unitOf } from "./judge";
import { Kind, Line, Score, agrees, barOf, beatOf, degreeOf, soundingAt } from "./score";
import type { Role } from "./search";

export const VOICES_HE: Record<number, string[]> = { 2: ["עליון", "תחתון"], 3: ["עליון", "אמצעי", "תחתון"], 4: ["סופרן", "אלט", "טנור", "בס"] };
export const KIND_HE: Record<Kind, string> = { 1: "סוג ראשון", 2: "סוג שני", 3: "סוג שלישי", 4: "סוג רביעי", 5: "סוג חמישי" };

const ROLE_NAME: Record<Role, string> = {
  free: "קונסוננס", passing: "צליל עובר", neighbour: "צליל שכן", double: "שכן כפול", cambiata: "קמביאטה", suspension: "השהיה",
  seventh: "ספטימה מעל הבס", appoggiatura: "אפוג'טורה", chromatic: "מעבר כרומטי", sharp: "דיסוננס חד",
};
const ROLE_TEXT: Record<Role, string> = {
  free: "",
  passing: "הוא ממלא בצעד את הדרך בין שני קונסוננסים.",
  neighbour: "הוא יוצא בצעד מצליל וחוזר אליו.",
  double: "שני השכנים, העליון והתחתון, מקיפים צליל אחד.",
  cambiata: "הוא נכנס בצעד, קופץ טרצה באותו כיוון וחוזר בצעד.",
  suspension: "הוא נשאר מהפעמה הקודמת כשהקול השני זז, ויורד בצעד אל הפתרון.",
  seventh: "דיסוננס של אקורד: הוא נכנס בחופשיות ויורד בצעד.",
  appoggiatura: "דיסוננס על הפעמה שנפתר בצעד למטה.",
  chromatic: "חצי טון בדרך בין שני צלילי הסולם.",
  sharp: "חיכוך של חצי טון. כאן הוא חלק מהצבע, ולא חייבים לפתור אותו.",
};

/** The name of an interval, octaves left out. */
export function intervalHe(a: SpelledPitch, b: SpelledPitch): string {
  const [low, high] = midiOf(a) <= midiOf(b) ? [a, b] : [b, a];
  const size = diaOf(high) - diaOf(low) + 1;
  const down = size > 10 ? Math.floor((size - 1) / 7) - ((size - 1) % 7 === 0 ? 1 : 0) : 0;
  const iv = intervalBetween(low, { ...high, octave: high.octave - down });
  return iv ? (iv.size === 1 && iv.quality === "perfect" ? "אוניסון" : `${IV_NUMBER_HE[iv.size - 1]} ${IV_QUALITY_HE[iv.quality]}`) : "";
}

const MOTION: Record<string, string> = { contrary: "הקולות נעים בכיוונים מנוגדים", similar: "הקולות נעים באותו כיוון", parallel: "הקולות נעים במקביל" };

export type Story = { name: string; role: string; lines: string[]; unit?: string; /** the book the unit is in */ book?: "twentieth" };

export function storyOf(s: Score, reading: Reading, voice: number, note: number): Story {
  const n = s.lines[voice][note];
  const p = n.p!;
  const role = reading.roles[voice][note] ?? "free";
  const names = VOICES_HE[s.lines.length];
  const lines: string[] = [];
  if (ROLE_TEXT[role]) lines.push(ROLE_TEXT[role]);
  // a suspension is heard against the note that moved under it
  const t = role === "suspension" ? (s.lines.flatMap((l, v) => (v === voice ? [] : l.filter((x) => x.p && x.at > n.at && x.at < n.at + n.dur).map((x) => x.at))).sort((a, b) => a - b)[0] ?? n.at) : n.at;
  const others = s.lines.flatMap((l, v) => {
    const i = v === voice ? -1 : soundingAt(l, t);
    return i >= 0 && l[i].p ? [{ v, i, p: l[i].p! }] : [];
  });
  if (others.length) lines.push(others.map((o) => `${intervalHe(p, o.p)} עם ${nameHeOf(o.p)}${others.length > 1 ? ` (${names[o.v]})` : ""}`).join(", ") + ".");
  const before = s.lines[voice][note - 1]?.p;
  if (s.lines.length === 2 && before && others.length) {
    const o = others[0];
    const l = s.lines[o.v];
    if (l[o.i].at === n.at && l[o.i - 1]?.p) {
      const [x, y] = [Math.sign(midiOf(p) - midiOf(before)), Math.sign(midiOf(o.p) - midiOf(l[o.i - 1].p!))];
      if (x && y) lines.push(MOTION[x !== y ? "contrary" : diaOf(p) - diaOf(before) === diaOf(o.p) - diaOf(l[o.i - 1].p!) ? "parallel" : "similar"] + ".");
    }
  }
  if (s.bond) {
    const b = bondStory(s, voice, note);
    return { name: nameHeOf(p), role: b.role, lines: b.line ? [b.line, ...lines] : lines, unit: b.unit, book: "twentieth" };
  }
  // the clash may belong to somebody else: then this note is the one that stands
  const guest = role === "free" ? others.find((o) => reading.roles[o.v][o.i] !== "free" && reading.roles[o.v][o.i] && !agrees(p, o.p)) : undefined;
  if (guest) lines.push(`הדיסוננס כאן הוא ${nameHeOf(guest.p)}: ${ROLE_NAME[reading.roles[guest.v][guest.i]!]}.`);
  const name = guest ? "צליל יציב" : ROLE_NAME[role];
  return { name: nameHeOf(p), role: `${voice === s.given ? "המנגינה · " : ""}${name} · דרגה {${degreeOf(s.key, p)}}`, lines, unit: unitOf(role) };
}

/* ---- telling the ideas apart ---- */

type Facts = { steps: number; leaps: number; contrary: number; notes: number; held: number; chroma: number; seventh: number; high: number; peak: number; wide: number; late: number };

function factsOf(s: Idea, reading: Reading): Facts {
  const added = s.lines.flatMap((l, v) => (v === s.given ? [] : [{ l, v }]));
  let [steps, moves, leaps, contrary, both] = [0, 0, 0, 0, 0];
  const other = s.lines[s.given];
  for (const { l } of added)
    l.forEach((x, i) => {
      const y = l[i - 1];
      if (!x.p || !y?.p) return;
      const d = Math.abs(diaOf(x.p) - diaOf(y.p));
      moves += 1;
      if (d === 1) steps += 1;
      if (d >= 3) leaps += 1;
      const [a, b] = [other[soundingAt(other, x.at)]?.p, other[soundingAt(other, y.at)]?.p];
      if (a && b && midiOf(a) !== midiOf(b)) {
        both += 1;
        if (Math.sign(midiOf(a) - midiOf(b)) !== Math.sign(midiOf(x.p) - midiOf(y.p))) contrary += 1;
      }
    });
  const count = (...r: Role[]) => reading.roles.flat().filter((x) => x && r.includes(x)).length;
  const main = added[0].l;
  const dia = main.flatMap((x) => (x.p ? [diaOf(x.p)] : []));
  const top = Math.max(...dia);
  return {
    steps: steps / Math.max(1, moves), leaps, contrary: contrary / Math.max(1, both), notes: added.reduce((a, { l }) => a + l.filter((x) => x.p).length, 0),
    held: count("suspension"), chroma: count("chromatic"), seventh: count("seventh", "appoggiatura"),
    high: dia.reduce((a, b) => a + b, 0) / dia.length, peak: barNumber(s, main.find((x) => x.p && diaOf(x.p) === top)!.at), wide: top - Math.min(...dia), late: main[0].p ? 0 : main[0].dur,
  };
}

const many = (n: number, one: string, more: string) => (n === 1 ? one : `${n} ${more}`);
const BY: Record<number, string> = { 0: "באוניסון", 3: "בקוורטה", 4: "בקווינטה" };

/** A canon or an imitation, in words: what to call it, and how it goes. */
export function echoText(s: Idea): { title: string; text: string } | null {
  if (!s.echo) return null;
  const { by, delay, notes, voice } = s.echo;
  const size = Math.abs(by) % 7;
  const at = by !== 0 && size === 0 ? "באוקטבה" : `${BY[size]}${size ? (by > 0 ? " למעלה" : " למטה") : ""}`;
  const bar = barOf(s.meter);
  const beats = delay / beatOf(s.meter);
  const when = delay === bar ? "תיבה אחת" : delay === 2 * bar ? "שתי תיבות" : beats === 1 ? "פעמה אחת" : beats === 2 ? "שתי פעמות" : `${beats} פעמות`;
  const most = notes >= s.lines[s.given].filter((x) => x.p).length * 0.6;
  return { title: `${most ? "קאנון" : "חיקוי"} ${at}`, text: `${s.lines.length > 2 ? `${VOICES_HE[s.lines.length][voice]}, ` : ""}${notes} צלילים, ${when} אחרי` };
}

/** A title and a line for every idea: whatever is most its own. */
export function captions(ideas: Idea[], readings: Reading[]): { title: string; text: string }[] {
  const facts = ideas.map((x, i) => factsOf(x, readings[i]));
  const used = new Set<string>();
  return ideas.map((idea, i) => {
    const f = facts[i];
    const mean = (k: keyof Facts) => facts.reduce((a, x) => a + x[k], 0) / facts.length;
    const over = (k: keyof Facts, scale: number) => (f[k] - mean(k)) / scale;
    const names: [string, number][] = [
      ["שרשרת השהיות", f.held >= 3 ? over("held", 1.5) + 0.3 : -9],
      ["קו בצעדים", f.steps > 0.65 ? over("steps", 0.12) + 0.2 : -9],
      ["קו עם קפיצות", f.leaps >= 2 ? over("leaps", 1.5) : -9],
      ["תנועה נגדית", f.contrary > 0.55 ? over("contrary", 0.12) + 0.1 : -9],
      ["צבע כרומטי", f.chroma ? over("chroma", 1) + 0.2 : -9],
      ["מתח ופתרון", f.seventh >= 2 ? over("seventh", 1.2) : -9],
      ["עומד גבוה", over("high", 2) - 0.1],
      ["עומד נמוך", -over("high", 2) - 0.1],
      ["מנעד רחב", f.wide >= 8 ? over("wide", 2) - 0.1 : -9],
      ["מנעד צר", f.wide <= 6 ? -over("wide", 2) - 0.1 : -9],
      ["תנועה ערה", over("notes", 4)],
      ["תנועה רגועה", -over("notes", 4)],
      ["כניסה מאוחרת", f.late > 0 ? over("late", 8) : -9],
      ["שיא מוקדם", -over("peak", 2) - 0.2],
      ["שיא מאוחר", over("peak", 2) - 0.2],
      ["דרך אחרת", -5],
      ["עוד דרך", -6],
    ];
    const pick = names.filter(([n]) => !used.has(n)).sort((a, b) => b[1] - a[1])[0]?.[0] ?? `רעיון ${i + 1}`;
    const echo = echoText(idea) ?? bondText(idea, VOICES_HE[idea.lines.length]);
    const title = echo?.title ?? pick;
    if (!echo) used.add(title);
    const parts = [
      echo?.text,
      f.held && many(f.held, "השהיה אחת", "השהיות"),
      f.chroma && many(f.chroma, "מעבר כרומטי אחד", "מעברים כרומטיים"),
      !idea.bond?.mirror && !idea.bond?.forms && `${Math.round(f.steps * 100)}% צעדים`,
      `שיא בתיבה ${Math.max(1, f.peak)}`,
    ].filter(Boolean);
    return { title, text: parts.join(" · ") };
  });
}

/** Where the search was stopped. */
export function stuckText(line: Line, s: Pick<Score, "meter" | "upbeat">, t: number | null): string {
  if (t === null) return "לא יצא קונטרפונקט נקי עם ההגדרות האלה.";
  const i = soundingAt(line, t);
  const p = i >= 0 ? line[i].p : null;
  return `לא נמצאה דרך נקייה לעבור את תיבה ${Math.max(1, Math.floor((t - s.upbeat) / barOf(s.meter)) + 1)}${p ? `, סביב ${nameHeOf(p)}` : ""}.`;
}
