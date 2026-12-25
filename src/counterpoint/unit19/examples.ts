import type { Example } from "../lesson";
import type { EchoItem, StageItem } from "../Echo";

type K = Example["key"];
const C: K = ["דו", "major"];
const part = { starts: false, ends: false } as const;

export const WEAVE: Example[] = [
  { label: "משלימים זה את זה", key: ["פה", "major"], voices: ["5 rh C5h | C5q D5 E5 F5 | G5h. D5q | E5h D5h | D5q C5 Bb4 C5 | D5h E5h | F5w", "5 F4h E4q F4 | A4h G4h | G4q F4 G4 A4 | G4h. F4q | G4h Bb4q A4 | Bb4q A4 Bb4h | A4w", "cf F3 C4 Bb3 G3 Bb3 G3 F3"], note: "כשקול אחד עומד, השני זז. בשורה התחתונה רואים שהתנועה כמעט לא נעצרת." },
  { label: "תמיד יחד", key: ["פה", "major"], ...part, breaks: "rhythm", voices: ["5 C5h Bb4q A4 | Bb4h A4q Bb4 | C5h Bb4q C5 | A4w", "5 C4h D4q C4 | D4h C4q D4 | G4h F4q G4 | F4w", "cf F3 D3 E3 F3"], note: "אין כאן אף דיסוננס אסור. אבל שני הקולות זזים באותם רגעים, ושומעים קו אחד עבה במקום שניים." },
];

export const LONG: Example[] = [
  { label: "חצי מנוקדת", key: C, ...part, voices: ["5 C5h. B4q | A4h D5h | C5w", "5 E4q G4 A4 E4 | F4q E4 F4 A4 | G4w", "cf C3 F3 E3"], mark: [[0, 0]], note: "דו נשאר שלושה רבעים, והקול השני מסמן את הפעמות במקומו." },
  { label: "תו שלם", key: C, ...part, voices: ["5 C5w | D5q E5 F5 D5 | C5w", "5 G4q A4 F4 G4 | F4h. A4q | G4w", "cf C3 F3 E3"], mark: [[0, 0]], note: "אפשר גם תו שלם באמצע, כל עוד מישהו אחר זז." },
  { label: "שניהם עומדים", key: C, ...part, breaks: "rhythm", voices: ["5 C5h. B4q | A4h D5h | C5w", "5 E4h. G4q | F4q E4 F4 A4 | G4w", "cf C3 F3 E3"], mark: [[0, 0], [1, 0]], note: "באמצע התיבה הראשונה לא קורה כלום. התנועה נתקעת." },
  { label: "דיסוננס באמצע", key: C, ...part, breaks: "dissonance", voices: ["5 C5h. B4q | A4h D5h | C5w", "5 E4q C4 D4 E4 | F4q E4 F4 A4 | G4w", "cf C3 F3 E3"], mark: [[0, 0], [1, 2]], note: "ברבע השלישי רה מתנגש בדו הארוך. זה נשמע כמו השהיה באמצע התיבה, בלי הכנה ובלי פתרון." },
];

export const STAGES: StageItem = {
  label: "כניסה בקווינטה למטה", key: ["רה", "minor"], note: "",
  voices: ["5 F4h E4q F4 | G4h C5h | C5q Bb4 A4 G4 | F4h. G4q | A4h G4h | G4h E4h | D4w", "5 rw | Bb3h A3q Bb3 | C4h F4h | F4q E4 F4 E4 | D4h E4q F4 | E4q D4 C#4h | D4w"],
  stages: [
    { label: "רעיון", upto: [3, 0], note: "קול אחד לבד. רעיון קצר, עם מקצב שקל לזהות." },
    { label: "העתקה", upto: [3, 4], note: "הקול השני נכנס וחוזר על אותם צלילים, קווינטה למטה. בינתיים לא חושבים על שום דבר אחר." },
    { label: "המשך", upto: [6, 4], note: "עכשיו הקול הראשון ממשיך מעל ההעתק, וצריך להתאים לו." },
    { label: "עוד קצת", upto: [6, 7], note: "גם ההמשך עבר לקול השני. לא חייבים, אבל אם זה מסתדר, למה לא." },
    { label: "עד הסוף", upto: [16, 17], note: "מכאן כל קול לדרכו, עד הקדנצה." },
  ],
};

export const ECHO: EchoItem[] = [
  { label: "אוקטבה", key: ["סי♭", "major"], lead: { voice: 0 }, answer: { voice: 1 }, count: 5, voices: ["5 D5h. C5q | Bb4q A4 Bb4h | Bb4q C5 Bb4 A4 | G4h A4h | A4q G4 A4 Bb4 | C5h A4h | Bb4w", "5 rw | D4h. C4q | Bb3q A3 Bb3h | Bb3q G3 F3 G3 | F3h. G3q | A3q Bb3 C4h | Bb3w"], note: "הכי קל לזהות. אותם צלילים, אוקטבה למטה." },
  { label: "קוורטה", key: ["לה", "minor"], lead: { voice: 1 }, answer: { voice: 0 }, count: 6, voices: ["5 rw | rh F5h | E5q D5 C5 B4 | C5h G5h | G5q F5 E5 D5 | C5h. B4q | A4h B4h | A4w", "5 rh C5h | B4q A4 G4 F4 | G4h A4h | A4q C5 B4 A4 | G4h. F4q | E4h F4h | F4q A4 G#4h | A4w"], note: "הפעם הקול התחתון מתחיל, והעליון עונה לו מלמעלה." },
  { label: "עם קאנטוס", key: C, lead: { voice: 0 }, answer: { voice: 1 }, count: 5, voices: ["5 rh E5h | A4q B4 A4h | A4q G4 B4 A4 | B4h. C5q | D5h C5h | C5h B4h | C5w", "5 rw | rh A4h | D4q E4 D4h | D4q C4 D4 E4 | A4h G4q A4 | F4q G4 F4h | E4w", "cf C3 D3 F3 G3 F3 D3 C3"], note: "הקאנטוס לא משתתף במשחק. הוא רק קובע אילו צלילים אפשריים." },
];

