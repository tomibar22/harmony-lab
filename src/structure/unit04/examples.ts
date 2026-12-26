import type { Peeled } from "../lesson";

/** Four small motions that make a chord on their way. */
export const STEPS: Peeled[] = [
  { label: "עוברים אל I6", tonic: "Eb", sig: -3, meter: [3, 4], bpm: 80, ends: "free", s: "h G5 q F5 | h. Eb5", a: "h Bb4 q Ab4 | h. Bb4", t: "h Eb4 q D4 | h. Eb4", b: "h Eb3 q F3 | h. G3", deep: { s: "0 1 | 0", b: "0 1 | 0" }, roots: "0:I 1:vii°6 0:I6", cross: [[0, 2]], note: "המנגינה ירדה סול, פה, מי♭. הבס עלה מי♭, פה, סול. באמצע הם נפגשו, ונולד אקורד." },
  { label: "עוברים אל IV", tonic: "Bb", sig: -2, meter: [3, 4], bpm: 80, ends: "free", s: "q D5 Eb5 F5 | h. G5", a: "q Bb4 A4 Bb4 | h. Bb4", t: "q F4 F4 F4 | h. Eb4", b: "q Bb2 C3 D3 | h. Eb3", deep: { s: "0 1 1 | 0", b: "0 1 1 | 0" }, roots: "0:I 1:V43 1:I6 0:IV", note: "שני קולות עולים יחד, צעד אחרי צעד. שני האקורדים שבדרך שייכים לתנועה, לא ליעד." },
  { label: "שכנים", tonic: "G", sig: 1, meter: [3, 4], bpm: 80, ends: "free", s: "q B4 C5 C5 | h. B4", a: "q G4 A4 A4 | h. G4", t: "q D4 E4 D4 | h. D4", b: "q G3 G3 F#3 | h. G3", deep: { s: "0 1 1 | 0", b: "0 1 1 | 0" }, roots: "0:I 1:ii42 1:V65 0:I", note: "כל קול יצא צעד אחד וחזר. שני אקורדים חדשים, ועדיין לא זזנו מהבית." },
  { label: "שכנים מעל בס עומד", tonic: "A", sig: 3, meter: [3, 4], bpm: 80, ends: "free", s: "h E5 q F#5 | h. E5", a: "h C#5 q D5 | h. C#5", t: "h A4 q A4 | h. A4", b: "h A3 q A3 | h. A3", deep: { s: "0 1 | 0", b: "0 1 | 0" }, roots: "0:I 1:IV64 0:I", note: "רה מז׳ור לרגע, אבל הבס לא זז. קשה לקרוא לזה הרמוניה חדשה." },
];

/** Neighbour chords of Mozart, and passing chords of Bach. */
export const MASTERS: Peeled[] = [
  {
    label: "מוצרט", credit: "ו. א. מוצרט, סונטה בדו מז׳ור, ק. 545, הפתיחה", start: 1, ends: "free", tonic: "C", meter: [4, 4], bpm: 120, excerpt: true, clefs: ["treble", "treble"],
    s: "h C5 q E5 G5 | q. B4 s C5 D5 q C5 - | h A5 q G5 C6 | q G5 e F5 s E5 F5 q E5 -",
    b: "e C4 G4 E4 G4 C4 G4 E4 G4 | D4 G4 F4 G4 C4 G4 E4 G4 | C4 A4 F4 A4 C4 G4 E4 G4 | B3 G4 D4 G4 C4 G4 E4 G4",
    deep: { s: "1 1 0 | 2 3 3 2 | 1 1 2 | 1 1 2 2 0", b: "0 3t 3t 3t 2 3t 3t 3t | 1 3t 3t 3t 1 3t 3t 3t | 1 3t 3t 3t 1 3t 3t 3t | 1 3t 3t 3t 0 3t 3t 3t" },
    roots: "0:I . . . . . . . | 1:V43 . . . . 1:I . . . | 1:IV64 . . . 1:I . . . | 1:V65 . . . . 1:I . . .",
    note: "ארבע תיבות, שבעה אקורדים, והבס כמעט לא זז: דו, רה, דו, דו, דו, סי, דו. כל דומיננטה כאן היא שכנה של הבית. (הטריל נכתב כאן בצלילים פשוטים.)",
  },
  {
    label: "באך", credit: "י. ס. באך, כורל BWV 269, תיבות 5–7", start: 0, tonic: "G", sig: 1, meter: [3, 4], bpm: 80, excerpt: true,
    s: "h D5 q C5 | q B4 h A4 | h. G4", a: "q D4 E4 F#4 | h G4 q F#4 | h. D4", t: "q A3 B3 C4 | q D4 E4 e D4 C4 | h. B3", b: "q F#2 G2 A2 | q B2 C3 D3 | h. G2",
    deep: { s: "0 0 | 0 0 | 0", b: "1 0 1 | 1 1 0 | 0" }, roots: "1:V6 0:I 1:vii°6 1:I6 1:ii65 0:V . 0:I",
    note: "הבס עולה בצעדים מסול עד רה, והמנגינה יורדת בצעדים מרה עד סול. שלושה אקורדים נולדו באמצע הדרך.",
  },
];
