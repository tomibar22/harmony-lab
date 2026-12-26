import type { TcWorkbook } from "../../twentieth/workbook/tasks";

const SW = { meter: [4, 4] as [number, number], bpm: 112, swing: true as const, click: true as const, count: true as const };
const TOP = ["s" as const];
const EB = "w Eb3+G3+Db4 | Eb3+G3+Db4";
const EB7 = ["e Bb4 Ab4 G4 F4 Eb4 Db4 C4 Bb3 | w Ab3", "e Bb4 Ab4 G4 F4 Eb4 D4 Db4 C4 | w Bb3", "e Bb4 Ab4 G4 Gb4 F4 E4 Eb4 D4 | w Db4"].map((s) => ({ s, b: EB }));

export const JZ12: TcWorkbook = {
  unit: 12,
  title: "חצאי טונים שנופלים נכון",
  lede: "לשמוע את הפעמה, ולדאוג שהאקורד יהיה שם.",
  exercises: [
    {
      id: "ear",
      title: "נוסף משהו?",
      instructions: "סולם של דומיננטה יורד מהקווינטה. הקשיבו לצעדים.",
      items: [
        { kind: "ear", prompt: "כמה חצאי טונים נוספו?", ...SW, ...EB7[1], options: ["אף אחד", "אחד", "שלושה"], answer: 1, scores: EB7, is: [{ rule: "leap", max: 2, voices: TOP }], why: "רה, בין מי♭ לרה♭. הקו מסתיים על סי♭, אוקטבה מתחת להתחלה." },
        { kind: "ear", prompt: "כמה חצאי טונים נוספו?", ...SW, ...EB7[2], options: ["אף אחד", "אחד", "שלושה"], answer: 2, scores: EB7, is: [{ rule: "leap", max: 2, voices: TOP }], why: "מהאמצע והלאה הכול בחצאי טונים." },
        { kind: "ear", prompt: "איפה נוסף חצי הטון?", ...SW, s: "e Eb5 D5 C5 Bb4 A4 G4 F4 E4 | w Eb4", b: "w F2+Eb3+A3 | F2+Eb3+A3", options: ["בסוף התיבה", "בתחילת התיבה", "באמצע"], answer: 0, is: [{ rule: "leap", max: 2, voices: TOP }], why: "הקו מתחיל מהספטימה, ולכן המקום שבין השורש לספטימה מגיע אחרון." },
      ],
    },
    {
      id: "count",
      title: "כמה צריך?",
      instructions: "הקו יורד בשמיניות מהפעמה הראשונה.",
      items: [
        { kind: "quiz", key: "D7", prompt: "מתחילים מפה♯.", options: ["אחד או שלושה", "אפס או שניים"], answer: 0, why: "פה♯ הוא 3." },
        { kind: "quiz", key: "A♭7", prompt: "מתחילים מפה.", options: ["אחד או שלושה", "אפס או שניים"], answer: 1, why: "פה הוא 13, דרגה זוגית." },
        { kind: "quiz", key: "E7", prompt: "מתחילים מהשורש ומוסיפים אחד. איזה צליל?", options: ["רה♯", "פה", "דו♯"], answer: 0, why: "בין מי לרה." },
      ],
    },
    {
      id: "tap",
      title: "מי נוסף?",
      instructions: "הקישו על כל צליל שלא שייך לסולם, ונמצא שם רק כדי לסדר את הפעמות.",
      items: [
        { kind: "tap", key: "C7–F7–B♭6", prompt: "שתי דומיננטות ברצף.", find: { outside: true }, ...SW, sig: -2, s: "e E5 D5 C5 B4 Bb4 A4 G4 F4 | Eb5 D5 C5 Bb4 A4 G4 F4 E4 | w D4", b: "w C3+E3+Bb3 | F2+Eb3+A3 | Bb2+D3+G3", changes: "C7 | F7 | Bb6", why: "סי ב־C7 ומי ב־F7. בכל אקורד אחד בלבד." },
      ],
    },
    {
      id: "write",
      title: "להשלים את הירידה",
      instructions: "הצליל הראשון והאחרון כתובים. מלאו את השמיניות שביניהם בצעדים.",
      items: [
        { kind: "write", key: "A7", prompt: "מ־3 עד 3. על כל פעמה צליל של האקורד.", open: ["s"], hints: { s: [0, 8] }, ...SW, sig: 2, s: "e C#5 B4 A4 G#4 G4 F#4 E4 D4 | w C#4", b: "w A2+G3+C#4 | A2+G3+C#4", changes: "A7 | .", want: [{ rule: "lands", tones: "1 3 5 7", voices: TOP }, { rule: "leap", max: 2, voices: TOP }, { rule: "still", voices: TOP }], why: "חצי הטון הוא סול♯, בין לה לסול." },
        { kind: "write", key: "D7", prompt: "מ־4 עד 3. בלי שום תוספת.", open: ["s"], hints: { s: [0, 8] }, ...SW, sig: 1, s: "e G5 F#5 E5 D5 C5 B4 A4 G4 | w F#4", b: "w D3+F#3+C4 | D3+F#3+C4", changes: "D7 | .", want: [{ rule: "inside", voices: TOP }, { rule: "leap", max: 2, voices: TOP }, { rule: "still", voices: TOP }], why: "שמונה צלילים של הסולם, והטרצה מגיעה בזמן." },
        { kind: "write", key: "E♭6", prompt: "אקורד הבית, מ־1 עד 1. על כל פעמה 1, ‏6, ‏5 או 3.", open: ["s"], hints: { s: [0, 8] }, ...SW, sig: -3, s: "e Eb5 D5 C5 B4 Bb4 Ab4 G4 F4 | w Eb4", b: "w Eb3+G3+C4 | Eb3+G3+C4", changes: "Eb6 | .", want: [{ rule: "lands", tones: "1 3 5 6", voices: TOP }, { rule: "leap", max: 2, voices: TOP }, { rule: "still", voices: TOP }], why: "חצי הטון הוא סי, בין דו לסי♭." },
      ],
    },
    {
      id: "hunt",
      title: "צליל שברח",
      instructions: "על כל פעמה צריך להיות צליל של האקורד. הקישו על פעמה שלא מסתדרת, או קבעו שהכול תקין.",
      items: [
        { kind: "hunt", key: "B♭7", prompt: "ירידה מהשורש, עם חצי טון אחד.", want: [{ rule: "lands", tones: "1 3 5 7", voices: TOP }], plant: "lands", ...SW, sig: -3, s: "e Bb5 A5 Ab5 G5 F5 Eb5 C5 D5 | w Bb4", b: "w Bb2+Ab3+D4 | Bb2+Ab3+D4", changes: "Bb7 | .", fix: { s: "e Bb5 A5 Ab5 G5 F5 Eb5 D5 C5 | w Bb4", b: "w Bb2+Ab3+D4 | Bb2+Ab3+D4" }, why: "דו ורה החליפו מקום. כל הצלילים נכונים, ורק הסדר מבלבל." },
        { kind: "hunt", key: "D♭7", prompt: "טריולה וירידה.", want: [{ rule: "lands", tones: "1 3 5 7", voices: TOP }], plant: null, ...SW, sig: -6, s: "3e Db4 F4 Ab4 e B4 Bb4 Ab4 Gb4 F4 Eb4 | w Db4", b: "w Db3+F3+B3 | Db3+F3+B3", changes: "Db7 | .", why: "מתחילים לרדת מהספטימה, ומספיקים להגיע לשורש בלי לעבור בין 1 ל־7." },
        { kind: "hunt", key: "F6", prompt: "אקורד הבית, מהשורש.", want: [{ rule: "lands", tones: "1 3 5 6", voices: TOP }], plant: "lands", ...SW, sig: -1, s: "e F5 E5 D5 C5 C#5 Bb4 A4 G4 | w F4", b: "w F2+A3+D4 | F2+A3+D4", changes: "F6 | .", fix: { s: "e F5 E5 D5 C#5 C5 Bb4 A4 G4 | w F4", b: "w F2+A3+D4 | F2+A3+D4" }, why: "דו♯ צריך לבוא לפני דו ולא אחריו, כדי שדו יהיה על הפעמה." },
      ],
    },
    {
      id: "free",
      title: "התיבה השנייה שלכם",
      instructions: "התיבה הראשונה כתובה. המשיכו את הקו.",
      items: [
        { kind: "write", key: "פה מז׳ור", prompt: "על כל פעמה 1, ‏3, ‏5 או 7 של C7. חצאי טונים רק בין הפעמות. הסוף: צליל של F6.", open: ["s"], hints: { s: [0, 1, 2, 3, 4, 5, 6, 7] }, ...SW, sig: -1, s: "e G4 Bb4 D5 F5 E5 D5 C5 B4 | Bb4 A4 G4 F4 E4 G4 Bb4 B4 | w C5", b: "w G2+F3+Bb3 | C3+E3+Bb3 | F2+D3+A3", changes: "Gm7 | C7 | F6", want: [{ rule: "lands", tones: "1 3 5 7", voices: TOP, cols: [8, 10, 12, 14] }, { rule: "lands", tones: "1 3 5 6", voices: TOP, cols: [16] }, { rule: "inside", pass: true, voices: TOP, cols: [8, 9, 10, 11, 12, 13, 14, 15, 16] }, { rule: "leap", max: 9, voices: TOP }, { rule: "still", voices: TOP }], why: "הקו לא חייב לרדת. גם עלייה בארפג׳ שומרת על האקורד בפעמות." },
      ],
    },
    {
      id: "open",
      title: "במחברת",
      instructions: "עם מטרונום על 2 ו־4.",
      items: [
        { kind: "open", prompt: "מכל צליל, בכל דומיננטה.", steps: ["בחרו דומיננטה אחת ליום.", "רדו ממנה מכל שבעת הצלילים, תיבה אחת, עם הכלל.", "בלי יד שמאל: האם שומעים את האקורד?", "קחו קו אחד שאתם אוהבים מהקלטה, וסמנו מה נופל על הפעמות."] },
      ],
    },
  ],
};
