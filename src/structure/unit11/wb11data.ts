import type { StWorkbook } from "../workbook/tasks";

const HOW = ["בצעדים", "דרך האקורד"];

export const ST11: StWorkbook = {
  unit: 11,
  title: "העלייה והמוטיב הסמוי",
  lede: "לחכות לצליל הראשון, ולמצוא את מה שחוזר.",
  exercises: [
    {
      id: "ear",
      title: "איך עולים?",
      instructions: "המנגינה מטפסת אל הצליל הראשון של השלד. הקשיבו לגודל הצעדים.",
      items: [
        { kind: "ear", prompt: "איך המנגינה מטפסת?", sig: 2, meter: [4, 4], bpm: 84, s: "q D4 E4 h F#4 | q G4 F#4 h E4 | w D4", a: "q A3 A3 h A3 | q D4 D4 h C#4 | w A3", b: "q D3 C#3 h D3 | q B2 A2 h A2 | w D3", options: HOW, answer: 0, why: "רה, מי, פה♯." },
        { kind: "ear", prompt: "איך המנגינה מטפסת?", sig: 2, meter: [4, 4], bpm: 84, s: "q D4 F#4 h A4 | q G4 F#4 h E4 | w D4", a: "q A3 D4 h D4 | q C#4 D4 h C#4 | w A3", b: "h D3 F#3 | q E3 D3 h A2 | w D3", options: HOW, answer: 1, why: "רה, פה♯, לה. השלד מתחיל מ־5." },
        { kind: "ear", prompt: "איך המנגינה מטפסת? הפעם לא מתחילים מ־1.", sig: -1, meter: [4, 4], bpm: 84, s: "q A4 Bb4 h C5 | q Bb4 A4 h G4 | w F4", a: "q F4 E4 h F4 | q E4 F4 h E4 | w C4", b: "q F3 G3 h A3 | q G3 F3 h C3 | w F3", options: HOW, answer: 0, why: "לה, סי♭, דו. 3, 4, 5." },
      ],
    },
    {
      id: "peel",
      title: "לקלף",
      instructions: "קודם השלד, אחר כך המוטיב.",
      items: [
        { kind: "peel", key: "רה מינור", prompt: "המנגינה מטפסת, ואז יורדת חמישה צעדים. מצאו את חמשת צלילי הירידה.", find: { deep: 0 }, free: [4], tonic: "D", sig: -1, meter: [4, 4], bpm: 80, s: "q D4 F4 A4 Bb4 | A4 G4 F4 D4 | h E4 C#4 | w D4", a: "q A3 D4 D4 D4 | D4 C#4 D4 F3 | h A3 G3 | w F3", b: "q D3 D3 D3 G2 | F3 E3 D3 Bb2 | h A2 A2 | w D3", deep: { s: "1 1 0 1 | 1 0 0 1 | 0 1 | 0", b: "0 2 1 1 | 1 1 1 1 | 0 1 | 0" }, roots: "0:i . . 1:iv | 1:i6 1:vii°6 1:i 1:VI | 0:V 1:V7 | 0:i", why: "לה, סול, פה, מי, רה. לפניהם עלייה, ובסוף דו♯ מקשט את הדרך הביתה." },
        { kind: "peel", key: "סול מז׳ור", prompt: "המנגינה פותחת בסי, דו, לה, סול. מצאו את אותם ארבעה צלילים פעם נוספת, אחד בכל תיבה. הראשון משותף לשניהם.", find: { notes: [0, 4, 6, 10] }, ends: "free", tonic: "G", sig: 1, meter: [4, 4], bpm: 88, s: "q B4 C5 A4 G4 | h C5 E5 | q A4 D5 C5 F#4 | w G4", a: "q G4 E4 F#4 D4 | h G4 G4 | q F#4 F#4 F#4 C4 | w B3", b: "q G3 C3 D3 G2 | h A2 C3 | q D3 D3 D3 D3 | w G2", deep: { s: "0 3 3 2 | 1 2 | 0 2 2 2 | 0", b: "0 2 2 2 | 1 2 | 0 1 1 1 | 0" }, roots: "0:I 2:IV 2:V 2:I | 1:ii7 2:IV | 0:V . 1:V7 . | 0:I", figures: [{ notes: [0, 1, 2, 3] }, { notes: [0, 4, 6, 10] }], why: "סי בתיבה הראשונה, דו בשנייה, לה בשלישית, סול ברביעית. ובכל אחת הוא נמצא על הפעמה הראשונה." },
      ],
    },
    {
      id: "write",
      title: "לכתוב",
      instructions: "השלימו את הקול החסר.",
      items: [
        { kind: "write", key: "סי♭ מז׳ור", prompt: "מנגינה: עולים 1, 2, 3, ומשם 4, 3, 2, 1.", open: ["s"], sig: -2, meter: [4, 4], bpm: 84, s: "q Bb4 C5 h D5 | q Eb5 D5 h C5 | w Bb4", a: "q F4 F4 h F4 | q G4 Bb4 h A4 | w F4", b: "q Bb2 A2 h Bb2 | q Eb3 F3 h F2 | w Bb2", want: [{ rule: "line", voices: ["s"], notes: "Bb C D Eb D C Bb" }], why: "השלד: רה, דו, סי♭. שני הצלילים הראשונים הם העלייה." },
        { kind: "write", key: "מי מז׳ור", prompt: "הבס הולך עשירית מתחת למנגינה, חוץ משני הבסים האחרונים: V ואז I.", open: ["b"], hints: { b: [0] }, sig: 4, meter: [4, 4], bpm: 84, s: "q G#4 A4 h B4 | q A4 G#4 h F#4 | w E4", a: "q E4 D#4 h E4 | q D#4 E4 h D#4 | w B3", b: "q E3 F#3 h G#3 | q F#3 E3 h B2 | w E3", want: [{ rule: "bass", notes: "E F# G# F# E B E" }], why: "הבס עולה ויורד יחד עם המנגינה, ורק בסוף הולך לדרך שלו." },
      ],
    },
    {
      id: "skel",
      title: "איזה שלד מתחת?",
      instructions: "הקשיבו, ובחרו.",
      items: [
        { kind: "skel", prompt: "אל תתבלבלו מהצליל הראשון.", tonic: "G", sig: -2, meter: [4, 4], bpm: 80, s: "q G4 A4 Bb4 D5 | C5 Bb4 h A4 | w G4", a: "q D4 D4 D4 G4 | Eb4 G4 h F#4 | w D4", b: "q G3 F#3 G3 Bb3 | C3 D3 h D3 | w G2", deep: { s: "1 1 0 2 | 3 1 0 | 0", b: "0 1 1 1 | 1 1 0 | 0" }, roots: "0:i 1:V6 1:i 1:i6 | 1:iv 1:i64 0:V | 0:i", not: [{ s: "h G4 A4 G4", b: "h G3 D3 G2" }, { s: "h D5 C5 Bb4", b: "h G3 C3 G3" }], answer: 1, why: "סי♭, לה, סול. סול ולה שבהתחלה רק טיפסו אל סי♭." },
      ],
    },
    {
      id: "grow",
      title: "להצמיח",
      instructions: "שכן גדול כבר נמצא בשלד: מי, פה, מי. הוסיפו שכנים קטנים.",
      items: [
        { kind: "grow", key: "דו מז׳ור", prompt: "שני שכנים, ושתי קפיצות באקורד.", need: { N: 2, A: 2 }, seed: { tonic: "C", meter: [4, 4], bpm: 84, s: "h E5 F5 | E5 D5 | w C5", a: "h G4 A4 | C5 B4 | w G4", b: "h C3 F3 | G3 G2 | w C3", roots: "0:I 0:IV 0:I64 0:V 0:I", ends: "free" }, why: "שכן מעל מי הוא בדיוק המוטיב הגדול, בקטן." },
      ],
    },
    {
      id: "open",
      title: "במחברת",
      instructions: "עם מנגינה שאתם אוהבים.",
      items: [{ kind: "open", prompt: "מוטיב בשני גדלים.", steps: ["רשמו את שלושת או ארבעת הצלילים הראשונים.", "רשמו את הצליל הראשון של כל תיבה.", "חפשו את הקבוצה הקטנה בתוך הגדולה.", "אם לא מצאתם, כתבו משפט משלכם שבו זה קורה."] }],
    },
  ],
};
