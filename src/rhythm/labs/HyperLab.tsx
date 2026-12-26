import { useMemo, useState } from "react";
import { Widget } from "../../components/ui";
import { Levels } from "../../counterpoint/Choice";
import { Rich } from "../../workbook/Rich";
import { LoopButton, Tempo } from "../BeatView";
import type { Beat } from "../engine/line";
import { useLoop } from "../engine/loop";
import { Pulses } from "./Pulses";

const SAY = [
  "*שתי תיבות* בקבוצה: שאלה ותשובה קצרות. סופרים ״אחת, שתיים״, אבל כל מספר הוא תיבה שלמה.",
  "*שלוש תיבות* בקבוצה. נדיר, ולכן נשמע תמיד קצת לא צפוי.",
  "*ארבע תיבות* בקבוצה. זו ברירת המחדל של שירים, ריקודים וסונטות. התיבה השלישית כבדה יותר מהשנייה, בדיוק כמו פעמות.",
];
/** The bar becomes the beat: groups of two, three or four of them. */
export function HyperLab() {
  const [g, setG] = useState(2);
  const [bpm, setBpm] = useState(138);
  const n = g + 2;
  const beat = useMemo((): Beat => ({
    play: Array.from({ length: 12 }, (_, i) => (i % n ? "o . . ." : "b . . .")).join(" | "),
    time: Array.from({ length: 12 }, () => "x x x x").join(" | "),
    pulse: Array.from({ length: 12 }, (_, i) => (i % n ? ". . . ." : "x . . .")).join(" | "),
    bpm,
  }), [n, bpm]);
  const loop = useLoop({ beat });
  return (
    <Widget title="התיבה הופכת לפעמה">
      <Levels name="כמה תיבות בקבוצה" labels={["2 תיבות", "3 תיבות", "4 תיבות"]} at={g} onPick={setG} />
      <Pulses rows={[{ he: "פעמה", every: 1 }, { he: "תיבה", every: 4 }, { he: "קבוצה", every: 4 * n }]} total={48} at={loop.at} numbers={Array.from({ length: 48 }, (_, i) => (i % 4 ? null : String(((i / 4) % n) + 1)))} />
      <div className="wb-actions"><LoopButton loop={loop} /><Tempo bpm={bpm} onBpm={setBpm} /></div>
      <p className="cp-note" aria-live="polite"><Rich text={SAY[g]} /></p>
    </Widget>
  );
}
