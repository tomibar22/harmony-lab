import type { TcWorkbook } from "../../twentieth/workbook/tasks";

const SC = ["מז׳ור", "לידי", "אקוסטי"];
const drone = (x: string) => `w ${x} | ${x} | ${x}`;

export const BB12: TcWorkbook = {
  unit: 12,
  title: "הסולם האקוסטי",
  lede: "קוורטה גבוהה, ספטימה נמוכה, ואקורד שלא ממהר לשום מקום.",
  exercises: [
    {
      id: "ear",
      title: "איזה סולם?",
      instructions: "הקשיבו לשני מקומות: הדרגה הרביעית והדרגה השביעית.",
      items: [
        { kind: "ear", prompt: "איזה סולם שמעתם?", meter: [4, 4], s: "q G4 A4 B4 C#5 | D5 E5 F5 D5 | h G5 G5", b: drone("G2+D3"), bpm: 108, options: SC, answer: 2, is: [{ rule: "scale", tonic: "G", scale: "overtone" }], why: "דו♯ גבוה, פה נמוך." },
        { kind: "ear", prompt: "איזה סולם שמעתם?", meter: [4, 4], s: "q A4 B4 C#5 D5 | E5 F#5 G#5 E5 | h A5 A5", b: drone("A2+E3"), bpm: 108, options: SC, answer: 0, is: [{ rule: "scale", tonic: "A", scale: "ionian" }], why: "קוורטה רגילה וצליל מוביל." },
        { kind: "ear", prompt: "איזה סולם שמעתם?", meter: [4, 4], s: "q F4 G4 A4 B4 | C5 D5 E5 C5 | h F5 F5", b: drone("F2+C3"), bpm: 108, options: SC, answer: 1, is: [{ rule: "scale", tonic: "F", scale: "lydian" }], why: "קוורטה גבוהה, אבל הספטימה גבוהה גם היא." },
      ],
    },
    {
      id: "label",
      title: "מספר לכל צליל",
      instructions: "הבס מחזיק דו נמוך. בחרו לכל צליל את מספרו בסדרת העיליים.",
      items: [
        { kind: "label", key: "מעל דו", prompt: "רק המספרים האי־זוגיים מביאים צלילים חדשים.", ask: { given: ["5", "7", "9", "11", "13", "11", "9", "7", "3"] }, palette: ["3", "5", "7", "9", "11", "13"], meter: [4, 4], s: "q E4 Bb4 D5 F#5 | A5 F#5 D5 Bb4 | h. G4", b: "w C2+C3 | C2+C3 | h. C2+C3", meters: [[4, 4], [4, 4], [3, 4]], bpm: 84, why: "מי הוא 5, סי♭ הוא 7, רה 9, פה♯ 11, לה 13, וסול הוא 3 (וגם 6)." },
      ],
    },
    {
      id: "tap",
      title: "אקוסטי או לא",
      instructions: "הקישו לפי ההוראה.",
      items: [
        { kind: "tap", key: "על לה", prompt: "הסולם: לה, סי, דו♯, רה♯, מי, פה♯, סול. הקישו על צלילים זרים.", find: { out: ["A", "overtone"] }, meter: [4, 4], s: "q A4 C#5 D#5 E5 | D5 C#5 B4 G4 | G#4 A4 h E5", bpm: 100, why: "רה וסול♯. שניהם שייכים ללה מז׳ור." },
        { kind: "tap", key: "אקורדים", prompt: "הקישו על כל אקורד אקוסטי. חפשו את הקוורטה המוגדלת מעל השורש.", find: { is: "acoustic" }, meter: [4, 4], s: "h E4+Bb4+D5+F#5 E4+Bb4+D5 | Ab4+Eb5+G5+C6 A4+Eb5+G5+B5 | B4+F5+A5+C#6 B4+D5+F5+A5", b: "h C3+G3 C3+G3 | F2+C3 F2+C3 | G2+D3 G2+D3", bpm: 60, why: "הראשון עם פה♯, הרביעי עם סי והחמישי עם דו♯." },
      ],
    },
    {
      id: "keys",
      title: "לבנות",
      instructions: "הצליל האפור הוא השורש.",
      items: [
        { kind: "keys", key: "סולם על פה", prompt: "כל שבעת הצלילים.", given: "F4", range: ["E4", "F5"], flats: true, want: [{ rule: "all", tonic: "F", scale: "overtone" }, { rule: "count", n: 7 }], model: "F4 G4 A4 B4 C5 D5 Eb5", why: "פה, סול, לה, סי, דו, רה, מי♭." },
        { kind: "keys", key: "אקורד על סול", prompt: "אקורד אקוסטי מלא: שורש, טרצה, קווינטה, ספטימה, 9 ו־11 מוגבהת.", given: "G3", range: ["G3", "D5"], want: [{ rule: "chords", are: ["acoustic"] }, { rule: "count", n: 6 }, { rule: "has", notes: "B D F A C#" }], model: "G3 B3 D4 F4 A4 C#5", why: "סול, סי, רה, פה, לה, דו♯. טרצה על טרצה." },
      ],
    },
    {
      id: "write",
      title: "להאיר",
      instructions: "כתבו את הצלילים החסרים.",
      items: [
        { kind: "write", key: "מנגינה", prompt: "השלימו מנגינה בצעדים, בסולם האקוסטי על רה. היא צריכה לעבור גם בסול♯ וגם בדו.", open: ["s"], hints: { s: [0, 4, 10] }, meter: [4, 4], s: "q D5 E5 F#5 G#5 | A5 G#5 F#5 E5 | D5 C5 h D5", b: drone("D3+A3"), bpm: 100, want: [{ rule: "scale", tonic: "D", scale: "overtone", voices: ["s"] }, { rule: "moves", semis: [1, 2], voices: ["s"] }, { rule: "has", notes: "G# C" }], why: "רה, מי, פה♯, סול♯, לה, סי, דו." },
        { kind: "write", key: "הצליל ה־11", prompt: "האקורדים הם ספטאקורדים דומיננטיים. הוסיפו מעליהם קול עליון, כך שכולם יהיו אקוסטיים.", open: ["s"], meter: [4, 4], s: "h F#5 B4 | C#5 E5", a: "h E4+Bb4 Eb4+A4 | F4+B4 D4+Ab4", b: "h C3+G3 F2+C3 | G2+D3 Bb2+F3", bpm: 60, want: [{ rule: "chords", are: ["acoustic"] }], why: "פה♯, סי, דו♯, מי. תמיד טריטון מעל השורש." },
      ],
    },
    {
      id: "hunt",
      title: "איפה נסגר החלון?",
      instructions: "הקישו על המקום שבו התוכנית נשברה, או קבעו שהכול תקין.",
      items: [
        { kind: "hunt", key: "על מי", prompt: "התוכנית: הסולם האקוסטי על מי.", want: [{ rule: "scale", tonic: "E", scale: "overtone" }], plant: "scale", meter: [4, 4], s: "q E4 F#4 G#4 A4 | B4 C#5 D5 B4 | A#4 G#4 h E4", bpm: 104, fix: { s: "q E4 F#4 G#4 A#4 | B4 C#5 D5 B4 | A#4 G#4 h E4" }, why: "לה הוא הקוורטה של מי מז׳ור. כאן צריך לה♯." },
        { kind: "hunt", key: "אקורדים", prompt: "התוכנית: כל האקורדים אקוסטיים.", want: [{ rule: "chords", are: ["acoustic"] }], plant: "chords", meter: [4, 4], s: "h E4+Bb4+F#5 C#4+G4+D#5 | F#4+C5+G5 F4+B4+C#5", b: "h C3+G3 A2+E3 | D3+A3 G2+D3", bpm: 60, fix: { s: "h E4+Bb4+F#5 C#4+G4+D#5 | F#4+C5+G#5 F4+B4+C#5", b: "h C3+G3 A2+E3 | D3+A3 G2+D3" }, why: "מעל רה הטריטון הוא סול♯. עם סול האקורד נתקע." },
        { kind: "hunt", key: "על סי♭", prompt: "התוכנית: הסולם האקוסטי על סי♭.", want: [{ rule: "scale", tonic: "Bb", scale: "overtone" }], plant: null, meter: [4, 4], s: "q Bb4 D5 F5 E5 | D5 C5 Ab4 G4 | h Bb4 Bb4", b: drone("Bb2+F3"), bpm: 100, why: "סי♭, דו, רה, מי, פה, סול, לה♭." },
      ],
    },
    {
      id: "quiz",
      title: "לחשוב על זה",
      instructions: "נגנו וענו.",
      items: [
        { kind: "quiz", key: "שני סופים", prompt: "באיזו גרסה האקורד האחרון הוא אקוסטי?", scores: [{ meter: [4, 4], s: "q G4 A4 C5 D5 | w C5+E5+G5", b: "w F2+C3 | C3+G3", bpm: 84 }, { meter: [4, 4], s: "q G4 A4 C5 D5 | w Bb4+D5+E5+F#5", b: "w F2+C3 | C3+G3", bpm: 84 }], options: ["הראשונה", "השנייה"], answer: 1, is: [{ rule: "kinds", are: ["acoustic"], cols: [4] }], why: "דו, סול, סי♭, רה, מי, פה♯. שישה צלילים, וכולם מתוך דו אחד." },
        { kind: "quiz", key: "כוונון", prompt: "הצליל העילי ה־11 של דו. איפה הוא נמצא באמת?", options: ["בערך באמצע, בין פה לפה♯", "בדיוק על פה♯", "בדיוק על פה"], answer: 0, why: "551 מאיות מעל דו. פה הוא 500, פה♯ הוא 600." },
      ],
    },
    {
      id: "open",
      title: "למחברת",
      instructions: "בלי בדיקה. ליד הפסנתר.",
      items: [
        {
          kind: "open",
          prompt: "החזיקו קליד נמוך אחד, ונגנו מעליו רק צלילים עיליים.",
          steps: [
            "לחצו דו נמוך בלי להשמיע, והחזיקו. נגנו בקצרה את הצלילים 3, 5 ו־7. שומעים את המיתר הנמוך עונה?",
            "אלתרו שתי דקות בסולם האקוסטי מעל הדו.",
            "עברו באמצע ללה♭ או למי♭, ואז חזרו. מה זה עשה לאור?",
            "כתבו ארבע תיבות שמסתיימות באקורד האקוסטי השלם.",
          ],
        },
      ],
    },
  ],
};
