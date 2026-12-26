import type { TcWorkbook } from "../workbook/tasks";

const TWO = ["הראשון", "השני"];

export const TC11: TcWorkbook = {
  unit: 11,
  title: "פוליאקורדים",
  lede: "כל יד לבד, ואז שתיהן יחד.",
  exercises: [
    {
      id: "ear",
      title: "אחד או שניים",
      instructions: "נסו לשמוע קודם את הנמוכים, ואז את הגבוהים.",
      items: [
        { kind: "ear", prompt: "כמה משולשים שונים נשמעים?", s: "w A4+C#5+E5", b: "w G2+D3+B3", bpm: 60, options: ["אחד", "שניים"], answer: 1, is: [{ rule: "chords", are: ["poly"] }], why: "סול מז׳ור למטה, לה מז׳ור למעלה." },
        { kind: "ear", prompt: "כמה משולשים שונים נשמעים?", s: "w A4+D5+F#5", b: "w D3+A3+F#4", bpm: 60, options: ["אחד", "שניים"], answer: 0, is: [{ rule: "chords", are: ["M"] }], why: "רה מז׳ור בשתי הידיים. הרבה קולות, אקורד אחד." },
        { kind: "ear", prompt: "באיזה פוליאקורד הידיים רחוקות יותר זו מזו במעגל?", meter: [4, 4], s: "h F4+A4+C5 E4+G#4+B4", b: "h F2+Bb2+D3 F2+Bb2+D3", bpm: 52, options: TWO, answer: 1, is: [{ rule: "chords", are: ["poly"] }, { rule: "kinds", are: ["sharp", "both"] }], why: "פה הוא שכן של סי♭. מי נמצא בצד השני של המעגל." },
        { kind: "ear", prompt: "לאן הולכות שתי הידיים?", meter: [4, 4], s: "h E5+G5+B5 D5+F#5+A5 | w C5+E5+G5", b: "h D3+F3+A3 E3+G3+B3 | w F3+A3+C4", bpm: 60, options: ["זו אל זו", "זו מזו", "לאותו כיוון"], answer: 0, is: [{ rule: "contrary" }], why: "למעלה יורדים, למטה עולים." },
      ],
    },
    {
      id: "label",
      title: "לקרוא כל יד",
      instructions: "הקישו על אקורד ובחרו את המשולש של היד המבוקשת.",
      items: [
        { kind: "label", key: "יד ימין", prompt: "איזה משולש נמצא למעלה?", ask: "upper", palette: ["רה", "מי♭", "לה", "סי מינור"], meter: [4, 4], s: "h F#4+A4+D5 E4+A4+C#5 | G4+Bb4+Eb5 F#4+B4+D5 | w D4+F#4+A4", b: "h G2+C3+E3 F2+Bb2+D3 | F2+A2+C3 G2+C3+E3 | w F2+Bb2+D3", bpm: 52, why: "רה, לה, מי♭, סי מינור, רה. היד השמאלית כמעט לא זזה." },
        { kind: "label", key: "יד שמאל", prompt: "ומה למטה? שימו לב להיפוכים.", ask: "lower", palette: ["דו", "סול", "לה♭", "מי מינור"], meter: [4, 4], s: "h F#4+A#4+C#5 F4+A4+C5 | G4+Bb4+D5 A4+C#5+E5 | w F#4+A#4+C#5", b: "h E3+G3+C4 D3+G3+B3 | Eb3+Ab3+C4 B2+E3+G3 | w G2+C3+E3", bpm: 52, why: "דו, סול, לה♭, מי מינור, דו. הבס הוא אף פעם לא השורש." },
      ],
    },
    {
      id: "tap",
      title: "לזהות שניים",
      instructions: "הקישו על כל האקורדים שמתאימים.",
      items: [
        { kind: "tap", key: "שני משולשים", prompt: "באילו אקורדים יש שני משולשים שונים, אחד בכל יד?", find: { is: "poly" }, meter: [4, 4], s: "h E4+G#4+B4 F4+A4+C5 | F#4+B4+E5 Ab4+C5+Eb5 | w G4+C5+E5", b: "h G2+D3+B3 F2+C3+A3 | C3+E3+G3 D3+F#3+A3 | w C3+G3+E4", bpm: 56, why: "מי מעל סול, ולה♭ מעל רה. בשלישי היד הימנית מנגנת קוורטות, ובשניים האחרים שתי הידיים מנגנות אותו משולש." },
        { kind: "tap", key: "רגועים", prompt: "באילו פוליאקורדים אין דיסוננס חריף?", find: { is: "unsharp" }, meter: [4, 4], s: "h G4+Bb4+D5 G4+B4+D5 | A4+C5+E5 Bb4+D5+F5 | w F4+A4+C5", b: "h G2+C3+E3 G2+C3+E3 | A2+D3+F#3 G2+C3+Eb3 | w F2+Bb2+D3", bpm: 56, why: "סול מינור מעל דו, ולה מינור מעל רה. שניהם גם נונאקורדים דומיננטיים." },
      ],
    },
    {
      id: "build",
      title: "יד חסרה",
      instructions: "הקלידים האפורים כבר מוחזקים.",
      items: [
        { kind: "keys", key: "רה למעלה", prompt: "הוסיפו משולש רה מז׳ור מעל דו מז׳ור.", given: "C3 E3 G3", range: ["C3", "E5"], want: [{ rule: "chords", are: ["poly"] }, { rule: "has", notes: "D F# A" }, { rule: "count", n: 6 }], model: "C3 E3 G3 F#4 A4 D5", why: "שישה צלילים שונים. כל היפוך של רה מתאים." },
        { kind: "keys", key: "בסיס מהדהד", prompt: "למעלה סי♭ מז׳ור. הוסיפו מתחתיו לה♭ מז׳ור, עם הקווינטה בבס.", given: "F4 Bb4 D5", range: ["C3", "D5"], flats: true, want: [{ rule: "chords", are: ["poly"] }, { rule: "bass", notes: "Eb" }, { rule: "has", notes: "Ab C Eb" }, { rule: "count", n: 6 }], model: "Eb3 Ab3 C4 F4 Bb4 D5", why: "מי♭–לה♭–דו. הבסיס המהדהד ביותר למשולש שמעליו." },
        { kind: "keys", key: "צליל משותף", prompt: "הוסיפו מעל רה מז׳ור משולש אחר, שחולק איתו צליל אחד בלבד.", given: "D3 F#3 A3", range: ["D3", "F5"], want: [{ rule: "chords", are: ["poly"] }, { rule: "count", n: 5 }], model: "D3 F#3 A3 E4 A4 C#5", why: "לה מז׳ור, למשל, או סול, או פה♯. חמישה צלילים שונים אומרים שאחד משותף." },
      ],
    },
    {
      id: "write",
      title: "לכתוב לשתי ידיים",
      instructions: "כתבו את הקול החסר.",
      items: [
        { kind: "write", key: "להשלים למעלה", prompt: "הקול העליון חסר. השלימו בכל אקורד את המשולש של יד ימין.", open: ["s"], meter: [4, 4], s: "h D5 C#5 | B4 C#5 | w D5", a: "h F#4+A4 E4+A4 | D4+G4 F#4+A#4 | w F#4+B4", b: "h G2+C3+E3 F2+Bb2+D3 | F2+A2+C3 G2+C3+E3 | w G2+C3+E3", bpm: 56, want: [{ rule: "chords", are: ["poly"] }], why: "לפעמים יש שתי השלמות, מז׳ור ומינור. שתיהן נכונות, והצבע שונה." },
        { kind: "write", key: "בס", prompt: "כתבו את הבס, כך שיד שמאל תנגן משולש, ולא אותו משולש כמו יד ימין.", open: ["b"], meter: [4, 4], s: "h F#4+A4+D5 E4+G#4+B4 | F4+Bb4+D5 E4+A4+C#5 | w F#4+A4+D5", t: "h C3+E3 D3+F3 | Eb3+Ab3 D3+G3 | w C3+E3", b: "h G2 Bb2 | C3 B2 | w G2", bpm: 56, want: [{ rule: "chords", are: ["poly"] }], why: "שני צלילים כבר שם. הבס מחליט איזה משולש הם יהיו." },
        { kind: "write", key: "זרם נגדי", prompt: "יד ימין יורדת במשולשים. כתבו בס שעולה בכל צעד, ומשלים משולש ביד שמאל.", open: ["b"], meter: [4, 4], s: "h F5+A5+D5 E5+G5+C5 | D5+F5+Bb4 C5+E5+A4 | w B4+D5+G4", t: "h E3+G3 F3+A3 | G3+B3 Ab3+C4 | w B3+D4", b: "h C3 D3 | E3 F3 | w G3", bpm: 60, want: [{ rule: "contrary" }, { rule: "kinds", are: ["poly", "poly", "poly", "poly", "M"] }, { rule: "close", notes: "G B D", bass: "G" }], why: "הזרמים נפגשים בסול. אחרי ארבעה פוליאקורדים, משולש אחד מספיק לסיום." },
      ],
    },
    {
      id: "hunt",
      title: "יד שהתבלבלה",
      instructions: "הקישו על המקום שבו קרה משהו, או קבעו שהכול תקין.",
      items: [
        { kind: "hunt", key: "מז׳ורים", prompt: "כל אקורד היה אמור להיות שני משולשים.", want: [{ rule: "chords", are: ["poly"] }], plant: "chords", meter: [4, 4], s: "h E4+A4+C#5 F4+Bb4+D5 | F#4+B4+D5 F4+B4+D#5 | w E4+A4+C#5", b: "h D3+G3+B3 C3+F3+A3 | D3+G3+B3 C3+F3+A3 | w D3+G3+B3", bpm: 60, fix: { s: "h E4+A4+C#5 F4+Bb4+D5 | F#4+B4+D5 F#4+B4+D#5 | w E4+A4+C#5", b: "h D3+G3+B3 C3+F3+A3 | D3+G3+B3 C3+F3+A3 | w D3+G3+B3" }, why: "פה במקום פה♯, ויד ימין כבר לא מנגנת סי מז׳ור. בתוך שישה צלילים קל לפספס את זה." },
        { kind: "hunt", key: "גוש", prompt: "שתי הידיים היו אמורות לזוז תמיד יחד, באותו מבנה.", want: [{ rule: "parallel" }, { rule: "chords", are: ["poly"] }], plant: "parallel", meter: [4, 4], s: "h B4+D5+F#5 A4+C5+E5 | C5+Eb5+G5 A4+C#5+E5 | w B4+D5+F#5", b: "h C3+E3+G3 Bb2+D3+F3 | Db3+F3+Ab3 Bb2+D3+F3 | w C3+E3+G3", bpm: 60, fix: { s: "h B4+D5+F#5 A4+C5+E5 | C5+Eb5+G5 A4+C5+E5 | w B4+D5+F#5", b: "h C3+E3+G3 Bb2+D3+F3 | Db3+F3+Ab3 Bb2+D3+F3 | w C3+E3+G3" }, why: "לה מינור הפך ללה מז׳ור. חצי טון אחד, והגוש איבד את הצורה." },
        { kind: "hunt", key: "נגד", prompt: "משולשים בשתי הידיים, תמיד בכיוונים הפוכים.", want: [{ rule: "contrary" }, { rule: "chords", are: ["poly"] }], plant: null, meter: [4, 4], s: "h A4+C#5+E5 B4+D#5+F#5 | C#5+E#5+G#5 B4+D#5+F#5 | w A4+C#5+E5", b: "h G3+B3+D4 F3+A3+C4 | Eb3+G3+Bb3 F3+A3+C4 | w G3+B3+D4", bpm: 60, why: "הידיים מתרחקות ומתקרבות, ובכל יד רק משולשים מז׳וריים." },
      ],
    },
    {
      id: "quiz",
      title: "להחליט",
      instructions: "נגנו, השוו וענו.",
      items: [
        { kind: "quiz", key: "ברור יותר", prompt: "אותם צלילים. באיזו גרסה שומעים שני אקורדים?", scores: [{ s: "w F#4+A4+C#5", b: "w F2+C3+A3" }, { s: "w F4+F#4+A4+C5+C#5" }, { s: "w A4+C5+F5", b: "w F#3+C#4" }], options: ["הראשונה", "השנייה", "השלישית"], answer: 0, is: [{ rule: "chords", are: ["poly"] }], why: "פה מז׳ור למטה, פה♯ מינור למעלה. בשנייה הם נדחסו יחד, ובשלישית נשאר משולש אחד מעל שני צלילים זרים." },
        { kind: "quiz", key: "עוד שם", prompt: "מי מינור מעל דו מז׳ור. איזה אקורד רגיל מסתתר כאן?", music: { s: "w G4+B4+E5", b: "w G2+C3+E3" }, options: ["ספטאקורד גדול על דו", "נונאקורד על מי", "קוורטות מסול"], answer: 0, is: [{ rule: "chords", are: ["M7"] }], why: "שני הצלילים המשותפים מדביקים את המשולשים, ולכן שומעים אקורד אחד." },
        { kind: "quiz", key: "סיום", prompt: "למה האקורד האחרון נשמע כמו סוף?", music: { meter: [4, 4], s: "h C5+E5+A5 Bb4+D5+G5 | w A4+C5+F5", b: "h D3+F#3+B3 Eb3+G3+C4 | w F3+A3+C4", bpm: 56 }, options: ["שתי הידיים מנגנות אותו משולש", "הוא הגבוה ביותר", "הוא הדיסוננטי ביותר"], answer: 0, is: [{ rule: "kinds", are: ["poly", "poly", "M"] }], why: "לה מינור מעל סי מינור, סול מינור מעל דו מינור, ואז פה מז׳ור בשתי הידיים." },
      ],
    },
    {
      id: "open",
      title: "למחברת",
      instructions: "בלי בדיקה. ליד הפסנתר.",
      items: [
        {
          kind: "open",
          prompt: "כתבו שמונה תיבות שבהן כל יד מנגנת רק משולשים.",
          steps: [
            "יד שמאל: שלושה משולשים מז׳וריים בלבד, עם הקווינטה בבס.",
            "יד ימין: מנגינה, וכל צליל שלה הוא ראש של משולש.",
            "סמנו ליד כל אקורד כמה צעדים במעגל מפרידים בין הידיים.",
            "סדרו את התיבות כך שהמרחק יגדל עד התיבה השישית, ואז ייעלם.",
          ],
        },
      ],
    },
  ],
};
