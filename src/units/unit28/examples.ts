import type { LessonExample } from "../../components/examples";

/** Schumann, Widmung op. 25 no. 1, piano part, bars 13-15. */
export const OP25_1: LessonExample = {
  key: ["לה♭", "major"],
  to: [["מי", "major"]],
  turn: { at: 1, key: ["מי", "major"] },
  meter: [3, 2],
  s: "w. Ab4 | 3q B3+E4+G#4 B3+E4+G#4 B3+E4+G#4 B3+E4+G#4 B3+E4+G#4 B3+E4+G#4 B3+E4+G#4 B3+E4+G#4 B3+E4+G#4 | A3+E4+A4 A3+E4+A4 A3+E4+A4 A3+E4+A4 A3+E4+A4 A3+E4+A4 B3+E4+G#4 B3+E4+G#4 B3+E4+G#4",
  t: "e Eb3 Ab3 e. C4 s Eb4 e Eb4 C4 Ab3 Eb3 Eb3 Ab3 C4 Eb4 | w E3 h D3 | w C#3 h B2",
  b: "w Ab2 h Ab2 | w. E2 | w. E2",
  rn: "I . . . . . . . . . . . | ♭VI=I . . . . . . . . | IV64 . . . . . I . .",
  excerpt: true,
  tight: true,
  bpm: 112,
  label: "שומאן, הקדשה, תיבות 13 עד 15, תפקיד הפסנתר",
};
