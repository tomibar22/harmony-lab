import type { Example } from "../lesson";

const W: Pick<Example, "meter" | "bpm"> = { meter: [4, 4], bpm: 92 };

export const MOST_OPEN: Example[] = [
  { label: "שתי טרצות", ...W, s: "h C4 E4 | C4 A3 | w A3+C4+E4", bpm: 84, is: [{ rule: "kinds", are: ["m"], cols: [4] }], note: "מדו, 4 למעלה ו־3 למטה. לה, דו, מי: אקורד מינורי שהצליל החשוב בו נמצא באמצע." },
  { label: "ועוד אחת", ...W, s: "q F#4 A4 C5 E5 | w F#4+A4+C5+E5", is: [{ rule: "kinds", are: ["ø7"], cols: [4] }], note: "עוד טרצה קטנה מתחת: פה♯, לה, דו, מי. זה הלב של האקורד האקוסטי, בלי הבס שלו." },
  { label: "דו בבס", ...W, s: "w F#4+A4+E5 | F#4+A4+C5+E5", b: "w C2+C3 | C2+G2", bpm: 60, is: [{ rule: "scale", tonic: "C", scale: "overtone" }], note: "עם דו למטה הוא נשמע רגוע, כמו צלילים עיליים." },
  { label: "פה♯ בבס", ...W, s: "w A4+C5+E5 | A4+C5+E5", b: "w F#2+C3 | F#2+C3", bpm: 60, is: [{ rule: "kinds", are: ["ø7", "ø7"] }], note: "אותם ארבעה צלילים עם פה♯ למטה, ופתאום יש מתח. דו ופה♯ הם קטבים, והבס בוחר ביניהם." },
];

export const SEVENTHS: Example[] = [
  { label: "עם טרצה גדולה", ...W, s: "q D4 F#4 A4 C#5 | w D4+F#4+A4+C#5", is: [{ rule: "kinds", are: ["M7"], cols: [4] }], note: "4, 3, 4. שתי קווינטות זכות משתלבות זו בזו: רה–לה ופה♯–דו♯." },
  { label: "עם טרצה קטנה", ...W, s: "q D4 F4 A4 C#5 | w D4+F4+A4+C#5", is: [{ rule: "kinds", are: ["mM7"], cols: [4] }], note: "3, 4, 4. מינורי מלמטה ומוגדל מלמעלה. יותר מתוח, ועדיין רחב." },
  { label: "כמוטיב", meter: [3, 4], s: "e D4 F#4 A4 C#5 q A4 | e F#4 D4 q A4 F#4 | h. C#5", b: "h. D3+A3 | D3+A3 | D3+A3", bpm: 96, is: [{ rule: "has", notes: "D F# A C#", only: true }], note: "מנגינה שכולה האקורד הזה. ברטוק הצעיר חזר אליו בכמה יצירות, ובראשן הקונצ'רטו הראשון לכינור. הספטימה הגדולה נשארת תלויה בסוף." },
];

export const FIFTHS: Example[] = [
  { label: "ערימה", ...W, s: "h _ q D4 A4 | w D4+A4+E5", b: "q C3 G3 h _ | w C3+G3", bpm: 80, is: [{ rule: "scale", tonic: "C", scale: "overtone" }, { rule: "stack", semis: [7, 7, 7, 7], cols: [4] }], note: "דו, סול, רה, לה, מי. מהקווינטות אפשר לסדר מחדש פנטטוני, ובכל זאת כאן שומעים מרחב ולא מנגינה." },
  { label: "מוגדל", ...W, s: "h C4+E4+G#4 D4+F#4+A#4 | w E4+G#4+C5", bpm: 72, is: [{ rule: "kinds", are: ["A", "A", "A"] }], note: "רק טרצות גדולות. הוא מרחף, ולכן הוא יושב על הגבול בין העולמות." },
  { label: "שורה של פתוחים", ...W, s: "h G4+C5+E5 A4+D5+F#5 | Bb4+D5+F5 G4+C5+E5", b: "h C3+G3 D3+A3 | Bb2+F3 C3+G3", bpm: 72, is: [{ rule: "kinds", are: ["M", "M", "M", "M"] }], note: "קווינטות זכות בבס וטרצות גדולות מעליהן. כל אקורד יציב לבדו." },
];
