import { useMemo, useState } from "react";
import { Widget, usePlayer } from "../../components/ui";
import { Levels } from "../../counterpoint/Choice";
import { MusicView } from "../../twentieth/View";
import { Rich } from "../../workbook/Rich";
import { Left, ROADS, leftMusic } from "../engine/forms";

const HANDS: { id: Left; he: string; say: string }[] = [
  { id: "shell", he: "shells", say: "שני צלילים: שורש, ועוד 7, 3 או 6. שומעים את כל ההרמוניה, ויד ימין חופשייה." },
  { id: "tenth", he: "דצימות", say: "שורש, והטרצה אוקטבה מעליה. צליל רחב וחם. ליד קטנה: שוברים, קודם הבס ואז הטרצה." },
  { id: "stride", he: "סטרייד", say: "בס על 1 ו־3, אקורד על 2 ו־4. היד קופצת, והפסנתר נשמע כמו תזמורת קטנה." },
];

/** One tune over one road, and three things the left hand may do about it. */
export function LeftLab() {
  const [road, setRoad] = useState(0);
  const [h, setH] = useState(0);
  const [tune, setTune] = useState(0);
  const player = usePlayer();
  const music = useMemo(() => leftMusic(road, HANDS[h].id, !tune), [road, h, tune]);
  const set = (f: () => void) => { player.stop(); f(); };
  return (
    <Widget title="שלוש ידי שמאל">
      <Levels name="הסולם" labels={ROADS.map((x) => x.he)} at={road} onPick={(i) => set(() => setRoad(i))} />
      <Levels name="יד שמאל" labels={HANDS.map((x) => x.he)} at={h} onPick={(i) => set(() => setH(i))} />
      <Levels name="המנגינה" labels={["עם מנגינה", "רק יד שמאל"]} at={tune} onPick={(i) => set(() => setTune(i))} />
      <MusicView music={music} player={player} label={`חמש תיבות, ${HANDS[h].he}`} />
      <p className="cp-note" aria-live="polite"><Rich text={`*${HANDS[h].he}.* ${HANDS[h].say}`} /></p>
    </Widget>
  );
}
