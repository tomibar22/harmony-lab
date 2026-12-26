import type { StWorkbook } from "../workbook/tasks";

const FOUR = ["מהמז׳ור", "מהמינור"];

export const ST09: StWorkbook = {
  unit: 9,
  title: "טונליות אחת",
  lede: "תחנות, צבעים, ובית אחד.",
  exercises: [
    {
      id: "ear",
      title: "באיזה אור?",
      instructions: "בית, המדרגה הרביעית, ובית. הקשיבו לצבע של האקורד שבאמצע.",
      items: [
        { kind: "ear", prompt: "מאיפה לקוחה המדרגה הרביעית?", sig: -1, meter: [4, 4], bpm: 66, s: "h C5 Db5 | w C5", a: "h A4 Bb4 | w A4", t: "h F4 F4 | w F4", b: "h F3 Bb2 | w F3", options: FOUR, answer: 1, why: "הקול העליון עלה רק חצי טון, אל רה♭." },
        { kind: "ear", prompt: "מאיפה לקוחה המדרגה הרביעית?", sig: -1, meter: [4, 4], bpm: 66, s: "h C5 D5 | w C5", a: "h A4 Bb4 | w A4", t: "h F4 F4 | w F4", b: "h F3 Bb2 | w F3", options: FOUR, answer: 0, why: "רה רגיל. האקורד מז׳ורי." },
        { kind: "ear", prompt: "מאיפה לקוחה המדרגה הרביעית? הפעם השינוי מתחבא באמצע.", sig: 1, meter: [4, 4], bpm: 66, s: "h B4 C5 | w B4", a: "h G4 G4 | w G4", t: "h D4 Eb4 | w D4", b: "h G3 C3 | w G3", options: FOUR, answer: 1, why: "מי♭ בטנור. המנגינה עצמה לא השתנתה." },
      ],
    },
    {
      id: "where",
      title: "איפה אנחנו?",
      instructions: "נגנו, והסתכלו על האקורד המסומן.",
      items: [
        { kind: "quiz", key: "סול מז׳ור", prompt: "באיזה בית זמני ביקרנו?", music: { sig: 1, meter: [4, 4], bpm: 76, s: "q B4 A4 G4 F#4 | h E4 F#4 | w G4", a: "q G4 F#4 E4 D#4 | h E4 C4 | w B3", t: "q D4 B3 B3 A3 | h G3 A3 | w G3", b: "q G3 D#3 E3 B2 | h E3 D3 | w G2" }, mark: [4], options: ["מי מינור", "רה מז׳ור", "דו מז׳ור"], answer: 0, why: "רה♯ הוא הצליל המוביל של מי. בשלד זה פשוט vi, בדרך אל V." },
        { kind: "quiz", key: "פה מז׳ור", prompt: "מה המדרגה של האקורד המסומן?", music: { sig: -1, meter: [4, 4], bpm: 72, s: "h A4 Ab4 | q G4 G4 h F4", a: "h F4 F4 | q F4 E4 h C4", t: "h C4 Db4 | q Db4 C4 h A3", b: "h F3 Db3 | q Bb2 C3 h F2" }, mark: [1], options: ["♭VI", "IV", "vi"], answer: 0, why: "רה♭, פה, לה♭. הוא לקוח מפה מינור, והוא מכין את V." },
      ],
    },
    {
      id: "write",
      title: "לכתוב",
      instructions: "השלימו את הקול החסר.",
      items: [
        { kind: "write", key: "סול מינור", prompt: "הבס של i, ♭II6, V, i.", open: ["b"], sig: -2, meter: [4, 4], bpm: 72, s: "h Bb4 Ab4 | F#4 G4", a: "h G4 Eb4 | D4 D4", t: "h D4 C4 | A3 Bb3", b: "h G3 C3 | D3 G2", want: [{ rule: "bass", notes: "G C D G" }], why: "♭II6 עומד על דו, ודו עולה אל רה." },
        { kind: "write", key: "מי♭ מז׳ור", prompt: "הטנור של I, IV, iv, I. הוא יורד חצאי טונים מהצליל השני.", open: ["t"], sig: -3, meter: [4, 4], bpm: 72, s: "h G4 Ab4 | Ab4 G4", a: "h Eb4 Eb4 | Eb4 Eb4", t: "h Bb3 C4 | Cb4 Bb3", b: "h Eb3 Ab2 | Ab2 Eb3", want: [{ rule: "line", voices: ["t"], notes: "Bb C Cb Bb" }], why: "דו שייך ל־IV, דו♭ ל־iv. ואז סי♭, חזרה בבית." },
      ],
    },
    {
      id: "peel",
      title: "לקלף",
      instructions: "בדרך יש תחנה עם קדנצה. היא לא הסוף.",
      items: [
        { kind: "peel", key: "סי♭ מז׳ור", prompt: "מצאו את שלושת צלילי השלד במנגינה.", find: { deep: 0 }, free: [10], tonic: "Bb", sig: -2, meter: [4, 4], bpm: 88, s: "q D5 C5 Bb4 D5 | C5 D5 E5 F5 | Eb5 D5 C5 A4 | w Bb4", a: "q F4 A4 F4 Bb4 | F4 F4 Bb4 A4 | C5 Bb4 A4 Eb4 | w D4", b: "q Bb3 F3 Bb3 G3 | A3 Bb3 C4 F3 | A3 Bb3 F3 F3 | w Bb2", deep: { s: "0 2 1 1 | 0 2 2 1 | 2 1 1 2 | 0", b: "0 2 1 1 | 2 2 2 0 | 2 1 1 1 | 0" }, roots: "0:I 2:V 1:I 1:vi | 2:V6 2:I 2:V7/V 0:V | 2:V65 1:I 1:V 1:V7 | 0:I", why: "רה, דו, סי♭. כל התיבה השנייה, כולל הקדנצה בפה מז׳ור, מאריכה את דו." },
      ],
    },
    {
      id: "skel",
      title: "איזה שלד מתחת?",
      instructions: "במינור, עם ביקור במז׳ור. הקשיבו, ובחרו.",
      items: [
        { kind: "skel", prompt: "עקבו אחרי הבס.", tonic: "D", sig: -1, meter: [4, 4], bpm: 84, s: "q F5 E5 D5 C#5 | D5 E5 F5 A5 | G5 F5 E5 C#5 | w D5", a: "q A4 A4 A4 G4 | F4 Bb4 A4 C5 | D5 D5 C#5 G4 | w F4", b: "q D3 C#3 D3 A2 | Bb2 C3 F3 F3 | Bb2 A2 A2 A2 | w D3", deep: { s: "0 2 1 2 | 1 2 1 2 | 3 1 0 1 | 0", b: "0 2 1 2 | 3 2 0 1 | 1 1 0 1 | 0" }, roots: "0:i 2:V6 1:i 2:V | 2:VI 2:V7/III 0:III . | 1:iv6 1:i64 0:V 1:V7 | 0:i", not: [{ s: "h F5 E5 F5", b: "h D3 C3 F3" }, { s: "h A5 G5 F5", b: "h F3 C3 F3" }], answer: 0, why: "הבס פורש את האקורד הביתי: רה, פה, לה, רה. פה מז׳ור היה המדרגה האמצעית." },
      ],
    },
    {
      id: "grow",
      title: "להצמיח",
      instructions: "השלד כבר צבוע. הוסיפו תנועה.",
      items: [
        { kind: "grow", key: "לה מז׳ור", prompt: "שני שכנים, צליל עובר וקפיצה באקורד.", need: { N: 2, P: 1, A: 1 }, seed: { tonic: "A", sig: 3, meter: [4, 4], bpm: 80, s: "h C#5 D5 | D5 C#5 | w B4 | A4", a: "h E4 F#4 | F4 E4 | w G#4 | E4", t: "h A3 A3 | A3 A3 | w D4 | C#4", b: "h A2 D3 | D3 A2 | w E3 | A2", roots: "0:I 0:IV 0:iv 0:I 0:V7 0:I", ends: "free" }, why: "מעל iv, גם הקישוטים מקבלים צבע מינורי." },
      ],
    },
    {
      id: "open",
      title: "במחברת",
      instructions: "עם יצירה שיש בה מודולציה.",
      items: [{ kind: "open", prompt: "מפת תחנות.", steps: ["כתבו את כל הקדנצות, ובאיזה סולם כל אחת.", "תנו לכל סולם מספר לפי הבית הראשי.", "קראו את המספרים ברצף. האם זו דרך שאתם מכירים?", "נגנו רק את הבסים של התחנות."] }],
    },
  ],
};
