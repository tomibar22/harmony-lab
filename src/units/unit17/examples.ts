import type { LessonExample } from "../../components/examples";

/** Schubert, Der Tod und das Mädchen D. 531, bars 5-8 of the piano introduction. */
export const D531: LessonExample = {
  key: ["רה", "minor"],
  meter: [2, 2],
  s: "h F3+A3+D4 q G3+Bb3+D4 E3+G3+D4 | h F3+A3+D4 q G3+A3+E4 A3+F4 | h G3+A3+E4 q F3+A3+D4 E3+A3+C#4 | h F3+A3+D4 -",
  b: "h D2+D3 q D2+D3 D2+D3 | h D2+D3 q D2+D3 D2+A2 | h A1+A2 q A1+A2 A1+A2 | h D2+A2+D3 -",
  rn: "i iv64 . | i . . | V7 Cad64 V | i .",
  clefs: ["bass", "bass"],
  excerpt: true,
  tight: true,
  bpm: 66,
  label: "שוברט, העלמה והמוות, תיבות 5 עד 8 של הפתיחה",
};
