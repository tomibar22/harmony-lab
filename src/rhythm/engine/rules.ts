/** What a rhythm is held to, and what is said when it is not so. */

import { Beat, Sign, figures, groupOf, hits, linesOf, readLine, signsOf, startsAt, steps, timeOf } from "./line";

export type BeatRule = "same" | "count" | "on" | "off" | "every" | "gaps" | "evenly" | "hit" | "quiet" | "figures" | "within" | "holds" | "apart" | "repeat" | "starts" | "accents" | "voices" | "together";
/** `line` says which of two hands is meant; without it, the first. */
export type BeatWant = { line?: 0 | 1 } & (
  | { rule: "same"; as: string }
  | { rule: "count"; n: number; /** or more */ least?: boolean }
  | { rule: "on" }
  | { rule: "off" }
  | { rule: "every"; n: number }
  /** the distances from the first stroke on; `any` when their order is free */
  | { rule: "gaps"; gaps: number[]; any?: true }
  | { rule: "evenly"; k: number }
  | { rule: "hit"; cells: number[] }
  | { rule: "quiet"; cells: number[] }
  /** strokes that touch: how many in each figure, in order; one number for all of them */
  | { rule: "figures"; sizes: number[] }
  | { rule: "within"; of: string }
  | { rule: "holds"; of: string }
  | { rule: "apart"; from: string }
  | { rule: "repeat"; n: number }
  | { rule: "starts"; at: number }
  | { rule: "accents"; cells: number[] }
  /** high and low as well, not only where */
  | { rule: "voices"; as: string }
  /** moments, in beats, where both hands fall together */
  | { rule: "together"; at: number[] }
);
export type BeatRemark = { rule: BeatRule; cells: number[]; message: string };

export const BEAT_RULE_HE: Record<BeatRule, string> = {
  same: "הדפוס שונה",
  count: "מספר ההקשות",
  on: "הקשה בין הפעמות",
  off: "הקשה על הפעמה",
  every: "מרחק לא קבוע",
  gaps: "הקבוצות לא באורך הנכון",
  evenly: "הפיזור לא שווה",
  hit: "חסרה הקשה",
  quiet: "הקשה במקום שצריך לשתוק",
  figures: "הדמויות לא באורך הנכון",
  within: "הקשה שלא שייכת לדפוס",
  holds: "חסרה הקשה של הדפוס",
  apart: "הקשה יחד עם הציר",
  repeat: "הדפוס לא חוזר",
  starts: "נקודת ההתחלה זזה",
  accents: "המבטא לא במקום",
  voices: "גבוה ונמוך התחלפו",
  together: "הידיים לא נפגשות במקום",
};

const onBeat = (text: string) => (c: number) => groupOf(readLine(text), c).first === c;
const loud = (s: Sign) => s === "X" || s === "O";
const low = (s: Sign) => s === "o" || s === "O";
const near = (a: number, b: number) => Math.abs(a - b) < 1e-6;

