import { useMemo, useState } from "react";
import { Widget, usePlayer } from "../../components/ui";
import { Levels } from "../../counterpoint/Choice";
import { Rich } from "../../workbook/Rich";
import { MusicView } from "../View";
import { Wheel, pcHe } from "../Wheel";
import { Q, shared, triadAt, walkRoots } from "../engine/chords";

const STEPS: { he: string; by: number; about: string }[] = [
  { he: "קווינטה", by: 5, about: "הצעד החזק ביותר. האוזן מוכנה לו." },
  { he: "טרצה גדולה", by: 8, about: "רך וצבעוני. שלושה צעדים, ושוב בבית." },
  { he: "טרצה קטנה", by: 9, about: "ארבעה שורשים שמחלקים את האוקטבה שווה בשווה." },
  { he: "טון", by: 10, about: "ישיר, בלי צליל משותף. הכיוון ברור רק אם הקולות החיצוניים עוזרים." },
  { he: "חצי טון", by: 11, about: "כל האקורד מחליק. קרוב מאוד במקלדת, רחוק מאוד בסולם." },
  { he: "טריטון", by: 6, about: "הקפיצה הרחוקה ביותר. אחרי שני צעדים חוזרים לאותו מקום." },
];
const QS: { he: string; qs: Q[] }[] = [
  { he: "מז'וריים", qs: ["M"] },
  { he: "מינוריים", qs: ["m"] },
  { he: "לסירוגין", qs: ["M", "m"] },
];
const COMMON = ["אין צלילים משותפים", "צליל משותף אחד", "שני צלילים משותפים"];

/** Triads that walk by one step again and again, on a wheel and on the staff. */
export function RootLab() {
  const [step, setStep] = useState(1);
  const [kind, setKind] = useState(0);
  const [from, setFrom] = useState(0);
  const player = usePlayer();
  const { by, about } = STEPS[step];
  const qs = QS[kind].qs;
  const back = [1, 2, 3, 4, 6, 12].find((n) => (n * by) % 12 === 0)!;
  const n = Math.min(back + 1, 8);
  const { roots, music } = useMemo(() => walkRoots(from, by, qs, n), [from, by, qs, n]);
  const pick = (f: () => void) => { player.stop(); f(); };
  const pair = [shared(triadAt(from, qs[0]), triadAt(from + by, qs[1 % qs.length])), shared(triadAt(from + by, qs[1 % qs.length]), triadAt(from + 2 * by, qs[0]))];
  return (
    <Widget title="השורש יוצא לדרך">
      <Levels name="הצעד של השורש" labels={STEPS.map((s) => s.he)} at={step} onPick={(i) => pick(() => setStep(i))} />
      <Levels name="סוג האקורדים" labels={QS.map((q) => q.he)} at={kind} onPick={(i) => pick(() => setKind(i))} />
      <div className="tc-duo">
        <Wheel path={roots} at={player.index === null ? null : roots[player.index]} onPick={(pc) => pick(() => setFrom(pc))} label="גלגל השורשים, לפי קווינטות. הקישו על צליל כדי להתחיל ממנו" />
        <MusicView music={music} player={player} about label="האקורדים שבדרך" />
      </div>
      <p className="cp-note" aria-live="polite">
        <Rich text={`*מתחילים מ${pcHe(from)}.* ${about} ${pair[0] === pair[1] ? `בין אקורד לאקורד ${COMMON[pair[0]]}.` : "מספר הצלילים המשותפים משתנה מצעד לצעד."}${back === 12 ? " הדרך עוברת בכל שנים־עשר השורשים, וכאן רואים רק את תחילתה." : ""}`} />
      </p>
    </Widget>
  );
}
