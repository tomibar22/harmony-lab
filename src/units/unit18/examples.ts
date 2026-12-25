import type { LessonExample } from "../../components/examples";

/** Mozart, Sonata K. 331, first movement, theme, bars 1-4. */
export const K331: LessonExample = {
  key: ["לה", "major"],
  meter: [6, 8],
  s: "e. C#5 s D5! e C#5 q E5 e E5 | e. B4 s C#5! e B4 q D5 e D5 | q A4 e A4 q B4 e B4 | q C#5 s E5! D5 q C#5 e B4",
  a: "q. _ _ | _ _ | _ _ | q _ e B4 q A4 e G#4",
  t: "q E4 e E4 q E4 e E4 | q E4 e E4 q E4 e E4 | q E4 e E4 q E4 e E4 | q E4 e _ q. _",
  b: "e. A3 s B3! e A3 q C#4 e C#4 | e. G#3 s A3! e G#3 q B3 e B3 | q F#3 e F#3 q G#3 e G#3 | q A3 e D3 q. E3",
  rn: "I . . I6 . | V6 . . V43 . | vi7 . V6 . | I . ii6 Cad64 V",
  excerpt: true,
  tight: true,
  bpm: 52,
  label: "מוצרט, סונטה בלה מז'ור, ארבע התיבות הראשונות של הנושא",
};

/** The same bars in Variation I. */
export const K331_VAR: LessonExample = {
  key: ["לה", "major"],
  meter: [6, 8],
  s: "s B#4! C#5 - C#5 B#4! C#5 D#5! E5 - E5 F#5! E5 | E5! B4 - B4 A#4! B4 C#5! D5 - D5 E5! D5 | D5! A4 - A4 G#4! A4 A#4! B4 - B4 A#4! B4 | B#4! C#5 B#4! C#5 E5! D5 C#5! B4 A4! G#4 F#4! E4",
  b: "e - A3+E4 - - C#4+E4 - | - G#3+E4 - - B3+E4 - | - F#3+E4 - - G#3+E4 - | q A3+E4 e D3+F#3 q E3+G#3 e -",
  rn: ". . I . . . . . I6 . . . | . . V6 . . . . . V43 . . . | . . vi7 . . . . . V6 . . . | . I . . . IV . V . . . .",
  excerpt: true,
  tight: true,
  bpm: 52,
  label: "מוצרט, סונטה בלה מז'ור, אותן תיבות בווריאציה הראשונה",
};
