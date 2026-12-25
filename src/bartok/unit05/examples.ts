import type { Example } from "../lesson";

const low = { meter: [3, 4] as [number, number], bpm: 132 };

export const PEAKS: Example[] = [
  { label: "באמצע", ...low, s: "q D4 F4 G4 | A4 G4 B4 | A4 C5 B4 | C5 D5 E5 | h F5 q D5 | C5 B4 A4 | G4 F4 E4 | h. D4", b: "h. D3+A3 | G2+D3 | A2+E3 | A2+E3 | D3+A3 | F2+C3 | A2+E3 | D3", is: [{ rule: "peak", voices: ["s"] }, { rule: "all", tonic: "D", scale: "dorian" }], note: "ארבע תיבות עולות, ארבע יורדות. הקשת סימטרית. נעים, ואולי קצת צפוי." },
  { label: "אחרי החלק הארוך", ...low, s: "q D4 F4 E4 | G4 F4 A4 | G4 B4 A4 | C5 B4 A4 | B4 C5 D5 | h F5 q D5 | C5 A4 F4 | h. D4", b: "h. D3+A3 | D3+A3 | G2+D3 | A2+E3 | G2+D3 | D3+A3 | A2+E3 | D3", is: [{ rule: "golden", sign: "+", within: 0.5 }, { rule: "peak", voices: ["s"] }], note: "חמש תיבות של עלייה ושלוש של ירידה. יש זמן לבנות מתח, ועדיין נשאר מקום לנשום אחריו." },
  { label: "אחרי החלק הקצר", ...low, s: "q D4 G4 A4 | C5 B4 D5 | C5 D5 E5 | h F5 q D5 | E5 C5 A4 | B4 G4 A4 | F4 G4 E4 | h. D4", b: "h. D3+A3 | G2+D3 | A2+E3 | D3+A3 | A2+E3 | G2+D3 | A2+E3 | D3", is: [{ rule: "golden", sign: "-", within: 0.5 }, { rule: "peak", voices: ["s"] }], note: "שלוש תיבות של עלייה וחמש של ירידה. הרוב קורה אחרי השיא, והמנגינה כולה נשמעת כמו נשיפה ארוכה." },
];

export const PAIR: Example[] = [
  { label: "חיובי ואז שלילי", meter: [4, 4], s: "q D4 F4 G4 B4 | A4 C5 B4 G4 | A4 B4 C5 D5 | C5 A4 F4 D4", b: "h D3+A3 G2+D3 | A2+E3 G2+D3 | A2+E3 G2+D3 | A2+E3 D3+A3", bpm: 108, words: ["5", "", "", "", "", "3", "", "", "3", "", "", "5", "", "", "", ""], is: [{ rule: "peak", voices: ["s"] }, { rule: "all", tonic: "D", scale: "dorian" }], note: "8 פעימות שמתחלקות ל־5 ו־3, ואז 8 שמתחלקות ל־3 ו־5. החצי הראשון עולה, השני יורד, ויחד הם גל." },
  { label: "שלילי ואז חיובי", meter: [4, 4], s: "q D5 B4 A4 F4 | G4 E4 F4 D4 | D4 E4 G4 F4 | A4 C5 D5 A4", b: "h G2+D3 D3+A3 | C3+G3 D3+A3 | G2+D3 D3+A3 | A2+E3 D3+A3", bpm: 108, words: ["3", "", "", "5", "", "", "", "", "5", "", "", "", "", "3", "", ""], is: [{ rule: "all", tonic: "D", scale: "dorian" }], note: "ההפך: יורדים, ואז עולים. זה עמק ולא גל. אפשר להשתמש בו כדי לחבר שני שיאים." },
];

export const BRAUL: Example[] = [
  {
    label: "Brâul",
    credit: "בלה ברטוק, ריקודים רומניים, מס' 2 (1915), תיבות 9–16.",
    meter: [2, 4],
    s: "e G4 A4 B4 G4 | q C5 s C5 B4 A4 G4 | e F4 E4 F4 G4 | F4 E4 q D4 | e D4 E4 F4 A4 | G4 F4 E4 F4 | q D4 e D4 s - A3 | h D4",
    b: "q F2 G3+D4 | E2 B3+C4 | F3+A3+C4 A3+C#4 | Bb3+D4 Bb2+F3 | G2 D3+B3 | A2 G3+C#4 | D2 D3+F3+A3 | h D3+F3+A3",
    bpm: 144,
    note: "בריקוד הזה 16 תיבות. הצליל הגבוה הוא דו, והוא מופיע פעמיים: בתיבה 6 ובתיבה 10. 16 כפול 0.382 הם 6.1, ו־16 כפול 0.618 הם 9.9.",
  },
];
