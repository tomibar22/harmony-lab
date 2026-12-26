/** What the tool says: where the hand is, and how it gets to the next chord. */

import { mod12 } from "../../engine/chords";
import { SpelledPitch, diaOf, nameHeOf } from "../../workbook/pitch";
import { Hands, Position, Step, voicesOf } from "./engine";

export const POSITIONS: { at: Position; name: string; say: string }[] = [
  { at: 0, name: "אוקטבה", say: "היסוד למעלה" },
  { at: 1, name: "טרצה", say: "הטרצה למעלה" },
  { at: 2, name: "קווינטה", say: "הקווינטה למעלה" },
];

const INTERVALS = ["", "סקונדה", "טרצה", "קוורטה", "קווינטה", "סקסטה", "ספטימה", "אוקטבה"];

function bassMove(p: SpelledPitch, q: SpelledPitch): string {
  const d = diaOf(q) - diaOf(p);
  if (d === 0) return p.alter === q.alter ? "הבס לא זז." : `הבס ${q.alter > p.alter ? "עולה" : "יורד"} חצי טון.`;
  // a leap may be played upwards or downwards, so it is named only by its size
  const size = Math.abs(d) > 4 && Math.abs(d) < 7 ? 7 - Math.abs(d) : Math.abs(d);
  const up = Math.abs(d) > 4 && Math.abs(d) < 7 ? d < 0 : d > 0;
  return `הבס ${up ? "עולה" : "יורד"} ${INTERVALS[size]}.`;
}

const list = (xs: string[]) => (xs.length < 2 ? xs.join("") : `${xs.slice(0, -1).join(", ")} ו${xs[xs.length - 1]}`);

/** What stays, and which way the rest goes, without naming the new notes. */
export function wayTo(from: { step: Step; hands: Hands }, to: { step: Step; hands: Hands }): string {
  const [a, b] = [voicesOf(from.hands, from.step.spec), voicesOf(to.hands, to.step.spec)];
  const stay: string[] = [];
  const up: string[] = [];
  const down: string[] = [];
  (["t", "a", "s"] as const).forEach((v, k) => {
    const d = to.hands.r[k] - from.hands.r[k];
    (d === 0 ? stay : d > 0 ? up : down).push(nameHeOf(a[v]));
  });
  const one = (xs: string[]) => [...new Set(xs)];
  const say = [bassMove(a.b, b.b)];
  if (stay.length === 3) return `${say[0]} כל היד נשארת במקום. לחצו על בדיקה.`;
  if (one(stay).length) say.push(`${list(one(stay))} ${one(stay).length > 1 ? "נשארים" : "נשאר"} במקום.`);
  else say.push("אין צליל משותף, וכל היד זזה.");
  if (one(up).length) say.push(`${list(one(up))} ${one(up).length > 1 ? "עולים" : "עולה"}.`);
  if (one(down).length) say.push(`${list(one(down))} ${one(down).length > 1 ? "יורדים" : "יורד"}.`);
  return say.join(" ");
}

/** The checker speaks of soprano, alto and tenor; at the piano they are fingers of one hand. */
export const atPiano = (text: string): string =>
  text
    .replace(/סופרן/g, "קול העליון")
    .replace(/אלט/g, "קול השני")
    .replace(/טנור/g, "קול השלישי")
    .replace(/(^|\s)(קול ה)/g, "$1ה$2")
    .replace(/ל(קול ה)/g, "ל$1");

/** A finger goes to a new key: which of those that are down it is. The one whose leaving gives the
 *  fullest chord and the fullest hand, then the one that leaves the fewest strangers behind, then the nearest. */
export function fingerFor(down: number[], key: number, chordPcs: number[], bass: number | null): number {
  const worth = (m: number): number => {
    const left = [...down.filter((x) => x !== m), key];
    const said = new Set([...left, ...(bass === null ? [] : [bass])].map(mod12).filter((pc) => chordPcs.includes(pc)));
    const strangers = left.filter((x) => !chordPcs.includes(mod12(x))).length;
    return said.size * 10000 + new Set(left.map(mod12).filter((pc) => chordPcs.includes(pc))).size * 1000 - strangers * 100 - Math.abs(m - key);
  };
  return down.reduce((x, y) => (worth(y) > worth(x) ? y : x));
}
