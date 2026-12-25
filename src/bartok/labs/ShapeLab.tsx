import { useMemo, useState } from "react";
import { Widget, usePlayer } from "../../components/ui";
import { Levels } from "../../counterpoint/Choice";
import { spellMidi } from "../../twentieth/engine/rows";
import { ScaleId, scaleOf } from "../../twentieth/engine/scales";
import type { Music } from "../../twentieth/engine/music";
import { MusicView } from "../../twentieth/View";
import { Rich } from "../../workbook/Rich";
import { noteText } from "../../workbook/notes";

const HOME = 62;
/** One shape, counted in steps from its centre. */
const SHAPE = [0, 1, -1, 2, 3, 1, -2, 0];
const inScale = (id: ScaleId) => (i: number) => {
  const { semis } = scaleOf(id);
  const n = semis.length;
  return Math.floor(i / n) * 12 + semis[((i % n) + n) % n];
};
const RULERS: { label: string; at: (i: number) => number; tell: string }[] = [
  { label: "חצאי טונים", at: (i) => i, tell: "הכול צמוד לרה. המנגינה סגורה, ואין בה כמעט מקום." },
  { label: "מודל 1:2", at: inScale("octatonic"), tell: "קצת יותר מרחב, ועדיין העולם הכרומטי." },
  { label: "מז'ור", at: inScale("ionian"), tell: "אותו קו בדיוק, ופתאום זה שיר." },
  { label: "אקוסטי", at: inScale("overtone"), tell: "הקו נפתח עוד, והקוורטה הגבוהה מאירה אותו." },
  { label: "קוורטות", at: (i) => i * 5, tell: "מתוח עד הסוף. הצורה נשארה, ורק האוזן צריכה להתאמץ כדי לזהות אותה." },
];

/** The same contour measured with narrower and wider rulers. */
export function ShapeLab() {
  const [k, setK] = useState(0);
  const player = usePlayer();
  const { at, tell } = RULERS[k];
  const midis = useMemo(() => SHAPE.map((i) => HOME + at(i)), [at]);
  const music = useMemo<Music>(() => {
    const t = midis.map((m, i) => noteText(spellMidi(m, SHAPE[i] >= 0 && k !== 2 && k !== 3)));
    return { meter: [4, 4], s: `q ${t.slice(0, 4).join(" ")} | ${t.slice(4, 7).join(" ")} ${t[7]}`, bpm: 104 };
  }, [midis, k]);
  const wide = Math.max(...midis) - Math.min(...midis);
  return (
    <Widget title="להרחיב ולכווץ">
      <Levels name="הסרגל" labels={RULERS.map((r) => r.label)} at={k} onPick={(i) => { player.stop(); setK(i); }} />
      <MusicView music={music} player={player} label={`אותה צורה, נמדדת ב${RULERS[k].label}`} />
      <p className="cp-note" aria-live="polite"><Rich text={`*מקצה לקצה: ${wide} חצאי טונים.* ${tell}`} /></p>
    </Widget>
  );
}
