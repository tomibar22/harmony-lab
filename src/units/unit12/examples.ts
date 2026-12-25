import type { LessonExample } from "../../components/examples";

/** Bach, BWV 140/7, the last two phrases. The octaves of the bass follow the printed editions. */
export const BWV140: LessonExample = {
  key: ["מי♭", "major"],
  meter: [4, 4],
  s: "q Eb5 F5 | h G5 F5 | Eb5 Bb4 | Eb5 Bb4 | C5 G4 | q Ab4 G4 h F4 | w Eb4",
  a: "q G4 Ab4 | h. Bb4 q Ab4 | h G4 q G4 Ab4 | Bb4 Ab4 Bb4 G4 | h Ab4 Eb4 | Eb4 D4 | w Bb3",
  t: "h Eb4 | Eb4 D4 | Eb4 Eb4 | Bb3 Eb4 | h. Eb4 q C4 | C4 Bb3 h Ab3 | w G3",
  b: "h C4 | q G3 Ab3 h Bb3 | C3 q Eb3 F3 | G3 F3 G3 Eb3 | Ab2 Bb2 h C3 | F3 Bb2 | w Eb3",
  rn: "vi . | I6 . V V7 | vi I . | I6 . . I | IV . vi . | ii7 . V7 | I",
  fermatas: [6, 20],
  excerpt: true,
  tight: true,
  bpm: 108,
  label: "באך, הכורל מקנטטה 140, שני הפסוקים האחרונים",
};
