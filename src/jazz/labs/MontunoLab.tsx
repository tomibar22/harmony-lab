import { useMemo, useState } from "react";
import { Widget, usePlayer } from "../../components/ui";
import { Levels } from "../../counterpoint/Choice";
import type { Clave } from "../../twentieth/engine/music";
import { ClaveStrip, MusicView } from "../../twentieth/View";
import { Rich } from "../../workbook/Rich";
import { LeftHand, MONTUNO, SALSA, TUMBAO, montunoMusic } from "../engine/montuno";

const WAYS: Clave[] = ["2-3", "3-2"];
const LEFT: LeftHand[] = ["double", "bass"];
const WAY_SAY: Record<Clave, string> = {
  "2-3": "הצד של השתיים קודם, ולכן הנגיעה על 1 נמצאת בתיבה הראשונה.",
  "3-2": "אותו מעגל מתחיל מהצד של השלוש. הנגיעה על 1 עברה לתיבה השנייה.",
};
const LEFT_SAY: Record<LeftHand, string> = {
  double: "יד שמאל מנגנת את אותו הדבר אוקטבה למטה. ככה זה נשמע בלהקה, כשיש נגן בס.",
  bass: "יד שמאל היא הבס. חוץ מהצליל הראשון היא לא נוגעת ב־1.",
};

/** The figure of two bars, turned to face the clave, over four progressions. */
export function MontunoLab() {
  const [road, setRoad] = useState(0);
  const [way, setWay] = useState(0);
  const [left, setLeft] = useState(0);
  const [clave, setClave] = useState(true);
  const player = usePlayer();
  const music = useMemo(() => montunoMusic(SALSA[road], WAYS[way], LEFT[left], clave), [road, way, left, clave]);
  const set = (f: () => void) => { player.stop(); f(); };
  return (
    <Widget title="מונטונו על הקלאבה">
      <Levels name="המהלך" labels={SALSA.map((r) => r.he)} at={road} onPick={(i) => set(() => setRoad(i))} />
      <Levels name="הכיוון" labels={["2–3", "3–2"]} at={way} onPick={(i) => set(() => setWay(i))} />
      <Levels name="יד שמאל" labels={["הכפלה", "בס"]} at={left} onPick={(i) => set(() => setLeft(i))} />
      <div className="wb-chips compact tc-acts">
        <button className={`wb-chip${clave ? " sel" : ""}`} aria-pressed={clave} onClick={() => set(() => setClave(!clave))}>קלאבה ברקע</button>
      </div>
      <MusicView
        music={music}
        player={player}
        paced
        label={`מונטונו, ${SALSA[road].he}`}
        strip={<ClaveStrip way={WAYS[way]} more={[{ name: "ידיים", at: MONTUNO[WAYS[way]] }, ...(LEFT[left] === "bass" ? [{ name: "בס", at: TUMBAO }] : [])]} />}
      />
      <p className="cp-note" aria-live="polite"><Rich text={`${SALSA[road].say} ${WAY_SAY[WAYS[way]]} ${LEFT_SAY[LEFT[left]]}`} /></p>
    </Widget>
  );
}
