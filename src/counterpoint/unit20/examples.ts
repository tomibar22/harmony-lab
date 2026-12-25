import type { Example, Story } from "../lesson";
import type { Age } from "../Ages";

type K = Example["key"];
const C: K = ["דו", "major"];
const light = { starts: false, ends: false, light: true } as const;

export const AGES: Age[] = [
  {
    year: 1450, label: "1450 · שנסון", credit: "קטע מקורי בסגנון המאה ה־15",
    chords: "FAC FAC CEG FAC FAC CEG BDF CEG GBD FAC FAC GBD FAC CEG CDEG FAC FAC FAC",
    music: {
      key: ["פה", "major"], meter: [3, 4], bpm: 92,
      voices: ["x C5h. | A4q. Bb4e C5q | D5q C5q Bb4q | A4h G4q | F4h E4e D4e | F4h.", "x C4q. D4e E4q | F4h E4q | F4q E4q D4q | C4h Bb3q | A3q G3h | F3h.", "x F3h C4q | F3h C4q | Bb3q C4q G3q | A3q F3q G3q | F3q C3h | C4h."],
    },
    tags: [[0, "זך"], [15, "זך"]],
    note: "פותחים וסוגרים בקווינטה ובאוקטבה, ובאמצע זורמות סקסטות. הדיסוננסים קצרים, ונעלמים מיד.",
    steps: [
      { label: "סופרן וטנור", key: ["פה", "major"], ...light, of: [0, 1], voices: ["1 C5 A4 D5 A4 E4 F4", "1 C4 F4 F4 C4 G3 F3"], note: "שני הקולות האלה הם העיקר. ארבע סקסטות, ואז הרחבה מסקסטה לאוקטבה: מי עולה לפה, וסול יורד לפה." },
      { label: "הקול השלישי", key: ["פה", "major"], ...light, loose: true, allow: ["crossing", "parallel-fifths"], voices: ["1 E4 F4", "1 G3 F3", "1 C3 C4"], numbers: "figures", note: "הקונטרה־טנור מוסיף דו מתחת, וקופץ אוקטבה כדי לא להתנגש. כך נשמע {5} בתוך סיום שהוא עדיין שני קווים בצעדים." },
    ],
  },
  {
    year: 1550, label: "1550 · מוטט", credit: "קטע מקורי בסגנון המאה ה־16",
    spans: [[0, 8, "אלט"], [8, 16, "סופרן"], [16, 24, "בס"], [32, 40, "שוב סופרן"]],
    music: {
      key: ["פה", "major"], bpm: 112,
      voices: [
        "x rw | rw | C5h. D5q | E5h C5h | F5h. E5q | F5h D5h | D5q C5q Bb4q A4q | G4w | C5h. D5q | E5h C5h | D5h C5h | C5w",
        "x F4h. G4q | A4h F4h | A4q G4q F4h | G4h A4h | A4q Bb4q C5h | C5h A4h | G4h F4h~ | F4h E4h | F4h. G4q | G4h F4h | F4h. E4q | F4w",
        "x rw | rw | rw | rw | F3h. G3q | A3h F3h | G3h D3h | C3w | A2h. Bb2q | C3h A2h | Bb2h C3h | F2w",
      ],
    },
    note: "רעיון אחד עובר מקול לקול. בתיבה 8 כמעט נגמר, אבל הבס לא מגיע לפה והסופרן כבר מתחיל שוב.",
    steps: [{ label: "השלד", key: ["פה", "major"], ...light, loose: true, allow: ["direct"], voices: ["1 A4 C5 G4 C5 C5", "1 F4 F4 E4 F4 F4", "cf F3 A3 C3 A2 F2"], tags: [[8, "תחנה חולפת"], [16, "הסיום"]], note: "פה, דו, פה. כל הכניסות מאריכות אקורדים מעטים מאוד. החיקוי הוא דרך להישאר במקום ולהמשיך לזוז." }],
  },
  {
    year: 1680, label: "1680 · פכלבל", credit: "י׳ פכלבל, קנון ברה מז׳ור, תיבות 5–6: שני הכינורות הראשונים והבס",
    chords: "DFA ACE BDF FAC GBD DFA GBD ACE",
    music: { key: ["רה", "major"], bpm: 60, voices: ["x F#5q E5q D5q C#5q | B4q A4q B4q C#5q", "x D5q C#5q B4q A4q | G4q F#4q G4q E4q", "x D3q A2q B2q F#2q | G2q D2q G2q A2q"] },
    note: "הבס חוזר על אותן שתי תיבות לאורך כל היצירה. מעליו שני הכינורות יורדים בטרצות.",
    steps: [{ label: "השלד", key: ["רה", "major"], ...light, of: [0, 2], voices: ["2 F#5 D5 | B4 B4", "2 D3 B2 | G2 G2"], numbers: "figures", note: "בפעמות החזקות הקולות החיצוניים יורדים בדצימות, רה–סי–סול. הצלילים שביניהן ממלאים את הדרך." }],
  },
  {
    year: 1722, label: "1722 · באך", credit: "י״ס באך, הפרלוד הראשון בדו מז׳ור BWV 846, תיבות 1–4",
    chords: "CEG DFAC GBDF CEG",
    music: {
      key: C, bpm: 63,
      voices: [
        "x re G4s C5s E5s G4s C5s E5s re G4s C5s E5s G4s C5s E5s | re A4s D5s F5s A4s D5s F5s re A4s D5s F5s A4s D5s F5s | re G4s D5s F5s G4s D5s F5s re G4s D5s F5s G4s D5s F5s | re G4s C5s E5s G4s C5s E5s re G4s C5s E5s G4s C5s E5s",
        "x rs E4e.~ E4q rs E4e.~ E4q | rs D4e.~ D4q rs D4e.~ D4q | rs D4e.~ D4q rs D4e.~ D4q | rs E4e.~ E4q rs E4e.~ E4q",
        "x C4h C4h | C4h C4h | B3h B3h | C4h C4h",
      ],
    },
    note: "על הדף זה צליל אחרי צליל. באוזן אלה חמישה קולות שזזים לאט, אקורד אחד לתיבה.",
    steps: [
      { label: "שלושה מהקולות", key: C, ...light, of: [0, 0, 2], allow: ["dissonance"], voices: ["1 E5 F5 F5 E5", "1 C5 D5 D5 C5", "cf C4 C4 B3 C4"], numbers: "figures", tags: [[4, "השהיה"], [8, "פתרון"]], note: "הבס נשאר על דו בזמן שהקולות מעליו זזים, ונפתר בצעד לסי. השהיה בבס, כמו בסוג הרביעי." },
    ],
  },
  {
    year: 1801, label: "1801 · בטהובן", credit: "ל׳ ואן בטהובן, סונטת ״אור ירח״, תיבות 1–4. הטריולות כתובות כאן ב־12/8, והבס בלי הכפלת האוקטבה.",
    chords: "CEG CEG CEGB CEGB ACE DFA BDFGCE BDFGC",
    music: {
      key: ["דו♯", "minor"], meter: [12, 8], bpm: 78,
      voices: [
        "x G#3e C#4e E4e G#3e C#4e E4e G#3e C#4e E4e G#3e C#4e E4e | G#3e C#4e E4e G#3e C#4e E4e G#3e C#4e E4e G#3e C#4e E4e | A3e C#4e E4e A3e C#4e E4e A3e D4e F#4e A3e D4e F#4e | G#3e B#3e F#4e G#3e C#4e E4e G#3e C#4e D#4e F#3e B#3e D#4e",
        "x C#3w. | B2w. | A2h. F#2h. | G#2h. G#2h.",
      ],
    },
    note: "הטריולות לא נעצרות, והאוזן מתרגלת אליהן. מה שמספר את הסיפור הוא הבס היורד.",
    steps: [{ label: "השלד", key: ["דו♯", "minor"], ...light, allow: ["dissonance", "direct", "repeat", "leap", "resolution"], voices: ["5 E4w | E4w | E4h F#4h | F#4h D#4h", "5 C#3w | B2w | A2h F#2h | G#2w"], numbers: "figures", tags: [[4, "עובר"]], note: "הבס יורד בצעדים מדו♯ עד סול♯. סי הוא צליל עובר מתחת לאקורד שלא זז." }],
  },
  {
    year: 1859, label: "1859 · ואגנר", credit: "ר׳ ואגנר, הפתיחה ל״טריסטן ואיזולדה״. הצלילים מדויקים, המקצב פשוט יותר.",
    music: { key: ["לה", "minor"], bpm: 50, voices: ["x rw | G#4h. A4q | A#4q B4h.", "x A3q F4h E4q | D#4w | D4w", "x rw | B3w | G#3w", "x rw | F3w | E3w"] },
    note: "כמעט כל קול זז בחצי טון. שום אקורד כאן לא מגיע הביתה, וגם האחרון עוד מחכה.",
    steps: [{ label: "בלי הכרומטיקה", key: ["לה", "minor"], ...light, loose: true, allow: ["dissonance", "parallel-octaves", "direct", "incomplete"], voices: ["1 A4 B4", "1 D4 D4", "1 A3 G#3", "1 F3 E3"], numbers: "figures", note: "מתחת לכל זה מהלך ישן מאוד: הבס יורד מפה למי, {b6-5}, והסופרן עולה. ואגנר ממלא את הדרך בחצאי טונים." }],
  },
  {
    year: 1888, label: "1888 · סאטי", credit: "א׳ סאטי, ז׳ימנופדי מס׳ 1, תיבות 5–8. האקורדים מלאים יותר במקור.",
    music: { key: ["רה", "major"], meter: [3, 4], bpm: 72, voices: ["x rq F#5q A5q | G5q F#5q C#5q | B4q C#5q D5q | A4h.", "x rq F#4h | rq F#4h | rq F#4h | rq F#4h", "x rq B3h | rq C#4h | rq B3h | rq C#4h", "x G2h. | D2h. | G2h. | D2h."] },
    note: "שני אקורדים עם ספטימה מתחלפים, ואף ספטימה לא נפתרת. מה שהיה פעם מתח הוא עכשיו צבע.",
    steps: [{ label: "השלד", key: ["רה", "major"], ...light, allow: ["dissonance", "direct", "repeat", "leading-tone"], voices: ["1 F#4 F#4 F#4 F#4", "1 B3 C#4 B3 C#4", "cf G2 D2 G2 D2"], of: [1, 2, 3], numbers: "figures", note: "פה♯ עומד מעל סול ומעל רה. סי ודו♯ הם שכנים. גם כאן מישהו נשאר במקום ומישהו זז בצעד." }],
  },
];

