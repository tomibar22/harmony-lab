import type { TcWorkbook } from "../workbook/tasks";

const CYCLES = ["קווינטות", "טרצות", "סקונדות", "טריטון"];

export const TC13: TcWorkbook = {
  unit: 13,
  title: "כיוון הרמוני",
  lede: "לאן האקורד הולך, ומי מושך אותו.",
  exercises: [
    {
      id: "ear",
      title: "לשמוע לאן",
      instructions: "נגנו, הקשיבו לקולות החיצוניים, ורק אז ענו.",
      items: [
        { kind: "ear", prompt: "מה קורה למתח בשלושת האקורדים?", meter: [4, 4], s: "h G4+C5+E5 F4+B4+E5 | w F4+A4+D5", b: "h C3 C#3 | w D3", bpm: 56, options: ["עולה ואז יורד", "יורד ואז עולה", "נשאר אותו דבר"], answer: 0, is: [{ rule: "curve", shape: "arch" }], why: "שני משולשים, וביניהם אקורד עם חצאי טונים וטריטון." },
        { kind: "ear", prompt: "הקול העליון דיסוננטי באקורד הראשון. מה הוא עושה בשני?", meter: [4, 4], s: "h C5 C5", a: "h F4+Ab4 Eb4+Ab4", b: "h Db3 Ab2", bpm: 52, options: ["נשאר", "עולה בצעד", "יורד בצעד"], answer: 0, is: [{ rule: "kinds", are: ["M7", "M"] }, { rule: "hold", notes: "C" }], why: "דו היה ספטימה גדולה מעל רה♭, ונעשה טרצה מעל לה♭. ההרמוניה זזה במקומו." },
        { kind: "ear", prompt: "מה עושה התיבה השנייה?", meter: [4, 4], s: "q F4+A4+C5 G4+Bb4+D5 Ab4+C5+Eb5 G4+C5+E5 | G4+C5+E5 Ab4+C5+Eb5 G4+Bb4+D5 F4+A4+C5", b: "q F2 G2 Ab2 C3 | C3 Ab2 G2 F2", bpm: 80, options: ["הולכת אחורה באותה דרך", "חוזרת על הראשונה", "עוברת לסולם אחר"], answer: 0, is: [{ rule: "rootline", notes: "F G Ab C C Ab G F" }], why: "פה, סול, לה♭, דו, ובחזרה עד פה." },
        { kind: "ear", prompt: "איך זזים הקולות החיצוניים?", meter: [4, 4], s: "h A4+C5+E5 F4+B4+D5 | w E4+A4+C5", b: "h C3 G3 | w A3", bpm: 60, options: ["זה מול זה", "יחד", "רק אחד זז"], answer: 0, is: [{ rule: "contrary" }], why: "למעלה מי, רה, דו. הבס עולה, והידיים מתקרבות." },
      ],
    },
    {
      id: "label",
      title: "צעדי השורש",
      instructions: "הקישו על אקורד ובחרו איך השורש הגיע אליו.",
      items: [
        { kind: "label", key: "במצב יסוד", prompt: "השורש נמצא בבס.", ask: "cycle", palette: CYCLES, meter: [4, 4], s: "h F#4+A4+D5 G4+B4+D5 | G4+Bb4+Eb5 F4+A4+C5 | w F#4+B4+D#5", b: "h D3 G2 | Eb3 F2 | w B2", bpm: 60, why: "רה–סול, סול–מי♭, מי♭–פה, פה–סי. ארבעה צעדים, וכל אחד ממחזור אחר." },
        { kind: "label", key: "הבס מטעה", prompt: "הבס כמעט לא זז. מצאו את השורשים.", ask: "cycle", palette: CYCLES, meter: [4, 4], s: "h E4+A4+C5 F4+A4+C5 | F4+Bb4+D5 G4+C5+E5 | w F#4+A#4+C#5", b: "h C3 C3 | D3 E3 | w C#3", bpm: 60, why: "לה, פה, סי♭, דו, פה♯. קו בס חלק יכול להסתיר צעדים גדולים." },
      ],
    },
    {
      id: "tap",
      title: "למצוא את הרגע",
      instructions: "הקישו על כל האקורדים שמתאימים.",
      items: [
        { kind: "tap", key: "סקונדות", prompt: "לאילו אקורדים השורש הגיע בצעד של סקונדה?", find: { cycle: "seconds" }, meter: [4, 4], s: "h E4+G4+C5 F4+A4+D5 | F4+Bb4+D5 Eb4+Ab4+C5 | w Eb4+G4+C5", b: "h C3 D3 | Bb2 Ab2 | w C3", bpm: 60, why: "דו לרה, וסי♭ ללה♭. שני הצעדים האחרים הם טרצות." },
        { kind: "tap", key: "מנוחה", prompt: "קטע חריף. אילו אקורדים הם מקום מנוחה, בלי טריטון ובלי חצאי טונים?", find: { is: "calm" }, meter: [4, 4], s: "h E4+A4+Eb5 E4+A4+C5 | D4+G4+C#5 D4+G4+B4 | w C4+F4+B4", b: "h Bb2 A2 | Ab2 G2 | w F#2", bpm: 60, why: "לה מינור וסול מז'ור. הבס יורד בחצאי טונים, ופעמיים הכול מסתדר לרגע." },
      ],
    },
    {
      id: "write",
      title: "לתת כיוון",
      instructions: "כתבו את הקול החסר.",
      items: [
        { kind: "write", key: "בס נגד הזרם", prompt: "כתבו בס שזז תמיד הפוך מהקול העליון. הוא יכול להיות כל צליל של המשולש.", open: ["b"], meter: [4, 4], s: "h E4+G4+C5 F4+Bb4+D5 | G4+B4+E5 F4+Bb4+D5 | w E4+G4+C5", b: "h C3 Bb2 | G2 Bb2 | w C3", bpm: 60, want: [{ rule: "chords", are: ["Mm"] }, { rule: "contrary" }], why: "למעלה קשת, למטה קערה. שני הקווים מסבירים את האקורדים שביניהם." },
        { kind: "write", key: "קול פנימי", prompt: "כתבו קול אלט שזז לכל היותר טון בכל צעד, ומשלים משולש בכל אקורד.", open: ["a"], meter: [4, 4], s: "h C5 C5 | C5 Db5 | w C5", a: "h E4 Eb4 | F4 F4 | w E4", b: "h C3+G3 Ab2+Ab3 | F2+Ab3 Db3+Ab3 | w C3+G3", bpm: 60, want: [{ rule: "chords", are: ["Mm"] }, { rule: "leap", max: 2, voices: ["a"] }], why: "השורשים קופצים, והאלט כמעט עומד. כך אקורדים רחוקים מתחברים." },
        { kind: "write", key: "לפתור", prompt: "כתבו את הקול העליון. בתחילת כל אחת משתי התיבות הראשונות הוא יוצר ספטאקורד גדול, ומיד אחריו משולש.", open: ["s"], meter: [4, 4], s: "h A4 Bb4 | D5 C5 | w C5", a: "h D4+F4 D4+F4 | G4+Bb4 Eb4+G4 | w F4+A4", b: "h Bb2 Bb2 | Eb3 C3 | w F2", bpm: 60, want: [{ rule: "kinds", are: ["M7", "M", "M7", "m", "M"] }], why: "לה עולה לסי♭, רה יורד לדו. פעם פתרון למעלה, פעם למטה." },
      ],
    },
    {
      id: "hunt",
      title: "איפה אבד הכיוון",
      instructions: "הקישו על המקום שבו קרה משהו, או קבעו שהכול תקין.",
      items: [
        { kind: "hunt", key: "טרצות", prompt: "השורש היה אמור לזוז רק בטרצות.", want: [{ rule: "chords", are: ["Mm"] }, { rule: "roots", cycle: ["thirds"] }], plant: "roots", meter: [4, 4], s: "h F4+A4+C5 E4+A4+C#5 | F4+A4+C5 F4+A4+D5 | w E4+G4+C5", b: "h F2 A2 | F2 D3 | w C3", bpm: 60, fix: { s: "h F4+A4+C5 E4+A4+C#5 | F4+A4+C5 F4+A4+D5 | w F4+Bb4+D5", b: "h F2 A2 | F2 D3 | w Bb2" }, why: "רה מינור הלך לדו, צעד של סקונדה. סי♭ היה ממשיך את השרשרת." },
        { kind: "hunt", key: "חצאי טונים", prompt: "כל קול היה אמור לזוז רק בחצאי טונים.", want: [{ rule: "leap", max: 1 }], plant: "leap", meter: [4, 4], s: "h G4 G#4 | A4 Bb4 | w B4", a: "h D4 C#4 | C4 C#4 | w E4", b: "h B2 Bb2 | A2 G#2 | w G2", bpm: 60, fix: { s: "h G4 G#4 | A4 Bb4 | w B4", a: "h D4 C#4 | C4 C#4 | w D4", b: "h B2 Bb2 | A2 G#2 | w G2" }, why: "הקול האמצעי קפץ למי במקום לעלות לרה. שני הקולות האחרים עשו את שלהם." },
        { kind: "hunt", key: "נגד", prompt: "הקולות החיצוניים היו אמורים לזוז תמיד זה מול זה.", want: [{ rule: "contrary" }], plant: null, meter: [4, 4], s: "h E4+A4+C5 D4+G4+B4 | C4+F4+A4 E4+G4+C5 | w G4+B4+D5", b: "h A2 B2 | C3 A2 | w G2", bpm: 60, why: "כשאחד יורד השני עולה, מההתחלה ועד הסוף." },
      ],
    },
    {
      id: "quiz",
      title: "לעומת מה",
      instructions: "נגנו, השוו וענו.",
      items: [
        { kind: "quiz", key: "מנוחה", prompt: "שתי הגרסאות מסתיימות באותו אקורד. באיזו מהן הוא נשמע כמו מנוחה?", scores: [{ meter: [4, 4], s: "h E4+G4+C5 D4+G4+B4 | w E4+A4+D5", b: "h C3 G2 | w C3", bpm: 60 }, { meter: [4, 4], s: "h F4+B4+E5 Eb4+A4+D5 | w E4+A4+D5", b: "h Bb2 Ab2 | w C3", bpm: 60 }], options: ["הראשונה", "השנייה"], answer: 1, is: [{ rule: "kinds", are: ["both", "both", "calm"] }], why: "אחרי משולשים הוא נשאר פתוח. אחרי שני אקורדים חריפים הוא הדבר הרגוע ביותר בסביבה." },
        { kind: "quiz", key: "מה חסר", prompt: "השרשרת מופיעה פעמיים. איזה שורש הושמט בפעם השנייה?", music: { meter: [4, 4], s: "q C4+E4+A4 D4+F4+A4 D4+G4+Bb4 E4+G4+C5 | w F4+A4+C5 | q E4+A4+C5 F4+A4+D5 h E4+G4+C5 | w F4+A4+C5", b: "q A2 D3 G2 C3 | w F2 | q A2 D3 h C3 | w F2", bpm: 80 }, options: ["סול", "רה", "דו"], answer: 0, is: [{ rule: "rootline", notes: "A D G C F A D C F" }], why: "לה, רה, סול, דו, פה. ואז לה, רה, דו, פה." },
        { kind: "quiz", key: "מה מחזיק", prompt: "שלושה אקורדים בלי קשר בין השורשים. מה מחבר אותם?", music: { meter: [4, 4], s: "h E4+G4+B4 F#4+A#4+C#5 | w G#4+B4+E5", b: "h E3 D3 | w C3", bpm: 60 }, options: ["הקולות החיצוניים מתרחקים", "צליל אחד נשאר בכל האקורדים", "השורשים זזים בקווינטות"], answer: 0, is: [{ rule: "contrary" }], why: "למעלה סי, דו♯, מי. למטה מי, רה, דו." },
      ],
    },
    {
      id: "open",
      title: "למחברת",
      instructions: "בלי בדיקה. ליד הפסנתר.",
      items: [
        {
          kind: "open",
          prompt: "כתבו שמונה תיבות שבהן אותו אקורד מופיע פעמיים, פעם כמתח ופעם כמנוחה.",
          steps: [
            "בחרו אקורד אחד עם דיסוננס אחד, למשל ספטאקורד גדול.",
            "בארבע התיבות הראשונות הקיפו אותו במשולשים. שימו אותו לפני הסוף.",
            "בארבע האחרונות הקיפו אותו באקורדים חריפים, וסיימו עליו.",
            "כתבו את הקולות החיצוניים קודם, וודאו שהם זזים זה מול זה לפחות בחצי מהצעדים.",
          ],
        },
      ],
    },
  ],
};
