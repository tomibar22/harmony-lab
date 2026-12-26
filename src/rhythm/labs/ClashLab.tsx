import { useMemo, useState } from "react";
import { Widget } from "../../components/ui";
import { Levels } from "../../counterpoint/Choice";
import { Rich } from "../../workbook/Rich";
import { BeatView } from "../BeatView";
import { clash, clashBeat } from "../engine/layers";

const LENGTHS = [2, 3, 4, 5];
/** Two layers, and the name of what is between them. */
export function ClashLab() {
  const [m, setM] = useState(1);
  const [n, setN] = useState(0);
  const [k, setK] = useState(0);
  const [low, high] = [LENGTHS[m], LENGTHS[n]];
  const by = Math.min(k, high - 1);
  const beat = useMemo(() => clashBeat(low, high, by), [low, high, by]);
  const c = clash(low, high, by);
  const say =
    c.kind === "same" ? "*הסכמה.* שתי השכבות אחת."
    : c.kind === "nested" ? "*הסכמה.* שכבה אחת איטית יותר מהשנייה, והן מתיישבות זו בזו. ככה נראה משקל רגיל."
    : c.kind === "shifted" ? `*התנגשות של הזזה.* אותו אורך, התחלה אחרת. הן לא ייפגשו אף פעם. הסימון: \u2066${c.label}\u2069.`
    : c.kind === "grouping" ? `*התנגשות של קיבוץ.* אורכים שונים. הן נפגשות כל ${c.meets} משבצות. הסימון: \u2066${c.label}\u2069.`
    : "*גם וגם.* האורכים שונים, וההזזה דואגת שהן לא ייפגשו.";
  return (
    <Widget title="מה יש בין שתי שכבות">
      <Levels name="שמאל" labels={LENGTHS.slice(0, 3).map((x) => `שמאל כל ${x}`)} at={m} onPick={setM} />
      <Levels name="ימין" labels={LENGTHS.map((x) => `ימין כל ${x}`)} at={n} onPick={setN} />
      <Levels name="הזזה של ימין" labels={Array.from({ length: high }, (_, i) => (i ? `\u2066+${i}\u2069` : "בלי הזזה"))} at={by} onPick={setK} />
      <BeatView beat={beat} ways={["grid"]} practice={false} />
      <p className="cp-note" aria-live="polite"><Rich text={say} /></p>
    </Widget>
  );
}
