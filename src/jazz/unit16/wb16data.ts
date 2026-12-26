import type { TcWorkbook } from "../../twentieth/workbook/tasks";

const SW = { meter: [4, 4] as [number, number], bpm: 112, swing: true as const, click: true as const, count: true as const };
const C = { meter: [4, 4] as [number, number], bpm: 72 };
const LOW = ["b" as const];
const S = { s: "e - F4 Bb4 D5 q. F5 e D5 | e - Eb5 C5 A4 h F4 | w D5" };
const HANDS = [
  { ...S, b: "w Bb2+A3 | F2+Eb3 | Bb2+G3" },
  { ...S, b: "w Bb2+D4 | F2+A3 | Bb2+D4" },
  { ...S, b: "q Bb2 D3+F3+A3 F2 D3+F3+A3 | F2 Eb3+G3+A3 C2 Eb3+G3+A3 | h Bb2 D3+F3+G3" },
];

export const JZ16: TcWorkbook = {
  unit: 16,
  title: "יד שמאל: סטרייד ו־shells",
  lede: "מעט צלילים, במקום הנכון.",
  exercises: [
    {
      id: "ear",
      title: "מה עושה יד שמאל?",
      instructions: "המנגינה זהה. הקשיבו רק למה שמתחתיה.",
      items: [
        { kind: "ear", prompt: "איזו יד שמאל?", ...SW, sig: -2, ...HANDS[2], options: ["shells", "דצימות", "סטרייד"], answer: 2, scores: HANDS, is: [{ rule: "clear", min: 1 }], why: "היד זזה בכל פעמה: בס, אקורד." },
        { kind: "ear", prompt: "איזו יד שמאל?", ...SW, sig: -2, ...HANDS[0], options: ["shells", "דצימות", "סטרייד"], answer: 0, scores: HANDS, is: [{ rule: "clear", min: 1 }], why: "שני צלילים בתוך אוקטבה אחת." },
        { kind: "ear", prompt: "איזו יד שמאל?", ...SW, sig: -2, ...HANDS[1], options: ["shells", "דצימות", "סטרייד"], answer: 1, scores: HANDS, is: [{ rule: "clear", min: 1 }], why: "הטרצה רחוקה מהשורש, וקרובה למנגינה." },
      ],
    },
    {
      id: "label",
      title: "איזה צליל נוסף לשורש?",
      instructions: "בכל אקורד שני צלילים. הקישו, ובחרו מה הצליל העליון.",
      items: [
        { kind: "label", key: "שישה shells", prompt: "3, ‏6 או 7?", ask: { member: "high" }, palette: ["3", "6", "7"], ...C, sig: -3, b: "w C3+Bb3 | F2+A3 | Bb2+Ab3 | Eb3+G3 | Ab2+F3 | G2+F3", changes: "Cm7 | F7 | Bb7 | Ebmaj7 | Ab6 | G7", why: "באקורדים שזזים בקווינטות 7 ו־3 מתחלפים. A♭6 שובר את הסדר." },
      ],
    },
    {
      id: "keys",
      title: "לבנות יד שמאל",
      instructions: "השורש נתון.",
      items: [
        { kind: "keys", key: "Em7", prompt: "shell עם הספטימה. שני צלילים בלבד.", given: "E3", range: ["E3", "E4"], want: [{ rule: "has", notes: "E D" }, { rule: "count", n: 2 }], model: "E3 D4", why: "מי ורה." },
        { kind: "keys", key: "A♭7", prompt: "דצימה.", given: "Ab2", range: ["G2", "E4"], flats: true, want: [{ rule: "has", notes: "Ab C" }, { rule: "count", n: 2 }, { rule: "gaps", min: 15 }], model: "Ab2 C4", why: "הטרצה של A♭ היא דו, ומעליה עוד אוקטבה." },
        { kind: "keys", key: "D7", prompt: "האקורד של הסטרייד: 3, ‏5 ו־7, קרובים זה לזה. פה♯ נתון.", given: "F#3", range: ["E3", "E4"], want: [{ rule: "fits", to: "D7" }, { rule: "count", n: 3 }, { rule: "has", notes: "F# A C" }], model: "F#3 A3 C4", why: "השורש כבר נמצא בבס, על הפעמה שלפני." },
      ],
    },
    {
      id: "write",
      title: "להשלים את היד",
      instructions: "כתבו את הקול החסר.",
      items: [
        { kind: "write", key: "שמונה תיבות", prompt: "השורשים כתובים. הוסיפו לכל אחד 3 או 7, כך שהקול העליון לא יזוז יותר מחצי טון או טון.", open: ["s"], hints: { s: [0] }, ...C, clefs: ["bass", "bass"], s: "w D4 | C#4 | C4 | B3 | B3 | A3 | A3 | G#3", b: "w E3 | A2 | D3 | G2 | C3 | F2 | B2 | E2", changes: "Em7b5 | A7 | Dm7 | G7 | Cmaj7 | Fmaj7 | Bm7b5 | E7", want: [{ rule: "fits", loose: true }, { rule: "guide" }, { rule: "smooth", max: 2, voices: ["s"] }, { rule: "member", at: "high", are: ["7", "3", "7", "3", "7", "3", "7", "3"] }], why: "7, ‏3, ‏7, ‏3. מרה עד סול♯ בשמונה תיבות." },
        { kind: "write", key: "סטרייד", prompt: "האקורדים כתובים. כתבו את הבס: שורש על 1, והקווינטה שמתחתיו על 3. בתיבה האחרונה שורש.", open: ["b"], hints: { b: [0] }, ...C, bpm: 92, sig: -1, clefs: ["bass", "bass"], s: "q - A3+C4+D4 - A3+C4+D4 | q - Bb3+D4+F4 - Bb3+D4+F4 | q - Bb3+D4+E4 - Bb3+D4+E4 | q - A3+C4 h D4", b: "h F2 C2 | G2 D2 | C3 G2 | w F2", changes: "F6 | Gm7 | C7 | F6", want: [{ rule: "line", notes: "F C G D C G F", voices: LOW }, { rule: "leap", max: 10, voices: LOW }], why: "פה–דו, סול–רה, דו–סול, פה. עכשיו נגנו את שני הקולות ביד אחת." },
      ],
    },
    {
      id: "hunt",
      title: "משהו לא נוח",
      instructions: "הקישו על המקום הבעייתי, או קבעו שהכול תקין.",
      items: [
        { kind: "hunt", key: "shells", prompt: "כל shell צריך להתאים לסימן.", want: [{ rule: "fits", loose: true }], plant: "fits", ...C, sig: 2, b: "w E3+D4 | A2+C4 | D3+C#4 | G2+B3", changes: "Em7 | A7 | Dmaj7 | Gmaj7", fix: { b: "w E3+D4 | A2+C#4 | D3+C#4 | G2+B3" }, why: "הטרצה של A7 היא דו♯. דו טבעי הופך אותו למינור." },
        { kind: "hunt", key: "מקום למנגינה", prompt: "יד שמאל צריכה להישאר מתחת למנגינה.", want: [{ rule: "clear", min: 1 }], plant: "clear", ...SW, sig: 1, s: "e - B4 D5 G5 q F#5 D5 | e - A4 C5 E5 q D5 A4 | w G4", b: "w G2+F#3 | h D3+C4 D3+C5 | w G2+E3", fix: { s: "e - B4 D5 G5 q F#5 D5 | e - A4 C5 E5 q D5 A4 | w G4", b: "w G2+F#3 | h D3+C4 D3+C4 | w G2+E3" }, why: "דו עלה אוקטבה אחת יותר מדי, ונכנס לתוך הקו." },
        { kind: "hunt", key: "דצימות", prompt: "כל דצימה צריכה להתאים לסימן.", want: [{ rule: "fits", loose: true }], plant: null, ...C, sig: -2, b: "w Bb2+D4 | G2+Bb3 | C3+Eb4 | F2+A3", changes: "Bb6 | Gm7 | Cm7 | F7", why: "ארבע דצימות: גדולה, קטנה, קטנה, גדולה." },
      ],
    },
    {
      id: "open",
      title: "במחברת",
      instructions: "על הפסנתר.",
      items: [
        { kind: "open", prompt: "שיר אחד, שלוש ידיים.", steps: ["בחרו שיר שאתם יודעים, ונגנו את המנגינה עם shells.", "שוב, בדצימות שבורות עם פדאל.", "שוב, בסטרייד, לאט. קודם רק יד שמאל, בלי להסתכל עליה.", "בחרו איזו יד מתאימה לבית הראשון, ואיזו לאחרון."] },
      ],
    },
  ],
};
