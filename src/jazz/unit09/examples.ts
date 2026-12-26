import type { Example } from "../lesson";

const C = { meter: [4, 4] as [number, number], bpm: 66 };
const SW = { meter: [4, 4] as [number, number], bpm: 120, swing: true as const, click: true as const, count: true as const };
const TOP = ["s" as const];
const over = (name: string) => [{ rule: "fits" as const }, { rule: "upper" as const, are: [name], voices: TOP, cols: [0] }];

export const FOUR: Example[] = [
  { label: "II", ...C, s: "w F#4+A4+D5 | G4+A4+C5", t: "w E3+Bb3 | E3+A3", b: "w C2 | F2", changes: "C13#11 | Fmaj9", is: over("II"), note: "רה מז׳ור מעל C7. הוא נותן 9, ‏♯11 ו־13. זה הבהיר מכולם, והוא בא מהלידי הדומיננטי." },
  { label: "♭VI", ...C, sig: -4, s: "w Ab4+C5+Eb5 | G4+C5+D5", t: "w E3+Bb3 | D3+Ab3", b: "w C2 | F2", changes: "C7alt | Fm6", is: over("♭VI"), note: "לה♭ מז׳ור מעל C7. הוא נותן ♭13, שורש ו־♯9. זה הצבע של alt, והוא אוהב לפתור למינור." },
  { label: "VI", ...C, s: "w A4+C#5+E5 | A4+C5+E5", t: "w E3+Bb3 | E3+A3", b: "w C2 | F2", changes: "C13b9 | Fmaj7", is: over("VI"), note: "לה מז׳ור מעל C7. הוא נותן 13, ‏♭9 ו־3. מתוק וחריף יחד, מהסולם המוקטן. כדי לפתור מספיק להוריד את דו♯." },
  { label: "♯iv", ...C, s: "w F#4+A4+C#5 | G4+A4+C5", t: "w E3+Bb3 | E3+A3", b: "w C2 | F2", changes: "C13b9#11 | Fmaj9", is: over("♯iv"), note: "פה♯ מינור מעל C7. הוא נותן ♯11, ‏13 ו־♭9. גם הוא מהסולם המוקטן, והוא המתוח מכולם." },
];

export const MELODY: Example[] = [
  { label: "מי למעלה", ...C, s: "h A4+C#5+E5 G#4+B4+E5 | G#4+C#5+E5 G4+B4+E5", t: "h F3+B3 F3+B3 | F3+B3 E3+B3", b: "h G2 G2 | G2 C3", changes: "G13#11 G13b9 | G13b9#11 Cmaj7", is: [{ rule: "fits" }, { rule: "upper", are: ["II", "VI", "♯iv"], voices: TOP, cols: [0, 1, 2] }, { rule: "top", notes: "E" }], note: "המנגינה היא מי, 13 של G7. שלושה משולשים מכילים אותה: II, ‏VI ו־♯iv. המנגינה לא זזה, והצבע מתחלף שלוש פעמים." },
  { label: "מי♭ למעלה", ...C, sig: -3, s: "h Ab4+C5+Eb5 G4+Bb4+Eb5 | w G4+C5+Eb5", t: "h Eb3+Ab3 F3+B3 | w Eb3+A3", b: "h F2 G2 | w C2", changes: "Fm7 G7alt | Cm6", is: [{ rule: "fits" }, { rule: "upper", are: ["♭VI"], voices: TOP, cols: [1] }, { rule: "top", notes: "Eb" }], note: "מי♭ הוא ♭13 של G7, ולכן בוחרים ♭VI. שוב מנגינה שלא זזה, וההרמוניה עושה את כל הדרך." },
];

export const ROAD: Example[] = [
  { label: "דרך II", ...C, sig: -2, s: "w D4+G4+Bb4 | D4+G4+B4 | D4+F4+C5", t: "w Eb3+Bb3 | Eb3+A3 | D3+A3", b: "w C3 | F2 | Bb2", changes: "Cm9 | F13#11 | Bbmaj9", is: [{ rule: "fits" }, { rule: "guide", voices: ["t"] }, { rule: "upper", are: ["II"], voices: TOP, cols: [1] }], note: "כבר ב־Cm9 יש ביד ימין משולש: סול מינור. מגביהים בו צליל אחד, מסי♭ לסי, וזה II של F7." },
  { label: "דרך ♭VI", ...C, sig: -2, s: "w D4+G4+Bb4 | Db4+F4+Ab4 | C4+F4+A4", t: "w Eb3+Bb3 | Eb3+A3 | D3+A3", b: "w C3 | F2 | Bb2", changes: "Cm9 | F7alt | Bbmaj9", is: [{ rule: "fits" }, { rule: "guide", voices: ["t"] }, { rule: "upper", are: ["♭VI"], voices: TOP, cols: [1] }], note: "אותו מהלך עם רה♭ מז׳ור מעל F7. הקול שמתחת יורד: רה, רה♭, דו. בסוף הקול העליון עולה בחצי טון ומשחרר." },
  { label: "המשולש כמנגינה", ...SW, s: "e D4 F4 A4 C5 E5 C5 A4 F4 | Eb4 G4 Bb4 Eb5 Db5 Ab4 F4 Db4 | w D4", b: "w D3+C4 | G2+F3+B3 | C3+E3+B3", changes: "Dm7 | G7alt | Cmaj7", is: [{ rule: "inside", voices: TOP }], note: "לא חייבים לנגן את המשולש בבת אחת. כאן מי♭ מז׳ור ואחריו רה♭ מז׳ור, צליל אחרי צליל, מעל G7alt." },
];
