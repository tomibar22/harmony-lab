/** The music of the labs, made from what was chosen. No UI here. */

import type { Music } from "../../twentieth/engine/music";
import { numbered } from "../tunes";

/* ---------------- what makes a note strong ---------------- */

export type Stress = "loud" | "high" | "long" | "chord" | "figure";
export const STRESS: { id: Stress; he: string; say: string }[] = [
  { id: "loud", he: "חזק", say: "צליל *חזק* יותר מושך אליו את ״אחת״. זה המבטא הכי פשוט, וגם הכי קל לבטל." },
  { id: "high", he: "גבוה", say: "צליל *גבוה* מהסביבה בולט, גם אם הוא לא חזק יותר." },
  { id: "long", he: "ארוך", say: "צליל *ארוך* נשמע כבד. האוזן אוהבת להתחיל לספור מהארוך." },
  { id: "chord", he: "אקורד", say: "אקורד ובס נכנסים. *חילוף הרמוניה הוא הרמז החזק ביותר* שיש לאוזן." },
  { id: "figure", he: "דגם חוזר", say: "אף צליל לא מודגש. *הדגם חוזר*, והאוזן סופרת מתחילת כל חזרה." },
];

/** An even stream of twenty-four eighths, with something happening every so many. */
export function stream(kind: Stress, every: 3 | 4): Music {
  const at = Array.from({ length: 24 }, (_, i) => i);
  const first = (i: number) => i % every === 0;
  const line = (f: (i: number) => string) => at.map(f).join(" ");
  const groups = Array.from({ length: 24 / every }, () => 0);
  switch (kind) {
    case "loud": return { s: `e ${line(() => "G4")}`, accents: at.filter(first), bpm: 100 };
    case "high": return { s: `e ${line((i) => (first(i) ? "D5" : "G4"))}`, bpm: 100 };
    case "long": return { s: groups.map(() => `q G4 e ${Array.from({ length: every - 2 }, () => "G4").join(" ")}`).join(" "), bpm: 100 };
    case "chord": return { s: `e ${line(() => "G4")}`, b: groups.map((_, i) => `${every === 3 ? "q." : "h"} ${["C3+E3", "F2+C3", "G2+B2", "C3+E3"][i % 4]}`).join(" "), bpm: 100 };
    case "figure": return { s: `e ${line((i) => (every === 3 ? ["G4", "A4", "B4"] : ["G4", "B4", "A4", "B4"])[i % every])}`, bpm: 100 };
  }
}

/* ---------------- one tune, four places for the barline ---------------- */

const TUNE = ["E5", "D5", "C5", "G4", "A4", "C5", "D5", "E5", "G5", "E5", "D5", "C5", "A4", "G4", "D5", "C5"];
const UNDER: Record<string, [string, string]> = { C5: ["C3", "E3+G3"], D5: ["G2", "D3+B3"], E5: ["A2", "E3+C4"], G5: ["E3", "G3+B3"], G4: ["C3", "E3+G3"], A4: ["F2", "C3+A3"] };
/** The same sixteen quarters with so many of them before the first barline. */
export function barred(upbeat: 0 | 1 | 2 | 3): Music {
  const bars: string[][] = [];
  if (upbeat) bars.push(TUNE.slice(0, upbeat));
  for (let i = upbeat; i < 16; i += 4) bars.push(TUNE.slice(i, i + 4));
  const low = bars.map((x, i) => (i === 0 && upbeat ? x.map(() => "-") : x.map((_, k) => (k === 0 ? UNDER[x[0]][0] : UNDER[x[0]][1]))).join(" "));
  return { meter: [4, 4], s: `q ${bars.map((x) => x.join(" ")).join(" | ")}`, b: `q ${low.join(" | ")}`, bpm: 116 };
}

/* ---------------- four bars, and ways to make them longer ---------------- */

export type Stretch = "plain" | "prefix" | "repeat" | "cadence" | "slow" | "aside" | "link";
type Bar = [string, string, number | null];
const B1: Bar = ["q E5 e D5 E5 q G5 E5", "w C3+E3+G3", 1];
const B2: Bar = ["q F5 e E5 F5 q A5 F5", "w F2+C3+A3", 2];
const B3: Bar = ["q D5 e C5 D5 q F5 B4", "w G2+F3+B3", 3];
const B4: Bar = ["w C5", "w C3+E3+G3", 4];
export const STRETCH: { id: Stretch; he: string; bars: Bar[]; /** which bars were added */ added: number[]; say: string }[] = [
  { id: "plain", he: "ארבע תיבות", bars: [B1, B2, B3, B4], added: [], say: "*המשפט הפשוט.* ארבע תיבות, והסוף נופל על התיבה הרביעית. זה מה שהאוזן מצפה לו." },
  { id: "prefix", he: "קידומת", bars: [["w -", "q C3 E3+G3 C3 E3+G3", 0], B1, B2, B3, B4], added: [0], say: "*קידומת.* הליווי מתחיל, והמשפט עוד לא. את התיבה הזאת לא סופרים: היא תיבה אפס." },
  { id: "repeat", he: "חזרה בפנים", bars: [B1, B2, ["q F5 e E5 F5 q A5 F5", "w D3+F3+A3", 2], B3, B4], added: [2], say: "*חזרה פנימית.* התיבה השנייה נאמרת פעמיים. סופרים אותה שוב כ״שתיים״, והמשפט ממשיך משם." },
  { id: "cadence", he: "סוף שנדחה", bars: [B1, B2, B3, ["w C5", "w A2+E3+A3", 4], B3, B4], added: [4, 5], say: "*הארכה בקדנצה.* במקום טוניקה הגיע אקורד אחר, והסוף נדחה. חוזרים אחורה ומסיימים באמת. זו הדרך השכיחה ביותר." },
  { id: "slow", he: "האטה כתובה", bars: [B1, B2, ["h D5 q C5 D5", "w G2+F3+B3", 3], ["h F5 B4", "w G2+F3+B3", null], B4], added: [3], say: "*האטה כתובה.* אותם צלילים של התיבה השלישית, בערכים כפולים. הטמפו לא השתנה, והמשפט התרחב." },
  { id: "aside", he: "סוגריים", bars: [B1, B2, ["q Eb5 e D5 Eb5 q Ab5 Eb5", "w Ab2+Eb3+C4", null], ["h Eb5 -", "h Ab2+Eb3+C4 -", null], B3, B4], added: [2, 3], say: "*סוגריים.* משהו מעולם אחר נכנס באמצע המשפט, ונעלם. אם מוחקים אותו, ארבע התיבות מתחברות בלי תפר." },
  { id: "link", he: "גשר", bars: [B1, B2, B3, ["q C5 e - G4 A4 B4 C5 D5", "w C3+E3+G3", 4], B1], added: [], say: "*גשר.* המשפט נגמר בזמן, והצלילים שאחריו רק מובילים אל הבא. האורך לא השתנה: מילאו את השקט." },
];
export function stretched(id: Stretch): Music & { added: number[] } {
  const x = STRETCH.find((s) => s.id === id)!;
  const bars = x.bars;
  return { ...numbered({ meter: [4, 4], s: bars.map((b) => b[0]).join(" | "), b: bars.map((b) => b[1]).join(" | "), bpm: 112, ...(id === "link" && { excerpt: true }) }, bars.map((b) => b[2])), added: x.added };
}
