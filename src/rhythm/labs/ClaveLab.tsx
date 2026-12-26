import { useMemo, useState } from "react";
import { Widget } from "../../components/ui";
import { Levels } from "../../counterpoint/Choice";
import { Rich } from "../../workbook/Rich";
import { BeatView } from "../BeatView";
import { Beat, hits, shift, signsOf, steps, withSigns } from "../engine/line";
import { BOSSA, GAHU, RUMBA, SHIKO, SON, SOUKOUS } from "../engine/patterns";

const NAMED = [
  { he: "סון", text: SON, say: "האם של כולן. שלוש הקשות במחצית אחת, שתיים בשנייה." },
  { he: "רומבה", text: RUMBA, say: "ההקשה השלישית איחרה במשבצת. עכשיו שתי הקשות יושבות רגע לפני פעמה, והדפוס דוחף קדימה." },
  { he: "בוסה נובה", text: BOSSA, say: "ההקשה האחרונה איחרה במשבצת. הסוף כבר לא נוחת על 4." },
  { he: "גאהו", text: GAHU, say: "ההקשה האחרונה איחרה בחצי פעמה. דפוס מגאנה, שנשמע כאילו הוא מסתובב." },
  { he: "שיקו", text: SHIKO, say: "ההקשה השנייה יושבת על פעמה 2. הכי מרובע מכולם." },
  { he: "סוקוס", text: SOUKOUS, say: "ההקשה האחרונה הקדימה, ואחריה שקט ארוך." },
];

/** Five strokes on a circle of sixteen. Any of them can be moved. */
export function ClaveLab() {
  const [text, setText] = useState(SON);
  const [half, setHalf] = useState(0);
  const shown = useMemo(() => (half ? shift(text, 8) : text), [text, half]);
  const beat = useMemo((): Beat => ({ play: shown, bpm: 84 }), [shown]);
  const at = NAMED.findIndex((x) => hits(x.text).join() === hits(text).join());
  const n = hits(shown).length;
  const touch = (cell: number) => {
    const c = half ? (cell + 8) % 16 : cell;
    setText(withSigns(text, signsOf(text).map((s, i) => (i === c ? (s === "." ? "x" : ".") : s))));
  };
  return (
    <Widget title="חמש הקשות על מעגל">
      <Levels name="קלאבה" labels={NAMED.map((x) => x.he)} at={at} onPick={(i) => setText(NAMED[i].text)} />
      <Levels name="מאיזו מחצית מתחילים" labels={["3-2", "2-3"]} at={half} onPick={setHalf} />
      <BeatView beat={beat} ways={["ring", "grid", "staff"]} onCell={({ cell }) => touch(cell)} />
      <p className="cp-note" aria-live="polite">
        <Rich text={at >= 0 ? `*${NAMED[at].he}.* ${NAMED[at].say}` : `*דפוס משלכם:* ${n === 1 ? "הקשה אחת" : `${n} הקשות`}. ${n === 5 ? "עדיין חמש. איפה הוא נושם?" : "קלאבה היא חמש. מה תוסיפו או תורידו?"}`} />
        {n > 1 && <> המרחקים: <span dir="ltr" className="rh-num">{steps(shown).join("–")}</span>.</>}
      </p>
    </Widget>
  );
}
