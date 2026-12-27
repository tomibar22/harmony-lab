import type { TcWorkbook } from "../../twentieth/workbook/tasks";

const C = { meter: [4, 4] as [number, number], bpm: 72 };
const CLOSED = { s: "h F4+A4+Bb4+D5 E4+A4+Bb4+D5 | w E4+G4+A4+C5" };
const OPENED = { s: "h Bb3+F4+A4+D5 Bb3+E4+A4+D5 | w A3+E4+G4+C5" };
const TWO = { s: "h A3+C4+E4+G4 E3+A3+C4+G4" };
const THREE = { s: "h A3+C4+E4+G4 C3+A3+E4+G4" };
const FIFTH = { s: "w Bb3+F4+A4 | G3+D4+F4", b: "w G2+D3 | Eb2+Bb2" };
const THIRD = { s: "w D4+F4+A4 | Bb3+D4+F4", b: "w G2+Bb2 | Eb2+G2" };

export const JZ21: TcWorkbook = {
  unit: 21,
  title: "פריסות פתוחות",
  lede: "לשמוע איפה האוויר, ולהחליט איפה הוא יהיה.",
  exercises: [
    {
      id: "ear",
      title: "סגור או פתוח?",
      instructions: "אל תחפשו צלילים חדשים. הקשיבו למרחק ביניהם.",
      items: [
        { kind: "ear", prompt: "ii–V–I. איך האקורדים פרוסים?", ...C, sig: -1, ...OPENED, changes: "Gm9 C13 | Fmaj9", options: ["סגור", "drop 2"], answer: 1, scores: [CLOSED, OPENED], is: [{ rule: "drop", how: "drop2" }], why: "הצליל הנמוך רחוק מהשאר, והוא זה שירד מהאמצע." },
        { kind: "ear", prompt: "אותו אקורד פעמיים: סגור, ואז פתוח. מי ירד?", ...C, ...THREE, options: ["השני מלמעלה", "השלישי מלמעלה"], answer: 1, scores: [TWO, THREE], is: [{ rule: "bass", notes: "A C" }], why: "Am7. דו, השלישי מלמעלה, ירד אוקטבה, ונהיה הבס." },
        { kind: "ear", prompt: "שני אקורדים נמוכים. מה יש מעל השורש?", ...C, sig: -2, ...FIFTH, changes: "Gm9 | Ebmaj9", options: ["טרצה", "קווינטה"], answer: 1, scores: [THIRD, FIFTH], is: [{ rule: "low", min: 7 }], why: "שורש וקווינטה ברורים גם נמוך. עם טרצה באותו מקום הכול נמרח." },
      ],
    },
    {
      id: "label",
      title: "מי ירד?",
      instructions: "הקישו על אקורד ובחרו איך הוא פרוס. אפשר להעלות בראש את הצליל הנמוך באוקטבה, ולראות לאן הוא חוזר.",
      items: [
        { kind: "label", key: "ארבע צורות", prompt: "לכל אקורד צורה אחרת.", ask: { given: ["סגור", "drop 2", "drop 3", "drop 2 ו־4"] }, palette: ["סגור", "drop 2", "drop 3", "drop 2 ו־4"], ...C, s: "w D4+F4+G4+B4 | B3+F4+G4+D5 | A3+F4+C5+D5 | G3+C4+B4+E5", changes: "G7 | G7 | Dm7 | Cmaj7", why: "באקורד השני ירד סי, בשלישי לה, וברביעי דו וסול." },
      ],
    },
    {
      id: "keys",
      title: "לפתוח ביד",
      instructions: "הקול העליון נתון, כי הוא המנגינה. הוא לא זז.",
      items: [
        { kind: "keys", key: "C6", prompt: "סגור, מי למעלה: סול, לה, דו, מי. נגנו drop 2.", given: "E5", range: ["B3", "F5"], want: [{ rule: "fits", to: "C6" }, { rule: "drop", how: "drop2" }, { rule: "top", notes: "E" }], model: "C4 G4 A4 E5", why: "דו, השני מלמעלה, ירד. נשארו סול, לה ומי ליד ימין." },
        { kind: "keys", key: "Dm7", prompt: "פה למעלה. בנו קודם סגור בראש, ואז נגנו drop 2.", given: "F5", range: ["C4", "G5"], want: [{ rule: "fits", to: "Dm7" }, { rule: "drop", how: "drop2" }, { rule: "top", notes: "F" }], model: "D4 A4 C5 F5", why: "סגור: לה, דו, רה, פה. רה ירד." },
        { kind: "keys", key: "B♭maj9", prompt: "חמישה צלילים שונים. השורש נתון, ודו, 9, למעלה. מעל השורש לפחות קווינטה.", given: "Bb2", range: ["A2", "C5"], flats: true, want: [{ rule: "fits", to: "Bbmaj9" }, { rule: "count", n: 5 }, { rule: "low", min: 7 }, { rule: "top", notes: "C" }], model: "Bb2 A3 D4 F4 C5", why: "1–7 למטה, ו־3–5–9 למעלה." },
      ],
    },
    {
      id: "write",
      title: "קול אחד בכל פעם",
      instructions: "השאר כבר כתוב.",
      items: [
        { kind: "write", key: "הקול שירד", prompt: "כל אקורד סגור נפתח ב־drop 2, וחסר הקול שירד. כתבו אותו: כל צליל הוא 3, ‏5 או 7 של האקורד שלו, והקו כמעט לא זז.", open: ["t"], hints: { t: [0] }, ...C, sig: 1, s: "h F#4+A4+D5 F#4+G4+D5 | G4+B4+E5 F#4+B4+E5 | w F#4+A4+D5", t: "h B3 B3 | C4 C4 | w B3", b: "h G2 E3 | A2 D3 | w G2", changes: "Gmaj9 Em9 | Am9 D13 | Gmaj9", want: [{ rule: "line", notes: "B B C C B", voices: ["t"] }, { rule: "leap", max: 2, voices: ["t"] }], why: "סי, סי, דו, דו, סי. שימו לב שב־D13 הדו הוא 7, ומשם הוא יורד ל־3 של G." },
        { kind: "write", key: "איפה השורש", prompt: "כתבו את השורשים. בין השורש לקול שמעליו צריכה להיות לפחות ספטימה.", open: ["b"], hints: { b: [0] }, ...C, sig: -2, s: "h Eb4+G4+D5 Eb4+G4+D5 | D4+F4+C5 D4+F4+Bb4", t: "h Bb3 A3 | A3 G3", b: "h C3 F2 | Bb2 Eb2", changes: "Cm9 F13 | Bbmaj9 Ebmaj9", want: [{ rule: "line", notes: "C F Bb Eb", voices: ["b"] }, { rule: "low", min: 10 }], why: "פה ומי♭ חייבים לרדת לאוקטבה הנמוכה. אוקטבה אחת למעלה, והם נוגעים בטרצה." },
      ],
    },
    {
      id: "hunt",
      title: "איפה זה נסגר?",
      instructions: "הקישו על האקורד הבעייתי, או קבעו שהכול תקין.",
      items: [
        { kind: "hunt", key: "נמוך וברור", prompt: "מעל כל שורש צריכה להיות לפחות קווינטה.", want: [{ rule: "low", min: 7 }], plant: "low", ...C, sig: 2, s: "h G4+B4+F#5 G4+B4+F#5 | w F#4+A4+E5", b: "h E3+D4 A2+C#3 | w D3+C#4", changes: "Em9 A13 | Dmaj9", fix: { s: "h G4+B4+F#5 G4+B4+F#5 | w F#4+A4+E5", b: "h E3+D4 A2+C#4 | w D3+C#4" }, why: "דו♯ ירד אוקטבה אחת יותר מדי. הוא 3, והמקום שלו גבוה." },
        { kind: "hunt", key: "כולם drop 2", prompt: "בכל אקורד צריך לרדת הקול השני מלמעלה.", want: [{ rule: "drop", how: "drop2" }], plant: "drop", ...C, s: "w C4+G4+A4+E5 | G3+F4+B4+D5 | A3+E4+G4+C5", changes: "C6 | G7 | C6", fix: { s: "w C4+G4+A4+E5 | B3+F4+G4+D5 | A3+E4+G4+C5" }, why: "כאן ירד השלישי, סול. זה drop 3. יפה, אבל לא מה שתכננו." },
        { kind: "hunt", key: "חמישה קולות", prompt: "כל אקורד מתאים לסימן, וכל 7 יורדת ל־3.", want: [{ rule: "fits" }, { rule: "guide" }], plant: null, ...C, sig: -3, s: "h Ab4+C5+G5 Ab4+C5+G5 | w G4+Bb4+F5", b: "h F3+Eb4 Bb2+D4 | w Eb3+D4", changes: "Fm9 Bb13 | Ebmaj9", why: "ii–V–I במי♭. מי♭ יורד לרה, והשאר כמעט לא זזים." },
      ],
    },
    {
      id: "open",
      title: "במחברת",
      instructions: "בלדה אחת, לאט.",
      items: [
        { kind: "open", prompt: "לפתוח שיר.", steps: ["קחו ארבע תיבות של מנגינה איטית, וכתבו מתחתיה רק שורשים.", "הוסיפו 7 או 5 מעל כל שורש. נגנו ככה פעם אחת, בלי שום דבר באמצע.", "עכשיו הוסיפו קול אחד או שניים באמצע, רק איפה שחסר משהו.", "הקליטו, והקשיבו לאקורד הנמוך ביותר. האם שומעים בו כל צליל?"] },
      ],
    },
  ],
};
