import type { Example } from "../lesson";

const SW = { meter: [4, 4] as [number, number], bpm: 116, swing: true as const, click: true as const, count: true as const };
const C = { meter: [4, 4] as [number, number], bpm: 72 };
const LOW = ["b" as const];
const SHELL = [{ rule: "fits" as const, loose: true as const, voices: LOW }];

export const SHELLS: Example[] = [
  { label: "7 ואז 3", ...C, sig: 1, b: "w A2+G3 | D3+F#3 | G2+F#3 | C3+E3", changes: "Am7 | D7 | Gmaj7 | Cmaj7", is: [...SHELL, { rule: "guide" }], note: "שורש ו־7, ואחריו שורש ו־3. הצליל העליון יורד סול, פה♯, פה♯, מי. כמעט לא זז, ובכל זאת שומעים ארבעה אקורדים." },
  { label: "3 ואז 7", ...C, b: "w D3+F3 | G2+F3 | C3+E3 | F2+E3", changes: "Dm7 | G7 | Cmaj7 | Fmaj7", is: SHELL, note: "ההתחלה ההפוכה. עכשיו הצליל העליון נשאר על פה, ואחר כך על מי." },
  { label: "עם קו מעל", ...SW, s: "e - F4 A4 C5 E5 D5 C5 A4 | B4 D5 F5 D5 Bb4 Ab4 G4 F4 | E4 G4 B4 D5 h C5", b: "w D3+C4 | G2+F3 | C3+E3", changes: "Dm7 | G7alt | Cmaj7", is: [...SHELL, { rule: "clear", min: 1 }], note: "ככה ניגן באד פאוול: יד ימין רצה, ויד שמאל אומרת רק שני צלילים. הם מספיקים כדי שלא נלך לאיבוד." },
];

export const TENTHS: Example[] = [
  { label: "בבת אחת", ...C, sig: -1, b: "w F2+A3 | D3+F4 | G2+Bb3 | C3+E4 | F2+A3", changes: "F6 | Dm7 | Gm7 | C7 | F6", is: SHELL, note: "דצימה היא טרצה עם אוקטבה באמצע. רחוק מספיק כדי לא להישמע עכור, גם נמוך במקלדת." },
  { label: "שבורות", ...C, bpm: 88, sig: -1, b: "q F2 A3 D3 F4 | G2 Bb3 C3 E4 | h F2 A3", changes: "F6 Dm7 | Gm7 C7 | F6", is: [{ rule: "inside", voices: LOW }], note: "אם היד לא מגיעה, מנגנים בזה אחר זה. עם הפדאל זה נשמע כמעט אותו דבר." },
  { label: "מתהלכות", ...SW, sig: -1, b: "q F2+A3 F#2+A3 G2+Bb3 G#2+B3 | A2+C4 Ab2+Cb4 G2+Bb3 C3+E4 | w F2+A3", changes: "F6 F#dim7 Gm7 G#dim7 | Am7 Abdim7 Gm7 C7 | F6", is: [...SHELL, { rule: "smooth", max: 8, voices: LOW }], note: "מוקטנים קטנים ממלאים את הדרך בין פה, סול ולה, והבס מטפס בחצאי טונים." },
];

