import "../../tools/orchestrate/orchestrate.css";
import { useMemo, useState } from "react";
import { Widget } from "../../components/ui";
import { Tabs } from "../../counterpoint/Choice";
import { Rich } from "../../workbook/Rich";
import { inst } from "../engine/instruments";
import type { OrchScore } from "../engine/score";
import { ScoreView } from "../ScoreView";

/** Four voices of a short progression, top down, and a bass under them. */
const LINES = ["h C6 q C6 B5 | w C6", "h G5 q A5 G5 | w G5", "h E5 q F5 F5 | w E5", "h C5 q C5 D5 | w C5"];
const BASS = "h C3 q F3 G3 | w C3";

export type Way = "juxta" | "inter" | "enclose" | "overlap";
/** Which voice each of the four players takes: the first pair, then the second. */
const PLAN: Record<Way, [number, number, number, number]> = { juxta: [0, 1, 2, 3], inter: [0, 2, 1, 3], enclose: [0, 3, 1, 2], overlap: [0, 1, 1, 2] };
const WAYS: { id: Way; he: string; says: string }[] = [
  { id: "juxta", he: "זה מעל זה", says: "הזוג הראשון למעלה, השני מתחתיו. *כל צבע באזור משלו*: ברור ונקי, אבל האקורד נשמע כמו שני חצאים, ולא כמו אחד." },
  { id: "inter", he: "שזור", says: "הכלים מתחלפים: ראשון, שני, ראשון, שני. *הצבעים נשזרים*, והאקורד נשמע מאוזן ואחיד. זו הדרך הנפוצה ביותר." },
  { id: "enclose", he: "עטוף", says: "הזוג הראשון בקצוות, והשני בפנים. *הצבע הפנימי נצבע* בצבע של מה שסביבו. כדאי לשים בפנים את הכלי החלש יותר." },
  { id: "overlap", he: "חופף", says: "שני כלים *באוניסון* על אותו צליל, במקום שבו הזוגות נפגשים. החיבור הכי חזק בין הצבעים, אבל צליל אחד מהאקורד חסר, והבסון משלים אותו." },
];
const SECOND = ["ob", "cl"];

export function scoreOfWay(way: Way, second: string): OrchScore {
  const [a1, a2, b1, b2] = PLAN[way];
  const B = inst(second).he;
  return {
    meter: [4, 4], bpm: 60,
    parts: [
      { inst: "fl", name: "חליל I", s: `mf ${LINES[a1]}` }, { inst: "fl", name: "חליל II", s: `mf ${LINES[a2]}` },
      { inst: second, name: `${B} I`, s: `mf ${LINES[b1]}` }, { inst: second, name: `${B} II`, s: `mf ${LINES[b2]}` },
      ...(way === "overlap" ? [{ inst: "bn", name: "בסון I", s: `mf ${LINES[3].replace(/(\d)/g, (d) => String(Number(d) - 1))}` }] : []),
      { inst: "bn", name: way === "overlap" ? "בסון II" : "בסון", s: `mf ${BASS}` },
    ],
  };
}

/** Two pairs of woodwinds, and four ways to place one chord between them. */
export function VoicingLab() {
  const [at, setAt] = useState(1);
  const [second, setSecond] = useState(0);
  const w = WAYS[at];
  const score = useMemo(() => scoreOfWay(w.id, SECOND[second]), [w, second]);
  return (
    <Widget title="ארבע דרכים לשבץ אקורד">
      <Tabs labels={WAYS.map((x) => x.he)} at={at} onPick={setAt} />
      <div className="or-chips">
        <span className="ow-label">הזוג השני:</span>
        {SECOND.map((id, k) => <button key={id} className={"or-chip" + (k === second ? " on" : "")} onClick={() => setSecond(k)}>{inst(id).he}</button>)}
      </div>
      <ScoreView key={`${at}-${second}`} score={score} />
      <p className="cp-note"><Rich text={w.says} /></p>
    </Widget>
  );
}
