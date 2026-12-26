import type { TcWorkbook } from "../../twentieth/workbook/tasks";

const C = { meter: [4, 4] as [number, number], bpm: 100 };
const SW = { meter: [4, 4] as [number, number], bpm: 126, swing: true as const, click: true as const, count: true as const };
const TOP = ["s" as const];

export const JZ06: TcWorkbook = {
  unit: 6,
  title: "מודוס לכל אקורד",
  lede: "איזה סולם, איזה צליל, ואיפה לנוח.",
  exercises: [
    {
      id: "ear",
      title: "איזה מודוס?",
      instructions: "אקורד וסולם מעליו. הקשיבו לדרגה הרביעית ולשביעית.",
      items: [
        { kind: "ear", prompt: "אקורד מז׳ורי, וסולם מעליו. מהו?", ...C, s: "e F4 G4 A4 B4 C5 D5 E5 F5 | w E5", b: "w F2+A2+E3 | F2+A2+E3", options: ["לידי", "מז׳ור", "מיקסולידי"], answer: 0, is: [{ rule: "all", tonic: "F", scale: "lydian", voices: TOP }], why: "הדרגה הרביעית היא סי, ולא סי♭. היא לא מתנגשת בטרצה." },
        { kind: "ear", prompt: "אקורד מז׳ורי, וסולם מעליו. מהו?", ...C, sig: -2, s: "e C4 D4 Eb4 F4 G4 A4 Bb4 C5 | w D5", b: "w C3+Eb3+Bb3 | C3+Eb3+Bb3", options: ["דורי", "מינור טבעי", "פריגי"], answer: 0, is: [{ rule: "all", tonic: "C", scale: "dorian", voices: TOP }], why: "מינור עם סקסטה גדולה, לה." },
        { kind: "ear", prompt: "איפה הקו נח בסוף?", ...SW, sig: 1, s: "e D5 B4 A4 G4 F#4 G4 A4 B4 | w C5", b: "w G2+B2+F#3 | G2+B2+F#3", options: ["על צליל שמתנגש באקורד", "על הטרצה", "על 9"], answer: 0, is: [{ rule: "top", notes: "D B A G F# G A B C" }], why: "דו מעל Gmaj7. הוא שייך לסולם, אבל נמצא חצי טון מעל סי." },
      ],
    },
    {
      id: "tap",
      title: "צליל זר",
      instructions: "הקישו על כל צליל במנגינה שלא שייך לסולם של האקורד שמתחתיו.",
      items: [
        { kind: "tap", key: "פה מז׳ור", prompt: "ii–V–I. שני צלילים יצאו מהסולם.", find: { outside: true }, ...SW, sig: -1, s: "e G4 Bb4 D5 F5 E5 D5 C#5 Bb4 | A4 G4 F4 E4 F4 A4 C5 Eb5 | w D5", b: "h G2+F3+Bb3 C3+E3+Bb3 | w F2+E3+A3 | F2+E3+A3", changes: "Gm7 C7 | Fmaj7 | .", why: "דו♯ לא שייך ל־C7, ומי♭ לא שייך ל־Fmaj7. שניהם מעניינים, אבל הם באים ממקום אחר." },
        { kind: "tap", key: "צליל זהירות", prompt: "כאן כל הצלילים בסולם. הקישו על כל מי שהוא 11 של דומיננטה או של מז׳ור.", find: { member: ["11"] }, ...SW, sig: 2, s: "e A4 C#5 D5 E5 D5 C#5 B4 A4 | F#4 G4 A4 C#5 h E5", b: "w A2+G3+C#4 | D3+F#3+C#4", changes: "A7 | Dmaj7", why: "רה מעל A7, פעמיים, וסול מעל Dmaj7. כולם קצרים ובדרך, ולכן הקו נשמע טוב." },
      ],
    },
    {
      id: "label",
      title: "איזה מספר?",
      instructions: "הקישו על צליל במנגינה ובחרו מה הוא באקורד שלו.",
      items: [
        { kind: "label", key: "סי♭ מז׳ור", prompt: "תא אחד בשני אקורדים.", ask: { given: ["1", "9", "3", "5", "1", "9", "3", "5", "7", null] }, palette: ["1", "9", "3", "5", "7"], ...SW, sig: -2, s: "e C5 D5 Eb5 G5 F4 G4 A4 C5 | h A4 h -", b: "h C3+Eb3+Bb3 F2+Eb3+A3 | w Bb2+D3+F3", changes: "Cm7 F7 | Bbmaj7", why: "1–9–3–5 בכל אקורד, ובסוף 7 של סי♭." },
      ],
    },
    {
      id: "write",
      title: "להמשיך את התא",
      instructions: "התא הראשון כתוב. המשיכו אותו באקורדים הבאים.",
      items: [
        { kind: "write", key: "מי♭ מז׳ור", prompt: "1–9–3–5 על כל אקורד, תמיד בעלייה. בסוף נוחתים על הטרצה.", open: ["s"], hints: { s: [0, 1, 2, 3] }, ...SW, sig: -3, s: "e F4 G4 Ab4 C5 Bb4 C5 D5 F5 | Eb4 F4 G4 Bb4 h G4", b: "h F2+Eb3+Ab3 Bb2+D3+Ab3 | w Eb3+G3+D4", changes: "Fm7 Bb7 | Ebmaj7", want: [{ rule: "member", at: "high", voices: TOP, are: ["1", "9", "3", "5", "1", "9", "3", "5", "1", "9", "3", "5", "3"] }, { rule: "leap", max: 14, voices: TOP }], why: "סי♭, דו, רה, פה, ואז מי♭, פה, סול, סי♭." },
        { kind: "write", key: "רה מז׳ור", prompt: "5–3–9–1, תמיד בירידה. הצליל האחרון חופשי, בתוך הסולם.", open: ["s"], hints: { s: [0, 1, 2, 3] }, ...SW, sig: 2, s: "e B4 G4 F#4 E4 E5 C#5 B4 A4 | A4 F#4 E4 D4 h F#4", b: "h E3+G3+D4 A2+G3+C#4 | w D3+F#3+C#4", changes: "Em7 A7 | Dmaj7", want: [{ rule: "member", at: "high", voices: TOP, are: ["5", "3", "9", "1", "5", "3", "9", "1", "5", "3", "9", "1", null] }, { rule: "inside", voices: TOP }], why: "מי, דו♯, סי, לה. ואז לה, פה♯, מי, רה." },
      ],
    },
    {
      id: "hunt",
      title: "לא בסולם הזה",
      instructions: "כל צליל במנגינה צריך להיות בסולם של האקורד שלו. הקישו על מי שלא, או קבעו שהכול תקין.",
      items: [
        { kind: "hunt", key: "לה♭ מז׳ור", prompt: "ii–V–I.", want: [{ rule: "inside", voices: TOP }], plant: "inside", ...SW, sig: -4, s: "e Db5 F5 Eb5 Db5 C5 Bb4 A4 G4 | C5 Bb4 G4 Eb4 h C5", b: "h Bb2+Ab3+Db4 Eb3+G3+Db4 | w Ab2+G3+C4", changes: "Bbm7 Eb7 | Abmaj7", fix: { s: "e Db5 F5 Eb5 Db5 C5 Bb4 Ab4 G4 | C5 Bb4 G4 Eb4 h C5", b: "h Bb2+Ab3+Db4 Eb3+G3+Db4 | w Ab2+G3+C4" }, why: "בסולם של לה♭ מז׳ור יש לה♭. לה רגיל נשמע כאן כמו טעות של אצבע." },
        { kind: "hunt", key: "סול מז׳ור", prompt: "ii–V–I.", want: [{ rule: "inside", voices: TOP }], plant: null, ...SW, sig: 1, s: "e E5 C5 B4 A4 C5 D5 F#5 E5 | D5 B4 A4 G4 h F#4", b: "h A2+G3+C4 D3+F#3+C4 | w G2+F#3+B3", changes: "Am7 D7 | Gmaj7", why: "הכול בסול מז׳ור." },
        { kind: "hunt", key: "לידי", prompt: "שני אקורדי מז׳ור עם ♯11.", want: [{ rule: "inside", voices: TOP }], plant: "inside", ...SW, s: "e G4 A4 B4 C#5 D5 C#5 B4 A4 | F4 G4 A4 Bb4 C5 A4 G4 E4", b: "w G2+F#3+B3 | F2+E3+A3", changes: "Gmaj7#11 | Fmaj7#11", fix: { s: "e G4 A4 B4 C#5 D5 C#5 B4 A4 | F4 G4 A4 B4 C5 A4 G4 E4", b: "w G2+F#3+B3 | F2+E3+A3" }, why: "♯11 של פה היא סי. סי♭ מחזיר אותנו למז׳ור הרגיל." },
      ],
    },
    {
      id: "free",
      title: "קו משלכם",
      instructions: "כתבו מנגינה בתוך הסולמות. כל קו שעומד בתנאים הוא נכון.",
      items: [
        { kind: "write", key: "פה מז׳ור", prompt: "על הפעמה הראשונה של כל אקורד שימו צליל של האקורד: 1, ‏3, ‏5 או 7. בלי קפיצה גדולה מסקסטה, ובלי לחזור על צליל.", open: ["s"], ...SW, sig: -1, s: "q Bb4 C5 D5 Bb4 | G4 A4 Bb4 G4 | A4 G4 F4 G4 | w A4", b: "w G2+F3+Bb3 | C3+E3+Bb3 | F2+E3+A3 | F2+E3+A3", changes: "Gm7 | C7 | Fmaj7 | .", want: [{ rule: "inside", voices: TOP }, { rule: "lands", tones: "1 3 5 7", beats: [1], voices: TOP }, { rule: "leap", max: 9, voices: TOP }, { rule: "still", voices: TOP }], why: "זו רק דוגמה אחת. נגנו את שלכם פעמיים, ושנו את מה שלא מדבר אליכם." },
      ],
    },
    {
      id: "open",
      title: "במחברת",
      instructions: "עשר דקות.",
      items: [
        { kind: "open", prompt: "שלושה צלילים בלבד.", steps: ["יד שמאל: Dm7, ‏G7, ‏Cmaj7, ‏Cmaj7, תיבה לכל אקורד.", "בחרו שלושה צלילים מהסולם, ואלתרו רק איתם במשך ארבעה סיבובים.", "הוסיפו צליל רביעי. כמה סיבובים עוברים עד שנמאס?", "בסיבוב האחרון השתיקו את כל התיבה השלישית."] },
      ],
    },
  ],
};
