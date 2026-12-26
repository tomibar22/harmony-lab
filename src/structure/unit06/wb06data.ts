import type { StWorkbook } from "../workbook/tasks";

const HOW = ["קול אחד", "שני קולות"];

export const ST06: StWorkbook = {
  unit: 6,
  title: "שני קולות בקו אחד",
  lede: "לשמוע מה מסתתר בין הקפיצות.",
  exercises: [
    {
      id: "ear",
      title: "כמה קולות?",
      instructions: "מנגינה בלי ליווי. נסו לשיר רק את הצלילים הנמוכים.",
      items: [
        { kind: "ear", prompt: "כמה קולות מסתתרים במנגינה?", sig: 1, meter: [4, 4], bpm: 92, s: "e B4 G4 C5 G4 D5 G4 E5 G4 | w D5", options: HOW, answer: 1, why: "למעלה סי, דו, רה, מי, רה. למטה סול, שלא זז." },
        { kind: "ear", prompt: "כמה קולות מסתתרים במנגינה?", sig: 1, meter: [4, 4], bpm: 92, s: "e G4 A4 B4 C5 D5 E5 D5 C5 | w B4", options: HOW, answer: 0, why: "הכול בצעדים. קו אחד." },
        { kind: "ear", prompt: "כמה קולות מסתתרים במנגינה?", sig: 1, meter: [4, 4], bpm: 92, s: "e B4 G4 A4 F#4 G4 E4 F#4 D#4 | w E4", options: HOW, answer: 1, why: "סי, לה, סול, פה♯, מי, ומתחתיו קו שני שיורד איתו בטרצות." },
      ],
    },
    {
      id: "peel",
      title: "להפריד",
      instructions: "הקישו על הצלילים שביקשו.",
      items: [
        { kind: "peel", key: "פה מז׳ור", prompt: "כל הצלילים של הקול התחתון.", find: { notes: [1, 3, 5, 7, 9, 11] }, free: [12], tonic: "F", sig: -1, meter: [4, 4], bpm: 88, s: "e A4 F4 Bb4 F4 C5 F4 Bb4 F4 | G4 E4 G4 E4 h F4", b: "w F3 | h C3 F3", deep: { s: "0 1a 2 2a 1 2a 2 2a | 0 1a 1 2a 0", b: "0 | 0 0" }, roots: "0:I . . . . . . . | 0:V . . . 0:I", why: "פה, ואז מי, ובחזרה לפה. שכן אחד איטי." },
        { kind: "peel", key: "רה מינור", prompt: "שלושת צלילי השלד. זהירות מהצליל הגבוה.", find: { deep: 0 }, tonic: "D", sig: -1, meter: [4, 4], bpm: 80, s: "q F4 A4 G4 F4 | E4 A4 F4 E4 | w D4", t: "w A3 | C#4 | A3", b: "w D3 | A2 | D3", deep: { s: "0 1a 2 1 | 0 2a 2 1 | 0", b: "0 | 0 | 0" }, roots: "0:i . . . | 0:V . . . | 0:i", why: "פה, מי, רה. לה הוא קול פנימי שקפץ מעל הקו." },
      ],
    },
    {
      id: "name",
      title: "לאן קפצנו?",
      instructions: "הקישו על כל צליל מסומן, ובחרו מה הוא עושה.",
      items: [
        { kind: "name", key: "דו מז׳ור", prompt: "השלד הוא מי, רה, דו למעלה.", at: [1, 3, 5, 7], tonic: "C", meter: [4, 4], bpm: 84, s: "q E5 C5 G4 E4 | D5 D4 G4 B4 | w C5", t: "w G3 | F3 | E3", b: "w C3 | G2 | C3", deep: { s: "0 1 1 1 | 0 1 1 1 | 0", b: "0 | 0 | 0" }, roots: "0:I . . . | 0:V7 . . . | 0:I", why: "מי ירד אוקטבה, וגם רה. סי מוביל לדו." },
      ],
    },
    {
      id: "split",
      title: "לכתוב את שני הקולות",
      instructions: "הקו נתון במילים. הקול העליון כבר כתוב, השלימו את התחתון.",
      items: [
        { kind: "write", key: "דו מז׳ור", prompt: "הקו: מי–סול, פה–לה, מי–סול, רה–פה, דו–מי.", open: ["a"], hints: { a: [0] }, meter: [4, 4], bpm: 80, s: "q E5 F5 E5 D5 | w C5", a: "q G4 A4 G4 F4 | w E4", want: [{ rule: "line", voices: ["a"], notes: "G A G F E" }], why: "סול, לה, סול, פה, מי. שני הקולות זזים יחד, בסקסטות." },
        { kind: "write", key: "סי♭ מז׳ור", prompt: "הקו: סי♭–פה, לה–פה, סי♭–פה, דו–פה, רה–סי♭.", open: ["a"], hints: { a: [0] }, sig: -2, meter: [4, 4], bpm: 80, s: "q Bb4 A4 Bb4 C5 | w D5", a: "q F4 F4 F4 F4 | w Bb4", want: [{ rule: "line", voices: ["a"], notes: "F F F F Bb" }], why: "פה עומד עד הסוף, ורק אז מצטרף לאקורד." },
      ],
    },
    {
      id: "skel",
      title: "איזה שלד מתחת?",
      instructions: "המנגינה קופצת. הקשיבו לקו שזז בצעדים.",
      items: [
        { kind: "skel", prompt: "מה השלד של המנגינה?", tonic: "G", sig: 1, meter: [4, 4], bpm: 84, s: "e B4 G4 C5 G4 D5 G4 B4 G4 | A4 F#4 C5 F#4 A4 F#4 D4 F#4 | w G4", b: "w G3 | D3 | G2", deep: { s: "0 1a 2 2a 1 2a 1 2a | 0 1a 2 2a 1 2a 1 2a | 0", b: "0 | 0 | 0" }, roots: "0:I . . . . . . . | 0:V7 . . . . . . . | 0:I", not: [{ s: "h D5 C5 B4", b: "h G3 D3 G2" }, { s: "h B4 C5 B4", b: "h G3 D3 G2" }], answer: 0, why: "סי, לה, סול. דו ורה עלו מעל הקו וחזרו." },
      ],
    },
    {
      id: "grow",
      title: "להצמיח",
      instructions: "הקישו על צליל, ובחרו מה יבוא אחריו.",
      items: [
        { kind: "grow", key: "מי♭ מז׳ור", prompt: "שלוש קפיצות באקורד.", need: { A: 3 }, seed: { tonic: "Eb", sig: -3, meter: [4, 4], bpm: 84, s: "h G4 G4 | F4 F4 | w Eb4", a: "h Eb4 Eb4 | C4 D4 | w Bb3", b: "h Eb3 G2 | Ab2 Bb2 | w Eb2", roots: "0:I 0:I6 0:ii6 0:V 0:I", ends: "free" }, why: "כל קפיצה פותחת קול שני. נגנו לאט, וחפשו אותו." },
      ],
    },
    {
      id: "open",
      title: "במחברת",
      instructions: "עם תווים של קטע לכלי אחד: צ׳לו, חליל או כינור.",
      items: [{ kind: "open", prompt: "להפריד קולות.", steps: ["בחרו ארבע תיבות עם הרבה קפיצות.", "העתיקו כל קול לשורה משלו.", "נגנו את השורות יחד, כאקורדים.", "חזרו לקו המקורי, ונסו להשמיע את שני הקולות."] }],
    },
  ],
};
