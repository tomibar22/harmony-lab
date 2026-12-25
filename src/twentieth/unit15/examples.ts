import type { Example } from "../lesson";

const TUNE = "q E5 D5 E5 G5 | A5 G5 h E5";
const C_SCALE = { rule: "scale", tonic: "C", scale: "ionian" } as const;

export const PACE: Example[] = [
  { label: "איטי", meter: [4, 4], s: TUNE, b: "w C3+G3+B3 | w C3+G3+B3", bpm: 84, is: [C_SCALE, { rule: "hold", notes: "C G B" }], note: "אקורד אחד לשתי תיבות. המנגינה מרחפת, והכול רחב." },
  { label: "בינוני", meter: [4, 4], s: TUNE, b: "h C3+G3+B3 A2+E3+G3 | F2+C3+A3 C3+G3+B3", bpm: 84, is: [C_SCALE], note: "אקורד לכל חצי תיבה. המשפט נושם יחד עם ההרמוניה." },
  { label: "מהיר", meter: [4, 4], s: TUNE, b: "q C3+G3 G2+F3 A2+E3 E2+D3 | F2+C3 C3+E3 h A2+G3", bpm: 84, is: [C_SCALE], note: "אקורד לכל רבע. אותה מנגינה, אותה מהירות, ותחושה חסרת מנוחה." },
];

export const UNEVEN: Example[] = [
  { label: "חמש", credit: "גוסטב הולסט, ״מארס״ מתוך ״כוכבי הלכת״: המקצב החוזר", meter: [5, 4], b: "3e G2 G2 G2 q G2 G2 e G2 G2 q G2 | 3e G2 G2 G2 q G2 G2 e G2 G2 q G2", excerpt: true, bpm: 120, is: [{ rule: "bass", notes: "G" }], note: "שלושה רבעים ועוד שניים, שוב ושוב. צליל אחד בלבד, והמקצב עושה את כל הדרמה." },
  { label: "שבע", meter: [7, 8], groups: [2, 2, 3], s: "e A4 B4 D5 E5 D5 B4 A4 | G4 A4 B4 D5 q. E5", b: "q A2+E3 A2+E3 q. A2+E3 | q G2+D3 G2+D3 q. G2+D3", bpm: 104, is: [{ rule: "scale", tonic: "G", scale: "pentatonic" }], note: "שתיים, שתיים, שלוש. יד שמאל אומרת איפה הפעימות, והאחרונה תמיד קצת ארוכה יותר." },
  { label: "שמונה", meter: [4, 4], groups: [3, 3, 2], s: "e E5 F5 G5 A5 G5 F5 E5 C5 | D5 E5 F5 G5 F5 E5 q D5", b: "q. A2+E3 A2+E3 q A2+E3 | q. G2+D3 G2+D3 q G2+D3", bpm: 116, is: [C_SCALE], note: "על הנייר ארבעה רבעים. באוזן שלוש פעימות: ארוכה, ארוכה, קצרה." },
];

export const CHANGE: Example[] = [
  { label: "טיילת", credit: "מודסט מוסורגסקי, ״תמונות בתערוכה״: פתיחת הטיילת", meters: [[5, 4], [6, 4]], sig: -2, s: "q G4 F4 Bb4 e C5 F5 q D5 | e C5 F5 q D5 Bb4 C5 G4 F4", excerpt: true, bpm: 104, is: [{ rule: "scale", tonic: "Bb", scale: "pentatonic" }], note: "חמישה רבעים ואז שישה. המנגינה פוסעת חופשי, והמשקל מתאים את עצמו אליה." },
  { label: "הקו קובע", meters: [[5, 8], [7, 8], [5, 8], [2, 4]], groups: [[3, 2], [2, 2, 3], [3, 2], [2, 2]], sig: 2, s: "e D5 E5 F#5 A5 F#5 | E5 D5 E5 B4 D5 E5 F#5 | D5 E5 F#5 A5 F#5 | h D5", b: "q. D3+A3 q D3+A3 | G2+D3 G2+D3 q. G2+D3 | q. D3+A3 q D3+A3 | h D3+A3", bpm: 108, is: [{ rule: "scale", tonic: "D", scale: "ionian" }], note: "כל תיבה באורך אחר, ולא מרגישים קפיצה. התיבה נגמרת כשהרעיון נגמר." },
];

