import type { StWorkbook } from "../workbook/tasks";

export const ST01: StWorkbook = {
  unit: 1,
  title: "אותו אקורד, תפקיד אחר",
  lede: "שלוש שאלות: מאיפה, לאן, ואיך.",
  exercises: [
    {
      id: "ear",
      title: "נשארנו, נעצרנו או הגענו?",
      instructions: "הקשיבו למשפט, ובחרו לאן הוא הלך.",
      items: [
        { kind: "ear", prompt: "לאן הגענו?", sig: 1, meter: [4, 4], bpm: 80, s: "q B4 A4 B4 C5 | h A4 G4", a: "q D4 D4 D4 E4 | h F#4 D4", t: "q B3 C4 B3 A3 | h A3 B3", b: "q G2 F#2 G2 C3 | h D3 G2", options: ["נשארנו בבית", "נעצרנו בדומיננטה", "יצאנו וחזרנו הביתה"], answer: 2, why: "סי, לה, סול מעל סול, רה, סול. השלד השלם." },
        { kind: "ear", prompt: "לאן הגענו?", sig: 1, meter: [4, 4], bpm: 80, s: "q B4 A4 G4 A4 | w B4", a: "q D4 C4 D4 C4 | w D4", t: "q G3 F#3 G3 F#3 | w G3", b: "q G2 A2 B2 A2 | w G2", options: ["נשארנו בבית", "נעצרנו בדומיננטה", "יצאנו וחזרנו הביתה"], answer: 0, why: "הבס עלה וירד בחזרה, והמנגינה חזרה לסי. לא יצאנו." },
        { kind: "ear", prompt: "לאן הגענו?", sig: 1, meter: [4, 4], bpm: 80, s: "h B4 q C5 B4 | w A4", a: "h D4 q E4 D4 | w D4", t: "h G3 q G3 G3 | w F#3", b: "h G2 q C3 G2 | w D2", options: ["נשארנו בבית", "נעצרנו בדומיננטה", "יצאנו וחזרנו הביתה"], answer: 1, why: "המנגינה עומדת על לה, והבס על רה. מחכים." },
      ],
    },
    {
      id: "job",
      title: "מה עושה האקורד המסומן",
      instructions: "הקשיבו למה שלפניו ואחריו, ואז בחרו.",
      items: [
        { kind: "quiz", key: "רה מז׳ור", prompt: "מה עושה האקורד השני?", music: { sig: 2, meter: [3, 4], bpm: 84, s: "h F#5 q G5 | h. F#5", a: "h A4 q B4 | h. A4", t: "h D4 q D4 | h. D4", b: "h D3 q G2 | h. D3", rn: "I IV I" }, mark: [1], options: ["שכן", "עובר", "יעד"], answer: 0, why: "פה♯, סול, פה♯. יצאנו וחזרנו." },
        { kind: "quiz", key: "סי♭ מז׳ור", prompt: "מה עושה האקורד השני?", music: { sig: -2, meter: [3, 4], bpm: 84, s: "h D5 q C5 | h. Bb4", a: "h F4 q F4+Eb4 | h. F4", t: "h Bb3 q A3 | h. Bb3", b: "h Bb2 q C3 | h. D3", rn: "I V43 I6" }, mark: [1], options: ["שכן", "עובר", "יעד"], answer: 1, why: "רה, דו, סי♭ למעלה, וסי♭, דו, רה למטה. גשר." },
        { kind: "quiz", key: "לה מינור", prompt: "מה עושה האקורד הרביעי?", music: { meter: [4, 4], bpm: 76, s: "q C5 D5 C5 B4 | w A4", a: "q E4 F4 E4 E4 | w E4", t: "q A3 A3 A3 G#3 | w A3", b: "q A2 D3 A2 E3 | w A2", rn: "i iv i V i" }, mark: [3], options: ["שכן", "עובר", "יעד"], answer: 2, why: "דו ירד לסי, והבס הגיע למי. משם רק הביתה." },
      ],
    },
    {
      id: "peel",
      title: "לקלף",
      instructions: "הקישו על צלילי השלד של המנגינה.",
      items: [
        { kind: "peel", key: "פה מז׳ור", prompt: "שלושה צלילים שיורדים הביתה.", find: { deep: 0 }, tonic: "F", sig: -1, meter: [3, 4], bpm: 92, s: "q A4 Bb4 A4 | G4 A4 G4 | h. F4", a: "h. C4 | h C4 q Bb3 | h. A3", b: "h. F3 | h C3 q C3 | h. F3", deep: { s: "0 1 1 | 0 1 1 | 0", b: "0 | 0 1 | 0" }, roots: "0:I . . 0:V . 1:V7 0:I", why: "לה, סול, פה. בכל תיבה צליל אחד, והשכן שלו." },
        { kind: "peel", key: "מי מינור", prompt: "גם כאן שלושה.", find: { deep: 0 }, tonic: "E", sig: 1, meter: [3, 4], bpm: 92, s: "e G4 A4 G4 F#4 G4 A4 | F#4 G4 F#4 E4 F#4 D#4 | h. E4", a: "h. B3 | h B3 q A3 | h. G3", b: "h. E3 | h B2 q B2 | h. E3", deep: { s: "0 1 1 1 1 1 | 0 1 1 1 1 1 | 0", b: "0 | 0 1 | 0" }, roots: "0:i . . . . . 0:V . . . 1:V7 . 0:i", why: "סול, פה♯, מי. כל השאר מסתובב סביבם." },
      ],
    },
    {
      id: "skel",
      title: "איזה שלד שמעתם?",
      instructions: "הקשיבו למנגינה, ובחרו את השלד שנמצא מתחתיה.",
      items: [
        { kind: "skel", prompt: "שימו לב לצליל הראשון של כל תיבה.", tonic: "C", meter: [3, 4], bpm: 100, s: "e E5 F5 E5 D5 E5 C5 | D5 E5 D5 C5 D5 B4 | h. C5", a: "h. G4 | h G4 q F4 | h. E4", b: "h. C3 | h G2 q G2 | h. C3", deep: { s: "0 1 1 1 1 2 | 0 1 1 1 1 1 | 0", b: "0 | 0 1 | 0" }, roots: "0:I . . . . . 0:V . . . 1:V7 . 0:I", not: [{ s: "h G5 F5 E5", b: "h C3 G2 C3" }, { s: "h E5 F5 E5", b: "h C3 F2 C3" }], answer: 1, why: "מי, רה, דו. הבס: בית, דומיננטה, בית." },
        { kind: "skel", prompt: "ועכשיו משפט שלא נסגר.", ends: "open", tonic: "G", sig: 1, meter: [4, 4], bpm: 88, s: "q B4 D5 C5 B4 | w A4", a: "h D4 E4 | w F#4", t: "h G3 G3 | w D3", b: "h G2 C3 | w D3", deep: { s: "0 1 2 1 | 0", b: "0 1 | 0" }, roots: "0:I . 1:IV . 0:V", not: [{ s: "h B4 A4 G4", b: "h G2 D3 G2" }, { s: "w D5 B4", b: "w G2 G2" }], answer: 2, why: "סי ירד ללה, ונשאר שם. סול לא הגיע." },
      ],
    },
    {
      id: "grow",
      title: "להצמיח",
      instructions: "הקישו על צליל במנגינה, ובחרו מה יבוא אחריו.",
      items: [
        { kind: "grow", key: "סול מז׳ור", prompt: "הוסיפו שני שכנים.", need: { N: 2 }, seed: { tonic: "G", sig: 1, meter: [4, 4], bpm: 88, s: "h B4 B4 | A4 A4 | w G4", a: "w D4 | h E4 F#4 | w D4", b: "w G3 | h C3 D3 | w G2", roots: "0:I . 1:ii6 0:V 0:I", ends: "free" }, why: "השלד לא זז. רק התנועה סביבו גדלה." },
      ],
    },
    {
      id: "open",
      title: "במחברת",
      instructions: "ליד הפסנתר.",
      items: [{ kind: "open", prompt: "שיר שאתם מכירים.", steps: ["נגנו את המנגינה של המשפט הראשון.", "שאלו מאיפה היא יצאה, ולאן הגיעה.", "נגנו רק את הצלילים שבלעדיהם לא תזהו אותה.", "כתבו אותם בראשים פתוחים."] }],
    },
  ],
};
