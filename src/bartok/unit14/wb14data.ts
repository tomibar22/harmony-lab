import type { TcWorkbook } from "../../twentieth/workbook/tasks";

export const BB14: TcWorkbook = {
  unit: 14,
  title: "מעגל וקו",
  lede: "לסובב, להרחיב, ולצאת לדרך.",
  exercises: [
    {
      id: "ear",
      title: "מה עושה המנגינה?",
      instructions: "הקשיבו לגודל הצעדים ולכיוון שלהם.",
      items: [
        { kind: "ear", prompt: "הצעדים גדלים או קטנים?", meter: [4, 4], s: "q E5 G4 D#5 G#4 | D5 A4 C#5 Bb4 | w B4", bpm: 112, options: ["גדלים", "קטנים"], answer: 1, is: [{ rule: "widen", how: "narrower" }], why: "9, 8, 7, 6, 5, 4, 3 ו־1. מניפה שנסגרת על סי." },
        { kind: "ear", prompt: "מוטיב, ואחריו המוטיב שוב. מה השתנה?", meter: [4, 4], s: "q G4 Ab4 F#4 G4 | G4 Bb4 E4 G4", bpm: 100, options: ["המרווחים התרחבו", "המרווחים התכווצו", "הכיוונים התהפכו"], answer: 0, is: [{ rule: "line", notes: "G Ab F# G G Bb E G" }], why: "1, 2, 1 הפכו ל־3, 6, 3. כל צעד גדל פי שלושה." },
        { kind: "ear", prompt: "מעגל או קו?", meter: [4, 4], s: "e A4 Bb4 A4 G#4 A4 G4 A4 B4 | A4 Bb4 G#4 Bb4 h A4", bpm: 92, options: ["מעגל", "קו"], answer: 0, is: [{ rule: "scale", tonic: "A", scale: "phrygian", cols: [0, 1, 2] }], why: "כל הזמן סביב לה, לא יותר משני חצאי טונים לכל צד." },
      ],
    },
    {
      id: "label",
      title: "למדוד את המניפה",
      instructions: "בחרו כמה חצאי טונים יש מהצליל הקודם.",
      items: [
        { kind: "label", key: "מניפה", prompt: "אם הבנתם את העיקרון, אפשר לנחש לפני שסופרים. שימו לב לסוף.", ask: "step", palette: ["1", "2", "3", "4", "5", "6", "7"], meter: [4, 4], s: "q F4 F#4 E4 G4 | D#4 G#4 D4 A4 | w F4", bpm: 104, why: "1 עד 7, ואז 4 חזרה לפה, המרכז." },
      ],
    },
    {
      id: "tap",
      title: "לצאת מהמעגל",
      instructions: "הקישו על הצלילים המבוקשים.",
      items: [
        { kind: "tap", key: "קפיצות החוצה", prompt: "המנגינה מתחילה כמעגל. הקישו על כל צליל שהגיעו אליו בקפיצה של 5 או 7.", find: { step: [5, 7] }, meter: [4, 4], s: "q A4 Bb4 G#4 A4 | E5 D5 C5 G4 | A4 Bb4 A4 D5", bpm: 96, why: "מי, סול ורה. בכל אחת מהן המנגינה עוזבת את לה." },
        { kind: "tap", key: "לא במראה", prompt: "המנגינה נעה סביב רה בקלידים לבנים בלבד. הקישו על צלילים שלא שייכים.", find: { out: ["C", "ionian"] }, meter: [4, 4], s: "q D4 E4 C4 F4 | B3 G4 Bb3 A4 | G3 F#4 h D4", bpm: 96, why: "סי♭ ופה♯. מעניין: גם הם במראה זה של זה, 4 מתחת לרה ו־4 מעליו." },
      ],
    },
    {
      id: "keys",
      title: "אקורד עם מרכז",
      instructions: "הצלילים האפורים נתונים.",
      items: [
        { kind: "keys", key: "סביב רה", prompt: "רה באמצע. הוסיפו שני צלילים מכל צד, במרחקים שווים, רק בקלידים לבנים.", given: "D4", range: ["F3", "B4"], want: [{ rule: "mirror", axis: "D4" }, { rule: "scale", tonic: "C", scale: "ionian" }, { rule: "count", n: 5 }], model: "A3 C4 D4 E4 G4", why: "למשל לה, דו, רה, מי, סול: 5 ו־2 לכל צד. יש עוד פתרונות." },
        { kind: "keys", key: "סביב סול♯", prompt: "גם סול♯ הוא מרכז של המקלדת. השלימו את הצד השמאלי.", given: "G#4 C5 E5", range: ["B3", "F5"], want: [{ rule: "mirror", axis: "G#4" }, { rule: "count", n: 3 }], model: "C4 E4 G#4 C5 E5", why: "4 ו־8 לכל צד. משולש מוגדל שפרוש על שתי אוקטבות כמעט." },
      ],
    },
    {
      id: "write",
      title: "להמשיך",
      instructions: "כתבו את הצלילים החסרים.",
      items: [
        { kind: "write", key: "מניפה", prompt: "פתחו מניפה: כל צעד גדול מקודמו בחצי טון בדיוק, לכיוונים מתחלפים. שני הצלילים הראשונים והאחרון נתונים.", open: ["s"], hints: { s: [0, 1, 8] }, meter: [4, 4], s: "q A4 Bb4 G#4 B4 | G4 C5 F#4 C#5 | w F4", bpm: 108, want: [{ rule: "widen", how: "wider" }, { rule: "moves", semis: [1, 2, 3, 4, 5, 6, 7, 8] }], why: "1, 2, 3, 4, 5, 6, 7, 8. שתי ידיים שנפתחות בחצאי טונים." },
        { kind: "write", key: "תשובה", prompt: "ארבע התיבות הראשונות הן שאלה. כתבו תשובה: שתי התיבות הראשונות שלה חוזרות על השאלה, והסוף מגיע לסול.", open: ["s"], hints: { s: [0, 1, 2, 3, 4, 5, 6] }, meter: [2, 4], s: "q G4 A4 | B4 D5 | C5 B4 | h A4 | q G4 A4 | B4 D5 | C5 A4 | h G4", b: "h G2+D3 | G2+D3 | C3+G3 | D3+A3 | G2+D3 | G2+D3 | D3+A3 | G2+D3", bpm: 104, want: [{ rule: "line", notes: "G A B D C B A G A B D", voices: ["s"] }, { rule: "scale", tonic: "G", scale: "ionian", voices: ["s"] }, { rule: "close", notes: "G B D" }], why: "השאלה נעצרה על לה, מעל רה. התשובה נחה על הבית." },
      ],
    },
    {
      id: "hunt",
      title: "איפה זה נשבר?",
      instructions: "הקישו על המקום שבו התוכנית נשברה, או קבעו שהכול תקין.",
      items: [
        { kind: "hunt", key: "מניפה", prompt: "התוכנית: כל צעד גדול מקודמו.", want: [{ rule: "widen", how: "wider" }], plant: "widen", meter: [4, 4], s: "q E5 F5 D#5 F#5 | D5 F#5 C#5 G#5 | w C5", bpm: 108, fix: { s: "q E5 F5 D#5 F#5 | D5 G5 C#5 G#5 | w C5" }, why: "מפה♯ לרה יש 4, ומרה לפה♯ שוב 4. סול היה נותן 5." },
        { kind: "hunt", key: "סביב רה", prompt: "התוכנית: מראה סביב רה.", want: [{ rule: "mirror", axis: "D4" }], plant: "mirror", meter: [4, 4], s: "q D4 F4 E4 A4 | G4 B4 h D5", b: "q D4 B3 C4 G3 | A3 F#3 h D3", bpm: 88, fix: { s: "q D4 F4 E4 A4 | G4 B4 h D5", b: "q D4 B3 C4 G3 | A3 F3 h D3" }, why: "סי הוא 9 מעל רה. 9 מתחתיו הוא פה, לא פה♯." },
        { kind: "hunt", key: "קו", prompt: "התוכנית: הסולם האקוסטי על פה, צעדים של עד 2, בלי צליל שחוזר מיד.", want: [{ rule: "scale", tonic: "F", scale: "overtone" }, { rule: "leap", max: 2 }, { rule: "still" }], plant: null, meter: [4, 4], s: "q F4 G4 A4 B4 | C5 D5 Eb5 F5 | w G5", bpm: 108, why: "קו ישר מפה עד סול שמעליו." },
      ],
    },
    {
      id: "quiz",
      title: "לחשוב על זה",
      instructions: "נגנו וענו.",
      items: [
        { kind: "quiz", key: "אותו מוטיב", prompt: "איזו משתי הגרסאות היא הרחבה של המוטיב: לה, סי♭, סול♯, לה?", scores: [{ meter: [4, 4], s: "q A4 C5 F#4 A4", bpm: 96 }, { meter: [4, 4], s: "q A4 F#4 C5 A4", bpm: 96 }], options: ["הראשונה", "השנייה"], answer: 0, is: [{ rule: "moves", semis: [3, 6] }], why: "למעלה, למטה, למעלה, כמו במקור. בשנייה הכיוונים הפוכים, וזו מראה." },
        { kind: "quiz", key: "איך מרגישים", prompt: "רוצים שמוזיקה סגורה תיפתח בלי להחליף נושא. מה הדרך של ברטוק?", options: ["למתוח את המרווחים של הנושא", "לנגן אותו מהר יותר", "להוסיף לו צלילים"], answer: 0, why: "הצורה נשמרת, ולכן האוזן מבינה שזה אותו גיבור במקום אחר." },
      ],
    },
    {
      id: "open",
      title: "למחברת",
      instructions: "בלי בדיקה. ליד הפסנתר.",
      items: [
        {
          kind: "open",
          prompt: "כתבו מוטיב של ארבעה צלילים צמודים, ושלחו אותו לדרך.",
          steps: [
            "נגנו אותו שלוש פעמים, ובכל פעם הרחיבו את הצעדים.",
            "בפעם האחרונה שבצו אותו בסולם האקוסטי.",
            "הוסיפו לגרסה הפתוחה תשובה, כך שיהיו 4 תיבות ועוד 4.",
            "נגנו הכול מהסוף להתחלה. איזה כיוון מספר סיפור טוב יותר?",
          ],
        },
      ],
    },
  ],
};
