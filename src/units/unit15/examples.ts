import type { LessonExample } from "../../components/examples";

export const FALLING_THIRDS: LessonExample = {
  key: ["דו", "major"],
  meter: [4, 4],
  s: "h E5 D5 | C5 B4 | A4 G4 | A4 B4 | w C5",
  a: "h C5 B4 | A4 G4 | F4 E4 | D4 D4 | w E4",
  t: "h G4 G4 | E4 E4 | C4 C4 | A3 G3 | w G3",
  b: "h C3 G3 | A3 E3 | F3 C3 | F3 G3 | w C3",
  rn: "I V vi iii IV I ii6 V I",
  brackets: [
    { from: 0, to: 1, text: "מודל" },
    { from: 2, to: 3, text: "העתק" },
    { from: 4, to: 5, text: "העתק" },
  ],
  sequence: [0, 6],
  bpm: 88,
  label: "סקוונצה של טרצות יורדות: I–V, vi–iii, IV–I, וקדנצה",
};

export const RISING_FIFTHS: LessonExample = {
  key: ["דו", "major"],
  meter: [4, 4],
  s: "h E5 D5 | D5 C5 | B4 A4 | w G4 | G4",
  a: "h C5 B4 | A4 A4 | G4 F4 | w D4 | E4",
  t: "h G4 G4 | F4 E4 | E4 C4 | w B3 | C4",
  b: "h C3 G3 | D3 A3 | E3 F3 | w G3 | C3",
  rn: "I V ii vi iii IV V I",
  brackets: [
    { from: 0, to: 1, text: "מודל" },
    { from: 2, to: 3, text: "העתק" },
  ],
  sequence: [0, 4],
  bpm: 88,
  label: "סקוונצה של קווינטות עולות: I–V, ii–vi, iii, ויציאה אל IV–V–I",
};
