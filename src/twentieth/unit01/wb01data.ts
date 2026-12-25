import type { TcWorkbook } from "../workbook/tasks";

const WORDS = ["פתוח", "רך", "קוורטה", "מתון", "טריטון", "חריף"];
const EAR = ["קונסוננס פתוח", "קונסוננס רך", "דיסוננס מתון", "דיסוננס חריף"];

export const TC01: TcWorkbook = {
  unit: 1,
  title: "מרווחים ומתח",
  lede: "שומעים מתח, מודדים אותו, ואז כותבים אותו.",
  exercises: [
    {
      id: "ear",
      title: "כמה מתח בזה",
      instructions: "האזינו לשני הצלילים, קודם בזה אחר זה ואז יחד.",
      items: [
        { kind: "ear", prompt: "לאיזו קבוצה שייך המרווח?", s: "q D4 A4 h D4+A4", options: EAR, answer: 0, why: "קווינטה זכה. חלולה ויציבה.", is: [{ rule: "path", tension: ["open"], cols: [2] }] },
        { kind: "ear", prompt: "לאיזו קבוצה שייך המרווח?", s: "q F4 E5 h F4+E5", options: EAR, answer: 3, why: "ספטימה גדולה: חצי טון פחות מאוקטבה.", is: [{ rule: "path", tension: ["sharp"], cols: [2] }] },
        { kind: "ear", prompt: "לאיזו קבוצה שייך המרווח?", s: "q G4 A4 h G4+A4", options: EAR, answer: 2, why: "סקונדה גדולה. צפופה, אבל לא נושכת.", is: [{ rule: "path", tension: ["mild"], cols: [2] }] },
        { kind: "ear", prompt: "לאיזו קבוצה שייך המרווח?", s: "q E4 C5 h E4+C5", options: EAR, answer: 1, why: "סקסטה קטנה, ההיפוך של טרצה גדולה.", is: [{ rule: "path", tension: ["soft"], cols: [2] }] },
      ],
    },
    {
      id: "label",
      title: "קבוצה לכל מרווח",
      instructions: "הקישו על תו ובחרו את הקבוצה של המרווח בין שני הקולות.",
      items: [
        { kind: "label", key: "שני קולות", prompt: "סמנו את המתח בכל מקום.", ask: "tension", palette: WORDS, meter: [4, 4], s: "h A4 B4 | C5 D5 | w C5", a: "h D4 E4 | D4 D4 | w F4", fixed: [0], bpm: 66, why: "הקו העליון עולה ויורד, אבל המתח בנוי אחרת: הוא גבוה דווקא באמצע." },
        { kind: "label", key: "שני קולות", prompt: "כאן יש גם טריטון. איפה?", ask: "tension", palette: WORDS, meter: [4, 4], s: "q E5 D5 C#5 B4 | h C5 B4 | w A4", a: "q A4 G4 G4 G4 | h D4 C4 | w D4", bpm: 66, why: "סול–דו♯ הוא הטריטון היחיד." },
        { kind: "label", key: "רחוק", prompt: "הקולות רחוקים זה מזה. הקבוצה נשארת אותה קבוצה.", ask: "tension", palette: WORDS, meter: [4, 4], s: "h E5 F5 | G5 F#5 | w E5", b: "h C3 D3 | A3 G3 | w A3", bpm: 66, why: "אוקטבה נוספת מרככת את הצליל, אבל הקבוצה לא משתנה." },
      ],
    },
    {
      id: "tap",
      title: "למיין אקורדים",
      instructions: "הקישו על כל האקורדים שמתאימים לתיאור. הקשה גם משמיעה.",
      items: [
        { kind: "tap", key: "שלושה צלילים", prompt: "באילו אקורדים יש דיסוננס חריף?", find: { holds: "sharp" }, s: "h C4+F4+G4 C4+E4+B4 D4+G4+C5 E4+G4+D5 F4+G4+E5 D4+A4+B4", bpm: 60, why: "דו–סי ופה–מי. בשאר יש רק סקונדות גדולות וספטימות קטנות." },
        { kind: "tap", key: "שלושה צלילים", prompt: "באילו אקורדים יש טריטון?", find: { holds: "tritone" }, s: "h D4+F4+B4 C4+D4+G4 E4+B4+D5 Bb3+E4+A4 C4+F#4+G4 F4+Bb4+C5", bpm: 60, why: "פה–סי, סי♭–מי, דו–פה♯. בשניים האחרונים יש גם דיסוננס חריף." },
        { kind: "tap", key: "ארבעה צלילים", prompt: "אילו אקורדים נקיים גם מחריף וגם מטריטון?", find: { is: "calm" }, s: "h D4+G4+A4+C5 C4+E4+G4+B4 E4+G4+A4+D5 D4+F4+A4+B4 C4+D4+G4+A4", bpm: 60, why: "כל הנקיים כאן נלקחו מתוך סולם פנטטוני, שאין בו חצאי טונים." },
      ],
    },
    {
      id: "build",
      title: "לבנות על המקלדת",
      instructions: "הקלידים האפורים כבר מוחזקים. הוסיפו את השאר. יש יותר מפתרון אחד.",
      items: [
        { kind: "keys", key: "שלושה צלילים", prompt: "הוסיפו שני צלילים מעל דו, כך שיהיה דיסוננס חריף ולא יהיה טריטון.", given: "C4", range: ["C4", "C5"], want: [{ rule: "count", n: 3 }, { rule: "chords", are: ["sharp"] }], model: "C4 G4 B4", why: "ספטימה גדולה או סקונדה קטנה, בלי פה♯ ובלי צליל שיוצר טריטון עם השני." },
        { kind: "keys", key: "שלושה צלילים", prompt: "הוסיפו שני צלילים מעל רה, כך שיהיה טריטון ולא יהיה דיסוננס חריף.", given: "D4", range: ["C4", "D5"], want: [{ rule: "count", n: 3 }, { rule: "chords", are: ["restless"] }], model: "D4 F4 B4", why: "הטריטון יכול להיות עם רה, או בין שני הצלילים שהוספתם." },
        { kind: "keys", key: "ארבעה צלילים", prompt: "בנו מעל פה אקורד של ארבעה צלילים שונים, בלי טריטון ובלי דיסוננס חריף.", given: "F3", range: ["F3", "F5"], want: [{ rule: "count", n: 4 }, { rule: "chords", are: ["calm"] }], model: "F3 C4 G4 D5", why: "ערימה של קווינטות עובדת תמיד, וגם כל ארבעה צלילים מתוך פנטטוני." },
        { kind: "keys", key: "פיזור", prompt: "האקורד דו–מי–סול–סי צפוף מדי. בנו אותו שוב מעל דו נמוך: בין שני הצלילים הנמוכים קווינטה לפחות, ודו רחוק מסי ביותר מאוקטבה.", given: "C3", range: ["C3", "C5"], want: [{ rule: "count", n: 4 }, { rule: "has", notes: "C E G B" }, { rule: "chords", are: ["M7"] }, { rule: "low", min: 7 }, { rule: "top", notes: "B" }], model: "C3 G3 E4 B4", why: "ספטימה גדולה בתוספת אוקטבה. אותו אקורד, הרבה יותר אוויר." },
      ],
    },
    {
      id: "write",
      title: "לכתוב קו של מתח",
      instructions: "הקול הנתון מודפס. מעל כל מקום כתובה הקבוצה הרצויה. בקו שלכם אין קפיצה גדולה מקוורטה.",
      items: [
        { kind: "write", key: "עלייה", prompt: "כתבו את הקול העליון, כך שהמתח יעלה עד הסוף.", open: ["s"], words: ["פתוח", "רך", "מתון", "חריף"], meter: [4, 4], s: "h G4 B4 | D5 E5", a: "h C4 D4 | E4 F4", bpm: 66, want: [{ rule: "path", tension: ["open", "soft", "mild", "sharp"] }, { rule: "leap", max: 5, voices: ["s"] }], why: "כל צעד הוסיף מתח, והקו נשאר שיר." },
        { kind: "write", key: "קשת", prompt: "הקול העליון שוב שלכם. השיא באמצע.", open: ["s"], words: ["פתוח", "רך", "חריף", "מתון", "פתוח"], meter: [4, 4], s: "h E4 G4 | B4 A4 | w E4", a: "h A3 B3 | C4 B3 | w A3", bpm: 66, want: [{ rule: "path", tension: ["open", "soft", "sharp", "mild", "open"] }, { rule: "leap", max: 5, voices: ["s"] }], why: "המתח מגיע לשיא ונסגר בקווינטה או באוקטבה." },
        { kind: "write", key: "מלמטה", prompt: "עכשיו הקו הנמוך שלכם. סיימו במרווח פתוח.", open: ["a"], words: ["רך", "מתון", "חריף", "מתון", "פתוח"], meter: [4, 4], s: "h E5 D5 | C5 D5 | w E5", a: "h G4 E4 | Db4 C4 | w A3", bpm: 66, want: [{ rule: "path", tension: ["soft", "mild", "sharp", "mild", "open"] }, { rule: "leap", max: 5, voices: ["a"] }], why: "הקו העליון כמעט לא זז. הנמוך הוא שקובע את המתח." },
      ],
    },
    {
      id: "hunt",
      title: "התוכנית שהשתבשה",
      instructions: "לכל קטע יש תוכנית. הקישו על המקום שבו היא נשברת, או קבעו שהכול תקין.",
      items: [
        { kind: "hunt", key: "עלייה", prompt: "המתח היה אמור לעלות מאקורד לאקורד.", want: [{ rule: "curve", shape: "up" }], plant: "curve", s: "h C4+G4+C5 C4+E4+G4 C4+D4+G4 C4+F4+A4 C4+F#4+B4", bpm: 60, fix: { s: "h C4+G4+C5 C4+E4+G4 C4+D4+G4 C4+E4+Bb4 C4+F#4+B4" }, why: "אחרי אקורד עם סקונדה הגיע משולש רגוע." },
        { kind: "hunt", key: "בלי חריף", prompt: "כל האקורדים היו אמורים להיות בלי דיסוננס חריף.", want: [{ rule: "without", tension: ["sharp"] }], plant: "without", s: "h D4+G4+A4 E4+G4+D5 F4+G4+C5 E4+F4+C5 D4+G4+C5", bpm: 60, fix: { s: "h D4+G4+A4 E4+G4+D5 F4+G4+C5 E4+G4+C5 D4+G4+C5" }, why: "מי ופה צמודים: סקונדה קטנה." },
        { kind: "hunt", key: "ירידה", prompt: "המתח היה אמור לרדת מאקורד לאקורד.", want: [{ rule: "curve", shape: "down" }], plant: null, s: "h D4+G#4+C#5 D4+F#4+C#5 D4+F4+B4 D4+G4+B4 D4+A4+D5", bpm: 60, why: "כל אקורד רגוע מקודמו, עד לקווינטה ואוקטבה." },
      ],
    },
    {
      id: "quiz",
      title: "פיזור",
      instructions: "אותם צלילים, סידור אחר. נגנו והשוו לפני שעונים.",
      items: [
        { kind: "quiz", prompt: "איזה סידור מהדהד יותר?", options: ["א", "ב"], answer: 1, scores: [{ b: "w F2+A2+C3", s: "w F4" }, { b: "w F2+C3", s: "w A4+F5" }], why: "רווח של קווינטה בבס, והטרצה גבוהה. בשני האקורדים אותם צלילים." },
        { kind: "quiz", prompt: "באיזה סידור הדיסוננס נושך פחות?", options: ["א", "ב"], answer: 0, scores: [{ b: "w D3+A3", s: "w F#4+C#5" }, { s: "w C#4+D4+F#4+A4" }], why: "רה ודו♯ רחוקים זה מזה כמעט שתי אוקטבות במקום חצי טון." },
        { kind: "quiz", prompt: "מה משותף לכל האקורדים בקטע?", options: ["בכולם טריטון ואין חריף", "בכולם חריף ואין טריטון", "אין בהם אף אחד משניהם"], answer: 0, music: { s: "h C4+E4+Bb4 D4+F4+B4 Eb4+A4+C5 E4+Bb4+D5", bpm: 60 }, is: [{ rule: "chords", are: ["restless"] }], why: "חוסר מנוחה בלי קושי. אם נשארים בו הרבה זמן, מתרגלים אליו." },
      ],
    },
    {
      id: "open",
      title: "למחברת",
      instructions: "בלי בדיקה. ליד הפסנתר.",
      items: [
        {
          kind: "open",
          prompt: "כתבו קטע של שמונה אקורדים שהמתח שלו מתוכנן.",
          steps: [
            "ציירו קודם קו: איפה עולים, איפה השיא, איפה נרגעים.",
            "בחרו לכל נקודה מגירה: נקי, רק טריטון, רק חריף, או שניהם.",
            "כתבו את האקורדים. שמרו על רווח בבס.",
            "נגנו פעמיים, פעם עם קרשנדו ופעם בלי. באיזו גרסה המתח ברור יותר?",
          ],
        },
      ],
    },
  ],
};
