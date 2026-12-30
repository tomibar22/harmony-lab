/** The pieces this book orchestrates again and again. The melodies are in the public domain; the four-voice
 *  settings under them were written for this book. */

import type { Piece } from "./engine/arrange";

/** The theme of the hymn to joy from Beethoven's ninth symphony, in D, set in four voices. */
export const ODE = {
  sig: 2, meter: [4, 4] as [number, number], bpm: 96,
  s: "q F#5 F#5 G5 A5 | A5 G5 F#5 E5 | D5 D5 E5 F#5 | q. F#5 e E5 h E5 | q F#5 F#5 G5 A5 | A5 G5 F#5 E5 | D5 D5 E5 F#5 | q. E5 e D5 h D5",
  a: "q A4 B4 B4 A4 | D5 B4 A4 A4 | F#4 F#4 G4 A4 | h A4 A4 | q A4 B4 B4 A4 | D5 B4 A4 A4 | F#4 F#4 G4 A4 | h A4 F#4",
  t: "q D4 D4 D4 F#4 | F#4 E4 D4 C#4 | D4 D4 B3 D4 | h D4 C#4 | q D4 D4 D4 F#4 | F#4 E4 D4 C#4 | D4 D4 B3 D4 | h C#4 D4",
  b: "q D3 B2 G2 D3 | F#3 G3 D3 A2 | D3 B2 E3 D3 | h D3 A2 | q D3 B2 G2 D3 | F#3 G3 D3 A2 | D3 B2 E3 D3 | h A2 D3",
} satisfies Piece;
export const ODE_HE = "בטהובן, הנושא של ההימנון לשמחה מהסימפוניה התשיעית. ההרמוניה נכתבה לספר הזה";
