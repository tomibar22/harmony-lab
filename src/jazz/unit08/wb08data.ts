import type { TcWorkbook } from "../../twentieth/workbook/tasks";

const C = { meter: [4, 4] as [number, number], bpm: 96 };
const SW = { meter: [4, 4] as [number, number], bpm: 120, swing: true as const, click: true as const, count: true as const };
const TOP = ["s" as const];
const SCALES = ["מוקטן", "טונים שלמים", "alt"];

export const JZ08: TcWorkbook = {
  unit: 8,
  title: "הסולם המוקטן וטונים שלמים",
  lede: "סולמות שחוזרים על עצמם: לשמוע, לבנות ולהזיז.",
  exercises: [
    {
      id: "ear",
      title: "איזה מהשלושה?",
      instructions: "דומיננטה וסולם מעליה. הקשיבו לגודל הצעדים.",
      items: [
        { kind: "ear", prompt: "מהו הסולם?", ...C, s: "e Bb4 B4 C#5 D5 E5 F5 G5 Ab5 | w G5", b: "w Bb2+Ab3+D4 | Bb2+Ab3+D4", options: SCALES, answer: 0, is: [{ rule: "all", tonic: "Bb", scale: "octatonic", voices: TOP }], why: "חצי, טון, חצי, טון. והוא נח על 13 טבעית." },
        { kind: "ear", prompt: "מהו הסולם?", ...C, s: "e F4 G4 A4 B4 C#5 D#5 F5 G5 | w A5", b: "w F2+Eb3+A3 | F2+Eb3+A3", options: SCALES, answer: 1, is: [{ rule: "all", tonic: "F", scale: "wholeTone", voices: TOP }], why: "אף חצי טון. כל הצעדים שווים." },
        { kind: "ear", prompt: "מהו הסולם?", ...C, s: "e D4 Eb4 F4 F#4 Ab4 Bb4 C5 D5 | w Bb4", b: "w D2+C3+F#3 | D2+C3+F#3", options: SCALES, answer: 2, is: [{ rule: "all", tonic: "D", scale: "altered", voices: TOP }], why: "מתחיל בחצי, טון, חצי, ואז עובר לטונים שלמים. נח על ♭13." },
      ],
    },
    {
      id: "family",
      title: "לאיזו משפחה?",
      instructions: "יש רק שלושה סולמות מוקטנים. הקישו על אקורד ובחרו את הסולם שלו.",
      items: [
        { kind: "label", key: "חמש דומיננטות", prompt: "חפשו את הדומיננטה הקרובה של דו, דו♯ או רה, במרחק טרצות קטנות.", ask: { given: ["של דו", "של רה", "של דו", "של דו♯", "של רה"] }, palette: ["של דו", "של דו♯", "של רה"], ...C, s: "w E4+G4+Bb4+Db5 | F#4+A4+C5+Eb5 | G4+Bb4+Db5+E5 | F4+Ab4+B4+D5 | F#4+A4+C5+D#5", b: "w C3 | D3 | Eb3 | G2 | B2", changes: "C7b9 | D7b9 | Eb7b9 | G7b9 | B7b9", why: "דו ומי♭ יחד. רה וסי יחד. סול שייך לדו♯, דרך סי♭." },
      ],
    },
    {
      id: "keys",
      title: "לבנות דומיננטה",
      instructions: "השורש אפור. הוסיפו לפי הסימן.",
      items: [
        { kind: "keys", key: "E7♭9", prompt: "הוסיפו 3, ‏5, ‏7 ו־♭9. איזה אקורד יצא מעל השורש?", given: "E3", range: ["C3", "A4"], want: [{ rule: "fits", to: "E7b9" }, { rule: "count", n: 5 }, { rule: "has", notes: "B" }], model: "E3 G#3 B3 D4 F4", why: "סול♯, סי, רה, פה: אקורד מוקטן מהטרצה." },
        { kind: "keys", key: "F7♯5", prompt: "הוסיפו 3, ‏♯5 ו־7.", given: "F3", range: ["C3", "A4"], flats: true, want: [{ rule: "fits", to: "F7#5" }, { rule: "count", n: 4 }], model: "F3 A3 C#4 Eb4", why: "לה, דו♯, מי♭. משולש מוגדל ומעליו ספטימה." },
        { kind: "keys", key: "C13♭9", prompt: "הוסיפו 3, ‏7, ‏♭9 ו־13.", given: "C3", range: ["C3", "C5"], flats: true, want: [{ rule: "fits", to: "C13b9" }, { rule: "count", n: 5 }], model: "C3 E3 Bb3 Db4 A4", why: "מי, סי♭, רה♭, לה. הצבע הזה קיים רק בסולם המוקטן." },
      ],
    },
    {
      id: "move",
      title: "להזיז את המוטיב",
      instructions: "ארבעת הצלילים הראשונים כתובים. המשיכו את הסקוונצה.",
      items: [
        { kind: "write", key: "רה מינור", prompt: "כל מוטיב טרצה קטנה מתחת לקודם. הצליל האחרון הוא הטרצה של Dm6.", open: ["s"], hints: { s: [0, 1, 2, 3] }, ...SW, sig: -1, s: "e C#5 E5 D#5 C5 Bb4 C#5 C5 A4 | G4 Bb4 A4 F#4 E4 G4 F#4 D#4 | w F4", b: "w A2+G3+C#4 | A2+G3+C#4 | D3+F3+B3", changes: "A7b9 | . | Dm6", want: [{ rule: "line", notes: "C# E D# C Bb C# C A G Bb A F# E G F# D# F", voices: TOP }, { rule: "leap", max: 3, voices: TOP }], why: "דו♯, סי♭, סול, מי: התחלות המוטיבים הן אקורד מוקטן, והוא A7♭9 בלי שורש." },
      ],
    },
    {
      id: "hunt",
      title: "צליל מבחוץ",
      instructions: "הקישו על מה שלא מתאים, או קבעו שהכול תקין.",
      items: [
        { kind: "hunt", key: "פה מז׳ור", prompt: "קו בסולם המוקטן, שתי תיבות.", want: [{ rule: "inside", voices: TOP }], plant: "inside", ...SW, sig: -1, s: "e E5 Eb5 Db5 C5 Bb4 A4 G4 F#4 | G4 A4 C5 D5 Eb5 Db5 C5 Bb4 | w A4", b: "w C3+E3+Bb3 | C3+E3+Bb3 | F2+E3+A3", changes: "C7b9 | . | Fmaj7", fix: { s: "e E5 Eb5 Db5 C5 Bb4 A4 G4 F#4 | G4 A4 C5 Db5 Eb5 Db5 C5 Bb4 | w A4", b: "w C3+E3+Bb3 | C3+E3+Bb3 | F2+E3+A3" }, why: "רה הוא 9 גדולה. בסולם המוקטן של דו יש רק ♭9 ו־♯9." },
        { kind: "hunt", key: "מי♭ מז׳ור", prompt: "קו בטונים שלמים.", want: [{ rule: "inside", voices: TOP }], plant: null, ...SW, sig: -3, s: "e D5 E5 F#5 E5 D5 C5 Bb4 Ab4 | w G4", b: "w Bb2+Ab3+D4 | Eb3+G3+D4", changes: "Bb7#5 | Ebmaj7", why: "סי♭, דו, רה, מי, פה♯, לה♭. שישה צלילים וכולם במרחק טון." },
        { kind: "hunt", key: "ארבעה בסים", prompt: "אקורד מוקטן אחד מעל ארבעה שורשים.", want: [{ rule: "fits" }], plant: "fits", ...C, s: "h E4+G4+Bb4+Db5 E4+G4+Bb4+Db5 | E4+G4+Bb4+Db5 E4+G4+Bb4+Db5", b: "h C3 Eb3 | F3 A2", changes: "C7b9 Eb7b9 | F#7b9 A7b9", fix: { s: "h E4+G4+Bb4+Db5 E4+G4+Bb4+Db5 | E4+G4+Bb4+Db5 E4+G4+Bb4+Db5", b: "h C3 Eb3 | F#3 A2" }, why: "השורשים עולים בטרצות קטנות: דו, מי♭, פה♯, לה. פה רגיל שובר את הסימטריה." },
      ],
    },
    {
      id: "free",
      title: "קו משלכם",
      instructions: "כתבו מנגינה בתוך הסולמות. כל קו שעומד בתנאים הוא נכון.",
      items: [
        { kind: "write", key: "סול מז׳ור", prompt: "D7♭9 במשך שתי תיבות. עברו גם על ♭9 וגם על ♯9, בלי לחזור על צליל ובלי קפיצה גדולה מקוורטה.", open: ["s"], hints: { s: [0] }, ...SW, sig: 1, s: "q F#4 A4 C5 Eb5 | F5 Eb5 C5 A4 | w B4", b: "w D3+F#3+C4 | D3+F#3+C4 | G2+F#3+B3", changes: "D7b9 | . | Gmaj7", want: [{ rule: "inside", voices: TOP }, { rule: "has", notes: "Eb F", voices: TOP, cols: [0, 1, 2, 3, 4, 5, 6, 7] }, { rule: "leap", max: 5, voices: TOP }, { rule: "still", voices: TOP }], why: "אם הסוף לא נשמע פתור, נסו להגיע לתיבה השלישית בחצי טון." },
      ],
    },
    {
      id: "open",
      title: "במחברת",
      instructions: "על הפסנתר.",
      items: [
        { kind: "open", prompt: "שלושה סולמות, שתים־עשרה דומיננטות.", steps: ["נגנו את שלושת הסולמות המוקטנים, מדו, מדו♯ ומרה.", "מעל כל אחד נגנו ביד שמאל את ארבע הדומיננטות שלו.", "המציאו מוטיב של שלושה צלילים והזיזו אותו בטרצות קטנות עד שהוא חוזר להתחלה.", "עכשיו אותו מוטיב בטונים שלמים. מה השתנה באופי?"] },
      ],
    },
  ],
};
