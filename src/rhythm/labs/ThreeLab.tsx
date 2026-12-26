import { useMemo, useState } from "react";
import { Widget } from "../../components/ui";
import { Levels } from "../../counterpoint/Choice";
import { Rich } from "../../workbook/Rich";
import { BeatView } from "../BeatView";
import { threeGroups } from "../engine/layers";
import type { Beat } from "../engine/line";
import { PLACES } from "./FigureLab";

const FIG = [{ he: "הקשה", at: [0] }, { he: "צמד", at: [0, 1] }, { he: "שתיים עם רווח", at: [0, 2] }];
const LONG = ["6-5-5", "5-6-5", "5-5-6"];

/** Sixteen cells in three groups that are almost even. */
export function ThreeLab() {
  const [long, setLong] = useState(2);
  const [by, setBy] = useState(0);
  const [f, setF] = useState(0);
  const [even, setEven] = useState(0);
  const beat = useMemo((): Beat => {
    const line = threeGroups(long as 0 | 1 | 2, by, FIG[f].at);
    return { play: even ? [line, "xxx*4"] : line, bpm: 80 };
  }, [long, by, f, even]);
  return (
    <Widget title="כמעט משולש">
      <Levels name="הקבוצות" labels={LONG} at={long} onPick={setLong} />
      <Levels name="איפה מתחילים" labels={PLACES.map((x) => `״${x}״`)} at={by} onPick={setBy} />
      <Levels name="מה בכל קבוצה" labels={FIG.map((x) => x.he)} at={f} onPick={setF} />
      <Levels name="השוואה" labels={["לבד", "מול שלוש שוות"]} at={even} onPick={setEven} />
      <BeatView beat={beat} ways={["ring", "grid"]} practice={!even} />
      <p className="cp-note" aria-live="polite">
        <Rich text={even ? "*שמאל מנגנת שלוש שוות באמת.* המשולשים כמעט חופפים. ההפרש הקטן הוא כל הגרוב." : `*הארוכה ${["ראשונה", "באמצע", "אחרונה"][long]}.* ${by ? `הכול התחיל מ״${PLACES[by]}״, והרגל מרגישה את זה מיד.` : ["הסיום ממהר הביתה.", "המרכז נמתח.", "שתי קבוצות דוחפות, והשלישית נושמת לפני ״אחת״."][long]}`} />
      </p>
    </Widget>
  );
}
