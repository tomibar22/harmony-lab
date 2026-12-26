import type { TcWorkbook } from "../../twentieth/workbook/tasks";

const M = { meter: [4, 4] as [number, number], bpm: 66 };

export const JZ03: TcWorkbook = {
  unit: 3,
  title: "sus ופריגי",
  lede: "אקורדים בלי טרצה: לשמוע, לבנות, ולבחור להם בס.",
  exercises: [
    {
      id: "ear",
      title: "נפתר או מרחף?",
      instructions: "נגנו כמה פעמים שצריך.",
      items: [
        { kind: "ear", prompt: "האם הקוורטה יורדת לטרצה?", ...M, s: "h Eb4+Bb4+D5 Eb4+A4+D5 | w D4+A4+C5", b: "h F2 F2 | w Bb2", options: ["כן, לפני הסיום", "לא, היא מדלגת עליה", "אין כאן sus"], answer: 0, is: [{ rule: "fits", to: "F7sus F13 Bbmaj9" }], why: "סי♭ יורד ללה בזמן שהבס מחזיק את פה." },
        { kind: "ear", prompt: "האם הקוורטה יורדת לטרצה?", ...M, s: "w C5+E5+G5 | Bb4+D5+F5 | C5+E5+G5", b: "w D3 | C3 | D3", options: ["כל האקורדים מרחפים", "האמצעי נפתר", "כולם דומיננטות רגילות"], answer: 0, is: [{ rule: "fits", to: "D7sus C7sus D7sus" }], why: "שלושה אקורדי sus. בכל אחד משולש טון מתחת לבס." },
        { kind: "ear", prompt: "איזה אקורד זה?", ...M, s: "w Bb4+D5+E5+A5", b: "w A2", options: ["sus♭9", "7sus", "m7"], answer: 0, is: [{ rule: "fits", to: "Asusb9" }], why: "סי♭ מעל לה: חצי טון מעל השורש. זה הגוון הפריגי." },
      ],
    },
    {
      id: "sort",
      title: "איזה סוג?",
      instructions: "כל האקורדים הם משולש מעל בס. הקישו ובחרו.",
      items: [
        { kind: "label", key: "משולש סול", prompt: "אותו משולש, ארבעה בסים.", ask: "sort", palette: ["7sus", "sus♭9", "m7", "maj7♯5"], ...M, s: "w G4+B4+D5 | G4+B4+D5 | G4+B4+D5 | G4+B4+D5", b: "w A2 | F#2 | E3 | Eb3", changes: "A7sus | F#susb9 | Em7 | Ebmaj7#5", why: "לה הוא טון מעל המשולש. פה♯ חצי טון מתחתיו. מי טרצה קטנה מתחתיו, ומי♭ טרצה גדולה." },
        { kind: "label", key: "משולשים שונים", prompt: "הפעם גם המשולש מתחלף.", ask: "sort", palette: ["7sus", "sus♭9", "m7"], ...M, s: "w Ab4+C5+Eb5 | A4+D5+F#5 | Bb4+Eb5+G5 | G4+C5+E5 | A4+C5+F5", b: "w Bb2 | E3 | D3 | A2 | E3", changes: "Bb7sus | E7sus | Dsusb9 | Am7 | Esusb9", why: "מוצאים את שורש המשולש, ומודדים ממנו אל הבס: טון למעלה, חצי טון למטה או טרצה קטנה למטה." },
      ],
    },
    {
      id: "keys",
      title: "לבנות מסימן",
      instructions: "השורש אפור. הוסיפו שלושה צלילים.",
      items: [
        { kind: "keys", key: "E♭7sus", prompt: "בנו E♭7sus.", given: "Eb3", range: ["D3", "A4"], flats: true, want: [{ rule: "fits", to: "Eb7sus" }, { rule: "count", n: 4 }], model: "Eb3 Ab3 Db4 F4", why: "רה♭, פה, לה♭: משולש טון מתחת למי♭." },
        { kind: "keys", key: "A7sus", prompt: "בנו A7sus.", given: "A3", range: ["A3", "D5"], want: [{ rule: "fits", to: "A7sus" }, { rule: "count", n: 4 }], model: "A3 D4 G4 B4", why: "משולש סול מז׳ור מעל לה." },
        { kind: "keys", key: "Bsus♭9", prompt: "בנו Bsus♭9.", given: "B3", range: ["B3", "E5"], want: [{ rule: "fits", to: "Bsusb9" }, { rule: "count", n: 4 }], model: "B3 E4 G4 C5", why: "משולש דו מז׳ור מעל סי, חצי טון מתחת לשורש שלו." },
      ],
    },
    {
      id: "write",
      title: "לכתוב בס",
      instructions: "יד ימין מנגנת משולשים. כתבו בס שהופך כל אחד מהם למה שכתוב מעליו.",
      items: [
        { kind: "write", key: "sus בלבד", prompt: "כל האקורדים הם sus. השתמשו במשולש כדי למצוא את הבס.", open: ["b"], ...M, s: "h Bb4+D5+F5 Ab4+C5+Eb5 | A4+C#5+E5 A4+D5+F#5 | w G4+C5+E5", b: "h C3 Bb2 | B2 E3 | w D3", words: ["sus", "sus", "sus", "sus", "sus"], want: [{ rule: "fits", to: "C7sus Bb7sus B7sus E7sus D7sus" }, { rule: "low", min: 7 }], why: "הבס תמיד טון מעל שורש המשולש." },
        { kind: "write", key: "sus ופריגי", prompt: "כאן הסוג מתחלף. 7sus הוא טון מעל המשולש, ו־sus♭9 חצי טון מתחתיו.", open: ["b"], ...M, s: "h G4+B4+D5 F4+A4+C5 | Eb4+G4+Bb4 F4+Bb4+D5 | w E4+A4+C#5", b: "h A2 E3 | F2 A2 | w B2", words: ["7sus", "sus♭9", "7sus", "sus♭9", "7sus"], want: [{ rule: "fits", to: "A7sus Esusb9 F7sus Asusb9 B7sus" }], why: "לה, מי, פה, לה, סי." },
      ],
    },
    {
      id: "hunt",
      title: "הטרצה שחזרה",
      instructions: "כל האקורדים כאן אמורים להיות sus. הקישו על מי שלא, או קבעו שהכול תקין.",
      items: [
        { kind: "hunt", key: "יורדים", prompt: "ארבעה אקורדי sus.", want: [{ rule: "fits" }], plant: "fits", ...M, s: "h G4+C5+E5 F4+Bb4+D5 | F4+A4+Eb5 F4+Ab4+Db5", b: "h D3 C3 | F2 Eb3", changes: "D7sus C7sus | F7sus Eb7sus", fix: { s: "h G4+C5+E5 F4+Bb4+D5 | Eb4+G4+Bb4 F4+Ab4+Db5", b: "h D3 C3 | F2 Eb3" }, why: "באקורד השלישי יש לה, הטרצה של פה. זה F7 רגיל." },
        { kind: "hunt", key: "עולים", prompt: "ארבעה אקורדי sus.", want: [{ rule: "fits" }], plant: null, ...M, s: "h F4+A4+C5 G4+Bb4+Eb5 | Bb4+Db5+Gb5 Ab4+C5+Eb5", b: "h G2 F2 | Ab2 Bb2", changes: "G7sus F7sus | Ab7sus Bb7sus", why: "המשולשים הם פה, מי♭, סול♭ ולה♭. כל אחד טון מתחת לבס שלו." },
      ],
    },
    {
      id: "open",
      title: "במחברת",
      instructions: "אלתור קטן.",
      items: [
        { kind: "open", prompt: "שמונה תיבות בלי פתרון.", steps: ["בחרו ארבעה אקורדי sus בלי קשר ביניהם. שתי תיבות לכל אחד.", "ביד שמאל רק הבס, ביד ימין המשולש.", "שירו מעל זה מנגינה ארוכה, עם מעט צלילים.", "בסיבוב האחרון הורידו את הקוורטה לטרצה באקורד האחרון, והקשיבו להבדל."] },
      ],
    },
  ],
};
