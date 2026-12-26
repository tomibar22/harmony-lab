import type { TcWorkbook } from "../../twentieth/workbook/tasks";

const C = { meter: [4, 4] as [number, number], bpm: 84 };
const SW = { meter: [4, 4] as [number, number], bpm: 112, swing: true as const, click: true as const, count: true as const };
const TOP = ["s" as const];
const FORMS = [
  { s: "q F4+G4+Bb4+D5 Eb4+Gb4+A4+C5 h D4+F4+G4+Bb4" },
  { s: "q F4+G4+D5 Eb4+Gb4+C5 h D4+F4+Bb4", b: "q Bb3 A3 h G3" },
  { s: "q D5 C5 h Bb4", b: "w Bb2+F3" },
];

export const JZ15: TcWorkbook = {
  unit: 15,
  title: "אקורדי בלוק",
  lede: "מנגינה למעלה, וכל השאר אחריה.",
  exercises: [
    {
      id: "ear",
      title: "איך זה מהורמן?",
      instructions: "אותה מנגינה קצרה, בשלוש דרכים.",
      items: [
        { kind: "ear", prompt: "מה נשמע?", ...C, ...FORMS[1], options: ["צפוף", "drop 2", "מנגינה ובס"], answer: 1, scores: FORMS, is: [{ rule: "drop", how: "drop2" }], why: "אוויר באמצע, וקול נמוך שזז עם המנגינה." },
        { kind: "ear", prompt: "מה נשמע?", ...C, ...FORMS[0], options: ["צפוף", "drop 2", "מנגינה ובס"], answer: 0, scores: FORMS, is: [{ rule: "drop", how: "close" }], why: "ארבעה קולות בתוך אוקטבה אחת." },
        { kind: "ear", prompt: "שלושה אקורדים. מה קיבל הצליל האמצעי?", ...C, s: "q F4+G4+Bb4+D5 E4+G4+Bb4+Db5 h F4+G4+Bb4+D5", b: "w Bb2", options: ["אקורד מוקטן", "אקורד סקסטה", "רק בס"], answer: 0, is: [{ rule: "fits", to: "Bb6 Edim7 Bb6", loose: true, voices: TOP }], why: "רה♭ הוא צליל כרומטי, והוא קיבל E°7, המוקטן שמוביל אל הדומיננטה." },
      ],
    },
    {
      id: "tap",
      title: "איפה המוקטנים?",
      instructions: "הקישו על כל אקורד מוקטן.",
      items: [
        { kind: "tap", key: "לה♭ מז׳ור", prompt: "מנגינה בסולם של A♭6.", find: { is: "°7" }, ...SW, sig: -4, s: "q C4+Eb4+F4+Ab4 Db4+E4+G4+Bb4 Eb4+F4+Ab4+C5 Db4+E4+G4+Bb4 | q. F4+Ab4+C5+Eb5 e E4+G4+Bb4+Db5 h Eb4+F4+Ab4+C5", why: "סי♭, סי♭ ורה♭ במנגינה לא שייכים ל־A♭6." },
      ],
    },
    {
      id: "close",
      title: "להשלים קולות",
      instructions: "המנגינה כתובה. מלאו מתחתיה.",
      items: [
        { kind: "write", key: "פה מז׳ור", prompt: "ארבעה קולות צמודים. לה ופה מקבלים F6, וסול מקבל E°7.", open: ["a", "t", "b"], hints: { a: [0], t: [0], b: [0] }, ...C, sig: -1, s: "q A4 G4 F4 G4 | w A4", a: "q F4 E4 D4 E4 | w F4", t: "q D4 Db4 C4 Db4 | w D4", b: "q C4 Bb3 A3 Bb3 | w C4", want: [{ rule: "drop", how: "close" }, { rule: "fits", to: "F6 Edim7 F6 Edim7 F6" }, { rule: "count", n: 4 }], why: "כל קול זז מדרגה אחת בסולם, בדיוק כמו המנגינה." },
      ],
    },
    {
      id: "drop",
      title: "לפתוח ל־drop 2",
      instructions: "הקול השני מלמעלה חסר. כתבו אותו ביד שמאל, אוקטבה מתחת למקומו הצפוף.",
      items: [
        { kind: "write", key: "סי♭ מז׳ור", prompt: "B♭6 ו־A°7 לסירוגין. האקורד הראשון כתוב.", open: ["b"], hints: { b: [0] }, ...C, sig: -2, s: "q D5 C5 Bb4 C5 | w D5", a: "q F4+G4 Eb4+Gb4 D4+F4 Eb4+Gb4 | w F4+G4", b: "q Bb3 A3 G3 A3 | w Bb3", want: [{ rule: "drop", how: "drop2" }, { rule: "fits", to: "Bb6 Adim7 Bb6 Adim7 Bb6" }, { rule: "count", n: 4 }], why: "סי♭, לה, סול, לה, סי♭: קו שלם ליד שמאל." },
        { kind: "write", key: "סול מינור", prompt: "Gm6 ו־F♯°7.", open: ["b"], hints: { b: [0] }, ...C, sig: -2, s: "q Bb4 A4 G4 A4 | w Bb4", a: "q D4+E4 C4+Eb4 Bb3+D4 C4+Eb4 | w D4+E4", b: "q G3 F#3 E3 F#3 | w G3", want: [{ rule: "drop", how: "drop2" }, { rule: "fits", to: "Gm6 F#dim7 Gm6 F#dim7 Gm6" }, { rule: "count", n: 4 }], why: "סול, פה♯, מי, פה♯, סול. ביד אחת מנגינה, וביד השנייה מנגינה נגדית." },
      ],
    },
    {
      id: "hunt",
      title: "גוש שנשבר",
      instructions: "הקישו על אקורד שלא עושה מה שכולם עושים, או קבעו שהכול תקין.",
      items: [
        { kind: "hunt", key: "דו מינור", prompt: "Cm6 ו־B°7, צפוף.", want: [{ rule: "fits", to: "Cm6 Bdim7 Cm6 Bdim7 Cm6", voices: TOP }], plant: "fits", ...C, sig: -3, s: "q Eb4+G4+A4+C5 D4+G4+Ab4+B4 C4+Eb4+G4+A4 B3+D4+F4+Ab4 | w A3+C4+Eb4+G4", b: "w C3 | C3", fix: { s: "q Eb4+G4+A4+C5 D4+F4+Ab4+B4 C4+Eb4+G4+A4 B3+D4+F4+Ab4 | w A3+C4+Eb4+G4", b: "w C3 | C3" }, why: "באקורד של סי צריך פה, ולא סול." },
        { kind: "hunt", key: "מי♭ מז׳ור", prompt: "כל האקורדים ב־drop 2.", want: [{ rule: "drop", how: "drop2" }], plant: "drop", ...C, sig: -3, s: "q G4+Bb4+Eb5 F4+Ab4+D5 Eb4+G4+C5 D4+F4+B4 | w C4+Eb4+Bb4", b: "q C4 B3 Bb3 G#4 | w G3", fix: { s: "q G4+Bb4+Eb5 F4+Ab4+D5 Eb4+G4+C5 D4+F4+B4 | w C4+Eb4+Bb4", b: "q C4 B3 Bb3 G#3 | w G3" }, why: "סול♯ נשאר למעלה, במקום לרדת ליד שמאל." },
        { kind: "hunt", key: "רה מז׳ור", prompt: "D6 ו־C♯°7, צפוף.", want: [{ rule: "drop", how: "close", voices: TOP }, { rule: "fits", to: "D6 C#dim7 D6 C#dim7 D6", voices: TOP }], plant: null, ...C, sig: 2, s: "q F#4+A4+B4+D5 E4+G4+Bb4+C#5 D4+F#4+A4+B4 E4+G4+Bb4+C#5 | w F#4+A4+B4+D5", b: "w D3 | D3", why: "שני אקורדים, וגוש אחד." },
      ],
    },
    {
      id: "free",
      title: "מנגינה שמבקשת אקורדים",
      instructions: "כתבו מנגינה לאקורדי בלוק.",
      items: [
        { kind: "write", key: "סול מז׳ור", prompt: "בסולם של G6: סול, לה, סי, דו, רה, מי♭, מי, פה♯. על הפעמות 1 ו־3 צלילים של הבית, כדי שהמוקטנים ייפלו ביניהן. בלי לחזור על צליל.", open: ["s"], ...SW, sig: 1, s: "q B4 C5 D5 Eb5 | E5 F#5 D5 C5 | w B4", b: "w G2+D3 | G2+D3 | G2+D3", changes: "G6 | . | .", want: [{ rule: "scale", tonic: "G", scale: "sixthDim", voices: TOP }, { rule: "lands", tones: "1 3 5 6", beats: [1, 3], voices: TOP }, { rule: "leap", max: 7, voices: TOP }, { rule: "still", voices: TOP }], why: "עכשיו קחו אותה לפסנתר, והוסיפו שלושה קולות מתחת לכל צליל." },
      ],
    },
    {
      id: "open",
      title: "במחברת",
      instructions: "על הפסנתר.",
      items: [
        { kind: "open", prompt: "שמונה תיבות באקורדי בלוק.", steps: ["בחרו שיר איטי, ורק את שמונה התיבות הראשונות.", "ליד כל צליל כתבו ס או מ: סקסטה או מוקטן.", "נגנו צפוף, עם המנגינה מוכפלת ביד שמאל.", "שוב, ב־drop 2. באיזה מהם תרצו לפתוח את השיר, ובאיזה לסיים?"] },
      ],
    },
  ],
};
