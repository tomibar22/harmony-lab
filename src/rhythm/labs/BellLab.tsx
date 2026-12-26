import { useMemo, useState } from "react";
import { Widget } from "../../components/ui";
import { Levels } from "../../counterpoint/Choice";
import { Rich } from "../../workbook/Rich";
import { BeatView } from "../BeatView";
import { Beat, hits, layOut } from "../engine/line";
import { BELL, LONG_BELL, SIX_CLAVE } from "../engine/patterns";

const PATTERNS = [{ he: "פעמון קצר", text: BELL }, { he: "פעמון ארוך", text: LONG_BELL }, { he: "קלאבה בשש", text: SIX_CLAVE }];
const FEET = [
  { he: "4 פעמות", every: 3, say: "כל שלוש משבצות. זו הרגל הרגילה, וממנה מתחילים." },
  { he: "6 פעמות", every: 2, say: "כל שתי משבצות. הדפוס נשמע פתאום כמו שתי תיבות של ואלס." },
  { he: "3 פעמות", every: 4, say: "כל ארבע משבצות. איטי ורחב, והכי קשה להחזיק." },
  { he: "2 פעמות", every: 6, say: "כל שש משבצות. רק הגב של הדפוס, והרבה מקום באמצע." },
];
export const footEvery = (n: number) => layOut(Array.from({ length: 12 }, (_, i) => (i % n ? "." : "x")), 3, 4);

/** One bell, four feet under it. Nothing in the bell changes. */
export function BellLab() {
  const [p, setP] = useState(0);
  const [f, setF] = useState(0);
  const foot = FEET[f];
  const beat = useMemo((): Beat => ({ play: [PATTERNS[p].text, footEvery(foot.every)], pulse: false, unit: "q.", bpm: 66 }), [p, foot]);
  const meet = hits(PATTERNS[p].text).filter((c) => c % foot.every === 0).length;
  return (
    <Widget title="דפוס אחד, ארבע רגליים">
      <Levels name="הדפוס" labels={PATTERNS.map((x) => x.he)} at={p} onPick={setP} />
      <Levels name="הרגל" labels={FEET.map((x) => x.he)} at={f} onPick={setF} />
      <BeatView beat={beat} ways={["ring", "grid"]} />
      <p className="cp-note" aria-live="polite"><Rich text={`*${foot.he}.* ${foot.say} הדפוס פוגש את הרגל *${meet} מתוך ${12 / foot.every}*.`} /></p>
    </Widget>
  );
}
