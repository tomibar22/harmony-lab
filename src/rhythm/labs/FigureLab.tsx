import { useMemo, useState } from "react";
import { Widget } from "../../components/ui";
import { Levels } from "../../counterpoint/Choice";
import { Rich } from "../../workbook/Rich";
import { BeatView } from "../BeatView";
import { Beat, shift } from "../engine/line";

const FIG = [{ he: "אחת", cell: "x..." }, { he: "צמד", cell: "xx.." }, { he: "שלוש", cell: "xxx." }];
export const PLACES = ["1", "אי", "ו", "אה"];

/** A small figure that begins on each of the four places of the beat. */
export function FigureLab() {
  const [f, setF] = useState(1);
  const [p, setP] = useState(0);
  const size = f + 1;
  const last = (p + size - 1) % 4;
  const crosses = p + size > 4;
  const beat = useMemo((): Beat => ({ play: shift(Array.from({ length: 4 }, () => FIG[f].cell).join(" "), p), bpm: 72 }), [f, p]);
  const say =
    p === 0 ? "*יוצא מהפעמה.* הכי יציב, והכי קל. הרגל והיד מתחילות יחד."
    : last === 0 ? `*נוחת על הפעמה.* מתחיל ב״${PLACES[p]}״ ומגיע הביתה. נשמע כמו דחיפה קדימה.`
    : crosses ? `*חוצה את הפעמה.* מתחיל ב״${PLACES[p]}״, עובר דרך הרגל, ונגמר אחריה.`
    : "*עוקף את הפעמה.* אף הקשה לא פוגשת את הרגל. כאן מתחיל הגרוב.";
  return (
    <Widget title="דמות אחת, ארבעה מקומות">
      <Levels name="גודל הדמות" labels={FIG.map((x) => x.he)} at={f} onPick={setF} />
      <Levels name="איפה היא מתחילה" labels={PLACES.map((x) => `״${x}״`)} at={p} onPick={setP} />
      <BeatView beat={beat} ways={["grid", "staff"]} />
      <p className="cp-note" aria-live="polite"><Rich text={say} /></p>
    </Widget>
  );
}
