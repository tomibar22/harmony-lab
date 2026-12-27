import type { Example } from "../lesson";

const C = { meter: [4, 4] as [number, number], bpm: 80 };
const SW = { meter: [4, 4] as [number, number], bpm: 112, swing: true as const, click: true as const, count: true as const };
const TOP = ["s" as const];
const TUNE = "h E5 D5 | B4 A4 | B4 D5 | w C5";
const FITS = [{ rule: "fits" as const, loose: true as const }];

export const LAYERS: Example[] = [
  { label: "המקור", ...C, s: TUNE, t: "w B3 | C4 | F3 | E3", b: "w C3 | A2 | G2 | C3", changes: "Cmaj7 | Am7 | G7 | C6", is: FITS, note: "ארבע תיבות, ארבעה אקורדים. מכאן והלאה המנגינה לא תשתנה." },
  { label: "מוסיפים ii", ...C, s: TUNE, t: "w B3 | C4 | h C4 F3 | w E3", b: "w C3 | A2 | h D3 G2 | w C3", changes: "Cmaj7 | Am7 | Dm7 G7 | C6", is: FITS, note: "לפני כל דומיננטה יש מקום ל־ii שלה. הדרך הכי בטוחה להתחיל." },
  { label: "דומיננטות משניות", ...C, s: TUNE, t: "h B3 G#3 | w G3 | h F#3 F3 | w E3", b: "h C3 E3 | w A2 | h D3 G2 | w C3", changes: "Cmaj7 E7 | A7 | D7 G7 | C6", is: FITS, note: "הטרצות נעשו גדולות, וכל אקורד הוא עכשיו V של הבא אחריו. האוזן נמשכת קדימה בכל תיבה." },
  { label: "תחליפי טריטון", ...C, s: TUNE, t: "h B3 G#3 | w Db4+G3 | h C4 B3 | w E3", b: "h C3 E3 | w Eb3 | h Ab2 Db3 | w C3", changes: "Cmaj7 E7 | Eb7alt | Ab7#9 Db7b9 | C6", is: FITS, note: "שלוש דומיננטות הוחלפו באחותן. המנגינה, שהייתה תמימה, הפכה ל־♭13, ‏♯9 ו־♭9." },
  { label: "מוקטן מחבר", ...C, s: TUNE, t: "w B3 | h G3 Gb3 | F3 F3 | w E3", b: "w C3 | h E3 Eb3 | D3 G2 | w C3", changes: "Cmaj7 | Em7 Ebdim7 | Dm7 G7 | C6", is: FITS, note: "הבס יורד מי, מי♭, רה. האקורד המוקטן ממלא את החור בין שתי מדרגות." },
];

const SONG = "h D5 | h. C5 q A4 | q Bb4 A4 G4 F4 | h A4 q C4 D4 | w F4";
const FOSTER = "סטיבן פוסטר, Jeanie with the Light Brown Hair (1854), תחילת הבית";
export const OLD: Example[] = [
  { label: "כמו אז", ...C, bpm: 66, sig: -1, credit: `${FOSTER}. הליווי שלנו`, s: SONG, b: "h - | w F3+A3+C4 | F3+Bb3+D4 | h F3+A3+C4 E3+G3+Bb3 | w F3+A3+C4", changes: ". | F | Bb | F C7 | F", is: [{ rule: "fits", loose: true, voices: ["b"] }], note: "I, ‏IV, ‏V. המנגינה כל כך חזקה, שהיא לא צריכה יותר." },
  { label: "עם הכלים", ...C, bpm: 66, sig: -1, credit: `${FOSTER}. ההרמוניה שלנו`, s: SONG, a: "h - | h A3+E4 A3+Eb4 | A3+D4 G3+Db4 | h G3+C4 q F3+Bb3 E3+Bb3 | w A3+D4", b: "h - | h F2+C3 F2+C3 | Bb2 Bb2 | h A2 q G2 C3 | w F2+C3", changes: ". | Fmaj7 F7 | Bbmaj7 Bbm6 | Am7 . Gm7 C7 | F6", is: [{ rule: "fits", loose: true, voices: ["a", "b"] }], note: "F7 הוא V של B♭. ‏B♭m6 שאול מהמינור. ‏Am7 במקום F, ולפני C7 נוסף ה־ii שלו. *הקשיבו לקול האמצעי: מי, מי♭, רה, רה♭, דו.* הוא יורד בחצאי טונים, והוא זה שמחבר הכול." },
];

export const THREE: Example[] = [
  { label: "הבתים", ...C, s: "w E4+G4+B4+D5 | Eb4+G4+C5 | D#4+G#4+B4 | E4+G4+B4+D5", b: "w C3 | Ab2 | E2 | C3", changes: "Cmaj9 | Abmaj7 | Emaj7 | Cmaj9", is: [{ rule: "fits" }], note: "דו, לה♭, מי, דו. כל קפיצה היא טרצה גדולה, ואחרי שלוש חוזרים. תמיד יש צליל שנשאר במקום." },
  { label: "עם קו", ...SW, s: "e C5 D5 E5 G5 Bb5 G5 F5 Eb5 | Ab4 Bb4 C5 Eb5 F#5 D#5 C#5 B4 | E4 F#4 G#4 B4 D5 B4 A4 G4 | w C5", b: "h C3+E3 Eb3+Db4 | Ab2+G3 B2+A3 | E3+D#4 G2+F3 | w C3+E3", changes: "Cmaj7 Eb7 | Abmaj7 B7 | Emaj7 G7 | Cmaj7", is: [{ rule: "inside", voices: TOP }], note: "על כל אקורד ארבעה צלילים: 1–2–3–5, ובחזרה 5–3–2–1. כשההרמוניה רצה, הקו צריך להיות פשוט." },
];

export const INSIDE: Example[] = [
  { label: "ii–V–I", ...SW, bpm: 100, s: "q D5 F5 A5 F5 | G5 F5 D5 B4 | h E5 D5 | w B4", b: "w D3+C4 | G2+F3 | C3+B3 | C3+B3", changes: "Dm7 | G7 | Cmaj7 | .", is: [{ rule: "inside", voices: TOP }], note: "ארבע תיבות רגילות, ונחיתה בתיבה השלישית." },
  { label: "דרך שלושה בתים", ...SW, bpm: 100, s: "q D5 F5 Eb5 Bb4 | C5 Eb5 D#5 A4 | B4 D#5 D5 F4 | w E4", b: "h D3+C4 Eb3+Db4 | Ab2+G3 B2+A3 | E3+D#4 G2+F3 | w C3+B3", changes: "Dm7 Eb7 | Abmaj7 B7 | Emaj7 G7 | Cmaj7", is: [{ rule: "inside", voices: TOP }], note: "אותה התחלה ואותו סוף, באותו מספר תיבות. באמצע ביקרנו בלה♭ ובמי. הקו מחפש בכל פעם את הצליל הקרוב." },
];
