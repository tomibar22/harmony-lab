import type { TcWorkbook } from "../../twentieth/workbook/tasks";

const C = { meter: [4, 4] as [number, number], bpm: 80 };
const TOP = ["s" as const];
const S = "q G4 Bb4 h D5 | q Eb5 C5 h A4 | w G4";
const NAMES = ["שלד", "בלי שורש, עם בס", "מבנה עליון", "אקורדי בלוק", "הרמוניה חדשה"];
const WAYS = [
  { s: S, b: "w C3+Bb3 | F2+A3 | Bb2+D3" },
  { s: S, t: "w Eb3+G3+Bb3+D4 | Eb3+G3+A3+D4 | D3+F3+G3+C4", b: "w C2 | F2 | Bb1" },
  { s: "q G4 Bb4 h G4+Bb4+D5 | q Eb5 C5 h D4+F#4+A4 | w C4+D4+G4", b: "w C3+Eb3+Bb3 | F2+Eb3+A3 | Bb2+F3" },
  { s: "q Bb3+C4+Eb4+G4 C4+Eb4+G4+Bb4 h Eb4+G4+Bb4+D5 | q G4+A4+C5+Eb5 Eb4+G4+A4+C5 h C4+Eb4+G4+A4 | w Bb3+D4+F4+G4", b: "w C3 | F2 | Bb2" },
  { s: S, t: "w G3+Bb3+D4 | Eb3+A3+C4 | F3+Bb3+D4", b: "w Eb2 | F#2 | G2" },
];
const P = { ...C, sig: -2, options: NAMES };

