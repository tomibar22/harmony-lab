import type { Version } from "../lesson";
import { moveOctave } from "../engine/arrange";
import { GRACE, GRACE_HE, ODE, ODE_HE } from "../tunes";

const G = GRACE.s;
const BASS = ODE.b.split("|").slice(0, 4).join("|");
export const LOW_BRASS: Version[] = [
  { label: "טרומבון", meter: [3, 4], bpm: 72, sig: 1, credit: GRACE_HE, parts: [{ inst: "tbn", s: `mp ${moveOctave(G, -2)}` }], note: "באמצע שלו, *D3–D4*: מלא, אצילי וחגיגי. בפיאנו הוא רך מאוד, כמעט כמו קרן." },
  { label: "שלושה טרומבונים", meter: [4, 4], bpm: 60, sig: -1, parts: [
      { inst: "tbn", name: "טרומבון I", s: "p h A3 Bb3 | w A3" }, { inst: "tbn", name: "טרומבון II", s: "p h F3 F3 | w F3" }, { inst: "btbn", s: "p h F2 D2 | w F2" }],
    note: "שני טרומבונים וטרומבון בס: *מקהלה של שלושה*. מאז מוצרט, בטקסים ובכנסייה, זה הצליל של משהו גדול וקדוש." },
  { label: "טובה", meter: [3, 4], bpm: 72, sig: 1, credit: GRACE_HE, parts: [{ inst: "tba", s: `mp ${moveOctave(G, -3)}` }], note: "הטובה שרה את המנגינה, *D2–D3*. מפתיע כמה רכה ומתוקה היא יכולה להיות." },
  { label: "טובה כבס", meter: [4, 4], bpm: 92, sig: 2, credit: ODE_HE, parts: [{ inst: "tba", s: `mf ${moveOctave(BASS, -1)}` }], note: "התפקיד הרגיל: *היסוד של כלי המתכת*, ולעתים קרובות של כל התזמורת. כאן היא מכפילה את הבס אוקטבה מתחת." },
];