/** Everything that is wrong, first things first. */
export function checkBeat(b: Pick<Beat, "play">, want: BeatWant[]): BeatRemark[] {
  const lines = linesOf(b as Beat);
  return want.flatMap((w): BeatRemark[] => {
    const text = lines[w.line ?? 0];
    const h = hits(text);
    const n = signsOf(text).length;
    const say = (cells: number[], message: string): BeatRemark[] => [{ rule: w.rule, cells: [...new Set(cells)].sort((x, y) => x - y), message }];
    const differ = (as: string) => { const g = hits(as); return [...h.filter((c) => !g.includes(c)), ...g.filter((c) => !h.includes(c))]; };
    switch (w.rule) {
      case "same": { const d = differ(w.as); return d.length ? say(d, d.length === 1 ? "מקום אחד עוד לא מתאים" : `${d.length} מקומות עוד לא מתאימים`) : []; }
      case "count": return h.length === w.n || (w.least && h.length > w.n) ? [] : say(h, `יש כאן ${h.length === 1 ? "הקשה אחת" : `${h.length} הקשות`}, וצריך ${w.least ? "לפחות " : ""}${w.n}`);
      case "on": { const d = h.filter((c) => !onBeat(text)(c)); return d.length ? say(d, "יש הקשה בין הפעמות") : []; }
      case "off": { const d = h.filter(onBeat(text)); return d.length ? say(d, "יש הקשה על הפעמה") : []; }
      case "every": { const d = h.filter((_, i) => steps(text)[i] !== w.n && i < h.length - (n % w.n ? 1 : 0)); return !h.length ? say([], "עוד אין הקשות") : d.length ? say(d, `המרחק בין ההקשות לא תמיד ${w.n}`) : []; }
      case "gaps": {
        const s = steps(text);
        const [a, z] = w.any ? [[...s].sort(), [...w.gaps].sort()] : [s, w.gaps];
        const at = s.findIndex((x, i) => x !== w.gaps[i]);
        return a.join() === z.join() ? [] : say(h.length ? [h[Math.max(0, at)] ?? h[0]] : [], `המרחקים כאן הם ${s.join("–") || "0"}`);
      }
      case "evenly": {
        const s = steps(text);
        if (h.length !== w.k) return say(h, `צריך ${w.k} הקשות`);
        return Math.max(...s) - Math.min(...s) <= 1 ? [] : say([h[s.indexOf(Math.max(...s))]], "יש מרחק גדול מדי ליד מרחק קטן מדי");
      }
      case "hit": { const d = w.cells.filter((c) => !h.includes(c)); return d.length ? say(d, "חסרה הקשה במקום שחייב אותה") : []; }
      case "quiet": { const d = w.cells.filter((c) => h.includes(c)); return d.length ? say(d, "יש הקשה במקום שצריך לשתוק") : []; }
      case "figures": {
        const f = figures(text);
        const size = (i: number) => (w.sizes.length === 1 ? w.sizes[0] : w.sizes[i]);
        const d = f.filter((x, i) => x.length !== size(i));
        return !f.length || (w.sizes.length > 1 && f.length !== w.sizes.length) || d.length ? say(d.flat(), f.length ? `אורכי הדמויות כאן: ${f.map((x) => x.length).join(", ")}` : "עוד אין הקשות") : [];
      }
      case "within": { const d = h.filter((c) => !hits(w.of).includes(c)); return d.length ? say(d, "יש הקשה שלא שייכת לדפוס") : []; }
      case "holds": { const d = hits(w.of).filter((c) => !h.includes(c)); return d.length ? say(d, "נעלמה הקשה של הדפוס") : []; }
      case "apart": { const d = h.filter((c) => hits(w.from).includes(c)); return d.length ? say(d, "יש הקשה שנופלת יחד עם הציר") : []; }
      case "repeat": { const d = h.filter((c) => !h.includes((c + w.n) % n) || !h.includes((c - w.n + n) % n)); return d.length ? say(d, "הדפוס לא חוזר על עצמו") : []; }
      case "starts": { const d = startsAt(text); return d.length === 1 && d[0] === w.at ? [] : say(d.filter((c) => c !== w.at), "השקט הגדול ביותר לא מוביל לכאן"); }
      case "accents": { const a = signsOf(text).flatMap((s, i) => (loud(s) ? [i] : [])); const d = [...a.filter((c) => !w.cells.includes(c)), ...w.cells.filter((c) => !a.includes(c))]; return d.length ? say(d, "יש מבטא שלא במקום") : []; }
      case "voices": { const [a, z] = [signsOf(text), signsOf(w.as)]; const d = h.filter((c) => a[c] !== "b" && z[c] !== "." && low(a[c]) !== low(z[c])); return d.length ? say(d, "גבוה ונמוך התחלפו") : []; }
      case "together": {
        const t = (l: string) => { const r = readLine(l); return hits(l).map((c) => timeOf(r, c)); };
        const [a, z] = [t(lines[0]), t(lines[1] ?? "")];
        const both = a.filter((x) => z.some((y) => near(x, y)));
        const d = [...both.filter((x) => !w.at.some((y) => near(x, y))), ...w.at.filter((x) => !both.some((y) => near(x, y)))];
        return d.length ? say(h.filter((c) => d.some((x) => near(x, timeOf(readLine(text), c)))), `הידיים נפגשות ${both.length === 1 ? "פעם אחת" : `${both.length} פעמים`}`) : [];
      }
    }
  });
}
