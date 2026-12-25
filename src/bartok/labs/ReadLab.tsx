import { useState } from "react";
import { Widget, usePlayer } from "../../components/ui";
import { Levels } from "../../counterpoint/Choice";
import { MusicView } from "../../twentieth/View";
import { Rich } from "../../workbook/Rich";
import { PIECE, READINGS } from "../unit18/piece";

/** One small piece, read five times. */
export function ReadLab() {
  const [k, setK] = useState(0);
  const player = usePlayer();
  const r = READINGS[k];
  return (
    <Widget title="יצירה אחת, חמש קריאות">
      <Levels name="מה מחפשים" labels={READINGS.map((x) => x.label)} at={k} onPick={setK} />
      <p className="cp-note" aria-live="polite"><Rich text={`*${r.label}.* ${r.tell}`} /></p>
      <MusicView music={{ ...PIECE, brackets: r.brackets }} player={player} label={`שלוש־עשרה תיבות, מפה♯ אל דו. קריאה לפי ${r.label}`} />
    </Widget>
  );
}
