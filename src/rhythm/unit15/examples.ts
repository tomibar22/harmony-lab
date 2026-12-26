import type { BeatExample, Example } from "../lesson";
import { PROMENADE, PROMENADE_HE } from "../tunes";

export const FIVE: BeatExample[] = [
  { label: "בפעמה אחת", play: "xxxxx x xxxxx x", bpm: 60, ways: ["grid", "staff"], note: "חמש הקשות שוות בפעמה, ואז נחיתה. אמרו *״או־ני־בר־סי־טה״* בזמן פעמה אחת, בלי להאריך אף הברה." },
  { label: "על שתי פעמות", play: "xxxxx*2 xxxxx*2", bpm: 72, ways: ["grid", "staff"], note: "אותה מילה, לאט פי שניים. *הפעמה השנייה נופלת באמצע ההברה השלישית*, ״בר״." },
  { label: "על ארבע", play: "xxxxx*4", bpm: 84, ways: ["grid", "staff"], note: "חמש הקשות לאורך תיבה שלמה. *הן רק טיפה מהירות מהפעמות*, ולכן ההפרש גדל לאט, ואז נסגר." },
];
export const FELT: BeatExample[] = [
  { label: "חמש", play: "X x x X x", feel: [3, 2], unit: "e", bpm: 220, ways: ["grid", "staff"], note: "ארוכה וקצרה. *שתי פעמות, חמש שמיניות.*" },
  { label: "שבע", play: "X x X x X x x", feel: [2, 2, 3], unit: "e", bpm: 230, ways: ["grid", "staff"], note: "קצרה, קצרה, ארוכה. *שלוש פעמות.* אל תספרו עד שבע. ספרו שלוש, והאריכו את האחרונה." },
  { label: "תשע", play: "X x X x X x X x x", feel: [2, 2, 2, 3], unit: "e", bpm: 240, ways: ["grid", "staff"], note: "ארבע פעמות, והאחרונה ארוכה בשמינית. *כמעט ארבעה רבעים, עם צעד קטן נוסף.*" },
];
export const TUNES: Example[] = [
  { label: "חמישה רבעים", meter: [5, 4], groups: [6, 4], brackets: [{ from: 0, to: 2, text: "3" }, { from: 3, to: 3, text: "2" }], s: "q A4 C5 D5 h E5 | q D5 C5 A4 h G4 | q A4 C5 D5 h G5 | q F5 D5 C5 h A4", b: "h. A2+E3 h A2+E3 | h. F2+C3 h G2+D3 | h. A2+E3 h E3+G3 | h. D3+F3 h A2+E3", bpm: 132, note: "שלוש ואז שתיים. יד שמאל נוגעת *רק בתחילת כל קבוצה*, וזה כל מה שצריך כדי לא ללכת לאיבוד." },
  { label: "שבע שמיניות", meter: [7, 8], groups: [2, 2, 3], s: "e A4 B4 C5 B4 A4 G4 E4 | A4 B4 C5 D5 q. E5 | e F5 E5 D5 C5 B4 A4 G4 | q A4 G4 q. A4", b: "q A2+E3 A2+E3 q. A2+E3 | q F2+C3 F2+C3 q. C3+G3 | q D3+A3 D3+A3 q. E3+B3 | q F2+C3 G2+D3 q. A2+E3", bpm: 112, note: "שתיים, שתיים, שלוש. *השמיניות שוות*, והפעמות לא. נסו לרקוד את זה: קצר, קצר, ארוך." },
  { label: "מתחלף", ...PROMENADE, note: `${PROMENADE_HE}. חמישה רבעים, ואחריהם שישה. *המנגינה צועדת בקצב אחיד*, והתיבה נמתחת לפי המשפט, כמו מישהו שהולך במוזיאון ונעצר מדי פעם.` },
];
