import type { Example } from "../lesson";

export const TONES: Example[] = [
  { label: "בלי בית", meter: [4, 4], s: "q C4 D4 E4 F#4 | G#4 A#4 G#4 F#4 | w E4", b: "w C3+E3+G#3 | C3+E3+G#3 | C3+E3+G#3", bpm: 92, is: [{ rule: "scale", tonic: "C", scale: "wholeTone" }], note: "אין חצי טון, אין קווינטה זכה, וכל צליל יכול היה להיות הסוף." },
  {
    label: "לפני השיא",
    meter: [4, 4],
    s: "q A4 C5 B4 A4 | e G4 A4 B4 C#5 D#5 F5 G5 A5 | w C#6",
    b: "w A2+E3+C4 | G2+B2+D#3 | A2+E3+C#4",
    bpm: 84,
    is: [{ rule: "scale", tonic: "G", scale: "wholeTone", cols: [4, 5, 6, 7, 8, 9, 10, 11] }, { rule: "kinds", are: ["M"], cols: [12] }],
    note: "תיבה בלה מינור, תיבה בטונים שלמים, ואז לה מז'ור. לנדוואי מצביע על מקומות כאלה אצל ברטוק: הקרקע נעלמת רגע לפני השיא, ולכן הוא מכה חזק יותר.",
  },
];

export const FOURTHS: Example[] = [
  { label: "מגדל", meter: [4, 4], s: "q C4 F4 Bb4 Eb5 | w C4+F4+Bb4+Eb5", bpm: 88, is: [{ rule: "kinds", are: ["P4"], cols: [4] }], note: "קוורטה על קוורטה. האקורד פתוח ולא מבקש פתרון." },
  { label: "בתנועה", meter: [4, 4], s: "q D4+G4+C5 F4+Bb4+Eb5 G4+C5+F5 F4+Bb4+Eb5 | D4+G4+C5 C4+F4+Bb4 h D4+G4+C5", bpm: 92, is: [{ rule: "kinds", are: ["PP"] }], note: "המגדל זז בצעדים של 2 ו־3. כל קול לבדו מנגן פנטטוני." },
  { label: "שני מגדלים", meter: [4, 4], s: "h - C#5+F#5+B5 | w C#5+F#5+B5", b: "h G3+C4+F4 G3+C4+F4 | w G3+C4+F4", clefs: ["treble", "treble"], bpm: 72, note: "אפשר גם להניח מגדל על מגדל. כאן ביניהם טריטון, והתוצאה חדה מאוד." },
];

export const HALVES: Example[] = [
  { label: "שני מוקטנים", meter: [4, 4], s: "w - | C5+Eb5+F#5+A5", b: "w C#4+E4+G4+Bb4 | C#4+E4+G4+Bb4", clefs: ["treble", "treble"], bpm: 80, is: [{ rule: "scale", tonic: "C", scale: "octatonic" }], note: "3 ועוד 3, במרחק חצי טון: מודל 1:2." },
  { label: "שני מוגדלים", meter: [4, 4], s: "w - | C5+E5+G#5", b: "w C#4+F4+A4 | C#4+F4+A4", clefs: ["treble", "treble"], bpm: 80, is: [{ rule: "scale", tonic: "C", scale: "hexaSymmetric" }], note: "אותו דבר עם משולשים מוגדלים: מודל 1:3." },
  { label: "שני טריטונים", meter: [4, 4], s: "w - | C5+F#5", b: "w C#4+G4 | C#4+G4", clefs: ["treble", "treble"], bpm: 80, is: [{ rule: "scale", tonic: "C", scale: "oneFive" }], note: "ועם טריטונים: מודל 1:5." },
];
