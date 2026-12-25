import { useMemo, useState } from "react";
import { Widget } from "../../components/ui";
import { Levels } from "../../counterpoint/Choice";
import { Rich } from "../../workbook/Rich";
import { MusicView } from "../View";
import { pcHe } from "../Wheel";
import { DOOR_FROM, DOOR_TO, WORLDS, World, doorOf, seam, worldsMusic } from "../engine/worlds";

/** One interval, turned over, opens the way to another kind of chord. */
export function DoorLab() {
  const [from, setFrom] = useState(0);
  const [to, setTo] = useState(0);
  const d = doorOf(from, to);
  return (
    <Widget title="המרווח שפותח דלת">
      <Levels name="מאיפה" labels={DOOR_FROM} at={from} onPick={setFrom} />
      <Levels name="לאן" labels={DOOR_TO} at={to} onPick={setTo} />
      <MusicView key={d.music.s} music={d.music} about label={`מ${d.from} ל${d.to}`} />
      <p className="cp-note" aria-live="polite"><Rich text={d.says} /></p>
    </Widget>
  );
}

const PLACE = ["תיבה ראשונה", "תיבה שנייה", "תיבה שלישית"];
/** One tune in three bars, and a kind of harmony for each of them. */
export function WorldLab() {
  const [worlds, setWorlds] = useState<World[]>([0, 4, 1]);
  const music = useMemo(() => worldsMusic(worlds), [worlds]);
  const says = [0, 1].map((i) => {
    const same = seam(i, worlds).map(pcHe);
    const where = i ? "בתפר השני" : "בתפר הראשון";
    return same.length ? `${where} ${same.length === 1 ? "נשאר" : "נשארים"} ${same.join(", ")}.` : `${where} אין אף צליל משותף, ורק המנגינה מחברת.`;
  });
  const one = new Set(worlds).size === 1;
  return (
    <Widget title="מנגינה אחת, שלושה עולמות">
      {PLACE.map((p, i) => <Levels key={p} name={p} labels={[...WORLDS]} at={worlds[i]} onPick={(k) => setWorlds(worlds.map((w, j) => (j === i ? (k as World) : w)))} />)}
      <MusicView key={music.s} music={music} about label="המנגינה בשלושה מרקמים" />
      <p className="cp-note" aria-live="polite"><Rich text={one ? "*מרקם אחד לכל הדרך.* החליפו תיבה אחת, והקשיבו לתפר." : `*${says.join(" ")}* המנגינה לא השתנתה בכלל.`} /></p>
    </Widget>
  );
}
