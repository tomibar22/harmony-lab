import { CpWorkbook } from "../workbook/lineLogic";

/** Counterpoint, unit 17: the complete chorale. All original unless the text says otherwise. */
export const CP17: CpWorkbook = {
  unit: 17,
  title: "הכורל השלם",
  lede: "מהיעדים אל הצלילים.",
  exercises: [
    {
      id: "ear", title: "לאן הגענו?", instructions: "שתי פרזות. הקשיבו לאקורד שמתחת לפרמטה הראשונה.",
      items: [
        {kind: "ear", prompt: "על מה נעצרת הפרזה הראשונה?", options: ["על הטוניקה", "על {5}", "על דומיננטה משנית"], answer: 1, why: "הבס הולך מלה למי, ואין צליל זר לסולם. זאת חצי קדנצה.", key: ["לה", "major"], pickup: 1, bpm: 76, chorale: true, halts: [7, 15], voices: ["x C#5q | E5 D5 C#5 B4 | C#5 A4 B4q B4q | C#5 D5 C#5 B4 | A4 G#4 A4q", "x A4q | G#4 G#4 A4 G#4 | A4 A4 G#4q E4q | E4 E4 E4 E4 | E4 D4 C#4q", "x C#4q | D4 D4 E4 D4 | C#4 C#4 B3q B3q | A3 B3 A3 B3 | C#4 B3 A3q", "x A3q | B3 B2 A2 B2 | A2 A3 E3q G#3q | A3 G#3 A3 G#3 | A3 E3 A2q"]},
        {kind: "ear", prompt: "על מה נעצרת הפרזה הראשונה?", options: ["על הטוניקה", "על {5}", "על דומיננטה משנית"], answer: 0, why: "פה ואחריו סי♭ בבס. הפרזה הראשונה כבר סגורה.", key: ["סי♭", "major"], pickup: 1, bpm: 76, chorale: true, halts: [7, 15], voices: ["x F4q | D4 Eb4 F4 G4 | F4 Eb4 D4q F4q | Bb4 A4 G4 F4 | G4 A4 Bb4q", "x D4q | D4 C4 Bb3 Bb3 | Bb3 C4 D4q D4q | D4 D4 D4 C4 | D4 Eb4 D4q", "x Bb3q | Bb3 A3 Bb3 Bb3 | Bb3 A3 Bb3q Bb3q | Bb3 C4 Bb3 C4 | Bb3 C4 Bb3q", "x Bb3q | Bb2 C3 D3 Eb3 | D3 F3 Bb2q Bb3q | G3 F#3 G3 A3 | G3 F3 Bb2q"]},
        {kind: "ear", prompt: "על מה נעצרת הפרזה הראשונה?", options: ["על הטוניקה", "על {5}", "על דומיננטה משנית"], answer: 2, why: "סול♯ לא שייך לדו מז׳ור. הוא מושך ללה, והפרזה הבאה מתחילה שם.", key: ["דו", "major"], pickup: 1, bpm: 76, chorale: true, halts: [7, 15], voices: ["x E5q | D5 C5 D5 E5 | D5 C5 B4q C5q | D5 E5 F5 E5 | D5 D5 C5q", "x G4q | G4 A4 G4 G4 | G4 A4 G#4q A4q | G4 G4 F4 G4 | G4 F4 E4q", "x C4q | D4 E4 D4 C4 | D4 E4 E4q E4q | D4 C4 B3 C4 | B3 B3 C4q", "x C3q | B2 A2 B2 C3 | B2 A2 E3q A2q | B2 C3 D3 E3 | F3 G3 C3q"]},
        {kind: "ear", prompt: "לאן מגיעה הפרזה הראשונה?", options: ["פה מז׳ור", "רה מינור", "סול מינור"], answer: 0, why: "הבס יורד מדו לפה. המז׳ור המקביל, באמצע כורל ברה מינור.", key: ["רה", "minor"], pickup: 1, bpm: 76, chorale: true, halts: [7, 15], voices: ["x E4q | F4 G4 A4 Bb4 | A4 G4 F4q A4q | C5 Bb4 A4 G4 | A4 Bb4 A4q", "x C#4q | D4 C#4 D4 D4 | D4 E4 F4q F4q | F4 G4 F4 G4 | F4 G4 E4q", "x A3q | A3 A3 A3 G3 | A3 Bb3 A3q A3q | A3 C4 C4 C4 | C4 D4 C#4q", "x A3q | D3 E3 F3 G3 | F3 C3 F2q F2q | F2 E2 F2 E2 | A2 G2 A2q"], starts: false},
      ],
    },
    {
      id: "label", title: "ארבע עצירות", instructions: "בכל כורל סמנו רק את צלילי הבס שמתחת לפרמטות.",
      items: [
        {kind: "label", prompt: "איך כל פרזה נגמרת? סמנו את התו האחרון שלה בבס.", ask: "given", voice: 3, palette: ["חצי", "סגירה בבית", "סגירה במקום אחר"], answers: ["-", "-", "-", "-", "-", "-", "-", "סגירה בבית", "-", "-", "-", "-", "-", "-", "-", "סגירה במקום אחר", "-", "-", "-", "-", "-", "-", "-", "חצי", "-", "-", "-", "-", "-", "-", "-", "סגירה בבית"], why: "לה בא פעמיים. בפעם הראשונה מוביל אליו סול♯, ולכן הוא מקום בפני עצמו. בפעם השנייה הוא רק {5}.", key: ["רה", "major"], pickup: 1, bpm: 76, chorale: true, halts: [7, 15, 23, 31], voices: ["x A4q | F#4 G4 A4 B4 | A4 G4 F#4q A4q | B4 C#5 D5 B4 | A4 G#4 A4q A4q | D5 C#5 B4 A4 | G4 F#4 E4q A4q | F#4 G4 A4 G4 | F#4 E4 D4q", "x F#4q | F#4 E4 D4 D4 | E4 E4 D4q E4q | E4 E4 D4 D4 | D4 D4 C#4q C#4q | D4 E4 E4 E4 | E4 D4 E4q E4q | D4 C#4 D4 C#4 | D4 C#4 D4q", "x D4q | D4 C#4 D4 D4 | C#4 C#4 D4q C#4q | B3 A3 A3 G3 | A3 B3 A3q A3q | A3 A3 B3 C#4 | C#4 D4 C#4q C#4q | B3 A3 A3 A3 | A3 G3 F#3q", "x D3q | D3 E3 F#3 G3 | G2 A2 D3q A2q | G#2 A2 F#2 G2 | F#2 E2 A2q A3q | F#3 A3 G#3 A3 | A2 D3 A3q A2q | B2 E3 F#3 E3 | D3 A2 D3q"]},
        {kind: "label", prompt: "איך כל פרזה נגמרת? סמנו את התו האחרון שלה בבס.", ask: "given", voice: 3, palette: ["חצי", "סגירה בבית", "סגירה במקום אחר"], answers: ["-", "-", "-", "-", "-", "-", "-", "חצי", "-", "-", "-", "-", "-", "-", "-", "סגירה במקום אחר", "-", "-", "-", "-", "-", "-", "-", "חצי", "-", "-", "-", "-", "-", "-", "-", "סגירה בבית"], why: "חצי, מז׳ור מקביל, חצי, טוניקה. הפרזה השנייה מגיעה לסול מז׳ור.", key: ["מי", "minor"], pickup: 1, bpm: 76, chorale: true, halts: [7, 15, 23, 31], voices: ["x B4q | G4 A4 B4 C5 | B4 A4 B4q B4q | D5 C5 B4 A4 | B4 A4 G4q G4q | A4 B4 C5 B4 | A4 G4 F#4q B4q | C5 B4 A4 G4 | G4 F#4 E4q", "x G4q | G4 F#4 F#4 E4 | F#4 E4 F#4q G4q | A4 A4 G4 A4 | G4 F#4 G4q G4q | F#4 E4 E4 E4 | E4 E4 D#4q D#4q | D4 E4 D#4 E4 | D4 D#4 E4q", "x E4q | D4 C4 D4 E4 | D4 E4 D#4q E4q | F#4 E4 D4 E4 | D4 C4 B3q B3q | C4 B3 A3 B3 | C4 B3 B3q B3q | A3 G3 A3 B3 | B3 A3 G3q", "x E2q | B2 A2 D3 C3 | D3 C3 B2q E3q | D3 A2 B2 C3 | B2 D3 G2q E2q | A2 G2 A2 G2 | A2 E3 B3q B2q | F#2 G2 F#2 E2 | G2 B2 E2q"]},
      ],
    },
    {
      id: "connect", title: "לחבר פרזות", instructions: "מקבילות אסורות גם מעבר לפרמטה.",
      items: [
        {kind: "write", prompt: "הסוף של פרזה אחת והתחלה של הבאה. השלימו את הבס בין שתיהן.", open: [1], key: ["סול", "major"], pickup: 1, bpm: 76, chorale: true, halts: [7, 15], voices: ["x B4q | A4 B4 C5 B4 | A4 A4 B4q D5q | C5 B4 A4 B4 | A4 F#4 G4q", "x G3q | F#3 G3 A3 G3 | D3 C3 B2q G2q | A2 G2 D3 G3 | D3 D3 G2q"], hints: {"1": [0, 1, 2, 3, 4, 12, 13, 14, 15]}, remark: "הבס יורד לקראת הפרמטה, והפרזה הבאה יוצאת מסול"},
        {kind: "write", prompt: "הפרזה הראשונה נעצרת על {5}. כתבו את הסוף שלה ואת הדרך אל הסיום.", open: [1], key: ["סי♭", "major"], pickup: 1, bpm: 76, chorale: true, halts: [7, 15], voices: ["x D5q | C5 Bb4 A4 Bb4 | D5 C5 C5q D5q | Eb5 D5 C5 Bb4 | C5 A4 Bb4q", "x Bb2q | Eb3 D3 C3 Bb2 | G2 A2 F3q D3q | C3 Bb2 C3 D3 | Eb3 F3 Bb2q"], ask: {goals: [[7, "F"]]}, hints: {"1": [0, 1, 2, 3, 4, 13, 14, 15]}, remark: "הבס עולה מדו עד פה בצעדים"},
      ],
    },
    {
      id: "goals", title: "בס לפי יעדים", instructions: "היעד של כל פרזה כתוב בהוראה. הדרך אליו שלכם.",
      items: [
        {kind: "write", prompt: "שתי פרזות. הראשונה נשארת בפה, השנייה נעצרת על דו.", open: [1], key: ["פה", "major"], pickup: 1, bpm: 76, chorale: true, halts: [7, 15], voices: ["x C5q | A4 Bb4 C5 D5 | C5 Bb4 A4q C5q | D5 C5 Bb4 A4 | G4 A4 G4q", "x F3q | A3 G3 C4 Bb3 | A3 G3 F3q E3q | D3 A3 G3 F3 | E3 F3 C3q"], ends: false, ask: {goals: [[7, "F"], [15, "C"]]}, hints: {"1": [0]}, remark: "התחלה מפה, סוף ראשון על פה, סוף שני על דו"},
        {kind: "write", prompt: "במינור. הפרזה הראשונה נעצרת על סול, והשנייה מגיעה לסי♭, המז׳ור המקביל.", open: [1], key: ["סול", "minor"], pickup: 1, bpm: 76, chorale: true, halts: [7, 15], voices: ["x G4q | Bb4 A4 G4 A4 | Bb4 C5 D5q D5q | F5 Eb5 D5 C5 | D5 C5 Bb4q", "x G3q | G2 A2 Bb2 C3 | D3 Eb3 G3q F3q | Bb2 C3 D3 Eb3 | D3 F3 Bb2q"], ends: false, ask: {goals: [[7, "G"], [15, "Bb"]]}, hints: {"1": [0]}, remark: "בדרך לסי♭ הצליל פה חוזר להיות בקר"},
        {kind: "write", prompt: "כורל שלם. היעדים: דו, סול, לה, דו. כתבו קודם אותם, ורק אחר כך את השאר.", open: [1], key: ["דו", "major"], pickup: 1, bpm: 76, chorale: true, halts: [7, 15, 23, 31], voices: ["x G4q | C5 B4 A4 G4 | A4 B4 C5q C5q | D5 E5 D5 C5 | B4 A4 G4q G4q | A4 B4 C5 D5 | C5 B4 A4q A4q | B4 C5 D5 E5 | D5 D5 C5q", "x C3q | E3 D3 C3 B2 | A2 G2 C3q C3q | B2 C3 B2 A2 | G2 D3 G3q E3q | F3 G3 A3 B3 | A3 E3 A2q A2q | G2 C3 B2 A2 | F2 G2 C3q"], ask: {goals: [[7, "C"], [15, "G"], [23, "A"], [31, "C"]]}, hints: {"1": [0]}, remark: "ארבעה יעדים, ובין כל שניים קו פשוט"},
      ],
    },
    {
      id: "twice", title: "אותה מלודיה פעמיים", instructions: "הסופרן זהה. הבס והסיום משתנים.",
      items: [
        {kind: "write", prompt: "בפעם הראשונה: סיימו בהטעיה, כדי שהחזרה תהיה מתבקשת.", open: [1], key: ["רה", "major"], pickup: 1, bpm: 76, chorale: true, halts: [7], voices: ["x A4q | B4 A4 G4 F#4 | E4 E4 D4h", "x D3q | G3 F#3 E3 F#3 | G3 A3 B3h"], ask: {cadence: "deceptive"}, hints: {"1": [0]}, remark: "הבס יורד עם המלודיה בדצימות, ובסוף עולה מלה לסי"},
        {kind: "write", prompt: "אותה מלודיה בפעם השנייה: סיימו בקדנצה שלמה.", open: [1], key: ["רה", "major"], pickup: 1, bpm: 76, chorale: true, halts: [7], voices: ["x A4q | B4 A4 G4 F#4 | E4 E4 D4h", "x D3q | G2 F#2 E2 F#2 | G2 A2 D3h"], ask: {cadence: "full"}, hints: {"1": [0]}, remark: "{5-1} בבס, והמלודיה נסגרת"},
        {kind: "write", prompt: "הסופרן מסיים בדו. בפעם הראשונה נסו להגיע למז׳ור המקביל.", open: [1], key: ["לה", "minor"], pickup: 1, bpm: 76, chorale: true, halts: [7], voices: ["x E5q | D5 C5 B4 C5 | D5 B4 C5h", "x A2q | B2 C3 D3 E3 | F3 G3 C3h"], ends: false, ask: {goals: [[7, "C"]]}, hints: {"1": [0]}, remark: "סול בקר מוביל אל דו"},
        {kind: "write", prompt: "ועכשיו, עם אותו סופרן, הביתה.", open: [1], key: ["לה", "minor"], pickup: 1, bpm: 76, chorale: true, halts: [7], voices: ["x E5q | D5 C5 B4 C5 | D5 B4 C5h", "x A2q | B2 C3 D3 E3 | D3 E3 A2h"], ask: {goals: [[7, "A"]]}, hints: {"1": [0]}, remark: "דו בסופרן הוא עכשיו {3} מעל הטוניקה"},
      ],
    },
    {
      id: "inner", title: "אלט וטנור", instructions: "המסגרת נתונה. חפשו את הצליל הקרוב.",
      items: [
        {kind: "write", prompt: "האלט חסר בשתי הפרזות. שימו לב לצליל המוביל לפני כל קדנצה.", open: [1], key: ["רה", "minor"], pickup: 1, bpm: 76, chorale: true, halts: [7, 15], voices: ["x A4q | F4 G4 A4 Bb4 | A4 G4 A4q A4q | Bb4 A4 G4 F4 | E4 E4 D4q", "x D4q | C4 Bb3 C4 D4 | D4 D4 C#4q D4q | D4 D4 C#4 D4 | C4 C#4 D4q", "x F3q | F3 E3 E3 D3 | D3 D3 E3q F3q | G3 F3 E3 F3 | G3 G3 F3q", "x D3q | A2 G2 C3 G2 | F2 Bb2 A2q D3q | G2 D3 E3 D3 | E3 A2 D3q"], hints: {"1": [0]}, remark: "האלט כמעט לא זז, ובכל דומיננטה הוא על דו♯"},
        {kind: "write", prompt: "אלט וטנור יחד. התווים שליד הפרמטות כבר כתובים.", open: [1, 2], key: ["סי♭", "major"], pickup: 1, bpm: 76, chorale: true, halts: [7, 15], voices: ["x D5q | C5 Bb4 A4 Bb4 | D5 C5 C5q D5q | Eb5 D5 C5 Bb4 | C5 A4 Bb4q", "x F4q | F4 F4 Eb4 F4 | G4 G4 A4q Bb4q | A4 Bb4 A4 G4 | F4 Eb4 D4q", "x Bb3q | A3 Bb3 C4 D4 | D4 E4 F4q F4q | Eb4 F4 Eb4 D4 | C4 C4 Bb3q", "x Bb2q | Eb3 D3 C3 Bb2 | B2 C3 F3q Bb2q | C3 Bb2 F3 G3 | A3 F3 Bb2q"], hints: {"1": [0, 7, 8, 15], "2": [0, 7, 8, 15]}, remark: "הצליל מי בקר בטנור מוביל אל פה, ושם הפרזה נעצרת"},
      ],
    },
    {
      id: "hunt", title: "מה לא מסתדר?", instructions: "לפעמים הכול תקין.",
      items: [
        {kind: "hunt", plant: "parallel-fifths", why: "הסופרן והטנור עולים יחד מקווינטה לקווינטה, ישר מעבר לפרמטה. הנשימה לא מבטלת מקבילות.", key: ["דו", "major"], pickup: 1, bpm: 76, chorale: true, halts: [7, 15], voices: ["x E5q | D5 C5 D5 E5 | D5 C5 B4q C5q | D5 E5 F5 E5 | D5 D5 C5q", "x G4q | G4 A4 G4 G4 | G4 A4 G#4q A4q | G4 G4 F4 G4 | G4 F4 E4q", "x C4q | D4 E4 D4 C4 | D4 E4 E4q F4q | D4 C4 B3 C4 | B3 B3 C4q", "x C3q | B2 A2 B2 C3 | B2 A2 E3q A2q | B2 C3 D3 E3 | F3 G3 C3q"], fix: ["x E5q | D5 C5 D5 E5 | D5 C5 B4q C5q | D5 E5 F5 E5 | D5 D5 C5q", "x G4q | G4 A4 G4 G4 | G4 A4 G#4q A4q | G4 G4 F4 G4 | G4 F4 E4q", "x C4q | D4 E4 D4 C4 | D4 E4 E4q E4q | D4 C4 B3 C4 | B3 B3 C4q", "x C3q | B2 A2 B2 C3 | B2 A2 E3q A2q | B2 C3 D3 E3 | F3 G3 C3q"]},
        {kind: "hunt", plant: "leading-tone", why: "דו♯ הוא הצליל המוביל של רה. הוא לא יכול לרדת ללה דווקא ברגע ההגעה.", key: ["סול", "major"], pickup: 1, bpm: 76, chorale: true, halts: [7, 15], voices: ["x B4q | D5 E5 D5 C5 | B4 B4 A4q A4q | B4 C5 D5 E5 | D5 C#5 A4q", "x G4q | A4 G4 G4 F#4 | G4 G4 F#4q F#4q | G4 F#4 G4 G4 | G4 G4 F#4q", "x B3q | A3 B3 B3 C4 | D4 D4 D4q D4q | D4 D4 D4 C4 | B3 A3 A3q", "x G3q | F#3 E3 G3 A3 | B3 G3 D3q D3q | G2 A2 B2 C3 | G2 A2 D3q"], ends: false, fix: ["x B4q | D5 E5 D5 C5 | B4 B4 A4q A4q | B4 C5 D5 E5 | D5 C#5 D5q", "x G4q | A4 G4 G4 F#4 | G4 G4 F#4q F#4q | G4 F#4 G4 G4 | G4 G4 F#4q", "x B3q | A3 B3 B3 C4 | D4 D4 D4q D4q | D4 D4 D4 C4 | B3 A3 A3q", "x G3q | F#3 E3 G3 A3 | B3 G3 D3q D3q | G2 A2 B2 C3 | G2 A2 D3q"]},
        {kind: "hunt", plant: null, why: "הכול תקין. הדומיננטה נמשכת מעבר לפרמטה, והפתרון בא רק בתיבה הבאה.", key: ["לה", "major"], pickup: 1, bpm: 76, chorale: true, halts: [7, 15], voices: ["x C#5q | E5 D5 C#5 B4 | C#5 A4 B4q B4q | C#5 D5 C#5 B4 | A4 G#4 A4q", "x A4q | G#4 G#4 A4 G#4 | A4 A4 G#4q E4q | E4 E4 E4 E4 | E4 D4 C#4q", "x C#4q | D4 D4 E4 D4 | C#4 C#4 B3q B3q | A3 B3 A3 B3 | C#4 B3 A3q", "x A3q | B3 B2 A2 B2 | A2 A3 E3q G#3q | A3 G#3 A3 G#3 | A3 E3 A2q"]},
        {kind: "hunt", plant: "melodic", why: "סי♭–דו♯ הוא סקונדה מוגדלת. האלט צריך להגיע לצליל המוביל מרה.", key: ["רה", "minor"], pickup: 1, bpm: 76, chorale: true, halts: [7, 15], voices: ["x A4q | F4 G4 A4 Bb4 | A4 G4 A4q A4q | Bb4 A4 G4 F4 | E4 E4 D4q", "x D4q | C4 Bb3 C4 D4 | D4 Bb3 C#4q D4q | D4 D4 C#4 D4 | C4 C#4 D4q", "x F3q | F3 E3 E3 D3 | D3 D3 E3q F3q | G3 F3 E3 F3 | G3 G3 F3q", "x D3q | A2 G2 C3 G2 | F2 Bb2 A2q D3q | G2 D3 E3 D3 | E3 A2 D3q"], fix: ["x A4q | F4 G4 A4 Bb4 | A4 G4 A4q A4q | Bb4 A4 G4 F4 | E4 E4 D4q", "x D4q | C4 Bb3 C4 D4 | D4 D4 C#4q D4q | D4 D4 C#4 D4 | C4 C#4 D4q", "x F3q | F3 E3 E3 D3 | D3 D3 E3q F3q | G3 F3 E3 F3 | G3 G3 F3q", "x D3q | A2 G2 C3 G2 | F2 Bb2 A2q D3q | G2 D3 E3 D3 | E3 A2 D3q"]},
      ],
    },
    {
      id: "notebook", title: "למחברת", instructions: "משימה פתוחה, בלי בדיקה.",
      items: [
        {kind: "open", prompt: "כורל קצר משלכם, ארבע פרזות.", steps: ["כתבו או בחרו מלודיה, וסמנו איפה כל פרזה נעצרת.", "כתבו בבס רק את ארבעת היעדים, ונגנו אותם ברצף.", "השלימו את הבס, ואחריו אלט וטנור.", "הרמינו שוב את אחת הפרזות, עם יעד אחר."]},
      ],
    },
  ],
};