/* the same five bars, dressed four times */
const BONES = { key: C, ...light, voices: ["1 G5 F5 E5 D5 E5", "5 C5w | C5h B4h | B4h A4h | A4h G4h | G4w", "cf E4 D4 C4 B3 C4"], numbers: "figures" as const };
const bones = (note = "אותו שלד בדיוק.", of?: number[]): Story["steps"] => [{ label: "השלד", ...BONES, ...(of ? { of } : {}), note }];
const FIRST = "למעלה ולמטה יורדים בדצימות, והקול האמצעי תמיד מאחר בחצי תיבה: שרשרת 7–6.";
export const DRESS: Story[] = [
  {
    label: "1580", credit: "קטע מקורי", chords: "CEG DFACB CEGBA BDFAG CEG", note: "מקהלה. כל קול שר שורה פשוטה, וההשהיה היא המתח היחיד.",
    music: { key: C, bpm: 120, voices: ["x G5h. G5q | F5h. F5q | E5h. E5q | D5h. D5q | E5w", "x rh C5h~ | C5h B4h~ | B4h A4h~ | A4h G4h~ | G4w", "x E4h. E4q | D4h. D4q | C4h. C4q | B3h. B3q | C4w"] },
    steps: bones(FIRST),
  },
  {
    label: "1700", credit: "קטע מקורי", chords: "CEG ACEG DFAC GBDF CEGB FACE BDFA EGBD CEG CEG", note: "טריו־סונטה. בין תחנה לתחנה הבס מוסיף קפיצה בקווינטות, ופתאום לכל השהיה יש גם כיוון הרמוני.",
    music: { key: C, bpm: 84, voices: ["x G5e A5e G5e F5e E5q G5q | F5e G5e F5e E5e D5q F5q | E5e F5e E5e D5e C5q E5q | D5e E5e D5e C5e B4q D5q | E5w", "x C5w~ | C5h B4h~ | B4h A4h~ | A4h G4h~ | G4w", "x E4h A3h | D4h G3h | C4h F3h | B3h E3h | C4w"] },
    steps: bones(),
  },
  {
    label: "1790", credit: "קטע מקורי", chords: "CEG DFACB CEGBA BDFAG CEG", note: "סונטה לפסנתר. השרשרת התחבאה בתוך הליווי של יד שמאל, ולמעלה יש מנגינה.",
    music: { key: C, bpm: 104, voices: ["x G5q. A5e G5q E5q | F5q. G5e F5q D5q | E5q. F5e E5q C5q | D5q. E5e D5q F5q | E5w", "x E4e C5e G4e C5e E4e C5e G4e C5e | D4e C5e F4e C5e D4e B4e F4e B4e | C4e B4e E4e B4e C4e A4e E4e A4e | B3e A4e D4e A4e B3e G4e D4e G4e | C4e G4e E4e G4e C4h"] },
    steps: bones(undefined, [0, 1, 1]),
  },
  {
    label: "1880", credit: "קטע מקורי", chords: "CEG CEG DFAC DFAB CEGB CEGA BDFA BDFG CEG CEG", note: "כל צעד שלם קיבל חצי טון באמצע. ההשהיות הן אותן השהיות, רק שגם הבס לא נח.",
    music: { key: C, bpm: 72, voices: ["x G5h Gb5h | F5h. F#5q | E5h Eb5h | D5h. D#5q | E5w", "x C5w~ | C5h B4h~ | B4h A4h~ | A4h G4h~ | G4w", "x E4h Eb4h | D4h Db4h | C4w | B3w | C4w"] },
    steps: bones(),
  },
];

