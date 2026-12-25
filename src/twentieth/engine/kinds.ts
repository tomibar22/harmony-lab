/** Questions with a yes or a no about one chord. */

import { addedOf, drawerOf, fourthsOf, hasSharp, hasTritone, inThirds, isMirror, mod12, pairsOf, pcsOf, secondsOf, seventhOf, thirdsOf, triadOf } from "./sonority";

export const KINDS = {
  M: "משולש מז'ורי",
  m: "משולש מינורי",
  d: "משולש מוקטן",
  A: "משולש מוגדל",
  Mm: "משולש מז'ורי או מינורי",
  triad: "משולש",
  seventh: "ספטאקורד",
  M7: "ספטאקורד גדול",
  "7": "ספטאקורד דומיננטי",
  m7: "ספטאקורד קטן",
  mM7: "ספטאקורד קטן עם ספטימה גדולה",
  "ø7": "ספטאקורד חצי מוקטן",
  "°7": "ספטאקורד מוקטן",
  "+M7": "ספטאקורד מוגדל",
  ninth: "נונאקורד",
  eleventh: "אקורד 11",
  thirteenth: "אקורד 13",
  thirds: "אקורד בטרצות",
  P4: "אקורד בקוורטות זכות",
  PP: "שתי קוורטות זכות",
  PA: "קוורטה זכה ומעליה מוגדלת",
  AP: "קוורטה מוגדלת ומעליה זכה",
  fourths: "אקורד בקוורטות",
  seconds: "אקורד בסקונדות",
  MM: "שתי סקונדות גדולות",
  mM: "סקונדה קטנה ומעליה גדולה",
  Mmm: "סקונדה גדולה ומעליה קטנה",
  mm: "שתי סקונדות קטנות",
  add2: "משולש עם סקונדה מוספת",
  add4: "משולש עם קוורטה מוספת",
  add6: "משולש עם סקסטה מוספת",
  add62: "משולש עם סקסטה וסקונדה",
  added: "משולש עם צלילים מוספים",
  poly: "שני משולשים, אחד בכל יד",
  mirror: "אקורד מראה",
  calm: "אקורד בלי דיסוננס חריף ובלי טריטון",
  restless: "אקורד עם טריטון ובלי דיסוננס חריף",
  sharp: "אקורד עם דיסוננס חריף ובלי טריטון",
  both: "אקורד עם דיסוננס חריף וגם טריטון",
  unsharp: "אקורד בלי דיסוננס חריף",
  untritone: "אקורד בלי טריטון",
  fifth: "קווינטה או אוקטבה",
  any: "כל אקורד",
} as const;
export type Kind = keyof typeof KINDS;

const added = (m: number[], want: number[][]) => {
  const a = addedOf(m);
  // the added note is laid beside a triad that stands on the bass
  return !!a && a.root === mod12(Math.min(...m)) && want.some((w) => w.join() === a.added.join());
};

/** The two hands of a polychord: the widest gap that leaves a triad on each side. */
export function handsOf(midis: number[]): { low: number[]; high: number[] } | null {
  const m = [...new Set(midis)].sort((a, b) => a - b);
  const cuts = m.slice(1).map((x, i) => ({ at: i + 1, gap: x - m[i] })).filter(({ at }) => triadOf(m.slice(0, at)) && triadOf(m.slice(at)));
  if (!cuts.length) return null;
  const { at } = cuts.sort((a, b) => b.gap - a.gap)[0];
  return { low: m.slice(0, at), high: m.slice(at) };
}

export function isKind(m: number[], k: Kind): boolean {
  if (!m.length) return false;
  const n = pcsOf(m).length;
  const t = () => triadOf(m)?.q;
  switch (k) {
    case "any": return true;
    case "M": case "m": case "d": case "A": return t() === k;
    case "Mm": return t() === "M" || t() === "m";
    case "triad": return !!t();
    case "seventh": return !!seventhOf(m);
    case "M7": case "7": case "m7": case "mM7": case "ø7": case "°7": case "+M7": return seventhOf(m)?.q === k;
    case "ninth": return n === 5 && !!thirdsOf(m);
    case "eleventh": return n === 6 && !!thirdsOf(m);
    case "thirteenth": return n === 7 && !!thirdsOf(m);
    case "thirds": return n > 2 && inThirds(m).length > 0;
    case "P4": return n > 2 && /^P+$/.test(fourthsOf(m)?.form ?? "");
    case "PP": return fourthsOf(m)?.form === "PP";
    case "PA": case "AP": return n === 3 && fourthsOf(m)?.form === k;
    case "fourths": return n > 2 && !!fourthsOf(m);
    case "seconds": return n > 2 && !!secondsOf(m);
    case "MM": return secondsOf(m)?.form === "MM";
    case "mM": return secondsOf(m)?.form === "mM";
    case "Mmm": return secondsOf(m)?.form === "Mm";
    case "mm": return secondsOf(m)?.form === "mm";
    case "add2": return added(m, [[2]]);
    case "add4": return added(m, [[5], [6]]);
    case "add6": return added(m, [[9]]);
    case "add62": return added(m, [[2, 9]]);
    case "added": return !!addedOf(m) && !inThirds(m).length;
    case "poly": return n > 3 && !!handsOf(m);
    case "mirror": return n > 2 && isMirror(m);
    case "calm": case "restless": case "sharp": case "both": return drawerOf(m) === k;
    case "unsharp": return !hasSharp(m);
    case "untritone": return !hasTritone(m);
    case "fifth": return pairsOf(m).every((p) => p.tension === "open");
  }
}

/** The root a listener takes for a chord: of its thirds first, then of its fourths. */
export function rootOf(m: number[]): number | null {
  const t = triadOf(m) ?? seventhOf(m);
  if (t) return t.root;
  if (pcsOf(m).length > 4 && thirdsOf(m)) return thirdsOf(m)!.root;
  const a = addedOf(m);
  if (a && a.root === mod12(Math.min(...m))) return a.root;
  return fourthsOf(m)?.root ?? null;
}
