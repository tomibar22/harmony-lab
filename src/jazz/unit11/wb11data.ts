import type { TcWorkbook } from "../../twentieth/workbook/tasks";

const C = { meter: [4, 4] as [number, number], bpm: 72 };
const SW = { meter: [4, 4] as [number, number], bpm: 120, swing: true as const, click: true as const, count: true as const };
const TOP = ["s" as const];
const TWO = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15];

export const JZ11: TcWorkbook = {
  unit: 11,
  title: "סולם אחד לשני אקורדים",
  lede: "פחות סולמות, יותר תנועה.",
  exercises: [
    {
      id: "ear",
      title: "מה עושים עם הסולם?",
      instructions: "הקשיבו איך הקו בנוי.",
      items: [
        { kind: "ear", prompt: "הסולם של E♭7. באיזה תרגיל הוא מנוגן?", ...SW, sig: -4, s: "3e Eb4 G4 Bb4 F4 Ab4 C5 G4 Bb4 Db5 Ab4 C5 Eb5 | w Db5", b: "w Eb3+G3+Db4 | Eb3+G3+Db4", changes: "Eb7 | .", options: ["במשולשים", "בטרצות", "בצעדים"], answer: 0, is: [{ rule: "inside", voices: TOP }], why: "שלושה צלילים בכל פעמה, ובכל פעם מתחילים דרגה אחת גבוה יותר." },
        { kind: "ear", prompt: "אקורד מוקטן, וקול אחד יורד. איזה קול?", ...C, s: "h C4+Eb4+Gb4+A4 C4+Eb4+F4+A4", options: ["השני מלמעלה", "העליון", "התחתון"], answer: 0, is: [{ rule: "fits", to: "Cdim7 F7" }], why: "סול♭ ירד לפה, ופה הוא השורש החדש: F7." },
        { kind: "ear", prompt: "קו שיורד עד הטרצה של הדומיננטה. לאן הוא נפתר?", ...SW, sig: -1, s: "e E5 G5 Bb5 A5 G5 F5 E5 D5 | C#5 E5 G5 Bb5 A5 G5 F5 E5 | w F5", b: "w E3+G3+D4 | A2+G3+C#4 | D3+F3+B3", options: ["למינור", "למז'ור", "הוא לא נפתר"], answer: 0, is: [{ rule: "scale", tonic: "C", scale: "mixolydian", voices: TOP, cols: [0, 1, 2, 3, 4, 5, 6, 7] }], why: "הקו בא מהסולם של C7, האחות של A7, ונוחת על פה, הטרצה של רה מינור." },
      ],
    },
    {
      id: "cover",
      title: "איזה סולם מכסה?",
      instructions: "לכל שני אקורדים מתאים סולם דומיננטה אחד. הקישו על אקורד ובחרו.",
      items: [
        { kind: "label", key: "שלושה זוגות", prompt: "כל תיבה היא ii–V.", ask: { given: ["D7", "D7", "B♭7", "B♭7", "F♯7", "F♯7"] }, palette: ["D7", "A7", "F7", "B♭7", "C♯7", "F♯7"], ...C, s: "h C4+E4+G4 C4+F#4+A4 | Eb4+Ab4+C5 D4+Ab4+Bb4 | E4+G#4+B4 E4+A#4+C#5", b: "h A2 D3 | F2 Bb2 | C#3 F#2", changes: "Am7 D7 | Fm7 Bb7 | C#m7 F#7", why: "תמיד הסולם של ה־V." },
        { kind: "label", key: "חמש דומיננטות", prompt: "ועכשיו: מאיזה אקורד מוקטן יצאה כל דומיננטה?", ask: { given: ["C♯°7", "C°7", "B°7", "C°7", "C♯°7"] }, palette: ["B°7", "C°7", "C♯°7"], ...C, s: "w Db4+Eb4+G4+Bb4 | C4+D4+F#4+A4 | D4+E4+G#4+B4 | C4+Eb4+Gb4+Ab4 | C#4+E4+G4+A4", b: "w Eb3 | D3 | E3 | Ab2 | A2", changes: "Eb7 | D7 | E7 | Ab7 | A7", why: "העלו את השורש בחצי טון, ותקבלו את המוקטן." },
      ],
    },
    {
      id: "keys",
      title: "צליל אחד יורד",
      instructions: "שלושה צלילים של אקורד מוקטן נשארו במקומם. הוסיפו את הרביעי, חצי טון מתחת למקומו הקודם.",
      items: [
        { kind: "keys", key: "D7", prompt: "מתוך C°7.", given: "C4 F#4 A4", range: ["B3", "C5"], want: [{ rule: "fits", to: "D7" }, { rule: "count", n: 4 }], model: "C4 D4 F#4 A4", why: "מי♭ ירד לרה." },
        { kind: "keys", key: "B♭7", prompt: "מתוך B°7.", given: "D4 F4 Ab4", range: ["A3", "C5"], flats: true, want: [{ rule: "fits", to: "Bb7" }, { rule: "count", n: 4 }, { rule: "has", notes: "Bb" }], model: "Bb3 D4 F4 Ab4", why: "סי ירד לסי♭." },
        { kind: "keys", key: "G♭7", prompt: "מתוך C♯°7. כאן השמות משתנים בדרך, והקלידים לא.", given: "Db4 E4 Bb4", range: ["B3", "C5"], flats: true, want: [{ rule: "fits", to: "Gb7" }, { rule: "count", n: 4 }, { rule: "has", notes: "Gb" }], model: "Db4 E4 Gb4 Bb4", why: "סול ירד לסול♭. מי הוא כאן פה♭, הספטימה." },
      ],
    },
    {
      id: "pattern",
      title: "להמשיך את התרגיל",
      instructions: "ארבעת הצלילים הראשונים כתובים. המשיכו בטרצות עד הספטימה.",
      items: [
        { kind: "write", key: "A7", prompt: "כל צליל של הסולם, ומעליו הטרצה שלו. הצליל האחרון הוא הספטימה.", open: ["s"], hints: { s: [0, 1, 2, 3] }, ...SW, sig: 2, s: "e A4 C#5 B4 D5 C#5 E5 D5 F#5 | E5 G5 F#5 A5 h G5", b: "w A2+G3+C#4 | A2+G3+C#4", changes: "A7 | .", want: [{ rule: "line", notes: "A C# B D C# E D F# E G F# A G", voices: TOP }, { rule: "leap", max: 4, voices: TOP }], why: "סול טבעי: זה סולם של דומיננטה, לא לה מז'ור." },
      ],
    },
    {
      id: "hunt",
      title: "מי לא מהסולם?",
      instructions: "כל הקו צריך להיות בסולם דומיננטה אחד. הקישו על צליל זר, או קבעו שהכול תקין.",
      items: [
        { kind: "hunt", key: "Fm7–B♭7", prompt: "הסולם של B♭7.", want: [{ rule: "scale", tonic: "Bb", scale: "mixolydian", voices: TOP, cols: TWO }], plant: "scale", ...SW, sig: -3, s: "e F4 Ab4 C5 Eb5 D5 C5 Bb4 A4 | G4 Bb4 D5 F5 Eb5 D5 C5 Ab4 | w G4", b: "w F2+Eb3+Ab3 | Bb2+Ab3+D4 | Eb3+G3+D4", changes: "Fm7 | Bb7 | Ebmaj7", fix: { s: "e F4 Ab4 C5 Eb5 D5 C5 Bb4 Ab4 | G4 Bb4 D5 F5 Eb5 D5 C5 Ab4 | w G4", b: "w F2+Eb3+Ab3 | Bb2+Ab3+D4 | Eb3+G3+D4" }, why: "הספטימה של סי♭ היא לה♭. לה טבעי הופך את הסולם לסי♭ מז'ור, והמתח נעלם." },
        { kind: "hunt", key: "F♯m7–B7", prompt: "הסולם של B7.", want: [{ rule: "scale", tonic: "B", scale: "mixolydian", voices: TOP, cols: TWO }], plant: null, ...SW, sig: 4, s: "e A4 C#5 E5 G#5 F#5 E5 D#5 C#5 | B4 D#5 F#5 A5 G#5 F#5 E5 D#5 | w E5", b: "w F#2+E3+A3 | B2+A3+D#4 | E3+G#3+D#4", changes: "F#m7 | B7 | Emaj7", why: "סי, דו♯, רה♯, מי, פה♯, סול♯, לה." },
        { kind: "hunt", key: "Cm7♭5–F7", prompt: "התיבה הראשונה בסולם של A♭7, עד שמגיעים ללה, הטרצה של F7.", want: [{ rule: "scale", tonic: "Ab", scale: "mixolydian", voices: TOP, cols: [0, 1, 2, 3, 4, 5, 6, 7] }], plant: "scale", ...SW, sig: -5, s: "e C5 Eb5 Gb5 F5 Eb5 D5 C5 Bb4 | A4 C5 Eb5 Gb5 F5 Eb5 Db5 C5 | w Db5", b: "w C3+Gb3+Bb3 | F2+Eb3+A3 | Bb2+Db3+G3", changes: "Cm7b5 | F7b9 | Bbm6", fix: { s: "e C5 Eb5 Gb5 F5 Eb5 Db5 C5 Bb4 | A4 C5 Eb5 Gb5 F5 Eb5 Db5 C5 | w Db5", b: "w C3+Gb3+Bb3 | F2+Eb3+A3 | Bb2+Db3+G3" }, why: "ב־A♭7 יש רה♭." },
      ],
    },
    {
      id: "free",
      title: "קו משלכם",
      instructions: "סולם אחד לשתי תיבות, ונחיתה על צליל של האקורד האחרון.",
      items: [
        { kind: "write", key: "סי♭ מז'ור", prompt: "הסולם של F7 על שתי התיבות. נחתו על 1, ‏3 או 5 של B♭maj7. בלי לחזור על צליל, ובלי קפיצה גדולה מקווינטה.", open: ["s"], ...SW, sig: -2, s: "q Eb5 D5 C5 Bb4 | A4 C5 Eb5 C5 | w D5", b: "w C3+Eb3+Bb3 | F2+Eb3+A3 | Bb2+D3+A3", changes: "Cm7 | F7 | Bbmaj7", want: [{ rule: "scale", tonic: "F", scale: "mixolydian", voices: TOP, cols: [0, 1, 2, 3, 4, 5, 6, 7] }, { rule: "lands", tones: "1 3 5", beats: [1], voices: TOP, cols: [8] }, { rule: "leap", max: 7, voices: TOP }, { rule: "still", voices: TOP }], why: "נסו לנגן את הקו שלכם גם בלי יד שמאל. אם שומעים לאן הוא הולך, הוא טוב." },
      ],
    },
    {
      id: "open",
      title: "במחברת",
      instructions: "על הפסנתר.",
      items: [
        { kind: "open", prompt: "שתים־עשרה דומיננטות.", steps: ["נגנו כל סולם דומיננטה מהשורש עד הספטימה ובחזרה.", "אותם סולמות בטרצות, ואחר כך במשולשים.", "קחו שיר עם הרבה ii–V, ומחקו מהדף את כל ה־ii.", "אלתרו עליו כשרק הדומיננטות כתובות. מה נעשה קל יותר?"] },
      ],
    },
  ],
};
