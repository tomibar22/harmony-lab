import type { TcWorkbook } from "../workbook/tasks";

const TWO = ["הראשון", "השני"];
const SIZE = ["7", "9", "11", "13"];

export const TC07: TcWorkbook = {
  unit: 7,
  title: "אקורדי 11, 13 ומעלה",
  lede: "אקורדים גדולים נשמעים כמו צבע אחד. כאן מפרקים אותם לצלילים.",
  exercises: [
    {
      id: "ear",
      title: "כמה יש בפנים",
      instructions: "הקשיבו לצפיפות, לא לשמות.",
      items: [
        { kind: "ear", prompt: "איזה אקורד מכיל יותר צלילים שונים?", meter: [4, 4], s: "h F4+A4+C5+E5+G5 F4+A4+C5+F5", b: "h D3+A3 D3+A3", bpm: 52, options: TWO, answer: 0, is: [{ rule: "kinds", are: ["eleventh", "m7"] }], why: "רה–פה–לה–דו–מי–סול, אקורד 11 שלם, מול ספטאקורד." },
        { kind: "ear", prompt: "באיזה אקורד מתנגשות הטרצה ו־11?", meter: [4, 4], s: "h B4+D5+F#5+C#5 B4+D5+F#5+C5", b: "h G2+D3 G2+D3", bpm: 52, options: TWO, answer: 1, is: [{ rule: "chords", are: ["both"], cols: [1] }], why: "סי ודו במרחק חצי טון. בראשון 11 מוגבהת, דו♯, והמרחק הוא טון." },
        { kind: "ear", prompt: "לאן הולכת הצפיפות?", meter: [4, 4], s: "h E4+G4 E4+G4+B4 | D4+F4+A4+C5 F4+A4+B4+C5+E5", b: "h C3 C3 | Bb2 G2+D3", bpm: 60, options: ["מתמלאת", "מתרוקנת", "נשארת"], answer: 0, is: [{ rule: "kinds", are: ["M", "M7", "ninth", "thirteenth"] }], why: "שלושה צלילים, ארבעה, חמישה ושבעה." },
      ],
    },
    {
      id: "size",
      title: "לספור קומות",
      instructions: "כמה גבוה מגיעה ערימת הטרצות? כל האקורדים שלמים.",
      items: [
        { kind: "label", key: "מצב יסוד", prompt: "השורש תמיד בבס.", ask: "height", palette: SIZE, meter: [4, 4], s: "h G4+B4+D5+F#5 F#4+A4+C5 | G4+B4+D5+F5 E4+G4+B4+D5+F#5 | w B4+D5+F#5+A5", b: "h E3 D3 | C3+E3 A2+C3 | w G2", bpm: 52, why: "מי, רה, דו, לה, סול. בודקים כמה צלילים שונים יש, ואז אם הם באמת נערמים." },
        { kind: "label", key: "מפוזר", prompt: "עכשיו הם פרושים על פני המקלדת.", ask: "height", palette: SIZE, meter: [4, 4], s: "h F4+C5+E5+G5 G4+D5+B4 | A4+E5+G4+B4 Bb4+D5 | w Bb4+D5+F5", b: "h D3+A3 C3+E3 | F2+C3+D4 G2+F3 | w C3+G3+E4", bpm: 52, why: "רה, דו, פה, סול, דו. הפיזור לא משנה את מספר הקומות." },
      ],
    },
    {
      id: "tap",
      title: "למצוא את הגדולים",
      instructions: "הקישו על כל האקורדים שמתאימים.",
      items: [
        { kind: "tap", key: "11", prompt: "אילו מהם אקורדי 11 שלמים?", find: { is: "eleventh" }, meter: [4, 4], s: "h G4+B4+D5+F#5 G4+B4+C5+D5 | F4+A4+C5+Eb5 A4+C#5+E5+G#5 | w E4+B4+D5", b: "h C3+E3 A2+E3 | Bb2+F3 D3+F#3 | w C3+G3", bpm: 52, why: "דו, לה ורה. בשלישי ובאחרון רק חמישה צלילים שונים." },
        { kind: "tap", key: "חצי טון צפוף", prompt: "באילו אקורדים יש דיסוננס חריף?", find: { holds: "sharp" }, meter: [4, 4], s: "h F4+A4+C5+E5 Bb4+D5+G5 | A4+C5+D5+F5 D4+G4+C5", b: "h D3 C3+E4 | Bb2 C3+Bb3", bpm: 52, why: "פה–מי בראשון, לה–סי♭ בשלישי. בשני האחרים כל הדיסוננסים מתונים או טריטון." },
      ],
    },
    {
      id: "build",
      title: "להוסיף קומה",
      instructions: "הקלידים האפורים כבר מוחזקים.",
      items: [
        { kind: "keys", key: "משולש מעל משולש", prompt: "הוסיפו שלושה צלילים, כך שיתקבל אקורד 11 שלם על פה.", given: "F3 A3 C4", range: ["F3", "C5"], want: [{ rule: "chords", are: ["eleventh"] }, { rule: "rootline", notes: "F" }], model: "F3 A3 C4 E4 G4 B4", why: "המשולש העליון מי מינור, או מי♭ מז'ור לצליל כהה יותר." },
        { kind: "keys", key: "שלד 13", prompt: "הוסיפו מעל סול את הספטימה הקטנה, הטרצה הגדולה ו־13. שום צליל אחר.", given: "G3", range: ["G3", "G5"], want: [{ rule: "has", notes: "F B E" }, { rule: "count", n: 4 }], model: "G3 F4 B4 E5", why: "סול–פה–סי–מי. ארבעה צלילים שמספרים על שבעה." },
        { kind: "keys", key: "שלושה משולשים", prompt: "רה מינור ולה מינור כבר כאן. הוסיפו שני צלילים שישלימו אקורד 13.", given: "D3 F3 A3 C4 E4", range: ["D3", "D5"], want: [{ rule: "chords", are: ["thirteenth"] }, { rule: "rootline", notes: "D" }], model: "D3 F3 A3 C4 E4 G4 B4", why: "סול וסי. עם המי שמתחתיהם זה מי מינור, המשולש השלישי." },
      ],
    },
    {
      id: "write",
      title: "למעלה ולמטה",
      instructions: "כתבו את הקול החסר.",
      items: [
        { kind: "write", key: "הקומה השישית", prompt: "הקול העליון הופך כל נונאקורד לאקורד 11 על אותו שורש.", open: ["s"], meter: [4, 4], s: "h F#5 D5 | B4 G5 | w F#5", a: "h E4+Bb4+D5 C4+G4+B4 | E4+G4+A4 F4+C5+E5 | w E4+B4+D5", b: "h C3+G3 A2+E3 | F2+C3 D3+A3 | w C3+G3", bpm: 52, want: [{ rule: "chords", are: ["eleventh"] }, { rule: "rootline", notes: "C A F D C" }], why: "11 נמצאת טרצה מעל הנונה. כמעט תמיד אפשר לבחור בין הרגילה למוגבהת." },
        { kind: "write", key: "טרצה מתחת", prompt: "כתבו בס שהופך כל ספטאקורד לנונאקורד מלמטה.", open: ["b"], meter: [4, 4], s: "h E4+G4+B4+D5 D4+F4+A4+C5 | F4+A4+C5+E5 F#4+A4+C5+E5 | w B3+D4+F#4+A4", b: "h C3 Bb2 | D3 D3 | w G2", bpm: 52, want: [{ rule: "chords", are: ["ninth"] }, { rule: "leap", max: 7, voices: ["b"] }], why: "השורש החדש נמצא טרצה מתחת לישן. בלי לשנות דבר למעלה, כל האקורד מחליף זהות." },
        { kind: "write", key: "לדלל", prompt: "כתבו את הקול העליון, כך שהרצף יהיה: אקורד 11, נונאקורד, ספטאקורד, משולש מז'ורי, קווינטה.", open: ["s"], meter: [4, 4], s: "h F#5 B4 | C5 B4 | w G4", a: "h E4+B4+D5 C4+G4 | F4 G4 | w C4", b: "h C3+G3 A2+E3 | D3+A3 G2+D3 | w C3", bpm: 56, want: [{ rule: "kinds", are: ["eleventh", "ninth", "seventh", "M", "fifth"] }], why: "הרצף נרגע בלי שום קדנצה. רק מתרוקן." },
      ],
    },
    {
      id: "hunt",
      title: "משהו נפל מהמגדל",
      instructions: "הקישו על המקום שבו קרה משהו, או קבעו שהכול תקין.",
      items: [
        { kind: "hunt", key: "שניים נשארים", prompt: "לה ודו היו אמורים להישאר בכל האקורדים.", want: [{ rule: "hold", notes: "A C" }], plant: "hold", meter: [4, 4], s: "h F4+A4+C5+E5 A4+C5+E5+G5 | G4+B4+C5+E5 Eb4+A4+C5+G5 | w E4+G4+A4+C5", b: "h Bb2 F2 | D3 F2 | w D3", bpm: 52, fix: { s: "h F4+A4+C5+E5 A4+C5+E5+G5 | G4+A4+C5+E5 Eb4+A4+C5+G5 | w E4+G4+A4+C5", b: "h Bb2 F2 | D3 F2 | w D3" }, why: "סי תפס את המקום של לה. בתוך אקורד גדול קשה להבחין, אבל הקו נקטע." },
        { kind: "hunt", key: "נגד", prompt: "הבס והקול העליון היו אמורים לזוז תמיד בכיוונים הפוכים.", want: [{ rule: "contrary" }], plant: "contrary", meter: [4, 4], s: "h D4+F#4+A4 E4+G4+B4 | F#4+A4+C#5 G4+B4+D5 | w E4+G4+B4", b: "h E3+B3 D3+A3 | C3+G3 D3+A3 | w E3+B3", bpm: 60, fix: { s: "h D4+F#4+A4 E4+G4+B4 | F#4+A4+C#5 G4+B4+D5 | w E4+G4+B4", b: "h E3+B3 D3+A3 | C3+G3 A2+E3 | w E3+B3" }, why: "באקורד הרביעי שתי הידיים עולות יחד, והמתח ביניהן נעלם." },
        { kind: "hunt", key: "אקורדי 11", prompt: "כל האקורדים היו אמורים להיות אקורדי 11 שלמים.", want: [{ rule: "chords", are: ["eleventh"] }], plant: null, meter: [4, 4], s: "h G4+B4+D5+A4 F4+A4+C5+G4 | G4+Bb4+D5+A4 A4+C5+E5+G4 | w B4+D5+F#5+A4", b: "h E3+F#4 D3+E4 | E3+C3 D3+F4 | w E3+G3", bpm: 52, why: "חמישה אקורדים, ובכל אחד שישה צלילים שונים שנערמים בטרצות." },
      ],
    },
    {
      id: "quiz",
      title: "מה הייתם עושים",
      instructions: "נגנו, השוו וענו.",
      items: [
        { kind: "quiz", key: "ברור יותר", prompt: "שלוש גרסאות של אותו אקורד 13. איזו ברורה יותר?", scores: [{ b: "w G2+B2+D3+F3", s: "w A4+C#5+E5" }, { b: "w G2+D3", s: "w F4+B4+E5" }, { b: "w G2+A2+B2", s: "w E4+F4" }], options: ["הראשונה", "השנייה", "השלישית"], answer: 1, is: [{ rule: "low", min: 7 }], why: "קווינטה למטה, ורק הצלילים החשובים למעלה. באחרות הבס צפוף מדי." },
        { kind: "quiz", key: "שני משולשים", prompt: "איזה שני משולשים יש כאן?", music: { b: "w A2+C#3+E3", s: "w G#4+B4+D#5" }, options: ["לה מז'ור וסול♯ מינור", "לה מז'ור ומי מז'ור", "דו♯ מינור וסי מז'ור"], answer: 0, is: [{ rule: "chords", are: ["eleventh"] }], why: "יחד הם אקורד 11 שלם על לה, עם 11 מוגבהת." },
        { kind: "quiz", key: "המנגינה", prompt: "על איזה צליל של האקורד יושבת המנגינה?", music: { b: "w D3+A3", s: "w F4+C5+G5" }, options: ["11", "9", "13"], answer: 0, is: [{ rule: "top", notes: "G" }], why: "רה–פה–לה–דו, ומעליהם סול. הנונה, מי, לא נמצאת בכלל." },
      ],
    },
    {
      id: "open",
      title: "למחברת",
      instructions: "בלי בדיקה. ליד הפסנתר.",
      items: [
        {
          kind: "open",
          prompt: "כתבו שמונה תיבות שמתחילות באקורד של שבעה צלילים ומסתיימות בצליל אחד.",
          steps: [
            "בנו אקורד 13 עם קווינטה למטה ומשולש למעלה.",
            "בכל אקורד הסירו צליל אחד או שניים, והזיזו עוד אחד בחצי טון.",
            "הבס יכול להישאר במקום לפחות שלוש תיבות.",
            "כתבו מנגינה שיושבת על הצלילים הגבוהים, ונשארת אחרונה.",
          ],
        },
      ],
    },
  ],
};
