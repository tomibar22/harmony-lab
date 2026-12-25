import type { LessonExample } from "../../components/examples";

export const TO_VI: LessonExample = {
  key: ["דו", "major"],
  to: [["לה", "minor"]],
  meter: [4, 4],
  s: "h C5 A4 | G#4 A4 | B4 G#4 | w A4",
  a: "h G4 F4 | E4 E4 | F4 E4 | w E4",
  t: "h E4 D4 | D4 C4 | B3 B3 | w C4",
  b: "h C3 D3 | E3 A2 | D3 E3 | w A2",
  rn: "I ii=iv V7 i ii°6 V i",
  bpm: 84,
  label: "מודולציה מדו מז'ור אל לה מינור",
};

export const TO_IV: LessonExample = {
  key: ["דו", "major"],
  to: [["פה", "major"]],
  meter: [4, 4],
  s: "h G4 A4 | G4 G4 | F4 D4 | w E4 | F4",
  a: "h C4 C4 | C4 C4 | C4 Bb3 | w Bb3 | A3",
  t: "h E3 F3 | E3 E3 | F3 G3 | w G3 | F3",
  b: "h C3 F2 | C3 Bb2 | A2 Bb2 | w C3 | F2",
  rn: "I IV I=V V42 I6 ii6 V7 I",
  bpm: 84,
  label: "מודולציה מדו מז'ור אל פה מז'ור",
};

/* from the repertoire */
/** Bach, BWV 302 (Ein feste Burg), two phrases; as in the 389 Choralgesänge, no. 74. */
export const BWV302: LessonExample = {
  key: ["רה", "major"],
  to: [["לה", "major"]],
  meter: [4, 4],
  s: "q D4 A4 | B4 C#5 D5 C#5 | e D5 C#5 q B4 A4",
  a: "e D4 E4 q F#4 | e G4 F#4 q E4 F#4 F#4 | s F#4 G#4 e A4 A4 G#4 q E4",
  t: "q A3 D4 | D4 A3 A3 A3 | e B3 E4 F#4 E4 q C#4",
  b: "q F#3 e E3 D3 | q G3 A3 D3 F#3 | e B2 C#3 D3 E3 q A2",
  rn: "I6 . . I | IV . V I iii=vi | ii vii°6 I6 ii65 V I",
  fermatas: [7, 14],
  excerpt: true,
  tight: true,
  bpm: 80,
  label: "באך, אל מצודה בטוחה, כורל 302, שני פסוקים",
};
