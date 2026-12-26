import type { TcWorkbook } from "../../twentieth/workbook/tasks";

const C = { meter: [4, 4] as [number, number], bpm: 84 };
const TOP = ["s" as const];

export const JZ13: TcWorkbook = {
  unit: 13,
  title: "סולם הסקסטה־מוקטן",
  lede: "בית ותנועה: לשמוע, לבנות, לטפס.",
  exercises: [
    {
      id: "ear",
      title: "הגענו הביתה?",
      instructions: "האקורדים מטפסים בסולם ונעצרים.",
      items: [
        { kind: "ear", prompt: "על מה הם נעצרו?", ...C, s: "q C4+D4+F4+A4 Db4+E4+G4+Bb4 D4+F4+A4+C5 E4+G4+Bb4+Db5 | w F4+A4+C5+D5", b: "w F2 | F2", options: ["אקורד הבית", "האקורד המוקטן"], answer: 0, is: [{ rule: "slide", tonic: "F", scale: "sixthDim", voices: TOP }], why: "ארבע מדרגות מהבית מביאות שוב הביתה." },
        { kind: "ear", prompt: "על מה הם נעצרו?", ...C, s: "q C4+D4+F4+A4 Db4+E4+G4+Bb4 D4+F4+A4+C5 Db4+E4+G4+Bb4 | q C4+D4+F4+A4 h. Db4+E4+G4+Bb4", b: "w F2 | F2", options: ["אקורד הבית", "האקורד המוקטן"], answer: 1, is: [{ rule: "slide", tonic: "F", scale: "sixthDim", voices: TOP }], why: "חמש מדרגות: מספר אי־זוגי. המתח נשאר פתוח." },
        { kind: "ear", prompt: "מז׳ור או מינור?", ...C, s: "q Bb3+D4+F4+G4 C4+Eb4+Gb4+A4 Db4+F4+G4+Bb4 Eb4+Gb4+A4+C5 | w F4+G4+Bb4+Db5", b: "w Bb2 | Bb2", options: ["מינור", "מז׳ור"], answer: 0, is: [{ rule: "fits", to: "Bbm6", voices: TOP, cols: [2, 4] }], why: "האקורד הראשון מטעה, כי הוא מז׳ורי. מהשלישי והלאה זה B♭m6." },
      ],
    },
    {
      id: "keys",
      title: "לבנות את הזוג",
      instructions: "צליל אחד נתון. השלימו לארבעה.",
      items: [
        { kind: "keys", key: "D6", prompt: "הבית של רה מז׳ור, מהטרצה.", given: "F#3", range: ["E3", "G4"], want: [{ rule: "fits", to: "D6" }, { rule: "count", n: 4 }, { rule: "bass", notes: "F#" }], model: "F#3 A3 B3 D4", why: "פה♯, לה, סי, רה." },
        { kind: "keys", key: "C♯°7", prompt: "המוקטן שמוביל לרה, מאותו מקום בערך.", given: "G3", range: ["E3", "G4"], want: [{ rule: "fits", to: "C#dim7" }, { rule: "count", n: 4 }], model: "G3 Bb3 C#4 E4", why: "סול, סי♭, דו♯, מי. כל קול עלה מדרגה אחת." },
        { kind: "keys", key: "Gm6", prompt: "הבית של סול מינור, מהשורש.", given: "G3", range: ["E3", "G4"], flats: true, want: [{ rule: "fits", to: "Gm6" }, { rule: "count", n: 4 }, { rule: "bass", notes: "G" }], model: "G3 Bb3 D4 E4", why: "סול, סי♭, רה, מי." },
      ],
    },
    {
      id: "label",
      title: "בית או מוקטן?",
      instructions: "כל האקורדים מהסולם של E♭6, אבל לא לפי הסדר. הקישו ובחרו.",
      items: [
        { kind: "label", key: "מי♭ מז׳ור", prompt: "הבית: מי♭, סול, סי♭, דו.", ask: { given: ["בית", "מוקטן", "מוקטן", "בית", "מוקטן", "בית"] }, palette: ["בית", "מוקטן"], ...C, sig: -3, s: "h Bb3+C4+Eb4+G4 D4+F4+Ab4+B4 | B3+D4+F4+Ab4 C4+Eb4+G4+Bb4 | F4+Ab4+B4+D5 Eb4+G4+Bb4+C5", b: "w Eb2 | Eb2 | Eb2", why: "מספיק להסתכל על הצליל העליון: סול, סי♭ ודו שייכים לבית. סי, לה♭ ורה לא." },
      ],
    },
    {
      id: "climb",
      title: "להשלים את המדרגות",
      instructions: "כתבו את הקול החסר.",
      items: [
        { kind: "write", key: "רה מז׳ור", prompt: "שלושת הקולות התחתונים עולים בסולם של D6. הוסיפו את העליון, שעולה איתם.", open: ["s"], hints: { s: [0] }, ...C, sig: 2, s: "q B4 C#5 D5 E5 | F#5 G5 h A5", a: "q D4+F#4+A4 E4+G4+Bb4 F#4+A4+B4 G4+Bb4+C#5 | A4+B4+D5 Bb4+C#5+E5 h B4+D5+F#5", b: "w D3 | D3", want: [{ rule: "slide", tonic: "D", scale: "sixthDim", voices: ["s", "a"] }], why: "סי, דו♯, רה, מי, פה♯, סול, לה. הקול העליון מנגן כמעט רה מז׳ור רגיל." },
        { kind: "write", key: "סול מז׳ור", prompt: "המנגינה יורדת ועולה. כתבו בס בתנועה נגדית, צעד מול צעד, בסולם של G6.", open: ["b"], hints: { b: [0] }, ...C, sig: 1, s: "q G5 F#5 E5 Eb5 | D5 Eb5 E5 F#5 | w G5", b: "q G2 A2 B2 C3 | D3 C3 B2 A2 | w G2", want: [{ rule: "contrary" }, { rule: "scale", tonic: "G", scale: "sixthDim" }, { rule: "leap", max: 2, voices: ["b"] }, { rule: "fits", loose: true, to: "G6 F#dim7 G6 F#dim7 G6 F#dim7 G6 F#dim7 G6" }], why: "סול מול סול, לה מול פה♯, סי מול מי, דו מול מי♭, ומפגש על רה." },
      ],
    },
    {
      id: "hunt",
      title: "אקורד שלא מהסולם",
      instructions: "האקורדים צריכים להתחלף: בית, מוקטן, בית, מוקטן. הקישו על החריג, או קבעו שהכול תקין.",
      items: [
        { kind: "hunt", key: "סי♭ מז׳ור", prompt: "הסולם של B♭6.", want: [{ rule: "fits", to: "Bb6 Adim7 Bb6 Adim7 Bb6", voices: TOP }], plant: "fits", ...C, sig: -2, s: "q Bb3+D4+F4+G4 C4+Eb4+G4+A4 D4+F4+G4+Bb4 Eb4+Gb4+A4+C5 | w F4+G4+Bb4+D5", b: "w Bb2 | Bb2", fix: { s: "q Bb3+D4+F4+G4 C4+Eb4+Gb4+A4 D4+F4+G4+Bb4 Eb4+Gb4+A4+C5 | w F4+G4+Bb4+D5", b: "w Bb2 | Bb2" }, why: "סול שייך לבית. במוקטן צריך סול♭." },
        { kind: "hunt", key: "סול מינור", prompt: "הסולם של Gm6.", want: [{ rule: "fits", to: "Gm6 F#dim7 Gm6 F#dim7 Gm6", voices: TOP }], plant: null, ...C, sig: -2, s: "q G4+Bb4+D5+E5 F#4+A4+C5+Eb5 E4+G4+Bb4+D5 Eb4+F#4+A4+C5 | w D4+E4+G4+Bb4", b: "w G2 | G2", why: "הפעם יורדים. אותם שני אקורדים." },
      ],
    },
    {
      id: "open",
      title: "במחברת",
      instructions: "לאט, בלי פדאל.",
      items: [
        { kind: "open", prompt: "סולם של אקורדים ביום.", steps: ["נגנו את הסולם של C6 באקורדים, לאורך שתי אוקטבות ובחזרה.", "אותו דבר עם הסולם המינורי.", "נגנו תנועה נגדית, צליל בכל יד, ואז שניים.", "עברו לסולם הבא. סמנו אילו כבר הולכים בלי לחשוב."] },
      ],
    },
  ],
};
