/** What is said of a chart, of a way to play it, and of one chord in its place. */

import { memberOf, readSymbol, sortOf } from "../../../twentieth/engine/symbols";
import { Key, nameHeOf } from "../../../workbook/pitch";
import { Change, Chart, Load, Tune, centresIn, heardIn, idOf, inKey, mod12, symOf } from "./changes";
import type { Way } from "./ways";

export const JAZZ_HINT = "אקורד מחזיק תיבה או חצי תיבה, והמנגינה היא הצבע שלו: 9, 11 או 13.";
export const LOADS: { id: Load; label: string; hint: string }[] = [
  { id: 1, label: "אקורד לתיבה", hint: "מעט אקורדים, כמעט כולם מהסולם." },
  { id: 2, label: "ii–V ותחליפים", hint: "דומיננטות מקבלות ii לפניהן, ואפשר להחליף אותן בדומיננטה במרחק טריטון." },
  { id: 3, label: "שלושה מרכזים", hint: "הרעיון של קולטריין: שלושה בתים במרחק טרצה גדולה, ולכל בית הדומיננטה שלו." },
];
export const WAYS_HE: { id: Way; label: string; hint: string; unit: string }[] = [
  { id: "shell", label: "שלד", hint: "ביד שמאל שורש ועוד צליל אחד: הטרצה או הספטימה. נשאר הרבה אוויר.", unit: "16" },
  { id: "rootless", label: "בלי שורש", hint: "ביד שמאל ארבעה צלילים צמודים סביב דו האמצעי. הבס שייך לנגן אחר.", unit: "04" },
  { id: "upper", label: "מבנים עליונים", hint: "המנגינה היא הצליל העליון של משולש, והמשולש מוסיף צבע לאקורד שמתחתיו.", unit: "09" },
  { id: "block", label: "אקורדי בלוק", hint: "כל צליל של המנגינה מביא איתו שלושה קולות. צליל עובר מקבל אקורד מוקטן.", unit: "15" },
];

const he = (root: string) => nameHeOf(readSymbol(root).root);

/* ---------------- one chord ---------------- */

export type Job = "home" | "centre" | "dominant" | "secondary" | "sub" | "back" | "two" | "twoSub" | "dim" | "late" | "own" | "borrowed";
/** What a chord does between its neighbours. */
export function jobOf(changes: Change[], i: number, key: Key): Job {
  const [prev, c, next] = [changes[i - 1], changes[i], changes[i + 1]];
  const d = next ? mod12(next.rel - c.rel) : -1;
  const minor = key.mode === "minor";
  if (idOf(c) === (minor ? "0min" : "0maj")) return "home";
  if (c.q === "maj" && prev?.q === "dom" && mod12(c.rel - prev.rel) === 5 && !inKey(c, key)) return "centre";
  if (c.q === "dom") {
    if (d === 5) return next.rel === 0 && c.rel === 7 ? "dominant" : "secondary";
    if (d === 11) return "sub";
    if (c.rel === 10 && next?.rel === 0 && !minor) return "back";
    return c.rel === 7 ? "dominant" : "late";
  }
  if (next?.q === "dom" && (c.q === "min" || c.q === "hd")) {
    if (d === 5) return "two";
    if (d === 11) return "twoSub";
  }
  if (c.q === "dim" && (d === 1 || d === 11)) return "dim";
  return inKey(c, key) ? "own" : "borrowed";
}

const ROLE: Record<Job, string> = {
  home: "הבית", centre: "בית אחר", dominant: "הדומיננטה", secondary: "דומיננטה לאקורד הבא", sub: "תחליף טריטון", back: "הכניסה האחורית", two: "ii לפני דומיננטה", twoSub: "ii לפני תחליף",
  dim: "מוקטן מחבר", late: "דומיננטה שמחכה", own: "אקורד מהסולם", borrowed: "צבע מבחוץ",
};
const UNIT: Record<Job, string> = { home: "02", centre: "19", dominant: "01", secondary: "19", sub: "05", back: "19", two: "01", twoSub: "05", dim: "19", late: "19", own: "06", borrowed: "19" };

const MEMBER: Record<string, string> = { "1": "השורש", "3": "הטרצה", "4": "הקוורטה", "5": "הקווינטה", "6": "הסקסטה", "7": "הספטימה" };
const member = (m: string) => MEMBER[m] ?? `ה־${m}`;
/** What the melody is to the chord: its longest note, or the first of the long ones. */
export function melodyIs(t: Tune, c: Change, sym = symOf(c)): string {
  const s = readSymbol(sym);
  const main = heardIn(t, c.start, c.dur).sort((a, b) => b.w - a.w)[0];
  return memberOf(s, 60 + main.x);
}

