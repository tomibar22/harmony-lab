import type { Example } from "../lesson";

const C = { meter: [4, 4] as [number, number], bpm: 72 };

export const SHARED: Example[] = [
  { label: "אותם שני צלילים", ...C, s: "w F4+B4 | F4+Cb5", b: "w G2 | Db3", changes: "G7 | Db7", is: [{ rule: "fits" }, { rule: "sizes", semis: [6], voices: ["s"] }], note: "פה וסי מעל סול: 7 ו־3. אותם צלילים מעל רה♭: ‏3 ו־7. הם החליפו תפקידים. את סי כותבים שם דו♭." },
  { label: "מהלך רגיל", ...C, s: "h F4+C5 F4+B4 | w E4+B4", b: "h D3 G2 | w C3", changes: "Dm7 G7 | Cmaj7", is: [{ rule: "fits" }, { rule: "guide" }], note: "בשביל ההשוואה. הבס קופץ קווינטה למטה ואז קוורטה למעלה." },
  { label: "עם תחליף", ...C, s: "h F4+C5 F4+Cb5 | w E4+B4", b: "h D3 Db3 | w C3", changes: "Dm7 Db7 | Cmaj7", is: [{ rule: "fits" }], note: "יד ימין לא השתנתה בכלל. הבס יורד רה, רה♭, דו." },
  { label: "גם וגם", ...C, s: "h F4+C5 q F4+B4 F4+Cb5 | w E4+B4", b: "h D3 q G2 Db3 | w C3", changes: "Dm7 . G7 Db7 | Cmaj7", is: [{ rule: "fits" }], note: "קודם הדומיננטה הרגילה, ואז התחליף שלה. כך מרוויחים אקורד בלי לשנות את המהלך." },
];

export const CHAINS: Example[] = [
  { label: "במעגל", ...C, s: "h G#4+D5 G4+C#5 | F#4+C5 F4+B4 | w E4+Bb4", b: "h E3 A2 | D3 G2 | w C3", changes: "E7 A7 | D7 G7 | C7", bpm: 88, is: [{ rule: "fits" }], note: "חמש דומיננטות בקווינטות. יד ימין יורדת בחצאי טונים, והבס קופץ." },
  { label: "חצי מוחלף", ...C, s: "h G#4+D5 G4+Db5 | F#4+C5 F4+Cb5 | w E4+Bb4", b: "h E3 Eb3 | D3 Db3 | w C3", changes: "E7 Eb7 | D7 Db7 | C7", bpm: 88, is: [{ rule: "fits" }], note: "כל דומיננטה שנייה הוחלפה. עכשיו גם הבס יורד בחצאי טונים, וכל האקורד מחליק יחד." },
  { label: "עם ii לפני כל אחד", ...C, sig: 0, s: "h F4+C5 F4+B4 | Eb4+Bb4 Eb4+A4 | h Gb4+Cb5 F4+Cb5 | w E4+B4", b: "h D3 G2 | C3 F2 | Ab2 Db3 | w C3", changes: "Dm7 G7 | Cm7 F7 | Abm7 Db7 | Cmaj7", bpm: 88, is: [{ rule: "fits" }], note: "אפשר להביא לתחליף גם את ה־ii שלו: A♭m7–D♭7. הוא נשמע כמו רגע בסולם אחר, ואז נוחת חצי טון למטה." },
];

export const TUNE: Example[] = [
  { label: "רה: מ־5 ל־♭9", ...C, s: "w D5 | D5", a: "w F4+B4 | F4+B4", b: "w G2 | Db3", changes: "G7 | Db7b9", words: ["5", "♭9"], is: [{ rule: "fits" }, { rule: "member", at: "high", are: ["5", "♭9"] }], note: "הקווינטה של G7 היא ♭9 של D♭7. צליל שקט הפך לצליל מתוח." },
  { label: "סול: מ־1 ל־♯11", ...C, s: "w G5 | G5", a: "w F4+B4 | F4+B4", b: "w G2 | Db3", changes: "G7 | Db7#11", words: ["1", "♯11"], is: [{ rule: "fits" }, { rule: "member", at: "high", are: ["1", "♯11"] }], note: "השורש של G7 הוא ♯11 של D♭7. זה התחליף הנוח ביותר, והצבע שלו נשמע מיד." },
  { label: "מי♭: מ־♭13 ל־9", ...C, sig: -3, s: "w Eb5 | Eb5", a: "w F4+B4 | F4+B4", b: "w G2 | Db3", changes: "G7b13 | Db9", words: ["♭13", "9"], is: [{ rule: "fits" }, { rule: "member", at: "high", are: ["♭13", "9"] }], note: "וזה עובד גם הפוך: צליל משונה של אחד הוא צליל רגיל של השני. לכן G7alt ו־D♭13 הם כמעט אותו אקורד." },
];
