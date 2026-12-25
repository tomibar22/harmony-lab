import type { TcWorkbook } from "../workbook/tasks";

const TWO = ["הראשון", "השני"];
const FORMS = ["גדולה וגדולה", "גדולה וקטנה", "קטנה וגדולה", "קטנה וקטנה"];

export const TC10: TcWorkbook = {
  unit: 10,
  title: "סקונדות וקלאסטרים",
  lede: "צפיפות, מרחק וקצוות. שלושה כפתורים ששולטים בצבע.",
  exercises: [
    {
      id: "ear",
      title: "כמה צפוף",
      instructions: "הקשיבו לחספוס, ואז לרוחב.",
      items: [
        { kind: "ear", prompt: "איזה אקורד רך יותר?", s: "w F#4+G#4+A#4 F#4+G4+Ab4", bpm: 60, options: TWO, answer: 0, is: [{ rule: "kinds", are: ["MM", "mm"] }], why: "בראשון שני טונים. בשני שני חצאי טונים." },
        { kind: "ear", prompt: "האם אלה אותם שלושה צלילים?", meter: [4, 4], s: "h G4+A4+B4 A4+G5", b: "h - B3", bpm: 52, options: ["כן, רק פרושים אחרת", "לא"], answer: 0, is: [{ rule: "chords", are: ["MM"] }], why: "סול, לה, סי. פעם צמודים, ופעם במרחק ספטימה זה מזה." },
        { kind: "ear", prompt: "מה קורה לקלאסטר?", meter: [4, 4], s: "h A4+B4 G4+A4+B4+C5 | w F4+G4+A4+B4+C5+D5", bpm: 60, options: ["מתרחב", "מצטמצם", "עולה"], answer: 0, is: [{ rule: "curve", shape: "up" }], why: "הקצוות מתרחקים זה מזה, צעד בכל פעם. שניים, ארבעה, שישה צלילים." },
      ],
    },
    {
      id: "label",
      title: "טון או חצי טון",
      instructions: "הקישו על אקורד ובחרו את הסקונדות שלו, מלמטה למעלה.",
      items: [
        { kind: "label", key: "צמוד", prompt: "שלושה צלילים צמודים בכל אקורד.", ask: "seconds", palette: FORMS, meter: [4, 4], s: "w A4+B4+C5 | F4+G4+A4 | E4+F4+G4 | G#4+A4+Bb4", bpm: 72, why: "לה–סי–דו, פה–סול–לה, מי–פה–סול, סול♯–לה–סי♭." },
        { kind: "label", key: "פרוש", prompt: "אותו דבר בספטימות ובנונות. סדרו את הצלילים בראש זה ליד זה.", ask: "seconds", palette: FORMS, meter: [4, 4], s: "w C5 | F#5 | F4 | D5", a: "w D4 | G4 | - | C4", b: "w E3 | A3 | D3+E3 | B2", bpm: 72, why: "דו–רה–מי, פה♯–סול–לה, רה–מי–פה, סי–דו–רה." },
      ],
    },
    {
      id: "tap",
      title: "למצוא",
      instructions: "הקישו על כל המקומות שמתאימים.",
      items: [
        { kind: "tap", key: "סקונדות", prompt: "אילו אקורדים בנויים רק מסקונדות, גם אם הם פרושים?", find: { is: "seconds" }, meter: [4, 4], s: "h B4+C5+D5 G4+B4+E5 | D5 C5 | w F5", a: "h - - | C4 F4 | w G4", b: "h - - | E3 G3 | w A3", bpm: 63, why: "סי–דו–רה, דו–רה–מי, ופה–סול–לה. בשני משולש, וברביעי קוורטה וקווינטה." },
        { kind: "tap", key: "לבנים", prompt: "הקלאסטרים היו אמורים להיות לבנים. באילו נכנס קליד שחור?", find: { out: ["C", "ionian"] }, meter: [4, 4], s: "h F4+G4+A4+B4 F4+G4+A4+Bb4 | E4+F4+G4+A4 E4+F#4+G4+A4 | w D4+E4+F4+G4", bpm: 63, why: "סי♭ בשני, פה♯ ברביעי. חצי טון אחד זז, וכל הצבע השתנה." },
      ],
    },
    {
      id: "build",
      title: "לבנות משטח",
      instructions: "הקלידים האפורים כבר מוחזקים.",
      items: [
        { kind: "keys", key: "באמצע", prompt: "לה הוא האמצעי. הוסיפו שכן בכל צד, במרחק טון.", given: "A4", range: ["E4", "D5"], want: [{ rule: "chords", are: ["MM"] }, { rule: "bass", notes: "G" }], model: "G4 A4 B4", why: "סול, לה, סי." },
        { kind: "keys", key: "לפרוש", prompt: "הוסיפו פה וסול, כך שבין כל שני שכנים תהיה לפחות נונה קטנה.", given: "E3", range: ["E3", "G5"], want: [{ rule: "has", notes: "F G" }, { rule: "count", n: 3 }, { rule: "gaps", min: 13 }], model: "E3 F4 G5", why: "מי, פה, סול, כל אחד באוקטבה אחרת." },
        { kind: "keys", key: "מסגרת", prompt: "אלה הקצוות. מלאו ביניהם את כל הקלידים הלבנים.", given: "D4 B4", range: ["C4", "C5"], want: [{ rule: "scale", tonic: "C", scale: "ionian" }, { rule: "count", n: 6 }, { rule: "chords", are: ["seconds"] }, { rule: "bass", notes: "D" }, { rule: "top", notes: "B" }], model: "D4 E4 F4 G4 A4 B4", why: "שישה צלילים במסגרת של סקסטה." },
      ],
    },
    {
      id: "write",
      title: "קווים לתוך צפיפות",
      instructions: "כתבו את הקול החסר.",
      items: [
        { kind: "write", key: "קול אמצעי", prompt: "הקצוות במרחק ספטימה. הוסיפו קול אמצעי, כך שכל אקורד יהיה בסקונדות ובקלידים לבנים.", open: ["a"], meter: [4, 4], s: "h C5 D5 | E5 D5 | w C5", a: "h E4 F4 | G4 F4 | w E4", b: "h D3 E3 | F3 E3 | w D3", bpm: 66, want: [{ rule: "chords", are: ["seconds"] }, { rule: "scale", tonic: "C", scale: "ionian" }], why: "יש יותר מאפשרות אחת בכל מקום. הקו האמצעי יכול ללכת עם כולם, או נגדם." },
        { kind: "write", key: "קצה תחתון", prompt: "הקול העליון הוא הקצה של קלאסטר לבן. כתבו את הקצה התחתון, בתנועה נגדית.", open: ["a"], meter: [4, 4], s: "h B4 C5 | D5 C5 | w B4", a: "h G4 F4 | E4 F4 | w G4", bpm: 66, want: [{ rule: "contrary" }, { rule: "scale", tonic: "C", scale: "ionian" }, { rule: "leap", max: 4, voices: ["a"] }], why: "המסגרת נפתחת ונסגרת. כל מה שביניכם לבין המנגינה אפשר עכשיו למלא." },
        { kind: "write", key: "אל משולש", prompt: "כתבו את הקול העליון: שתי סקונדות גדולות, גדולה וקטנה, ובסוף דו מז'ור.", open: ["s"], meter: [4, 4], s: "h E4 F4 | w G4", a: "h C4+D4 D4+E4 | w C4+E4", bpm: 66, want: [{ rule: "kinds", are: ["MM", "Mmm", "M"] }], why: "מי, פה, סול. הקו פשוט, והוא זה שפותח את האקורד." },
      ],
    },
    {
      id: "hunt",
      title: "סדק במשטח",
      instructions: "הקישו על המקום שבו קרה משהו, או קבעו שהכול תקין.",
      items: [
        { kind: "hunt", key: "טונים בלבד", prompt: "כל האקורדים היו אמורים להיות שתי סקונדות גדולות.", want: [{ rule: "chords", are: ["MM"] }], plant: "chords", meter: [4, 4], s: "h F4+G4+A4 G4+A4+B4 | A4+B4+C5 G4+A4+B4 | w F4+G4+A4", bpm: 66, fix: { s: "h F4+G4+A4 G4+A4+B4 | A4+B4+C#5 G4+A4+B4 | w F4+G4+A4" }, why: "סי–דו הוא חצי טון. כדי לשמור על הצבע צריך לצאת מהסולם אל דו♯." },
        { kind: "hunt", key: "גוש", prompt: "שלושת הקולות היו אמורים לזוז יחד בדו מז'ור.", want: [{ rule: "planing", tonic: "C", scale: "ionian" }], plant: "planing", meter: [4, 4], s: "q G5 A5 B5 A5 | h G5 F5", a: "q F4 G4 A4 A4 | h F4 E4", b: "q E3 F3 G3 F3 | h E3 D3", bpm: 72, fix: { s: "q G5 A5 B5 A5 | h G5 F5", a: "q F4 G4 A4 G4 | h F4 E4", b: "q E3 F3 G3 F3 | h E3 D3" }, why: "הקול האמצעי נשאר על לה כשהשאר ירדו, ולרגע נשארו רק שני צלילים." },
        { kind: "hunt", key: "נושם", prompt: "הקלאסטר היה אמור להתרחב עד האמצע, ואז להצטמצם.", want: [{ rule: "curve", shape: "arch" }, { rule: "scale", tonic: "C", scale: "ionian" }], plant: null, meter: [4, 4], s: "h G4+A4 F4+G4+A4+B4 | E4+F4+G4+A4+B4+C5 F4+G4+A4+B4 | w G4+A4", bpm: 66, why: "שניים, ארבעה, שישה, ארבעה, שניים. הכול לבן, והקשת סימטרית." },
      ],
    },
    {
      id: "quiz",
      title: "להחליט",
      instructions: "נגנו, השוו וענו.",
      items: [
        { kind: "quiz", key: "שקוף", prompt: "לה, סי ודו. באיזו גרסה הכי קל לשמוע שלושה קולות נפרדים?", scores: [{ s: "w A4+B4+C5" }, { s: "w B4", b: "w C4+A3" }, { s: "w B4+C6", b: "w A3" }], options: ["הראשונה", "השנייה", "השלישית"], answer: 2, is: [{ rule: "gaps", min: 13 }], why: "בין כל שני קולות יש נונה. הצבע נשאר, הצפיפות נעלמה." },
        { kind: "quiz", key: "צבע", prompt: "איזה סולם מסתתר בקלאסטר הזה?", music: { s: "w G4+A4+B4+C#5+D#5" }, options: ["טונים שלמים", "פנטטוני", "כרומטי"], answer: 0, is: [{ rule: "scale", tonic: "G", scale: "wholeTone" }], why: "כל הסקונדות גדולות." },
        { kind: "quiz", key: "כניסה", prompt: "למה הקלאסטר הזה לא מפתיע כשהוא מגיע?", music: { meter: [4, 4], s: "h. - q B4 | w B4", a: "h - h A4 | w A4", t: "q - h. E4 | w E4", b: "w D4 | w D4", bpm: 72 }, options: ["הצלילים נכנסים בזה אחר זה", "אין בו דיסוננס", "הוא נמוך"], answer: 0, is: [{ rule: "count", n: 4, cols: [3, 4] }], why: "עד שהצליל האחרון מגיע, האוזן כבר מחזיקה שלושה." },
      ],
    },
    {
      id: "open",
      title: "למחברת",
      instructions: "בלי בדיקה. ליד הפסנתר.",
      items: [
        {
          kind: "open",
          prompt: "כתבו נוף של שמונה תיבות מקלאסטר אחד שמשתנה.",
          steps: [
            "התחילו בצליל אחד ארוך באמצע הפסנתר.",
            "כתבו שני קצוות שמתרחקים לאט, ומלאו ביניהם קלידים לבנים.",
            "בשיא החליפו את המילוי לשחורים או לכל הקלידים.",
            "פרשו את הקלאסטר לנונות, וסיימו בשני צלילים בלבד.",
          ],
        },
      ],
    },
  ],
};
