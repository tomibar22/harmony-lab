import type { Example } from "../lesson";

export const FRESH: Example[] = [
  { label: "בס נגדי", meter: [4, 4], s: "q F4+A4+D5 G4+B4+E5 A4+C5+F5 G4+B4+E5 | F4+A4+D5 E4+G4+C5 h F4+A4+D5", b: "q D3 C3 B2 C3 | D3 E3 h D3", bpm: 84, is: [{ rule: "contrary" }, { rule: "scale", tonic: "D", scale: "dorian" }, { rule: "planing", tonic: "D", scale: "dorian", voices: ["s"] }], note: "למעלה גוש אחד. קול יחיד שזז נגדו מספיק כדי שהאוזן תישאר ערנית." },
  { label: "מהסולם החוצה", meter: [4, 4], s: "q E4+G4+C5 F4+A4+D5 G4+B4+E5 F4+A4+D5 | E4+G4+C5 F#4+A4+D5 G#4+B4+E5 F#4+A4+D5 | w E4+G4+C5", bpm: 84, is: [{ rule: "scale", tonic: "C", scale: "ionian", cols: [0, 1, 2, 3] }, { rule: "chords", are: ["M"], cols: [4, 5, 6, 7, 8] }], note: "אותה מנגינה פעמיים. בתיבה הראשונה הסולם קובע, ויש גם משולשים מינוריים. בשנייה הכול מז'ורי, והסולם נפתח." },
  { label: "משילים קולות", meter: [4, 4], s: "q C5+E5+G5+B5 B4+D5+F5+A5 C5+E5+G5 B4+D5+F5 | C5+E5 B4+D5 h C5", bpm: 76, is: [{ rule: "scale", tonic: "C", scale: "ionian" }], note: "ארבעה קולות, שלושה, שניים, אחד. הגוש ממשיך לרדת, ונעשה שקוף." },
  { label: "קפיצת אוקטבה", meter: [4, 4], s: "q Eb4+G4+Bb4 F4+A4+C5 G4+B4+D5 F4+A4+C5 | Eb5+G5+Bb5 F5+A5+C6 h G4+B4+D5", bpm: 84, is: [{ rule: "parallel" }], note: "אותם אקורדים ממשיכים אוקטבה מעל, וחוזרים. החומר לא השתנה, האור השתנה." },
];

export const FIFTHS: Example[] = [
  { label: "לבדן", meter: [4, 4], s: "h G4+D5 A4+E5 | F4+C5 G4+D5 | w E4+B4", bpm: 60, is: [{ rule: "chords", are: ["fifth"] }, { rule: "parallel" }], note: "ריק, רחוק, קצת עתיק. שני קולות שנשמעים כמו אחד." },
  { label: "ברקע", meter: [4, 4], s: "h F4 C5 | D5 E5 | w F5", b: "h D3+A3 C3+G3 | Bb2+F3 C3+G3 | w D3+A3", bpm: 66, is: [{ rule: "chords", are: ["fifth"], voices: ["b"] }, { rule: "scale", tonic: "D", scale: "aeolian" }], note: "אותו צליל ריק, והפעם הוא רק בסיס. המנגינה מושכת את תשומת הלב." },
  { label: "מתחת לקו זריז", meter: [4, 4], s: "e D5 E5 F5 G5 A5 G5 F5 E5 | C5 D5 E5 G5 E5 D5 C5 B4 | w A4", b: "w D3+A3 | w C3+G3 | w A2+E3", bpm: 92, tight: true, is: [{ rule: "chords", are: ["fifth"], voices: ["b"] }, { rule: "scale", tonic: "D", scale: "dorian" }], note: "קו מהיר מעל קווינטות איטיות. כמעט לא שמים לב שהן זזות במקביל." },
];

export const ENDS: Example[] = [
  { label: "סטייה", meter: [4, 4], s: "h C4+F4+A4 D4+G4+B4 | w C4+E4+A4", b: "h F2 G2 | w A2", bpm: 66, is: [{ rule: "rootline", notes: "F G A" }], note: "סול מבטיח דו, והשורש עולה צעד ללה. המשפט עצר, אבל לא נגמר." },
  { label: "צליל שנשאר", meter: [4, 4], s: "w D4+F4+B4 | w E4+F4+C5", b: "w G2 | w C3", bpm: 72, is: [{ rule: "hold", notes: "F" }], note: "פה היה אמור לרדת למי. הוא נשאר במקום, והסיום נעשה פתוח ופסיבי." },
  { label: "בלי צליל משותף", meter: [4, 4], s: "w Ab4+Db5+F5 | w G4+C5+E5", b: "w Db3 | w C3", bpm: 72, is: [{ rule: "rootline", notes: "Db C" }, { rule: "chords", are: ["M"] }], note: "כל הקולות יורדים בחצי טון. שום דבר לא נשאר מהאקורד הקודם, ולכן הטוניקה עומדת חזק." },
  { label: "קול יחיד", meter: [4, 4], s: "h F#4+C5+E5 F4+B4+D5 | w C5", b: "h D3 G2 | w -", bpm: 66, is: [{ rule: "close", notes: "C" }], note: "כולם שותקים, ונשאר צליל אחד. גם שקט הוא סוג של טוניקה." },
  { label: "טוניקה עשירה", meter: [4, 4], s: "w F4+B4+D5 | w E4+A4+D5", b: "w G2 | w C3+G3", bpm: 72, is: [{ rule: "close", notes: "C G E A D", bass: "C" }], note: "כשהבית ברור, אפשר להוסיף לו צלילים. סקסטה ונונה לא מזיזות אותו מהמקום." },
];