const RAG = { meter: [2, 4] as [number, number], bpm: 72 };
export const RAGS: Example[] = [
  { label: "The Entertainer", ...RAG, credit: "סקוט ג׳ופלין, The Entertainer (1902), תיבות 5–8", s: "s D4 D#4 | s E4 e C5 s E4 e C5 s E4 C5~ | q C5~ s C5 C5+E5+C6 D5+F5+D6 D#5+F#5+D#6 | s E5+G5+E6 C5+E5+C6 D5+F5+D6 E5+G5+E6~ E5+G5+E6 B4+D5+B5 e D5+F5+D6 | q. C5+E5+C6", b: "e - | e C3 E3+G3+C4 G2+G3 G3+Bb3+C4 | F2+F3 A3+C4 E2+E3 G3+C4 | G2 E3+G3+C4 G2 F3+G3+B3 | C3 E3+G3+C4 E3+G3+C4", is: [{ rule: "strikes", at: [[], [1, 1.5, 2, 2.5], [1, 1.5, 2, 2.5], [1, 1.5, 2, 2.5], [1, 1.5, 2]], voices: LOW }], note: "יד שמאל: בס, אקורד, בס, אקורד, בשמיניות. הבס עצמו מתהלך: דו, סול, פה, מי, סול. יד ימין מקבצת שלוש שש־עשריות בכל פעם, ולכן היא כמעט אף פעם לא פוגשת אותו." },
  { label: "Maple Leaf Rag", ...RAG, sig: -4, credit: "סקוט ג׳ופלין, Maple Leaf Rag (1899), תיבות 1–2", excerpt: true, s: "s - Ab4 Eb4+Eb5 Ab4 C5 e Eb4+Eb5 s G4 | s Eb4+Eb5 G4 Bb4 Eb4+Eb5~ q Eb4+Eb5", b: "e Ab2+Ab3 Eb3+Ab3+C4 Eb3+Ab3+C4 A2+A3 | Bb2+Bb3 Eb3+G3+Db4 Eb3+G3+Db4 Eb2+Eb3", mark: [6], markIn: "b", note: "כאן הסדר אחר: בס, אקורד, אקורד, בס. והבס השני, *לה בקר*, הוא צליל שמחבר: הוא מטפס מלה♭ אל סי♭ בחצי טון." },
];

export const STRIDE: Example[] = [
  { label: "היד לבד", ...C, bpm: 100, b: "q C2 E3+G3+A3 G2 E3+G3+A3 | D2 F3+A3+C4 G2 F3+B3+D4 | h C2 G2", changes: "C6 | Dm7 G7 | C6", is: [{ rule: "inside", voices: LOW }], note: "בס, אקורד, בס, אקורד. הבסים הם שורש וקווינטה, והאקורדים נשארים באמצע המקלדת. רק הזרוע נוסעת." },
  { label: "עם מנגינה", ...SW, s: "e - E5 G5 E5~ q E5 e C5 E5~ | q E5 e D5 B4~ q B4 G4 | e - E5 G5 A5~ q A5 e G5 E5 | w C5", b: "q C2 E3+G3+A3 G2 E3+G3+A3 | D2 F3+A3+C4 G2 F3+B3+D4 | C2 E3+G3+A3 A2 E3+G3+C#4 | D2 F3+A3+C4 C2 E3+G3+A3", changes: "C6 | Dm7 G7 | C6 A7 | Dm7 C6", is: [{ rule: "inside", voices: LOW }], note: "יד שמאל צועדת ישר, ויד ימין נכנסת כל הזמן חצי פעמה לפני. מהמתח הזה נולדו הרגטיים והסטרייד." },
];

export const ROOM: Example[] = [
  { label: "צפוף", ...SW, sig: -3, s: "e - D4 F4 Ab4 G4 F4 Eb4 C4 | D4 F4 Ab4 G4 h F4 | w G4", b: "w F3+Ab3+C4+Eb4 | F3+Ab3+D4+G4 | G3+Bb3+D4+F4", changes: "Fm7 | Bb13 | Ebmaj9", breaks: "clear", is: [{ rule: "clear", min: 1 }], note: "הקו נמוך, ויד שמאל יושבת בדיוק עליו. שתי הידיים מתחרות על אותם קלידים." },
  { label: "עם מקום", ...SW, sig: -3, s: "e - D4 F4 Ab4 G4 F4 Eb4 C4 | D4 F4 Ab4 G4 h F4 | w G4", b: "w F2+Eb3 | Bb2+D3 | Eb2+D3", changes: "Fm7 | Bb7 | Ebmaj7", is: [{ rule: "clear", min: 1 }, ...SHELL], note: "אותו קו, עם shells. כשהמנגינה יורדת, יד שמאל עוברת לשני צלילים ויורדת גם היא." },
];
