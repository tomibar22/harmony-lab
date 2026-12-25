import { CpWorkbook } from "../workbook/lineLogic";

/** Counterpoint, unit 4: second species in two voices. All original. */
export const CP04: CpWorkbook = {
  unit: 4,
  title: "מין שני בשני קולות",
  lede: "שני תווים מול כל תו של הקאנטוס. כל פתרון חוקי מתקבל, גם אם הוא שונה מהפתרון לדוגמה.",
  exercises: [
    {
      id: "ear",
      title: "חזק וחלש",
      instructions: "האזינו פעם לשני הקולות, ופעם רק לקול הזז.",
      items: [
        {
          kind: "ear", key: ["דו", "major"], starts: false, ends: false, voices: ["2 G4 F4 | E4 D4 | C4", "cf E4 C4 A3"],
          prompt: "מה שומעים על שתי הפעמות החלשות?", options: ["דיסוננס שעובר בצעד", "דיסוננס שקופצים אליו", "קונסוננס"], answer: 0,
          why: "פה מול מי ורה מול דו הן סקונדות. הקו יורד ברצף, ולכן הן לא מפריעות.",
        },
        {
          kind: "ear", key: ["דו", "major"], starts: false, ends: false, voices: ["2 E4 E5 | D5 C5 | B4", "cf C4 B3 G3"],
          prompt: "באיזו תיבה הקו קופץ אוקטבה?", options: ["בראשונה", "בשנייה", "בשלישית"], answer: 0,
          why: "מי עובר לאוקטבה שמעליו, ומשם הקו יורד בצעדים.",
        },
        {
          kind: "ear", key: ["דו", "major"], starts: false, ends: false, voices: ["2 C5 E4 | G4 F4 | E4", "cf A3 B3 C4"],
          scores: [["2 C5 A4 | G4 F4 | E4", "cf A3 B3 C4"], ["2 C5 E4 | G4 F4 | E4", "cf A3 B3 C4"]],
          prompt: "איזה קו שמעתם? הפעמות החזקות זהות בשניהם.", options: ["קו 1", "קו 2"], answer: 1,
          why: "בקו 2 התו החלש יורד עד מי וחוזר לסול. בקו 1 הוא בדרך מדו לסול.",
        },
        {
          kind: "ear", key: ["דו", "major"], voices: ["2 r C5 | B4 G5 | F5 E5 | D5 G4 | B4 A4 | G4 E4 | A4 B4 | C5", "cf C4 E4 D4 F4 G4 E4 D4 C4"], plant: "dissonance",
          prompt: "באחת התיבות הקו קופץ אל דיסוננס. באיזו?", options: ["תיבה 2", "תיבה 4", "תיבה 6"], answer: 1,
          why: "סול מול פה היא סקונדה, ומגיעים אליה בקפיצה מרה.",
        },
      ],
    },
    {
      id: "jobs",
      title: "מה עושה התו החלש?",
      instructions: "הסתכלו על שלושה תווים: הפעמה החזקה, החלשה, והחזקה הבאה.",
      items: [
        {
          kind: "label", key: ["סול", "minor"], voices: ["cf G4 Bb4 A4 C5 Bb4 D5 C5 Bb4 A4 G4", "2 r G4 | Eb4 D4 | C4 Bb3 | A3 C4 | D4 Eb4 | F4 G4 | A4 A3 | Bb3 C4 | D4 F#3 | G3"], ask: "function", voice: 1,
          prompt: "סמנו כל תו חלש.", why: "רוב התווים עוברים בצעד. לה–לה היא אוקטבה, ולפני הסיום פה♯ הוא עיקוף.",
        },
        {
          kind: "label", key: ["דו", "major"], voices: ["2 r C5 | B4 E4 | F4 G4 | A4 F5 | E5 D5 | C5 G4 | A4 B4 | C5", "cf C4 E4 D4 F4 G4 E4 D4 C4"], ask: "function", voice: 0,
          prompt: "סמנו כל תו חלש.", why: "שלושה עיקופים, ואחרי כל אחד מהם הקו ממשיך בצעדים.",
        },
        {
          kind: "tap", key: ["רה", "major"], voices: ["2 r D5 | A4 B4 | C#5 D5 | E5 B5 | A5 B5 | C#6 A5 | G5 F#5 | E5 B4 | C#5 A4 | B4 C#5 | D5", "cf D4 F#4 E4 G4 F#4 A4 B4 G4 F#4 E4 D4"], voice: 0, ask: "dissonant",
          prompt: "הקישו על כל דיסוננס.", why: "כולם על פעמה חלשה, וכולם באמצע תנועה בצעדים לאותו כיוון.",
        },
      ],
    },
    {
      id: "fill",
      title: "ממלאים את הפעמות החלשות",
      instructions: "הפעמות החזקות כבר כתובות. הוסיפו את התווים שביניהן.",
      items: [
        {
          kind: "write", key: ["לה", "major"], voices: ["2 r A4 | F#4 D4 | E4 G#4 | F#4 A4 | G#4 A4 | B4 D5 | A4 F#4 | G#4 F#4 | E4 C#4 | F#4 G#4 | A4", "cf A3 B3 C#4 A3 E4 D4 F#4 E4 C#4 B3 A3"], open: [0], hints: { 0: [1, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20] },
          prompt: "הקול העליון. לפעמים צעד, לפעמים עיקוף.",
        },
        {
          kind: "write", key: ["פה", "major"], voices: ["cf F4 A4 G4 Bb4 C5 D5 C5 A4 G4 F4", "2 r F4 | D4 A3 | Bb3 C4 | D4 G4 | F4 E4 | D4 Bb3 | A3 Bb3 | C4 D4 | E4 E3 | F3"], open: [1], hints: { 1: [1, 2, 4, 6, 8, 10, 12, 14, 16, 18] },
          prompt: "הקול התחתון. אם יש טרצה בין שתי פעמות חזקות, נסו למלא אותה.",
        },
        {
          kind: "write", key: ["מי", "minor"], voices: ["2 r E4 | B3 C4 | D4 E4 | F#4 A4 | B4 G4 | F#4 G4 | A4 F#4 | E4 B3 | C#4 D#4 | E4", "cf E3 G3 F#3 A3 G3 B3 A3 G3 F#3 E3"], open: [0], hints: { 0: [1, 2, 4, 6, 8, 10, 12, 14, 16, 18] },
          prompt: "במינור. בתיבה שלפני האחרונה זכרו את הצליל המוביל.",
        },
      ],
    },
    {
      id: "hunt",
      title: "מה לא מסתדר?",
      instructions: "בכל קטע שגיאה אחת לכל היותר. בדקו את הפעמות החזקות לבד, ואז את החלשות.",
      items: [
        {
          kind: "hunt", key: ["פה", "major"], voices: ["cf F4 A4 G4 Bb4 C5 D5 C5 A4 G4 F4", "2 r F4 | D4 A3 | Bb3 C4 | D4 G4 | F4 E4 | C4 Bb3 | A3 Bb3 | C4 D4 | E4 E3 | F3"], plant: "dissonance", fix: ["cf F4 A4 G4 Bb4 C5 D5 C5 A4 G4 F4", "2 r F4 | D4 A3 | Bb3 C4 | D4 G4 | F4 E4 | D4 Bb3 | A3 Bb3 | C4 D4 | E4 E3 | F3"],
          why: "דו מול רה על הפעמה החזקה. רה בבס נותן אוקטבה, והקו נשאר בצעד.",
        },
        {
          kind: "hunt", key: ["דו", "major"], voices: ["2 r C5 | B4 G5 | F5 E5 | D5 A4 | B4 A4 | G4 B4 | A4 B4 | C5", "cf C4 E4 D4 F4 G4 E4 D4 C4"], plant: "parallel-fifths", fix: ["2 r C5 | B4 G5 | F5 E5 | D5 A4 | B4 A4 | G4 E4 | A4 B4 | C5", "cf C4 E4 D4 F4 G4 E4 D4 C4"],
          why: "מי–סי בסוף תיבה 6, ומיד רה–לה. גם בין פעמה חלשה לחזקה אלה קווינטות מקבילות.",
        },
        {
          kind: "hunt", key: ["סי♭", "major"], voices: ["cf Bb4 C5 Eb5 D5 F5 G5 Eb5 D5 C5 Bb4", "2 r Bb3 | A3 F4 | Eb4 C4 | Bb3 C4 | D4 F4 | Bb4 A4 | G4 C4 | D4 Eb4 | F4 A4 | Bb4"], plant: null,
          why: "יש כאן קפיצות וכמה דיסוננסים, וכל אחד מהם עובר בצעד. הכול תקין.",
        },
        {
          kind: "hunt", key: ["מי♭", "major"], voices: ["2 r Eb5 | D5 Eb5 | F5 Ab5 | Bb5 C6 | D6 Bb5 | G5 Ab5 | Bb5 F5 | G5 Bb4 | C5 D5 | Eb5", "cf Eb4 F4 Ab4 G4 Bb4 C5 Bb4 G4 F4 Eb4"], plant: "parallel-octaves", fix: ["2 r Eb5 | D5 Eb5 | F5 Ab5 | Bb5 C6 | D6 Bb5 | G5 Ab5 | G5 F5 | G5 Bb4 | C5 D5 | Eb5", "cf Eb4 F4 Ab4 G4 Bb4 C5 Bb4 G4 F4 Eb4"],
          why: "אוקטבה על הפעמה החזקה של תיבה 7, ושוב בתיבה 8. התו שביניהן לא מסתיר אותן.",
        },
        {
          kind: "hunt", key: ["מי", "minor"], voices: ["2 r E4 | D4 E4 | F#4 D4 | E4 C5 | B4 A4 | G4 B3 | C4 D4 | E4 B3 | C#4 D#4 | E4", "cf E3 G3 F#3 A3 G3 B3 A3 G3 F#3 E3"], plant: "direct", fix: ["2 r E4 | D4 E4 | F#4 D4 | C4 C5 | B4 A4 | G4 B3 | C4 D4 | E4 B3 | C#4 D#4 | E4", "cf E3 G3 F#3 A3 G3 B3 A3 G3 F#3 E3"],
          why: "רה–מי עולה יחד עם פה♯–לה, אל קווינטה. עם דו הקולות באים מכיוונים שונים.",
        },
        {
          kind: "hunt", key: ["סול", "minor"], voices: ["cf G4 Bb4 A4 C5 Bb4 D5 C5 Bb4 A4 G4", "2 r G4 | Eb4 D4 | C4 Bb3 | A3 Bb3 | D4 Eb4 | F4 G4 | A4 A3 | Bb3 C4 | D4 F#3 | G3"], plant: "dissonance", fix: ["cf G4 Bb4 A4 C5 Bb4 D5 C5 Bb4 A4 G4", "2 r G4 | Eb4 D4 | C4 Bb3 | A3 C4 | D4 Eb4 | F4 G4 | A4 A3 | Bb3 C4 | D4 F#3 | G3"],
          why: "סי♭ מול דו נכנס בצעד, אבל יוצא בקפיצה. צליל עובר חייב צעד גם אחריו.",
        },
        {
          kind: "hunt", key: ["דו", "major"], voices: ["2 r C5 | B4 G5 | F5 E5 | D5 A4 | G4 B4 | G4 E4 | A4 B4 | C5", "cf C4 E4 D4 F4 G4 E4 D4 C4"], plant: "unison", fix: ["2 r C5 | B4 G5 | F5 E5 | D5 A4 | B4 A4 | G4 E4 | A4 B4 | C5", "cf C4 E4 D4 F4 G4 E4 D4 C4"],
          why: "הקולות נפגשים על סול בפעמה חזקה, והקול השני נעלם לרגע. פרימה באמצע שייכת לפעמה החלשה.",
        },
      ],
    },
    {
      id: "full",
      title: "תרגיל שלם",
      instructions: "כתבו קול שלם במין שני. התחילו מהפעמות החזקות.",
      items: [
        {
          kind: "write", key: ["רה", "minor"], voices: ["2 r D5 | A4 Bb4 | C5 D5 | E5 G5 | A5 G5 | F5 A4 | Bb4 C5 | D5 A4 | B4 C#5 | D5", "cf D4 F4 E4 G4 F4 A4 G4 F4 E4 D4"], open: [0],
          prompt: "מעל הקאנטוס.",
        },
        {
          kind: "write", key: ["סי♭", "major"], voices: ["cf Bb4 C5 Eb5 D5 F5 G5 Eb5 D5 C5 Bb4", "2 r Bb3 | A3 Bb3 | C4 Eb4 | F4 Bb4 | A4 D4 | Eb4 F4 | G4 C4 | D4 Eb4 | F4 A4 | Bb4"], open: [1],
          prompt: "מתחת לקאנטוס.",
        },
        {
          kind: "write", key: ["רה", "major"], voices: ["2 r D5 | A4 B4 | C#5 D5 | E5 B5 | A5 B5 | C#6 A5 | G5 F#5 | E5 B4 | C#5 A4 | B4 C#5 | D5", "cf D4 F#4 E4 G4 F#4 A4 B4 G4 F#4 E4 D4"], open: [0],
          prompt: "מעל הקאנטוס, עם לפחות שלושה דיסוננסים עוברים.", ask: { passing: 3 },
        },
        {
          kind: "write", key: ["לה", "minor"], voices: ["cf A4 C5 B4 D5 C5 E5 D5 C5 B4 A4", "2 r A4 | F4 E4 | D4 C4 | B3 D4 | E4 F4 | G4 A4 | B4 D4 | E4 F#4 | G#4 G#3 | A3"], open: [1],
          prompt: "מתחת לקאנטוס, במינור.",
        },
      ],
    },
    {
      id: "notebook",
      title: "למחברת",
      instructions: "משימה פתוחה, בלי בדיקה.",
      items: [
        {
          kind: "open",
          prompt: "קחו קול שכתבתם ביחידה 2, והפכו אותו למין שני.",
          steps: [
            "השאירו את הצלילים שלו על הפעמות החזקות, והוסיפו תו אחרי כל אחד.",
            "כתבו מעל כל תו חלש מה הוא עושה: עובר, עיקוף, חלוקה או אוקטבה.",
            "אם אותו תפקיד חוזר שלוש פעמים ברצף, חפשו פתרון אחר לאחת מהן.",
          ],
        },
      ],
    },
  ],
};
