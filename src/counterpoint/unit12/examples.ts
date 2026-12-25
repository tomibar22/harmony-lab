import type { Example, Story } from "../lesson";

const part = { starts: false, ends: false } as const;
const C = ["דו", "major"] as Example["key"];
const OWN = "קטע מקורי";

export const FIRST: Story[] = [
  {
    label: "קטע קצר", credit: OWN, chords: "CEG GBD CEG FAC GBD CEG",
    music: { key: C, voices: ["x E5q F5e E5e G5q E5q | D5q. E5e D5q B4q | C5q D5e C5e G4q C5q | A4q. B4e C5q A4q | B4e A4e B4e C5e D5q B4q | C5w", "x C4h G3h | B3h G3h | E3h G3h | F3h C3h | G3h D3h | C3w"] },
    note: "הצלילים הצבועים הם השלד. כל השאר מקשט אותם.",
    steps: [
      { label: "בלי שכנים", key: C, light: true, ...part, voices: ["2 E5 G5 | D5 B4 | C5 G4 | A4 C5 | B4 D5 | C5", "cf C4 B3 E3 F3 G3 C3"], note: "ירדו השכנים והעוברים. נשארו צלילי האקורד: זה כבר סוג שני." },
      { label: "השלד", key: C, light: true, ...part, voices: ["1 E5 D5 C5 A4 B4 C5", "cf C4 B3 E3 F3 G3 C3"], note: "צליל אחד בתיבה בכל קול. אפשר לבדוק אותו כמו תרגיל בסוג ראשון." },
    ],
  },
  {
    label: "מנואט", credit: "כריסטיאן פצולד, מנואט בסול מז׳ור, תיבות 1–8. באקורד הפותח של יד שמאל נשאר רק הבס.",
    music: { key: ["סול", "major"], meter: [3, 4], bpm: 116, voices: ["x D5q G4e A4e B4e C5e | D5q G4q G4q | E5q C5e D5e E5e F#5e | G5q G4q G4q | C5q D5e C5e B4e A4e | B4q C5e B4e A4e G4e | F#4q G4e A4e B4e G4e | A4h.", "x G3h A3q | B3h. | C4h. | B3h. | A3h. | G3h. | D4q B3q G3q | D4q D3e C4e B3e A3e"] },
    note: "מנואט אמיתי. ברוב התיבות הצליל הראשון הוא העיקרי, והשמיניות מובילות אל הבא.",
    steps: [
      { label: "השלד", key: ["סול", "major"], light: true, ...part, voices: ["1 D5 D5 E5 G5 C5 B4 A4 A4", "cf G3 B3 C4 B3 A3 G3 D4 D3"], note: "הרבה דצימות, צעדים בבס, ושיא אחד בתיבה 4. שמונה תיבות שהן שני קווים פשוטים." },
    ],
  },
];

export const SPECIES: Story[] = [
  {
    label: "סוג ראשון", credit: OWN, chords: "GBD CEG GBD DFAC GBD",
    music: { key: ["סול", "major"], voices: ["x B4q B4e C5e B4q G4q | C5q C5e D5e C5q G4q | D5q D5e E5e D5q B4q | C5q C5e B4e A4q C5q | B4w", "x G3q D3q G3q D3q | E3q G3q C3q E3q | B3q G3q D3q G3q | A3q F#3q D3q F#3q | G3w"] },
    note: "אקורד אחד בתיבה, וכל תיבה מקשטת צליל אחד.",
    steps: [{ label: "השלד", key: ["סול", "major"], light: true, ...part, voices: ["1 B4 C5 D5 C5 B4", "cf G3 E3 B3 A3 G3"], note: "צליל מול צליל." }],
  },
  {
    label: "סוג שני", credit: OWN, chords: "FAC DFA FAC GBD FAC",
    music: { key: ["פה", "major"], voices: ["x F4q C4e F4e G4q F4e G4e | A4q F4e A4e Bb4q A4e Bb4e | C5q A4e C5e A4q F4q | Bb4q A4e Bb4e G4q D4q | A4w", "x F3h C3h | D3h A3h | A3h F3h | G3h Bb3h | F3w"] },
    note: "בתיבה 1 סול ובתיבה 2 סי♭ לא שייכים לאקורד. הם בדרך לצליל הבא.",
    steps: [{ label: "השלד", key: ["פה", "major"], light: true, ...part, voices: ["2 F4 G4 | A4 Bb4 | C5 A4 | Bb4 G4 | A4", "cf F3 D3 A3 G3 F3"], note: "שני צלילים מול אחד: סול הוא צליל עובר, כמו בתרגיל." }],
  },
  {
    label: "סוג שלישי", credit: OWN, chords: "DFA GBD DFA DFA",
    music: { key: ["רה", "major"], voices: ["x F#4e A4e G4q F#4e D4e E4q | D4e G4e E4q F#4q G4e B4e | A4e F#4e B4q A4e D4e G4q | F#4w", "x D3h A3h | G3h B3h | F#3h D3h | D3w"] },
    note: "הקו נע בשמיניות, אבל הצעדים עצמם נעים ברבעים. הקפיצות הן קישוט.",
    steps: [{ label: "השלד", key: ["רה", "major"], light: true, ...part, voices: ["3 F#4 G4 F#4 E4 | D4 E4 F#4 G4 | A4 B4 A4 G4 | F#4", "cf D3 G3 F#3 D3"], note: "שכנים ועוברים, ארבעה מול אחד." }],
  },
  {
    label: "סוג רביעי", credit: OWN, chords: "ACE BDF ACE BDGE ACE",
    music: { key: ["לה", "minor"], voices: ["x re A4e B4e C5h~ C5e~ | C5q D5e C5e B4h~ | B4q C5e B4e A4h~ | A4q B4e A4e G#4h | A4w", "x E4h A3h | D4h B3h | C4h A3h | B3h E3h | A3w"] },
    note: "בכל תיבה הקו מאחר, מסתובב, ויורד.",
    steps: [{ label: "השלד", key: ["לה", "minor"], light: true, starts: false, voices: ["4 r C5 | C5 B4 | B4 A4 | A4 G#4 | A4", "cf E4 D4 C4 B3 A3"], note: "שרשרת של [7–6]. העיטור לא שינה אותה." }],
  },
];