export const JZ20: TcWorkbook = {
  unit: 20,
  title: "סינתזה",
  lede: "לשמוע, לבחור, ולכתוב משהו משלכם.",
  exercises: [
    {
      id: "ear",
      title: "איך זה מעובד?",
      instructions: "מנגינה חדשה, שלוש תיבות, חמש דרכים.",
      items: [
        { kind: "ear", prompt: "מה שומעים?", ...P, ...WAYS[3], answer: 3, is: [{ rule: "drop", how: "close", voices: TOP }], why: "כל צליל במנגינה מגיע עם אקורד צפוף משלו." },
        { kind: "ear", prompt: "מה שומעים?", ...P, ...WAYS[0], answer: 0, is: [{ rule: "fits", loose: true, voices: ["b"], to: "Cm7 F7 Bbmaj7", cols: [0, 3, 6] }], why: "מנגינה, ושני צלילים ביד שמאל." },
        { kind: "ear", prompt: "מה שומעים?", ...P, ...WAYS[4], answer: 4, is: [{ rule: "fits", to: "Ebmaj7 F#dim7 Gm7", cols: [0, 3, 6], loose: true }], why: "הבס מטפס מי♭, פה♯, סול, והסוף הפך למינור." },
        { kind: "ear", prompt: "מה שומעים?", ...P, ...WAYS[2], answer: 2, is: [{ rule: "fits", to: "F13b9", cols: [5] }], why: "בתיבה השנייה משולש רה מז׳ור מעל F7: ‏13, ♭9 ו־3." },
      ],
    },
    {
      id: "label",
      title: "איזה סימן?",
      instructions: "חמש פריסות, והבס מתחתיהן. הקישו ובחרו את הסימן.",
      items: [
        { kind: "label", key: "חמישה אקורדים", prompt: "חפשו קודם את 3 ו־7.", ask: "symbol", palette: ["D♭maj7", "E♭13", "A♭6/9", "C7alt", "Fm9", "B♭7sus"], ...C, s: "w F4+Ab4+C5 | G4+C5+F5 | E4+Ab4+Eb5 | F4+Bb4+Eb5 | Eb4+F4+C5", b: "w Db3 | Eb2+Db3 | C3+Bb3 | Ab2+C4 | Bb2+Ab3", changes: "Dbmaj7 | Eb13 | C7alt | Ab69 | Bb7sus", why: "הסימן אומר מה חייב להיות. הפריסה אומרת איך זה נשמע." },
      ],
    },
    {
      id: "keys",
      title: "מנגינה בקצה",
      instructions: "הצליל העליון הוא המנגינה. השלימו מתחתיו לפי הדרך.",
      items: [
        { kind: "keys", key: "אקורדי בלוק", prompt: "הבית הוא E♭6, והמנגינה סול. ארבעה קולות צמודים.", given: "G4", range: ["G3", "A4"], flats: true, want: [{ rule: "fits", to: "Eb6" }, { rule: "count", n: 4 }, { rule: "drop", how: "close" }, { rule: "top", notes: "G" }], model: "Bb3 C4 Eb4 G4", why: "סול שייך לבית, ולכן הוא מקבל סקסטה." },
        { kind: "keys", key: "אקורדי בלוק", prompt: "אותו בית, והמנגינה לה♭.", given: "Ab4", range: ["G3", "A4"], flats: true, want: [{ rule: "fits", to: "Ddim7" }, { rule: "count", n: 4 }, { rule: "drop", how: "close" }, { rule: "top", notes: "Ab" }], model: "B3 D4 F4 Ab4", why: "לה♭ לא שייך, ולכן הוא מקבל את המוקטן." },
        { kind: "keys", key: "מבנה עליון", prompt: "B♭7, והמנגינה רה. משולש מז׳ורי שבנוי על 13 של האקורד.", given: "D5", range: ["E4", "E5"], want: [{ rule: "has", notes: "G B D" }, { rule: "count", n: 3 }, { rule: "top", notes: "D" }], model: "G4 B4 D5", why: "סול מז׳ור מעל B♭7: ‏13, ♭9 ו־3." },
      ],
    },
    {
      id: "hunt",
      title: "עיבוד עם טעות",
      instructions: "הקישו על המקום הבעייתי, או קבעו שהכול תקין.",
      items: [
        { kind: "hunt", key: "הרמוניה חדשה", prompt: "כל אקורד, עם המנגינה, צריך להתאים לסימן.", want: [{ rule: "fits", loose: true }], plant: "fits", ...C, s: "w E5 | E5 | E5 | E5", t: "w G3+B3 | A3+C#4 | A3+C4 | G3+A3", b: "w A2 | F#2 | F2 | C3", changes: "Am9 | F#m7b5 | Fmaj7 | C6", fix: { s: "w E5 | E5 | E5 | E5", t: "w G3+B3 | A3+C4 | A3+C4 | G3+A3", b: "w A2 | F#2 | F2 | C3" }, why: "ב־F♯m7♭5 הקווינטה מוקטנת, דו. דו♯ הופך אותו ל־F♯m7, והירידה הכרומטית נשברת." },
        { kind: "hunt", key: "אקורדי בלוק ב־drop 2", prompt: "כל האקורדים צריכים להיות ב־drop 2.", want: [{ rule: "drop", how: "drop2" }], plant: null, ...C, sig: -1, s: "q C4+D4+A4 Db4+E4+Bb4 D4+F4+C5 Db4+E4+Bb4 | w C4+D4+A4", b: "q F3 G3 A3 G3 | w F3", why: "F6 ו־E°7 לסירוגין, והקול השני למטה." },
      ],
    },
    {
      id: "write",
      title: "ארבע תיבות משלכם",
      instructions: "יד שמאל כתובה. המנגינה שלכם.",
      items: [
        { kind: "write", key: "סול מז׳ור", prompt: "עלו בטרצות או בקוורטות, רדו בצעדים, כרצונכם. על 1 של כל תיבה 3, ‏5, ‏7 או 9. כל צליל בסולם של האקורד שלו, ובלי לחזור על צליל. הסוף: 3 או 9 של Gmaj9.", open: ["s"], ...C, sig: 1, s: "q G4 B4 h D5 | q C5 E5 D5 C5 | h B4 D5 | w A4", b: "w A2+G3+C4 | D3+F#3+C4 | G2+F#3+B3 | G2+F#3+B3", changes: "Am7 | D7 | Gmaj9 | .", want: [{ rule: "inside", voices: TOP }, { rule: "lands", tones: "3 5 7 9", beats: [1], voices: TOP }, { rule: "lands", tones: "3 9", beats: [1], voices: TOP, cols: [9] }, { rule: "leap", max: 9, voices: TOP }, { rule: "still", voices: TOP }], why: "שרו אותה פעם אחת. אם היא נשארת בראש, היא טובה." },
      ],
    },
    {
      id: "plan",
      title: "איך הייתם בונים את זה?",
      instructions: "אין כאן רק תשובה נכונה אחת בעולם, אבל יש אחת שהגיונית יותר.",
      items: [
        { kind: "quiz", key: "שלושה סיבובים", prompt: "אתם לבד, ומנגנים מנגינה שלוש פעמים. איזה סדר בונה מתח?", options: ["שלד, בלוק, הרמוניה חדשה", "בלוק, בלוק, בלוק", "הרמוניה חדשה, ואז שלד, ואז סוף באמצע"], answer: 0, why: "קודם מציגים, אחר כך מעבים, ורק אז משנים." },
        { kind: "quiz", key: "דואט עם זמר", prompt: "הזמר באמצע המקלדת. מה אתם מנגנים?", options: ["shells ומעט אקורדים מעליו", "את המנגינה בבלוק, יחד איתו", "סולו"], answer: 0, why: "המנגינה שלו. אתם שאר התזמורת." },
      ],
    },
    {
      id: "open",
      title: "במחברת",
      instructions: "הפרויקט של הספר.",
      items: [
        { kind: "open", prompt: "עיבוד אחד שלם.", steps: ["בחרו שיר של 32 תיבות, או בלוז.", "כתבו מנגינה ובס, ותקנו עד שהם עומדים לבד.", "לכל שמונה תיבות בחרו דרך אחת מהחמש, וכתבו למה.", "הוסיפו פתיחה וסיום.", "הקליטו, חכו יום, והאזינו. מה הייתם מורידים?"] },
      ],
    },
  ],
};
