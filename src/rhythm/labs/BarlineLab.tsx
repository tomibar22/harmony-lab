import { useMemo, useState } from "react";
import { Widget, usePlayer } from "../../components/ui";
import { Levels } from "../../counterpoint/Choice";
import { MusicView } from "../../twentieth/View";
import { Rich } from "../../workbook/Rich";
import { barred } from "../engine/build";

const SAY = [
  "*בלי קדמה.* הצליל הראשון הוא ״אחת״, והמנגינה יורדת מראש ההר.",
  "*רבע אחד של קדמה.* הצליל הראשון הוא רק נשימה. המשקל נופל על רה.",
  "*שני רבעים.* עכשיו דו הוא היעד, ושני הצלילים שלפניו מגלגלים אליו.",
  "*שלושה רבעים.* כמעט תיבה שלמה של הכנה, והבית הוא סול הנמוך.",
];

/** Sixteen notes that never change, and a barline that moves under them. */
export function BarlineLab() {
  const [k, setK] = useState(0);
  const player = usePlayer();
  const music = useMemo(() => barred(k as 0 | 1 | 2 | 3), [k]);
  return (
    <Widget title="קו התיבה זז">
      <Levels name="כמה רבעים לפני התיבה הראשונה" labels={["0", "1", "2", "3"]} at={k} onPick={(i) => { player.stop(); setK(i); }} />
      <MusicView music={music} player={player} label="אותה מנגינה, קו תיבה אחר" />
      <p className="cp-note" aria-live="polite"><Rich text={SAY[k]} /></p>
    </Widget>
  );
}
