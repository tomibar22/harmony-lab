import { useMemo, useState } from "react";
import { Widget } from "../../components/ui";
import { Levels } from "../../counterpoint/Choice";
import { note } from "../../workbook/notes";
import { TETRA, TetraId, joined, scaleOf, spellSemis } from "../engine/scales";
import { ScaleView } from "./ScaleLab";

const LOW: TetraId[] = ["major", "minor", "phrygian", "harmonic", "lydian", "hungarian"];
const HIGH: TetraId[] = ["major", "minor", "phrygian", "harmonic"];

/** Two halves of a scale, chosen freely, and the scale they make. */
export function TetraLab() {
  const [low, setLow] = useState(3);
  const [high, setHigh] = useState(3);
  const { semis, id } = joined(LOW[low], HIGH[high]);
  const notes = useMemo(() => spellSemis(note("C4"), joined(LOW[low], HIGH[high]).semis), [low, high]);
  const wide = semis.some((x, i) => i > 0 && x - semis[i - 1] === 3);
  return (
    <Widget title="סולם משני חצאים">
      <p className="tc-half">החצי התחתון, מדו</p>
      <Levels name="החצי התחתון" labels={LOW.map((x) => TETRA[x].he)} at={low} onPick={setLow} />
      <p className="tc-half">החצי העליון, מסול</p>
      <Levels name="החצי העליון" labels={HIGH.map((x) => TETRA[x].he)} at={high} onPick={setHigh} />
      <ScaleView
        key={`${low}${high}`}
        notes={notes}
        name={id ? scaleOf(id).he : "סולם חדש"}
        about={`${id ? `קיבלנו סולם מוכר: *${scaleOf(id).he}*.` : "לצירוף הזה אין שם ברשימה שלנו. הוא סולם לכל דבר."}${wide ? " יש בו רווח של טון וחצי, והאוזן תופסת אותו מיד." : ""}`}
      />
    </Widget>
  );
}
