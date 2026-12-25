import { useMemo, useState } from "react";
import { Widget } from "../../components/ui";
import { Levels } from "../../counterpoint/Choice";
import { Rich } from "../../workbook/Rich";
import { noteText } from "../../workbook/notes";
import { MusicView } from "../View";
import { Wheel, pcHe } from "../Wheel";
import { triadAt } from "../engine/chords";
import { scalePcs, spell } from "../engine/scales";
import { mod12 } from "../engine/sonority";

/** the tune as steps of a major scale from its tonic, two bars and a landing */
const TUNE: [string, number][] = [["q", 2], ["q", 4], ["q", 3], ["q", 1], ["q", 6], ["q", 5], ["h", 4], ["q", 3], ["q", 1], ["q", -1], ["q", 1], ["w", 0]];
const BASS = "e C3 G3 E3 G3 B2 F3 D3 F3 | C3 G3 E3 G3 A2 E3 C3 E3 | F2 C3 A2 C3 G2 D3 B2 D3 | w C3+G3";
const FAR = [
  "אותה טונליות בשתי הידיים. אין כאן שני עולמות.",
  "שכנות קרובות. קל לשמוע טונליות אחת עם צליל אחד זר.",
  "נעים, וכבר מרגישים שני מקומות.",
  "שני צבעים ברורים, כל אחד במקומו.",
  "הפרדה טובה, עם חיכוך.",
  "כמעט הכול שונה. בין שני הבתים יש רק חצי טון.",
  "הצד השני של המעגל. ההפרדה חדה, והצירוף מהדהד במיוחד.",
];

/** One key below that never changes, and another above it. */
export function ZoneLab() {
  const [key, setKey] = useState(4);
  const [near, setNear] = useState(1);
  const tonic = triadAt(key, "M")[0];
  const music = useMemo(() => {
    const low = spell({ ...tonic, octave: near ? 5 : 4 }, "ionian");
    const drop = key > 6 ? 1 : 0; // keep the high keys inside the staff
    let beat = 0;
    const s = TUNE.map(([d, step]) => {
      const p = low[(step + 7) % 7];
      const bar = beat && beat % 4 === 0 ? "| " : "";
      beat += { q: 1, h: 2, w: 4 }[d]!;
      return `${bar}${d} ${noteText({ ...p, octave: p.octave + (step < 0 ? -1 : 0) - drop })}`;
    }).join(" ");
    return { meter: [4, 4] as [number, number], s, b: BASS, bpm: 96 };
  }, [key, near]); // eslint-disable-line react-hooks/exhaustive-deps
  const steps = Math.min(mod12(key * 7), 12 - mod12(key * 7));
  const mine = scalePcs("C4", "ionian");
  const both = scalePcs({ ...tonic, octave: 4 }, "ionian").filter((x) => mine.includes(x)).length;
  return (
    <Widget title="שני אזורים">
      <Levels name="המרחק בין הידיים" labels={["צפוף", "מרווח"]} at={near} onPick={setNear} />
      <div className="tc-duo">
        <Wheel marks={[0]} also={[key]} onPick={setKey} label="מעגל הקווינטות. הקישו על הטונליות של היד העליונה" />
        <MusicView key={music.s} music={music} label={`דו מז'ור למטה, ${pcHe(key)} מז'ור למעלה`} />
      </div>
      <p className="cp-note" aria-live="polite">
        <Rich text={`*${pcHe(key)} מז'ור מעל דו מז'ור, ${both} צלילים משותפים.* ${FAR[steps]}${near ? "" : " בצפיפות הזאת הידיים נדבקות זו לזו, והגבול מיטשטש."}`} />
      </p>
    </Widget>
  );
}
