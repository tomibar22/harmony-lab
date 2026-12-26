/** Chord symbols: what "G7b9" asks for, what it allows, and how it is written.
 *  A chord is always checked against its symbol. Four notes without their root
 *  can be two chords at once, so nothing here guesses a name from notes. */

import { note } from "../../workbook/notes";
import { SpelledPitch, midiOf, nameHeOf, nameOf } from "../../workbook/pitch";
import type { ScaleId } from "./scales";

const mod12 = (n: number) => ((n % 12) + 12) % 12;

type Sort = {
  /** semitones above the root that must sound: the notes that tell this chord from others */
  must: number[];
  /** what may be added */
  may: number[];
  /** at least one of these */
  some?: number[];
  scale: ScaleId;
  he: string;
};

const DOM = { must: [4, 10], may: [0, 7, 2, 9] };
const S = {
  "": { must: [4], may: [0, 7, 2], scale: "ionian", he: "מז׳ור" },
  "6": { must: [4, 9], may: [0, 7, 2], scale: "ionian", he: "מז׳ור עם סקסטה" },
  "69": { must: [4, 9, 2], may: [0, 7, 6], scale: "ionian", he: "מז׳ור עם סקסטה ו־9" },
  maj7: { must: [4, 11], may: [0, 7, 2, 9, 6], scale: "ionian", he: "ספטאקורד גדול" },
  maj9: { must: [4, 11, 2], may: [0, 7, 9, 6], scale: "ionian", he: "ספטאקורד גדול עם 9" },
  maj13: { must: [4, 11, 9], may: [0, 7, 2, 6], scale: "ionian", he: "ספטאקורד גדול עם 13" },
  "maj7#11": { must: [4, 11, 6], may: [0, 7, 2, 9], scale: "lydian", he: "ספטאקורד גדול עם 11 מוגבהת" },
  "maj7#5": { must: [4, 11, 8], may: [0, 2, 6, 9], scale: "lydianAug", he: "ספטאקורד גדול עם קווינטה מוגדלת" },
  m: { must: [3], may: [0, 7, 2], scale: "dorian", he: "מינור" },
  m6: { must: [3, 9], may: [0, 7, 2, 11], scale: "melodicMinor", he: "מינור עם סקסטה" },
  m7: { must: [3, 10], may: [0, 7, 2, 5, 9], scale: "dorian", he: "ספטאקורד קטן" },
  m9: { must: [3, 10, 2], may: [0, 7, 5, 9], scale: "dorian", he: "ספטאקורד קטן עם 9" },
  m11: { must: [3, 10, 5], may: [0, 7, 2, 9], scale: "dorian", he: "ספטאקורד קטן עם 11" },
  mM7: { must: [3, 11], may: [0, 7, 2, 9, 5], scale: "melodicMinor", he: "מינור עם ספטימה גדולה" },
  m7b5: { must: [3, 6, 10], may: [0, 2, 5, 8], scale: "locrianNat2", he: "חצי מוקטן" },
  dim7: { must: [3, 6, 9], may: [0, 2, 5, 8, 11], scale: "wholeHalf", he: "מוקטן" },
  "7": { ...DOM, scale: "mixolydian", he: "דומיננטה" },
  "9": { must: [4, 10, 2], may: [0, 7, 9], scale: "mixolydian", he: "דומיננטה עם 9" },
  "13": { must: [4, 10, 9], may: [0, 7, 2], scale: "mixolydian", he: "דומיננטה עם 13" },
  "7#11": { must: [4, 10, 6], may: [0, 7, 2, 9], scale: "overtone", he: "דומיננטה עם 11 מוגבהת" },
  "13#11": { must: [4, 10, 6, 9], may: [0, 7, 2], scale: "overtone", he: "דומיננטה עם 11 מוגבהת ו־13" },
  "7b9": { must: [4, 10, 1], may: [0, 7, 9, 3, 6], scale: "octatonic", he: "דומיננטה עם ♭9" },
  "7#9": { must: [4, 10, 3], may: [0, 7, 9, 1, 6, 8], scale: "octatonic", he: "דומיננטה עם ♯9" },
  "13b9": { must: [4, 10, 1, 9], may: [0, 7, 3, 6], scale: "octatonic", he: "דומיננטה עם ♭9 ו־13" },
  "13b9#11": { must: [4, 10, 1, 9, 6], may: [0, 7, 3], scale: "octatonic", he: "דומיננטה עם ♭9, ♯11 ו־13" },
  "7#5": { must: [4, 10, 8], may: [0, 2, 6], scale: "wholeTone", he: "דומיננטה עם קווינטה מוגדלת" },
  "7b13": { must: [4, 10, 8], may: [0, 1, 2, 3, 7], scale: "altered", he: "דומיננטה עם ♭13" },
  "7alt": { must: [4, 10], may: [0, 1, 3, 6, 8], some: [1, 3, 6, 8], scale: "altered", he: "דומיננטה משונה" },
  "7sus": { must: [5, 10], may: [0, 7, 2, 9], scale: "mixolydian", he: "דומיננטה עם קוורטה במקום טרצה" },
  susb9: { must: [5, 1], may: [0, 7, 10, 3, 8, 9], scale: "phrygian", he: "פריגי" },
} satisfies Record<string, Sort>;

