/** One line about a chord that was tapped. Under a symbol, it is read as that symbol asks. */

import { describe as plain } from "../../twentieth/engine/describe";
import { memberOf, misfit, readSymbol, showSymbol } from "../../twentieth/engine/symbols";
import { SpelledPitch, midiOf, nameHeOf } from "../../workbook/pitch";

export function describe(notes: SpelledPitch[], symbol?: string | null): string | null {
  if (!symbol || !notes.length) return plain(notes);
  const s = readSymbol(symbol);
  const midis = notes.map(midiOf);
  const names = midis.map((m) => memberOf(s, m));
  if (notes.length === 1) return `*${nameHeOf(notes[0])}* הוא ${names[0]} של ${showSymbol(symbol)}.`;
  const once = names.filter((n, i) => names.indexOf(n) === i);
  const missing = misfit(s, midis, true) ? " יש כאן צליל שלא שייך לאקורד." : names.includes("1") ? "" : " השורש לא נשמע.";
  return `*${showSymbol(symbol)}.* מלמטה למעלה: ${once.join("–")}.${missing}`;
}