export const KIND: EchoItem[] = [
  { label: "מדויק", key: ["לה", "minor"], ...part, lead: { voice: 1 }, answer: { voice: 0 }, count: 6, voices: ["5 rw | rh D5h | F5q E5 D5 C5 | D5w", "5 rh A4h | C5q B4 A4 G4 | A4h B4h | B4w"], note: "טרצה קטנה עונה לטרצה קטנה, חצי טון לחצי טון." },
  { label: "חופשי", key: ["סול", "major"], ...part, lead: { voice: 1 }, answer: { voice: 0 }, count: 5, voices: ["5 rw | C5h D5q E5 | D5h F#5h | F#5w", "5 G4h A4q B4 | A4h C5h | C5q A4 B4 A4 | B4w", "cf G3 C4 D4 B3"], note: "אותם צעדים, אבל לה–דו היא טרצה קטנה ורה–פה♯ גדולה. נשארים בסולם, והאוזן מקבלת את זה." },
  {
    label: "תשובה טונלית", key: ["דו", "minor"], credit: "י״ס באך, פוגה בדו מינור BWV 847, הנושא ותחילת התשובה. הקול המלווה הושמט.",
    lead: { voice: 1 }, answer: { voice: 0 }, count: 10, bpm: 76,
    voices: ["x rw | rw | re G5s F#5s G5e C5e Eb5e G5s F#5s G5e A5e | D5e re rq rh", "x re C5s B4s C5e G4e Ab4e C5s B4s C5e D5e | G4e C5s B4s C5e D5e F4s G4s Ab4q G4s F4s | Eb4e re rq rh | rw"],
    note: "הנושא יורד מ{1} ל{5}. התשובה יורדת מ{5} ל{1}, קווינטה במקום קוורטה, וכך שני הקולות נשארים באותו סולם.",
  },
];

export const SEQ: Example[] = [
  { label: "סקוונצה", key: C, voices: ["x G4q A4e B4e C5q G4q | A4q B4e C5e D5q A4q | B4q C5e D5e C5h", "x C3h E3h | F3h D3h | G3h C3h"], spans: [[0, 4, "הרעיון"], [4, 8, "שוב, צעד למעלה"]], note: "אותו קול חוזר על עצמו מגובה אחר." },
  { label: "חיקוי", key: C, voices: ["x G4q A4e B4e C5q G4q | B4q D5q E5q D5q | E5w", "x rw | G3q A3e B3e C4q G3q | C3w"], spans: [[0, 4, "הרעיון"], [4, 8, "בקול התחתון"]], note: "קול אחר חוזר על הרעיון, והראשון כבר עושה משהו חדש." },
];

export const MUSIC: EchoItem[] = [
  {
    label: "שרשרת השהיות", key: C, credit: "קטע מקורי", lead: { voice: 0 }, answer: { voice: 1 }, count: 4, bpm: 84,
    voices: ["x C5h. B4q | E5h. D5q | G5h F5h | E5h D5h | E5w", "x rh D5h~ | D5q C5q F5h~ | F5q E5q D5h | C5h B4h | C5w", "x C4h G3h | A3h B3h | C4h F3h | G3h G2h | C3w"],
    note: "שני קולות עליונים שנתקעים זה בזה בתורות. כל אחד נפתר בצעד וקופץ מעל חברו, והשני חוזר אחריו צעד גבוה יותר.",
  },
  {
    label: "אינוונציה", key: C, credit: "י״ס באך, אינוונציה בדו מז׳ור BWV 772, תיבות 1–2, בלי הקישוטים", lead: { voice: 0 }, answer: { voice: 1 }, count: 8, bpm: 66,
    voices: ["x rs C4s D4s E4s F4s D4s E4s C4s G4e C5e B4e C5e | D5s G4s A4s B4s C5s A4s B4s G4s D5e G5e F5e G5e", "x rh rs C3s D3s E3s F3s D3s E3s C3s | G3e G2e rq rs G3s A3s B3s C4s A3s B3s G3s"],
    note: "הרעיון נכנס ארבע פעמים בשתי תיבות: פעמיים מדו ופעמיים מסול. כל האינוונציה בנויה ממנו.",
  },
  {
    label: "קנון", key: C, credit: "אחינו יעקב, שיר עם צרפתי, לשני קולות", lead: { voice: 0 }, answer: { voice: 1 }, count: 26, bpm: 108,
    voices: ["x C5q D5q E5q C5q | C5q D5q E5q C5q | E5q F5q G5h | E5q F5q G5h | G5e A5e G5e F5e E5q C5q | G5e A5e G5e F5e E5q C5q | C5q G4q C5h | C5q G4q C5h", "x rw | rw | C4q D4q E4q C4q | C4q D4q E4q C4q | E4q F4q G4h | E4q F4q G4h | G4e A4e G4e F4e E4q C4q | G4e A4e G4e F4e E4q C4q"],
    note: "כשהחיקוי נמשך עד הסוף קוראים לו קנון. הקול השני שר את אותו השיר, שתי תיבות אחרי הראשון.",
  },
];
