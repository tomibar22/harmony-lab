import { useMemo, useState } from "react";
import { Widget } from "../../components/ui";
import { Levels } from "../../counterpoint/Choice";
import { Rich } from "../../workbook/Rich";
import { BeatView } from "../BeatView";
import { barsToMeet, crossed } from "../engine/layers";
import type { Beat } from "../engine/line";

export const FIGURES: { n: number; he: string; line: string }[] = [
  { n: 3, he: "שלוש", line: "X.x" },
  { n: 5, he: "חמש", line: "X.xx." },
  { n: 6, he: "שש", line: "X..xx." },
  { n: 7, he: "שבע", line: "X.x.xx." },
];

/** A figure of its own length walks over the bar until it comes home, or is sent there. */
export function CrossLab() {
  const [k, setK] = useState(0);
  const [cut, setCut] = useState(0);
  const { n, line } = FIGURES[k];
  const whole = barsToMeet(n);
  const bars = cut === 0 ? whole : cut === 1 ? 2 : 4;
  const beat = useMemo((): Beat => ({ play: crossed(line, bars), bpm: 88 }), [line, bars]);
  const [times, rest] = [Math.floor((bars * 16) / n), (bars * 16) % n];
  return (
    <Widget title="דמות שלא מתחשבת בתיבה">
      <Levels name="אורך הדמות" labels={FIGURES.map((f) => f.he)} at={k} onPick={setK} />
      <Levels name="מתי חוזרים" labels={["עד המפגש", "לחתוך אחרי 2", "לחתוך אחרי 4"]} at={cut} onPick={setCut} />
      <BeatView beat={beat} ways={["grid"]} />
      <p className="cp-note" aria-live="polite">
        <Rich text={rest ? `*${times} חזרות שלמות, ועוד ${rest === 1 ? "משבצת אחת" : `${rest} משבצות`}.* הדמות נקטעת, וה״אחת״ מגיעה לפני שהאוזן ציפתה לה.` : `*חוזרים הביתה אחרי ${whole} תיבות,* ${times} חזרות. ההדגשה פותחת כל חזרה: עקבו איך היא נודדת מתיבה לתיבה.`} />
      </p>
    </Widget>
  );
}
