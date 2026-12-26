import type { StWorkbook } from "../workbook/tasks";

const WHAT = ["עובר", "שכן"];

export const ST04: StWorkbook = {
  unit: 4,
  title: "אקורדים שעוברים",
  lede: "לשאול על אקורד את מה ששאלנו על צליל.",
  exercises: [
    {
      id: "ear",
      title: "עובר או שכן?",
      instructions: "שלושה אקורדים. עקבו אחרי הבס: הוא ממשיך הלאה, או חוזר?",
      items: [
        { kind: "ear", prompt: "מה עשה האקורד שבאמצע?", sig: -4, meter: [3, 4], bpm: 76, s: "h C5 q Bb4 | h. Ab4", a: "h Eb4 q G4 | h. Eb4", b: "h Ab2 q Bb2 | h. C3", options: WHAT, answer: 0, why: "הבס עלה לה♭, סי♭, דו. הגענו להיפוך של אותו אקורד." },
        { kind: "ear", prompt: "מה עשה האקורד שבאמצע?", sig: -4, meter: [3, 4], bpm: 76, s: "h C5 q Db5 | h. C5", a: "h Ab4 q Bb4 | h. Ab4", t: "h Eb4 q Eb4 | h. Eb4", b: "h Ab3 q G3 | h. Ab3", options: WHAT, answer: 1, why: "כולם חזרו לאן שהתחילו." },
        { kind: "ear", prompt: "מה עשה האקורד שבאמצע?", sig: -4, meter: [3, 4], bpm: 76, s: "h C5 q Bb4 | h. Ab4", a: "h Eb4 q Eb4 | h. C4", b: "h Ab3 q G3 | h. F3", options: WHAT, answer: 0, why: "הבס ירד לה♭, סול, פה. הפעם הגענו לאקורד חדש, ו־V6 היה הגשר." },
      ],
    },
    {
      id: "name",
      title: "הבס, צליל אחרי צליל",
      instructions: "הקישו על כל צליל בס מסומן, ובחרו מה הוא עושה.",
      items: [
        { kind: "name", key: "פה מז׳ור", prompt: "השלד של הבס הוא פה, דו, פה.", voice: "b", at: [1, 2, 3, 5], tonic: "F", sig: -1, meter: [4, 4], bpm: 80, s: "q A4 G4 F4 Bb4 | A4 G4 h F4", a: "q F4 E4 C4 D4 | F4 E4 h C4", b: "q F3 G3 A3 Bb3 | C4 C3 h F2", deep: { s: "0 2 1 2 | 1 0 0", b: "0 2 1 2 | 0 1 0" }, roots: "0:I 2:vii°6 1:I6 2:IV | 1:I64 0:V 0:I", why: "סול וסי♭ עוברים, לה הוא קפיצה בתוך I, והדומיננטה יורדת אוקטבה." },
        { kind: "name", key: "דו מינור", prompt: "השלד של הבס הוא דו, סול, דו.", voice: "b", at: [1, 3, 5], tonic: "C", sig: -3, meter: [3, 4], bpm: 76, s: "q Eb5 D5 Eb5 | D5 D5 B4 | h. C5", a: "q G4 G4 G4 | Ab4 G4 F4 | h. Eb4", b: "q C3 B2 C3 | F3 G3 G2 | h. C3", deep: { s: "0 1 1 | 0 1 1 | 0", b: "0 2 1 | 1 0 1 | 0" }, roots: "0:i 2:V6 1:i | 1:iiø6 0:V 1:V7 | 0:i", why: "סי יצא מדו וחזר אליו. פה קפץ, ונחת על סול בצעד." },
      ],
    },
    {
      id: "write",
      title: "לכתוב בס שעובר",
      instructions: "הקולות העליונים נתונים. השלימו את הבס.",
      items: [
        { kind: "write", key: "לה מז׳ור", prompt: "הבס עולה בצעדים, מ־I אל I6.", open: ["b"], sig: 3, meter: [3, 4], bpm: 80, s: "h C#5 q B4 | h. A4", a: "h E4 q G#4 | h. E4", b: "h A2 q B2 | h. C#3", want: [{ rule: "bass", notes: "A B C#" }], why: "לה, סי, דו♯. מתחת למנגינה שיורדת דו♯, סי, לה." },
        { kind: "write", key: "סי מינור", prompt: "שכן תחתון לטוניקה, ואז דומיננטה.", open: ["b"], sig: 2, meter: [3, 4], bpm: 72, s: "q D5 C#5 D5 | h. C#5", a: "q F#4 F#4 F#4 | h. A#4", b: "q B2 A#2 B2 | h. F#2", want: [{ rule: "bass", notes: "B A# B F#" }], why: "לה♯ הוא הצליל המוביל. הוא מקשט את סי, והדומיננטה האמיתית באה אחריו." },
      ],
    },
    {
      id: "peel",
      title: "לקלף כורל",
      instructions: "הקישו על צלילי הבס של השלד.",
      items: [
        { kind: "peel", key: "מי מינור", prompt: "באך, כורל BWV 227/1. שלושה צלילים.", voice: "b", find: { deep: 0 }, tonic: "E", sig: 1, meter: [4, 4], bpm: 66, excerpt: true, s: "q B4 B4 A4 G4 | h F#4 E4", a: "q G4 F#4 e E4 D#4 q E4 | q E4 D#4 h B3", t: "q E4 B3 e C4 F#3 q G3 | q C4 e B3 A3 h G3", b: "q E3 D3 q. C3 e B2 | q A2 B2 h E3", deep: { s: "0 1 0 0 | 0 0", b: "0 2 2 2 | 1 0 0" }, roots: "0:i 2:v6 2:iv6 . 2:VI . | 1:iiø65 0:V . 0:i", why: "מי, סי, מי. מרה עד סי הבס יורד בצעדים, וכל צעד מביא איתו אקורד." },
        { kind: "peel", key: "לה♭ מז׳ור", prompt: "כאן מצאו רק את השכנים של הבס.", voice: "b", find: { role: "N" }, tonic: "Ab", sig: -4, meter: [4, 4], bpm: 80, s: "q C5 Db5 C5 Bb4 | C5 Bb4 h Ab4", a: "q Ab4 Bb4 Ab4 Eb4 | Ab4 G4 h Eb4", b: "q Ab3 G3 Ab3 Bb3 | Eb3 Eb3 h Ab2", deep: { s: "0 2 1 2 | 1 0 0", b: "0 2 1 1 | 0 1 0" }, roots: "0:I 2:V65 1:I 2:V64 | 1:I64 0:V 0:I", why: "סול הוא היחיד שיצא וחזר לאותו צליל. סי♭ כבר בדרך אל הדומיננטה." },
      ],
    },
    {
      id: "skel",
      title: "מה נשאר בלי האקורדים שבדרך?",
      instructions: "הקשיבו למשפט, ובחרו את השלד.",
      items: [
        { kind: "skel", prompt: "תשעה אקורדים, שלוש תחנות.", tonic: "G", sig: -2, meter: [4, 4], bpm: 76, s: "q Bb4 A4 Bb4 C5 | D5 C5 Bb4 A4 | w G4", a: "q D4 D4 D4 F#4 | G4 Eb4 G4 F#4 | w D4", b: "q G3 F#3 G3 A3 | Bb3 C4 D4 D3 | w G2", deep: { s: "0 2 1 2 | 1 2 1 0 | 0", b: "0 2 1 2 | 1 2 0 1 | 0" }, roots: "0:i 2:V6 1:i 2:vii°6 | 1:i6 2:iv 1:i64 0:V | 0:i", not: [{ s: "h Bb4 C5 D5", b: "h G3 A3 Bb3" }, { s: "h Bb4 C5 Bb4", b: "h G3 D3 G3" }], answer: 2, why: "סי♭, לה, סול מעל סול, רה, סול." },
      ],
    },
    {
      id: "open",
      title: "במחברת",
      instructions: "קחו כורל או שיר שאתם מנגנים.",
      items: [{ kind: "open", prompt: "למצוא שלושה אקורדים שבדרך.", steps: ["סמנו כל אקורד שהבס שלו הגיע בצעד ויצא בצעד.", "נגנו את המשפט בלי האקורדים האלה.", "כתבו ליד כל אחד: עובר, או שכן.", "החזירו אותם אחד אחד, והקשיבו מה כל אחד מוסיף."] }],
    },
  ],
};
