import type { Example } from "../lesson";

const C = { meter: [4, 4] as [number, number], bpm: 96 };
const SW = { meter: [4, 4] as [number, number], bpm: 126, swing: true as const, click: true as const, count: true as const };
const TOP = ["s" as const];
const LINE = { rule: "inside" as const, voices: TOP };

export const TWO: Example[] = [
  { label: "חצי ואז טון", ...C, s: "e G4 Ab4 Bb4 B4 C#5 D5 E5 F5 | w G5", b: "w G2+F3+B3 | G2+F3+B3", changes: "G7b9 | .", is: [LINE, { rule: "all", tonic: "G", scale: "octatonic", voices: TOP }], note: "מתחילים בחצי טון, וממשיכים לסירוגין: חצי, טון, חצי, טון. זה הסולם של G7♭9. יש בו ♭9, ‏♯9 ו־♯11, אבל 5 ו־13 נשארות טבעיות." },
  { label: "טון ואז חצי", ...C, s: "e G4 A4 Bb4 C5 Db5 Eb5 E5 F#5 | w G5", b: "w G2+Db3+Bb3+E4 | G2+Db3+Bb3+E4", changes: "Gdim7 | .", is: [{ rule: "fits", voices: ["b"] }, LINE, { rule: "all", tonic: "G", scale: "wholeHalf", voices: TOP }], note: "מתחילים בטון. זה הסולם של G°7. בין כל שני צלילים של האקורד המוקטן יושב צליל אחד, חצי טון מתחת לצליל הבא." },
];

export const FOUR: Example[] = [
  { label: "ארבעה בסים", ...C, bpm: 72, s: "h F4+Ab4+B4+D5 F4+Ab4+B4+D5 | F4+Ab4+B4+D5 F4+Ab4+B4+D5", b: "h G2 Bb2 | Db3 E3", changes: "G7b9 Bb7b9 | Db7b9 E7b9", is: [{ rule: "fits" }, { rule: "scale", tonic: "G", scale: "octatonic" }], note: "יד ימין מחזיקה אקורד מוקטן אחד. לכל בס הוא 7♭9 בלי שורש, וכל ארבע הדומיננטות חולקות סולם אחד." },
  { label: "ארבע דלתות", ...C, bpm: 72, s: "h F4+Ab4+B4+D5 E4+G4+B4+D5 | F4+Ab4+Cb5+D5 F4+G4+Bb4+D5 | F4+Ab4+B4+D5 F4+Ab4+Bb4+Db5 | F4+G#4+B4+D5 E4+G#4+B4+C#5", b: "h G2 C3 | Bb2 Eb3 | Db3 Gb2 | E3 A2", changes: "G7b9 Cmaj9 | Bb7b9 Ebmaj9 | Db7b9 Gbmaj9 | E7b9 Amaj9", is: [{ rule: "fits" }, { rule: "guide" }], note: "אותו אקורד מוקטן פותר לארבעה סולמות. בכל פעם שני צלילים אחרים יורדים בחצי טון, והשניים האחרים נשארים." },
];

export const THIRDS: Example[] = [
  { label: "מוטיב בטרצות קטנות", ...SW, s: "e F5 E5 D5 B4 D5 C#5 B4 Ab4 | B4 Bb4 Ab4 F4 Ab4 G4 F4 D4 | w E4", b: "w G2+F3+B3 | G2+F3+B3 | C3+E3+B3", changes: "G7b9 | . | Cmaj7", is: [LINE], note: "ארבעה צלילים, ואותם ארבעה טרצה קטנה למטה, שוב ושוב. הסולם חוזר על עצמו כל טרצה קטנה, ולכן המוטיב תמיד נשאר בפנים." },
  { label: "אותו רעיון בעלייה", ...SW, s: "e D4 F4 E4 G4 F4 Ab4 G4 Bb4 | Ab4 B4 Bb4 C#5 B4 D5 C#5 E5 | w D5", b: "w G2+F3+B3 | G2+F3+B3 | C3+E3+B3", changes: "G7b9 | . | Cmaj7", is: [LINE], note: "טרצות קטנות שמטפסות לאט. הקו מותח את הדומיננטה לשתי תיבות, ונוחת על 9." },
];

export const WHOLE: Example[] = [
  { label: "הסולם", ...C, s: "e F5 D#5 C#5 B4 A4 G4 F4 D#4 | w E4", b: "w G2+F3+B3+D#4 | C3+E3+B3", changes: "G7#5 | Cmaj7", is: [{ rule: "fits", voices: ["b"] }, LINE], note: "שישה צלילים, וכל המרחקים טון. אין חצי טון, ולכן אין צליל שמושך לשום מקום. הכול צף עד שהבס פותר." },
  { label: "משולשים מוגדלים", ...C, s: "q G4+B4+D#5 A4+C#5+F5 B4+D#5+G5 C#5+F5+A5 | w B4+E5+G5", b: "w G2+F3 | C3+E3", changes: "G7#5 | Cmaj7", is: [{ rule: "fits", loose: true }, { rule: "scale", tonic: "G", scale: "wholeTone", cols: [0, 1, 2, 3] }, { rule: "parallel", voices: TOP, cols: [0, 1, 2, 3] }], note: "בסולם הזה כל המשולשים מוגדלים, וכל אחד מהם מתאים. יש רק שני סולמות כאלה: אחד עם סול ואחד עם לה♭." },
];

export const THREE: Example[] = [
  { label: "מוקטן", ...SW, s: "e A4 C5 E5 F5 E5 D5 C5 A4 | B4 C#5 D5 E5 F5 Ab5 G5 E5 | w D5", b: "w D3+F3+C4 | G2+F3+B3 | C3+E3+B3", changes: "Dm7 | G7b9 | Cmaj7", is: [LINE], note: "♭9 למעלה, ומי טבעי, 13. חריף, ועדיין מז'ורי." },
  { label: "טונים שלמים", ...SW, s: "e A4 C5 E5 F5 E5 D5 C5 A4 | B4 C#5 D#5 F5 G5 F5 D#5 C#5 | w B4", b: "w D3+F3+C4 | G2+F3+B3 | C3+E3+B3", changes: "Dm7 | G7#5 | Cmaj7", is: [LINE], note: "9 טבעית וקווינטה מוגדלת. בלי חצאי טונים הקו נשמע כאילו הוא מרחף." },
  { label: "alt", ...SW, s: "e A4 C5 E5 F5 E5 D5 C5 A4 | B4 Db5 Eb5 F5 Ab5 G5 F5 Eb5 | w D5", b: "w D3+F3+C4 | G2+F3+B3 | C3+E3+B3", changes: "Dm7 | G7alt | Cmaj7", is: [LINE], note: "מתחיל כמו המוקטן ונגמר כמו הטונים השלמים. ♭9 וגם ♭13: הכהה מכולם." },
];