export const CHAINS: Story[] = [
  {
    label: "עולה", credit: OWN, chords: "CEG ACE DFA BDF EGB CEG FAC FAC",
    music: { key: C, voices: ["x E5q. D5e E5h | F5q. E5e F5h | G5q. F5e G5h | A5w", "x G4h A4h~ | A4h B4h~ | B4h C5h~ | C5w", "x C4e G3e E3e G3e C4e A3e E3e A3e | D4e A3e F3e A3e D4e B3e F3e B3e | E4e B3e G3e B3e E4e C4e G3e C4e | F4w"] },
    note: "אותו רעיון שלוש פעמים, כל פעם צעד גבוה יותר.",
    steps: [{ label: "השלד", key: C, light: true, ...part, voices: ["1 E5 F5 G5 A5", "4 G4 A4 | A4 B4 | B4 C5 | C5", "cf C4 D4 E4 F4"], note: "החיצוניים בדצימות, והאמצעי בין [5–6] ל־[5–6]. הסקסטה מפרידה בין הקווינטות. בתרגיל זה היה ארוך מדי, ובמוזיקה זה מוביל לאנשהו." }],
  },
  {
    label: "יורדת", credit: OWN, chords: "CEG CEG DFAC BDF CEGB ACE BDFA GBD",
    music: { key: C, voices: ["x G5q A5e G5e E5q G5q | F5q G5e F5e D5q F5q | E5q F5e E5e C5q E5q | D5w", "x rq C5h.~ | C5h B4h~ | B4h A4h~ | A4h G4h", "x E4q C4q G3q C4q | D4q A3q F3q B3q | C4q G3q E3q A3q | B3h G3h"] },
    note: "הסופרן והבס יורדים יחד, והקול האמצעי תמיד מאחר.",
    steps: [{ label: "השלד", key: C, light: true, ...part, voices: ["1 G5 F5 E5 D5", "4 r C5 | C5 B4 | B4 A4 | A4 G4", "cf E4 D4 C4 B3"], note: "דצימות מבחוץ, ושרשרת [7–6] מבפנים." }],
  },
];

export const RHYTHM: Example[] = [
  { label: "אקורד לתיבה", key: C, ...part, voices: ["x C5q D5q E5q F5q | G5q F5q E5q D5q | C5w", "x C4w | C4w | C4w"], mark: [[0, 0], [0, 2], [0, 4], [0, 6], [0, 8]], note: "הבס עומד. רק דו, מי וסול עיקריים, והשאר עוברים." },
  { label: "אקורד לכל חצי", key: C, ...part, voices: ["x C5q D5q E5q F5q | G5q F5q E5q D5q | C5w", "x C4h A3h | E3h G3h | C3w"], mark: [[0, 0], [0, 2], [0, 4], [0, 6], [0, 8]], note: "אותם עיקריים, אבל עכשיו לכל אחד יש אקורד משלו." },
  { label: "אקורד לכל רבע", key: C, ...part, voices: ["x C5q D5q E5q F5q | G5q F5q E5q D5q | C5w", "x C4q B3q C4q D4q | E4q D4q C4q B3q | C4w"], mark: Array.from({ length: 9 }, (_, i) => [0, i]), note: "אותה מלודיה בדיוק. עכשיו כל צליל הוא עיקרי, כי הבס זז איתו." },
];
