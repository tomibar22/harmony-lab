import { useMemo, useState } from "react";
import { Widget, usePlayer } from "../../components/ui";
import { Levels } from "../../counterpoint/Choice";
import { reflectSpelled } from "../../twentieth/engine/rows";
import { ScaleId, scaleOf, spell } from "../../twentieth/engine/scales";
import type { Music } from "../../twentieth/engine/music";
import { MusicView } from "../../twentieth/View";
import { Rich } from "../../workbook/Rich";
import { note, noteText } from "../../workbook/notes";

const HOME = note("D4");
const SCALES: { label: string; id: ScaleId; tell: string }[] = [
  { label: "אקוסטי", id: "overtone", tell: "רה, מי, פה♯, סול♯ הופכים לרה, דו, סי♭, לה♭. הסולם שלמטה הוא רה, מי, פה, סול, לה♭, סי♭, דו: כהה, בלי קווינטה זכה." },
  { label: "מז'ור", id: "ionian", tell: "מז'ור הופך לפריגי. הבהיר ביותר בזוג הופך לכהה." },
  { label: "דורי", id: "dorian", tell: "דורי הופך לדורי. הוא סימטרי סביב הבית, ולכן המראה לא משנה בו כלום." },
  { label: "פנטטוני", id: "minorPentatonic", tell: "3 ואז 2 הופכים ל־3 ואז 2 בירידה, ויוצא פנטטוני אחר: רה, מי, סול, לה, סי." },
  { label: "1:2", id: "octatonic", tell: "המודל 1:2 הופך ל־2:1. אותם שני צעדים, ועכשיו הטון בא ראשון כשעולים." },
];

/** A scale and its reflection under the note where both of them begin. */
export function MirrorLab() {
  const [k, setK] = useState(0);
  const [way, setWay] = useState(2);
  const player = usePlayer();
  const { id, tell } = SCALES[k];
  const music = useMemo<Music>(() => {
    const up = [...spell(HOME, id), { ...HOME, octave: HOME.octave + 1 }];
    const down = up.map((p) => reflectSpelled(p, HOME));
    const s = `q ${up.map(noteText).join(" ")}`;
    const b = `q ${down.map(noteText).join(" ")}`;
    const rest = `q ${up.map(() => "-").join(" ")}`;
    return { s: way === 1 ? rest : s, b: way === 0 ? rest : b, bpm: 104 };
  }, [id, way]);
  return (
    <Widget title="סולם ומראה, סביב רה">
      <Levels name="הסולם" labels={SCALES.map((x) => x.label)} at={k} onPick={(i) => { player.stop(); setK(i); }} />
      <Levels name="מה לשמוע" labels={["רק למעלה", "רק למטה", "שניהם יחד"]} at={way} onPick={(i) => { player.stop(); setWay(i); }} />
      <MusicView music={music} player={player} label={`${scaleOf(id).he} על רה והמראה שלו`} />
      <p className="cp-note" aria-live="polite"><Rich text={tell} /></p>
    </Widget>
  );
}
