/** The golden section, the numbers of Fibonacci, and lengths of real works. No UI here. */

/** The longer part of a whole that is cut so that short : long = long : whole. */
export const PHI = (Math.sqrt(5) - 1) / 2;
export const FIB = [1, 2, 3, 5, 8, 13, 21, 34, 55, 89];

export type Way = "up" | "down";
export type Part = { len: number; name?: string; way?: Way; parts?: Part[] };

/** A wave: what rises is cut long + short, what falls is cut short + long, as deep as asked. */
export function wave(len: number, depth: number, sign: "+" | "-" = "+", way?: Way): Part {
  const k = FIB.indexOf(len);
  if (!depth || k < 2) return { len, way };
  const [long, short] = [FIB[k - 1], FIB[k - 2]];
  const [a, b] = sign === "+" ? [long, short] : [short, long];
  return { len, way, parts: [wave(a, depth - 1, "+", "up"), wave(b, depth - 1, "-", "down")] };
}

/** The parts of every depth, row by row; a part that is not cut any more leaves a gap (null) below it. */
type Cell = { len: number; part: Part | null };
export function rowsOf(p: Part): Cell[][] {
  const rows: Cell[][] = [[{ len: p.len, part: p }]];
  const below = (x: Cell): Cell[] => x.part?.parts?.map((q) => ({ len: q.len, part: q })) ?? [{ len: x.len, part: null }];
  while (rows[rows.length - 1].some((x) => x.part?.parts)) rows.push(rows[rows.length - 1].flatMap(below));
  return rows;
}

/** How high every note of a wave stands, 0 to top. The highest is the first note of the falling part. */
export function heights(p: Part, top: number): number[] {
  const out: number[] = [];
  const line = (n: number, from: number, to: number) => { for (let i = 0; i < n; i++) out.push(from + ((to - from) * i) / n); };
  const [rise, fall] = p.parts ?? [{ len: p.len - 1 }, { len: 1 }];
  if (rise.parts) {
    line(rise.parts[0].len, 0, top * 0.72);
    line(rise.parts[1].len, top * 0.72, top * 0.72);
    // a small dip after the first crest, then the climb to the summit
    const [n, m] = [rise.parts[0].len, rise.parts[1].len];
    for (let i = 1; i < m; i++) out[n + i] = top * (0.42 + (0.5 * i) / m);
  } else line(rise.len, 0, top);
  out.push(top);
  const [n, end] = [fall.len, fall.parts?.[0].len];
  for (let i = 1; i < n; i++) out.push(end && i >= end ? top * 0.62 * (1 - (i - end) / Math.max(1, n - 1 - end)) : top * (1 - (end ? (0.62 * i) / end : i / (n - 1))));
  return out.map((h) => Math.round(h));
}

export type Form = { label: string; part: Part; note: string; /** what is counted */ unit?: string; /** something that happens near the section */ event?: { at: number; name: string } };

const two = (total: number, at: number): Part => ({ len: total, parts: [{ len: at, way: "up" }, { len: total - at, way: "down" }] });

/** First movements and small pieces: the length, and where the reprise or the great change comes, as Lendvai counts them. */
export const SECTIONS: Form[] = [
  { label: "סונטה לשני פסנתרים", unit: "תיבות", part: two(443, 274), event: { at: 274, name: "תחילת הרפריזה" }, note: "החלק הראשון של הסונטה לשני פסנתרים וכלי הקשה." },
  { label: "ניגודים", unit: "תיבות", part: two(93, 57), event: { at: 57, name: "תחילת הרפריזה" }, note: "החלק הראשון של *ניגודים* לכינור, קלרינט ופסנתר." },
  { label: "דיברטימנטו", unit: "יחידות", part: two(563, 348), event: { at: 348, name: "תחילת הרפריזה" }, note: "כאן המשקל מתחלף כל הזמן, ולכן סופרים פעימות של שלוש שמיניות ולא תיבות." },
  { label: "וריאציות חופשיות", unit: "תיבות", part: two(82, 51), event: { at: 51, name: "המקום הרגוע" }, note: "קטע ממיקרוקוסמוס. בנקודה הזאת המהירות נעצרת והקטע מתחיל לסגור." },
  { label: "אקורדים שבורים", unit: "תיבות", part: two(80, 49), event: { at: 49, name: "תחילת הרפריזה" }, note: "עוד קטע ממיקרוקוסמוס." },
];

/** Works whose parts are Fibonacci numbers. */
export const FORMS: Form[] = [
  {
    label: "הפוגה", note: "*מוזיקה לכלי מיתר, החלק הראשון.* מתחילים בפיאניסימו ובסורדינות. אחרי 34 תיבות הסורדינות יורדות, אחרי 55 מגיע השיא על מי♭, ואחרי עוד 13 הסורדינות חוזרות. בתווים יש 88 תיבות. לנדוואי מוסיף תיבה של שקט ומגיע ל־89.",
    part: { len: 89, parts: [
      { len: 55, way: "up", name: "עלייה", parts: [{ len: 34, way: "up", name: "עם סורדינות", parts: [{ len: 21, way: "up", name: "תצוגה" }, { len: 13, way: "down" }] }, { len: 21, way: "down", name: "בלי" }] },
      { len: 34, way: "down", name: "ירידה", parts: [{ len: 13, way: "up", name: "בלי" }, { len: 21, way: "down", name: "עם סורדינות", parts: [{ len: 13, way: "up" }, { len: 8, way: "down" }] }] },
    ] },
  },
  { label: "החלק השלישי", note: "*אותה יצירה, החלק השלישי.* אין כאן עלייה אחת גדולה. החלקים מסודרים כמו קשת: 21 ו־13, ואז 13 ו־21, ובסוף 13 ו־8.", part: { len: 89, parts: [{ len: 34, way: "up", parts: [{ len: 21, way: "up" }, { len: 13, way: "down" }] }, { len: 34, way: "down", parts: [{ len: 13, way: "up" }, { len: 21, way: "down" }] }, { len: 21, parts: [{ len: 13, way: "up" }, { len: 8, way: "down" }] }] } },
  { label: "אלגרו ברברו", note: "*אלגרו ברברו לפסנתר, 1911.* בין המשפטים היד השמאלית דופקת על אותו אקורד בלי מנגינה. ההמתנות נמשכות 8, 5, 3 ו־13 תיבות. האורך משתנה, ולכן אי אפשר לנחש מתי תחזור המנגינה.", part: { len: 29, parts: [{ len: 8, way: "up" }, { len: 5, way: "down" }, { len: 3, way: "up" }, { len: 13, way: "down" }] } },
];
