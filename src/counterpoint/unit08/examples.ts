import type { Example, Fit } from "../lesson";

const part = { starts: false, ends: false } as const;
const C = ["דו", "major"] as Example["key"];

export const MAIN: Example[] = [
  {
    label: "מעל הקאנטוס", key: C,
    voices: ["4 r C5 | C5 B4 | A4 B4 | C5 E5 | E5 B4 | B4 A4 | A4 G4 | A4 B4 | C5", "cf C4 D4 F4 E4 G4 F4 E4 D4 C4"],
    note: "בכל קשת הצליל נכנס על הפעמה החלשה ונשאר אל תוך החזקה. חלק מהקשתות הופכות שם לדיסוננס.",
  },
  {
    label: "מתחת לקאנטוס", key: ["סול", "minor"],
    voices: ["cf G4 Bb4 A4 C5 Bb4 D5 C5 Bb4 A4 G4", "4 r G3 | G3 D4 | D4 C4 | C4 D4 | Eb4 G4 | G4 F4 | F4 A4 | A4 G4 | G4 F#4 | G4"],
    note: "הבס מתעכב, ונפתר למטה רגע אחרי שהקאנטוס כבר זז.",
  },
];

export const STAGES: Example[] = [
  { label: "השהיה", key: C, ...part, voices: ["4 r C5 | C5 B4 | A4", "cf E4 D4 C4"], mark: [[0, 1], [0, 2], [0, 3]], note: "הכנה: דו קונסוננטי. השהיה: אותו דו מתנגש עם רה. פתרון: צעד מטה אל סי, באמצע התיבה." },
  { label: "בלי הכנה", key: C, ...part, voices: ["4 r B4 | C5 B4 | C5", "cf G4 D4 C4"], breaks: "dissonance", note: "אותה התנגשות בין דו לרה, אבל דו לא היה שם קודם. בלי ההכנה זה סתם דיסוננס על פעמה חזקה." },
  { label: "עולה במקום לרדת", key: C, ...part, voices: ["4 G4 C5 | C5 D5 | E5", "cf E4 D4 C4"], breaks: "resolution", note: "דיסוננס שמתעכב שואף למטה. כשהוא עולה, המתח לא נפתר." },
  { label: "קופץ", key: C, ...part, voices: ["4 G4 C5 | C5 A4 | B4", "cf E4 D4 G4"], breaks: "resolution", note: "גם קפיצה למטה לא פותרת. רק צעד." },
];

export const ABOVE: Example[] = [
  { label: "[7–6]", key: C, ...part, voices: ["4 r C5 | C5 B4 | A4", "cf E4 D4 C4"], mark: [[0, 2], [0, 3]], note: "ספטימה שנפתרת לסקסטה. הנפוצה ביותר מעל הקאנטוס, ואפשר לשרשר אותה." },
  { label: "[4–3]", key: C, ...part, voices: ["4 r F4 | F4 E4 | D4", "cf D4 C4 B3"], mark: [[0, 2], [0, 3]], note: "קוורטה שנפתרת לטרצה. הפתרון מביא את הצליל שחסר כדי לשמוע אקורד." },
  { label: "[9–8]", key: C, ...part, voices: ["4 r D5 | D5 C5 | B4", "cf G3 C4 G3"], breaks: "weak-suspension", note: "הפתרון מגיע לאוקטבה, והצליל מתרוקן. משתמשים בה רק כשאין דרך טובה יותר." },
];

export const BELOW: Example[] = [
  { label: "[2–3]", key: C, ...part, voices: ["cf A4 B4 C5", "4 r A4 | A4 G4 | A4"], mark: [[1, 2], [1, 3]], note: "הקול התחתון מתעכב, והסקונדה נפתחת לטרצה. זאת ההשהיה הטובה ביותר למטה." },
  { label: "[9–10]", key: C, ...part, voices: ["cf E5 D5 C5", "4 r C4 | C4 B3 | C4"], mark: [[1, 2], [1, 3]], note: "אותה השהיה, באוקטבה רחוקה יותר." },
  { label: "[7–8]", key: C, ...part, voices: ["cf G4 B4 C5", "4 r C4 | C4 B3 | A3"], breaks: "doubled-resolution", note: "הפתרון סי כבר נשמע בקאנטוס. אין לאן להיפתר, ולכן זה אסור." },
];