export const DISSONANCE: Example[] = [
  { label: "עובר", key: C, ...light, voices: ["2 G5 F5 | E5w", "2 C5 B4 | C5w", "2 C4 G3 | C4w"], mark: [[0, 1]], allow: ["dissonance"], note: "פה הוא ספטימה מעל סול. הוא מגיע בצעד מסול ויורד בצעד למי. צליל עובר רגיל." },
  { label: "קפיצה פנימה", key: C, ...light, voices: ["2 C5 F5 | E5w", "2 G4 B4 | C5w", "2 C4 G3 | C4w"], mark: [[0, 1]], allow: ["dissonance", "leap"], note: "בבארוק אותה ספטימה כבר נכנסת בקפיצה. את ההכנה מבינים לבד. הפתרון עדיין חובה." },
  { label: "אפוג'טורה", key: C, ...light, voices: ["x C5q E5q A5q. G5e | G5w", "x G4h G4h | G4w", "x E4h C4h | E4w"], mark: [[0, 2]], note: "לה נוחת על הפעמה בלי הכנה, חזק יותר מהצליל שהוא נפתר אליו." },
  { label: "נשאר", key: ["רה", "major"], ...light, voices: ["x F#5w | E5w | F#5w", "x D5w | C#5w | D5w", "x G4w | A4w | G4w"], mark: [[0, 0], [0, 2]], note: "ספטימה פותחת וספטימה סוגרת. אף אחד לא מחכה לפתרון." },
];

