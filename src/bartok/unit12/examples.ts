import type { Example } from "../lesson";

const ac = (tonic: string) => ({ rule: "scale" as const, tonic, scale: "overtone" as const });

export const SCALE: Example[] = [
  { label: "מז'ור", meter: [4, 4], s: "q C4 D4 E4 F4 | G4 A4 B4 C5", bpm: 108, is: [{ rule: "scale", tonic: "C", scale: "ionian" }], note: "נקודת המוצא. פה הוא הקוורטה, סי הוא הצליל המוביל." },
  { label: "אקוסטי", meter: [4, 4], s: "q C4 D4 E4 F#4 | G4 A4 Bb4 C5", bpm: 108, is: [ac("C")], note: "הקוורטה גבוהה יותר והספטימה נמוכה יותר. שני השינויים באים מהצלילים העיליים 11 ו־7." },
  { label: "כמחול", meter: [2, 4], s: "e E5 F#5 G5 F#5 | E5 D5 q C5 | e Bb4 C5 D5 E5 | q D5 C5", b: "h C3+G3 | C3+G3 | C3+G3 | C3+G3", bpm: 108, is: [ac("C")], note: "ברטוק שמע את הסולם הזה גם אצל נגני כפר, בעיקר ברומניה ובסלובקיה. הטבע והמסורת נפגשו לו באותו מקום." },
];

export const CHORD: Example[] = [
  { label: "4, 5, 6", meter: [4, 4], s: "q C4 E4 G4 E4 | w C4+E4+G4", b: "w C2+C3 | C2+C3", bpm: 92, is: [{ rule: "kinds", are: ["M"], cols: [4] }], note: "שלושת הצלילים האלה נותנים משולש מז'ורי. לכן הוא נשמע לנו טבעי כל כך." },
  { label: "ועד 9", meter: [4, 4], s: "q E4 G4 Bb4 D5 | w E4+G4+Bb4+D5", b: "w C2+C3 | C2+C3", bpm: 92, is: [{ rule: "kinds", are: ["ninth"], cols: [4] }], note: "מוסיפים את 7 ואת 9. בהרמוניה הקלאסית זה אקורד שמחפש פתרון. כאן הוא יכול פשוט להישאר." },
  { label: "ועד 13", meter: [4, 4], s: "q Bb4 D5 F#5 A5 | w E4+Bb4+D5+F#5+A5", b: "w C2+G2+E3 | C2+G2", bpm: 92, is: [{ rule: "kinds", are: ["acoustic"], cols: [4] }, ac("C")], note: "כל הסולם כאקורד אחד. בג'ז כותבים C13♯11, ומנגנים אותו כאקורד סיום." },
];

export const TWO: Example[] = [
  { label: "כרומטי", meter: [4, 4], s: "q C5 A4 C5 Eb5 | Db5 Bb4 h C5", b: "w F#3+A3+C4 | F#3+A3+C4", bpm: 92, is: [{ rule: "moves", semis: [2, 3], voices: ["s"] }], note: "צעדים של 2 ו־3 בלבד, מעל אקורד מוקטן. הכול צמוד, מתוח וסגור." },
  { label: "דיאטוני", meter: [4, 4], s: "q C5 G4 C5 E5 | F#5 E5 h C5", b: "w C3+G3+E4 | C3+G3+E4", bpm: 92, is: [ac("C")], note: "אותו קו, ובו 5, 4 ו־2, מעל בס רחב. האוויר נפתח." },
];