export type SortId = keyof typeof S;
export const SORTS: Record<SortId, Sort> = S;

export type Sym = { root: SpelledPitch; sort: SortId; bass?: SpelledPitch };
const FORM = /^([A-G][#b]?)(.*?)(?:\/([A-G][#b]?))?$/;

/** "Bb7b9/D" read into its parts. A symbol that is not on the list is a slip of the writer. */
export function readSymbol(text: string): Sym {
  const m = FORM.exec(text);
  if (!m || !(m[2] in S)) throw new Error(`unreadable chord symbol: "${text}"`);
  return { root: note(`${m[1]}4`), sort: m[2] as SortId, ...(m[3] && { bass: note(`${m[3]}4`) }) };
}
export const rootPc = (s: Sym) => mod12(midiOf(s.root));
export const sortOf = (s: Sym): Sort => S[s.sort];

const sortShown = (id: SortId) => (id === "mM7" ? "m(maj7)" : id === "69" ? "6/9" : id.replace("dim7", "°7").replace(/b/g, "♭").replace(/#/g, "♯"));
/** As it is printed: "B♭7♭9". */
export const showSymbol = (text: string): string => {
  const s = readSymbol(text);
  return `${nameOf(s.root)}${sortShown(s.sort)}${s.bass ? `/${nameOf(s.bass)}` : ""}`;
};
export const showSort = (text: string): string => sortShown(readSymbol(text).sort) || "מז׳ור";
const DOMS = new Set<SortId>(["7", "9", "13", "7#11", "13#11", "7b9", "7#9", "13b9", "13b9#11", "7#5", "7b13", "7alt"]);
export const isDominant = (s: Sym) => DOMS.has(s.sort);
export const isMinor = (s: Sym) => S[s.sort].must.includes(3) && s.sort !== "7#9";

/** The name of a note as a member of the chord: "1", "3", "7", "♭9"… */
export function memberOf(s: Sym, midi: number): string {
  const x = mod12(midi - rootPc(s));
  const sus = s.sort === "7sus" || s.sort === "susb9";
  switch (x) {
    case 0: return "1";
    case 1: return "♭9";
    case 2: return "9";
    case 3: return isMinor(s) ? "3" : "♯9";
    case 4: return "3";
    case 5: return sus ? "4" : "11";
    case 6: return s.sort === "m7b5" || s.sort === "dim7" ? "5" : "♯11";
    case 7: return "5";
    case 8: return s.sort === "maj7#5" || s.sort === "7#5" ? "♯5" : "♭13";
    case 9: return s.sort === "dim7" ? "7" : s.sort === "6" || s.sort === "m6" || s.sort === "69" ? "6" : "13";
    default: return "7";
  }
}

/** What is wrong with these notes under this symbol, in words; null when nothing is. */
export function misfit(s: Sym, midis: number[], loose?: boolean): string | null {
  const { must, may, some } = sortOf(s);
  const heard = new Set(midis.map((m) => mod12(m - rootPc(s))));
  const over = s.bass ? mod12(midiOf(s.bass) - rootPc(s)) : null;
  const all = new Set([...must, ...may, ...(over === null ? [] : [over])]);
  // over a fourth, the major third is welcome: the two are a major seventh apart
  const fourth = midis.filter((m) => mod12(m - rootPc(s)) === 5);
  if (s.sort === "7sus" && midis.every((m) => mod12(m - rootPc(s)) !== 4 || fourth.some((f) => f < m))) all.add(4);
  const out = [...heard].find((x) => !all.has(x));
  if (out !== undefined) return `הצליל שמעל השורש ב־${out} חצאי טונים לא שייך לאקורד`;
  if (loose) return null;
  const missing = must.find((x) => !heard.has(x));
  if (missing !== undefined) return `חסר כאן ${memberOf(s, rootPc(s) + missing)}`;
  if (some && !some.some((x) => heard.has(x))) return "חסר כאן צליל משונה";
  if (over !== null && mod12(Math.min(...midis)) !== mod12(midiOf(s.bass!))) return `הבס כאן הוא ${nameHeOf(s.bass!)}`;
  return null;
}
