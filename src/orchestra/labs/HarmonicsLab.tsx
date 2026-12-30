import { useState } from "react";
import { Widget } from "../../components/ui";
import { Tabs } from "../../counterpoint/Choice";
import { Rich } from "../../workbook/Rich";
import { inst } from "../engine/instruments";
import { tap } from "../engine/sound";
import { midiName } from "../InstrumentCard";

/** Where a light touch divides a string, and what sounds: the fraction, the interval it is touched at, and the
 *  interval above the open string that sounds. */
const NODES = [
  { n: 2, touch: 12, sounds: 12, he: "חצי המיתר" },
  { n: 3, touch: 7, sounds: 19, he: "שליש" },
  { n: 4, touch: 5, sounds: 24, he: "רבע" },
  { n: 5, touch: 4, sounds: 28, he: "חמישית" },
  { n: 6, touch: 3, sounds: 31, he: "שישית" },
];

/** A string touched lightly: natural harmonics at its nodes, and the artificial one, a fourth above a stopped note. */
export function HarmonicsLab() {
  const [id, setId] = useState("vc");
  const strings = inst(id).strings!;
  const [s, setS] = useState(1);
  const [node, setNode] = useState<number | null>(null);
  const [stop, setStop] = useState(5);
  const open = strings[s];
  const W = 560, L = 30, R = W - 20;
  const nd = node === null ? null : NODES[node];
  const art = (m: number) => void tap(id, m, { art: "harm", secs: 2.2 });
  return (
    <Widget title="נגיעה קלה">
      <Tabs labels={["צ׳לו", "כינור"]} at={id === "vc" ? 0 : 1} onPick={(k) => { setId(k ? "vn" : "vc"); setNode(null); }} />
      <div className="or-chips">
        {strings.map((m, k) => <button key={k} className={"or-chip" + (k === s ? " on" : "")} onClick={() => { setS(k); setNode(null); }}>מיתר {midiName(m).replace(/\d/, "")}</button>)}
      </div>
      <svg viewBox={`0 0 ${W} 84`} className="or-board" role="img" aria-label="מיתר, ועליו המקומות של הצלילים העיליים">
        <line x1={L} x2={R} y1={40} y2={40} className="string" strokeWidth={2.2} />
        <line x1={L} x2={L} y1={26} y2={54} className="nut" />
        <line x1={R} x2={R} y1={26} y2={54} className="nut" />
        {NODES.map((x, k) => {
          // the first node of each division, nearest the nut, where the hand touches it
          const at = L + (R - L) / x.n;
          return (
            <g key={k} className="or-node" onClick={() => { setNode(k); art(open + x.sounds); }} role="button" aria-label={x.he}>
              <circle cx={at} cy={40} r={node === k ? 9 : 7} className={node === k ? "dot" : "dot open"} />
              <text x={at} y={k % 2 ? 76 : 66} className="open" textAnchor="middle">1/{x.n}</text>
            </g>
          );
        })}
        {nd && Array.from({ length: nd.n }, (_, k) => {
          // the string vibrates in n parts: the loops
          const a = L + ((R - L) * k) / nd.n, b = L + ((R - L) * (k + 1)) / nd.n;
          return <path key={k} d={`M${a} 40 Q${(a + b) / 2} ${k % 2 ? 54 : 26} ${b} 40`} fill="none" stroke="var(--accent)" strokeWidth={1.2} />;
        })}
      </svg>
      <p className="or-span" aria-live="polite">
        {nd ? <Rich text={`נוגעים ב*${nd.he}* של המיתר, ${nd.touch === 12 ? "באוקטבה" : `ב${["", "", "", "טרצה הקטנה", "טרצה הגדולה", "קוורטה", "", "קווינטה"][nd.touch]}`} מעל המיתר הפתוח. המיתר רוטט ב־${nd.n} חלקים, ונשמע *${midiName(open + nd.sounds)}*.`} /> : "הקישו על נקודה כדי לגעת שם במיתר."}
      </p>
      <hr className="or-rule" />
      <p className="or-span"><b>צליל עילי מלאכותי:</b> אצבע אחת לוחצת, ואצבע אחרת נוגעת קוורטה מעליה. נשמע צליל שתי אוקטבות מעל הצליל הלחוץ.</p>
      <div className="or-chips" dir="ltr">
        {[2, 4, 5, 7, 9, 11, 12].map((k) => (
          <button key={k} className={"or-chip" + (stop === k ? " on" : "")} onClick={() => { setStop(k); art(open + k + 24); }}>{midiName(open + k)}</button>
        ))}
      </div>
      <p className="or-span"><Rich text={`לוחצים *${midiName(open + stop)}*, נוגעים ב־*${midiName(open + stop + 5)}*, ושומעים *${midiName(open + stop + 24)}*.`} /></p>
    </Widget>
  );
}
