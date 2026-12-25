import { CpWorkbook } from "../workbook/lineLogic";

/** Counterpoint, unit 16: one chorale phrase. All original unless the text says otherwise. */
export const CP16: CpWorkbook = {
  unit: 16,
  title: "הכורל: פרזה אחת",
  lede: "סופרן, בס, ומה שביניהם.",
  exercises: [
    {
      id: "ear", title: "איך זה נגמר?", instructions: "האזינו לפרזה שלמה, וחכו לשני הצלילים האחרונים בבס.",
      items: [
        {kind: "ear", prompt: "איך הפרזה נגמרת?", options: ["שלמה", "חצי", "הטעיה"], answer: 1, why: "הבס נעצר על לה, {5} של רה מינור.", key: ["רה", "minor"], pickup: 1, bpm: 72, chorale: true, voices: ["x A4q | D5 C5 Bb4 A4 | G4 F4 E4h", "x F4q | F4 F4 F4 E4 | D4 D4 E4h", "x A3q | Bb3 C4 D4 C4 | D4 D4 C#4h", "x D3q | Bb2 A2 Bb2 C3 | Bb2 D3 A2h"]},
        {kind: "ear", prompt: "איך הפרזה נגמרת?", options: ["שלמה", "חצי", "הטעיה"], answer: 0, why: "דו ואחריו פה בבס: {5-1}.", key: ["פה", "major"], pickup: 1, bpm: 72, chorale: true, voices: ["x A4q | A4 Bb4 C5 A4 | G4 G4 F4h", "x C4q | C4 D4 C4 C4 | D4 E4 F4h", "x F3q | E3 F3 G3 A3 | Bb3 Bb3 A3h", "x F2q | A2 D3 E3 F3 | Bb2 C3 F2h"]},
        {kind: "ear", prompt: "איך הפרזה נגמרת?", options: ["שלמה", "חצי", "הטעיה"], answer: 2, why: "הסופרן מגיע לדו, אבל הבס עולה מסול ללה.", key: ["דו", "major"], pickup: 1, bpm: 72, chorale: true, voices: ["x E5q | D5 C5 D5 E5 | F5 D5 C5h", "x G4q | G4 A4 G4 G4 | A4 B4 A4h", "x C4q | D4 E4 F4 E4 | D4 F4 E4h", "x C3q | B2 A2 B2 C3 | F2 G2 A2h"]},
        {kind: "ear", prompt: "אותה מלודיה עם שלושה בסים. איזה מהם מתנגן?", options: ["א", "ב", "ג"], answer: 0, why: "הבס יורד בצעדים מסול, בדצימות עם המלודיה.", key: ["סול", "minor"], pickup: 1, bpm: 72, chorale: true, voices: ["x G4q | Bb4 A4 G4 C5 | Bb4 A4 G4h", "x G3q | G3 F3 Eb3 C3 | D3 D3 G2h"], scores: [["x G4q | Bb4 A4 G4 C5 | Bb4 A4 G4h", "x G3q | G3 F3 Eb3 C3 | D3 D3 G2h"], ["x G4q | Bb4 A4 G4 C5 | Bb4 A4 G4h", "x G3q | Eb3 F3 G3 A3 | G3 D3 G2h"], ["x G4q | Bb4 A4 G4 C5 | Bb4 A4 G4h", "x G3q | G2 D3 G2 A2 | G2 D3 G2h"]]},
      ],
    },
    {
      id: "label", title: "מה עושה כל שמינית", instructions: "סמנו רק צלילים שלא שייכים לאקורד.",
      items: [
        {kind: "label", prompt: "הסופרן מקושט. מה כל צליל זר עושה?", ask: "given", voice: 0, palette: ["עובר", "שכן", "השהיה", "אנטיציפציה"], answers: ["-", "עובר", "-", "-", "-", "עובר", "-", "השהיה", "-", "-", "אנטיציפציה", "-"], why: "פעמיים דו מחבר את רה לסי♭. אחר כך סי♭ מאחר לרדת ללה, וסול מקדים את האקורד האחרון.", key: ["סול", "minor"], pickup: 1, bpm: 72, voices: ["x D5e C5e | Bb4q C5q D5e C5e Bb4q~ | Bb4e A4e A4e G4e G4h", "x G4q | G4q F4q F#4q G4q | F4q F#4q G4h", "x Bb3q | Bb3q A3q A3q G3q | A3q A3q Bb3h", "x G2q | G3q A3q D3q Eb3q | F3q D3q G2h"]},
        {kind: "label", prompt: "ועכשיו כאן. שימו לב לקשתות.", ask: "given", voice: 0, palette: ["עובר", "שכן", "השהיה", "אנטיציפציה"], answers: ["-", "השהיה", "-", "-", "השהיה", "-", "-", "-", "שכן", "-", "אנטיציפציה", "-"], why: "שתי השהיות שיורדות בצעד, שכן אחד, ולפני הסוף לה שמגיע מוקדם.", key: ["לה", "major"], pickup: 1, bpm: 72, voices: ["x C#5q~ | C#5e B4e A4q~ A4e G#4e A4q | B4e C#5e B4e A4e A4h", "x E4q | E4q E4q D4q E4q | F#4q E4q C#4h", "x A3q | B3q C#4q B3q A3q | A3q G#3q F#3h", "x A2q | G#2q A2q B2q C#3q | D3q E3q F#3h"]},
      ],
    },
    {
      id: "reduce", title: "מורידים את הקישוט", instructions: "כתבו רק צלילים שנשמעים בקטע באותה פעמה.",
      items: [
        {kind: "write", prompt: "הבס רץ בשמיניות. השאירו צליל אחד לכל פעמה, כך שיתאים לסופרן.", open: [1], key: ["פה", "major"], pickup: 1, bpm: 72, chorale: true, voices: ["x A4q | A4 Bb4 C5 A4 | G4 G4 F4h", "x F3q | F3 D3 E3 F3 | Bb2 C3 F3h"], over: {key: ["פה", "major"], pickup: 1, bpm: 72, voices: ["x A4q | A4q Bb4q C5q A4q | G4q G4q F4h", "x F3e G3e | F3e E3e D3e F3e E3e G3e F3e D3e | Bb2e D3e C3e E3e F3h"], under: "תו מול תו"}, hints: {"1": [0]}, remark: "בכל פעמה יש צליל אחד או שניים שמתאימים"},
        {kind: "write", prompt: "הפעם הסופרן מקושט. מצאו את המלודיה שמתחת לקישוטים.", open: [0], key: ["רה", "minor"], pickup: 1, bpm: 72, chorale: true, voices: ["x A4q | D5 C5 Bb4 A4 | G4 F4 E4h", "x D3q | Bb2 A2 G2 F2 | G2 D3 A2h"], over: {key: ["רה", "minor"], pickup: 1, bpm: 72, voices: ["x A4e C5e | D5q C5e D5e Bb4e C5e A4e Bb4e | G4e A4e F4e G4e E4h", "x D3q | Bb2q A2q G2q F2q | G2q D3q A2h"], under: "תו מול תו"}, hints: {"0": [0]}, remark: "שישה צעדים בירידה, מרה עד מי"},
      ],
    },
    {
      id: "bass", title: "בס למלודיה", instructions: "יש הרבה פתרונות. הבדיקה מקבלת כל בס תקין.",
      items: [
        {kind: "write", prompt: "כתבו בס לפרזה. סיימו בקדנצה שלמה, ולכו בצעדים לפחות שלוש פעמים.", open: [1], key: ["סול", "major"], pickup: 1, bpm: 72, chorale: true, voices: ["x B4q | B4 C5 D5 B4 | A4 A4 G4h", "x G3q | G3 A3 B3 G3 | C3 D3 G2h"], ask: {cadence: "full", flow: 3}, hints: {"1": [0]}, remark: "כאן הבס עולה עם המלודיה בדצימות"},
        {kind: "write", prompt: "אותה מלודיה. הפעם התיבה הראשונה מתחילה במי, והבס יוצא לדרך אחרת.", open: [1], key: ["סול", "major"], pickup: 1, bpm: 72, chorale: true, voices: ["x B4q | B4 C5 D5 B4 | A4 A4 G4h", "x G3q | E3 C3 B2 G2 | A2 D3 G2h"], ask: {cadence: "full", must: {"1": "E"}}, hints: {"1": [0]}, remark: "הבס יורד בזמן שהמלודיה עולה"},
        {kind: "write", prompt: "במינור. הפרזה נעצרת על {5}.", open: [1], key: ["רה", "minor"], pickup: 1, bpm: 72, chorale: true, voices: ["x A4q | F4 G4 A4 Bb4 | A4 F4 E4h", "x D3q | D3 E3 F3 G3 | F3 D3 A2h"], ask: {cadence: "half", flow: 3}, hints: {"1": [0]}, remark: "הבס מתחיל אוקטבה וקווינטה מתחת למלודיה, ועולה איתה"},
        {kind: "write", prompt: "סיימו בהטעיה: הסופרן מגיע הביתה, והבס לא.", open: [1], key: ["סי♭", "major"], pickup: 1, bpm: 72, chorale: true, voices: ["x D5q | C5 Bb4 A4 Bb4 | C5 C5 Bb4h", "x Bb2q | C3 D3 Eb3 D3 | Eb3 F3 G3h"], ask: {cadence: "deceptive", flow: 3}, hints: {"1": [0]}, remark: "הבס עולה כמעט כל הדרך בצעדים"},
      ],
    },
    {
      id: "inner", title: "אלט וטנור", instructions: "המסגרת נתונה. חפשו את הצליל הקרוב.",
      items: [
        {kind: "write", prompt: "האלט חסר. השלימו את האקורדים בקו שקל לשיר.", open: [1], key: ["דו", "major"], pickup: 1, bpm: 72, chorale: true, voices: ["x G4q | C5 D5 E5 C5 | D5 B4 C5h", "x E4q | F4 F4 E4 E4 | D4 D4 E4h", "x G3q | A3 G3 G3 G3 | A3 G3 G3h", "x C3q | A2 B2 C3 E3 | F3 G3 C3h"], hints: {"1": [0]}, remark: "האלט נע בין רה לפה בלבד"},
        {kind: "write", prompt: "ועכשיו הטנור. קראו קודם אילו צלילים כבר יש בכל אקורד.", open: [2], key: ["מי", "minor"], pickup: 1, bpm: 72, chorale: true, voices: ["x B4q | B4 C5 B4 A4 | G4 F#4 E4h", "x E4q | F#4 E4 D4 E4 | E4 D#4 E4h", "x G3q | F#3 G3 F#3 E3 | E3 F#3 G3h", "x E3q | D3 C3 D3 C3 | E3 B2 E2h"], hints: {"2": [0]}, remark: "טנור בצעדים מתחילתו ועד סופו"},
        {kind: "write", prompt: "אלט וטנור יחד. התו הראשון והאחרון כבר כתובים.", open: [1, 2], key: ["פה", "major"], pickup: 1, bpm: 72, chorale: true, voices: ["x C5q | C5 D5 C5 Bb4 | A4 G4 F4h", "x F4q | G4 F4 F4 G4 | F4 E4 F4h", "x A3q | G3 A3 C4 D4 | C4 C4 A3h", "x F3q | E3 D3 A2 Bb2 | C3 C3 F2h"], hints: {"1": [0, 7], "2": [0, 7]}, remark: "זאת הפרזה שפתחה את השיעור, בסולם אחר"},
      ],
    },
    {
      id: "hunt", title: "מה לא מסתדר?", instructions: "לפעמים הכול תקין.",
      items: [
        {kind: "hunt", plant: "parallel-fifths", why: "הסופרן והטנור עולים יחד מקווינטה לקווינטה. בטנור צריך להישאר על פה.", key: ["סי♭", "major"], pickup: 1, bpm: 72, chorale: true, voices: ["x F4q | Bb4 C5 D5 Bb4 | C5 A4 Bb4h", "x D4q | Eb4 Eb4 D4 D4 | C4 C4 D4h", "x F3q | G3 F3 G3 F3 | G3 F3 F3h", "x Bb2q | G2 A2 Bb2 D3 | Eb3 F3 Bb2h"], fix: ["x F4q | Bb4 C5 D5 Bb4 | C5 A4 Bb4h", "x D4q | Eb4 Eb4 D4 D4 | C4 C4 D4h", "x F3q | G3 F3 F3 F3 | G3 F3 F3h", "x Bb2q | G2 A2 Bb2 D3 | Eb3 F3 Bb2h"]},
        {kind: "hunt", plant: "melodic", why: "דו–רה♯ באלט הוא סקונדה מוגדלת. ממי יורדים לרה♯ בצעד קטן.", key: ["מי", "minor"], pickup: 1, bpm: 72, chorale: true, voices: ["x B4q | B4 C5 B4 A4 | G4 F#4 E4h", "x E4q | F#4 E4 D4 E4 | C4 D#4 E4h", "x G3q | F#3 G3 F#3 E3 | E3 F#3 G3h", "x E3q | D3 C3 D3 C3 | E3 B2 E2h"], fix: ["x B4q | B4 C5 B4 A4 | G4 F#4 E4h", "x E4q | F#4 E4 D4 E4 | E4 D#4 E4h", "x G3q | F#3 G3 F#3 E3 | E3 F#3 G3h", "x E3q | D3 C3 D3 C3 | E3 B2 E2h"]},
        {kind: "hunt", plant: null, why: "הכול תקין. הבס והסופרן עולים יחד בדצימות, וזה מותר.", key: ["סול", "major"], pickup: 1, bpm: 72, chorale: true, voices: ["x D5q | B4 C5 D5 E5 | D5 C5 B4h", "x B4q | B4 A4 G4 G4 | A4 A4 G4h", "x G4q | G4 F#4 G4 G4 | F#4 F#4 G4h", "x G2q | G3 A3 B3 C4 | C3 D3 G2h"]},
        {kind: "hunt", plant: "doubled-leading-tone", why: "מי נמצא גם באלט וגם בטנור. הוא הצליל המוביל, ורק קול אחד מקבל אותו.", key: ["פה", "major"], pickup: 1, bpm: 72, chorale: true, voices: ["x A4q | A4 Bb4 C5 A4 | G4 G4 F4h", "x C4q | C4 D4 C4 C4 | D4 E4 F4h", "x F3q | E3 F3 G3 A3 | Bb3 E3 A3h", "x F2q | A2 D3 E3 F3 | Bb2 C3 F2h"], fix: ["x A4q | A4 Bb4 C5 A4 | G4 G4 F4h", "x C4q | C4 D4 C4 C4 | D4 E4 F4h", "x F3q | E3 F3 G3 A3 | Bb3 Bb3 A3h", "x F2q | A2 D3 E3 F3 | Bb2 C3 F2h"]},
        {kind: "hunt", plant: "leading-tone", why: "סול♯ בסופרן קפץ לדו. בקול חיצוני הוא חייב לעלות ללה.", key: ["לה", "minor"], pickup: 1, bpm: 72, chorale: true, voices: ["x E5q | C5 D5 C5 B4 | A4 G#4 C5h", "x E4q | E4 E4 E4 D4 | E4 E4 E4h", "x C4q | C4 B3 A3 G#3 | A3 B3 C4h", "x A2q | C3 G#2 A2 B2 | C3 E3 A2h"], fix: ["x E5q | C5 D5 C5 B4 | A4 G#4 A4h", "x E4q | E4 E4 E4 D4 | E4 E4 E4h", "x C4q | C4 B3 A3 G#3 | A3 B3 C4h", "x A2q | C3 G#2 A2 B2 | C3 E3 A2h"]},
      ],
    },
    {
      id: "notebook", title: "למחברת", instructions: "משימה פתוחה, בלי בדיקה.",
      items: [
        {kind: "open", prompt: "בחרו כורל שאתם מכירים, ונגנו רק את הפרזה הראשונה.", steps: ["כתבו את הסופרן והבס בלבד, צליל אחד לכל פעמה.", "סמנו מה עושה כל שמינית שהשמטתם.", "כתבו בס אחר לאותה מלודיה, עם אותה קדנצה.", "השלימו אלט וטנור, ובסוף הוסיפו שתי שמיניות ולא יותר."]},
      ],
    },
  ],
};
