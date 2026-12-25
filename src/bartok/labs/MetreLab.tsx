import { useState } from "react";
import { Widget, usePlayer } from "../../components/ui";
import { Levels } from "../../counterpoint/Choice";
import type { Music } from "../../twentieth/engine/music";
import { MusicView } from "../../twentieth/View";
import { Rich } from "../../workbook/Rich";

const D = "D3+A3";
const G = "G2+D3";
/** One order of eleven notes, barred in three ways, each with its last note on a strong or on a weak beat. */
const TUNES: { label: string; tell: string; ends: [Music, Music] }[] = [
  {
    label: "זוגי",
    tell: "כל תיבה מתחלקת לשניים, והמנגינה צועדת.",
    ends: [
      { meter: [2, 4], s: "e A4 B4 D5 E5 | q D5 B4 | e G4 A4 D5 B4 | h A4", b: `h ${D} | ${G} | ${G} | ${D}`, accents: [0, 4, 6, 10] },
      { meter: [2, 4], s: "e A4 B4 D5 E5 | q D5 B4 | q G4 e A4 D5 | q B4 A4", b: `h ${D} | ${G} | ${G} | ${D}`, accents: [0, 4, 6, 9] },
    ],
  },
  {
    label: "אי־זוגי",
    tell: "אותם צלילים מתחילים להסתובב, כמו בריקוד במעגל.",
    ends: [
      { meter: [3, 4], s: "e A4 B4 D5 E5 q D5 | q B4 e G4 A4 D5 B4 | h. A4", b: `h. ${D} | ${G} | ${D}`, accents: [0, 5, 10] },
      { meter: [3, 4], s: "e A4 B4 D5 E5 q D5 | B4 G4 e A4 D5 | h B4 q A4", b: `h. ${D} | ${G} | ${D}`, accents: [0, 5, 9] },
    ],
  },
  {
    label: "לסירוגין",
    tell: "קצר, ארוך, קצר, ארוך. האוזן לא מספיקה להתרגל, וזה בדיוק העניין.",
    ends: [
      { meters: [[2, 4], [3, 4], [2, 4], [3, 4]], s: "e A4 B4 D5 E5 | q D5 B4 G4 | e A4 D5 q B4 | h. A4", b: `h ${D} | h. ${G} | h ${D} | h. ${D}`, accents: [0, 4, 7, 10] },
      { meters: [[2, 4], [3, 4], [2, 4], [3, 4]], s: "e A4 B4 D5 E5 | q D5 B4 G4 | A4 D5 | h B4 q A4", b: `h ${D} | h. ${G} | h ${D} | h. ${D}`, accents: [0, 4, 7, 9] },
    ],
  },
];
const ENDS = ["הצליל האחרון נוחת על פעמה חזקה, והדלת נסגרת.", "הצליל האחרון בא על פעמה חלשה, והדלת נשארת פתוחה."];

/** The same notes in the same order, in another metre. */
export function MetreLab() {
  const [k, setK] = useState(0);
  const [end, setEnd] = useState(0);
  const player = usePlayer();
  const t = TUNES[k];
  const pick = (set: (i: number) => void) => (i: number) => { player.stop(); set(i); };
  return (
    <Widget title="אותה מנגינה, משקל אחר">
      <Levels name="המשקל" labels={TUNES.map((x) => x.label)} at={k} onPick={pick(setK)} />
      <Levels name="הסיום" labels={["סיום חזק", "סיום חלש"]} at={end} onPick={pick(setEnd)} />
      <MusicView music={{ ...t.ends[end], bpm: 104 }} player={player} label={`אחד־עשר צלילים במשקל ${t.label}, ${end ? "סיום חלש" : "סיום חזק"}`} />
      <p className="cp-note" aria-live="polite"><Rich text={`*${t.label}.* ${t.tell} ${ENDS[end]}`} /></p>
    </Widget>
  );
}
