import type { Example } from "../lesson";

const one = (n: number) => [{ rule: "moves" as const, semis: [n] }];

export const BRICKS: Example[] = [
  { label: "2", meter: [4, 4], s: "q D4 E4 D4 C4 | D4 E4 h D4", bpm: 100, is: one(2), note: "סקונדה גדולה. הצעד הכי פשוט, והלבנה הכי קטנה." },
  { label: "3", meter: [4, 4], s: "q D4 F4 D4 B3 | D4 F4 h D4", bpm: 100, is: one(3), note: "טרצה קטנה. קריאה של ילדים ברחוב, וגם הטרצה המועדפת על ברטוק." },
  { label: "5", meter: [4, 4], s: "q D4 G4 D4 A3 | D4 G4 h D4", bpm: 100, is: one(5), note: "קוורטה זכה. 2 ועוד 3." },
  { label: "8", meter: [4, 4], s: "q D4 Bb4 D4 Bb4 | A4 F5 h A4", bpm: 100, is: [{ rule: "leap", max: 8 }], note: "סקסטה קטנה. 3 ועוד 5. קפיצה גדולה ומתוחה." },
  { label: "13", meter: [4, 4], s: "h D4 Eb5 | w D4", bpm: 84, is: one(13), note: "חצי טון ועוד אוקטבה. 5 ועוד 8. זה המרווח הרחב ביותר במשפחה, והחריף בה." },
];

export const CUTS: Example[] = [
  { label: "3+5", s: "q D4 F4 Bb4 F4 w D4+F4+Bb4", bpm: 100, is: [{ rule: "stack", semis: [3, 5], cols: [4] }], note: "8 שנחתך ל־3 ול־5. יצא סי♭ מז'ור בהיפוך." },
  { label: "5+3", s: "q D4 G4 Bb4 G4 w D4+G4+Bb4", bpm: 100, is: [{ rule: "stack", semis: [5, 3], cols: [4] }], note: "ובסדר ההפוך: 5 ואז 3. זה סול מינור בהיפוך." },
  { label: "4+4", s: "q D4 F#4 A#4 F#4 w D4+F#4+A#4", bpm: 100, is: [{ rule: "stack", semis: [4, 4], cols: [4] }], note: "אפשר גם לחתוך באמצע, ומקבלים משולש מוגדל. 4 לא שייך לסדרה, והצבע שייך לעולם אחר. נפגוש אותו ביחידה 11." },
];

export const TWINS: Example[] = [
  { label: "ב־2", meter: [4, 4], s: "q E4+F#4 G4+A4 A4+B4 G4+A4 | B4+C#5 A4+B4 h E4+F#4", bpm: 92, is: [{ rule: "apart", semis: 2 }], note: "שני קולות צמודים. מחוספס, ועדיין שומעים מנגינה אחת." },
  { label: "ב־3", meter: [4, 4], s: "q E4+G4 G4+Bb4 A4+C5 G4+Bb4 | B4+D5 A4+C5 h E4+G4", bpm: 92, is: [{ rule: "apart", semis: 3 }], note: "טרצות קטנות בלבד, בלי להתחשב בסולם." },
  { label: "ב־5", meter: [4, 4], s: "q E4+A4 G4+C5 A4+D5 G4+C5 | B4+E5 A4+D5 h E4+A4", bpm: 92, is: [{ rule: "apart", semis: 5 }], note: "קוורטות. הצבע עתיק, והקולות נבלעים זה בזה." },
  { label: "ב־8", meter: [4, 4], s: "q E4+C5 G4+Eb5 A4+F5 G4+Eb5 | B4+G5 A4+F5 h E4+C5", bpm: 92, is: [{ rule: "apart", semis: 8 }], note: "סקסטות קטנות. כאן כבר שומעים שני קולות." },
  { label: "ב־4", meter: [4, 4], s: "q E4+G#4 G4+B4 A4+C#5 G4+B4 | B4+D#5 A4+C#5 h E4+G#4", bpm: 92, is: [{ rule: "apart", semis: 4 }], note: "להשוואה, טרצות גדולות. לנדוואי טוען שבקטעים הכרומטיים של ברטוק כמעט לא תמצאו אותן, וגם לא סקסטות גדולות." },
];

export const OPENING: Example[] = [
  {
    label: "צעד שנפתח",
    meter: [4, 4],
    s: "q D4 E4 D4 C4 | D4 F4 D4 B3 | D4 G4 D4 A3 | D4 Bb4 h A4",
    b: "w D3 | D3 | D3 | h G2 D3",
    bpm: 100,
    words: ["2", "", "", "", "3", "", "", "", "5", "", "", "", "8", "", ""],
    note: "אותו מוטיב ארבע פעמים, ובכל תיבה המרווח גדל לאיבר הבא בסדרה. בסוויטת המחולות משנת 1923 המרווחים גדלים באופן דומה מריקוד לריקוד: קודם סקונדות, אחר כך טרצות קטנות, ובהמשך פנטטוני שלם.",
  },
];
