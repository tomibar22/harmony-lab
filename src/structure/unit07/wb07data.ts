import type { StWorkbook } from "../workbook/tasks";

const END = ["נסגר", "הפתיע", "נעצר באמצע"];

export const ST07: StWorkbook = {
  unit: 7,
  title: "קדנצה בתוך הבית",
  lede: "פסיק, נקודה, ושלוש נקודות.",
  exercises: [
    {
      id: "ear",
      title: "איך זה נגמר?",
      instructions: "הקשיבו לשני האקורדים האחרונים.",
      items: [
        { kind: "ear", prompt: "איך נגמר המשפט?", sig: -2, meter: [4, 4], bpm: 80, s: "q D5 Eb5 D5 C5 | w Bb4", a: "q Bb4 Bb4 Bb4 A4 | w Bb4", t: "q F4 G4 F4 F4 | w D4", b: "q Bb3 Eb3 F3 F3 | w G3", options: END, answer: 1, why: "הבס עלה מפה לסול במקום ללכת הביתה. זה vi." },
        { kind: "ear", prompt: "איך נגמר המשפט?", sig: -2, meter: [4, 4], bpm: 80, s: "q D5 F5 Eb5 D5 | w C5", a: "q Bb4 Bb4 G4 Bb4 | w A4", t: "q F4 D4 Eb4 F4 | w F4", b: "q Bb2 Bb2 C3 F3 | w F3", options: END, answer: 2, why: "עצרנו על הדומיננטה. המנגינה תלויה על דו." },
        { kind: "ear", prompt: "איך נגמר המשפט?", sig: -2, meter: [4, 4], bpm: 80, s: "q D5 Eb5 D5 C5 | w Bb4", a: "q Bb4 Bb4 Bb4 A4 | w F4", t: "q F4 G4 F4 Eb4 | w D4", b: "q Bb3 Eb3 F3 F3 | w Bb2", options: END, answer: 0, why: "אותה מנגינה כמו בראשון, אבל הפעם הבס הגיע הביתה." },
      ],
    },
    {
      id: "which",
      title: "מי סוגרת?",
      instructions: "הקשיבו למשפט כולו, ובחרו.",
      items: [
        { kind: "quiz", key: "מי מינור", prompt: "שתי דומיננטות מסומנות. איזו שייכת לשלד?", music: { sig: 1, meter: [4, 4], bpm: 76, s: "q G4 F#4 E4 G4 | A4 G4 F#4 F#4 | w E4", a: "q E4 D#4 B3 E4 | E4 E4 D#4 D#4 | w B3", t: "q B3 B3 G3 G3 | C4 B3 B3 A3 | w G3", b: "q E3 B2 E3 C3 | A2 B2 B2 B2 | w E2", rn: "i V i VI iv i64 V V7 i" }, mark: [1, 6], options: ["הראשונה", "השנייה"], answer: 1, why: "הראשונה חזרה מיד ל־i, והמשפט המשיך. אחרי השנייה הוא נגמר." },
      ],
    },
    {
      id: "peel",
      title: "לקלף",
      instructions: "הקישו על צלילי השלד.",
      items: [
        { kind: "peel", key: "מי♭ מז׳ור", prompt: "שלושה צלילים במנגינה.", find: { deep: 0 }, tonic: "Eb", sig: -3, meter: [4, 4], bpm: 84, s: "q G4 F4 Eb4 G4 | Ab4 G4 F4 D4 | w Eb4", a: "q Eb4 D4 Bb3 Eb4 | C4 Eb4 D4 Bb3 | w Bb3", b: "q Eb3 Bb2 Eb3 C3 | F3 Bb2 Bb2 Bb2 | w Eb3", deep: { s: "0 2 1 1 | 2 1 0 1 | 0", b: "0 2 1 1 | 1 0 1 1 | 0" }, roots: "0:I 2:V 1:I 1:vi | 1:ii 1:I64 0:V 1:V | 0:I", why: "סול, פה, מי♭, כשפה הוא זה שבתיבה השנייה. הראשון שייך לקדנצה הקטנה." },
        { kind: "peel", key: "פה מינור", prompt: "ועכשיו שלושה צלילים בבס.", voice: "b", find: { deep: 0 }, free: [7], tonic: "F", sig: -4, meter: [4, 4], bpm: 76, s: "q C5 Db5 C5 Bb4 | Ab4 Bb4 Ab4 G4 | w F4", a: "q Ab4 F4 Ab4 E4 | F4 F4 F4 E4 | w C4", b: "q F3 Bb2 F3 C3 | F3 Bb2 C3 C3 | w F2", deep: { s: "0 2 1 0 | 0 2 1 0 | 0", b: "0 2 1 1 | 1 1 0 1 | 0" }, roots: "0:i 2:iv 1:i 1:V7 | 1:i 1:iv 1:i64 0:V | 0:i", why: "פה, דו, פה. הדו שבסוף התיבה הראשונה חזר מיד לפה." },
      ],
    },
    {
      id: "write",
      title: "לכתוב את הבס",
      instructions: "הקולות העליונים נתונים. כל הבסים במצב יסוד, חוץ מ־ii.",
      items: [
        { kind: "write", key: "רה מז׳ור", prompt: "I, V, I, vi, ii6, V, I.", open: ["b"], sig: 2, meter: [4, 4], bpm: 80, s: "q F#4 E4 D4 F#4 | h E4 E4 | w D4", a: "q D4 C#4 A3 D4 | h B3 C#4 | w A3", b: "q D3 A2 D3 B2 | h G2 A2 | w D3", want: [{ rule: "bass", notes: "D A D B G A D" }], why: "רה, לה, רה, ואז הדרך הארוכה: סי, סול, לה, רה." },
        { kind: "write", key: "לה מינור", prompt: "i, iv, V, VI, ii°6, V, i.", open: ["b"], meter: [4, 4], bpm: 76, s: "q C5 D5 B4 A4 | h B4 B4 | w A4", a: "q E4 F4 G#4 A4 | h F4 G#4 | w E4", b: "q A3 D3 E3 F3 | h D3 E3 | w A2", want: [{ rule: "bass", notes: "A D E F D E A" }], why: "אחרי מי הבס עולה לפה. זו ההפתעה. בפעם השנייה הוא הולך הביתה." },
      ],
    },
    {
      id: "skel",
      title: "איזה שלד מתחת?",
      instructions: "הקשיבו עד הסוף, ובחרו.",
      items: [
        { kind: "skel", prompt: "שימו לב מתי V באמת עוצרת אותנו.", tonic: "G", sig: 1, meter: [3, 4], bpm: 92, s: "q B4 C5 A4 | B4 D5 C5 | B4 A4 F#4 | h. G4", a: "q D4 E4 F#4 | D4 G4 E4 | G4 F#4 D4 | h. D4", b: "q G3 C3 D3 | G2 B2 C3 | D3 D3 D3 | h. G2", deep: { s: "0 2 2 | 1 1 2 | 1 0 1 | 0", b: "0 2 2 | 1 1 2 | 0 1 1 | 0" }, roots: "0:I 2:IV 2:V | 1:I 1:I6 2:IV | 1:I64 0:V 1:V | 0:I", not: [{ s: "h B4 A4 B4", b: "h G3 D3 G2" }, { s: "h D5 C5 B4", b: "h G3 D3 G3" }], answer: 2, why: "סי נשאר בתוקף עד התיבה השלישית. ה־V בסוף התיבה הראשונה הייתה קטנה." },
      ],
    },
    {
      id: "grow",
      title: "להצמיח",
      instructions: "הקישו על צליל, ובחרו מה יבוא אחריו.",
      items: [
        { kind: "grow", key: "מי מז׳ור", prompt: "שכן, קפיצה באקורד ושני צלילים עוברים.", need: { N: 1, A: 1, P: 2 }, seed: { tonic: "E", sig: 4, meter: [4, 4], bpm: 80, s: "h G#4 F#4 | E4 G#4 | F#4 F#4 | w E4", a: "h B3 D#4 | B3 E4 | C#4 D#4 | w B3", b: "h E3 B2 | E3 C#3 | A2 B2 | w E2", roots: "0:I 0:V 0:I 0:vi 0:ii6 0:V 0:I", ends: "free" }, why: "כדאי לשמור את הקישוטים לדרך, ולהשאיר את הסוף נקי." },
      ],
    },
    {
      id: "open",
      title: "במחברת",
      instructions: "עם יצירה קצרה שאתם מנגנים.",
      items: [{ kind: "open", prompt: "למיין דומיננטות.", steps: ["סמנו כל V בשמונה התיבות הראשונות.", "כתבו ליד כל אחת: עוברת, שכנה, מבטיחה, או סוגרת.", "מצאו את זו שהמשפט לא יכול בלעדיה.", "נגנו רק את I הראשון, אותה, ו־I האחרון."] }],
    },
  ],
};
