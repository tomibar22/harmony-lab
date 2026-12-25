import type { Chord, Example } from "../lesson";

export const SAME: Example[] = [
  { label: "נקי", meter: [4, 4], s: "h C5 C5 | B4 C5", a: "h E4+G4 F4+A4 | D4+G4 E4+G4", b: "h C3 F2 | G2 C3", bpm: 63, is: [{ rule: "chords", are: ["M"] }, { rule: "rootline", notes: "C F G C" }], note: "דו, פה, סול, דו." },
  { label: "עם אורחים", meter: [4, 4], s: "h D5 D5 | B4 D5", a: "h E4+G4 F4+A4+C5 | D4+G4+A4 E4+G4+A4", b: "h C3 F2 | G2 C3", bpm: 63, is: [{ rule: "kinds", are: ["add2", "add6", "add2", "add62"] }, { rule: "bass", notes: "C F G C" }], note: "אותם אקורדים, אותם תפקידים. כל אחד קיבל צליל או שניים, והפינות התעגלו." },
];

export const EDGES: Chord[] = [
  { label: "2", notes: "C3 G3 C4 D4 E4", note: "רה נדחק בין דו למי, טון מכל צד. מתון." },
  { label: "6", notes: "C3 G3 C4 E4 A4", note: "לה במרחק טון מסול. מתון, ורך יותר." },
  { label: "4", notes: "C3 G3 C4 E4 F4", note: "פה במרחק חצי טון ממי. עכשיו יש חיכוך." },
  { label: "מוגבהת", notes: "C3 G3 C4 E4 F#4", note: "פה♯ יוצר טריטון עם דו וחצי טון עם סול. זוהר וחריף יחד." },
  { label: "שתי טרצות", notes: "C3 G3 Eb4 E4", note: "מי ומי♭ באותו אקורד: מז'ור ומינור בבת אחת." },
];

export const TWICE: Example[] = [
  { label: "דו עם סקסטה", meter: [4, 4], s: "w B4 | w A4", a: "w D4+F4 | w E4+G4", b: "w G2 | w C3", bpm: 72, is: [{ rule: "kinds", are: ["7", "add6"] }, { rule: "close", notes: "C E G A", bass: "C" }], note: "הבס יורד קווינטה אל דו. לה הוא קישוט על משולש דו." },
  { label: "לה עם ספטימה", meter: [4, 4], s: "w B4 | w C5", a: "w D4+G#4 | w E4+G4", b: "w E3 | w A2", bpm: 72, is: [{ rule: "kinds", are: ["7", "m7"] }, { rule: "close", notes: "A C E G", bass: "A" }], note: "אותם ארבעה צלילים, והפעם הבס הולך אל לה. סול הוא הספטימה." },
];

export const PLACE: Example[] = [
  { label: "בפנים", meter: [4, 4], s: "h G4 A4 | B4 C5", a: "h C4+D4+E4 C4+F4+G4 | D4+G4+A4 E4+G4", b: "h C3 F2 | G2 C3", bpm: 66, is: [{ rule: "kinds", are: ["add2", "add2", "add2", "M"] }], note: "האורח מתחבא בין צלילי המשולש. הבס הוא השורש." },
  { label: "בבס", meter: [4, 4], s: "h G4 A4 | B4 C5", a: "h C4+E4 C4+F4 | D4+G4 E4+G4", b: "h D3 G2 | A2 C3", bpm: 66, is: [{ rule: "kinds", are: ["added", "added", "added", "M"] }, { rule: "without", tension: ["sharp"] }], note: "אותם משולשים צפופים למעלה, והצליל הזר לבדו למטה. עכשיו הוא קו בס עצמאי, והאקורדים מרחפים מעליו." },
];

export const TUNE: Example[] = [
  { label: "ארבע תיבות", meter: [3, 4], s: "q E5 D5 C5 | h G4 q A4 | q B4 A4 E5 | h. D5", a: "h. E4+G4 | C4+F4 | D4+G4 | E4+G4", b: "h. C3 | F2 | G2 | C3", bpm: 84, is: [{ rule: "scale", tonic: "C", scale: "ionian" }, { rule: "close", notes: "C E G D", bass: "C" }], note: "המנגינה עומדת לעתים קרובות על צליל שלא שייך למשולש, ואף אחד לא דורש ממנה לזוז. גם הסוף נשאר על רה." },
];

export const RUB: Example[] = [
  { label: "רך", meter: [2, 4], s: "e E4+G4+A4 E4+G4+A4 q G4+B4+D5 | e E4+G4+A4 E4+G4+A4 q D4+F#4+B4", b: "q C3+G3 G2+D3 | C3+G3 B2+F#3", bpm: 92, is: [{ rule: "without", tension: ["sharp"], cols: [0, 1, 3, 4] }], note: "דו עם סקסטה, ומשולשים נקיים ביניהם. רך וקופצני." },
  { label: "מחודד", meter: [2, 4], s: "e E4+F#4+G4 E4+F#4+G4 q B3+C#4+D4 | e E4+F#4+G4 E4+F#4+G4 q D4+E#4+F#4", b: "q C3+G3 G2+D3 | C3+G3 B2+F#3", bpm: 92, is: [{ rule: "chords", are: ["both"] }], note: "אותו מקצב, ועכשיו קוורטה מוגבהת, חצי טון מתחת לקווינטה. האקורד הופך כמעט לכלי הקשה." },
];
