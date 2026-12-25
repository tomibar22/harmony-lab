import { useMemo, useState } from "react";
import { Widget, usePlayer } from "../../components/ui";
import { Levels } from "../../counterpoint/Choice";
import { playNote } from "../../engine/audio";
import { GREEK_HE, Greek } from "../../twentieth/engine/greek";
import { MusicView } from "../../twentieth/View";
import { Rich } from "../../workbook/Rich";
import { note, noteText } from "../../workbook/notes";
import { midiOf, nameHeOf } from "../../workbook/pitch";
import { greekOn, riseAndRest } from "../engine/cells";

const ROOTS = ["C4", "F4", "G3"];
const G: Greek[] = ["β", "γ", "δ", "ε", "α"];
const SAY: Record<Greek, (r: string, latin: string) => string> = {
  β: (r) => `השכבה התחתונה, ומעליה ${r}. זה אקורד מוקטן שהבית יושב עליו.`,
  γ: (r, latin) => `מז'ור ומינור על ${r}, עם ספטימה קטנה. נגני ג'ז כותבים אותו ${latin}7♯9.`,
  δ: (r) => `כאן כבר אין טרצה גדולה. נשארו ${r} מינור וטריטון מעליו.`,
  ε: (r) => `כל השכבה העליונה, ומתחתיה הספטימה של ${r}. הכי רחוק מאקורד רגיל.`,
  α: () => "שמונה צלילים, שתי שכבות. כל האקורדים האחרים הם חמישה שכנים מתוך השורה הזאת.",
};

/** Eight notes in two layers, and the window of five that makes each chord of the family. */
export function LayerLab() {
  const [r, setR] = useState(0);
  const [k, setK] = useState(1);
  const player = usePlayer();
  const root = note(ROOTS[r]);
  const all = useMemo(() => greekOn(note(ROOTS[r]), "α"), [r]);
  const g = G[k];
  const notes = useMemo(() => greekOn(note(ROOTS[r]), g), [r, g]);
  const music = useMemo(() => {
    if (g !== "α") return riseAndRest(notes);
    const t = notes.map(noteText);
    return { s: `w _ ${t.slice(4).join("+")}`.replace("w _", "w -"), b: `w ${t.slice(0, 4).join("+")} ${t.slice(0, 4).join("+")}`, clefs: ["treble", "treble"] as ["treble", "treble"], bpm: 80 };
  }, [notes, g]);
  const inside = new Set(notes.map(noteText));
  return (
    <Widget title="חלון על שמונה צלילים">
      <Levels name="האקורד" labels={G.map((x) => `${GREEK_HE[x]} ${x}`)} at={k} onPick={(i) => { player.stop(); setK(i); }} />
      <Levels name="על השורש" labels={ROOTS.map((x) => nameHeOf(note(x)))} at={r} onPick={(i) => { player.stop(); setR(i); }} />
      <div className="bb-row" role="group" aria-label="שמונת הצלילים, מלמטה למעלה">
        {all.map((p, i) => (
          <button key={i} className={`${i < 4 ? "low" : "high"}${inside.has(noteText(p)) ? "" : " off"}`} onClick={() => void playNote([midiOf(p)])}>{nameHeOf(p)}</button>
        ))}
      </div>
      <MusicView music={music} player={player} label={`אקורד ${GREEK_HE[g]} על ${nameHeOf(root)}`} />
      <p className="cp-note" aria-live="polite"><Rich text={`*${GREEK_HE[g]} על ${nameHeOf(root)}.* ${SAY[g](nameHeOf(root), ROOTS[r][0])}`} /></p>
    </Widget>
  );
}
