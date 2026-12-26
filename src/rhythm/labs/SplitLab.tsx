import { useMemo, useState } from "react";
import { Widget } from "../../components/ui";
import { Levels } from "../../counterpoint/Choice";
import { Rich } from "../../workbook/Rich";
import { BeatView } from "../BeatView";
import type { Beat } from "../engine/line";

const SPLITS: { n: number; ways: { feel: number[]; say: string }[] }[] = [
  { n: 5, ways: [{ feel: [3, 2], say: "ארוך ואז קצר. כך מחלקים לרוב חמש." }, { feel: [2, 3], say: "קצר ואז ארוך. הסוף מתעכב." }] },
  { n: 7, ways: [{ feel: [2, 2, 3], say: "שתי פעמות קצרות וארוכה בסוף. נפוץ מאוד בבלקן." }, { feel: [3, 2, 2], say: "הארוכה בהתחלה, ואחריה שתיים שרצות." }, { feel: [2, 3, 2], say: "הארוכה באמצע. הכי פחות צפוי מהשלושה." }] },
  { n: 8, ways: [{ feel: [3, 3, 2], say: "שמונה, ולא ארבע ועוד ארבע. את זה אתם כבר מכירים מהקלאבה." }, { feel: [2, 3, 3], say: "אותו דבר, מתחילים מהקצרה." }, { feel: [3, 2, 3], say: "הקצרה באמצע. הדפוס סימטרי." }] },
  { n: 9, ways: [{ feel: [2, 2, 2, 3], say: "ארבע פעמות, והאחרונה ארוכה. ריקודים בטורקיה וביוון." }, { feel: [2, 3, 2, 2], say: "הארוכה הקדימה, והריקוד השתנה." }, { feel: [3, 3, 3], say: "כולן שוות. זה 9/8 הרגיל, וחיכינו לו." }] },
];
export const sevenish = (feel: number[]) => feel.map((n) => ["X", ...Array.from({ length: n - 1 }, () => "x")].join(" ")).join(" ");

/** Beats of two sizes: how the same eighths are shared out. */
export function SplitLab() {
  const [k, setK] = useState(1);
  const [w, setW] = useState(0);
  const s = SPLITS[k];
  const way = s.ways[Math.min(w, s.ways.length - 1)];
  const beat = useMemo((): Beat => ({ play: sevenish(way.feel), feel: way.feel, unit: "e", bpm: 240 }), [way]);
  return (
    <Widget title="פעמות בשני גדלים">
      <Levels name="כמה שמיניות" labels={SPLITS.map((x) => `${x.n} שמיניות`)} at={k} onPick={(i) => { setK(i); setW(0); }} />
      <Levels name="החלוקה" labels={s.ways.map((x) => x.feel.join("+"))} at={Math.min(w, s.ways.length - 1)} onPick={setW} />
      <BeatView beat={beat} ways={["grid", "ring", "staff"]} practice={false} />
      <p className="cp-note" aria-live="polite"><Rich text={`*${way.feel.length} פעמות* בתיבה, ${way.feel.every((x) => x === way.feel[0]) ? "כולן באותו אורך" : "לא באותו אורך"}. ${way.say}`} /></p>
    </Widget>
  );
}
