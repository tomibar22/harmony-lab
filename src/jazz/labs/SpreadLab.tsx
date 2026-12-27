import { useMemo, useState } from "react";
import { Widget, usePlayer } from "../../components/ui";
import { Levels } from "../../counterpoint/Choice";
import { showSymbol } from "../../twentieth/engine/symbols";
import { MusicView } from "../../twentieth/View";
import { Wheel, pcHe } from "../../twentieth/Wheel";
import { Rich } from "../../workbook/Rich";
import { midiOf } from "../../workbook/pitch";
import { Open, spreadMusic } from "../engine/spread";
import { twoFiveOne } from "../engine/voicings";

const HOW: { id: Open; he: string; say: string }[] = [
  { id: "close", he: "סגור", say: "ארבעה קולות בתוך אוקטבה אחת, ושורש רחוק מתחתיהם. חור גדול באמצע." },
  { id: "drop2", he: "drop 2", say: "הקול השני מלמעלה ירד, ויד שמאל מחזיקה אותו יחד עם השורש. שום יד לא מחזיקה יותר משלושה צלילים." },
  { id: "drop3", he: "drop 3", say: "הקול השלישי ירד. עכשיו למעלה נשארו שלושה, והרווח הגדול נמצא מתחתם." },
  { id: "drop24", he: "drop 2 ו־4", say: "שני קולות ירדו, אחד מכל זוג. זו הפריסה הרחבה ביותר, והיא צריכה פדל." },
];
const wide = (n: number) => { const [o, r] = [Math.floor(n / 12), n % 12]; return `${o === 1 ? "אוקטבה" : o === 2 ? "שתי אוקטבות" : "שלוש אוקטבות"}${r ? ` ועוד ${r === 1 ? "חצי טון" : r === 2 ? "טון" : `${r} חצאי טונים`}` : ""}`; };

/** The same four voices of ii–V–I, close or opened, in every key. */
export function SpreadLab() {
  const [home, setHome] = useState(0);
  const [how, setHow] = useState(0);
  const [minor, setMinor] = useState(false);
  const player = usePlayer();
  const { music, chords } = useMemo(() => spreadMusic(home, minor, HOW[how].id), [home, minor, how]);
  const set = (f: () => void) => { player.stop(); f(); };
  const span = midiOf(chords[0][chords[0].length - 1]) - midiOf(chords[0][0]);
  return (
    <Widget title="לפתוח את האקורד">
      <Levels name="הפריסה" labels={HOW.map((x) => x.he)} at={how} onPick={(i) => set(() => setHow(i))} />
      <div className="wb-chips compact tc-acts">
        <button className={`wb-chip${minor ? " sel" : ""}`} aria-pressed={minor} onClick={() => set(() => setMinor(!minor))}>מינור</button>
      </div>
      <div className="tc-duo">
        <Wheel marks={[home]} onPick={(pc) => set(() => setHome(pc))} label="מעגל הקווינטות. הקשה על צליל בוחרת סולם" />
        <MusicView music={music} player={player} about label={`${HOW[how].he} בסולם ${pcHe(home)}`} />
      </div>
      <p className="cp-note" aria-live="polite"><Rich text={`*${twoFiveOne(home, minor).map(showSymbol).join("–")}.* ${HOW[how].say} מהבס עד למעלה: ${wide(span)}.`} /></p>
    </Widget>
  );
}
