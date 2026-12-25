import type { Music } from "../../twentieth/engine/music";

/** Thirteen bars from F sharp to C: 21 quarters and then 13. */
export const PIECE: Music = {
  meters: [...Array<[number, number]>(7).fill([3, 4]), ...Array<[number, number]>(5).fill([2, 4]), [3, 4]],
  s: "q F#4 G4 E4 | h F#4 q A4 | q G4 Bb4 F#4 | h C5 q A4 | q Bb4 C5 A4 | q C5 Db5 C5 | q Eb5 E5 F#5 | h Bb4+E5+G5 | e F#5 E5 D5 E5 | q D5 C5 | e D5 E5 F#5 E5 | q D5 Bb4 | h D5 q C5",
  b: "h. F#2+C#3 | F#2+C#3 | F#2+C#3 | F#2+C#3 | Eb2+Bb2 | A2+E3 | F#2+C#3 | h C2+G2 | C3+G3 | C3+G3 | D3+A3 | C3+G3 | h. C2+G2+E3",
  dyn: "pp . . . . . . . . . p . . . . . mp . . f . . . . . . . . . . . . mf .",
  bpm: 92,
  tight: true,
};

export const READINGS: { label: string; brackets: { from: number; to: number; text: string }[]; tell: string }[] = [
  { label: "צורה", brackets: [{ from: 0, to: 18, text: "21" }, { from: 19, to: 33, text: "13" }], tell: "34 רבעים. השיא, סול הגבוה, מגיע אחרי 21 מהם, ונשארים עוד 13. שלושת המספרים הם מסדרת פיבונאצ'י, וזה חתך הזהב." },
  { label: "צירים", brackets: [{ from: 0, to: 9, text: "פה♯" }, { from: 10, to: 12, text: "מי♭" }, { from: 13, to: 15, text: "לה" }, { from: 16, to: 18, text: "פה♯" }, { from: 19, to: 25, text: "דו" }, { from: 26, to: 29, text: "רה" }, { from: 30, to: 33, text: "דו" }], tell: "הבס עובר על פה♯, מי♭, לה ודו. אלה ארבעת הקטבים של ציר הטוניקה. רק תיבה אחת יוצאת ממנו, אל רה, מהציר של הסובדומיננטה." },
  { label: "סולמות", brackets: [{ from: 0, to: 18, text: "1:2" }, { from: 19, to: 33, text: "אקוסטי" }], tell: "עד השיא מודל 1:2 מפה♯, וממנו והלאה הסולם האקוסטי על דו. שישה צלילים משותפים לשניהם. כל המהפך הוא רה♭ ומי♭ שהתחלפו ברה." },
  { label: "קו", brackets: [{ from: 0, to: 9, text: "מסתובב" }, { from: 10, to: 18, text: "נפתח" }, { from: 19, to: 33, text: "יוצא לדרך" }], tell: "בהתחלה המנגינה כלואה סביב פה♯. לאט לאט היא מטפסת, ומהשיא היא כבר שיר שיורד הביתה." },
  { label: "משקל", brackets: [{ from: 0, to: 18, text: "שלוש" }, { from: 19, to: 31, text: "שתיים" }, { from: 32, to: 33, text: "שלוש" }], tell: "תיבות של שלוש מסתובבות, תיבות של שתיים הולכות. בסוף דו בא על פעמה חלשה: סיום פתוח." },
];
