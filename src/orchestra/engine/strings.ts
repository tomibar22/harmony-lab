/** Where a note sits on a bowed string instrument, and which notes can sound together. No UI here. */

import { Instrument, inst } from "./instruments";

/** How far a hand reaches across two neighbouring strings, in semitones between the two stopped places:
 *  comfortably, and with a stretch. A cello's semitones are wider apart than a violin's. */
const SPAN: Record<string, [number, number]> = { vn: [5, 8], va: [5, 7], vc: [3, 5], cb: [2, 3] };

/** Every string a note can be played on, with how many semitones above the open string it is stopped. */
export function placesOf(i: Instrument, midi: number): { string: number; stop: number }[] {
  return (i.strings ?? []).flatMap((open, k) => (midi >= open && midi <= open + 31 ? [{ string: k, stop: midi - open }] : []));
}

/** The position a stop falls in: the open string is 0, a whole step up is first position, and so on. */
export const positionOf = (stop: number) => (stop === 0 ? 0 : Math.max(1, Math.ceil((stop - 1) / 2)));

export type Stops = { ok: "easy" | "hard" | "no"; says: string; on?: { string: number; stop: number }[] };

/** Can these notes sound together on one instrument, each on a string of its own? */
export function stopsOf(id: string, midis: number[]): Stops {
  const i = inst(id);
  const notes = [...midis].sort((a, b) => a - b);
  const n = notes.length;
  const strings = i.strings ?? [];
  if (n < 2) return { ok: "easy", says: "צליל אחד." };
  if (n > strings.length) return { ok: "no", says: "יותר צלילים ממיתרים." };
  const [easy, hard] = SPAN[id] ?? [4, 6];
  let best: Stops = { ok: "no", says: "אין דרך לשים את הצלילים על מיתרים שכנים." };
  // n neighbouring strings, low note on the low string
  for (let first = 0; first + n <= strings.length; first++) {
    const on = notes.map((m, k) => ({ string: first + k, stop: m - strings[first + k] }));
    if (on.some((x) => x.stop < 0 || x.stop > 24)) continue;
    const stopped = on.filter((x) => x.stop > 0).map((x) => x.stop);
    const reach = stopped.length ? Math.max(...stopped) - Math.min(...stopped) : 0;
    // high up the string, the hand can still reach across, but only so far
    const top = stopped.length ? Math.max(...stopped) : 0;
    const ok = top > 19 ? "no" : reach <= easy && top <= 12 ? "easy" : reach <= hard ? "hard" : "no";
    const open = on.filter((x) => x.stop === 0).length;
    const says = ok === "no" ? (top > 19 ? "צליל אחד גבוה מדי על המיתר שלו." : "האצבעות רחוקות מדי זו מזו.") : `${open ? `${open === n ? "כל המיתרים פתוחים" : `מיתר פתוח ${open === 1 ? "אחד" : open}`}, ` : ""}${ok === "easy" ? "נוח" : "אפשרי, אבל דורש מתיחה"}.`;
    const cand: Stops = { ok, says, on };
    const rank = (s: Stops) => (s.ok === "easy" ? 2 : s.ok === "hard" ? 1 : 0);
    if (rank(cand) > rank(best) || (rank(cand) === rank(best) && open > (best.on?.filter((x) => x.stop === 0).length ?? -1))) best = cand;
  }
  return best;
}
