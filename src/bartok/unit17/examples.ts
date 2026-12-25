import type { Example } from "../lesson";

export const BARS: Example[] = [
  { label: "שלוש פעמים שלוש", meter: [9, 8], s: "e D5 C#5 B4 C#5 D5 Eb5 D5 C#5 D5 | Eb5 F5 Eb5 D5 C#5 B4 C5 B4 C#5 | h. D5 q. -", b: "q. D3+A3 D3+A3 D3+A3 | D3+A3 D3+A3 D3+A3 | h. D3+A3 q. -", bpm: 168, is: [{ rule: "leap", max: 2, voices: ["s"] }], note: "9 שמיניות בשלוש קבוצות של שלוש. הכול עגול, וגם המנגינה מסתובבת סביב רה." },
  { label: "פעמיים שתיים", meter: [2, 4], s: "e C5 D5 E5 F#5 | q G5 E5 | e F#5 E5 D5 E5 | q D5 C5", b: "q C3+G3 C3+G3 | C3+G3 C3+G3 | C3+G3 C3+G3 | C3+G3 C3+G3", bpm: 116, is: [{ rule: "scale", tonic: "C", scale: "overtone" }], note: "ארבע שמיניות בשתי קבוצות של שתיים. הכול ישר, מואר, ומתקדם." },
  { label: "לסירוגין", meters: [[2, 4], [3, 4], [2, 4], [3, 4]], s: "q A4 C5 | B4 A4 G4 | A4 B4 | h. A4", b: "h A2+E3 | h. A2+E3 | h A2+E3 | h. A2+E3", bpm: 84, is: [{ rule: "scale", tonic: "A", scale: "aeolian" }], note: "תיבה זוגית ואחריה אי־זוגית. כך מתנדנד פרק איטי בין שני העולמות בלי לבחור." },
];

export const PULSE: Example[] = [
  { label: "בשלוש", meter: [3, 4], s: "q A4 G4 A4 | C5 B4 C5 | A4 G4 A4 | h. A4", words: ["חזק", "חלש", "חזק", "חלש", "חזק", "חלש", "חזק", "חלש", "חזק", "חלש"], accents: [0, 2, 4, 6, 8], bpm: 108, is: [{ rule: "scale", tonic: "A", scale: "aeolian" }], note: "חזק וחלש מתחלפים בלי הפסקה. שלוש הוא מספר אי־זוגי, ולכן תיבה אחת היא חזק־חלש־חזק, והבאה חלש־חזק־חלש. כל אחת מהן זהה משני הצדדים, כמו מעגל." },
  { label: "בארבע", meter: [4, 4], s: "q A4 G4 A4 B4 | C5 B4 C5 D5 | A4 G4 A4 B4 | w A4", words: ["חזק", "חלש", "חזק", "חלש", "חזק", "חלש", "חזק", "חלש", "חזק", "חלש", "חזק", "חלש", "חזק"], accents: [0, 2, 4, 6, 8, 10, 12], bpm: 108, is: [{ rule: "scale", tonic: "A", scale: "aeolian" }], note: "אותה התחלפות בקבוצות של ארבע. מתחילים חזק ומסיימים חלש, ולכן כל תיבה דוחפת אל הבאה." },
];

export const BACK: Example[] = [
  { label: "נושא בשניים", meter: [2, 4], s: "e E5 D5 B4 D5 | q E5 G5 | e F#5 E5 D5 B4 | h A4", b: "h A2+E3 | A2+E3 | D3+A3 | A2+E3", bpm: 112, is: [{ rule: "scale", tonic: "A", scale: "dorian" }], note: "נושא קצר ונמרץ, בלי שום דבר מיוחד. בינתיים." },
  { label: "חוזר בשלוש", meter: [3, 4], s: "q E5 D5 B4 | D5 h E5 | q G5 F#5 E5 | D5 B4 A4", b: "h. A2+E3 | A2+E3 | D3+A3 | A2+E3", bpm: 132, is: [{ rule: "scale", tonic: "A", scale: "dorian" }, { rule: "line", notes: "E D B D E G F# E D B A", voices: ["s"] }], note: "אותם אחד־עשר צלילים, באותו סדר. עכשיו זה ולס." },
];
