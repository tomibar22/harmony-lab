import type { Example } from "../lesson";

const part = { starts: false, ends: false } as const;

export const MAIN: Example[] = [
  {
    label: "קאנטוס בבס", key: ["סול", "major"],
    voices: ["1 G4 F#4 A4 G4 F#4 E4 F#4 G4 F#4 G4", "1 D4 C4 A3 B3 A3 G3 B3 B3 C4 D4", "cf G2 A2 C3 B2 D3 E3 D3 B2 A2 G2"],
    note: "שני קולות חדשים מעל קאנטוס. שירו כל אחד מהם: שניהם קווים, לא מילוי.",
  },
  {
    label: "קאנטוס באמצע", key: ["סי♭", "major"],
    voices: ["1 D4 F4 G4 Bb4 C5 Bb4 A4 Bb4 F4 F4", "cf Bb3 C4 D4 Bb3 Eb4 D4 F4 D4 C4 Bb3", "1 Bb2 A2 Bb2 D3 C3 G3 F3 G3 A3 Bb3"],
    note: "הקאנטוס הוא הקול הפנימי. הסופרן והבס מקיפים אותו, ולכל אחד שיא במקום אחר.",
  },
  {
    label: "קאנטוס למעלה", key: ["לה", "minor"],
    voices: ["cf A4 C5 B4 D5 C5 E5 D5 C5 B4 A4", "1 E4 A4 G4 G4 A4 B4 G4 A4 G#4 A4", "1 A3 F3 G3 B3 A3 G3 B3 C4 E4 A3"],
    note: "הקאנטוס למעלה, וכל האחריות על הצליל עוברת לבס.",
  },
];

export const CHORDS: Example[] = [
  { label: "5/3", key: ["דו", "major"], ...part, voices: ["1 G4 F4", "1 E4 C4", "cf C4 A3"], note: "משולש במצב יסוד: טרצה וקווינטה מעל הבס. יציב, ונוטה לעצור." },
  { label: "6/3", key: ["דו", "major"], ...part, voices: ["1 C5 D5", "1 G4 F4", "cf E4 D4"], note: "סקסט־אקורד: טרצה וסקסטה מעל הבס. קל יותר, ומזמין המשך. בתרגיל טוב יש הרבה כאלה." },
  { label: "מוקטן, 6/3", key: ["דו", "major"], ...part, voices: ["1 B4 C5", "1 F4 E4", "cf D4 C4"], note: "המשולש המוקטן מותר כשהוא סקסט־אקורד. מול הבס כל המרווחים קונסוננטיים, והטריטון מסתתר בין העליונים." },
  { label: "6/4", key: ["דו", "major"], ...part, voices: ["1 E4 F4", "1 C4 D4", "cf G3 A3"], breaks: "dissonance", note: "קוורטה מעל הבס היא דיסוננס, ולכן אין כאן אקורד 6/4." },
  { label: "מוקטן ביסוד", key: ["דו", "major"], ...part, voices: ["1 C5 D5", "1 G4 F4", "cf C4 B3"], breaks: "dissonance", allow: ["incomplete"], note: "כאן הטריטון נשען ישר על הבס. במצב יסוד המשולש המוקטן נשאר בחוץ." },
];

export const THIN: Example[] = [
  { label: "בלי קווינטה", key: ["דו", "major"], ...part, voices: ["1 C5 D5", "1 A4 A4", "cf A3 F3"], mark: [[0, 0], [1, 0], [2, 0]], note: "באקורד הראשון יש רק שורש וטרצה, והשורש מוכפל. הטרצה נותנת צבע, ולכן הצליל מספיק מלא." },
  { label: "בלי טרצה", key: ["דו", "major"], ...part, voices: ["1 C5 D5 C5", "1 E4 G4 G4", "cf A3 G3 E3"], breaks: "incomplete", note: "קווינטה חלולה באמצע הדרך. היא נשמעת כמו הפסקה, ומתאימה רק לפתיחה או לסיום." },
];

