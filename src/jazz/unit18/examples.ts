import type { Example } from "../lesson";

const SW = { meter: [4, 4] as [number, number], bpm: 132, swing: true as const, click: true as const, count: true as const };
const TOP = ["s" as const];
const LOW = ["b" as const];
const SHELL = { rule: "fits" as const, loose: true as const, voices: LOW };

export const HEAD: Example[] = [
  { label: "שאלה", ...SW, sig: -1, s: "e - C5 D5 F5 q. D5 e C5 | q A4 e C5 Ab4 h F4 | w - | w -", b: "w F2+Eb3 | F2+Eb3 | q F2 A2 C3 D3 | Eb3 D3 C3 A2", changes: "F7 | . | . | .", is: [{ rule: "inside", voices: LOW }], note: "שתי תיבות של מנגינה, ושתיים של תשובה. כאן הבס עונה. בבלוז תמיד יש למי לענות." },
  { label: "אותה שאלה", ...SW, sig: -1, s: "e - C5 D5 F5 q. D5 e C5 | q Ab4 e C5 Ab4 h F4 | w - | w -", b: "w Bb2+D3 | Bb2+D3 | q F2 A2 C3 D3 | Eb3 D3 C3 A2", changes: "Bb7 | . | F7 | .", is: [{ rule: "inside", voices: TOP, cols: [1, 2, 3, 4, 5, 6, 7, 8, 9] }, { rule: "inside", voices: LOW }], note: "אותם צלילים, ומתחתם B♭7. צליל אחד השתנה: לה הפך ללה♭, 7 של B♭7. המנגינה חוזרת, וההרמוניה מאירה אותה מחדש." },
  { label: "והסיום", ...SW, sig: -1, s: "e - G4 Bb4 D5 q. E5 e D5 | q. C5 e Bb4 q G4 E4 | e - F4 A4 C5 q. D5 e C5 | h F4 -", b: "w G2+F3 | C3+E3 | F2+Eb3 | h C3+Bb3 C3+E3", changes: "Gm7 | C7 | F7 | C7", is: [SHELL], note: "ארבע התיבות האחרונות אומרות משהו אחר, וסוגרות. שאלה, שוב שאלה, תשובה: שתים־עשרה תיבות." },
];

export const BLUE: Example[] = [
  { label: "סולם אחד", ...SW, sig: -1, s: "e F4 Ab4 Bb4 B4 Bb4 Ab4 F4 Eb4 | F4 Ab4 Bb4 B4 q C5 Bb4 | e Ab4 B4 Bb4 Ab4 h F4", b: "w F2+Eb3 | Bb2+D3 | C3+E3", changes: "F7 | Bb7 | C7", is: [{ rule: "scale", tonic: "F", scale: "blues", voices: TOP }, SHELL], note: "סולם הבלוז של פה מעל שלושה אקורדים שונים. הוא לא מתאים בדיוק לאף אחד מהם, וזה כל העניין." },
  { label: "סולם לכל אקורד", ...SW, sig: -1, s: "e F4 A4 C5 Eb5 D5 C5 A4 G4 | F4 Ab4 Bb4 D5 C5 Bb4 Ab4 F4 | E4 G4 Bb4 D5 h C5", b: "w F2+Eb3 | Bb2+D3 | C3+E3", changes: "F7 | Bb7 | C7", is: [{ rule: "inside", voices: TOP }, SHELL], note: "ועכשיו כל אקורד עם הסולם שלו. שומעים כל החלפה. נגנים טובים עוברים בין שתי הדרכים באותו סולו." },
];

const BRIDGE = { sig: -2, ...SW };
export const BRIDGES: Example[] = [
  { label: "חצי ראשון", ...BRIDGE, s: "e - A4 C5 E5 D5 C5 B4 A4 | h F#4 - | e - D5 F5 A5 G5 F5 E5 D5 | h B4 -", b: "w D3+F#3 | D3+C4 | G2+F3 | G2+F3", changes: "D7 | . | G7 | .", is: [{ rule: "inside", voices: TOP }, { rule: "lands", tones: "3", beats: [1], voices: TOP, cols: [8, 17] }, SHELL], note: "רעיון אחד: עולים בארפג', יורדים בסולם, ונוחתים על הטרצה. ואז אותו רעיון על האקורד הבא." },
  { label: "חצי שני", ...BRIDGE, s: "e - G4 Bb4 D5 C5 Bb4 A4 G4 | h E4 - | e - C5 Eb5 G5 F5 Eb5 D5 C5 | h A4 -", b: "w C3+E3 | C3+Bb3 | F2+Eb3 | F2+Eb3", changes: "C7 | . | F7 | .", is: [{ rule: "inside", voices: TOP }, SHELL], note: "ועוד פעמיים. מי שיש לו רעיון אחד טוב, יש לו גשר שלם." },
];
