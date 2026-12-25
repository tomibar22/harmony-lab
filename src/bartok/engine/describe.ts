/** One line of Hebrew about a chord that was tapped, with the names this book gives. */

import { acousticOf, greekOf, GREEK_HE } from "../../twentieth/engine/greek";
import { describe as plain } from "../../twentieth/engine/describe";
import { mod12, pcsOf } from "../../twentieth/engine/sonority";
import { SpelledPitch, midiOf, nameHeOf } from "../../workbook/pitch";

export function describe(notes: SpelledPitch[]): string | null {
  const m = notes.map(midiOf);
  const at = (pc: number) => nameHeOf(notes.find((p) => mod12(midiOf(p)) === pc) ?? notes[0]);
  const g = greekOf(m);
  if (g?.g === "γ") return `אקורד מז'ור־מינור (גמא) על ${at(g.root)}`;
  if (g) return `אקורד ${GREEK_HE[g.g]} על ${at(g.root)}`;
  const a = acousticOf(m);
  if (a !== null) return `אקורד אקוסטי על ${at(a)}`;
  // a bare fifth or tritone, however wide it is laid
  const pcs = pcsOf(m);
  if (pcs.length === 2 && notes.length > 2) {
    const up = mod12(pcs[1] - pcs[0]);
    const [low, high] = up === 5 ? [pcs[1], pcs[0]] : pcs;
    if (up === 5 || up === 7) return `קווינטה פתוחה: ${at(low)} ו${at(high)}`;
    if (up === 6) return `טריטון: ${at(low)} ו${at(high)}`;
  }
  return plain(notes);
}