export const DOUBLE: Example[] = [
  { label: "הבס מוכפל", key: ["דו", "major"], ...part, voices: ["1 E5 D5", "1 C5 A4", "cf C4 F4"], note: "ההכפלה הנוחה ביותר: הצליל הנמוך חוזר באחד הקולות שמעליו." },
  { label: "צליל מוביל כפול", key: ["דו", "major"], ...part, voices: ["1 E5 D5", "1 G4 B4", "cf C4 B3"], breaks: "doubled-leading-tone", note: "שני קולות על סי. שניהם נמשכים לדו, ואם שניהם יעלו נקבל אוקטבות מקבילות." },
];

export const HIDDEN: Example[] = [
  { label: "קולות חיצוניים", key: ["דו", "major"], ...part, voices: ["1 E4 A4", "1 C4 F4", "cf C4 D4"], allow: ["overlap", "unison"], breaks: "direct", note: "סופרן ובס עולים יחד אל קווינטה. בין הקולות החיצוניים הכלל נשאר בדיוק כמו בשני קולות." },
  { label: "קול פנימי, מותר", key: ["דו", "major"], ...part, voices: ["1 E5 C5", "1 C4 E4", "cf E3 A3"], allow: ["spacing"], mark: [[1, 1], [2, 1]], note: "האמצעי והבס עולים יחד אל קווינטה, והסופרן יורד. התנועה הנגדית למעלה מסתירה את הקווינטה." },
  { label: "קול פנימי, אסור", key: ["דו", "major"], ...part, voices: ["1 C5 C5", "1 C4 E4", "cf E3 A3"], breaks: "direct", note: "אותם שני קולות למטה, אבל הסופרן עומד במקום. אין מה שיסתיר את הקווינטה, והיא בולטת." },
];

export const SIXTHS: Example[] = [
  { label: "סקסטה למעלה", key: ["דו", "major"], ...part, voices: ["1 E5 D5 C5", "1 B4 A4 G4", "cf G4 F4 E4"], note: "שלושה סקסט־אקורדים ברצף. בין הקולות העליונים יש קוורטות, וזה תקין: רק קוורטה מול הבס היא דיסוננס." },
  { label: "אותם צלילים, הפוך", key: ["דו", "major"], ...part, voices: ["1 B4 A4 G4", "1 E4 D4 C4", "cf G3 F3 E3"], breaks: "parallel-fifths", note: "הסקסטה ירדה לאמצע. הקוורטות בין הקולות העליונים הפכו לקווינטות מקבילות." },
];

export const ENDINGS: Example[] = [
  { label: "{2} בבס", key: ["דו", "major"], starts: false, voices: ["1 A4 B4 C5", "1 F4 F4 E4", "cf F3 D3 C3"], note: "הקאנטוס בבס יורד {2-1}. מעליו {7} ו־{4}: סקסט־אקורד מוקטן." },
  { label: "{7} בבס", key: ["דו", "major"], starts: false, voices: ["cf E5 D5 C5", "1 G4 G4 E4", "1 C4 B3 C4"], note: "הצליל המוביל בבס, והדומיננטה מופיעה כסקסט־אקורד." },
  { label: "{5} בבס", key: ["לה", "minor"], starts: false, voices: ["1 A4 G#4 A4", "cf C4 B3 A3", "1 A2 E3 A2"], note: "{7} ו־{2} נמצאים למעלה, והבס חופשי לקפוץ {5-1}. זה הסיום החזק ביותר, והוא אפשרי רק כשהקאנטוס לא בבס." },
];

export const PAIRS: Example[] = [
  { label: "שלושה קולות", key: ["רה", "minor"], voices: ["1 D5 D5 C5 G4 A4 F4 G4 A4 G4 F4", "1 F4 A4 G4 E4 D4 C4 Bb3 A3 C#4 D4", "cf D3 F3 E3 G3 F3 A3 G3 F3 E3 D3"], note: "הסופרן יורד מהשיא, הבס מגיע לשיא בזמן שהסופרן בנקודה הנמוכה." },
  { label: "רק החיצוניים", key: ["רה", "minor"], voices: ["1 D5 D5 C5 G4 A4 F4 G4 A4 G4 F4", "cf D3 F3 E3 G3 F3 A3 G3 F3 E3 D3"], allow: ["frame", "spacing"], note: "כך נשמעים הסופרן והבס לבדם. הם צריכים להחזיק כתרגיל בשני קולות, כי אותם שומעים הכי ברור." },
];
