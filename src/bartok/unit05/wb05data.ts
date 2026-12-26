import type { TcWorkbook } from "../../twentieth/workbook/tasks";

const WHERE = ["אחרי החלק הארוך", "באמצע", "אחרי החלק הקצר"];

export const BB05: TcWorkbook = {
  unit: 5,
  title: "חתך הזהב",
  lede: "לשמוע, למצוא ולכתוב שיא במקום הנכון.",
  exercises: [
    {
      id: "ear",
      title: "איפה השיא?",
      instructions: "בכל קטע 16 פעימות. ספרו עד הצליל הגבוה ביותר.",
      items: [
        { kind: "ear", prompt: "איפה הגיע השיא?", meter: [4, 4], s: "q G4 B4 A4 C5 | B4 D5 C5 D5 | C5 E5 G5 E5 | D5 B4 h G4", b: "w G2+D3 | G2+D3 | C3+G3 | D3+G3", bpm: 116, options: WHERE, answer: 0, is: [{ rule: "golden", sign: "+", within: 0.5 }], why: "עשר פעימות, ואז סול הגבוה. 10 מתוך 16." },
        { kind: "ear", prompt: "איפה הגיע השיא?", meter: [4, 4], s: "q F4 A4 Bb4 C5 | D5 E5 F5 D5 | C5 D5 Bb4 C5 | A4 G4 h F4", b: "w F2+C3 | Bb2+F3 | C3+G3 | F2+C3", bpm: 116, options: WHERE, answer: 2, is: [{ rule: "golden", sign: "-", within: 0.5 }], why: "שש פעימות עד פה הגבוה, ועשר אחריו." },
        { kind: "ear", prompt: "ובמנגינה הזאת?", meter: [4, 4], s: "q A4 C5 B4 D5 | C5 E5 D5 F5 | h A5 q F5 D5 | E5 C5 h A4", b: "w A2+E3 | A2+E3 | D3+A3 | A2+E3", bpm: 116, options: WHERE, answer: 1, why: "שמונה מכל צד. לה הגבוה פותח את התיבה השלישית." },
      ],
    },
    {
      id: "tap",
      title: "להקיש על החתך",
      instructions: "ספרו רבעים והקישו על הצליל שבו מתחיל החלק השני.",
      items: [
        { kind: "tap", key: "חיובי", prompt: "13 רבעים. הקישו על הצליל הראשון אחרי 8.", find: { cols: [8] }, s: "q E4 G4 F#4 A4 G4 B4 A4 C5 D5 B4 A4 F#4 E4", bpm: 120, why: "אחרי שמונה צלילים מגיע רה, הגבוה מכולם. נשארו חמישה." },
        { kind: "tap", key: "שני חתכים", prompt: "21 שמיניות. הקישו על הצלילים שבהם נופלים שני החתכים: אחרי 8 ואחרי 13.", find: { cols: [8, 13] }, s: "e D4 E4 G4 A4 B4 A4 B4 D5 E5 D5 B4 D5 E5 G5 E5 D5 B4 A4 B4 G4 D4", bpm: 72, why: "אחרי 8 בא מי, שיא קטן. אחרי 13 בא סול, השיא הגדול." },
      ],
    },
    {
      id: "quiz",
      title: "עם עיפרון",
      instructions: "כפלו ב־0.618 ועגלו.",
      items: [
        { kind: "quiz", key: "ניגודים", prompt: "בחלק הראשון 93 תיבות. באיזו תיבה תחפשו את הרפריזה?", options: ["57", "47", "70"], answer: 0, why: "93 כפול 0.618 הם 57.5." },
        { kind: "quiz", key: "חתך בתוך חתך", prompt: "בפרק האחרון של הסונטה לשני פסנתרים הנושא נמשך 43 תיבות וחצי, והחתך שלו אחרי 27 וחצי. לפי אותו יחס, איפה החתך של החלק הארוך?", options: ["אחרי 17", "אחרי 14", "אחרי 21"], answer: 0, why: "27.5 כפול 0.618 הם 17. בכל רמה אותו יחס." },
        { kind: "quiz", key: "חשד", prompt: "מצאתם שכניסת החצוצרה בסימפוניה נופלת בדיוק ב־0.618. מה כדאי לבדוק קודם?", options: ["כמה מאורעות חשובים אחרים יש בפרק", "באיזו טונליות החצוצרה", "כמה נגנים בתזמורת"], answer: 0, why: "ככל שיש יותר מאורעות, גדל הסיכוי שאחד מהם ייפול שם במקרה." },
      ],
    },
    {
      id: "write",
      title: "לכוון את השיא",
      instructions: "השלימו את הצלילים החסרים. השיא הוא הצליל הגבוה ביותר, והוא מופיע פעם אחת.",
      items: [
        { kind: "write", key: "חיובי", prompt: "שמונה רבעים ברה דורי. השיא צריך להגיע אחרי 5.", open: ["s"], hints: { s: [0, 1, 7] }, meter: [4, 4], s: "q D4 F4 E4 G4 | A4 C5 A4 D4", b: "h D3+A3 G2+D3 | A2+E3 D3+A3", bpm: 96, want: [{ rule: "golden", sign: "+", within: 0.3 }, { rule: "peak", voices: ["s"] }, { rule: "scale", tonic: "D", scale: "dorian" }, { rule: "leap", max: 7 }], why: "חמישה צלילים עולים אל הגבוה, ושלושה יורדים ממנו." },
        { kind: "write", key: "שלילי", prompt: "שמונה רבעים בסול מיקסולידי. הפעם השיא אחרי 3.", open: ["s"], hints: { s: [0, 6, 7] }, meter: [4, 4], s: "q G4 B4 A4 D5 | C5 B4 A4 G4", b: "h G2+D3 F2+C3 | C3+G3 G2+D3", bpm: 96, want: [{ rule: "golden", sign: "-", within: 0.3 }, { rule: "peak", voices: ["s"] }, { rule: "scale", tonic: "G", scale: "mixolydian" }, { rule: "leap", max: 7 }], why: "שלושה צלילים ומגיעים. אחר כך יש חמישה צלילים לרדת." },
      ],
    },
    {
      id: "hunt",
      title: "שיא שלא בזמן",
      instructions: "הקישו על המקום שבו התוכנית השתבשה, או קבעו שהכול תקין.",
      items: [
        { kind: "hunt", key: "חיובי", prompt: "התוכנית: 13 רבעים, השיא אחרי 8.", want: [{ rule: "golden", sign: "+", within: 0.5 }], plant: "golden", s: "q C4 E4 D4 G4 A4 E5 D5 C5 B4 A4 G4 E4 C4", bpm: 120, fix: { s: "q C4 E4 D4 G4 E4 A4 G4 C5 E5 C5 A4 G4 C4" }, why: "מי הגבוה הגיע אחרי 5. זה החתך השלילי, והירידה נעשתה ארוכה מדי." },
        { kind: "hunt", key: "שלילי", prompt: "התוכנית: 13 רבעים, השיא אחרי 5.", want: [{ rule: "golden", sign: "-", within: 0.5 }], plant: null, s: "q F4 A4 G4 Bb4 C5 F5 E5 C5 D5 Bb4 A4 G4 F4", bpm: 120, why: "חמישה צלילים, ואז פה הגבוה. אחריו ירידה של שמונה." },
        { kind: "hunt", key: "חיובי, עם בס", prompt: "התוכנית: 16 רבעים, השיא אחרי 10.", want: [{ rule: "golden", sign: "+", within: 0.5 }], plant: "golden", meter: [4, 4], s: "q E4 F#4 G4 F#4 | G4 A4 B4 A4 | B4 D5 C5 D5 | B4 E5 h E4", b: "w E3+B3 | G2+D3 | G2+D3 | E3+B3", bpm: 116, fix: { s: "q E4 F#4 G4 F#4 | G4 A4 B4 A4 | B4 D5 E5 D5 | B4 G4 h E4", b: "w E3+B3 | G2+D3 | G2+D3 | E3+B3" }, why: "מי הגבוה הגיע רק אחרי 13. אחריו נשאר צליל אחד, והסיום נשמע חתוך." },
      ],
    },
    {
      id: "open",
      title: "למחברת",
      instructions: "בלי בדיקה. ליד הפסנתר, ועם סרגל.",
      items: [
        {
          kind: "open",
          prompt: "קחו קטע שאתם אוהבים, של כל מלחין, ובדקו איפה השיא שלו.",
          steps: [
            "ספרו תיבות. אם המשקל מתחלף, ספרו פעימות.",
            "רשמו את כל המאורעות החשובים, לפני שאתם מחשבים.",
            "עכשיו כפלו ב־0.618 וב־0.382. מה נופל שם?",
            "נסו לנגן את הקטע בלי שתיים מהתיבות שלפני השיא. מה השתנה?",
          ],
        },
      ],
    },
  ],
};
