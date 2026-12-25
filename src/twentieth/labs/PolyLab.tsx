import { useMemo, useState } from "react";
import { Widget } from "../../components/ui";
import { Levels } from "../../counterpoint/Choice";
import { Rich } from "../../workbook/Rich";
import { note, noteText } from "../../workbook/notes";
import { midiOf, nameHeOf } from "../../workbook/pitch";
import { MusicView } from "../View";
import { Wheel } from "../Wheel";
import { closeAbove, shared, triadAt } from "../engine/chords";
import { mod12, pairsOf } from "../engine/sonority";

const LOW = [
  { he: "דו מז'ור", minor: false, places: [["C3", "E3", "G3"], ["G2", "C3", "E3"]] },
  { he: "דו מינור", minor: true, places: [["C3", "Eb3", "G3"], ["G2", "C3", "Eb3"]] },
];
const FAR = [
  "אותו שורש בשתי הידיים. עדיין אקורד אחד.",
  "שכן במעגל הקווינטות. שני המשולשים כמעט נמסים לאחד.",
  "שני צעדים במעגל. עדיין אפשר לדמיין סולם אחד שמכיל את שניהם.",
  "שלושה צעדים. שומעים כבר שני צבעים.",
  "ארבעה צעדים. המרחק ברור, והחיכוך גדל.",
  "חמישה צעדים. כמעט אין קשר בין הידיים.",
  "הצד השני של המעגל. שני עולמות יחד.",
];
const COMMON = ["אין צליל משותף", "צליל משותף אחד", "שני צלילים משותפים", "כל הצלילים משותפים"];

/** One triad for each hand: the lower stays, the upper is chosen on the wheel. */
export function PolyLab() {
  const [low, setLow] = useState(0);
  const [place, setPlace] = useState(1);
  const [root, setRoot] = useState(2);
  const [q, setQ] = useState(0);
  const lower = useMemo(() => LOW[low].places[place].map(note), [low, place]);
  const upper = useMemo(() => closeAbove(triadAt(root, q ? "m" : "M"), 62), [root, q]);
  const music = useMemo(() => ({ s: `w ${upper.map(noteText).join("+")}`, b: `w ${lower.map(noteText).join("+")}`, bpm: 72 }), [lower, upper]);
  const steps = Math.min(mod12(root * 7), 12 - mod12(root * 7));
  const sharp = pairsOf([...lower, ...upper].map(midiOf)).filter((p) => p.tension === "sharp").length;
  const name = `${nameHeOf(triadAt(root, q ? "m" : "M")[0])} ${q ? "מינור" : "מז'ור"}`;
  return (
    <Widget title="אקורד לכל יד">
      <Levels name="יד שמאל" labels={LOW.map((l) => l.he)} at={low} onPick={setLow} />
      <Levels name="המצב שלה" labels={["השורש בבס", "הקווינטה בבס"]} at={place} onPick={setPlace} />
      <Levels name="יד ימין" labels={["משולש מז'ורי", "משולש מינורי"]} at={q} onPick={setQ} />
      <div className="tc-duo">
        <Wheel marks={[0]} also={[root]} at={root} onPick={setRoot} label="מעגל הקווינטות. הקישו על השורש של יד ימין" />
        <MusicView music={music} label={`${LOW[low].he} ומעליו ${name}`} />
      </div>
      <p className="cp-note" aria-live="polite">
        <Rich text={`*${name} מעל ${LOW[low].he}.* ${FAR[steps]} ${COMMON[shared(lower, upper)]}${sharp ? `, ו${sharp === 1 ? "דיסוננס חריף אחד" : `־${sharp} דיסוננסים חריפים`}` : ", ובלי דיסוננס חריף"}.`} />
      </p>
    </Widget>
  );
}
