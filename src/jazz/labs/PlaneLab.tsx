import { useMemo, useState } from "react";
import { Widget, usePlayer } from "../../components/ui";
import { Levels } from "../../counterpoint/Choice";
import { MusicView } from "../../twentieth/View";
import { Rich } from "../../workbook/Rich";
import { SHAPES, WAYS, planeMusic } from "../engine/build";

const SAY = [
  "כל קול עולה למדרגה הבאה של רה דורי. המרווחים משתנים מעט, והצליל נשאר בבית.",
  "הצורה זזה בדיוק כמו שהיא, חצי טון בכל פעם. שני האקורדים האמצעיים מחוץ לסולם, והחזרה מסדרת הכול.",
  "הצורה קופצת בטרצות קטנות. חלק מהצלילים בפנים וחלק בחוץ, ואף רגע לא נשמע סתמי.",
];

/** One shape of fourths that moves as a block over a bass that stays. */
export function PlaneLab() {
  const [shape, setShape] = useState(0);
  const [way, setWay] = useState(0);
  const player = usePlayer();
  const music = useMemo(() => planeMusic(shape, way), [shape, way]);
  return (
    <Widget title="אקורד אחד שנע במקביל">
      <Levels name="הצורה" labels={SHAPES.map((s) => s.he)} at={shape} onPick={(i) => { player.stop(); setShape(i); }} />
      <Levels name="התנועה" labels={WAYS} at={way} onPick={(i) => { player.stop(); setWay(i); }} />
      <MusicView music={music} player={player} label="חמישה אקורדים מקבילים מעל רה" />
      <p className="cp-note" aria-live="polite"><Rich text={`*${WAYS[way]}.* ${SAY[way]}`} /></p>
    </Widget>
  );
}
