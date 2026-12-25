import type { Chord, Example } from "../lesson";

export const SPREAD: Chord[] = [
  { label: "סקונדות", notes: "C4 D4 E4", note: "שלושה צלילים צמודים. צליל אחד עבה." },
  { label: "ספטימות", notes: "E3 D4 C5", note: "אותם צלילים, הפוכים ופרושים. כל רווח הוא ספטימה קטנה." },
  { label: "נונות", notes: "C3 D4 E5", note: "כל רווח הוא נונה. פתאום אפשר לשמוע כל קול בנפרד." },
  { label: "מעורב", notes: "D3 C4 E4", note: "ספטימה למטה, טרצה למעלה. כמעט ספטאקורד." },
];

export const ROADS: Example[] = [
  { label: "נפתח", meter: [4, 4], s: "h E4 F4 | w G4", a: "h C4+D4 B3+D4 | w C4+E4", bpm: 63, is: [{ rule: "kinds", are: ["MM", "d", "M"] }], note: "הקולות מתרחקים זה מזה עד שהסקונדות נעשות טרצות." },
  { label: "נסגר", meter: [4, 4], s: "h A4 G4 | w F4", a: "h C4+F4 C4+E4 | w D4+E4", bpm: 63, is: [{ rule: "kinds", are: ["M", "M", "Mmm"] }, { rule: "curve", shape: "up", cols: [1, 2] }], note: "הכיוון ההפוך. שני משולשים מצטמצמים לנקודה אחת, והסיום הוא הדיסוננס." },
  { label: "גוש", meter: [4, 4], s: "q E4 F4 G4 A4 | h G4 E4", a: "q C4+D4 D4+E4 E4+F4 F4+G4 | h E4+F4 C4+D4", bpm: 84, is: [{ rule: "planing", tonic: "C", scale: "ionian" }, { rule: "chords", are: ["seconds"] }], note: "מנגינה עבה: שלושה צלילים צמודים שזזים יחד בסולם." },
  { label: "נונות", meter: [4, 4], s: "q E5 F5 G5 A5 | h G5 E5", a: "q D4 E4 F4 G4 | h F4 D4", b: "q C3 D3 E3 F3 | h E3 C3", bpm: 84, is: [{ rule: "planing", tonic: "C", scale: "ionian" }, { rule: "gaps", min: 13 }], note: "אותם צלילים ואותה תנועה, אבל כל קול באוקטבה משלו. מה שהיה עבה נעשה שקוף." },
];

export const FRAME: Example[] = [
  { label: "מסגרת", meter: [4, 4], s: "h E5 D5 | E5 F5 | w E5", a: "h A4 B4 | A4 G4 | w A4", bpm: 60, is: [{ rule: "contrary" }], note: "רק הקצוות: שני קולות בתנועה נגדית. קונטרפונקט רגיל." },
  { label: "ממולאת", meter: [4, 4], s: "h A4+B4+C5+D5+E5 B4+C5+D5 | A4+B4+C5+D5+E5 G4+A4+B4+C5+D5+E5+F5 | w A4+B4+C5+D5+E5", bpm: 60, is: [{ rule: "scale", tonic: "A", scale: "aeolian" }, { rule: "chords", are: ["seconds"] }], note: "אותם קצוות, וכל מה שביניהם מלא. הקלאסטר נושם: חמישה, שלושה, חמישה, שבעה, חמישה." },
  { label: "מניפה", meter: [4, 4], s: "h F4 E4+F4+G4 | D4+E4+F4+G4+A4 E4+F4+G4 | w F4", bpm: 60, is: [{ rule: "curve", shape: "arch" }], note: "מצליל אחד לחמישה ובחזרה. גם זה משפט שלם." },
];

export const ENTER: Example[] = [
  { label: "אחד אחרי השני", meter: [4, 4], s: "h. - q G4 | w G4", a: "h - h E4 | w E4", t: "q - h. D4 | w D4", b: "w C4 | w C4", bpm: 66, is: [{ rule: "chords", are: ["any"] }, { rule: "count", n: 4, cols: [3, 4] }], note: "כל צליל נכנס לבד ונשאר. האוזן בונה את הקלאסטר ולא נבהלת ממנו." },
  { label: "עם מנגינה", meter: [4, 4], s: "q E5 C5 h D5 | q C5 A4 h B4 | w E5", b: "h A3+B3+C4 G3+A3+B3 | F3+G3+A3 G3+A3+B3 | w A3+B3+C4", bpm: 72, is: [{ rule: "scale", tonic: "A", scale: "aeolian" }, { rule: "chords", are: ["seconds"], voices: ["b"] }], note: "יד שמאל לא מנגנת אקורדים אלא צבע. המנגינה נשארת ברורה כי היא רחוקה." },
];

export const DOUBLE: Chord[] = [
  { label: "שניים", notes: "F#3 G#3 A#3 C5 D5 E5", note: "שלושה שחורים למטה, שלושה לבנים למעלה. שני משטחים, לא אחד." },
  { label: "קרובים", notes: "F#4 G#4 A#4 C5 D5 E5", note: "אותם צלילים בלי הרווח ביניהם. שני הקלאסטרים נמסים לאחד: סולם הטונים השלמים." },
];
