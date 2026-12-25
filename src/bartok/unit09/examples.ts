import type { Example } from "../lesson";

const penta = (tonic: string) => [{ rule: "scale" as const, tonic, scale: "minorPentatonic" as const, voices: ["s" as const] }];

export const FIVE: Example[] = [
  { label: "הסולם", meter: [4, 4], s: "q A4 C5 D5 E5 | G5 A5 h E5", bpm: 100, is: penta("A"), note: "לה, דו, רה, מי, סול. אין חצאי טונים, ולכן כמעט כל סדר של הצלילים נשמע כמו מנגינה." },
  { label: "הגרעין", meter: [4, 4], s: "q C5 A4 G4 A4 | C5 G4 h A4", bpm: 100, is: [{ rule: "moves", semis: [2, 3, 5] }], note: "שלושה צלילים בלבד: סול, לה, דו. המרחקים ביניהם הם 2, 3 וביחד 5. אלה בדיוק הלבנים מיחידה 7." },
  { label: "עם 8", meter: [4, 4], s: "q E4 C5 A4 G4 | E4 G4 h A4", bpm: 100, is: [{ rule: "moves", semis: [2, 3, 5, 8] }], note: "ממי עד דו יש 8. כל ארבעת התאים כבר נמצאים בתוך סולם של חמישה צלילים." },
];

export const DOWN: Example[] = [
  { label: "משפט אחד", meter: [2, 4], s: "e A5 G5 E5 G5 | A5 G5 q E5 | e D5 E5 G5 E5 | q D5 E5", b: "h A2+E3 | A2+E3 | G2+D3 | A2+E3", bpm: 96, is: penta("A"), note: "מנגינה בסגנון ישן: מתחילים גבוה ויורדים." },
  { label: "וקווינטה למטה", meter: [2, 4], s: "e A5 G5 E5 G5 | A5 G5 q E5 | e D5 E5 G5 E5 | q D5 E5 | e D5 C5 A4 C5 | D5 C5 q A4 | e G4 A4 C5 A4 | q G4 A4", b: "h A2+E3 | A2+E3 | G2+D3 | A2+E3 | D3+A3 | D3+A3 | C3+G3 | A2+E3", bpm: 96, is: penta("A"), note: "עכשיו אותו משפט שוב, קווינטה למטה. שני החצאים שייכים לאותם חמישה צלילים. כך בנויים הרבה שירי עם הונגריים שברטוק אסף." },
];

export const TWO: Example[] = [
  { label: "לבן", meter: [4, 4], s: "q A4 C5 D5 C5 | A4 G4 h A4", bpm: 100, is: penta("A"), note: "פנטטוני על לה: רק קלידים לבנים." },
  { label: "שחור", meter: [4, 4], s: "q D#5 F#5 G#5 F#5 | D#5 C#5 h D#5", bpm: 100, is: penta("D#"), note: "אותה מנגינה על רה♯, הקוטב הנגדי: רק קלידים שחורים. אין אף צליל משותף." },
  { label: "ביחד", meter: [4, 4], s: "q D#5 F#5 G#5 F#5 | D#5 C#5 h D#5", b: "q A3 C4 D4 C4 | A3 G3 h A3", bpm: 88, note: "כל יד מנגנת שיר פשוט של ארבעה צלילים, ואף צליל לא משותף לשתיהן. הכרומטיות של ברטוק נולדת לא פעם משתי מנגינות כאלה." },
];

export const HARMONY: Example[] = [
  { label: "בקוורטות", meter: [4, 4], s: "q A4+D5 C5+F5 D5+G5 C5+F5 | A4+D5 G4+C5 h A4+D5", bpm: 92, is: [{ rule: "apart", semis: 5 }], note: "הקול השני בקוורטה. הליווי באותה שפה של המנגינה." },
  { label: "מז'ור־מינור", meter: [4, 4], s: "q C5 E5 D5 C5 | A4 G4 h A4", a: "w C#4+E4+A4 | C#4+E4+A4", b: "w A2+E3 | A2+E3", bpm: 92, is: [{ rule: "kinds", are: ["majmin"], cols: [0] }], note: "המנגינה עם דו, והליווי עם דו♯. האקורד מיחידה 8 נולד מעצמו." },
  { label: "עוגב", meter: [4, 4], s: "q A4 C5 D5 E5 | D5 C5 h A4", b: "w A2+E3+G3+D4 | A2+E3+G3+D4", bpm: 92, is: [{ rule: "scale", tonic: "A", scale: "minorPentatonic" }], note: "כל המנגינה נחה על אקורד אחד מצלילי הסולם. הוא לא זז, והיא חופשית." },
];
