/** One line of Hebrew about a chord that was tapped. */

import { SpelledPitch, midiOf, nameHeOf } from "../../workbook/pitch";
import { FOURTHS_HE, SEVENTH_HE, TRIAD_HE, addedOf, drawerOf, fourthsOf, mod12, pcsOf, secondsOf, semiHe, seventhOf, tensionOf, TENSION_HE, thirdsOf, triadOf } from "./sonority";
import { handsOf, isKind } from "./kinds";

const NTH: Record<number, string> = { 1: "סקונדה קטנה", 2: "סקונדה", 5: "קוורטה", 6: "קוורטה מוגדלת", 8: "סקסטה קטנה", 9: "סקסטה", 3: "טרצה קטנה", 4: "טרצה גדולה", 10: "ספטימה קטנה", 11: "ספטימה גדולה" };

export function describe(notes: SpelledPitch[]): string | null {
  const m = notes.map(midiOf);
  const pcs = pcsOf(m);
  const nameOf = (pc: number) => nameHeOf(notes.find((p) => mod12(midiOf(p)) === pc)!);
  if (pcs.length < 2) return null;
  if (pcs.length === 2) {
    const s = Math.max(...m) - Math.min(...m);
    return `${semiHe(s)}: ${TENSION_HE[tensionOf(s)]}`;
  }
  // notes that really stand side by side are heard as one surface
  const row = [...new Set(m)].sort((x, y) => x - y);
  if (row.length > 3 && row.every((x, i) => !i || x - row[i - 1] < 3)) return `קלאסטר של ${row.length} צלילים, מ${nameOf(mod12(row[0]))} עד ${nameOf(mod12(row[row.length - 1]))}`;
  const t = triadOf(m);
  const turned = (root: number) => (root === mod12(Math.min(...m)) ? "" : `, ${nameOf(mod12(Math.min(...m)))} בבס`);
  if (t) return t.q === "A" ? "משולש מוגדל" : `משולש ${TRIAD_HE[t.q]} על ${nameOf(t.root)}${turned(t.root)}`;
  const s = seventhOf(m);
  if (s) return s.q === "°7" ? "ספטאקורד מוקטן" : `ספטאקורד ${SEVENTH_HE[s.q]} על ${nameOf(s.root)}${turned(s.root)}`;
  const bass = mod12(Math.min(...m));
  const th = thirdsOf(m);
  const f = fourthsOf(m);
  // seven notes can always be read in fourths too: the bass decides
  if (f && isKind(m, "P4") && !(pcs.length > 6 && th?.root === bass)) return `${pcs.length === 3 ? "שתי" : pcs.length === 4 ? "שלוש" : pcs.length === 5 ? "ארבע" : "ערימת"} קוורטות זכות מ${nameOf(f.root)}`;
  if (f && pcs.length === 3) return `קוורטות מ${nameOf(f.root)}: ${FOURTHS_HE[f.form]}`;
  const sec = secondsOf(m);
  if (sec && pcs.length <= 4) return `סקונדות מ${nameOf(sec.root)}: ${[...sec.form].map((x) => (x === "M" ? "גדולה" : "קטנה")).join(", ")}`;
  const hands = pcs.length >= 5 ? handsOf(m) : null;
  // five notes are a ninth chord first, unless the bass and the distance say two hands
  if (hands && (pcs.length !== 5 || (th?.root !== bass && Math.min(...hands.high) - Math.max(...hands.low) >= 5))) {
    const [a, b] = [triadOf(hands.low)!, triadOf(hands.high)!];
    return `שני משולשים: ${nameOf(a.root)} ${TRIAD_HE[a.q]} ומעליו ${nameOf(b.root)} ${TRIAD_HE[b.q]}`;
  }
  if (th && pcs.length > 4 && th.root === bass) return `${pcs.length === 5 ? "נונאקורד" : pcs.length === 6 ? "אקורד 11" : "אקורד 13"} על ${nameOf(th.root)}`;
  const a = addedOf(m);
  if (a && a.added.length === 1 && bass === mod12(a.root + a.added[0]) && m.filter((x) => mod12(x) === bass).length === 1) return `משולש ${TRIAD_HE[a.q]} על ${nameOf(a.root)}, מעל ${nameOf(bass)} בבס`;
  if (a && a.added.length <= 2) return `משולש ${TRIAD_HE[a.q]} על ${nameOf(a.root)}, ועוד ${a.added.map((x) => NTH[x]).join(" ו")}`;
  const over = pcs.map((x) => mod12(x - bass));
  if (pcs.length === 3 && over.some((x) => x === 3 || x === 4) && over.some((x) => x === 10 || x === 11)) return `ספטאקורד על ${nameOf(bass)}, בלי קווינטה`;
  if (pcs.length <= 4) {
    const up = [...new Set(m)].sort((x, y) => x - y);
    return `מלמטה למעלה: ${up.slice(1).map((x, i) => semiHe(x - up[i])).join(", ")}`;
  }
  if (sec) return `קלאסטר של ${pcs.length} צלילים`;
  return `${pcs.length} צלילים במרווחים מעורבים, ${{ calm: "בלי דיסוננס חריף", restless: "עם טריטון", sharp: "עם דיסוננס חריף", both: "עם דיסוננס חריף וטריטון" }[drawerOf(m)]}`;
}
