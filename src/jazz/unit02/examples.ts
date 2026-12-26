import type { Example } from "../lesson";

const C = { meter: [4, 4] as [number, number], bpm: 69 };

export const TOWERS: Example[] = [
  { label: "מז'ור", ...C, s: "h E4+B4 E4+B4+D5 | w E4+B4+D5+A5", b: "h C3 C3 | w C3", changes: "Cmaj7 Cmaj9 | Cmaj13", is: [{ rule: "fits" }], note: "קודם השלד, אחר כך 9, ואז 13. האקורד מתרחב, ועדיין נשמע כמו בית." },
  { label: "מינור", ...C, s: "h Eb4+Bb4 Eb4+Bb4+D5 | w Eb4+Bb4+D5+F5", b: "h C3 C3 | w C3", changes: "Cm7 Cm9 | Cm11", is: [{ rule: "fits" }], note: "9 ואז 11. במינור הטרצה והקוורטה רחוקות טון זו מזו, ולכן 11 משתלבת בלי מאמץ." },
  { label: "דומיננטה", ...C, s: "h Bb3+E4 Bb3+E4+A4 | w Bb3+E4+A4+D5", b: "h C3 C3 | w C3", changes: "C7 C13 | C13", is: [{ rule: "fits" }], note: "כאן 7 למטה ו־3 מעליה. כשמוסיפים 13 ו־9 מתקבל מגדל שכמעט כולו קוורטות." },
  { label: "איפה 11 מפריעה", ...C, s: "w E4+B4+F5 | E4+B4+F#5", b: "w C3 | C3", changes: "Cmaj7 | Cmaj7#11", is: [{ rule: "fits" }], breaks: "fits", mark: [0], note: "פה נמצא נונה קטנה מעל מי, וזה מרווח שצורם באקורד יציב. מרימים אותו לפה♯, והצרימה הופכת לאור." },
];

export const DARK: Example[] = [
  { label: "13", ...C, s: "h F4+A4+C5+E5 F4+A4+B4+E5 | w E4+G4+B4+D5", b: "h D3 G2 | w C3", changes: "Dm9 G13 | Cmaj9", is: [{ rule: "fits" }, { rule: "guide" }], note: "דומיננטה בהירה. רק קול אחד זז מהאקורד הראשון לשני: דו לסי." },
  { label: "13 עם ♭9", ...C, s: "h F4+A4+C5+E5 F4+Ab4+B4+E5 | w E4+G4+B4+D5", b: "h D3 G2 | w C3", changes: "Dm9 G13b9 | Cmaj9", is: [{ rule: "fits" }, { rule: "guide" }], note: "לה ירד ללה♭ בדרך לסול. עכשיו יש קו כרומטי בתוך האקורד." },
  { label: "♭13", ...C, sig: -3, s: "h F4+Ab4+C5+F5 F4+B4+Eb5 | w Eb4+Bb4+D5", b: "h D3 G2 | w C3", changes: "Dm7b5 G7b13 | Cm9", is: [{ rule: "fits" }, { rule: "guide" }], note: "בדרך למינור. ♭13 של סול היא מי♭, הטרצה של האקורד הבא. היא כבר מספרת לאן הולכים." },
  { label: "♯9", ...C, sig: -3, s: "h C4+F4+Ab4 B3+F4+Bb4 | w Bb3+Eb4+G4", b: "h D3 G2 | w C3", changes: "Dm7b5 G7#9 | Cm7", is: [{ rule: "fits" }, { rule: "guide" }], note: "סי למטה וסי♭ למעלה באותו אקורד. החיכוך הזה הוא הצליל של ♯9." },
];

export const ONE_NOTE: Example[] = [
  { label: "רה בשישה אקורדים", ...C, s: "w D5 | D5 | D5 | D5 | D5 | D5", a: "w E4+B4 | Eb4+A4 | C4+G4 | F4+A4 | C4+Gb4 | D#4+A4", b: "w C3 | F2 | A2 | Bb2 | Ab2 | B2", changes: "Cmaj9 | F13 | Am11 | Bbmaj7 | Ab7#11 | B7#9", words: ["9", "13", "11", "3", "♯11", "♯9"], bpm: 84, is: [{ rule: "fits" }, { rule: "member", at: "high", are: ["9", "13", "11", "3", "♯11", "♯9"] }], note: "המנגינה לא זזה, ובכל תיבה היא מישהו אחר. כשצליל של מנגינה לא נמצא בשלד, הוא כבר הצבע, ולא צריך להוסיף עוד הרבה." },
  { label: "מנגינה של צבעים", ...C, s: "h E5 E5 | D5 D5 | w B4", a: "h F4+C5 F4+B4 | E4+B4 Eb4+A4 | w D4+G4", b: "h D3 G2 | C3 F2 | w E3", changes: "Dm9 G13 | Cmaj9 F13 | Em7", words: ["9", "13", "9", "13", "5"], is: [{ rule: "fits" }, { rule: "member", at: "high", are: ["9", "13", "9", "13", "5"] }], note: "מי הוא 9 ואז 13, ואחריו רה עושה בדיוק אותו דבר. המנגינה כמעט עומדת, וההרמוניה מסתובבת מתחתיה." },
];
