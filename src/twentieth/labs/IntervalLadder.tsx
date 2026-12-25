import { useMemo, useState } from "react";
import { Widget } from "../../components/ui";
import { playNote } from "../../engine/audio";
import { Levels } from "../../counterpoint/Choice";
import { Rich } from "../../workbook/Rich";
import { MusicView } from "../View";
import { chordMusic } from "../engine/music";
import { SEMI_HE, TENSION_HE, Tension, tensionOf } from "../engine/sonority";

const GROUPS: { t: Tension; semis: number[]; text: string }[] = [
  { t: "open", semis: [7, 12], text: "חלול ויציב. שני הצלילים כמעט מתמזגים." },
  { t: "soft", semis: [3, 4, 8, 9], text: "חם ומלא. כאן נמצא הצבע של המשולש." },
  { t: "fourth", semis: [5], text: "יציבה או מתוחה, לפי מה שנמצא מסביב." },
  { t: "mild", semis: [2, 10], text: "מתח עדין, שיכול גם להישאר במקומו." },
  { t: "tritone", semis: [6], text: "חוצה את האוקטבה לשניים. ניטרלי או חסר מנוחה, לפי הסביבה." },
  { t: "sharp", semis: [1, 11], text: "החדים ביותר. תו אחד כזה משנה אקורד שלם." },
];
const ABOVE = ["C4", "Db4", "D4", "Eb4", "E4", "F4", "F#4", "G4", "Ab4", "A4", "Bb4", "B4", "C5"];
const up = (t: string) => t.replace(/\d$/, (d) => String(Number(d) + 1));

/** All the intervals, gathered by tension, to be heard close and spread by an octave. */
export function IntervalLadder() {
  const [semis, setSemis] = useState(7);
  const [wide, setWide] = useState(0);
  const music = useMemo(() => chordMusic(["C4", wide ? up(ABOVE[semis]) : ABOVE[semis]].join(" ")), [semis, wide]);
  const pick = (n: number, w = wide) => {
    setSemis(n);
    void playNote([60, 60 + n + (w ? 12 : 0)], 1.6);
  };
  const g = GROUPS.find((x) => x.semis.includes(semis))!;
  return (
    <Widget title="כל המרווחים, לפי המתח שלהם">
      <div className="tc-ladder" dir="rtl">
        {GROUPS.map((x) => (
          <div key={x.t} className={x.t === g.t ? "on" : ""}>
            <span className={`tc-chip ${x.t}`}>{TENSION_HE[x.t]}</span>
            <span className="tc-ladder-row">
              {x.semis.map((n) => (
                <button key={n} className={"wb-chip" + (n === semis ? " sel" : "")} aria-pressed={n === semis} onClick={() => pick(n)}>{SEMI_HE[n]}</button>
              ))}
            </span>
          </div>
        ))}
      </div>
      <div className="tc-built"><MusicView music={music} silent label={SEMI_HE[semis]} /></div>
      <Levels name="פיזור" labels={["באותה אוקטבה", "עם עוד אוקטבה"]} at={wide} onPick={(i) => { setWide(i); pick(semis, i); }} />
      <p className="cp-note" aria-live="polite">
        <Rich text={`*${SEMI_HE[semis]}: ${TENSION_HE[tensionOf(semis)]}.* ${g.text}`} />
        {wide === 1 && " " + (["sharp", "mild", "tritone"].includes(g.t) ? "ברווח גדול הדיסוננס פחות נושך, והצבע שלו מבריק יותר." : g.t === "soft" ? "ברווח גדול הוא עשיר יותר." : "ברווח גדול הוא חזק ופתוח יותר.")}
      </p>
    </Widget>
  );
}