export const FREE: Example[] = [
  { label: "קופצת", key: C, ...part, voices: ["4 r A4 | A4 C5 | D5", "cf C4 F4 B3"], mark: [[0, 2], [0, 3]], note: "לה נשאר קונסוננטי גם אחרי שהקאנטוס זז. הוא לא חייב כלום, ויכול לקפוץ." },
  { label: "עולה בשרשרת", key: C, ...part, voices: ["4 r G4 | G4 A4 | A4 B4 | B4 C5 | C5", "cf B3 C4 D4 E4 F4"], mark: [[0, 3], [0, 5], [0, 7]], note: "חמש–שש, חמש–שש. קשתות קונסוננטיות הן הדרך לעלות במין הרביעי." },
];

export const CHAINS: Example[] = [
  { label: "שלוש ברצף", key: C, ...part, voices: ["4 r C5 | C5 B4 | B4 A4 | A4 G4 | A4", "cf E4 D4 C4 B3 C4"], mark: [[0, 2], [0, 4], [0, 6]], note: "כל פתרון הוא גם ההכנה של ההשהיה הבאה. שלוש ברצף הן גבול טוב." },
  { label: "ארבע ברצף", key: C, ...part, voices: ["4 r C5 | C5 B4 | B4 A4 | A4 G4 | G4 F4 | E4", "cf E4 D4 C4 B3 A3 C4"], breaks: "interval-run", note: "בפעם הרביעית כבר יודעים מה יבוא. הגיע הזמן לשבור." },
  { label: "למטה", key: C, ...part, voices: ["cf E5 F5 E5 D5 C5", "4 r E4 | E4 D4 | D4 C4 | C4 B3 | A3"], mark: [[1, 2], [1, 4], [1, 6]], note: "אותו רעיון בקול התחתון, עם השהיות של נונה." },
  { label: "שבירה", key: ["מי♭", "major"], ...part, voices: ["4 r Eb5 | Eb5 D5 | D5 C5 | D5 G5 | G5 Bb5", "cf Eb4 F4 Ab4 G4 Bb4"], mark: [[0, 6]], note: "אחרי שתי השהיות הקו ירד. בתיבה הרביעית הוא מוותר על הקשת, עולה צעד, וקופץ לאזור חדש." },
];

export const PERFECTS: Example[] = [
  { label: "לפני ואחרי", key: C, ...part, voices: ["4 r D5 | D5 C5 | C5 B4 | A4", "cf B3 C4 B3 C4"], breaks: "parallel-octaves", allow: ["weak-suspension"], note: "שני פתרונות רצופים אל אוקטבה. ההשהיה רק מעכבת את האוקטבות, לא מבטלת אותן." },
];

export const ENDINGS: Example[] = [
  { label: "למעלה", key: C, starts: false, voices: ["4 E5 C5 | C5 B4 | C5", "cf E4 D4 C4"], mark: [[0, 2], [0, 3]], note: "[7–6] ואחריה אוקטבה. הטוניקה מתעכבת, יורדת אל {7}, וחוזרת הביתה." },
  { label: "למטה", key: C, starts: false, voices: ["cf E5 D5 C5", "4 E4 C4 | C4 B3 | C4"], mark: [[1, 2], [1, 3]], note: "[9–10], או [2–3] כשהקולות קרובים. גם כאן ההשהיה היא על הטוניקה." },
];

export const FITS: Fit[] = [
  {
    label: "הפתרון", key: C, ...part, voices: ["4 r C5 | C5 B4 | A4", "cf E4 D4 C4"], gap: [0, 3], tries: ["B4", "D5", "A4", "G4", "F4"],
    good: { B4: "צעד מטה, אל סקסטה. [7–6]." },
  },
  {
    label: "ההכנה", key: C, ...part, voices: ["4 r F4 | F4 E4 | D4", "cf D4 C4 B3"], gap: [0, 1], tries: ["F4", "G4", "E4", "D5", "A4"],
    good: { F4: "אותו צליל כבר נשמע לפני הפעמה החזקה, והוא קונסוננטי." },
  },
];
