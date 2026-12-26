import { useMemo, useState } from "react";
import { Widget } from "../../components/ui";
import { Levels } from "../../counterpoint/Choice";
import { playNote } from "../../engine/audio";
import { SCALES, spell } from "../../twentieth/engine/scales";
import { memberOf, readSymbol, showSymbol, sortOf } from "../../twentieth/engine/symbols";
import { KeyTone, Piano } from "../../twentieth/Piano";
import { Rich } from "../../workbook/Rich";
import { midiOf, nameHeOf } from "../../workbook/pitch";
import { Place, placeOf } from "../engine/build";
import { pile } from "../engine/voicings";

const CHORDS = ["Dm7", "G7", "Cmaj7", "Cmaj7#11", "Esusb9"];
const HAND: Record<string, string> = { Dm7: "1 7 3", G7: "1 7 3", Cmaj7: "1 7 3", "Cmaj7#11": "1 7 3", Esusb9: "1 4 ♭9" };
const FLAT = ["דו", "רה♭", "רה", "מי♭", "מי", "פה", "פה♯", "סול", "לה♭", "לה", "סי♭", "סי"];
const SAY: Record<Place, string> = {
  chord: "צליל של האקורד. אפשר לנוח עליו.",
  scale: "צליל של הסולם. הוא צבע, ואפשר להישאר עליו.",
  care: "שייך לסולם, אבל הוא חצי טון מעל צליל של האקורד. בדרך הוא טוב, ולנוח עליו קשה.",
  out: "מחוץ לסולם. טוב רק כמעבר אל שכן.",
};
const TONE: Record<Place, KeyTone> = { chord: "ok", scale: "on", care: "bad", out: "bad" };

/** Hold a chord and try every note over it. */
export function ModeLab() {
  const [k, setK] = useState(0);
  const [at, setAt] = useState<number | null>(null);
  const sym = CHORDS[k];
  const s = readSymbol(sym);
  const hand = useMemo(() => pile(sym, HAND[sym], 48).map(midiOf), [sym]);
  const scale = sortOf(s).scale;
  const names = spell(s.root, scale).map(nameHeOf);
  const tones: Record<number, KeyTone> = {};
  for (let m = 62; m <= 77; m++) if (placeOf(sym, m) !== "out") tones[m] = placeOf(sym, m) === "chord" ? "given" : "soft";
  const place = at === null ? null : placeOf(sym, at);
  if (at !== null) tones[at] = TONE[place!];
  return (
    <Widget title="להחזיק אקורד, לנסות כל צליל">
      <Levels name="האקורד" labels={CHORDS.map(showSymbol)} at={k} onPick={(i) => { setK(i); setAt(null); }} />
      <div style={{ marginTop: "1rem" }}>
        <Piano from={62} to={77} tones={tones} names={at === null ? {} : { [at]: FLAT[at % 12] }} say={(m) => FLAT[m % 12]} label="מקלדת. האקורד נשמע יחד עם כל צליל" onKey={(m) => { setAt(m); void playNote([...hand, m]); }} />
      </div>
      <p className="cp-note" aria-live="polite">
        <Rich text={at === null ? `*${showSymbol(sym)}: ${SCALES[scale].he}.* ${names.join(", ")}. הנקודה מסמנת את צלילי האקורד, והירוקים בלי נקודה הם שאר הסולם. הקישו על קליד.` : `*${FLAT[at % 12]} הוא ${memberOf(s, at)} של ${showSymbol(sym)}.* ${SAY[place!]}`} />
      </p>
    </Widget>
  );
}
