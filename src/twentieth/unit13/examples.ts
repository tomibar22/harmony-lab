import type { Example } from "../lesson";

export const LOOP: Example[] = [
  { label: "שני אקורדים", meter: [4, 4], s: "h E4+G4+C5 Eb4+G4+Bb4 | E4+G4+C5 Eb4+G4+Bb4 | w E4+G4+C5", b: "h C3 Eb3 | C3 Eb3 | w C3", bpm: 66, is: [{ rule: "roots", cycle: ["thirds"] }, { rule: "hold", notes: "G" }], note: "דו ומי♭ מתחלפים, וסול נשאר. אין לאן ללכת, וזה בדיוק העניין. כך נבנית אווירה." },
  { label: "שלושה", meter: [4, 4], s: "h F#4+A4+D5 E4+G4+C5 | w D4+G4+B4 | h F#4+A4+D5 E4+G4+C5 | w D4+G4+B4", b: "h D3 C3 | w G2 | h D3 C3 | w G2", bpm: 88, is: [{ rule: "chords", are: ["M"] }, { rule: "rootline", notes: "D C G D C G" }], note: "רה, דו, סול, ושוב. הרבה שירים עומדים על לולאה כזאת." },
];

export const TURN: Example[] = [
  { label: "הלוך", meter: [4, 4], s: "h C4+E4+A4 D4+F4+A4 | C4+F4+A4 D4+F4+Bb4 | w E4+G4+C5", b: "h A2 D3 | F2 Bb2 | w C3", bpm: 72, is: [{ rule: "rootline", notes: "A D F Bb C" }], note: "לה, רה, פה, סי♭, דו. דרך עם שתי קווינטות, ועם נחיתה בצעד." },
  { label: "וחזור", meter: [4, 4], s: "h E4+G4+C5 D4+F4+Bb4 | C4+F4+A4 D4+F4+A4 | w C4+E4+A4", b: "h C3 Bb2 | F2 D3 | w A2", bpm: 72, is: [{ rule: "rootline", notes: "C Bb F D A" }], note: "אותם אקורדים מהסוף להתחלה. המשפט חדש, והחומר מוכר." },
  { label: "הפתעה", meter: [4, 4], s: "h F4+A4+D5 F4+B4+D5 | w G4+Bb4+Eb5", b: "h D3 G2 | w Eb3", bpm: 72, is: [{ rule: "rootline", notes: "D G Eb" }], note: "רה מינור וסול מכינים את דו. במקומו מגיע מי♭, והמשפט נפתח במקום להיסגר." },
  { label: "השמטה", meter: [4, 4], s: "q B3+E4+G4 C4+E4+A4 D4+F4+A4 D4+G4+B4 | w E4+G4+C5 | q E4+G4+B4 E4+A4+C5 h D4+G4+B4 | w E4+G4+C5", b: "q E3 A2 D3 G2 | w C3 | q E3 A2 h G2 | w C3", bpm: 84, is: [{ rule: "rootline", notes: "E A D G C E A G C" }], note: "בפעם הראשונה השרשרת שלמה. בשנייה רה מינור נעלם, והאוזן משלימה אותו לבד." },
];

export const LEAD: Example[] = [
  { label: "חלק", meter: [4, 4], s: "h C4+E4+G4 C4+Eb4+Ab4 | C4+F4+Ab4 B3+D4+G4 | w C4+E4+G4", b: "h C3 Ab2 | F2 G2 | w C3", bpm: 66, is: [{ rule: "chords", are: ["Mm"] }], note: "כל קול זז כמה שפחות. ההרמוניה עוברת בשקט, כמעט בלי להתבלט." },
  { label: "נפתח", meter: [4, 4], s: "h C4+E4+G4 Eb4+Ab4+C5 | Ab4+C5+F5 G4+B4+D5 | w G4+C5+E5", b: "h C3 Ab2 | F2 G2 | w C2", bpm: 66, is: [{ rule: "chords", are: ["Mm"] }, { rule: "contrary" }], note: "אותם שורשים. הצלילים המשותפים עולים אוקטבה, הבס יורד, והמשפט מקבל שיא." },
  { label: "קצוות", meter: [4, 4], s: "h E4+G4+C5 G4+B4+D5 | A4+C#5+E5 B4+D5+F#5 | w C5+E5+G5", b: "h C3 B2 | A2 G2 | w F2", bpm: 66, is: [{ rule: "contrary" }], note: "הסולם שלמעלה והסולם שלמטה מתרחקים. מה שביניהם נשמע הגיוני, גם כשהשורשים לא קשורים." },
  { label: "חצאי טונים", meter: [4, 4], s: "h Bb4 B4 | C5 C#5 | w D5", a: "h F4 F#4 | F4 F#4 | w G4", t: "h C#4 C4 | C#4 C4 | w B3", b: "h A2 G#2 | A2 G#2 | w G2", bpm: 60, is: [{ rule: "leap", max: 1 }, { rule: "close", notes: "G B D", bass: "G" }], note: "כל קול זז רק בחצי טון. לאקורדים שבאמצע קשה לתת שם, והכיוון ברור לגמרי." },
];

