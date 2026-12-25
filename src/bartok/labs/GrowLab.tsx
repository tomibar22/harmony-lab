import { useMemo, useState } from "react";
import { Widget, usePlayer } from "../../components/ui";
import { Levels } from "../../counterpoint/Choice";
import { FNS, FN_HE, axisOf, fnOf } from "../../twentieth/engine/axis";
import { walkAlong } from "../../twentieth/engine/chords";
import { MusicView } from "../../twentieth/View";
import { pcHe } from "../../twentieth/Wheel";
import { Rich } from "../../workbook/Rich";
import { AxisWheel } from "../AxisWheel";
import { FnKey } from "./AxisLab";

/** Who has joined by now: the three chords everybody knows, then the relatives on one side, on the other, and on both. */
const STAGES = [
  { label: "שלושה", add: [0], text: "פה, דו וסול. כאן מתחילים ספרי ההרמוניה: תפקיד אחד, אקורד אחד." },
  { label: "שישה", add: [0, 9], text: "לכל אחד מהשלושה מצטרף המינור המקביל שלו, טרצה קטנה מתחתיו: רה מינור לפה, לה מינור לדו ומי מינור לסול. גם בקלאסיקה הם מחליפים זה את זה." },
  { label: "תשעה", add: [0, 9, 3], text: "עכשיו מהצד של המינור. לדו מינור יש מז'ור מקביל, מי♭. לפה מינור יש לה♭, ולסול מינור סי♭. הרומנטיקה נכנסה לכאן בלי להתנצל." },
  { label: "שנים־עשר", add: [0, 9, 3, 6], text: "עוד צעד אחד. ללה מז'ור יש מינור מקביל, פה♯. למי♭ מינור יש מז'ור מקביל, סול♭. *זה אותו צליל.* שתי הדרכים נפגשו, והמעגל נסגר." },
];

/** The family of every function grows by relatives until all twelve notes are in. */
export function GrowLab() {
  const [stage, setStage] = useState(0);
  const [k, setK] = useState(0);
  const player = usePlayer();
  const s = STAGES[stage];
  const base = axisOf(FNS[k], 0)[0];
  const only = [0, 7, 5].flatMap((r) => s.add.map((x) => (r + x) % 12));
  // C, A minor, A, F sharp minor, F sharp, E flat minor, E flat, C minor and home again
  const walk = useMemo(() => {
    const full = stage === 3;
    const steps: [number, "M" | "m"][] = full ? [[0, "M"], [9, "m"], [9, "M"], [6, "m"], [6, "M"], [3, "m"], [3, "M"], [0, "m"], [0, "M"]] : [[0, "M"], ...(stage ? ([[9, "m"], [0, "M"]] as [number, "M" | "m"][]) : []), ...(stage > 1 ? ([[0, "m"], [3, "M"], [0, "m"], [0, "M"]] as [number, "M" | "m"][]) : [])];
    const roots = steps.map(([x]) => (base + x) % 12);
    return { roots, music: { ...walkAlong(roots, steps.map(([, q]) => q)), words: roots.map((r, i) => `${pcHe(r)}${steps[i][1] === "m" ? " מינור" : ""}`) } };
  }, [stage, base]);
  return (
    <Widget title="המשפחה גדלה">
      <Levels name="כמה צלילים כבר בפנים" labels={STAGES.map((x) => x.label)} at={stage} onPick={(i) => { player.stop(); setStage(i); }} />
      <Levels name="התפקיד שמנגנים" labels={FNS.map((f) => FN_HE[f])} at={k} onPick={(i) => { player.stop(); setK(i); }} />
      <div className="tc-duo">
        <div>
          <AxisWheel tonic={0} show={stage === 3 ? ["T", "D", "S"] : []} only={only} at={player.index === null ? null : walk.roots[player.index]} label={`הצלילים שכבר בפנים: ${only.map(pcHe).join(", ")}`} />
          <FnKey />
        </div>
        <MusicView music={walk.music} player={player} about label={`קרובי המשפחה של ה${FN_HE[fnOf(base, 0)]}`} />
      </div>
      <p className="cp-note" aria-live="polite"><Rich text={s.text} /></p>
    </Widget>
  );
}
