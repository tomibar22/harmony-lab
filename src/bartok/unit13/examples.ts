import type { Example } from "../lesson";

const pair = (semis: number[]) => [{ rule: "stack" as const, semis, cols: [4] }];

export const PAIRS: Example[] = [
  { label: "2 ו־10", meter: [4, 4], s: "h D4 E4 | E4 D5 | w D4+E4+D5", bpm: 92, is: pair([2, 10]), note: "טון, ועוד ספטימה קטנה." },
  { label: "3 ו־9", meter: [4, 4], s: "h D4 F4 | F4 D5 | w D4+F4+D5", bpm: 92, is: pair([3, 9]), note: "טרצה קטנה, ועוד סקסטה גדולה." },
  { label: "5 ו־7", meter: [4, 4], s: "h D4 G4 | G4 D5 | w D4+G4+D5", bpm: 92, is: pair([5, 7]), note: "קוורטה וקווינטה. הזוג המפורסם ביותר." },
  { label: "8 ו־4", meter: [4, 4], s: "h D4 Bb4 | Bb4 D5 | w D4+Bb4+D5", bpm: 92, is: pair([8, 4]), note: "סקסטה קטנה, ועוד טרצה גדולה." },
];

export const DOUBLE: Example[] = [
  { label: "ב־3", meter: [4, 4], s: "q G4+Bb4 A4+C5 B4+D5 A4+C5 | F#4+A4 E4+G4 h G4+Bb4", bpm: 88, is: [{ rule: "apart", semis: 3 }], note: "תא מהעולם הכרומטי. צפוף ומסתורי." },
  { label: "ב־9", meter: [4, 4], s: "q G4+E5 A4+F#5 B4+G#5 A4+F#5 | F#4+D#5 E4+C#5 h G4+E5", bpm: 88, is: [{ rule: "apart", semis: 9 }], note: "אותה מנגינה, והקול השני במרחק המשלים. עכשיו זה זוהר." },
  { label: "ב־8", meter: [4, 4], s: "q G4+Eb5 A4+F5 B4+G5 A4+F5 | F#4+D5 E4+C5 h G4+Eb5", bpm: 88, is: [{ rule: "apart", semis: 8 }], note: "סקסטות קטנות, שוב הצד הכהה." },
  { label: "ב־4", meter: [4, 4], s: "q G4+B4 A4+C#5 B4+D#5 A4+C#5 | F#4+A#4 E4+G#4 h G4+B4", bpm: 88, is: [{ rule: "apart", semis: 4 }], note: "והמשלים שלהן: טרצות גדולות, בהיר ופשוט." },
];

export const CANTATA: Example[] = [
  { label: "הכהה", meter: [4, 4], s: "q D4 E4 F4 G4 | Ab4 Bb4 C5 D5", bpm: 92, is: [{ rule: "scale", tonic: "Bb", scale: "overtone" }], note: "רה, מי, פה, סול, לה♭, סי♭, דו. בסולם הזה נפתחת הקנטטה פרופאנה (1930), על תשעה אחים שיוצאים לצוד ביער והופכים לצבאים." },
  { label: "הבהיר", meter: [4, 4], s: "q D4 E4 F#4 G#4 | A4 B4 C5 D5", bpm: 92, is: [{ rule: "scale", tonic: "D", scale: "overtone" }], note: "ובסולם הזה, האקוסטי, היא מסתיימת. האחים נשארים ביער, ושותים רק ממעיין צלול." },
  { label: "זה מול זה", meter: [4, 4], s: "q D4 E4 F#4 G#4 | A4 B4 C5 D5", b: "q D4 C4 Bb3 Ab3 | G3 F3 E3 D3", bpm: 84, is: [{ rule: "mirror", axis: "D4" }], note: "כשמנגנים אותם יחד, אחד למעלה ואחד למטה, רואים שהם תמונת ראי מדויקת." },
];

export const SONG: Example[] = [
  { label: "בהיר", meter: [4, 4], s: "q D5 F#5 A5 F#5 | G#5 E5 h D5", bpm: 92, is: [{ rule: "scale", tonic: "D", scale: "overtone" }], note: "משפט קצר בסולם האקוסטי על רה." },
  { label: "כהה", meter: [4, 4], s: "q D5 Bb4 G4 Bb4 | Ab4 C5 h D5", bpm: 92, is: [{ rule: "scale", tonic: "Bb", scale: "overtone" }], note: "כל צעד למעלה הפך לצעד למטה, באותו גודל. הטרצה הגדולה נשארה, והאופי התחלף." },
  { label: "יחד", meter: [4, 4], s: "q D5 F#5 A5 F#5 | G#5 E5 h D5", b: "q D5 Bb4 G4 Bb4 | Ab4 C5 h D5", clefs: ["treble", "treble"], bpm: 80, is: [{ rule: "mirror", axis: "D5" }], note: "שני הקולות מתחילים יחד, מתרחקים, ונפגשים שוב." },
];
