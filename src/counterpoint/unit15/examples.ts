import type { Example, Story } from "../lesson";

const light = { starts: false, ends: false, light: true } as const;
const wild = { ...light, chromatic: true } as const;
const C = ["דו", "major"] as Example["key"];
const Cm = ["דו", "minor"] as Example["key"];
const Am = ["לה", "minor"] as Example["key"];
const OWN = "קטע מקורי";

const LOWER = ["x C4w | D4w | E4w | G4w | E4w", "x C3w | B2w | A2w | G2w | C3w"];
const BARE = { key: C, ...light, label: "השלד", voices: ["1 E5 D5 C5 B4 C5", "1 C4 D4 E4 G4 E4", "cf C3 B2 A2 G2 C3"] };
const CH = "CEG GBD ACE GBD CEG";

export const FREER: Story[] = [
  {
    label: "השהיה", credit: OWN, chords: CH, music: { key: C, voices: ["x E5w~ | E5h D5h~ | D5h C5h~ | C5h B4h | C5w", ...LOWER] },
    note: "את זה אתם מכירים: הצליל מוכן בתיבה הקודמת, נשאר, ונפתר בצעד למטה.",
    steps: [{ ...BARE, note: "מי, רה, דו, סי, דו. כל ארבעת הקטעים בנויים על השלד הזה." }],
  },
  {
    label: "אפוג'טורה", credit: OWN, chords: CH, music: { key: C, voices: ["x F5q. E5e E5q G5q | E5q. D5e D5q G5q | D5q. C5e C5q E5q | C5q D5e C5e B4h | C5w", ...LOWER] },
    note: "הדיסוננס מגיע על הפעמה החזקה בלי הכנה. הפתרון נשאר אותו דבר: צעד למטה.",
    steps: [{ ...BARE, note: "אותו שלד. ויתרנו על ההכנה, לא על הפתרון." }],
  },
  {
    label: "שכן חסר", credit: OWN, music: { key: C, voices: ["x E5h. F5q | D5h. E5q | C5h. D5q | B4h. D5q | C5w", ...LOWER] },
    note: "צעד החוצה, ואז קפיצה במקום לחזור. שומעים את השכן, אבל הסוף שלו נחתך.",
    steps: [{ ...BARE, note: "השכן נמצא רק בפעמה האחרונה, ולכן השלד לא מרגיש אותו." }],
  },
  {
    label: "אנטיציפציה", credit: OWN, music: { key: C, voices: ["x E5h. D5q | D5h. C5q | C5h. B4q | B4h. C5q | C5w", ...LOWER] },
    note: "הצליל של התיבה הבאה מגיע רגע מוקדם מדי. הפוך מהשהיה, שבה הוא מאחר.",
    steps: [{ ...BARE, note: "אותם צלילים בדיוק. רק הזמן זז." }],
  },
];

export const CUT: Example[] = [
  { label: "המהלך המלא", key: C, ...light, voices: ["2 G5 F5 | E5", "1 B4 C5", "cf G3 C4"], mark: [[0, 0], [0, 1], [0, 2]], tags: [[2, "עובר"]], note: "סול, פה, מי. פה הוא צליל עובר רגיל בין שני אקורדים." },
  { label: "בלי ההתחלה", key: C, ...light, allow: ["dissonance"], voices: ["1 F5 E5", "1 B4 C5", "cf G3 C4"], mark: [[0, 0], [0, 1]], note: "הסול נעלם, ופה קיבל את כל התיבה. ככה נולד אקורד הספטימה." },
  { label: "בלי ההתחלה, אבל מוכן", key: C, ...light, allow: ["dissonance"], voices: ["1 F5 F5 E5", "1 C5 B4 C5", "cf F3 G3 C4"], mark: [[0, 0], [0, 1], [0, 2]], note: "אם פה כבר נשמע לפני כן, הוא נשמע כמו השהיה." },
];

export const PASSING: Example[] = [
  { label: "בסולם", key: C, ...light, voices: ["1 G4 A4 B4 C5", "cf E4 F4 D4 C4"], note: "סול, לה, סי, דו. בין השלושה הראשונים יש טונים שלמים." },
  { label: "עולה בחצאי טונים", key: C, ...wild, voices: ["5 G4h G#4 | A4 A#4 | B4w | C5w", "cf E4 F4 D4 C4"], mark: [[0, 1], [0, 3]], note: "בכל טון שלם יש מקום לעוד צליל. דיאז מושך למעלה, אל הצליל הבא." },
  { label: "יורד בחצאי טונים", key: C, ...wild, voices: ["2 E5 Eb5 | D5 Db5 | C5", "cf C4 B3 A3"], mark: [[0, 1], [0, 3]], note: "בירידה כותבים במולים, כי במול מושך למטה." },
];

