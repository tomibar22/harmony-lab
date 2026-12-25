import { useState } from "react";
import { Widget, usePlayer } from "../../components/ui";
import { Levels } from "../../counterpoint/Choice";
import { SEMI_HE, mod12 } from "../../twentieth/engine/sonority";
import { MusicView } from "../../twentieth/View";
import { Wheel, pcHe } from "../../twentieth/Wheel";
import { Rich } from "../../workbook/Rich";

const CHAINS = [
  { step: 2, line: "C4 D4 E4 F#4 Ab4 Bb4 C5", chord: "C4+D4+E4+F#4+Ab4+Bb4", tell: "הסולם של הטונים השלמים. אף צליל לא חשוב יותר מאחר, ולכן אין לאן לחזור." },
  { step: 3, line: "C4 Eb4 F#4 A4 C5", chord: "C4+Eb4+F#4+A4", tell: "אקורד מוקטן, וגם ציר שלם." },
  { step: 5, line: "C4 F4 Bb4 Eb4 Ab4 Db4 F#4 B4 E4 A4 D4 G4 C5", chord: "C4+F4+Bb4+Eb5+Ab5", tell: "השרשרת הארוכה ביותר. היא עוברת בכל שנים־עשר הצלילים. חלק מהקוורטות כתובות כאן כקווינטות בירידה, כדי שהמנגינה לא תטפס." },
  { step: 8, line: "C4 Ab4 E5 C6", chord: "C4+Ab4+E5", tell: "משולש מוגדל פרוש. שלושה צלילים בלבד, ושתי אוקטבות." },
].map((c) => ({ ...c, music: { s: `q ${c.line} w ${c.chord}`, bpm: 126 }, path: c.line.split(" ").map((_, i) => mod12(i * c.step)) }));

/** The same interval again and again: a figure on the circle, a line and a chord. */
export function EqualLab() {
  const [k, setK] = useState(0);
  const player = usePlayer();
  const { step, music, path, tell } = CHAINS[k];
  const at = player.index;
  return (
    <Widget title="צעד אחד שחוזר">
      <Levels name="הצעד בחצאי טונים" labels={CHAINS.map((c) => String(c.step))} at={k} onPick={(i) => { player.stop(); setK(i); }} />
      <div className="tc-duo">
        <Wheel order="chromatic" path={path} at={at === null || at >= path.length ? null : path[at]} label={`צעדים של ${SEMI_HE[step]}: ${path.map(pcHe).join(", ")}`} />
        <MusicView music={music} player={player} label={`שרשרת של ${SEMI_HE[step]}, ואחריה אקורד`} />
      </div>
      <p className="cp-note" aria-live="polite"><Rich text={`*${SEMI_HE[step]}, ${path.length - 1} צעדים עד החזרה.* ${tell}`} /></p>
    </Widget>
  );
}
