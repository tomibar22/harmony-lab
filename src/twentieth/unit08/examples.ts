import type { Chord, Example } from "../lesson";

export const TURNED: Chord[] = [
  { label: "קוורטות", notes: "C3 F3 Bb3", note: "דו, פה, סי♭. שתי קוורטות זכות." },
  { label: "דו למעלה", notes: "F3 Bb3 C4", note: "עכשיו זה נשמע כמו משולש פה שהטרצה שלו מחכה." },
  { label: "גם פה למעלה", notes: "Bb3 C4 F4", note: "סקונדה וקוורטה. אף מצב לא יציב יותר מהאחרים." },
  { label: "קווינטות", notes: "Bb2 F3 C4", note: "אותם שלושה צלילים, מסודרים בקווינטות. רחב, פתוח ויציב." },
];

export const LEAD: Example[] = [
  { label: "זכה ומוגדלת", meter: [4, 4], s: "w B4 | w C5", a: "w F4 | w F4", b: "w C4 | w G3", bpm: 84, is: [{ rule: "kinds", are: ["PA", "PP"] }], note: "הצליל העליון של הטריטון, סי, עולה חצי טון. נשארנו בקוורטות, בלי המתח." },
  { label: "מוגדלת וזכה", meter: [4, 4], s: "w B4 | w C5", a: "w F#4 | w G4", b: "w C4 | w D4", bpm: 84, is: [{ rule: "kinds", are: ["AP", "PP"] }], note: "כאן הצליל העליון של הטריטון נמצא באמצע: פה♯ עולה לסול, והשאר עולים איתו." },
  { label: "אל משולש", meter: [4, 4], s: "w B4 | w C5", a: "w F4 | w E4", b: "w C4 | w C4", bpm: 84, is: [{ rule: "chords", are: ["PA"], cols: [0] }, { rule: "tell", tonic: "C", scale: "ionian", times: 1 }], note: "סי עולה, פה יורד, ופתאום אנחנו בעולם הטרצות." },
];

export const WALK: Example[] = [
  { label: "בסולם", meter: [4, 4], s: "q G4 A4 h C5 | q B4 G4 h A4 | w G4", b: "q A3+D4 B3+E4 h D4+G4 | q C4+F4 A3+D4 h B3+E4 | w A3+D4", bpm: 76, is: [{ rule: "planing", tonic: "D", scale: "dorian" }, { rule: "chords", are: ["fourths"] }], note: "רה דורי. הקוורטות נשארות בסולם, ולכן אחת מהן יוצאת מוגדלת." },
  { label: "בדיוק", meter: [4, 4], s: "q G4 A4 h C5 | q Bb4 G4 h F4 | w G4", b: "q A3+D4 B3+E4 h D4+G4 | q C4+F4 A3+D4 h G3+C4 | w A3+D4", bpm: 76, is: [{ rule: "chords", are: ["PP"] }, { rule: "parallel" }], note: "אותו אקורד בדיוק, מוזז. צלילים יוצאים מהסולם, והצבע לא משתנה לרגע." },
  { label: "בס נגדי", meter: [4, 4], s: "h G4 A4 | C5 D5 | w E5", a: "h A3+D4 B3+E4 | D4+G4 E4+A4 | w F#4+B4", b: "h G3 E3 | D3 C3 | w A2", bpm: 76, is: [{ rule: "contrary" }], note: "הערימה עולה, הבס יורד. המרחב ביניהם נפתח, וכל אקורד מקבל רצפה אחרת." },
];

export const GUESTS: Example[] = [
  { label: "תלוי ונפתר", meter: [4, 4], s: "h Bb4 A4 | F4 F4 | w F4", a: "h F4 F4 | C4 D4 | w A3+C4", b: "h C3 D3 | G3 Bb2 | w F2", bpm: 66, is: [{ rule: "kinds", are: ["PP", "m", "PP", "M", "M"] }, { rule: "close", notes: "F A C", bass: "F" }], note: "קוורטות ומשולשים לסירוגין. כל ערימה נשמעת כמו צליל שמחכה להפוך לטרצה." },
  { label: "קדנצה", meter: [4, 4], s: "h G4 F4 | w E4", a: "h C4+D4 C4+D4 | w G3+C4", b: "h A2 G2 | w C3", bpm: 60, is: [{ rule: "kinds", are: ["P4", "P4", "M"] }, { rule: "close", notes: "C E G", bass: "C" }], note: "במקום דומיננטה, שתי ערימות הפוכות של ארבעה צלילים. הבס צועד הביתה, והטרצה מופיעה רק בסוף." },
  { label: "טרצה למעלה", meter: [4, 4], s: "h D4+G4+B4 C4+F4+A4 | D4+G4+B4 Eb4+Ab4+C5 | w D4+G4+B4", b: "h E3+A3 D3+G3 | E3+A3 F3+Bb3 | w E3+A3", bpm: 72, is: [{ rule: "chords", are: ["P4"] }, { rule: "parallel" }], note: "שלוש קוורטות, ומעליהן טרצה. סידור אהוב על פסנתרני ג'אז: פתוח למטה, חם למעלה." },
];

export const PILES: Chord[] = [
  { label: "ארבעה", notes: "E3 A3 D4 G4", note: "עדיין שום דיסוננס חריף. כמו מיתרים פתוחים של גיטרה." },
  { label: "חמישה", notes: "E3 A3 D4 G4 C5", note: "סולם פנטטוני שלם, פרוש בקוורטות. ועדיין רגוע." },
  { label: "שישה", notes: "E3 A3 D4 G4 C5 F5", note: "פה נמצא חצי טון ממי שלמטה. מכאן והלאה הערימה חריפה." },
  { label: "סקריאבין", notes: "C3 F#3 Bb3 E4 A4 D5", note: "האקורד של פרומתאוס, 1910. קוורטות מכל הגדלים: מוגדלת, מוקטנת, מוגדלת, ושתי זכות." },
];

export const ALL: Example[] = [
  { label: "שנים־עשר", meter: [4, 4], s: "h - e - Db4 Gb4 B4 | e E5 A5 D6 G6 h -", b: "e C2 F2 Bb2 Eb3 Ab3 - q - | w -", bpm: 96, is: [{ rule: "once", cols: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11] }], note: "אחת־עשרה קוורטות זכות עוברות בכל הצלילים. מעגל הקווינטות, הפעם כאקורד אחד." },
];