export const LEADING: Story[] = [
  {
    label: "בס עולה", credit: OWN, chords: "CEG ACE DFA BDF EGB CEG FAC GBD CEG CEG",
    music: { key: C, voices: ["x G4q C5e B4e A4q. G4e | A4q D5e C5e B4q. A4e | B4q E5e D5e C5q. D5e | C5h B4h | C5w", "x E4h E4h | F4h F#4h | G4h G4h | A4h G4h | E4w", "x C3h C#3h | D3h D#3h | E3h E3h | F3h G3h | C3w"] },
    note: "הבס עולה מדו לפה. דו♯ ורה♯ הם לא חלק מהסולם, ובכל זאת הם נשמעים טבעיים.",
    steps: [
      { label: "אקורדים", key: C, ...wild, voices: ["4 G4 A4 | A4 B4 | B4 C5 | C5 B4 | C5", "2 E4 E4 | F4 F#4 | G4 G4 | A4 G4 | E4", "2 C3 C#3 | D3 D#3 | E3 E3 | F3 G3 | C3"], tags: [[2, "מוביל לרה"], [6, "מוביל למי"]], note: "על כל צליל כרומטי בבס נבנה סקסט־אקורד. כל אחד מהם מוביל חצי טון אל האקורד הבא, כמו צליל מוביל אל טוניקה." },
      { label: "בלי הכרומטיקה", key: C, ...light, loose: true, voices: ["4 G4 A4 | A4 B4 | B4 C5 | C5 B4 | C5", "5 E4w F4w G4w A4h G4h E4w", "5 C3w D3w E3w F3h G3h C3w"], note: "אותו מהלך בסולם: ⁦5–6⁩ מעל בס שעולה בצעדים. הכרומטיקה רק חידדה אותו." },
    ],
  },
];

export const SIXTH: Example[] = [
  { label: "בסולם", key: Cm, ...light, voices: ["1 F4 G4", "1 C4 B3", "cf Ab2 G2"], mark: [[0, 0], [0, 1], [2, 0], [2, 1]], note: "שני הקולות החיצוניים נפתחים מסקסטה אל אוקטבה על סול." },
  { label: "עם צליל עובר", key: Cm, ...wild, voices: ["2 F4 F#4 | G4", "1 C4 B3", "cf Ab2 G2"], mark: [[0, 1], [2, 0]], note: "פה♯ נכנס בדרך מפה לסול. עכשיו גם למעלה וגם למטה מרחק של חצי טון." },
  { label: "בלי ההתחלה", key: Cm, ...wild, allow: ["dissonance"], voices: ["1 F#4 G4", "1 C4 B3", "cf Ab2 G2"], mark: [[0, 0], [2, 0]], note: "הפה נחתך, ונשאר אקורד עם סקסטה מוגדלת. אותו קיצור שיצר את הספטימה." },
];

export const LAMENT: Story[] = [
  {
    label: "קינה", credit: OWN, chords: "ACE EG#B GBD DF#A FAC EG#B ACE",
    music: { key: Am, meter: [3, 4], voices: ["x C5q B4q C5q | B4q A4q B4q | B4q. C5e B4q | A4q B4e A4e F#4q | A4q B4e A4e F4q | G#4q A4q B4q | A4h.", "x E4h. | E4h. | D4h. | D4h. | A3h. | B3h. | C4h.", "x A3h. | G#3h. | G3h. | F#3h. | F3h. | E3h. | A2h."] },
    note: "הבס יורד מלה למי בחצאי טונים. זאת נוסחה ישנה מאוד לשירי צער.",
    steps: [
      { label: "אקורד לתיבה", key: Am, ...wild, voices: ["1 C5 B4 B4 A4 A4 G#4 A4", "1 E4 E4 D4 D4 A3 B3 C4", "cf A3 G#3 G3 F#3 F3 E3 A2"], note: "חמש תיבות של ירידה עד הגעה למי." },
      { label: "בלי הכרומטיקה", key: Am, ...light, loose: true, voices: ["1 C5 B4 A4 G#4 A4", "1 C4 D4 D4 E4 E4", "cf A3 G3 F3 E3 A2"], note: "אותה דרך בשלוש תיבות. הכרומטיקה לא שינתה את היעד, היא עיכבה את ההגעה." },
    ],
  },
];

export const COLOUR: Example[] = [
  { label: "מז׳ור", key: C, ...light, voices: ["1 G4 A4 G4", "1 E4 F4 E4", "cf C4 F3 C4"], mark: [[0, 1]], note: "אקורד מקשט על {4}, הכול בדו מז׳ור." },
  { label: "עם צליל מהמינור", key: C, ...wild, voices: ["1 G4 Ab4 G4", "1 E4 F4 E4", "cf C4 F3 C4"], mark: [[0, 1]], note: "לה♭ מושאל מדו מינור. התפקיד לא השתנה, רק הצבע, והמשיכה אל סול חזקה יותר." },
  { label: "חלוקה לשלוש", key: C, ...wild, allow: ["chromatic-tone", "melodic", "doubled-leading-tone", "cross-relation", "direct"], voices: ["1 G4 Ab4 G#4 G4", "1 E4 Eb4 E4 E4", "cf C4 Ab3 E3 C3"], note: "הבס יורד אוקטבה בשלוש טרצות גדולות שוות. בדרך אין סולם אחד ששולט, ורק ההגעה לדו מחזירה את הקרקע." },
];
