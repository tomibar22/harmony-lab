import type { Chord, Example } from "../lesson";

const C64 = "G2+C3+E3";

export const ROUND: Example[] = [
  { label: "מתרחקים", meter: [4, 4], s: "h D4+G4+B4 F#4+A4+D5 | E4+A4+C#5 E4+G#4+B4 | F#4+B4+D#5 F#4+A#4+C#5", b: `h ${C64} ${C64} | ${C64} ${C64} | ${C64} ${C64}`, bpm: 60, is: [{ rule: "chords", are: ["poly"] }], words: ["סול", "רה", "לה", "מי", "סי", "פה♯"], note: "למטה דו מז'ור לא זז. למעלה עוברים צעד אחרי צעד במעגל הקווינטות, מסול ועד פה♯. ככל שמתרחקים, הצליל נעשה קשה יותר." },
];

export const PLACE: Chord[] = [
  { label: "מרווח", notes: "G2 C3 E3 F#4 A4 D5", note: "דו למטה, רה למעלה, ורווח ביניהם. שומעים שתי ידיים." },
  { label: "השורש בבס", notes: "C3 E3 G3 F#4 A4 D5", note: "גם זה ברור, אבל הטרצה הנמוכה מעכירה מעט." },
  { label: "מינור למטה", notes: "G2 C3 Eb3 D4 F4 Bb4", note: "משולש מינורי נמוך נשמע כהה יותר, ולכן כדאי לתת לו מרחק." },
  { label: "מעורבב", notes: "C4 D4 E4 F#4 G4 A4", note: "אותם צלילים כמו בראשון, מעורבבים יחד. כבר אין שני אקורדים, יש קלאסטר." },
];

export const STREAMS: Example[] = [
  { label: "יחד", meter: [4, 4], s: "h F#4+A4+D5 E4+G4+C5 | D4+F4+Bb4 E4+G4+C5 | w F#4+A4+D5", b: "h C3+E3+G3 Bb2+D3+F3 | Ab2+C3+Eb3 Bb2+D3+F3 | w C3+E3+G3", bpm: 72, is: [{ rule: "chords", are: ["poly"] }, { rule: "parallel" }], note: "שתי הידיים זזות כגוש אחד. שומעים אקורד אחד עשיר שמחליק." },
  { label: "זו מול זו", meter: [4, 4], s: "h D5+F#5+A5 C5+E5+G5 | Bb4+D5+F5 A4+C#5+E5 | w G4+B4+D5", b: "h C3+E3+G3 D3+F#3+A3 | E3+G#3+B3 F3+A3+C4 | w G3+B3+D4", bpm: 72, is: [{ rule: "kinds", are: ["poly", "poly", "poly", "poly", "M"] }, { rule: "contrary" }], note: "שני זרמים של משולשים מז'וריים, אחד עולה ואחד יורד. בסוף הם נפגשים בסול, וזו הקדנצה." },
  { label: "אחת עומדת", meter: [4, 4], s: "q D4+G4+B4 F#4+A4+D5 h E4+A4+C#5 | q D4+F#4+B4 D4+G4+B4 h F#4+A4+D5", b: `w ${C64} | w ${C64}`, bpm: 72, is: [{ rule: "chords", are: ["poly"] }, { rule: "hold", notes: "C E G" }], note: "יד שמאל מחזיקה, יד ימין שרה באקורדים. המנגינה עבה, והרקע קבוע." },
];

export const UNITS: Chord[] = [
  { label: "עם ספטאקורד", notes: "C3 G3 E4 F#4 A#4 C#5 E5", note: "דו מז'ור, ומעליו ספטאקורד על פה♯. טריטון שלם בין השורשים." },
  { label: "עם קוורטות", notes: "C3 E3 G3 F#4 B4 E5", note: "למטה משולש, למעלה קוורטות. לא חייבים שני אקורדים מאותה משפחה." },
  { label: "שלושה", notes: "C2 G2 E3 F#3 A3 D4 G#4 B4 E5", note: "דו, רה ומי, זה מעל זה. שלוש קומות, ולכל אחת רגיסטר משלה." },
];

export const PIECE: Example[] = [
  { label: "חמש תיבות", meter: [3, 4], s: "h F#4+A4+D5 q E4+A4+C#5 | h. D4+G4+B4 | h E4+G#4+B4 q F#4+A4+D5 | h. G4+Bb4+Eb5 | h. G4+C5+E5", b: "h. G2+C3+E3 | A2+D3+F#3 | G2+C3+E3 | A2+D3+F3 | G2+C3+E3", bpm: 76, is: [{ rule: "kinds", are: ["poly", "poly", "poly", "poly", "poly", "poly", "M"] }, { rule: "close", notes: "C E G", bass: "G" }], note: "ביד שמאל רק משולשים שהקווינטה שלהם בבס. יד ימין רחוקה מהם, ובתיבה האחרונה מצטרפת לדו." },
];