export const CONTEXT: Example[] = [
  { label: "בסביבה רגועה", meter: [4, 4], s: "h F4+A4+C5 D4+G4+B4 | E4+G4+B4 F4+A4+C5 | w E4+G4+C5", b: "h F2 G2 | C3 F2 | w C3", bpm: 66, mark: [2], is: [{ rule: "kinds", are: ["calm", "calm", "sharp", "calm", "calm"] }], note: "הספטאקורד הגדול שבאמצע הוא הרגע המתוח ביותר. הוא רוצה להמשיך." },
  { label: "בסביבה חריפה", meter: [4, 4], s: "h E4+F4+B4 Eb4+E4+A4 | D4+Eb4+Ab4 E4+F4+B4 | w E4+G4+B4", b: "h C3 B2 | Bb2 G2 | w C3", bpm: 66, mark: [4], is: [{ rule: "kinds", are: ["both", "both", "both", "both", "sharp"] }], note: "אותו ספטאקורד בדיוק. אחרי ארבעה אקורדים קשים ממנו, הוא נשמע כמו מנוחה." },
  { label: "הבית חריף", meter: [4, 4], s: "h B3+E4 E4+G4+C5 | D4+F#4+A4 F4+Bb4+D5 | w B3+E4", b: "h C3+F#3 C3 | D3 Bb2 | w C3+F#3", bpm: 66, mark: [0, 4], is: [{ rule: "kinds", are: ["both", "M", "M", "M", "both"] }], note: "כאן מתחילים ומסיימים באקורד חריף. המשולשים שבדרך נשמעים כמו סטייה, והם אלה שחסרי מנוחה." },
];

export const WAYS: Example[] = [
  { label: "לצעד הקרוב", meter: [4, 4], s: "h B4 C5", a: "h E4+G4 E4+G4", b: "h C3 C3", bpm: 60, mark: [1], is: [{ rule: "kinds", are: ["M7", "M"] }], note: "סי נמצא חצי טון מדו, והולך לשם. זו הדרך החלקה ביותר." },
  { label: "לצד השני", meter: [4, 4], s: "h B4 A4", a: "h E4+G4 C4+E4", b: "h C3 A2", bpm: 60, mark: [1], is: [{ rule: "kinds", are: ["M7", "m"] }], note: "סי יורד ללה, נגד הנטייה שלו. האקורד מתחלף כדי לקבל אותו." },
  { label: "נשאר", meter: [4, 4], s: "h B4 B4", a: "h E4+G4 D4+G4", b: "h C3 G2", bpm: 60, mark: [1], is: [{ rule: "kinds", are: ["M7", "M"] }], note: "הצליל לא זז בכלל. ההרמוניה זזה תחתיו, והוא נעשה קונסוננס." },
  { label: "קופץ", meter: [4, 4], s: "h B4 G4", a: "h E4+G4 C4+E4", b: "h C3 C3", bpm: 60, mark: [1], is: [{ rule: "kinds", are: ["M7", "M"] }], note: "סי קופץ לצליל אחר של אותו אקורד. המתח מתאדה." },
  { label: "קול אחר", meter: [4, 4], s: "h B4 E5", a: "h E4+G4 G4+C5", b: "h C3 C3", bpm: 60, mark: [1], is: [{ rule: "kinds", are: ["M7", "M"] }], note: "דו מגיע, אבל בקול אחר. הקול העליון קופץ מעליו, וזה מרים את המשפט." },
];
