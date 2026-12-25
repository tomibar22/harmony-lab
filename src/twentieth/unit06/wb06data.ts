import type { TcWorkbook } from "../workbook/tasks";

const FOUR = ["גדול עם ספטימה גדולה", "דומיננטי", "קטן עם ספטימה קטנה", "חצי מוקטן"];

export const TC06: TcWorkbook = {
  unit: 6,
  title: "ספטאקורדים ונונאקורדים",
  lede: "קודם מזהים את הצבע, אחר כך מחליטים לאן הוא הולך.",
  exercises: [
    {
      id: "ear",
      title: "איזה ספטאקורד",
      instructions: "המשולש מז'ורי, מינורי או מוקטן? והספטימה חריפה או רכה?",
      items: [
        { kind: "ear", prompt: "איזה ספטאקורד נשמע?", s: "q D4 F#4 A4 C#5 w D4+F#4+A4+C#5", bpm: 100, options: FOUR, answer: 0, is: [{ rule: "chords", are: ["M7"], cols: [4] }], why: "משולש מז'ורי, וחצי טון עד האוקטבה." },
        { kind: "ear", prompt: "איזה ספטאקורד נשמע?", s: "q G4 Bb4 D5 F5 w G4+Bb4+D5+F5", bpm: 100, options: FOUR, answer: 2, is: [{ rule: "chords", are: ["m7"], cols: [4] }], why: "משולש מינורי, בלי שום דיסוננס חריף. הרך מכולם." },
        { kind: "ear", prompt: "איזה ספטאקורד נשמע?", s: "q F#4 A4 C5 E5 w F#4+A4+C5+E5", bpm: 100, options: FOUR, answer: 3, is: [{ rule: "chords", are: ["ø7"], cols: [4] }], why: "הקווינטה מוקטנת, והספטימה קטנה." },
        { kind: "ear", prompt: "איזה ספטאקורד נשמע?", s: "q Eb4 G4 Bb4 Db5 w Eb4+G4+Bb4+Db5", bpm: 100, options: FOUR, answer: 1, is: [{ rule: "chords", are: ["7"], cols: [4] }], why: "משולש מז'ורי עם טריטון בין הטרצה לספטימה." },
      ],
    },
    {
      id: "label",
      title: "לתת לכל אחד שם",
      instructions: "גדול הוא עם ספטימה גדולה, קטן עם ספטימה קטנה. הקישו על אקורד ובחרו.",
      items: [
        { kind: "label", key: "מצב יסוד", prompt: "כולם במצב יסוד.", ask: "seventh", palette: ["גדול", "דומיננטי", "קטן", "חצי מוקטן"], meter: [4, 4], s: "h G4+B4+E5 G4+C#5+E5 | A4+C5+E5 G4+B4+D5 | w A4+C5+E5", b: "h C3 A2 | F#2 E3 | w F2", bpm: 60, why: "דו, לה, פה♯, מי, פה. בשלישי ובאחרון אותם צלילים למעלה, ורק הבס מחליף את הצבע." },
        { kind: "label", key: "היפוכים", prompt: "עכשיו הבס לא תמיד השורש.", ask: "seventh", palette: ["גדול", "דומיננטי", "קטן", "חצי מוקטן"], meter: [4, 4], s: "h A4+C5+D5 G4+Bb4+C5 | F4+A4+Bb4 F4+Ab4+D5 | w Eb4+G4+Db5", b: "h F3 E3 | D3 C3 | w Bb2", bpm: 60, why: "רה, דו, סי♭, רה, מי♭. כשהצלילים צפופים, מחפשים את הסקונדה: הצליל העליון שלה הוא השורש." },
      ],
    },
    {
      id: "tap",
      title: "למצוא באוזן ובעין",
      instructions: "הקישו על כל האקורדים שמתאימים.",
      items: [
        { kind: "tap", key: "נונה", prompt: "אילו מהם נונאקורדים?", find: { is: "ninth" }, meter: [4, 4], s: "h F#4+A4+E5 F#4+C5+E5 | G4+B4+E5 F4+C5+Eb5 | w E4+B4+D5", b: "h D3 D3+A3 | E3+D4 Ab2+Bb3 | w C3+G3", bpm: 60, why: "השני והאחרון. בראשון חסרה הספטימה, וברביעי יש חמישה צלילים שלא נערמים בטרצות." },
        { kind: "tap", key: "טריטון", prompt: "איפה השורש זז בטריטון?", find: { cycle: "tritone" }, meter: [4, 4], s: "h G#4+B4+D5 G#4+C#5+E#5 | G4+B4+F5 F4+Ab4+Cb5 | w G4+Bb4+D5", b: "h E3 C#3+B3 | G2+D3 Db3 | w Eb3", bpm: 60, why: "דו♯ וסול, ומיד אחריהם סול ורה♭. בכל זוג נשמר אותו טריטון." },
      ],
    },
    {
      id: "build",
      title: "להוסיף טרצות",
      instructions: "הקלידים האפורים כבר מוחזקים.",
      items: [
        { kind: "keys", key: "לה", prompt: "השלימו לספטאקורד קטן עם ספטימה גדולה.", given: "A3", range: ["A3", "A5"], want: [{ rule: "chords", are: ["mM7"] }, { rule: "bass", notes: "A" }], model: "A3 C4 E4 G#4", why: "לה–דו–מי–סול♯." },
        { kind: "keys", key: "סי♭", prompt: "הוסיפו צליל אחד, ושהאקורד יהיה נונאקורד.", given: "Bb3 D4 F4 Ab4", range: ["A3", "D5"], flats: true, want: [{ rule: "chords", are: ["ninth"] }], model: "Bb3 D4 F4 Ab4 C5", why: "גם דו וגם דו♭ אפשריים. הראשון מתון, השני חריף." },
        { kind: "keys", key: "טריטון", prompt: "לה♭ ורה. הוסיפו מתחתיהם שני צלילים, כך שיתקבל ספטאקורד דומיננטי.", given: "Ab4 D5", range: ["A3", "E5"], flats: true, want: [{ rule: "chords", are: ["7"] }], model: "Bb3 F4 Ab4 D5", why: "סי♭ ופה, או מי וסי. שתי הדומיננטות חולקות אותו טריטון." },
      ],
    },
    {
      id: "write",
      title: "שרשראות",
      instructions: "כתבו את הקול החסר.",
      items: [
        { kind: "write", key: "שורשים", prompt: "כתבו את הבס, כך שכל אקורד יהיה ספטאקורד דומיננטי.", open: ["b"], meter: [4, 4], s: "h E4+G4+Bb4 Eb4+A4+C5 | D4+F4+Ab4 C#4+E4+G4 | w C4+F#4+A4", b: "h C3 F2 | Bb2 A2 | w D3", bpm: 60, want: [{ rule: "chords", are: ["7"] }], why: "בכל משולש מוקטן השורש החסר נמצא טרצה גדולה מתחתיו." },
        { kind: "write", key: "נונה", prompt: "הקול העליון חסר. הוא משלים כל ספטאקורד לנונאקורד, ולא חוזר פעמיים ברצף על אותו צליל.", open: ["s"], meter: [4, 4], s: "h E5 C5 | D5 F#5 | w D5", a: "h F#4+A4+C5 D4+F4+A4 | Eb4+G4+Bb4 D4+G#4+B4 | w E4+G4+B4", b: "h D3 Bb2 | C3 E3 | w C3", bpm: 60, want: [{ rule: "chords", are: ["ninth"] }, { rule: "still", voices: ["s"] }, { rule: "leap", max: 7, voices: ["s"] }], why: "הנונה נמצאת טון או חצי טון מעל השורש. בחלק מהאקורדים שתי האפשרויות נכונות, וכל אחת בצבע אחר." },
        { kind: "write", key: "צליל שנשאר", prompt: "כתבו את הבס. דו נשאר למעלה, וכל אקורד הוא ספטאקורד. אל תחזרו פעמיים ברצף על אותו צליל.", open: ["b"], meter: [4, 4], s: "h C5 C5 | C5 C5 | w C5", a: "h E4+G4 G4+B4 | F4+Ab4 E4+A4 | w Eb4+G4", b: "h A2 E3 | Db3 F2 | w Ab2", bpm: 60, want: [{ rule: "chords", are: ["seventh"] }, { rule: "still", voices: ["b"] }], why: "לכל אקורד יש יותר מהשלמה אחת. דו משנה תפקיד בכל פעם." },
      ],
    },
    {
      id: "hunt",
      title: "צליל לא במקום",
      instructions: "הקישו על המקום שבו קרה משהו, או קבעו שהכול תקין.",
      items: [
        { kind: "hunt", key: "גוש", prompt: "אותו ספטאקורד היה אמור לזוז בלי להשתנות.", want: [{ rule: "chords", are: ["seventh"] }, { rule: "parallel" }], plant: "parallel", meter: [4, 4], s: "h G4+B4+E5 F4+A4+D5 | Eb4+G4+C5 F4+Ab4+D5 | w G4+B4+E5", b: "h C3 Bb2 | Ab2 Bb2 | w C3", bpm: 66, fix: { s: "h G4+B4+E5 F4+A4+D5 | Eb4+G4+C5 F4+A4+D5 | w G4+B4+E5", b: "h C3 Bb2 | Ab2 Bb2 | w C3" }, why: "לה♭ במקום לה הופך ספטימה גדולה לקטנה. הצבע מתחלף באמצע התנועה." },
        { kind: "hunt", key: "רק רחוק או קווינטה", prompt: "כל האקורדים דומיננטיים, והשורשים היו אמורים לזוז רק בקווינטה או בטריטון.", want: [{ rule: "chords", are: ["7"] }, { rule: "roots", cycle: ["fifths", "tritone"] }], plant: "roots", meter: [4, 4], s: "h F#4+C5 F4+B4 | F4+Cb5 Fb4+Bb4 | w Gb4+C5", b: "h D3+A3 G2+D3 | Db3+Ab3 Gb2+Db3 | w Ab2+Eb3", bpm: 60, fix: { s: "h F#4+C5 F4+B4 | F4+Cb5 Fb4+Bb4 | w E4+Bb4", b: "h D3+A3 G2+D3 | Db3+Ab3 Gb2+Db3 | w C3+G3" }, why: "מסול♭ ללה♭ זו סקונדה. דו, במרחק טריטון, היה שומר למעלה על אותם שני צלילים." },
        { kind: "hunt", key: "נונות", prompt: "כל האקורדים היו אמורים להיות נונאקורדים.", want: [{ rule: "chords", are: ["ninth"] }], plant: null, meter: [4, 4], s: "h F4+A4+E5 F#4+C5+E5 | F4+A4+B4 E4+Bb4+D5 | w Eb4+Bb4+D5", b: "h D3+C4 D3+A3 | G2+D3 C3+G3 | w C3+G3", bpm: 60, why: "חמישה נונאקורדים מסוגים שונים. הצבע משתנה, והמבנה נשאר." },
      ],
    },
    {
      id: "quiz",
      title: "להחליט",
      instructions: "נגנו, הסתכלו וענו.",
      items: [
        { kind: "quiz", key: "החלפה", prompt: "במקום לה7 רוצים אקורד אחר עם אותו טריטון. איזה?", options: ["מי♭7", "מי7", "רה7"], answer: 0, why: "דו♯ וסול הם גם הטרצה והספטימה של מי♭7, רק בסדר הפוך." },
        { kind: "quiz", key: "מה חסר", prompt: "איזה צליל של הנונאקורד על פה חסר כאן?", music: { s: "w A4+E5+G5", b: "w F2" }, options: ["הקווינטה", "הטרצה", "הספטימה"], answer: 0, is: [{ rule: "count", n: 4 }], why: "פה, לה, מי וסול. דו חסר, ועדיין שומעים נונאקורד." },
        { kind: "quiz", key: "יציב", prompt: "בקטע הזה כל האקורדים הם ספטאקורדים גדולים. איך נשמעת הספטימה באקורד האחרון?", music: { meter: [4, 4], s: "h B4+D5+F#5 C#5+E5+G#5 | A4+C5+E5 B4+D5+F#5", b: "h G2 A2 | F2 G2", bpm: 60 }, options: ["יציבה", "כמו שגיאה", "כמו דומיננטה"], answer: 0, is: [{ rule: "chords", are: ["M7"] }, { rule: "parallel" }], why: "בסביבה של ספטימות גדולות, ספטימה גדולה היא המצב הרגיל. היציבות תלויה בהקשר." },
      ],
    },
    {
      id: "open",
      title: "למחברת",
      instructions: "בלי בדיקה. ליד הפסנתר.",
      items: [
        {
          kind: "open",
          prompt: "כתבו ואלס איטי משני אקורדים, בעקבות סאטי.",
          steps: [
            "בחרו שני ספטאקורדים מאותו סוג, במרחק קוורטה או טרצה.",
            "בס על הפעמה הראשונה, אקורד על השנייה. ארבע תיבות בלי מנגינה.",
            "הוסיפו מנגינה שמתחילה על הספטימה או על הנונה, ולא על השורש.",
            "אחרי שמונה תיבות החליפו אקורד אחד בנונאקורד, והקשיבו מה השתנה.",
          ],
        },
      ],
    },
  ],
};
