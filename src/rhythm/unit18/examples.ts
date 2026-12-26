import type { BeatExample, Example } from "../lesson";
import { SIX_CLAVE, SON, TRESILLO } from "../engine/patterns";

export const GRIDS: BeatExample[] = [
  { label: "סון, בארבע", play: SON, bpm: 84, ways: ["grid", "ring"], note: "שש־עשרה משבצות. המרחקים: *3, 3, 4, 2, 4*.", is: [{ rule: "gaps", gaps: [3, 3, 4, 2, 4] }] },
  { label: "סון, בשלוש", play: SIX_CLAVE, bpm: 84, ways: ["grid", "ring"], note: "שתים־עשרה משבצות. המרחקים: *2, 3, 2, 2, 3*. אף מספר לא נשאר, והקלאבה אותה קלאבה.", is: [{ rule: "gaps", gaps: [2, 3, 2, 2, 3] }] },
  { label: "לסירוגין", play: `${SON} | ${SIX_CLAVE}`, bpm: 84, ways: ["grid"], note: "תיבה בארבע, תיבה בשלוש, *והרגל לא זזה*. מי שמצליח לעבור ביניהן, יצליח גם לעמוד באמצע." },
];
export const SWING: BeatExample[] = [
  { label: "ישר", play: "x.x. x.x. x.x. x.x.", bpm: 112, ways: ["ring", "grid"], note: "שמיניות שוות. *1 מול 1.*" },
  { label: "רך", play: "x.x. x.x. x.x. x.x.", bend: { to: "x.x x.x x.x x.x", by: 0.5 }, bpm: 112, ways: ["ring"], note: "השמינית השנייה זזה *חצי מהדרך* אל הטריולה. בערך 7 מול 5. קשה לכתוב, קל להרגיש." },
  { label: "טריולה", play: "x.x x.x x.x x.x", bpm: 112, ways: ["ring", "grid"], note: "*2 מול 1.* שאפל. בטמפו איטי זה כבד ונעים, ובטמפו מהיר זה כבר קופצני מדי." },
];
export const TRES: BeatExample[] = [
  { label: "על הרשת", play: TRESILLO, bar: 2, bpm: 72, ways: ["ring", "grid"], note: "3-3-2, מדויק." },
  { label: "מכופף", play: TRESILLO, bend: { to: "xxx*2", by: 0.5 }, bar: 2, bpm: 72, ways: ["ring"], note: "שלוש ההקשות התקרבו זו לזו. *הרווחים כמעט שווים*, ועדיין יש כיוון." },
  { label: "שלוש שוות", play: "xxx*2", bar: 2, bpm: 72, ways: ["ring", "grid"], note: "הגענו לשלוש מול שתיים. *אין כאן יותר ארוך וקצר.*" },
];
export const TUNE: Example[] = [
  { label: "ישר", meter: [4, 4], s: "e G4 A4 C5 D5 E5 D5 C5 A4 | G4 E4 G4 A4 C5 A4 q G4 | e E5 D5 C5 A4 G4 A4 C5 E5 | h D5 C5", b: "h C3+E3+Bb3 C3+E3+Bb3 | F2+Eb3+A3 F2+Eb3+A3 | C3+E3+Bb3 C3+E3+Bb3 | G2+F3+B3 C3+E3+Bb3", bpm: 120, note: "שמיניות שוות. שמעו את זה כמו פופ או מוזיקה לטינית." },
  { label: "סווינג", meter: [4, 4], s: "e G4 A4 C5 D5 E5 D5 C5 A4 | G4 E4 G4 A4 C5 A4 q G4 | e E5 D5 C5 A4 G4 A4 C5 E5 | h D5 C5", b: "h C3+E3+Bb3 C3+E3+Bb3 | F2+Eb3+A3 F2+Eb3+A3 | C3+E3+Bb3 C3+E3+Bb3 | G2+F3+B3 C3+E3+Bb3", bpm: 120, swing: true, note: "אותם תווים בדיוק. *רק השמינית השנייה של כל פעמה מתעכבת*, והעולם מתחלף." },
];
