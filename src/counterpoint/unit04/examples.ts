import type { Example, Fit } from "../lesson";

const part = { starts: false, ends: false } as const;

export const MAIN: Example[] = [
  {
    label: "מעל הקאנטוס", key: ["מי♭", "major"],
    voices: ["2 r Eb5 | D5 Eb5 | F5 Ab5 | Bb5 C6 | D6 Bb5 | G5 Ab5 | G5 F5 | G5 Bb4 | C5 D5 | Eb5", "cf Eb4 F4 Ab4 G4 Bb4 C5 Bb4 G4 F4 Eb4"],
    note: "הקול העליון נכנס אחרי הפוגה, מטפס עד רה, ויורד משם אל הסיום.",
  },
  {
    label: "מתחת לקאנטוס", key: ["סול", "minor"],
    voices: ["cf G4 Bb4 A4 C5 Bb4 D5 C5 Bb4 A4 G4", "2 r G4 | Eb4 D4 | C4 Bb3 | A3 C4 | D4 Eb4 | F4 G4 | A4 A3 | Bb3 C4 | D4 F#3 | G3"],
    note: "הבס יורד לנקודה נמוכה, מטפס, ואז קופץ אוקטבה כדי לחזור למטה.",
  },
];

export const PASSING: Example[] = [
  { label: "עובר", key: ["דו", "major"], ...part, voices: ["2 G4 F4 | E4 D4 | C4", "cf E4 C4 A3"], mark: [[0, 1], [0, 3]], note: "פה ורה דיסוננטיים. נכנסים אליהם בצעד, וממשיכים בצעד לאותו כיוון. האוזן שומעת דרך, לא התנגשות." },
  { label: "דילוג לדיסוננס", key: ["דו", "major"], ...part, voices: ["2 C5 G4 | A4 G4 | F4", "cf A3 F3 A3"], breaks: "dissonance", note: "אותו מרווח בין הקולות, אבל אל סול קופצים. בלי הצעד הוא נשמע כמו תו שגוי." },
  { label: "חוזר אחורה", key: ["דו", "major"], ...part, voices: ["2 G4 F4 | G4 A4 | B4", "cf C4 B3 G3"], breaks: "dissonance", note: "נכנסים בצעד, אבל חוזרים לאותו צליל. בסוג השני שכן דיסוננטי עוד לא נכנס. הוא יגיע בסוג השלישי." },
  { label: "על הפעמה החזקה", key: ["דו", "major"], ...part, voices: ["2 E5 D5 | C5 B4", "cf C4 B3"], breaks: "dissonance", note: "הפעמה החזקה נשארת קונסוננטית תמיד. דיסוננס יושב רק על החלשה." },
];

export const JOBS: Example[] = [
  { label: "עובר", key: ["דו", "major"], ...part, voices: ["2 G4 A4 | B4 G4", "cf C4 G3"], mark: [[0, 1]], note: "ממלא טרצה בין שתי הפעמות החזקות. כאן הוא קונסוננטי, אבל התפקיד אותו תפקיד." },
  { label: "דילוג ממלא", key: ["דו", "major"], ...part, voices: ["2 C5 A4 | G4 F4 | E4", "cf A3 B3 C4"], mark: [[0, 1]], note: "ממלא קוורטה: טרצה ואז צעד. צליל עובר אחד הושמט בדרך." },
  { label: "חלוקה", key: ["דו", "major"], ...part, voices: ["2 G4 C5 | E5 D5 | C5", "cf E4 C4 A3"], mark: [[0, 1]], note: "מחלק קפיצה גדולה לשתי קטנות. הסקסטה סול–מי עוברת דרך דו." },
  { label: "אוקטבה", key: ["דו", "major"], ...part, voices: ["2 E4 E5 | D5 C5 | B4", "cf C4 B3 G3"], mark: [[0, 1]], note: "אותו צליל באוקטבה אחרת. כך הקו עובר לאזור חדש בלי להחליף צליל." },
  { label: "עיקוף", key: ["דו", "major"], ...part, voices: ["2 G4 E4 | A4 F4 | G4", "cf C4 A3 B3"], mark: [[0, 1], [0, 3]], note: "סול–לה הוא צעד. התו שביניהם קופץ הצידה ומעכב אותו, וקו פשוט מקבל עניין." },
  { label: "שכן", key: ["דו", "major"], ...part, voices: ["2 G4 A4 | G4 E4 | F4", "cf C4 E4 D4"], mark: [[0, 1]], note: "יוצא בצעד וחוזר. בסוג השני זה מותר רק כשהוא קונסוננטי." },
];

