import { footEvery } from "../labs/BellLab";
import { BELL, LONG_BELL, SIX_CLAVE } from "../engine/patterns";
import type { BeatExample, Example } from "../lesson";

export const TWELVE: BeatExample[] = [
  { label: "פעמון קצר", play: BELL, unit: "q.", bpm: 72, note: "שבע הקשות על שתים־עשרה משבצות. המרחקים: *2, 2, 1, 2, 2, 2, 1*. אחרי ״אחת״ הוא כמעט לא פוגש את הרגל.", is: [{ rule: "gaps", gaps: [2, 2, 1, 2, 2, 2, 1] }] },
  { label: "פעמון ארוך", play: LONG_BELL, unit: "q.", bpm: 72, note: "הקשה אחת זזה: *2, 2, 2, 1, 2, 2, 1*. החצי הראשון עכשיו ישר לגמרי.", is: [{ rule: "gaps", gaps: [2, 2, 2, 1, 2, 2, 1] }] },
  { label: "קלאבה בשש", play: SIX_CLAVE, unit: "q.", bpm: 72, note: "חמש הקשות: שלוש ושתיים, כמו בקלאבה של היחידה הקודמת, *והפעם ברשת של שלוש*.", is: [{ rule: "gaps", gaps: [2, 3, 2, 2, 3] }, { rule: "within", of: BELL }] },
];
export const SCALE: Example[] = [
  { label: "פעמון קצר", s: "q C4 D4 e E4 q F4 G4 A4 e B4 q. C5", bpm: 100, note: "המרחקים של הפעמון הם *בדיוק המרחקים של סולם מז׳ור*: שלם, שלם, חצי, שלם, שלם, שלם, חצי. שמינית לכל חצי טון." },
  { label: "פעמון ארוך", s: "q C4 D4 E4 e F#4 q G4 A4 e B4 q. C5", bpm: 100, note: "והפעמון הארוך הוא *הסולם הלידי*. מי שמכיר סולמות כבר מכיר את הפעמון, ולהפך." },
];
export const FEET: BeatExample[] = [
  { label: "ארבע", play: [BELL, footEvery(3)], pulse: false, unit: "q.", bpm: 66, note: "שמאל על ארבע הפעמות. *רק שני מפגשים*: בהתחלה ובסוף.", is: [{ rule: "together", at: [0, 3] }] },
  { label: "שש", play: [BELL, footEvery(2)], pulse: false, unit: "q.", bpm: 66, note: "שמאל כל שתי משבצות. המחצית הראשונה של הפעמון צמודה אליה, *והשנייה נופלת תמיד ביניהן*." },
  { label: "שלוש", play: [BELL, footEvery(4)], pulse: false, unit: "q.", bpm: 66, note: "שמאל כל ארבע משבצות. אותו פעמון נשמע פתאום *כמו תיבה איטית של שלושה רבעים*." },
];
