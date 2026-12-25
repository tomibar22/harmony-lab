/** One line of Hebrew about a chord that was tapped, with the names this book gives. */

import { acousticOf, greekOf, GREEK_HE } from "../../twentieth/engine/greek";
import { describe as plain } from "../../twentieth/engine/describe";
import { mod12 } from "../../twentieth/engine/sonority";
import { SpelledPitch, midiOf, nameHeOf } from "../../workbook/pitch";

export function describe(notes: SpelledPitch[]): string | null {
  const m = notes.map(midiOf);
  const at = (pc: number) => nameHeOf(notes.find((p) => mod12(midiOf(p)) === pc) ?? notes[0]);
  const g = greekOf(m);
  if (g?.g === "γ") return `אקורד מז'ור־מינור (גמא) על ${at(g.root)}`;
  if (g) return `אקורד ${GREEK_HE[g.g]} על ${at(g.root)}`;
  const a = acousticOf(m);
  if (a !== null) return `אקורד אקוסטי על ${at(a)}`;
  return plain(notes);
}
