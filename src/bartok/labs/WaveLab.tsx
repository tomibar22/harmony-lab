import { useMemo, useState } from "react";
import { Widget, usePlayer } from "../../components/ui";
import { Levels } from "../../counterpoint/Choice";
import { MusicView } from "../../twentieth/View";
import { Rich } from "../../workbook/Rich";
import { Ruler } from "../Ruler";
import { heights, wave } from "../engine/golden";

const LENGTHS = [13, 21, 34];
const STEPS = ["A3", "B3", "C4", "D4", "E4", "F4", "G4", "A4", "B4", "C5", "D5", "E5"];
const DEPTH = ["פעם אחת", "פעמיים", "שלוש פעמים"];

/** One wave cut again and again by the same proportion, on a ruler and in sound. */
export function WaveLab() {
  const [k, setK] = useState(1);
  const [d, setD] = useState(1);
  const [neg, setNeg] = useState(false);
  const player = usePlayer();
  const n = LENGTHS[k];
  const shown = wave(n, d + 1, neg ? "-" : "+");
  const music = useMemo(() => ({ s: `e ${heights(wave(n, 2, neg ? "-" : "+"), STEPS.length - 1).map((h) => STEPS[h]).join(" ")}`, bpm: 88 }), [n, neg]);
  const [rise, fall] = wave(n, 2, neg ? "-" : "+").parts!;
  const cut = (x: typeof rise) => x.parts?.map((p) => p.len).join(" ועוד ");
  return (
    <Widget title="לבנות גל">
      <Levels name="אורך הגל בשמיניות" labels={LENGTHS.map(String)} at={k} onPick={(i) => { player.stop(); setK(i); }} />
      <Levels name="לאן השיא" labels={["אחרי הארוך", "אחרי הקצר"]} at={neg ? 1 : 0} onPick={(i) => { player.stop(); setNeg(i === 1); }} />
      <Levels name="לחתוך" labels={DEPTH} at={d} onPick={setD} />
      <Ruler part={shown} at={player.index} label={`גל של ${n}: ${rise.len} עולים ועוד ${fall.len} יורדים`} />
      <MusicView music={music} player={player} label={`גל של ${n} שמיניות, והשיא אחרי ${rise.len}`} />
      <p className="cp-note" aria-live="polite">
        <Rich text={`*${n} הם ${rise.len} ועוד ${fall.len}.* ${cut(rise) ? `העלייה מתחלקת ל־${cut(rise)}, ובחיבור יש שיא קטן. ` : ""}${cut(fall) ? `הירידה מתחלקת ל־${cut(fall)}. ` : ""}בכל רמה חוזר אותו יחס.`} />
      </p>
    </Widget>
  );
}
