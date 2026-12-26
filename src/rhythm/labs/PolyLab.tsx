import { useMemo, useState } from "react";
import { Widget } from "../../components/ui";
import { Levels } from "../../counterpoint/Choice";
import { Rich } from "../../workbook/Rich";
import { BeatView } from "../BeatView";
import { poly, polySteps } from "../engine/layers";

export type Pair = { a: number; b: number; /** a sentence that falls into the rhythm by itself */ phrase?: string };
const NUM: Record<number, string> = { 2: "שתיים", 3: "שלוש", 4: "ארבע", 5: "חמש", 6: "שש" };

/** Two pulses in one stretch of time: who has the foot, and in how many hands. */
export function PolyLab({ title, pairs }: { title: string; pairs: Pair[] }) {
  const [k, setK] = useState(0);
  const [foot, setFoot] = useState(0);
  const [one, setOne] = useState(0);
  const { a, b, phrase } = pairs[k];
  const beat = useMemo(() => poly(a, b, { foot: foot ? a : b, one: !!one, bpm: 50 }), [a, b, foot, one]);
  return (
    <Widget title={title}>
      {pairs.length > 1 && <Levels name="כמה מול כמה" labels={pairs.map((p) => `${NUM[p.a]} מול ${NUM[p.b]}`)} at={k} onPick={setK} />}
      <Levels name="הרגל" labels={[`רגל על ${b}`, `רגל על ${a}`]} at={foot} onPick={setFoot} />
      <Levels name="ידיים" labels={["שתי ידיים", "יד אחת"]} at={one} onPick={setOne} />
      <BeatView beat={beat} ways={["ring", "grid"]} />
      <p className="cp-note" aria-live="polite">
        <Rich text={one ? "*יד אחת מנגנת את שתי השכבות.* עכשיו זה כבר לא קרב, זה מקצב אחד." : foot ? `*הרגל עם ${NUM[a]}.* אותם צלילים בדיוק, ועכשיו ה${NUM[b]} היא זו שמתנגדת.` : `*הרגל עם ${NUM[b]}.* ${NUM[a]} הקשות שוות נמתחות מעליה, ונפגשות איתה רק בהתחלה.`} />{" "}
        המרחקים בין ההקשות: <span dir="ltr" className="rh-num">{polySteps(a, b).join("–")}</span>.{phrase && <> אמרו: ״{phrase}״.</>}
      </p>
    </Widget>
  );
}
