import type { TcWorkbook } from "../workbook/tasks";

const TWO = ["הראשון", "השני"];
const ADD = ["נקי", "2", "4", "6"];

export const TC09: TcWorkbook = {
  unit: 9,
  title: "צלילים מוספים",
  lede: "לזהות את האורח, ולהחליט איפה הוא יושב.",
  exercises: [
    {
      id: "ear",
      title: "יש אורח?",
      instructions: "הקשיבו אם המשולש חלק, או שמשהו נדחק אליו.",
      items: [
        { kind: "ear", prompt: "מה שומעים?", s: "w F#4+A4+B4", b: "w D3+A3", bpm: 60, options: ["משולש נקי", "משולש עם תוספת"], answer: 1, is: [{ rule: "chords", are: ["add6"] }], why: "רה מז׳ור, ולידו סי." },
        { kind: "ear", prompt: "מה שומעים?", s: "w G4+Bb4+Eb5", b: "w Eb3+Bb3", bpm: 60, options: ["משולש נקי", "משולש עם תוספת"], answer: 0, is: [{ rule: "chords", are: ["M"] }], why: "מי♭ מז׳ור, בלי שום סקונדה." },
        { kind: "ear", prompt: "באיזה אקורד התוספת חריפה?", meter: [4, 4], s: "h F4+G4+C5 A4+Bb4+C5", b: "h F3+A3 F3", bpm: 52, options: TWO, answer: 1, is: [{ rule: "kinds", are: ["add2", "add4"] }], why: "סי♭ נמצא חצי טון מלה. בראשון סול רחוק טון גם מפה וגם מלה." },
        { kind: "ear", prompt: "אותם צלילים פעמיים. באיזה אקורד הצליל הזר נמצא בבס?", meter: [4, 4], s: "h G4+Bb4+D5+A4 G4+Bb4+D5", b: "h G2 A2", bpm: 52, options: TWO, answer: 1, is: [{ rule: "chords", are: ["added", "add2"] }, { rule: "bass", notes: "G A" }], why: "סול מינור עם לה. פעם לה בפנים, פעם הוא לבדו למטה." },
      ],
    },
    {
      id: "label",
      title: "מה נוסף",
      instructions: "המשולש עומד תמיד על הבס. הקישו על אקורד ובחרו את התוספת.",
      items: [
        { kind: "label", key: "מז׳ור", prompt: "חמישה משולשים מז׳וריים.", ask: "added", palette: ADD, meter: [4, 4], s: "h B4+D5+E5 G4+A4+C5 | F#4+A4+D5 D4+Eb4+F4 | w B4+C#5+E5", b: "h G2 F2+C3 | D3 Bb2 | w A2+E3", bpm: 56, why: "מי לסול, סול לפה, כלום לרה, מי♭ לסי♭, סי ללה." },
        { kind: "label", key: "מינור", prompt: "עכשיו מינוריים.", ask: "added", palette: ADD, meter: [4, 4], s: "h C5+D5+E5 G4+B4+C#5 | F4+A4+E4 A4+C#5+F#5 | w Eb4+G4+F4", b: "h A2 E3 | D3 F#2 | w C3", bpm: 56, why: "קוורטה ללה מינור, סקסטה למי, סקונדה לרה, כלום לפה♯, קוורטה לדו. במינור הקוורטה היא המתונה. הסקונדה נמצאת חצי טון מהטרצה, והסקסטה יוצרת איתה טריטון." },
      ],
    },
    {
      id: "tap",
      title: "למצוא",
      instructions: "הקישו על כל האקורדים שמתאימים.",
      items: [
        { kind: "tap", key: "6", prompt: "אילו משולשים קיבלו סקסטה?", find: { is: "add6" }, meter: [4, 4], s: "h G4+B4+E5 F4+A4+D5 | E4+G4+D5 A4+C5+D5 | w D4+F#4+B4", b: "h G2+D3 Bb2 | C3 F2 | w D3+A3", bpm: 56, why: "סול עם מי, פה עם רה, רה עם סי. השני הוא ספטאקורד גדול על סי♭, והשלישי דו עם סקונדה." },
        { kind: "tap", key: "חיכוך", prompt: "איפה התוספת חריפה?", find: { holds: "sharp" }, meter: [4, 4], s: "h E4+F4+G4 E4+G4+A4 | F#4+G4+A4 F4+G4+A4 | w G4+A4+C#5+E5", b: "h C3 C3 | D3 F2+C3 | w A2", bpm: 56, why: "קוורטה מעל משולש מז׳ורי, פעם על דו ופעם על רה. באחרון סול הוא ספטימה קטנה, והאקורד נשאר בלי חצאי טונים." },
      ],
    },
    {
      id: "build",
      title: "להזמין אורחים",
      instructions: "הקלידים האפורים כבר מוחזקים.",
      items: [
        { kind: "keys", key: "סקסטה", prompt: "הוסיפו למשולש סי♭ מז׳ור את הסקסטה שלו.", given: "Bb3 D4 F4", range: ["A3", "C5"], flats: true, want: [{ rule: "chords", are: ["add6"] }], model: "Bb3 D4 F4 G4", why: "סול, טון מעל פה. ביחד הם גם סול מינור עם ספטימה." },
        { kind: "keys", key: "שני אורחים", prompt: "הוסיפו סקונדה וסקסטה גם יחד.", given: "E3 G#3 B3", range: ["E3", "E5"], want: [{ rule: "chords", are: ["add62"] }], model: "E3 G#3 B3 C#4 F#4", why: "דו♯ ופה♯. חמשת הצלילים יחד הם סולם פנטטוני." },
        { kind: "keys", key: "לבד למטה", prompt: "משולש פה כבר למעלה. שימו בבס את הסקונדה שלו, ושום צליל אחר.", given: "A4 C5 F5", range: ["E3", "F5"], want: [{ rule: "bass", notes: "G" }, { rule: "count", n: 4 }, { rule: "has", notes: "G A C F" }], model: "G3 A4 C5 F5", why: "פה מעל סול. אקורד שמרחף ולא נוחת." },
      ],
    },
    {
      id: "write",
      title: "לשלב בקטע",
      instructions: "כתבו את הקול החסר.",
      items: [
        { kind: "write", key: "סקסטות", prompt: "כתבו את הקול העליון: הסקסטה של כל משולש.", open: ["s"], meter: [4, 4], s: "h A4 D5 | G4 C5 | w D5", a: "h E4+G4 A4+C5 | D4+F4 G4+Bb4 | w A4+C5", b: "h C3 F2 | Bb2 Eb3 | w F2", bpm: 63, want: [{ rule: "chords", are: ["add6"] }], why: "קו עליון שלם שבנוי רק מצלילים שלא שייכים למשולשים." },
        { kind: "write", key: "בס זר", prompt: "כתבו בס שלא שייך לאף משולש, בלי דיסוננס חריף. רק באקורד האחרון הוא חוזר הביתה, אל דו.", open: ["b"], meter: [4, 4], s: "h G4 A4 | C5 B4 | w C5", a: "h C4+E4 C4+F4 | E4+A4 D4+G4 | w E4+G4", b: "h D3 G2 | D3 A2 | w C3", bpm: 63, want: [{ rule: "kinds", are: ["added", "added", "added", "added", "M"] }, { rule: "without", tension: ["sharp"] }, { rule: "close", notes: "C E G", bass: "C" }], why: "הבס יושב טון מאחד הצלילים, אף פעם לא חצי טון. ההגעה לדו נשמעת גדולה דווקא כי חיכו לה." },
        { kind: "write", key: "לסירוגין", prompt: "הקול העליון מוסיף סקונדה, סקסטה, סקונדה, סקסטה, ומסיים במשולש נקי.", open: ["s"], meter: [4, 4], s: "h A4 A4 | E5 E5 | w C5", a: "h B3+D4 E4+G4 | F#4+A4 B4+D5 | w E4+G4", b: "h G2 C3 | D3 G2 | w C3", bpm: 63, want: [{ rule: "kinds", are: ["add2", "add6", "add2", "add6", "M"] }, { rule: "leap", max: 7, voices: ["s"] }], why: "לה ואז מי, כל אחד פעמיים ובשני תפקידים." },
      ],
    },
    {
      id: "hunt",
      title: "אורח לא קרוא",
      instructions: "הקישו על המקום שבו קרה משהו, או קבעו שהכול תקין.",
      items: [
        { kind: "hunt", key: "רך", prompt: "כל התוספות היו אמורות להיות מתונות.", want: [{ rule: "without", tension: ["sharp"] }], plant: "without", meter: [4, 4], s: "h E4+G4+A4 A4+C5+D5 | B4+C5+D5 F4+A4+G4 | w E4+G4+D5", b: "h C3 F2+C3 | G2 F2 | w C3", bpm: 60, fix: { s: "h E4+G4+A4 A4+C5+D5 | B4+D5+E5 F4+A4+G4 | w E4+G4+D5", b: "h C3 F2+C3 | G2 F2 | w C3" }, why: "דו נדחק ליד סי. בסול מז׳ור הקוורטה מתנגשת עם הטרצה, והסקסטה הייתה מחליקה." },
        { kind: "hunt", key: "הכול 6", prompt: "כל אקורד היה אמור להיות משולש עם סקסטה.", want: [{ rule: "chords", are: ["add6"] }], plant: "chords", meter: [4, 4], s: "h F#4+A4+B4 B4+D5+E5 | C#5+E5+F#5 A4+D5+F#5 | w F#4+A4+B4", b: "h D3 G2 | A2 D3 | w D3", bpm: 60, fix: { s: "h F#4+A4+B4 B4+D5+E5 | C#5+E5+F#5 A4+B4+F#5 | w F#4+A4+B4", b: "h D3 G2 | A2 D3 | w D3" }, why: "כאן נשאר משולש נקי, ופתאום הוא זה שנשמע חשוף." },
        { kind: "hunt", key: "בס עצמאי", prompt: "בכל אקורד חוץ מהאחרון הבס היה אמור להיות צליל זר.", want: [{ rule: "kinds", are: ["added", "added", "added", "added", "M"] }], plant: null, meter: [4, 4], s: "h F4+Bb4+D5 G4+Bb4+Eb5 | F4+A4+C5 G4+Bb4+Eb5 | w F4+Bb4+D5", b: "h C3 F2 | G2 F2 | w Bb2", bpm: 60, why: "סי♭ מעל דו, מי♭ מעל פה, פה מעל סול. הבס מגיע לשורש רק בסוף." },
      ],
    },
    {
      id: "quiz",
      title: "להחליט",
      instructions: "נגנו, השוו וענו.",
      items: [
        { kind: "quiz", key: "איזה שם", prompt: "איך נכון יותר לקרוא לאקורד השני כאן?", music: { meter: [4, 4], s: "h C5 B4", a: "h E4+F#4 D4+E4", b: "h D3+A3 G2+G3", bpm: 56 }, options: ["סול מז׳ור עם סקסטה", "מי מינור עם ספטימה", "רה עם סקונדה"], answer: 0, is: [{ rule: "chords", are: ["add6"], cols: [1] }], why: "הבס יורד קווינטה מרה אל סול, ולכן שומעים אותו כשורש." },
        { kind: "quiz", key: "איפה ברור", prompt: "באיזו גרסה הכי קל לשמוע משולש שלם ומתחתיו צליל זר?", scores: [{ s: "w D4+F#4+A4", b: "w E2" }, { s: "w A4+D5", b: "w E3+F#3" }, { s: "w E4+F#4+A4+D5" }], options: ["הראשונה", "השנייה", "השלישית"], answer: 0, is: [{ rule: "low", min: 12 }], why: "המשולש צפוף ומרוחק, והבס לבדו." },
        { kind: "quiz", key: "פיצול", prompt: "מה מיוחד באקורד הזה?", music: { s: "w F4+D5+F#4", b: "w D3+A3" }, options: ["יש בו טרצה גדולה וקטנה יחד", "אין בו קווינטה", "הוא בנוי מקוורטות"], answer: 0, is: [{ rule: "has", notes: "F F# D A" }], why: "פה ופה♯ מעל אותו שורש. מז׳ור ומינור לא מתחלפים, אלא נשמעים יחד." },
      ],
    },
    {
      id: "open",
      title: "למחברת",
      instructions: "בלי בדיקה. ליד הפסנתר.",
      items: [
        {
          kind: "open",
          prompt: "קחו שיר פשוט של שלושה אקורדים, וכתבו לו שלוש גרסאות.",
          steps: [
            "בראשונה כל אקורד מקבל תוספת מתונה אחת.",
            "בשנייה התוספות נמצאות רק בבס, והמשולשים צפופים למעלה.",
            "בשלישית כל אקורד מקבל את אותה תוספת חריפה.",
            "בחרו לכל גרסה מהירות ועוצמה אחרת, וכתבו למה.",
          ],
        },
      ],
    },
  ],
};
