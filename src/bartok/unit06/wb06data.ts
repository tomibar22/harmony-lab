import type { TcWorkbook } from "../../twentieth/workbook/tasks";

const N = null;

export const BB06: TcWorkbook = {
  unit: 6,
  title: "פיבונאצ׳י והגל",
  lede: "לספור פעימות, לחתוך גלים ולכתוב אחד.",
  exercises: [
    {
      id: "ear",
      title: "לספור המתנות",
      instructions: "אקורד נכנס, והבס ממשיך לפעום. ספרו פעימות מכניסה לכניסה.",
      items: [
        { kind: "ear", prompt: "אילו אורכים שמעתם?", meters: [[2, 4], [3, 4], [5, 4], [2, 4]], s: "q G4+B4+D5 - | A4+C5+E5 - - | B4+D5+F#5 - - - - | h G4+B4+D5", b: "q G2 G2 | G2 G2 G2 | G2 G2 G2 G2 G2 | h G2", bpm: 132, options: ["2, 3, 5", "3, 3, 3", "5, 3, 2"], answer: 0, why: "כל המתנה היא סכום שתי הקודמות." },
        { kind: "ear", prompt: "אילו אורכים שמעתם?", meters: [[5, 4], [3, 4], [2, 4], [2, 4]], s: "q F4+A4+C5 - - - - | G4+Bb4+D5 - - | A4+C5+E5 - | h F4+A4+C5", b: "q F2 F2 F2 F2 F2 | F2 F2 F2 | F2 F2 | h F2", bpm: 132, options: ["2, 3, 5", "4, 4, 2", "5, 3, 2"], answer: 2, why: "ההמתנות מתקצרות, והכניסות דוחפות קדימה." },
        { kind: "ear", prompt: "הקשיבו למנגינה. היא סימטרית או גל?", meter: [4, 4], s: "q G4 A4 C5 D5 | E5 G5 G5 E5 | D5 C5 A4 G4", b: "w C3+G3 | C3+G3 | C3+G3", bpm: 104, options: ["סימטרית", "גל שהשיא שלו מאוחר", "גל שהשיא שלו מוקדם"], answer: 0, why: "מהסוף להתחלה היא נשמעת אותו דבר." },
      ],
    },
    {
      id: "label",
      title: "כמה פעימות עד הבא?",
      instructions: "כל אקורד פותח משפט. הקישו עליו ובחרו כמה רבעים יש עד האקורד הבא, או עד הסוף.",
      items: [
        { kind: "label", key: "גדל", prompt: "ארבעה משפטים.", ask: { given: ["2", N, "3", N, N, "5", N, N, N, N, "3", N, N] }, palette: ["2", "3", "5", "8"], meters: [[2, 4], [3, 4], [5, 4], [3, 4]], s: "q D4+F4+A4 G4 | E4+G4+B4 A4 G4 | F4+A4+C5 B4 A4 G4 E4 | D4+F4+A4 E4 D4", bpm: 112, why: "2, 3, 5, ושוב 3. גדלים ואז מתחילים לרדת." },
        { kind: "label", key: "גל", prompt: "כאן אין קווי תיבה. ספרו רק את הצלילים.", ask: { given: ["8", N, N, N, N, N, N, N, "5", N, N, N, N, "3", N, N, "5", N, N, N, N] }, palette: ["2", "3", "5", "8"], s: "e C4+E4+G4 D4 E4 G4 A4 G4 A4 C5 | A4+C5+E5 D5 C5 D5 E5 | G4+C5+G5 E5 D5 | A4+C5+E5 C5 A4 G4 C4", tight: true, bpm: 80, why: "13 עד השיא, שהם 8 ו־5, ואחריו 8, שהם 3 ו־5. גל של 21." },
      ],
    },
    {
      id: "quiz",
      title: "לחתוך",
      instructions: "בלי מחשבון.",
      items: [
        { kind: "quiz", key: "פוגה", prompt: "המשפט הראשון הוא עלייה של 55 תיבות. לפי אותו עיקרון, איפה יהיה בה אירוע?", options: ["אחרי 34", "אחרי 27", "אחרי 21"], answer: 0, why: "עלייה נחתכת לארוך ואז קצר: 34 ו־21." },
        { kind: "quiz", key: "ירידה", prompt: "אחרי השיא נשארו 21 תיבות. איפה תשימו הד קטן של השיא, אם הירידה היא חתך שלילי?", options: ["אחרי 8", "אחרי 13", "אחרי 10"], answer: 0, why: "קצר ואז ארוך: 8 ו־13." },
        { kind: "quiz", key: "איזה גל", prompt: "שני גלים של 13 צלילים. באיזה מהם העלייה נמשכת 8?", scores: [{ s: "q A3 C4 E4 D4 F4 E4 G4 A4 C5 A4 F4 E4 A3", bpm: 126 }, { s: "q A3 E4 D4 G4 A4 C5 B4 A4 G4 E4 F4 D4 A3", bpm: 126 }], options: ["הראשון", "השני"], answer: 0, is: [{ rule: "golden", sign: "+", within: 0.5 }], why: "בראשון דו הגבוה מגיע אחרי שמונה צלילים. בשני אחרי חמישה." },
      ],
    },
    {
      id: "write",
      title: "לכתוב גל",
      instructions: "השלימו את הצלילים החסרים.",
      items: [
        { kind: "write", key: "13 צלילים", prompt: "גל בלה מינור טבעי: השיא אחרי 8, ואף צעד לא גדול מקווינטה.", open: ["s"], hints: { s: [0, 1, 2, 3, 4, 11, 12] }, s: "q A3 C4 B3 D4 E4 G4 F4 A4 C5 A4 F4 D4 A3", bpm: 120, want: [{ rule: "golden", sign: "+", within: 0.4 }, { rule: "peak" }, { rule: "scale", tonic: "A", scale: "aeolian" }, { rule: "leap", max: 7 }], why: "הצליל התשיעי הוא הגבוה. אחריו נשארו ארבעה לירידה, ועם השיא עצמו חמישה." },
        { kind: "write", key: "בס", prompt: "עכשיו עמק ואחריו גל, בבס: השיא אחרי 8 מתוך 13. הישארו בסולם רה דורי.", open: ["b"], hints: { b: [0, 1, 2, 3, 11, 12] }, b: "q D3 C3 A2 B2 D3 E3 G3 F3 B3 A3 F3 E3 D3", bpm: 120, want: [{ rule: "golden", sign: "+", within: 0.4 }, { rule: "peak" }, { rule: "scale", tonic: "D", scale: "dorian" }, { rule: "leap", max: 7 }], why: "הירידה בהתחלה נותנת לעלייה עוד מקום." },
      ],
    },
    {
      id: "hunt",
      title: "גל שנשבר",
      instructions: "הקישו על המקום שבו התוכנית השתבשה, או קבעו שהכול תקין.",
      items: [
        { kind: "hunt", key: "21 שמיניות", prompt: "התוכנית: 13 עולות ו־8 יורדות.", want: [{ rule: "golden", sign: "+", within: 0.3 }], plant: null, s: "e D4 F4 E4 G4 F4 A4 G4 B4 A4 C5 B4 D5 C5 F5 E5 C5 D5 B4 A4 F4 D4", bpm: 80, why: "פה הגבוה הוא הצליל הארבעה עשר, אחרי 13." },
        { kind: "hunt", key: "עוד 21", prompt: "אותה תוכנית, 13 ואז 8.", want: [{ rule: "golden", sign: "+", within: 0.3 }], plant: "golden", s: "e G3 B3 A3 D4 B3 E4 D4 G4 E4 A4 B4 G4 A4 B4 D5 E5 G5 D5 B4 A4 G4", bpm: 80, fix: { s: "e G3 B3 A3 D4 B3 E4 D4 G4 E4 A4 B4 D5 E5 G5 E5 D5 B4 A4 B4 A4 G4" }, why: "השיא הגיע אחרי 16, ולירידה נשארו חמש שמיניות." },
        { kind: "hunt", key: "8 ו־5", prompt: "גל של 13 רבעים עם בס. השיא היה אמור להגיע אחרי 8.", want: [{ rule: "golden", sign: "+", within: 0.3 }], plant: "golden", meters: [[8, 4], [5, 4]], s: "q E4 G4 F#4 A4 G4 B4 D5 E5 | D5 B4 A4 F#4 E4", b: "w E3+B3 E3+B3 | h. G2+D3 h E3+B3", bpm: 112, fix: { s: "q E4 G4 F#4 A4 G4 B4 A4 D5 | E5 D5 B4 G4 E4", b: "w E3+B3 E3+B3 | h. G2+D3 h E3+B3" }, why: "מי הגיע צליל אחד מוקדם מדי, בסוף התיבה הארוכה במקום בתחילת הקצרה." },
      ],
    },
    {
      id: "open",
      title: "למחברת",
      instructions: "בלי בדיקה. ליד הפסנתר.",
      items: [
        {
          kind: "open",
          prompt: "תכננו קטע של 34 תיבות לפני שאתם כותבים צליל אחד.",
          steps: [
            "ציירו קו וסמנו עליו 21 ו־13. מה יקרה בנקודה הזאת?",
            "חתכו את העלייה ל־13 ו־8, ואת הירידה ל־5 ו־8. החליטו על אירוע קטן בכל חתך.",
            "בחרו רק שני כלים: עוצמה וגובה. כתבו אותם על הקו.",
            "עכשיו כתבו. אם המוזיקה מבקשת תיבה נוספת, תנו לה.",
          ],
        },
      ],
    },
  ],
};
