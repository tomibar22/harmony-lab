import type { StWorkbook } from "../workbook/tasks";

const WAYS = ["I–V–I", "I–ii6–V–I", "I–IV–V–I", "I–III–V–I"];

export const ST03: StWorkbook = {
  unit: 3,
  title: "מנגינה ובס",
  lede: "קו למעלה, דרך למטה.",
  exercises: [
    {
      id: "ear",
      title: "באיזו דרך הלך הבס?",
      instructions: "אותו סולם, דרכים שונות. שירו את הבס בלב.",
      items: [
        { kind: "ear", prompt: "באיזו דרך הלך הבס?", sig: 2, meter: [4, 4], bpm: 76, s: "h F#5 E5 | E5 D5", a: "h A4 G4 | E4 F#4", t: "h D4 B3 | C#4 D4", b: "h D3 G2 | A2 D3", options: WAYS, answer: 1, why: "רה, סול, לה, רה. מעל סול נשמע מי, ולכן זה ii6." },
        { kind: "ear", prompt: "באיזו דרך הלך הבס?", sig: 2, meter: [4, 4], bpm: 76, s: "h F#5 F#5 | E5 D5", a: "h A4 A4 | A4 F#4", t: "h D4 C#4 | C#4 D4", b: "h D3 F#3 | A3 D3", options: WAYS, answer: 3, why: "רה, פה♯, לה, רה. הבס מטפס על האקורד." },
        { kind: "ear", prompt: "באיזו דרך הלך הבס?", sig: 2, meter: [4, 4], bpm: 76, s: "h F#5 F#5 | E5 D5", a: "h A4 A4 | A4 F#4", t: "h D4 D4 | C#4 D4", b: "h D3 D3 | A2 D3", options: WAYS, answer: 0, why: "הבס נשאר בבית, ואז רק דומיננטה וחזרה." },
      ],
    },
    {
      id: "bass",
      title: "לכתוב את הבס",
      instructions: "המנגינה נתונה. כתבו את הבס של השלד.",
      items: [
        { kind: "write", key: "סול מז׳ור", prompt: "I–ii6–V–I.", open: ["b"], sig: 1, meter: [4, 4], bpm: 80, s: "h B4 A4 | A4 G4", a: "h G4 E4 | F#4 D4", b: "h G3 C3 | D3 G2", want: [{ rule: "bass", notes: "G C D G" }], why: "סול, דו, רה, סול. דו הוא הבס של ii6." },
        { kind: "write", key: "מי מינור", prompt: "i–III–V–i. המנגינה יורדת חמש מדרגות.", open: ["b"], hints: { b: [1] }, sig: 1, meter: [4, 4], bpm: 72, s: "h B4 A4 | G4 F#4 | w E4", a: "h G4 E4 | D4 D#4 | w B3", b: "h E3 C3 | G2 B2 | w E3", want: [{ rule: "bass", notes: "E C G B E" }], why: "מי, סול, סי, מי. דו הוא תחנה בדרך." },
        { kind: "write", key: "לה♭ מז׳ור", prompt: "I–IV–I–V–I.", open: ["b"], sig: -4, meter: [4, 4], bpm: 76, s: "h Eb5 Db5 | C5 Bb4 | w Ab4", a: "h Ab4 F4 | Eb4 G4 | w Eb4", b: "h Ab2 Db3 | Ab2 Eb3 | w Ab2", want: [{ rule: "bass", notes: "Ab Db Ab Eb Ab" }], why: "הדרגה הרביעית מקבלת את IV, והשאר חוזרים לבית ולדומיננטה." },
      ],
    },
    {
      id: "peel",
      title: "לקלף את הבס",
      instructions: "הפעם הקישו על צלילי השלד של הבס.",
      items: [
        { kind: "peel", key: "סי♭ מז׳ור", prompt: "ארבעה צלילים.", voice: "b", find: { deep: 0 }, tonic: "Bb", sig: -2, meter: [4, 4], bpm: 88, s: "h D5 q D5 Eb5 | h C5 C5 | w Bb4", a: "h F4 q F4 G4 | h G4 F4 | w F4", b: "q Bb3 A3 Bb3 D3 | Eb3 D3 F3 F2 | w Bb2", deep: { s: "0 1 2 | 0 1 | 0", b: "0 2 1 1 | 0 1 0 1R | 0" }, roots: "0:I . 1:I . | 0:ii6 . 0:V . | 0:I", ends: "free", why: "סי♭, מי♭, פה, סי♭. כל השאר מחבר ביניהם." },
        { kind: "peel", key: "פה♯ מינור", prompt: "שוב ארבעה.", voice: "b", find: { deep: 0 }, tonic: "F#", sig: 3, meter: [4, 4], bpm: 76, s: "h C#5 q C#5 B4 | h A4 q A4 A4 | h G#4 q G#4 E#4 | w F#4", a: "h A4 q F#4 F#4 | h E4 q C#4 F#4 | h C#4 q C#4 B3 | w A3", b: "q F#3 E#3 F#3 D3 | A2 G#2 A2 B2 | C#3 B2 C#3 C#3 | w F#2", deep: { s: "0 1 0 | 0 1 2 | 0 1 1 | 0", b: "0 2 1 1 | 0 2 1 1 | 0 2 1 1 | 0" }, roots: "0:i . 1:i . | 0:III . 1:III . | 0:V . 1:V . | 0:i", why: "פה♯, לה, דו♯, פה♯: הבס עולה על האקורד הביתי." },
      ],
    },
    {
      id: "bach",
      title: "עוד משפט של באך",
      instructions: "כורל BWV 358. הקשיבו, קלפו, וענו.",
      items: [
        { kind: "read", key: "רה מינור", prompt: "איפה בשלד מגיעה הדומיננטה?", tonic: "D", sig: -1, meter: [4, 4], bpm: 66, excerpt: true, s: "q A4 A4 G4 F4 | h E4 D4", a: "q D4 D4 E4 D4 | q D4 C#4 h A3", t: "e F3 G3 q A3 e Bb3 A3 q A3 | q Bb3 e A3 G3 h F3", b: "e D3 E3 q F3 C#3 D3 | q G2 A2 h D2", deep: { s: "0 1 0 0 | 0 0", b: "0 2 1 2 1 | 1 0 0" }, roots: "0:i . 1:i6 2:vii°7 . 1:i | 1:iiø65 0:V . 0:i", options: ["רק מתחת ל־2", "כבר מתחת ל־4", "מתחת ל־3"], answer: 0, why: "מתחת ל־4 יש צליל מוביל בבס, אבל הוא רק שכן שחוזר לרה. הדומיננטה של המשפט מגיעה בסוף." },
        { kind: "peel", key: "רה מינור", prompt: "אותו קו, במנגינה עם שני צלילים מוספים. מה השלד?", find: { deep: 0 }, tonic: "D", sig: -1, meter: [4, 4], bpm: 66, s: "q A4 Bb4 G4 F4 | E4 F4 h D4", b: "q D3 G2 C#3 D3 | h A2 D2", deep: { s: "0 1 0 0 | 0 1 0", b: "0 2 2 1 | 0 0" }, roots: "0:i 2:iv 2:vii°7 1:i | 0:V . 0:i", why: "לה, סול, פה, מי, רה. סי♭ ופה השני הם אורחים." },
      ],
    },
    {
      id: "skel",
      title: "איזה זוג מתחת?",
      instructions: "שלושה זוגות של מנגינה ובס. רק אחד מהם הוא השלד.",
      items: [
        { kind: "skel", prompt: "הקשיבו קודם לבס.", tonic: "Eb", sig: -3, meter: [3, 4], bpm: 96, s: "q G4 Bb4 G4 | G4 F4 Eb4 | F4 Ab4 F4 | h. Eb4", b: "q Eb3 G3 Eb3 | C3 D3 Eb3 | Bb2 D3 Bb2 | h. Eb3", deep: { s: "0 1 1 | 1 2 1 | 0 1 1 | 0", b: "0 1 1 | 1 2 1 | 0 1 1 | 0" }, not: [{ s: "h Bb4 Ab4 G4", b: "h Eb3 Bb2 Eb3" }, { s: "h G4 Ab4 G4", b: "h Eb3 Ab2 Eb3" }], answer: 1, why: "סול, פה, מי♭ מעל מי♭, סי♭, מי♭. דו הוא תחנה בדרך של הבס." },
      ],
    },
    {
      id: "grow",
      title: "להצמיח",
      instructions: "הבס כבר במקום. הוסיפו חיים למנגינה.",
      items: [
        { kind: "grow", key: "סול מינור", prompt: "שני שכנים ושתי קפיצות באקורד.", need: { N: 2, A: 2 }, seed: { tonic: "G", sig: -2, mode: "minor", meter: [4, 4], bpm: 80, s: "h D5 C5 | w Bb4 | A4 | G4", a: "h Bb4 F4 | w F4 | F#4 | D4", b: "h G3 A3 | w Bb2 | D3 | G2", roots: "0:i 0:VII6 0:III 0:V 0:i" }, why: "i, III, V, i בבס, וחמש מדרגות במנגינה." },
      ],
    },
    {
      id: "open",
      title: "במחברת",
      instructions: "בפסנתר, שתי ידיים.",
      items: [{ kind: "open", prompt: "שלושה סולמות.", steps: ["נגנו 3–2–1 ביד ימין ו־I–V–I בשמאל.", "החליפו את האמצע ל־I–ii6–V–I, ואחר כך ל־I–IV–V–I.", "עשו אותו דבר עם 5–4–3–2–1 במינור, דרך III.", "אלתרו קישוטים ביד ימין בלי לשנות את השלד."] }],
    },
  ],
};
