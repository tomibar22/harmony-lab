import type { Example } from "../lesson";

const SW = { meter: [4, 4] as [number, number], bpm: 126, swing: true as const, click: true as const, count: true as const };
const TOP = ["s" as const];
const G7 = (cols?: number[]) => ({ rule: "scale" as const, tonic: "G", scale: "mixolydian" as const, voices: TOP, ...(cols && { cols }) });

export const ONE: Example[] = [
  { label: "הסולם", ...SW, s: "e G4 A4 B4 C5 D5 E5 F5 E5 | D5 C5 B4 A4 h G4", b: "w G2+F3+B3 | G2+F3+B3", changes: "G7 | .", is: [G7(), { rule: "fits", voices: ["b"] }], note: "עולים מהשורש עד הספטימה, ולא עד האוקטבה, וחוזרים. ככה הספטימה מקבלת את המקום שמגיע לה." },
  { label: "על שני אקורדים", ...SW, s: "e F5 E5 D5 C5 B4 A4 G4 F4 | G4 A4 B4 C5 D5 E5 F5 D5 | w E5", b: "w D3+F3+C4 | G2+F3+B3 | C3+E3+B3", changes: "Dm7 | G7 | Cmaj7", is: [G7([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15]), { rule: "fits", voices: ["b"] }], note: "בתיבה הראשונה הסולם יורד, ובשנייה הוא עולה. יד שמאל החליפה אקורד, ויד ימין לא ניגנה סולם חדש." },
  { label: "בלי ה־ii", ...SW, s: "e F5 E5 D5 C5 B4 A4 G4 F4 | G4 A4 B4 C5 D5 E5 F5 D5 | w E5", b: "w G2+F3+B3 | G2+F3+B3 | C3+E3+B3", changes: "G7 | . | Cmaj7", is: [G7([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15]), { rule: "fits", voices: ["b"] }], note: "אותו קו בדיוק, והפעם יד שמאל מוותרת על Dm7. הקו לא מתלונן." },
];

export const WORK: Example[] = [
  { label: "בטרצות", ...SW, s: "e G4 B4 A4 C5 B4 D5 C5 E5 | D5 F5 E5 G5 h F5", b: "w G2+F3+B3 | G2+F3+B3", changes: "G7 | .", is: [G7()], note: "כל צליל, ומעליו הטרצה שלו מתוך הסולם." },
  { label: "במשולשים", ...SW, s: "3e G4 B4 D5 A4 C5 E5 B4 D5 F5 C5 E5 G5 | w F5", b: "w G2+F3+B3 | G2+F3+B3", changes: "G7 | .", is: [G7()], note: "משולש מכל דרגה, בטריולות. בפעמה השלישית יוצא סי מוקטן, הלב של G7." },
  { label: "בספטאקורדים", ...SW, s: "e G4 B4 D5 F5 A4 C5 E5 G5 | B4 D5 F5 A5 h G5", b: "w G2+F3+B3 | G2+F3+B3", changes: "G7 | .", is: [G7()], note: "ארבעה צלילים מכל דרגה. האריס ביקש לנגן כך כל דומיננטה, בכל הסולמות, לפני שמחפשים קו יפה." },
];

export const LINES: Example[] = [
  { label: "קו אחד", ...SW, s: "e D5 F5 E5 C5 B4 D5 C5 A4 | G4 B4 D5 F5 E5 D5 C5 B4 | w G4", b: "w D3+F3+C4 | G2+F3+B3 | C3+E3+B3", changes: "Dm7 | G7 | Cmaj7", is: [G7()], note: "בנוי רק מחלקים שתרגלנו: טרצות שבורות, ספטאקורד מהשורש, וסולם." },
  { label: "עם נשימה", ...SW, s: "e - G4 B4 D5 F5 E5 D5 B4 | q. C5 e A4 h - | e - B4 D5 B4 h G4", b: "w D3+F3+C4 | G2+F3+B3 | C3+E3+B3", changes: "Dm7 | G7 | Cmaj7", is: [G7()], note: "מתחילים אחרי הפעמה, עם G7 כבר על Dm7. חצי תיבה של שקט באמצע." },
];

export const MINOR: Example[] = [
  { label: "אל דו מינור", ...SW, sig: -3, s: "e D5 F5 Ab5 G5 F5 Eb5 D5 C5 | B4 D5 F5 Ab5 G5 F5 Eb5 D5 | w Eb5", b: "w D3+F3+C4+Ab3 | G2+F3+B3 | C3+Eb3+A3", changes: "Dm7b5 | G7b9 | Cm6", mark: [8], markIn: "s", is: [{ rule: "scale", tonic: "Bb", scale: "mixolydian", voices: TOP, cols: [0, 1, 2, 3, 4, 5, 6, 7] }, { rule: "has", notes: "B", voices: TOP, cols: [8] }], note: "מעל Dm7♭5 מנגנים את הסולם של B♭7, הדומיננטה שיושבת טרצה קטנה מעל G7. יורדים בו עד שמגיעים לסי, הטרצה של G7. הצליל האחד הזה הופך את הכול לדומיננטה." },
  { label: "אל פה מינור", ...SW, sig: -4, s: "e G4 Bb4 Db5 C5 Bb4 Ab4 G4 F4 | E4 G4 Bb4 Db5 C5 Bb4 Ab4 G4 | w Ab4", b: "w G2+F3+Bb3+Db4 | C3+E3+Bb3 | F2+D3+Ab3", changes: "Gm7b5 | C7b9 | Fm6", mark: [8], markIn: "s", is: [{ rule: "scale", tonic: "Eb", scale: "mixolydian", voices: TOP, cols: [0, 1, 2, 3, 4, 5, 6, 7] }, { rule: "has", notes: "E", voices: TOP, cols: [8] }, { rule: "fits", voices: ["b"], cols: [0, 16] }], note: "אותו רעיון: הסולם של E♭7, עד מי, הטרצה של C7." },
];
