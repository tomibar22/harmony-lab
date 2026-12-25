import type { Example, Fit } from "../lesson";

const part = { starts: false, ends: false } as const;

export const MAIN: Example[] = [
  {
    label: "הסופרן זז", key: ["סול", "major"],
    voices: ["2 r D4 | F#4 G4 | A4 C5 | G4 B4 | A4 B4 | C5 E5 | B4 A4 | G4 D4 | E4 F#4 | G4", "1 B3 C4 C4 D4 F#4 E4 F#4 D4 C4 D4", "cf G2 A2 C3 B2 D3 E3 D3 B2 A2 G2"],
    note: "הקו הזז למעלה, והוא מה ששומעים ראשון. שני התחתונים מחזיקים לו הרמוניה.",
  },
  {
    label: "האמצע זז", key: ["דו", "major"],
    voices: ["1 C5 B4 D5 C5 B4 A4 G4 B4 C5", "2 r E4 | F4 G4 | A4 F4 | G4 E4 | D4 E4 | F4 A3 | B3 C4 | D4 F4 | G4", "cf C3 D3 F3 E3 G3 F3 E3 D3 C3"],
    note: "הסופרן והבס כמעט עומדים, והתנועה מגיעה מבפנים.",
  },
  {
    label: "הבס זז", key: ["פה", "major"],
    voices: ["cf F4 A4 G4 Bb4 C5 D5 C5 A4 G4 F4", "1 F4 E4 C4 D4 G4 A4 A4 F4 E4 F4", "2 r F3 | C3 D3 | E3 C4 | Bb3 D4 | E4 E3 | F3 G3 | A3 F3 | A3 Bb3 | C4 C3 | F3"],
    note: "כשהבס זז, ההרמוניה יכולה להשתנות באמצע התיבה בלי ששאר הקולות זזו.",
  },
];

export const WEAK: Example[] = [
  { label: "עובר", key: ["דו", "major"], ...part, voices: ["2 C5 B4 | A4", "1 E4 F4", "cf C4 F3"], mark: [[0, 1]], note: "סי דיסוננטי מול הבס, ועובר בצעד מדו ללה. האקורד עצמו לא השתנה." },
  { label: "משלים", key: ["דו", "major"], ...part, voices: ["2 C5 G4 | B4", "1 E4 F4", "cf C4 D4"], mark: [[0, 1]], note: "בפעמה החזקה חסרה הקווינטה. סול מגיע חצי תיבה אחר כך, והאקורד שלם." },
  { label: "מחליף", key: ["דו", "major"], ...part, voices: ["2 G4 A4 | B4", "1 E4 F4", "cf C4 D4"], mark: [[0, 1]], note: "צעד אחד מקווינטה לסקסטה, ודו מז'ור הופך לסקסט־אקורד של לה מינור. שני אקורדים בתיבה אחת." },
  { label: "לא מתאים", key: ["דו", "major"], ...part, voices: ["2 C5 A4 | B4", "1 G4 F4", "cf C4 D4"], breaks: "dissonance", note: "לה קונסוננטי מול הבס, אבל מול סול שבאמצע הוא סקונדה. בודקים גם את הקול הפנימי." },
];

export const BASS: Example[] = [
  { label: "עובר בבס", key: ["דו", "major"], ...part, voices: ["cf E5 C5", "1 G4 G4", "2 C4 D4 | E4"], mark: [[2, 1]], note: "רה דיסוננטי מול שני הקולות שמעליו. הוא ממלא את הדרך מדו למי." },
  { label: "מפרק את האקורד", key: ["דו", "major"], ...part, voices: ["cf E5 F5", "1 G4 A4", "2 C4 E4 | D4"], mark: [[2, 1]], note: "אותם צלילים, ומשולש הופך לסקסט־אקורד כי הבס עבר לטרצה." },
];

export const PERFECTS: Example[] = [
  { label: "קול פנימי", key: ["דו", "major"], ...part, voices: ["1 E5 F5", "2 G4 C5 | A4", "cf C4 D4"], mark: [[1, 0], [1, 2]], note: "קווינטות בין האמצע לבס על שתי פעמות חזקות. הקול הפנימי מכוסה והתו שביניהן מרחיק אותן, ולכן זה נסבל מדי פעם." },
  { label: "קול חיצוני", key: ["דו", "major"], ...part, voices: ["2 G4 C5 | A4", "1 E4 F4", "cf C4 D4"], breaks: "parallel-fifths", note: "אותו קו, והפעם בסופרן. כאן הקווינטות חשופות, והכלל נשאר כמו בשני קולות." },
  { label: "צמודות", key: ["דו", "major"], ...part, voices: ["1 E5 F5", "2 C5 G4 | A4", "cf C4 D4"], breaks: "parallel-fifths", note: "קווינטה בחלשה וקווינטה מיד אחריה. צמודות אסורות בכל זוג קולות." },
];

export const STARTS: Example[] = [
  { label: "פתיחה", key: ["דו", "major"], ends: false, voices: ["1 C5 B4 D5", "2 r E4 | F4 G4 | A4", "cf C3 D3 F3"], note: "הקול הזז נכנס אחרי הפוגה. עד שהוא נכנס, שני האחרים פותחים במרווח זך. הוא מביא את הטרצה." },
];

export const ENDINGS: Example[] = [
  { label: "{7} בקול הזז", key: ["דו", "major"], starts: false, voices: ["2 A4 B4 | C5", "1 F4 E4", "cf D3 C3"], note: "הצליל המוביל מגיע על הפעמה החלשה, ומשלים את האקורד שלפני הסיום." },
  { label: "{7} בקול מחזיק", key: ["דו", "major"], starts: false, voices: ["1 B4 C5", "2 D4 F4 | G4", "cf D3 C3"], note: "הצליל המוביל כבר נמצא בסופרן מתחילת התיבה, והקול הזז חופשי להשלים." },
  { label: "{7} בבס", key: ["דו", "major"], starts: false, voices: ["cf D5 C5", "1 G4 G4", "2 G3 B3 | C4"], note: "הבס מתחיל על {5} וממשיך אל {7}. אותו אקורד בשני מצבים." },
];

export const FITS: Fit[] = [
  {
    label: "מעל אקורד", key: ["דו", "major"], ...part, voices: ["2 C5 G4 | B4", "1 E4 F4", "cf C4 D4"], gap: [0, 1], tries: ["B4", "A4", "G4", "F4", "D5"],
    good: { G4: "משלים את האקורד.", A4: "קונסוננטי, ומחליף לאקורד של לה." },
  },
  {
    label: "בבס", key: ["דו", "major"], ...part, voices: ["cf E5 C5", "1 G4 G4", "2 C4 D4 | E4"], gap: [2, 1], tries: ["D4", "E4", "G3", "F3", "B3"],
    good: { D4: "דיסוננס שעובר בצעד." },
  },
];
