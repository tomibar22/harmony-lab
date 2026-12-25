import { useMemo, useState } from "react";
import { Widget } from "../../components/ui";
import { Levels } from "../../counterpoint/Choice";
import { Rich } from "../../workbook/Rich";

const TURNS = [
  { label: "120°", turn: 120, text: "שליש סיבוב. כל זרע רביעי עומד מאחורי הראשון, ונשארות *3 זרועות* עם הרבה מקום ריק." },
  { label: "135°", turn: 135, text: "שלוש שמיניות של סיבוב. *8 זרועות* ישרות, ועדיין ריק ביניהן." },
  { label: "137.5°", turn: 360 * (1 - (Math.sqrt(5) - 1) / 2), text: "חתך הזהב של סיבוב שלם. אף זרע לא עומד בדיוק מאחורי אחר, והעיגול מתמלא. ספרו את הזרועות: תמיד מספר פיבונאצ'י." },
  { label: "144°", turn: 144, text: "שתי חמישיות של סיבוב. *5 זרועות*. ההבדל מהקודם הוא שש מעלות וחצי, והתמונה אחרת לגמרי." },
];
const ARMS = [8, 13, 21];

/** A sunflower head: every seed turns by the same angle from the one before it. */
export function SeedLab() {
  const [k, setK] = useState(2);
  const [a, setA] = useState(1);
  const gold = k === 2;
  const seeds = useMemo(() => Array.from({ length: 210 }, (_, i) => {
    const [r, t] = [7.2 * Math.sqrt(i + 0.6), (i * TURNS[k].turn * Math.PI) / 180];
    return [120 + r * Math.cos(t), 120 + r * Math.sin(t)];
  }), [k]);
  return (
    <Widget title="ראש של חמנייה">
      <Levels name="הזווית בין זרע לזרע" labels={TURNS.map((x) => x.label)} at={k} onPick={setK} />
      {gold && <Levels name="לצבוע זרועות" labels={ARMS.map(String)} at={a} onPick={setA} />}
      <svg className="bb-seeds" viewBox="0 0 240 240" role="img" aria-label={`210 זרעים, וביניהם זווית של ${TURNS[k].label}`}>
        {seeds.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={2.2 + i / 110} className={gold ? `a${(i % ARMS[a]) % 3}` : "a0"} />)}
      </svg>
      <p className="cp-note" aria-live="polite"><Rich text={TURNS[k].text} /></p>
    </Widget>
  );
}
