import type { Example } from "../lesson";

const C = { meter: [4, 4] as [number, number], bpm: 84 };
const TOP = ["s" as const];

export const BUILD: Example[] = [
  { label: "שני אקורדים", ...C, s: "h C4+E4+G4+A4 B3+D4+F4+Ab4 | w C4+E4+G4+A4", b: "h C3 B2 | w C3", changes: "C6 Bdim7 | C6", is: [{ rule: "fits" }], note: "הבית הוא C6. מה שמחזיר אליו הוא B°7, שהוא G7♭9 בלי שורש. שני אקורדים של ארבעה צלילים, ואין ביניהם אף צליל משותף." },
  { label: "ביחד: סולם", ...C, s: "e C4 D4 E4 F4 G4 G#4 A4 B4 | w C5", b: "w C3+E3+A3 | C3+E3+A3", changes: "C6 | .", is: [{ rule: "all", tonic: "C", scale: "sixthDim", voices: TOP }], note: "שמונה צלילים שונים לפי הסדר. זה סולם מז'ור עם חצי טון בין 5 ל־6: אותו סול♯ מהיחידה הקודמת." },
  { label: "ובמינור", ...C, s: "e C4 D4 Eb4 F4 G4 Ab4 A4 B4 | w C5", b: "w C3+Eb3+A3 | C3+Eb3+A3", changes: "Cm6 | .", is: [{ rule: "all", tonic: "C", scale: "minorSixthDim", voices: TOP }], note: "הבית הוא Cm6, והמוקטן אותו מוקטן. רק הטרצה השתנתה." },
];

export const STEPS: Example[] = [
  { label: "בית ותנועה", ...C, s: "q C4+E4+G4+A4 D4+F4+G#4+B4 E4+G4+A4+C5 F4+G#4+B4+D5 | w G4+A4+C5+E5", b: "w C3 | C3", is: [{ rule: "slide", tonic: "C", scale: "sixthDim", voices: TOP }, { rule: "fits", to: "C6 Bdim7 C6 Bdim7 C6", loose: true, voices: TOP }], changes: "C6 Bdim7 C6 Bdim7 | C6", note: "כל קול עולה מדרגה אחת, והאקורד מתחלף: C6, מוקטן, C6, מוקטן. במקום לדעת ארבעה היפוכים, יודעים סולם אחד." },
  { label: "עם בס של דומיננטה", ...C, s: "q C4+E4+G4+A4 D4+F4+G#4+B4 E4+G4+A4+C5 F4+G#4+B4+D5 | w G4+A4+C5+E5", b: "q C3 G2 C3 G2 | w C3", changes: "C6 G7b9 C6 G7b9 | C6", is: [{ rule: "fits" }], note: "אותה יד ימין, והבס מגלה את הסוד: בין כל שני אקורדים של הבית עוברת דומיננטה קטנה. ארבע קדנצות בתיבה אחת." },
];

export const APART: Example[] = [
  { label: "צליל בכל יד", ...C, s: "q C5 B4 A4 G#4 | G4 G#4 A4 B4 | w C5", b: "q C3 D3 E3 F3 | G3 F3 E3 D3 | w C3", changes: "C6 Bdim7 C6 Bdim7 | C6 Bdim7 C6 Bdim7 | C6", is: [{ rule: "contrary" }, { rule: "scale", tonic: "C", scale: "sixthDim" }, { rule: "fits", loose: true, to: "C6 Bdim7 C6 Bdim7 C6 Bdim7 C6 Bdim7 C6" }], note: "יד אחת יורדת ויד אחת עולה, נפגשות על סול, וחוזרות. בכל פעמה שני הצלילים שייכים לאותו אקורד." },
  { label: "שניים בכל יד", ...C, s: "q G4+C5 G#4+D5 A4+E5 B4+F5 | w C5+G5", b: "q E3+A3 D3+G#3 C3+G3 B2+F3 | w A2+E3", changes: "C6 Bdim7 C6 Bdim7 | C6", is: [{ rule: "contrary" }, { rule: "scale", tonic: "C", scale: "sixthDim" }, { rule: "fits", loose: true, to: "C6 Bdim7 C6 Bdim7 C6" }], note: "אותו רעיון עם שני קולות בכל יד. האקורד נפתח כמו מניפה, ואף פעם לא יוצא מהסולם." },
];

export const NAMES: Example[] = [
  { label: "המוקטן של יחידה 8", ...C, s: "e C4 D4 Eb4 F4 F#4 G#4 A4 B4 | w C5", b: "w C3+F#3+A3 | C3+F#3+A3", changes: "Cdim7 | .", is: [{ rule: "all", tonic: "C", scale: "wholeHalf", voices: TOP }], note: "טון, חצי, טון, חצי. סימטרי, בלי בית. הוא מורכב משני אקורדים מוקטנים." },
  { label: "הסקסטה־מוקטן", ...C, s: "e C4 D4 E4 F4 G4 Ab4 A4 B4 | w C5", b: "w C3+E3+A3 | C3+E3+A3", changes: "C6 | .", is: [{ rule: "all", tonic: "C", scale: "sixthDim", voices: TOP }], note: "לא סימטרי, ויש לו בית ברור. הוא מורכב מסקסטה אחת ומוקטן אחד." },
];