export type Story = { role: string; lines: string[]; unit: string };
export function storyOf(t: Tune, chart: Chart, i: number, sym: string): Story {
  const { changes } = chart;
  const c = changes[i];
  const next = changes[i + 1];
  const job = jobOf(changes, i, t.key);
  const s = readSymbol(sym);
  const to = next ? he(next.root) : "";
  const says: Record<Job, string> = {
    home: next ? "כאן נחים לרגע." : "כאן המנגינה נגמרת, והאקורד נח.",
    centre: `${he(c.root)} הוא בית לרגע, כי הדומיננטה שלו הגיעה לפניו.`,
    dominant: next?.rel === 0 ? "מושך הביתה: הבס יורד בקווינטה." : "מושך הביתה, אבל הבית לא מגיע מיד.",
    secondary: `מתנהג כמו הדומיננטה של ${to}. הבס יורד אליו בקווינטה.`,
    sub: `הדומיננטה הרגילה לפני ${to} נמצאת במרחק טריטון מכאן. לשתיהן אותן טרצה וספטימה, וכאן הבס יורד בחצי טון.`,
    back: "דומיננטה שמגיעה הביתה מלמטה: הבס עולה בטון.",
    two: `מכין את הדומיננטה שאחריו, על ${to}.`,
    twoSub: `מכין את התחליף שאחריו, על ${to}. הבס יורד בחצי טון.`,
    dim: `מחבר בין שני אקורדים: הבס זז בחצי טון אל ${to}.`,
    late: "דומיננטה שלא נפתרת מיד. המתח נשאר באוויר.",
    own: "כל הצלילים שלו מהסולם.",
    borrowed: "אקורד שלא שייך לסולם. הוא בא בשביל הצבע.",
  };
  const m = melodyIs(t, c, sym);
  const lines = [`${sortOf(s).he}.`, `המנגינה היא ${member(m)} שלו.`, says[job]];
  if (s.sort === "7sus") lines.push("הקוורטה במקום הטרצה, כי מעל דומיננטה עם טרצה המנגינה הייתה מתנגשת.");
  const unit = s.sort === "7sus" ? "03" : UNIT[job];
  return { role: ROLE[job], lines, unit };
}

/** A few words beside a chord that may take the place of another. */
export const shortJob = (changes: Change[], i: number, key: Key) => ROLE[jobOf(changes, i, key)];

/* ---------------- a whole chart ---------------- */

const times = (n: number, one: string, two: string, many: string) => (n === 1 ? one : n === 2 ? two : `${n} ${many}`);
export function counts(chart: Chart, key: Key) {
  const jobs = chart.changes.map((_, i) => jobOf(chart.changes, i, key));
  const n = (...j: Job[]) => jobs.filter((x) => j.includes(x)).length;
  const falls = chart.changes.filter((c, i) => i && mod12(chart.changes[i - 1].rel - c.rel) === 1).length;
  return { twos: n("two", "twoSub"), subs: n("sub"), secondary: n("secondary"), dims: n("dim"), back: n("back"), centres: centresIn(chart.changes).filter((c) => [0, 4, 8].includes(c)), falls };
}
const list = (xs: string[]) => (xs.length < 2 ? xs.join("") : `${xs.slice(0, -1).join(", ")} ו${/^\d/.test(xs[xs.length - 1]) ? "־" : ""}${xs[xs.length - 1]}`);

function titleOf(chart: Chart, key: Key): string {
  const k = counts(chart, key);
  if (chart.load === 3 && chart.idea !== "chain" && k.centres.length > 1) return k.centres.length > 2 ? "שלושה מרכזים" : "שני מרכזים";
  if (chart.idea === "near") return "קרוב לבית";
  if (chart.idea === "new") return "הרמוניה חדשה";
  return k.falls > 2 ? "הבס גולש" : "שרשרת";
}
/** Titles for all the charts on the page, no two alike. */
export function titlesOf(charts: Chart[], key: Key): string[] {
  const used = new Map<string, number>();
  return charts.map((c) => {
    const t = titleOf(c, key);
    const n = (used.get(t) ?? 0) + 1;
    used.set(t, n);
    return n > 1 ? `${t}, ${n}` : t;
  });
}
export function sayChart(chart: Chart, key: Key): string {
  const k = counts(chart, key);
  const out: string[] = [];
  if (chart.load === 3 && k.centres.length > 1) {
    const roots = k.centres.map((r) => he(chart.changes.find((c) => c.rel === r)!.root));
    out.push(`הבתים: ${list(roots)}.`);
  }
  const has = [
    ...(k.twos ? [times(k.twos, "ii–V אחד", "פעמיים ii–V", "פעמים ii–V")] : []),
    ...(k.subs ? [times(k.subs, "תחליף טריטון אחד", "שני תחליפי טריטון", "תחליפי טריטון")] : []),
    ...(k.secondary && k.centres.length < 2 ? [times(k.secondary, "דומיננטה משנית אחת", "שתי דומיננטות משניות", "דומיננטות משניות")] : []),
    ...(k.dims ? [times(k.dims, "אקורד מוקטן אחד", "שני אקורדים מוקטנים", "אקורדים מוקטנים")] : []),
  ].slice(0, 2);
  if (has.length) out.push(`${list(has)}.`);
  if (chart.idea === "new" && !(chart.load === 3 && k.centres.length > 1)) out.push("המנגינה אותה מנגינה, והאקורדים רחוקים.");
  return out.length ? out.join(" ") : "אקורדים מהסולם, בתנועה פשוטה.";
}
