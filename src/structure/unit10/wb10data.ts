import type { StWorkbook } from "../workbook/tasks";

const HOME = ["הגיע הביתה", "נעצר לפני"];

export const ST10: StWorkbook = {
  unit: 10,
  title: "הקטיעה",
  lede: "שאלות, תשובות, וצעד אחד שחסר.",
  exercises: [
    {
      id: "ear",
      title: "הגענו?",
      instructions: "הקשיבו למשפט עד סופו, ורק אז ענו.",
      items: [
        { kind: "ear", prompt: "השלד הגיע הביתה?", sig: -1, meter: [4, 4], bpm: 84, s: "q A4 Bb4 A4 F4 | w G4", a: "q F4 F4 F4 C4 | w E4", b: "q F3 D3 F3 A3 | w C3", options: HOME, answer: 1, why: "סול מעל דו. 2 מעל V." },
        { kind: "ear", prompt: "השלד הגיע הביתה?", sig: -1, meter: [4, 4], bpm: 84, s: "q A4 Bb4 A4 G4 | w F4", a: "q F4 F4 F4 E4 | w C4", b: "q F3 Bb2 C3 C3 | w F3", options: HOME, answer: 0, why: "אותה התחלה. הפעם סול המשיך אל פה." },
        { kind: "ear", prompt: "השלד הגיע הביתה?", sig: -1, meter: [4, 4], bpm: 84, s: "q C5 A4 Bb4 A4 | w G4", a: "q F4 F4 G4 F4 | w E4", b: "q F3 F3 Bb2 C3 | w C3", options: HOME, answer: 1, why: "התחלה אחרת, ואותה עצירה על סול." },
      ],
    },
    {
      id: "peel",
      title: "לקלף",
      instructions: "שני משפטים. השלד של הראשון נעצר, ושל השני מסתיים.",
      items: [
        { kind: "peel", key: "רה מז׳ור", prompt: "חמישה צלילים במנגינה.", find: { deep: 0 }, cut: [7], tonic: "D", sig: 2, meter: [4, 4], bpm: 84, s: "q F#4 G4 F#4 A4 | G4 F#4 h E4 | q F#4 G4 F#4 D4 | h E4 D4", a: "q D4 D4 D4 D4 | C#4 D4 h C#4 | q D4 D4 A3 B3 | h C#4 A3", b: "q D3 B2 D3 F#3 | E3 D3 h A2 | q D3 G2 D3 B2 | h A2 D3", deep: { s: "0 2 1 2 | 3 1 0 | 0 2 1 2 | 0 0", b: "0 2 1 2 | 3 1 0 | 0 2 1 1 | 0 0" }, roots: "0:I 2:IV6 1:I 2:I6 | 2:vii°6 1:I 0:V | 0:I 2:IV 1:I 1:vi | 0:V 0:I", why: "פה♯, מי ‖ פה♯, מי, רה. הפה♯ שלפני כל מי הוא חזרה." },
      ],
    },
    {
      id: "write",
      title: "לכתוב תשובה",
      instructions: "השאלה נתונה. השלימו את הקול החסר בתשובה.",
      items: [
        { kind: "write", key: "סול מינור", prompt: "המנגינה של התשובה: 3, 4, 3, 2, 1.", open: ["s"], hints: { s: [0, 1, 2, 3, 4] }, sig: -2, meter: [4, 4], bpm: 80, s: "q Bb4 C5 Bb4 G4 | w A4 | q Bb4 C5 Bb4 A4 | w G4", a: "q G4 G4 G4 D4 | w F#4 | q G4 Eb4 G4 F#4 | w D4", b: "q G3 Eb3 G3 Bb3 | w D3 | q G3 C3 D3 D3 | w G2", want: [{ rule: "line", voices: ["s"], notes: "Bb C Bb G A Bb C Bb A G" }], why: "אותה פתיחה. אבל במקום לעצור על לה, ממשיכים אל סול." },
        { kind: "write", key: "מי מז׳ור", prompt: "הבס כולו: I, V6, I, ii6, V, ואז I, ii6, V, I.", open: ["b"], sig: 4, meter: [4, 4], bpm: 80, s: "q G#4 F#4 E4 F#4 | w F#4 | q G#4 F#4 h F#4 | w E4", a: "q B3 B3 G#3 C#4 | w D#4 | q B3 C#4 h D#4 | w B3", b: "q E3 D#3 E3 A2 | w B2 | q E3 A2 h B2 | w E3", want: [{ rule: "bass", notes: "E D# E A B E A B E" }], why: "בפעם הראשונה הבס נשאר על סי. בשנייה הוא חוזר למי." },
      ],
    },
    {
      id: "skel",
      title: "איזה שלד מתחת?",
      instructions: "הקשיבו, ובחרו.",
      items: [
        { kind: "skel", prompt: "שימו לב כמה פעמים הוא מתחיל.", cut: [5], tonic: "Bb", sig: -2, meter: [4, 4], bpm: 84, s: "q D5 F5 Eb5 D5 | w C5 | q D5 Eb5 D5 C5 | w Bb4", a: "q Bb4 Bb4 A4 Bb4 | w A4 | q Bb4 G4 Bb4 A4 | w F4", b: "q Bb2 D3 C3 Bb2 | w F3 | q Bb2 Eb3 F3 F3 | w Bb2", deep: { s: "0 2 3 1 | 0 | 0 2 1 0 | 0", b: "0 2 3 1 | 0 | 0 1 1 0 | 0" }, roots: "0:I 2:I6 2:vii°6 1:I | 0:V | 0:I 1:IV 1:I64 0:V | 0:I", not: [{ s: "h D5 C5 Bb4", b: "h Bb2 F3 Bb2" }, { s: "h F5 Eb5 D5 C5 Bb4", b: "h Bb2 C3 Bb2 F3 Bb2" }], answer: 2, why: "רה, דו ‖ רה, דו, סי♭. שתי התחלות, סוף אחד." },
      ],
    },
    {
      id: "grow",
      title: "להצמיח",
      instructions: "השלד נקטע ומתחיל שוב. קשטו את שתי ההתחלות.",
      items: [
        { kind: "grow", key: "לה♭ מז׳ור", prompt: "שתי קפיצות באקורד, ושני צלילים עוברים.", need: { A: 2, P: 2 }, seed: { tonic: "Ab", sig: -4, meter: [4, 4], bpm: 84, s: "h C5 Bb4 | C5 Bb4 | w Ab4", a: "h Ab4 G4 | Ab4 G4 | w Eb4", b: "h Ab3 Eb3 | Ab3 Eb3 | w Ab2", roots: "0:I 0:V 0:I 0:V 0:I", ends: "free" }, why: "אותו קישוט בשתי ההתחלות הופך אותן לשאלה ותשובה." },
      ],
    },
    {
      id: "open",
      title: "במחברת",
      instructions: "מתוך משפט אחד שלכם.",
      items: [{ kind: "open", prompt: "שאלה ותשובה.", steps: ["כתבו שתי תיבות שיורדות מ־3 אל 2 מעל V.", "העתיקו את התיבה הראשונה.", "המשיכו ממנה אל 1.", "נגנו. אם התשובה נשמעת כמו שאלה, בדקו מה הבס עושה בסוף."] }],
    },
  ],
};
