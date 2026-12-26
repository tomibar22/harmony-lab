import { useState } from "react";
import { Widget, usePlayer } from "../../components/ui";
import { Levels } from "../../counterpoint/Choice";
import { MusicView } from "../../twentieth/View";
import { Rich } from "../../workbook/Rich";
import { FIVE } from "../engine/forms";

/** One tune in five ways. */
export function FiveLab() {
  const [k, setK] = useState(0);
  const player = usePlayer();
  return (
    <Widget title="מנגינה אחת, חמש דרכים">
      <Levels name="הדרך" labels={FIVE.map((x) => x.he)} at={k} onPick={(i) => { player.stop(); setK(i); }} />
      <MusicView music={FIVE[k].music} player={player} about label={`המנגינה, ${FIVE[k].he}`} />
      <p className="cp-note" aria-live="polite"><Rich text={`*${FIVE[k].he}.* ${FIVE[k].say}`} /></p>
    </Widget>
  );
}
