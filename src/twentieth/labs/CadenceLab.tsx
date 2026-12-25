import { useMemo, useState } from "react";
import { Widget, usePlayer } from "../../components/ui";
import { Levels } from "../../counterpoint/Choice";
import { Rich } from "../../workbook/Rich";
import { MusicView } from "../View";
import { Wheel, pcHe } from "../Wheel";
import { shared, triadAt, walkAlong } from "../engine/chords";
import { mod12 } from "../engine/sonority";

const COMMON = ["אין צליל משותף", "צליל אחד משותף", "שני צלילים משותפים", "כל הצלילים משותפים"];
/** how the root comes home, by its distance above the tonic */
const HOME: Record<number, string> = {
  7: "השורש יורד קווינטה. הסיום הישיר והחזק ביותר.",
  4: "השורש יורד טרצה גדולה. ישיר, ורך יותר מקווינטה.",
  3: "השורש יורד טרצה קטנה. ישיר, ורך יותר מקווינטה.",
  2: "השורש יורד טון. ישיר, ומחליק הביתה.",
  1: "השורש יורד חצי טון. כמעט כל האקורד מחליק, והנחיתה חדה.",
  5: "השורש עולה קווינטה, או יורד קוורטה. סיום פלגלי, רגוע ורחב.",
  9: "השורש עולה טרצה קטנה. סיום פלגלי ורך.",
  8: "השורש עולה טרצה גדולה. סיום פלגלי וצבעוני.",
  10: "השורש עולה טון. סיום פלגלי, קצת עתיק.",
  11: "השורש עולה חצי טון. סיום פלגלי, מתוח מאוד.",
  6: "טריטון, אותו מרחק מכל צד. סיום מפתיע שזקוק לעזרה מהמנגינה.",
};

/** Eleven ways to come home to C. */
export function CadenceLab() {
  const [from, setFrom] = useState(7);
  const [q, setQ] = useState(0);
  const player = usePlayer();
  const roots = [0, from, 0];
  const qs = q ? (["M", "m", "M"] as const) : (["M", "M", "M"] as const);
  const music = useMemo(() => {
    const m = walkAlong([0, from, 0], q ? ["M", "m", "M"] : ["M"]);
    const bars = (line: string) => { const [a, b, c] = line.replace(/^h /, "").split(" "); return `h ${a} ${b} | w ${c}`; };
    return { meter: [4, 4] as [number, number], s: bars(m.s!), b: bars(m.b!), bpm: 69 };
  }, [from, q]);
  return (
    <Widget title="הדרכים הביתה">
      <Levels name="האקורד שלפני הסוף" labels={["מז'ורי", "מינורי"]} at={q} onPick={(i) => { player.stop(); setQ(i); }} />
      <div className="tc-duo">
        <Wheel marks={[0]} also={[from]} at={player.index === null ? null : roots[player.index]} onPick={(pc) => { player.stop(); if (pc) setFrom(pc); }} label="גלגל השורשים. הקישו על השורש של האקורד שלפני הסוף" />
        <MusicView music={music} player={player} about label={`${pcHe(from)}, ואז דו`} />
      </div>
      <p className="cp-note" aria-live="polite">
        <Rich text={`*${pcHe(from)} ${q ? "מינור" : "מז'ור"} אל דו.* ${HOME[from]} ${COMMON[shared(triadAt(from, qs[1]), triadAt(mod12(0), "M"))]} בין שני האקורדים.`} />
      </p>
    </Widget>
  );
}
