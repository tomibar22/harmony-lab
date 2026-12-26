import type { TcWorkbook } from "../../twentieth/workbook/tasks";

const C = { meter: [4, 4] as [number, number], bpm: 80 };
const SW = { meter: [4, 4] as [number, number], bpm: 120, swing: true as const, click: true as const, count: true as const };
const TOP = ["s" as const];

export const JZ10: TcWorkbook = {
  unit: 10,
  title: "קוורטות ופנטטוניות",
  lede: "מגדלים, תנועה מקבילה, וחמישה צלילים שמספיקים.",
  exercises: [
    {
      id: "ear",
      title: "לשמוע את המבנה",
      instructions: "הקשיבו פעמיים לפני שאתם עונים.",
      items: [
        { kind: "ear", prompt: "ממה בנוי האקורד ביד ימין?", ...C, s: "h E4+A4+D5 E4+A4+D5", b: "w F2+C3", options: ["קוורטות", "טרצות", "סקונדות"], answer: 0, is: [{ rule: "chords", are: ["PP"], voices: TOP }], why: "מי, לה, רה. פתוח, בלי צבע מז'ורי או מינורי." },
        { kind: "ear", prompt: "איך זזים האקורדים?", ...C, s: "q D4+G4+C5 Eb4+Ab4+Db5 E4+A4+D5 Eb4+Ab4+Db5 | w D4+G4+C5", b: "w G2+D3 | G2+D3", options: ["בחצאי טונים, צורה קבועה", "בתוך הסולם", "בקפיצות של קוורטה"], answer: 0, is: [{ rule: "parallel", voices: TOP }], why: "הצורה לא משתנה, והיא זזה חצי טון בכל פעם. באמצע היא מחוץ לסולם." },
        { kind: "ear", prompt: "באיזו תיבה הקו יוצא החוצה?", ...SW, sig: -1, s: "e G4 Bb4 C5 D5 F5 D5 C5 Bb4 | C5 D5 F5 D5 C5 Bb4 G4 F4 | Ab4 B4 C#5 D#5 F#5 D#5 C#5 B4 | Bb4 C5 D5 F5 h G5", b: "w G2+F3+Bb3 | G2+F3+Bb3 | G2+F3+Bb3 | G2+F3+Bb3", options: ["בשנייה", "בשלישית", "ברביעית"], answer: 1, is: [{ rule: "scale", tonic: "G", scale: "minorPentatonic", voices: TOP, cols: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 24, 25, 26, 27, 28] }, { rule: "scale", tonic: "Ab", scale: "minorPentatonic", voices: TOP, cols: [16, 17, 18, 19, 20, 21, 22, 23] }], why: "התיבה השלישית כולה חצי טון גבוה יותר, ובתיבה הרביעית הקו חוזר הביתה." },
      ],
    },
    {
      id: "keys",
      title: "להשלים מגדל",
      instructions: "הצליל הנמוך אפור. בנו מעליו.",
      items: [
        { kind: "keys", key: "Em11", prompt: "שלוש קוורטות ומעליהן טרצה גדולה.", given: "E3", range: ["C3", "C5"], want: [{ rule: "stack", semis: [5, 5, 5, 4] }], model: "E3 A3 D4 G4 B4", why: "כל הצלילים לבנים, וכולם שייכים ל־Em11." },
        { kind: "keys", key: "Cm11", prompt: "אותה צורה מדו.", given: "C3", range: ["C3", "C5"], flats: true, want: [{ rule: "stack", semis: [5, 5, 5, 4] }], model: "C3 F3 Bb3 Eb4 G4", why: "דו, פה, סי♭, מי♭, סול." },
        { kind: "keys", key: "B♭6/9", prompt: "בלי שורש: 3, ‏6 ו־9, בקוורטות.", given: "D3", range: ["C3", "C5"], flats: true, want: [{ rule: "stack", semis: [5, 5] }, { rule: "fits", to: "Bb69" }], model: "D3 G3 C4", why: "רה, סול, דו." },
      ],
    },
    {
      id: "plane",
      title: "מנגינה שגוררת אקורדים",
      instructions: "המנגינה כתובה. הוסיפו שני קולות שזזים איתה במקביל.",
      items: [
        { kind: "write", key: "דו דורי", prompt: "קוורטה מתחת למנגינה, ועוד קוורטה מתחתיה. האקורד הראשון כתוב.", open: ["a", "t"], hints: { a: [0], t: [0] }, ...SW, sig: -2, s: "q G4 F4 Eb4 F4 | G4 Bb4 h G4", a: "q D4 C4 Bb3 C4 | D4 F4 h D4", t: "q A3 G3 F3 G3 | A3 C4 h A3", b: "w C2+G2 | C2+G2", changes: "Cm7 | .", want: [{ rule: "planing", tonic: "C", scale: "dorian", voices: ["s", "a", "t"] }], why: "כל האקורדים יצאו שתי קוורטות זכות, כי המנגינה נמנעה מהמקום של הטריטון." },
      ],
    },
    {
      id: "tap",
      title: "מי בחוץ?",
      instructions: "הקישו על כל צליל במנגינה שלא שייך לסולם של האקורד.",
      items: [
        { kind: "tap", key: "פה דורי", prompt: "הקו מחליק החוצה וחוזר.", find: { outside: true }, ...SW, sig: -3, s: "e F4 Ab4 Bb4 C5 Eb5 C5 Bb4 Ab4 | A4 B4 C#5 E5 D5 C5 Bb4 Ab4 | w F4", b: "w F2+Eb3+Ab3 | F2+Eb3+Ab3 | F2+Eb3+Ab3", changes: "Fm7 | . | .", why: "לה, סי, דו♯, מי: פנטטוני של פה♯ מינור, חצי טון מעל הבית. רה כבר בפנים." },
      ],
    },
    {
      id: "choose",
      title: "איזה פנטטוני?",
      instructions: "בחרו את הפנטטוני המז'ורי שמתאים.",
      items: [
        { kind: "quiz", key: "לה♭ מז'ור", prompt: "אחד לכל B♭m7–E♭7–A♭maj7.", options: ["של מי♭", "של לה♭", "של סי♭"], answer: 0, why: "הדרגה החמישית: מי♭, פה, סול, סי♭, דו. בלי לה♭ ובלי רה♭." },
        { kind: "quiz", key: "Dm7", prompt: "איזה מהם הוא גם רה מינור פנטטוני?", options: ["של פה", "של רה", "של דו"], answer: 0, why: "פה, סול, לה, דו, רה. אותם חמישה צלילים." },
        { kind: "quiz", key: "B♭maj7♯11", prompt: "איזה מהם מביא את ♯11?", options: ["של דו", "של פה", "של סי♭"], answer: 0, why: "דו, רה, מי, סול, לה. מי הוא ♯11 של סי♭." },
      ],
    },
    {
      id: "hunt",
      title: "משהו זז לבד",
      instructions: "הקישו על מה ששובר את הרעיון, או קבעו שהכול תקין.",
      items: [
        { kind: "hunt", key: "מגדלים", prompt: "כל אקורד ביד ימין צריך להיות שתי קוורטות זכות.", want: [{ rule: "chords", are: ["PP"], voices: TOP }], plant: "chords", ...C, s: "h E4+A4+D5 D4+G4+C5 | C4+F4+B4 B3+E4+A4", b: "w A2 | A2", fix: { s: "h E4+A4+D5 D4+G4+C5 | C4+F4+Bb4 B3+E4+A4", b: "w A2 | A2" }, why: "בין פה לסי יש טריטון. סי♭ מחזיר את הקוורטה הזכה." },
        { kind: "hunt", key: "סול מז'ור", prompt: "קו אחד בפנטטוני של רה, מעל כל המהלך.", want: [{ rule: "scale", tonic: "D", scale: "pentatonic", voices: TOP }], plant: "scale", ...SW, sig: 1, s: "e E5 D5 B4 A4 F#4 A4 B4 D5 | E5 F#5 E5 C5 B4 A4 F#4 A4 | w B4", b: "w A2+G3+C4 | D3+F#3+C4 | G2+F#3+B3", changes: "Am7 | D7 | Gmaj7", fix: { s: "e E5 D5 B4 A4 F#4 A4 B4 D5 | E5 F#5 E5 D5 B4 A4 F#4 A4 | w B4", b: "w A2+G3+C4 | D3+F#3+C4 | G2+F#3+B3" }, why: "דו שייך לאקורד, אבל לא לפנטטוני של רה." },
        { kind: "hunt", key: "סי♭ מז'ור", prompt: "קו בפנטטוני של פה.", want: [{ rule: "scale", tonic: "F", scale: "pentatonic", voices: TOP }], plant: null, ...SW, sig: -2, s: "e F4 G4 A4 C5 D5 C5 A4 G4 | A4 C5 D5 F5 G5 F5 D5 C5 | w A4", b: "w C3+Eb3+Bb3 | F2+Eb3+A3 | Bb2+D3+A3", changes: "Cm7 | F7 | Bbmaj7", why: "פה, סול, לה, דו, רה, ולא יותר." },
      ],
    },
    {
      id: "free",
      title: "חמישה צלילים",
      instructions: "כתבו קו על כל המהלך, בפנטטוני אחד.",
      items: [
        { kind: "write", key: "מי♭ מז'ור", prompt: "רק הפנטטוני של סי♭: סי♭, דו, רה, פה, סול. בלי לחזור על צליל.", open: ["s"], ...SW, sig: -3, s: "q D5 F5 G5 F5 | D5 C5 Bb4 C5 | w D5", b: "w F2+Eb3+Ab3 | Bb2+D3+Ab3 | Eb3+G3+D4", changes: "Fm7 | Bb7 | Ebmaj7", want: [{ rule: "scale", tonic: "Bb", scale: "pentatonic", voices: TOP }, { rule: "leap", max: 9, voices: TOP }, { rule: "still", voices: TOP }], why: "נסו גם גרסה שמתחילה בקפיצה. בפנטטוני קפיצות נשמעות טבעיות." },
      ],
    },
    {
      id: "open",
      title: "במחברת",
      instructions: "על הפסנתר.",
      items: [
        { kind: "open", prompt: "לחזור הביתה.", steps: ["יד שמאל: קווינטה נמוכה על רה, פעם בשתי תיבות.", "יד ימין: אקורד של שתי קוורטות, רק בקלידים הלבנים, ארבע דקות.", "עכשיו צאו פעם אחת בחצי טון וחזרו. אחר כך בטרצה קטנה.", "רשמו איזו יציאה עבדה, ואיפה בתיבה היא הייתה."] },
      ],
    },
  ],
};
