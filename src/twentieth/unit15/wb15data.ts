import type { TcWorkbook } from "../workbook/tasks";

const N = null;
/** a sum that must read from left to right inside a Hebrew line */
const ltr = (t: string) => `\u2066${t}\u2069`;
const EIGHT = Array(8).fill("E4+A4+B4").join(" ");

export const TC15: TcWorkbook = {
  unit: 15,
  title: "זמן ודינמיקה",
  lede: "לספור, לחכות, ולהחליט מתי.",
  exercises: [
    {
      id: "ear",
      title: "לשמוע זמן",
      instructions: "אפשר לתופף עם הרגל. זה עוזר.",
      items: [
        { kind: "ear", prompt: "כמה פעמים ההרמוניה מתחלפת?", meter: [4, 4], s: "q G4 A4 B4 D5 | E5 D5 h B4 | w A4", b: "w E3+B3 | w E3+B3 | w D3+A3", bpm: 88, options: ["פעם אחת", "פעמיים", "ארבע פעמים"], answer: 0, is: [{ rule: "hold", notes: "E B", cols: [0, 1, 2, 3, 4, 5, 6] }], why: "שתי תיבות על מי, ואז רה. המנגינה עסוקה, וההרמוניה כמעט עומדת." },
        { kind: "ear", prompt: "איך מחולקות שמונה השמיניות? הקשיבו לדגשים.", meter: [4, 4], groups: [3, 2, 3], s: `e ${EIGHT} | ${EIGHT}`, accents: [0, 3, 5, 8, 11, 13], bpm: 120, options: [ltr("3 + 3 + 2"), ltr("3 + 2 + 3"), ltr("2 + 3 + 3")], answer: 1, is: [{ rule: "hold", notes: "E A B" }], why: "ארוכה, קצרה, ארוכה. בין הדגש האחרון של תיבה לראשון של הבאה יש שלוש שמיניות." },
        { kind: "ear", prompt: "כמה רבעים בכל תיבה?", meter: [5, 4], s: "q C5 D5 E5 G5 E5 | D5 E5 C5 A4 B4", b: "h. C3+G3 h C3+G3 | h. A2+E3 h A2+E3", bpm: 104, options: ["ארבעה", "חמישה", "שישה"], answer: 1, is: [{ rule: "scale", tonic: "C", scale: "ionian" }], why: "שלושה ועוד שניים. הבס מסמן את שני החלקים." },
        { kind: "ear", prompt: "איך הולכות העוצמה והמתח ההרמוני?", meter: [4, 4], s: "h F4+A4+D5 E4+A4+D5 | w F4+B4+E5", b: "h D3 G3 | w C#3", dyn: "f mf | p", bpm: 52, options: ["יחד", "בכיוונים הפוכים"], answer: 1, is: [{ rule: "curve", shape: "up" }], why: "האקורדים נעשים חריפים יותר, והעוצמה יורדת." },
      ],
    },
    {
      id: "label",
      title: "לספור",
      instructions: "הקישו על המקומות המסומנים ובחרו מספר.",
      items: [
        { kind: "label", key: "קצב הרמוני", prompt: "כמה רבעים נמשך כל אקורד, כולל החזרות שלו?", ask: { given: ["2", N, "1", "3", N, N, "3", N, "3", N, N] }, palette: ["1", "2", "3", "4"], meter: [4, 4], s: "q E4+G4+C5 E4+G4+C5 F4+A4+C5 D4+G4+B4 | D4+G4+B4 D4+G4+B4 h E4+G4+C5 | q E4+G4+C5 F4+A4+D5 F4+A4+D5 F4+A4+D5", bpm: 84, why: "שניים, אחד, שלושה, שלושה, שלושה. ההרמוניה מתעלמת מקווי התיבה." },
        { kind: "label", key: "קבוצות", prompt: "כמה שמיניות בכל קבוצה? הדגש מסמן את ההתחלה.", ask: { given: ["3", N, N, "2", N, "2", N, "2", N, "2", N, "3", N, N] }, palette: ["2", "3", "4"], meter: [7, 8], groups: [[3, 2, 2], [2, 2, 3]], accents: [0, 3, 5, 7, 9, 11], s: "e D5 E5 G5 A5 G5 E5 D5 | B4 D5 E5 G5 E5 D5 B4", bpm: 104, why: "הארוכה בהתחלה, ואז בסוף. שבע שמיניות בשתי התיבות, ותחושה שונה בכל אחת." },
      ],
    },
    {
      id: "tap",
      title: "למצוא את הרגע",
      instructions: "הקישו על כל המקומות שמתאימים.",
      items: [
        { kind: "tap", key: "סינקופה", prompt: "אילו צלילים נכנסים בין הפעימות ונמשכים אל תוך הפעימה הבאה?", find: { cols: [2, 6] }, meter: [4, 4], s: "q D5 e E5 q G5 e E5 q D5 | e B4 q D5 e E5 h D5", bpm: 92, why: "סול בתיבה הראשונה, רה בתיבה השנייה. כל אחד מהם מכסה פעימה שלמה בלי לנגן אותה." },
        { kind: "tap", key: "מפגש", prompt: "למעלה חוזר דפוס של שלוש שמיניות, למטה דפוס של ארבע. איפה שניהם מתחילים יחד?", find: { cols: [0, 12] }, meter: [3, 4], s: "e E5 D5 B4 E5 D5 B4 | E5 D5 B4 E5 D5 B4 | E5 D5 B4 E5 D5 B4 | E5 D5 B4 E5 D5 B4", b: "q A2 E3 A2 | E3 A2 E3 | A2 E3 A2 | E3 A2 E3", bpm: 100, why: "בהתחלה, ושוב אחרי שתים־עשרה שמיניות, בתחילת התיבה השלישית." },
      ],
    },
    {
      id: "write",
      title: "להמשיך את הדפוס",
      instructions: "המקצב כבר כתוב. בחרו את הצלילים.",
      items: [
        { kind: "write", key: "מנגינה קבועה", prompt: "חמישה צלילים חוזרים תמיד באותו סדר: לה, דו, רה, סול, מי. המקצב משתנה. השלימו.", open: ["s"], meter: [4, 4], s: "q A4 C5 h D5 | e G4 E5 q A4 h C5 | q. D5 e G4 h E5", bpm: 84, want: [{ rule: "top", notes: "A C D G E A C D G E" }], why: "עשרה צלילים, שני סיבובים. הסיבוב השני מתחיל באמצע התיבה השנייה." },
        { kind: "write", key: "פאנדיאטוני", prompt: "כתבו קול עליון בתוך לה מז'ור, כך שבכל אקורד יהיו חמישה צלילים שונים.", open: ["s"], meter: [4, 4], sig: 3, s: "h B4 G#4 | C#5 A4 | w B4", a: "h C#4+F#4 C#4+E4 | D4+A4 D4+G#4 | w C#4+F#4", b: "h A2+E3 D3+A3 | B2+F#3 E3+B3 | w A2+E3", bpm: 66, want: [{ rule: "scale", tonic: "A", scale: "ionian" }, { rule: "count", n: 5 }], why: "בכל אקורד יש שלושה צלילים שעדיין לא נשמעו, וכל אחד מהם מתאים." },
      ],
    },
    {
      id: "hunt",
      title: "משהו יצא מהקצב",
      instructions: "הקישו על המקום שבו קרה משהו, או קבעו שהכול תקין.",
      items: [
        { kind: "hunt", key: "ארבעה צלילים", prompt: "ארבעה צלילים היו אמורים לחזור תמיד באותו סדר: מי, סול, לה, רה.", want: [{ rule: "top", notes: "E G A D E G A D E G A" }], plant: "top", meter: [4, 4], s: "h E4 q G4 A4 | e D4 E4 G4 B4 h D5 | q. E4 e G4 h A4", bpm: 88, fix: { s: "h E4 q G4 A4 | e D4 E4 G4 A4 h D5 | q. E4 e G4 h A4" }, why: "סי במקום לה. המקצב משתנה כל הזמן, ולכן קל לפספס צליל זר בסדר." },
        { kind: "hunt", key: "סולם שלם", prompt: "הרמוניה עומדת בפה מז'ור. כל צליל של הסולם מותר.", want: [{ rule: "scale", tonic: "F", scale: "ionian" }], plant: "scale", meter: [4, 4], sig: -1, s: "h G4+C5+E5 A4+D5+G5 | E4+A4+D5 G4+B4+E5 | w A4+C5+G5", b: "h F2+C3 Bb2+F3 | D3+A3 C3+G3 | w F2+C3", bpm: 63, fix: { s: "h G4+C5+E5 A4+D5+G5 | E4+A4+D5 G4+Bb4+E5 | w A4+C5+G5", b: "h F2+C3 Bb2+F3 | D3+A3 C3+G3 | w F2+C3" }, why: "סי במקום סי♭. בכתיבה כזאת אפילו צליל זר אחד בולט, כי כל השאר שייכים." },
        { kind: "hunt", key: "עומד", prompt: "סול ורה היו אמורים להישמע לאורך כל הקטע.", want: [{ rule: "hold", notes: "G D" }], plant: null, meter: [4, 4], s: "e B4 C5 D5 F5 q E5 D5 | e C5 A4 B4 C5 h A4 | w B4", b: "w G2+D3 | w G2+D3 | w G2+D3", bpm: 92, why: "הקווינטה עומדת, והמנגינה חופשייה. דו ופה מתחככים איתה וחולפים." },
      ],
    },
    {
      id: "quiz",
      title: "להחליט על זמן",
      instructions: "נגנו, השוו וענו.",
      items: [
        { kind: "quiz", key: "זרם", prompt: "אותה מנגינה. באיזו גרסה הקצב ההרמוני איטי יותר?", scores: [{ meter: [3, 4], s: "q B4 D5 E5 | h D5 q B4 | h. A4", b: "q G2+D3 B2+F#3 C3+G3 | h E3+B3 q G2+D3 | h. D3+A3", bpm: 92 }, { meter: [3, 4], s: "q B4 D5 E5 | h D5 q B4 | h. A4", b: "h. G2+D3 | h. G2+D3 | h. D3+A3", bpm: 92 }], options: ["הראשונה", "השנייה"], answer: 1, is: [{ rule: "scale", tonic: "G", scale: "ionian" }], why: "בשנייה יש אקורד אחד לשתי תיבות. בראשונה האקורד מתחלף כמעט בכל רבע." },
        { kind: "quiz", key: "לולאות", prompt: "למעלה דפוס של חמש שמיניות, למטה דפוס של שתיים. אחרי כמה שמיניות הם שוב מתחילים יחד?", music: { meter: [5, 4], groups: [5, 5], s: "e E5 D5 B4 A4 G4 E5 D5 B4 A4 G4 | w E5 q -", b: "e C3 G3 C3 G3 C3 G3 C3 G3 C3 G3 | w C3 q -", bpm: 96 }, options: ["עשר", "שבע", "חמש"], answer: 0, is: [{ rule: "scale", tonic: "C", scale: "ionian" }], why: "שני סיבובים למעלה, חמישה למטה." },
        { kind: "quiz", key: "שיא", prompt: "מה נותן לאקורד האחרון את הכוח שלו?", music: { meter: [4, 4], s: "q F4+A4+C5 G4+B4+D5 A4+C5+E5 - | w F4+A4+D5", b: "q F3 E3 D3 - | w C3", bpm: 72 }, options: ["השתיקה שלפניו", "הוא הגבוה ביותר", "הוא זהה לאקורד הראשון"], answer: 0, is: [{ rule: "scale", tonic: "C", scale: "ionian" }], why: "הקול העליון דווקא יורד. הרבע השותק הוא שמכין את הנחיתה." },
      ],
    },
    {
      id: "open",
      title: "למחברת",
      instructions: "בלי בדיקה. ליד הפסנתר.",
      items: [
        {
          kind: "open",
          prompt: "כתבו קטע קצר לשתי ידיים שבו המקצב מוביל וההרמוניה מגיבה.",
          steps: [
            `בחרו חלוקה של שבע או שמונה שמיניות, למשל ${ltr("3 + 2 + 2")}.`,
            "יד שמאל: אקורד אחד בלבד, קצר, רק על תחילת כל קבוצה.",
            "יד ימין: חמישה צלילים שחוזרים תמיד באותו סדר, במקצב שמשתנה.",
            "הוסיפו תיבה אחת באורך אחר, ורבע אחד של שתיקה לפני הסוף.",
          ],
        },
      ],
    },
  ],
};
