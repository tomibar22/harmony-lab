import { useMemo, useState } from "react";
import { Widget } from "../../components/ui";
import { Levels } from "../../counterpoint/Choice";
import { Rich } from "../../workbook/Rich";
import { BeatView } from "../BeatView";
import type { Tones } from "../Grid";
import { Beat, signsOf } from "../engine/line";
import { CASCARA, SON } from "../engine/patterns";
import { MOVES, vary } from "../engine/vary";

const FROM = [{ he: "סון", text: SON }, { he: "קסקרה", text: CASCARA }, { he: "פשוט", text: "x.x. x..x x.x. x..." }];

/** One bar as it is, and one bar after something was done to it. */
export function VaryLab() {
  const [s, setS] = useState(0);
  const [m, setM] = useState(0);
  const text = FROM[s].text;
  const next = useMemo(() => vary(text, MOVES[m].id), [text, m]);
  const beat = useMemo((): Beat => ({ play: `${text} | ${next}`, bpm: 80 }), [text, next]);
  const tones: Tones = ({ cell }) => {
    if (cell < 16) return null;
    const [a, b] = [signsOf(text), signsOf(next)];
    return b.length !== a.length ? (cell >= 28 ? "ok" : null) : a[cell - 16] !== b[cell - 16] ? "ok" : null;
  };
  return (
    <Widget title="מקור, ואחריו וריאציה">
      <Levels name="הדפוס" labels={FROM.map((x) => x.he)} at={s} onPick={setS} />
      <Levels name="מה עושים לו" labels={MOVES.map((x) => x.he)} at={m} onPick={setM} />
      <BeatView beat={beat} tones={tones} ways={["grid", "staff"]} />
      <p className="cp-note" aria-live="polite"><Rich text={MOVES[m].say} /></p>
    </Widget>
  );
}