export const PERFECTS: Example[] = [
  { label: "מהחלשה לחזקה", key: ["דו", "major"], ...part, voices: ["2 E5 G4 | A4 F4", "cf C4 D4"], breaks: "parallel-fifths", note: "שתי קווינטות צמודות. האיסור מהסוג הראשון נשאר." },
  { label: "מחזקה לחזקה", key: ["דו", "major"], ...part, voices: ["2 G4 C5 | A4 F4", "cf C4 D4"], breaks: "parallel-fifths", note: "דו שבאמצע לא מסתיר: האוזן מחברת את הפעמות החזקות ושומעת סול–לה מעל דו–רה." },
  { label: "מחלשה לחלשה", key: ["דו", "major"], ...part, voices: ["2 C5 G4 | F4 A4 | G4", "cf C4 D4 E4"], mark: [[0, 1], [0, 3]], note: "קווינטות על שתי פעמות חלשות. הן לא מודגשות ולא צמודות, ולכן מותרות." },
];

export const UNISON: Example[] = [
  { label: "פרימה חלשה", key: ["דו", "major"], ...part, voices: ["2 G4 E4 | F4 G4 | A4", "cf E4 D4 F4"], mark: [[0, 1]], note: "על הפעמה החלשה מותר להיפגש. יוצאים מיד בצעד, והקאנטוס זז הפוך." },
];

export const STARTS: Example[] = [
  { label: "אחרי הפוגה", key: ["דו", "major"], ends: false, voices: ["2 r G4 | F4 G4 | A4", "cf C4 D4 F4"], note: "הקאנטוס נכנס לבד, והקול השני חצי תיבה אחריו. כבר מהרגע הראשון שומעים שני קווים." },
  { label: "יחד", key: ["דו", "major"], ends: false, voices: ["2 G4 E4 | F4", "cf C4 D4"], note: "אפשר גם להיכנס יחד. הצליל הראשון עדיין מרווח זך." },
];

export const ENDINGS: Example[] = [
  { label: "קול עליון", key: ["דו", "major"], starts: false, voices: ["2 A4 B4 | C5", "cf D4 C4"], note: "קווינטה, סקסטה, אוקטבה. הצליל המוביל על הפעמה החלשה, רגע לפני הטוניקה." },
  { label: "קול תחתון", key: ["דו", "major"], starts: false, voices: ["cf F4 D4 C4", "2 A3 F3 | G3 B3 | C4"], note: "מתחת לקאנטוס {5} על הפעמה החזקה ואחריו {7}." },
  { label: "מינור", key: ["לה", "minor"], starts: false, voices: ["2 F#4 G#4 | A4", "cf B3 A3"], note: "במינור מגביהים את {6} ואת {7} כשהם עולים אל הטוניקה." },
  { label: "תו שלם", key: ["דו", "major"], starts: false, voices: ["2 G4 A4 | B4w | C5", "cf E4 D4 C4"], note: "מותר גם לעצור בתיבה שלפני האחרונה, ולסיים כמו בסוג הראשון." },
];

export const GROW: Example[] = [
  { label: "סוג ראשון", key: ["דו", "major"], voices: ["1 C5 B4 D5 C5 B4 A4 G4 B4 C5", "cf C4 D4 F4 E4 G4 F4 E4 D4 C4"], note: "תרגיל בסוג ראשון. הקו טוב, אבל כל הצלילים באותו משקל." },
  { label: "אותו קו בסוג שני", key: ["דו", "major"], voices: ["2 r C5 | B4 C5 | D5 A4 | C5 G4 | B4 G4 | A4 F4 | G4 E4 | A4 B4 | C5", "cf C4 D4 F4 E4 G4 F4 E4 D4 C4"], mark: [[0, 2], [0, 4], [0, 6], [0, 8], [0, 10], [0, 12]], note: "הצלילים הירוקים הם הקו הקודם, עכשיו על הפעמות החזקות. ביניהם נכנסו עובר אחד ושורה של עיקופים." },
];

export const FITS: Fit[] = [
  {
    label: "בין סול למי", key: ["דו", "major"], ...part, voices: ["2 G4 F4 | E4 D4", "cf E4 C4"], gap: [0, 1], tries: ["F4", "E4", "A4", "B4", "C5"],
    good: { F4: "דיסוננס, והוא עובר בצעד. הבחירה החלקה ביותר." },
  },
  {
    label: "בין מי לדו", key: ["דו", "major"], ...part, voices: ["cf G4 A4", "2 E4 D4 | C4 F4"], gap: [1, 1], tries: ["F4", "D4", "C4", "B3"],
    good: { D4: "קוורטה מול הקאנטוס, והיא עוברת בצעד מטה.", B3: "סקסטה. הקו יורד צעד נוסף, וחוזר אל דו." },
  },
];