export const PATTERN: Example[] = [
  { label: "סינקופה", meter: [4, 4], s: "e D5 q E5 G5 E5 e D5 | C5 q D5 E5 D5 e C5 | w B4", b: "q C3+G3 C3+G3 C3+G3 C3+G3 | A2+E3 A2+E3 A2+E3 A2+E3 | w G2+D3", bpm: 96, is: [C_SCALE], note: "המנגינה נכנסת חצי פעימה אחרי האקורדים. הפעימה לא נעלמה, היא רק נמתחה." },
  { label: "שלוש על ארבע", meter: [4, 4], s: "e A4+D5+E5 A4+D5+E5 A4+D5+E5 A4+D5+E5 A4+D5+E5 A4+D5+E5 A4+D5+E5 A4+D5+E5 | A4+D5+E5 A4+D5+E5 A4+D5+E5 A4+D5+E5 A4+D5+E5 A4+D5+E5 A4+D5+E5 A4+D5+E5", accents: [0, 3, 6, 9, 12, 15], bpm: 126, is: [{ rule: "hold", notes: "A D E" }], note: "אקורד אחד, ודגש על כל שמינית שלישית. המשקל הכתוב ממשיך מתחת, והדגשים מטיילים מעליו." },
  { label: "מקצב קבוע", meter: [4, 4], sig: -1, s: "q. D5 e A4 h Bb4 | q. G4 e C5 h A4 | q. E4 e F4 h D4", brackets: [{ from: 0, to: 2, text: "מקצב" }, { from: 3, to: 5, text: "שוב" }, { from: 6, to: 8, text: "שוב" }], bpm: 84, is: [{ rule: "scale", tonic: "D", scale: "aeolian" }], note: "אותו מקצב שלוש פעמים, והצלילים חדשים. קוראים לזה איזוריתמוס." },
  { label: "מנגינה קבועה", meter: [4, 4], s: "q D5 B4 h E5 | e A4 G4 q D5 h B4 | q. E5 e A4 h G4", brackets: [{ from: 0, to: 4, text: "חמישה צלילים" }, { from: 5, to: 9, text: "אותם חמישה" }], bpm: 84, is: [{ rule: "top", notes: "D B E A G D B E A G" }], note: "עכשיו הפוך. הצלילים חוזרים באותו סדר, והמקצב מתחלף. קשה לזהות, וקל להרגיש." },
];

export const HIT: Example[] = [
  { label: "עונה לתוף", meter: [4, 4], s: "h - e - F4+Gb4+B4 - F4+Gb4+B4 | h - q F4+Gb4+B4 -", b: "e C2 C2 - C2 h - | e C2 C2 - C2 h -", accents: [5, 7, 12], bpm: 112, is: [{ rule: "chords", are: ["both"], cols: [5, 7, 12] }], note: "למטה דופק נמוך, ולמעלה אקורד קצר וחריף. הצלילים שלו הם גוון של מכה." },
  { label: "דגש הרמוני", meter: [4, 4], s: "q E4+G4+C5 E4+G4+C5 E4+G4+C5 E4+G4+C5 | E4+G4+C5 F#4+A#4+E5 E4+G4+C5 E4+G4+C5", b: "q C3 C3 C3 C3 | C3 F#2 C3 C3", bpm: 100, mark: [5], is: [{ rule: "chords", are: ["M"], cols: [0, 1, 2, 3, 4, 6, 7] }], note: "אף צליל לא מנוגן חזק יותר. האקורד הזר הוא הדגש." },
];

export const STILL: Example[] = [
  { label: "אקורד אחד", meter: [4, 4], sig: 2, s: "e A4 B4 D5 E5 q F#5 E5 | e D5 E5 B4 A4 h D5", b: "w D3+A3 | w D3+A3", bpm: 88, is: [{ rule: "hold", notes: "D A" }, { rule: "scale", tonic: "D", scale: "pentatonic" }], note: "ההרמוניה עומדת, וכל תשומת הלב עוברת למנגינה." },
  { label: "כל הסולם", meter: [4, 4], sig: 2, s: "h E4+C#5+F#5 D4+A4+E5 | F#4+B4+E5 G4+C#5+F#5 | w E4+A4+D5", b: "h D3+A3 G2+B3 | B2+F#3 A2+E3 | w D3+A3", bpm: 69, is: [{ rule: "all", tonic: "D", scale: "ionian" }], note: "כל צליל של רה מז'ור מותר בכל אקורד. למטה קווינטות ודצימה, למעלה הרבה קוורטות, ואף אקורד לא דוחף הלאה." },
];

const GROW = { meter: [4, 4] as [number, number], s: "h E4+G4+C5 E4+A4+D5 | F4+Bb4+E5 F4+Bb4+E5", b: "h C3 C3 | C3 B2", bpm: 60 };
export const LOUD: Example[] = [
  { label: "יחד עם המתח", ...GROW, dyn: "p mp | f ff", is: [{ rule: "curve", shape: "up" }], note: "ההרמוניה מתהדקת, והעוצמה עולה איתה. הכול דוחף לאותו מקום." },
  { label: "נגד המתח", ...GROW, dyn: "f mf | p pp", is: [{ rule: "curve", shape: "up" }], note: "אותם אקורדים, והעוצמה יורדת. המתח לא נעלם, הוא הופך ללחישה." },
];
export const HUSH: Example[] = [
  { label: "עם שתיקה", meter: [4, 4], s: "q E4+G4+B4 F#4+A4+C#5 G4+B4+D5 - | w A4+C5+E5+G5", b: "q E3 D3 C3 - | w F2+C3", dyn: "mf . f . | ff", bpm: 72, is: [{ rule: "chords", are: ["ninth"], cols: [4] }], note: "רבע אחד של שקט, והאקורד שאחריו נשמע גדול פי שניים." },
  { label: "בלי שתיקה", meter: [4, 4], s: "q E4+G4+B4 F#4+A4+C#5 h G4+B4+D5 | w A4+C5+E5+G5", b: "q E3 D3 h C3 | w F2+C3", dyn: "mf . f | ff", bpm: 72, is: [{ rule: "chords", are: ["ninth"], cols: [3] }], note: "אותם אקורדים ברצף. יפה, ופחות דרמטי." },
];
