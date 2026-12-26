import { useMemo, useState } from "react";
import { Widget } from "../../components/ui";
import { Levels } from "../../counterpoint/Choice";
import { Rich } from "../../workbook/Rich";
import { BeatView } from "../BeatView";
import type { Beat } from "../engine/line";
import { SIX_CLAVE, SON, TRESILLO } from "../engine/patterns";

export const BENDS: { he: string; four: string; three: string; bar: number; bpm: number; at: [string, string, string] }[] = [
  { he: "שמיניות", four: "x.x. x.x. x.x. x.x.", three: "x.x x.x x.x x.x", bar: 4, bpm: 104, at: ["*ישר.* השמינית השנייה בדיוק באמצע הפעמה.", "*בין לבין.* לשם נופלות רוב השמיניות של ג׳אז בטמפו בינוני, ולכל נגן המקום שלו.", "*טריולה.* השמינית השנייה בשליש האחרון. שאפל."] },
  { he: "טרסיו", four: TRESILLO, three: "xxx*2", bar: 2, bpm: 72, at: ["*3-3-2.* הטרסיו כפי שכותבים אותו.", "*בין לבין.* שמעו כמה הקלטות מברזיל ומקובה, ותמצאו אותו כאן.", "*שלוש שוות.* הטרסיו הפך לשלוש מול שתיים."] },
  { he: "סון", four: SON, three: SIX_CLAVE, bar: 4, bpm: 84, at: ["*רשת של ארבע.* קלאבת סון.", "*בין לבין.* אי אפשר לכתוב את זה, ואפשר בקלות לנגן.", "*רשת של שלוש.* אותה קלאבה בתוך 12/8."] },
];

/** The same strokes on their way from a grid of four to a grid of three. */
export function BendLab() {
  const [k, setK] = useState(0);
  const [by, setBy] = useState(0);
  const b = BENDS[k];
  const beat = useMemo((): Beat => (by >= 100 ? { play: b.three, bar: b.bar, bpm: b.bpm } : { play: b.four, bar: b.bar, bpm: b.bpm, ...(by > 0 && { bend: { to: b.three, by: by / 100 } }) }), [b, by]);
  return (
    <Widget title="בין ארבע לשלוש">
      <Levels name="הדפוס" labels={BENDS.map((x) => x.he)} at={k} onPick={setK} />
      <label className="rh-bend">
        <span>ארבע</span>
        <input type="range" dir="ltr" min={0} max={100} step={5} value={by} onChange={(e) => setBy(Number(e.target.value))} aria-label="כמה הרשת מכופפת, מארבע לשלוש" />
        <span>שלוש</span>
      </label>
      <BeatView beat={beat} ways={["ring"]} />
      <p className="cp-note" aria-live="polite"><Rich text={b.at[by === 0 ? 0 : by >= 100 ? 2 : 1]} /></p>
    </Widget>
  );
}
