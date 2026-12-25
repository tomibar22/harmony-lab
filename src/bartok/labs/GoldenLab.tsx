import { useMemo, useState } from "react";
import { Widget, usePlayer } from "../../components/ui";
import { Levels } from "../../counterpoint/Choice";
import { MusicView } from "../../twentieth/View";
import { Rich } from "../../workbook/Rich";
import { Ruler } from "../Ruler";
import { PHI } from "../engine/golden";

const LENGTHS = [13, 21];
const STEPS = ["D4", "E4", "F4", "G4", "A4", "B4", "C5", "D5", "E5", "F5"];

/** A melody of `n` notes that climbs to one summit and comes down again, never repeating a note. */
function hill(n: number, peak: number) {
  const top = STEPS.length - 1;
  const out: number[] = [];
  for (let i = 0; i < n; i++) {
    const h = Math.round(i <= peak ? (i / peak) * top : ((n - 1 - i) / (n - 1 - peak)) * top);
    // only the ends touch the bottom, and only the summit touches the top
    const [low, high] = [i && i < n - 1 ? 1 : 0, i === peak ? top : top - 1];
    const near = [Math.max(low, Math.min(h, high)), h - 1, h + 1, h + 2].find((x) => x >= low && x <= high && x !== out[i - 1]);
    out.push(near ?? h);
  }
  return out.map((x) => STEPS[x]);
}

/** Move the climax along the line and hear when it feels in place. */
export function GoldenLab() {
  const [k, setK] = useState(0);
  const n = LENGTHS[k];
  const [peak, setPeak] = useState(8);
  const player = usePlayer();
  const music = useMemo(() => ({ s: `${n > 13 ? "e" : "q"} ${hill(n, peak).join(" ")}`, bpm: n > 13 ? 84 : 126 }), [n, peak]);
  const [plus, minus] = [n * PHI, n * (1 - PHI)];
  const near = (x: number) => Math.abs(peak - x) < 0.6;
  const what = near(plus) ? "*חתך זהב חיובי.* החלק הארוך עולה, והקצר יורד." : near(minus) ? "*חתך זהב שלילי.* העלייה קצרה, והירידה ארוכה." : near(n / 2) ? "*בערך באמצע.* שני הצדדים שווים, והמנגינה נשמעת כמו קשת." : peak < n / 2 ? "*מוקדם.* השיא מגיע כמעט מיד, וכל השאר יורד ממנו." : peak > plus ? "*מאוחר.* העלייה ממלאת כמעט הכול, והסיום נשמע חתוך." : "*בין האמצע לחתך.*";
  return (
    <Widget title="איפה יעמוד השיא?">
      <Levels name="כמה צלילים" labels={LENGTHS.map(String)} at={k} onPick={(i) => { player.stop(); setPeak(Math.round((peak / n) * LENGTHS[i])); setK(i); }} />
      <Ruler part={{ len: n, parts: [{ len: peak, way: "up", name: "לפני השיא" }, { len: n - peak, way: "down", name: "מהשיא" }] }} at={player.index} pins={[{ at: minus, soft: true }, { at: plus }]} label={`${peak} צלילים לפני השיא, ${n - peak} מהשיא והלאה`} />
      <label className="bb-slide">
        <span>השיא</span>
        <input type="range" dir="ltr" min={2} max={n - 2} value={peak} onChange={(e) => { player.stop(); setPeak(Number(e.target.value)); }} aria-valuetext={`אחרי ${peak} צלילים`} />
      </label>
      <MusicView music={music} player={player} label={`מנגינה של ${n} צלילים שהשיא שלה אחרי ${peak}`} />
      <p className="cp-note" aria-live="polite"><Rich text={`${what} הקו האדום הוא החתך החיובי, והאפור הוא השלילי. החלק הארוך הוא ${Math.round((Math.max(peak, n - peak) / n) * 100)} אחוז מהשלם.`} /></p>
    </Widget>
  );
}
