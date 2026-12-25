import { CpWorkbook } from "../workbook/lineLogic";

/** Counterpoint, unit 20: the same voice leading in the music of five centuries. All original unless the text says otherwise. */
export const CP20: CpWorkbook = {
  unit: 20,
  title: "הובלת קולות לאורך הדורות",
  lede: "אותם מהלכים, במוזיקה מתקופות שונות.",
  exercises: [
    {
      id: "ear", title: "מאיזו תקופה?", instructions: "קטעים מקוריים, כל אחד בסגנון אחר.",
      items: [
        {kind: "ear", prompt: "מאיזו תקופה נשמע הקטע?", options: ["סביב 1550", "סביב 1700", "סביב 1790", "סביב 1880"], answer: 1, why: "תנועה שלא נעצרת, סקוונצה שיורדת, ובס שהולך כל הזמן ברבעים.", key: ["לה", "minor"], voices: ["x E5e F5e E5e C5e F5e G5e F5e D5e | D5e E5e D5e B4e E5e F5e E5e C5e | C5e D5e C5e A4e D5e E5e D5e B4e | B4e C5e B4e A4e G#4q B4q | A4w", "x A3q C4q D4q D3q | G3q B3q C4q C3q | F3q A3q B3q B2q | E3q G#3q E3h | A2w"], bpm: 88},
        {kind: "ear", prompt: "מאיזו תקופה נשמע הקטע?", options: ["סביב 1550", "סביב 1700", "סביב 1790", "סביב 1880"], answer: 0, why: "הקולות נכנסים בזה אחר זה עם אותו רעיון. ערכים ארוכים, ודיסוננסים מעטים ומוכנים.", key: ["סול", "major"], voices: ["x rw | D5h. E5q | F#5h D5h | G5h. F#5q | D5h D5h | E5h D5h | D5w", "x G4h. A4q | B4h G4h | A4h B4h | B4h. A4q | G4h B4h | G4h G4q F#4q | G4w", "x rw | rw | D3h G3h | G3h. A3q | B3h G3h | C4h D4h | G3w"], bpm: 116},
        {kind: "ear", prompt: "מאיזו תקופה נשמע הקטע?", options: ["סביב 1550", "סביב 1700", "סביב 1790", "סביב 1880"], answer: 3, why: "הבס יורד בחצאי טונים, והאקורדים משנים צבע בכל צעד.", key: ["מי♭", "major"], voices: ["x Eb5q. D5e F5h | G5q. F#5e Ab5h | Ab5h G5q F5q | Eb5w", "x Bb4w | Bb4h Eb5h~ | Eb5h Eb5q D5q | Bb4w", "x Eb3h D3h | Db3h C3h | Cb3h Bb2h | Eb3w"], bpm: 66},
        {kind: "ear", prompt: "מאיזו תקופה נשמע הקטע?", options: ["סביב 1550", "סביב 1700", "סביב 1790", "סביב 1880"], answer: 2, why: "מנגינה ברורה למעלה, וליווי של אקורדים מפורקים שמחליף אקורד פעם בתיבה.", key: ["סול", "major"], voices: ["x D5h B4q G4q | A4q. B4e C5h | B4q. C5e D5q G5q | D5q C5e B4e A4h | G4w", "x G3e D4e B3e D4e G3e D4e B3e D4e | F#3e D4e C4e D4e F#3e D4e C4e D4e | G3e D4e B3e D4e G3e D4e B3e D4e | D3e A3e F#3e A3e D3e C4e F#3e C4e | G3w"], bpm: 104},
      ],
    },
    {
      id: "tap", title: "מה מחזיק את הקו?", instructions: "הקישו רק על צלילי השלד.",
      items: [
        {kind: "tap", voice: 0, ask: [2, 8, 13, 18], prompt: "מצאו את הצליל שפותח כל תיבה מלאה. ארבעה צלילים.", why: "מי, ואז לה, סי, דו. מתחת לקישוטים יש עלייה פשוטה בצעדים. (ל׳ ואן בטהובן, ״לאליזה״)", key: ["לה", "minor"], meter: [3, 8], pickup: 0.5, bpm: 66, voices: ["x E5s D#5s | E5s D#5s E5s B4s D5s C5s | A4e rs C4s E4s A4s | B4e rs E4s G#4s B4s | C5e rs E4s E5s D#5s", "x re | re re re | A2s E3s A3s rs re | E2s E3s G#3s rs re | A2s E3s A3s rs re"]},
        {kind: "tap", voice: 1, ask: "skeleton", prompt: "הבס קופץ הרבה. הקישו על הצליל שפותח כל תיבה.", why: "לה, סול, פה, מי: ירידה בצעדים, ובסוף חזרה ללה. מה שביניהם קופץ בקוורטות.", key: ["לה", "minor"], voices: ["x E5e F5e E5e C5e F5e G5e F5e D5e | D5e E5e D5e B4e E5e F5e E5e C5e | C5e D5e C5e A4e D5e E5e D5e B4e | B4e C5e B4e A4e G#4q B4q | A4w", "x A3q C4q D4q D3q | G3q B3q C4q C3q | F3q A3q B3q B2q | E3q G#3q E3h | A2w"], bpm: 88, bones: {key: ["לה", "minor"], starts: false, ends: false, light: true, voices: ["1 A3 G3 F3 E3 A2"], of: [1]}},
        {kind: "tap", voice: 0, ask: "skeleton", prompt: "הפעם יש שכנים כרומטיים. צליל אחד לכל תיבה.", why: "לה, סול, פה, מי, פה. השכנים בחצי טון נשמעים רומנטיים, והקו עצמו פשוט לגמרי.", key: ["פה", "major"], voices: ["x A5q G#5e A5e C6q A5q | G5q F#5e G5e Bb5q G5q | F5q E5e F5e A5q F5q | E5h. G5q | F5w", "x F3h A3h | E3h C3h | D3h F3h | C3h Bb2h | A2w"], bpm: 76, bones: {key: ["פה", "major"], starts: false, ends: false, light: true, voices: ["1 A5 G5 F5 E5 F5"], of: [0]}},
      ],
    },
    {
      id: "dissonance", title: "איך הדיסוננס נכנס?", instructions: "הקשיבו למה שקורה לפניו ואחריו.",
      items: [
        {kind: "quiz", prompt: "איך מתנהג הדיסוננס המסומן?", options: ["עובר", "השהיה", "נכנס בלי הכנה", "נשאר בלי פתרון"], answer: 1, why: "מי כבר היה שם כקונסוננס, נשאר מעל הבס שזז, ויורד בצעד לרה.", piece: {key: ["פה", "major"], voices: ["x F5h E5h~ | E5h D5h | C5w", "x A4h G4h | A4h B4h | G4w", "x D4h C4h | F4h G4h | C4w"]}, marks: [[0, 2]]},
        {kind: "quiz", prompt: "איך מתנהג הדיסוננס המסומן?", options: ["עובר", "השהיה", "נכנס בלי הכנה", "נשאר בלי פתרון"], answer: 0, why: "רה מחבר בין מי לדו בצעדים.", piece: {key: ["דו", "major"], voices: ["x E5q D5q C5q G4q | A4h B4h | C5w", "x C4h E4h | F4h G4h | C4w"]}, marks: [[0, 1]]},
        {kind: "quiz", prompt: "איך מתנהג הדיסוננס המסומן?", options: ["עובר", "השהיה", "נכנס בלי הכנה", "נשאר בלי פתרון"], answer: 2, why: "סול נוחת על הפעמה מעל סי♭ ופה, ורק אחר כך יורד לפה. אפוג'טורה.", piece: {key: ["סי♭", "major"], voices: ["x D5q F5q G5q. F5e | F5h Eb5h | D5w", "x F4h F4h | A4h A4h | Bb4w", "x Bb3h Bb3h | C4h F3h | Bb3w"]}, marks: [[0, 2]]},
        {kind: "quiz", prompt: "איך מתנהג הדיסוננס המסומן?", options: ["עובר", "השהיה", "נכנס בלי הכנה", "נשאר בלי פתרון"], answer: 3, why: "פה♯ הוא ספטימה מעל סול. הוא פותח וסוגר, ואף אחד לא פותר אותו.", piece: {key: ["רה", "major"], voices: ["x F#5w | E5w | F#5w", "x B4w | C#5w | B4w", "x G3w | D3w | G3w"]}, marks: [[0, 0]]},
      ],
    },
    {
      id: "reduce", title: "איזה שלד?", instructions: "נגנו את הקטע, ואז את שלוש האפשרויות.",
      items: [
        {kind: "quiz", prompt: "מה השלד?", options: ["שלד א", "שלד ב", "שלד ג"], answer: 0, why: "המנגינה יורדת מ־{5} ל־{1}, צעד בכל תיבה. הליווי הוא שכן אחד ודומיננטה אחת.", piece: {key: ["סול", "major"], voices: ["x D5h B4q G4q | A4q. B4e C5h | B4q. C5e D5q G5q | D5q C5e B4e A4h | G4w", "x G3e D4e B3e D4e G3e D4e B3e D4e | F#3e D4e C4e D4e F#3e D4e C4e D4e | G3e D4e B3e D4e G3e D4e B3e D4e | D3e A3e F#3e A3e D3e C4e F#3e C4e | G3w"], bpm: 104}, scores: [{key: ["סול", "major"], starts: false, ends: false, light: true, voices: ["1 D5 C5 B4 A4 G4", "cf G3 F#3 G3 D3 G3"]}, {key: ["סול", "major"], starts: false, ends: false, light: true, voices: ["1 D5 E5 D5 A4 G4", "cf G3 C4 G3 D3 G3"]}, {key: ["סול", "major"], starts: false, ends: false, light: true, voices: ["1 B4 C5 D5 F#5 G5", "cf G3 F#3 B3 D3 G3"]}]},
        {kind: "quiz", prompt: "מה השלד?", options: ["שלד א", "שלד ב", "שלד ג"], answer: 2, why: "צעד למטה בכל תיבה בשני הקולות. הבס מגיע לכל תחנה דרך קפיצה של קוורטה.", piece: {key: ["לה", "minor"], voices: ["x E5e F5e E5e C5e F5e G5e F5e D5e | D5e E5e D5e B4e E5e F5e E5e C5e | C5e D5e C5e A4e D5e E5e D5e B4e | B4e C5e B4e A4e G#4q B4q | A4w", "x A3q C4q D4q D3q | G3q B3q C4q C3q | F3q A3q B3q B2q | E3q G#3q E3h | A2w"], bpm: 88}, scores: [{key: ["לה", "minor"], starts: false, ends: false, light: true, voices: ["2 E5 F5 | D5 E5 | B4 D5 | B4 G#4 | A4w", "2 A3 D4 | G3 C4 | E3 B3 | E3 E3 | A2w"]}, {key: ["לה", "minor"], starts: false, ends: false, light: true, voices: ["2 C5 F5 | B4 E5 | A4 F5 | G#4 B4 | A4w", "2 A3 D4 | G3 C4 | F3 B3 | E3 E3 | A2w"]}, {key: ["לה", "minor"], starts: false, ends: false, light: true, voices: ["2 E5 F5 | D5 E5 | C5 D5 | B4 G#4 | A4w", "2 A3 D4 | G3 C4 | F3 B3 | E3 E3 | A2w"]}]},
        {kind: "quiz", prompt: "מה השלד?", options: ["שלד א", "שלד ב", "שלד ג"], answer: 1, why: "הסופרן עולה בצעדים והבס יורד בחצאי טונים. שני הקולות נפתחים זה מזה כמו מניפה.", piece: {key: ["מי♭", "major"], voices: ["x Eb5q. D5e F5h | G5q. F#5e Ab5h | Ab5h G5q F5q | Eb5w", "x Eb3h D3h | Db3h C3h | Cb3h Bb2h | Eb3w"], bpm: 66}, scores: [{key: ["מי♭", "major"], starts: false, ends: false, light: true, voices: ["2 Eb5 F5 | G5 Ab5 | F5 D5 | Eb5w", "2 Eb3 D3 | C3 F3 | Bb2 Bb2 | Eb3w"]}, {key: ["מי♭", "major"], starts: false, ends: false, light: true, voices: ["2 Eb5 F5 | G5 Ab5 | Ab5 F5 | Eb5w", "2 Eb3 D3 | Db3 C3 | Cb3 Bb2 | Eb3w"]}, {key: ["מי♭", "major"], starts: false, ends: false, light: true, voices: ["2 G5 F5 | Eb5 Ab5 | Ab5 F5 | Eb5w", "2 Eb3 D3 | Db3 C3 | Cb3 Bb2 | Eb3w"]}]},
      ],
    },
    {
      id: "write", title: "לכתוב שלד", instructions: "רק צלילים שבאמת נשמעים בתיבה.",
      items: [
        {kind: "write", prompt: "קטע בסגנון המאה ה־16. כתבו את השלד של הסופרן, צליל אחד לתיבה.", open: [0], key: ["סול", "minor"], starts: false, ends: false, light: true, voices: ["1 D5 C5 Bb4 A4 G4", "1 G3 A3 G3 C3 G2"], over: {key: ["סול", "minor"], voices: ["x D5h. Eb5e D5e | C5h. D5e C5e | Bb4h. C5e Bb4e | A4h G4q F#4q | G4w", "x rh G4h | A4h F4h | G4h D4h | Eb4h D4h | D4w", "x G3h Bb3h | A3h F3h | G3h G3h | C3h D3h | G2w"], of: [0, 2], bpm: 112}, hints: {"0": [0]}, remark: "ירידה בצעדים מ־{5} עד {1}"},
        {kind: "write", prompt: "סונטה קלאסית. עכשיו גם הסופרן וגם הבס.", open: [0, 1], key: ["דו", "major"], starts: false, ends: false, light: true, voices: ["1 E5 D5 E5 D5 C5", "1 C4 B3 C4 G3 C4"], over: {key: ["דו", "major"], voices: ["x E5q. F5e E5q C5q | D5q. E5e D5q F5q | E5q. F5e G5q E5q | D5q C5e D5e B4h | C5w", "x C4e G4e E4e G4e C4e G4e E4e G4e | B3e G4e D4e G4e B3e G4e D4e G4e | C4e G4e E4e G4e C4e G4e E4e G4e | G3e F4e D4e F4e G3e F4e D4e F4e | C4e E4e G3e E4e C4h"], bpm: 108}, hints: {"0": [0], "1": [0]}, remark: "שכן למעלה ושכן למטה, ורק אז הקדנצה"},
        {kind: "write", prompt: "רומנטי, עם בס כרומטי. מצאו את תחנות הבס.", open: [1], key: ["פה", "minor"], starts: false, ends: false, light: true, voices: ["1 C5 Db5 C5 G4 Ab4", "1 F3 Db3 Ab2 C3 F2"], over: {key: ["פה", "minor"], voices: ["x C5q. B4e C5h | Db5q. C5e Db5h | C5q. B4e C5q Ab4q | G4h Bb4h | Ab4w", "x Ab4w | F4w~ | F4h Eb4h | E4w | F4w", "x F3h Eb3h | Db3h Bb2h | Ab2h A2h | Bb2h C3h | F2w"], of: [0, 2], bpm: 63}, hints: {"1": [0]}, remark: "הבס יורד באקורד פה מינור, פה–רה♭–לה♭, ומשם לדומיננטה"},
      ],
    },
    {
      id: "hunt", title: "מישהו טעה בשלד", instructions: "השוו לקטע. לפעמים הכול תקין.",
      items: [
        {kind: "hunt", plant: "stranger", why: "פה♯ לא נשמע בבס בתיבה 4. הבס שם הוא לה.", key: ["רה", "major"], starts: false, ends: false, light: true, voices: ["1 F#5 E5 D5 C#5 D5", "1 D4 C#4 B3 F#3 D4"], over: {key: ["רה", "major"], voices: ["x F#5e G5e F#5e E5e D5q F#5q | E5e F#5e E5e D5e C#5q E5q | D5e E5e D5e C#5e B4q D5q | C#5e D5e C#5e B4e A4q C#5q | D5w", "x D4q F#4q A4q F#4q | C#4q E4q A4q E4q | B3q D4q F#4q D4q | A3q C#4q E4q C#4q | D4w"], bpm: 88}, fix: ["1 F#5 E5 D5 C#5 D5", "1 D4 C#4 B3 A3 D4"]},
        {kind: "hunt", plant: null, why: "השלד נכון. חצאי הטונים במנגינה הם שכנים, ולא שייכים אליו.", key: ["מי♭", "major"], starts: false, ends: false, light: true, voices: ["1 G5 Ab5 G5 F5 Eb5", "1 Eb3 F3 Eb3 Bb2 Eb3"], over: {key: ["מי♭", "major"], voices: ["x G5q. F#5e G5h | Ab5q. G5e Ab5h | G5q. F#5e G5q Eb5q | F5q. E5e F5h | Eb5w", "x Eb3h G3h | F3h D3h | Eb3h C3h | Bb2h D3h | Eb3w"], bpm: 72}},
        {kind: "hunt", plant: "stranger", why: "מי נשמע בתיבה 3 רק בקול האמצעי, אוקטבה למעלה. הבס שם הוא לה.", key: ["לה", "minor"], starts: false, ends: false, light: true, voices: ["1 E5 D5 C5 B4 A4", "1 A3 B3 E3 D3 A2"], over: {key: ["לה", "minor"], voices: ["x E5h. F5e E5e | D5h. E5e D5e | C5h. D5e C5e | B4h A4q G#4q | A4w", "x rh A4h | B4h G4h | A4h E4h | F4h E4h | E4w", "x A3h C4h | B3h G3h | A3h A3h | D3h E3h | A2w"], of: [0, 2], bpm: 112}, fix: ["1 E5 D5 C5 B4 A4", "1 A3 B3 A3 D3 A2"]},
        {kind: "hunt", plant: "stranger", why: "המנגינה מסיימת על סי♭. רה כבר לא נשמע בה בתיבה האחרונה.", key: ["סי♭", "major"], starts: false, ends: false, light: true, voices: ["1 D5 C5 D5 C5 D5", "1 Bb3 A3 Bb3 F3 Bb3"], over: {key: ["סי♭", "major"], voices: ["x D5q. Eb5e D5q Bb4q | C5q. D5e C5q Eb5q | D5q. Eb5e F5q D5q | C5q Bb4e C5e A4h | Bb4w", "x Bb3e F4e D4e F4e Bb3e F4e D4e F4e | A3e F4e C4e F4e A3e F4e C4e F4e | Bb3e F4e D4e F4e Bb3e F4e D4e F4e | F3e Eb4e C4e Eb4e F3e Eb4e C4e Eb4e | Bb3e D4e F3e D4e Bb3h"], bpm: 108}, fix: ["1 D5 C5 D5 C5 Bb4", "1 Bb3 A3 Bb3 F3 Bb3"]},
      ],
    },
    {
      id: "notebook", title: "למחברת", instructions: "משימה פתוחה, בלי בדיקה.",
      items: [
        {kind: "open", prompt: "בחרו שתי יצירות שאתם מנגנים, משתי תקופות שונות, וקחו מכל אחת ארבע תיבות.", steps: ["כתבו רק את הבס ואת הקול העליון, צליל או שניים לתיבה.", "סמנו כל דיסוננס: מוכן, עובר, או נכנס בלי הכנה.", "חפשו מהלך שמופיע בשתיהן.", "נגנו את השלד של האחת, ונסו להלביש אותו בסגנון של השנייה."]},
      ],
    },
  ],
};