export const MEANING: Example[] = [
  { label: "שני קולות", key: C, ...light, voices: ["2 G4 A4 | B4 C5", "2 E4 F4 | G4 E4"], note: "הקול התחתון משמש גם כבס. הכול נשמע סביב דו." },
  { label: "עם בס", key: C, ...light, voices: ["2 G4 A4 | B4 C5", "2 E4 F4 | G4 E4", "2 C3 A2 | G2 C3"], allow: ["direct"], note: "אותם שני קווים. הקול שהיה בס הוא עכשיו קול אמצעי, ומרגישים את הדרך אל הדומיננטה ובחזרה." },
  { label: "עם בס אחר", key: C, ...light, voices: ["2 G4 A4 | B4 C5", "2 E4 F4 | G4 E4", "2 E3 D3 | G3 A3"], allow: ["direct"], note: "לא השתנה אף צליל למעלה. אבל עכשיו זה נגמר בלה מינור, ודו כבר לא בית." },
];

const GROUND = "D3h C#3h | C3h B2h | Bb2h G2h | A2w";
export const BRIDGE: Example[] = [
  { label: "נעצרים יחד", key: ["רה", "minor"], voices: ["x F4h E4h | E4h D4h | D4h E4h | C#4w | A4h A4h | A4h G4h | G4h Bb4h | A4w", `x ${GROUND} | ${GROUND}`], spans: [[0, 16, "פרזה"], [16, 32, "פרזה"]], tags: [[0, "הבס"], [16, "שוב הבס"]], note: "המנגינה והבס נגמרים ומתחילים באותו רגע. כל ארבע תיבות הכול נעצר." },
  { label: "גשר", key: ["רה", "minor"], voices: ["x F4h E4h | E4h D4h | D4h E4h | A4h G4h | F4h A4h | A4h G4h | G4h Bb4h | A4w", `x ${GROUND} | ${GROUND}`], spans: [[0, 18, "פרזה"], [18, 32, "פרזה"]], tags: [[0, "הבס"], [16, "שוב הבס"]], note: "אותו בס. הפעם המנגינה נוחתת על פה כשהבס כבר התחיל מחדש, והתפר נעלם." },
];
