import type { TcWorkbook } from "../workbook/tasks";

export const TC12: TcWorkbook = {
  unit: 12,
  title: "אקורדים מעורבים ומראה",
  lede: "סימטריה היא משחק מדויק. כאן מתאמנים בו עם האוזן ועם הידיים.",
  exercises: [
    {
      id: "ear",
      title: "הפוך או לא",
      instructions: "הקשיבו קודם לכיוון של כל יד, ואז לגודל הצעדים.",
      items: [
        { kind: "ear", prompt: "איך זזים שני הקולות?", meter: [4, 4], s: "q E4 F4 A4 C5 | w B4", b: "q C4 B3 G3 E3 | w F3", bpm: 84, options: ["זה מול זה", "יחד", "רק אחד זז"], answer: 0, is: [{ rule: "mirror", axis: "D4" }], why: "מראה סביב רה. כל צעד שווה בגודלו והפוך בכיוונו." },
        { kind: "ear", prompt: "משולש מז'ורי עולה, ואז המראה שלו יורדת. איזה משולש קיבלנו?", meter: [4, 4], s: "q D4 F#4 A4 - | q D4 Bb3 G3 -", bpm: 96, options: ["מינורי", "מז'ורי", "מוקטן"], answer: 0, is: [{ rule: "has", notes: "D F# A Bb G" }], why: "רה–סי♭–סול: סול מינור. אותם מרווחים, מלמעלה למטה." },
        { kind: "ear", prompt: "ממה בנוי האקורד?", s: "w G4+C5+F5 G4+Ab4+D5", bpm: 60, options: ["הראשון שווה, השני מעורב", "הראשון מעורב, השני שווה"], answer: 0, is: [{ rule: "chords", are: ["PP"], cols: [0] }, { rule: "chords", are: ["both"], cols: [1] }], why: "שתי קוורטות זכות, ואחריהן חצי טון וטריטון." },
      ],
    },
    {
      id: "label",
      title: "מה מולו",
      instructions: "הקישו על צליל ובחרו את הצליל שנמצא מולו, מהצד השני של הציר.",
      items: [
        { kind: "label", key: "ציר רה", prompt: "הציר הוא רה.", ask: { mirror: "D4" }, palette: ["לה", "סול", "פה", "סי", "דו"], meter: [4, 4], s: "h G4 B4 | A4 F4 | w E4", bpm: 72, why: "סול הוא קוורטה מעל רה, ומולו לה, קוורטה מתחתיו. כל הלבנים נשארים לבנים." },
        { kind: "label", key: "ציר סול", prompt: "עכשיו הציר הוא סול.", ask: { mirror: "G4" }, palette: ["פה", "מי♭", "רה", "דו", "סי♭"], meter: [4, 4], s: "h B4 A4 | C5 E4 | w D5", bpm: 72, why: "סביב סול לבנים ושחורים כבר לא מסתדרים זה מול זה. סי מתהפך למי♭, ומי לסי♭." },
      ],
    },
    {
      id: "tap",
      title: "למצוא סימטריה",
      instructions: "הקישו על כל האקורדים שהם מראה של עצמם. בדקו אם סדר הרווחים זהה משני הכיוונים.",
      items: [
        { kind: "tap", key: "צפופים", prompt: "אילו אקורדים סימטריים?", find: { is: "mirror" }, meter: [4, 4], s: "h E4+G4+B4+D5 E4+G#4+B4+D5 | F4+A4+C5+E5 F4+A4+C5 | w D4+E4+F#4", bpm: 60, why: "ספטאקורד קטן, ספטאקורד גדול, ושני טונים. הדומיננטי והמשולש המז'ורי לא מתהפכים לעצמם." },
        { kind: "tap", key: "פרושים", prompt: "ועכשיו בשתי ידיים.", find: { is: "mirror" }, meter: [4, 4], s: "h G4+B4 A4+C5 | F4+Bb4 F4+C5 | w F4+A4", b: "h F3+A3 E3+G3 | F#3+B3 E3+C4 | w F3+B3", bpm: 60, why: "שלושת הראשונים סימטריים סביב רה. בשני האחרונים הרווחים לא חוזרים באותו סדר." },
      ],
    },
    {
      id: "build",
      title: "להשלים את המראה",
      instructions: "הקלידים האפורים כבר מוחזקים.",
      items: [
        { kind: "keys", key: "סביב רה", prompt: "הציר הוא רה שבאמצע. הוסיפו את הצלילים שמול פה ומול לה.", given: "F4 A4", range: ["F3", "B4"], want: [{ rule: "mirror", axis: "D4" }, { rule: "count", n: 4 }], model: "G3 B3 F4 A4", why: "סי מול פה, סול מול לה. יצא סול עם ספטימה ונונה, בלי קווינטה." },
        { kind: "keys", key: "סביב לה♭", prompt: "הציר הוא לה♭. מצאו מה עומד מול סי♭ ומול מי♭.", given: "Bb4 Eb5", range: ["C4", "E5"], flats: true, want: [{ rule: "mirror", axis: "Ab4" }, { rule: "count", n: 4 }], model: "Db4 Gb4 Bb4 Eb5", why: "סול♭ ורה♭. שחור מול שחור." },
        { kind: "keys", key: "עוד צליל אחד", prompt: "הוסיפו צליל אחד, כך שכל האקורד יהיה סימטרי.", given: "C4 E4 G4", range: ["G3", "E5"], want: [{ rule: "chords", are: ["mirror"] }, { rule: "count", n: 4 }], model: "C4 E4 G4 B4", why: "סי למעלה או לה למטה. ספטאקורד גדול או קטן, ושניהם סימטריים." },
      ],
    },
    {
      id: "write",
      title: "יד מול יד",
      instructions: "כתבו את הקול החסר, במראה מדויקת.",
      items: [
        { kind: "write", key: "ציר רה", prompt: "כתבו את הבס כמראה של המנגינה סביב רה.", open: ["b"], meter: [4, 4], s: "q D4 F4 E4 A4 | q G4 B4 h A4 | w E4", b: "q D4 B3 C4 G3 | q A3 F3 h G3 | w C4", bpm: 84, want: [{ rule: "mirror", axis: "D4" }], why: "רק קלידים לבנים, ושני הקולות נשמעים כמו דורי." },
        { kind: "write", key: "ציר סול", prompt: "כתבו קול שני מתחת, במראה סביב סול. שימו לב לסימנים.", open: ["a"], meter: [4, 4], s: "h A4 B4 | C5 D5 | w C5", a: "h F4 Eb4 | D4 C4 | w D4", bpm: 84, want: [{ rule: "mirror", axis: "G4" }], why: "למעלה צלילים מסול יוני, למטה צלילים מסול פריגי. השניים הם תמיד זוג." },
        { kind: "write", key: "לעבות", prompt: "כל יד מחזיקה טרצה. צליל אחד חסר ביד שמאל. השלימו את המראה סביב רה.", open: ["b"], meter: [4, 4], s: "h E4+G4 F4+A4 | G4+B4 A4+C5 | w F4+A4", t: "h C4 B3 | A3 G3 | w B3", b: "h A3 G3 | F3 E3 | w G3", bpm: 66, want: [{ rule: "mirror", axis: "D4" }], why: "הטרצות מתרחקות מהציר וחוזרות אליו, וכל האקורדים סימטריים." },
      ],
    },
    {
      id: "hunt",
      title: "סדק במראה",
      instructions: "הקישו על המקום שבו קרה משהו, או קבעו שהכול תקין.",
      items: [
        { kind: "hunt", key: "ציר רה", prompt: "שתי הידיים היו אמורות להיות מראה מדויקת סביב רה.", want: [{ rule: "mirror", axis: "D4" }], plant: "mirror", meter: [4, 4], s: "h F4+B4 G4+C5 | A4+D5 F4+A4 | w G4+B4", b: "h F3+B3 E3+A3 | D3+G3 G3+C4 | w F3+A3", bpm: 66, fix: { s: "h F4+B4 G4+C5 | A4+D5 F4+A4 | w G4+B4", b: "h F3+B3 E3+A3 | D3+G3 G3+B3 | w F3+A3" }, why: "מול פה צריך לעמוד סי, ולא דו. למעלה טרצה גדולה, למטה פתאום קוורטה." },
        { kind: "hunt", key: "אותו מבנה", prompt: "אקורד מעורב אחד היה אמור לזוז בלי להשתנות.", want: [{ rule: "parallel" }], plant: "parallel", meter: [4, 4], s: "h A4+D5+Eb5 G4+C5+Db5 | C5+F5+Gb5 A4+D5+E5 | w G4+C5+Db5", bpm: 72, fix: { s: "h A4+D5+Eb5 G4+C5+Db5 | C5+F5+Gb5 A4+D5+Eb5 | w G4+C5+Db5" }, why: "מי במקום מי♭. החיכוך שלמעלה נעלם, ויחד איתו האופי של האקורד." },
        { kind: "hunt", key: "סביב לה♭", prompt: "כל אקורד היה אמור להיות סימטרי סביב לה♭.", want: [{ rule: "mirror", axis: "Ab4" }], plant: null, meter: [4, 4], s: "h F4+B4 Eb4+Db5 | E4+C5 F4+B4 | w Gb4+Bb4", bpm: 66, why: "לבן מול לבן ושחור מול שחור. המקלדת עוזרת לבדוק." },
      ],
    },
    {
      id: "quiz",
      title: "להבין את ההיפוך",
      instructions: "נגנו, הסתכלו וענו.",
      items: [
        { kind: "quiz", key: "בהיר וכהה", prompt: "לידי מרה עולה. איזה סולם מנגנת המראה שלו כשהיא יורדת?", music: { s: "q D4 E4 F#4 G#4 A4 B4 C#5 D5", b: "q D4 C4 Bb3 Ab3 G3 F3 Eb3 D3", bpm: 108, tight: true }, options: ["לוקרי", "פריגי", "אאולי"], answer: 0, is: [{ rule: "mirror", axis: "D4" }], why: "רה, מי♭, פה, סול, לה♭, סי♭, דו. הקצה השני של סולם הבהירות." },
        { kind: "quiz", key: "איזה ציר", prompt: "סביב איזה צליל האקורד הזה סימטרי?", music: { s: "w C4+F4+A4+D5" }, options: ["סול", "פה", "לה"], answer: 0, is: [{ rule: "chords", are: ["mirror"] }, { rule: "mirror", axis: "G4" }], why: "פה ולה במרחק טון מסול, דו ורה במרחק קווינטה ממנו. הציר עצמו לא נשמע." },
        { kind: "quiz", key: "חריף או רך", prompt: "אחד האקורדים כאן מעורב והשני ערימה. איזה מהם מעורב?", scores: [{ s: "w C5+F5", b: "w D3+G3" }, { s: "w Ab4+D5", b: "w C3+G3" }], options: ["הראשון", "השני"], answer: 1, is: [{ rule: "chords", are: ["both"] }], why: "קווינטה, ואז חצי טון אחרי אוקטבה, ואז טריטון. בראשון רק קוורטות." },
      ],
    },
    {
      id: "open",
      title: "למחברת",
      instructions: "בלי בדיקה. ליד הפסנתר.",
      items: [
        {
          kind: "open",
          prompt: "כתבו קטע קצר לשתי ידיים שמתחיל ונגמר על רה.",
          steps: [
            "כתבו מנגינה של ארבע תיבות ליד ימין, רק מעל רה.",
            "יד שמאל מנגנת את המראה שלה, צליל מול צליל.",
            "בתיבות חמש ושש כל יד מחזיקה שני צלילים. רשמו אילו אקורדים יצאו.",
            "בחרו מקום אחד שבו שוברים את המראה בכוונה, רגע לפני הסוף.",
          ],
        },
      ],
    },
  ],
};
