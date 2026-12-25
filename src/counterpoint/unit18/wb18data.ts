import { CpWorkbook } from "../workbook/lineLogic";

/** Counterpoint, unit 18: species combined, two moving voices against a cantus. All original unless the text says otherwise. */
export const CP18: CpWorkbook = {
  unit: 18,
  title: "מינים משולבים",
  lede: "שני קולות נעים, וקאנטוס אחד.",
  exercises: [
    {
      id: "ear", title: "מה עושה כל קול?", instructions: "הקאנטוס בבס. הקשיבו לשני הקולות שמעליו.",
      items: [
        {kind: "ear", prompt: "מה עושים שני הקולות שמעל הבס?", options: ["חצאים וחצאים", "חצאים ורבעים", "סינקופה וחצאים", "סינקופה ורבעים"], answer: 1, why: "למעלה ארבעה צלילים בתיבה, מתחתיו שניים.", key: ["דו", "major"], voices: ["3 C5 B4 A4 G4 | F4 E4 F4 G4 | A4 G4 A4 G4 | F4 G4 A4 B4 | C5w", "2 C4 A3 | C4 E4 | D4 C4 | D4 F4 | E4w", "cf C3 A3 F3 D3 C3"]},
        {kind: "ear", prompt: "מה עושים שני הקולות שמעל הבס?", options: ["חצאים וחצאים", "חצאים ורבעים", "סינקופה וחצאים", "סינקופה ורבעים"], answer: 0, why: "שניהם מחליפים צליל באותו רגע.", key: ["פה", "major"], voices: ["2 r C5 | Bb4 D5 | C5 G5 | F5 E5 | D5 E5 | F5w", "2 A4 G4 | F4 A4 | G4 C5 | D5 C5 | G4 Bb4 | C5w", "cf F3 D3 E3 F3 G3 F3"]},
        {kind: "ear", prompt: "מה עושים שני הקולות שמעל הבס?", options: ["חצאים וחצאים", "חצאים ורבעים", "סינקופה וחצאים", "סינקופה ורבעים"], answer: 3, why: "הקול העליון מתעכב, והאמצעי רץ מתחתיו.", key: ["לה", "minor"], voices: ["4 r C5 | C5 D5 | D5 C5 | C5 A4 | A4 G#4 | A4w", "3 A4 G4 F4 E4 | F4 E4 D4 E4 | G4 F4 E4 C4 | E4 F4 E4 C4 | D4 C4 E4 D4 | E4w", "cf A3 F3 E3 C3 B2 A2"]},
        {kind: "ear", prompt: "מה עושים שני הקולות שמעל הבס?", options: ["חצאים וחצאים", "חצאים ורבעים", "סינקופה וחצאים", "סינקופה ורבעים"], answer: 2, why: "הקול העליון תמיד מאחור בחצי תיבה, והאמצעי נע בחצאים ישרים.", key: ["לה", "minor"], voices: ["4 r A4 | A4 G4 | G4 F4 | F4 C5 | C5 A4 | A4 G#4 | A4w", "2 C4 D4 | E4 C4 | B3 A3 | D4 C4 | E4 A3 | B3 D4 | C4w", "cf A2 C3 D3 F3 C3 B2 A2"], light: true},
      ],
    },
    {
      id: "label", title: "מול מי?", instructions: "סמנו רק את הרבעים הדיסוננטיים.",
      items: [
        {kind: "label", prompt: "מול מי כל רבע דיסוננטי? מול הבס, מול הקול השני, או מול שניהם?", ask: "against", voice: 0, why: "פה בתיבה הראשונה מתאים לבס, ורק מול סול הוא דיסוננס. בתיבה 2 סי♭ עובר מול שניהם.", key: ["רה", "minor"], voices: ["3 D5 E5 F5 E5 | D5 C5 Bb4 A4 | Bb4 G4 A4 Bb4 | C5 A4 G4 A4 | G4 C5 B4 C#5 | D5w", "2 A4 G4 | F4 C4 | E4 D4 | C4 D4 | E4 G4 | F4w", "cf D3 F3 G3 A3 E3 D3"]},
        {kind: "label", prompt: "הרבעים עכשיו באמצע, מתחת לסינקופה. מול מי הם דיסוננטיים?", ask: "against", voice: 1, why: "בתיבה 2 פה עומד מול מי שנשאר למעלה: זאת ההשהיה עצמה. אחרי כל פתרון יש לפחות רבע אחד נקי.", key: ["לה", "minor"], voices: ["4 r E5 | E5 D5 | D5 C5 | C5 A4 | A4 G#4 | A4w", "3 A4 G4 F4 E4 | F4 C4 D4 E4 | G4 F4 E4 D4 | E4 F4 E4 C4 | D4 C4 E4 D4 | E4w", "cf A3 F3 E3 C3 B2 A2"]},
      ],
    },
    {
      id: "twos", title: "חצאים מול חצאים", instructions: "קול אחד נתון, ואתם כותבים את השני.",
      items: [
        {kind: "write", prompt: "כתבו את הקול האמצעי.", open: [1], key: ["פה", "major"], voices: ["2 r C5 | D5 Bb4 | C5 G5 | F5 E5 | D5 E5 | F5w", "2 F4 G4 | A4 Bb4 | G4 C5 | D5 C5 | G4 Bb4 | A4w", "cf F3 D3 E3 F3 G3 F3"], hints: {"1": [0]}, remark: "הקול האמצעי מגיע לשיא לפני הסוף ואז יורד"},
        {kind: "write", prompt: "עכשיו הקול העליון. לפחות צליל עובר אחד.", open: [0], key: ["דו", "major"], voices: ["2 C5 A4 | G4 B4 | A4 F4 | E4 G4 | F4 E4 | F4 G4 | A4 F4 | E4w", "2 G4 F4 | E4 D4 | C4 A3 | B3 D4 | C4 B3 | A3 D4 | A3 B3 | C4w", "cf C3 E3 F3 G3 A3 F3 D3 C3"], ask: {passing: 1}, hints: {"0": [0]}, remark: "הרבה קפיצות קטנות, וכולן בתוך האקורד"},
        {kind: "write", prompt: "הקאנטוס באמצע. כתבו את הבס.", open: [2], key: ["פה", "major"], voices: ["2 r A5 | G5 E5 | D5 C5 | D5 E5 | D5 C5 | Bb4 D5 | C5 E5 | F5w", "cf F4 G4 A4 Bb4 A4 F4 G4 F4", "2 F3 A3 | Bb3 G3 | F3 C4 | Bb3 G3 | F3 A3 | Bb3 F3 | E3 C3 | F3w"], hints: {"2": [0]}, remark: "הבס מסתובב סביב פה, ובסוף עובר דרך דו"},
      ],
    },
    {
      id: "threes", title: "חצאים מול רבעים", instructions: "כל דיסוננס נכנס ויוצא בצעד.",
      items: [
        {kind: "write", prompt: "הרבעים נתונים. כתבו מתחתם חצאים.", open: [1], key: ["רה", "minor"], voices: ["3 D5 E5 F5 E5 | D5 C5 Bb4 A4 | G4 Bb4 C5 D5 | C5 A4 G4 F4 | G4 A4 B4 C#5 | D5w", "2 A4 G4 | F4 D4 | E4 G4 | E4 F4 | E4 G4 | F4w", "cf D3 F3 G3 A3 E3 D3"], hints: {"1": [0]}, remark: "החצאים משלימים אקורד עם הבס, והרבעים עוברים ביניהם"},
        {kind: "write", prompt: "עכשיו הרבעים. זכרו: הם אחראים גם למה שקורה מול הבס.", open: [0], key: ["סול", "major"], voices: ["3 G5 F#5 E5 D5 | E5 D5 C5 B4 | D5 E5 D5 E5 | F#5 G5 A5 E5 | D5 B4 C5 D5 | C5 B4 A4 G4 | C5 D5 E5 F#5 | G5w", "cf G4 B4 A4 C5 B4 G4 A4 G4", "2 G3 B3 | G3 E3 | F#3 G3 | A3 C4 | D4 B3 | C4 E3 | C3 D3 | G3w"], hints: {"0": [0]}, remark: "הקו יורד, מטפס לשיא באמצע, וחוזר"},
        {kind: "write", prompt: "אותו שילוב, קצר יותר. נסו שני צלילים עוברים לפחות.", open: [0], key: ["דו", "major"], voices: ["3 C5 D5 E5 D5 | C5 D5 F5 E5 | D5 C5 B4 A4 | B4 C5 A4 B4 | C5w", "2 C4 D4 | E4 F4 | A4 C4 | D4 F4 | E4w", "cf C3 A3 F3 D3 C3"], ask: {passing: 2}, hints: {"0": [0]}, remark: "שיא אחד, בתיבה השנייה"},
      ],
    },
    {
      id: "tied", title: "סינקופה וקול נע", instructions: "חפשו בכל תיבה את רגע המנוחה.",
      items: [
        {kind: "write", prompt: "הסינקופה באמצע. כתבו בס בחצאים, כך שהפעמה השנייה תמיד קונסוננטית.", open: [2], key: ["דו", "major"], voices: ["cf C5 D5 E5 C5 F5 E5 D5 C5", "4 r G4 | G4 A4 | A4 B4 | B4 A4 | A4 C5 | C5 B4 | A4 B4 | C5w", "2 C4 E4 | B3 D4 | C4 G3 | A3 C4 | A3 F3 | G3 E3 | F3 G3 | C4w"], hints: {"2": [0]}, remark: "הבס קופץ בתוך האקורד בזמן שההשהיה נפתרת"},
        {kind: "write", prompt: "הרבעים והקאנטוס נתונים. כתבו סינקופה באמצע, עם שתי השהיות לפחות.", open: [1], key: ["סול", "major"], voices: ["3 G4 A4 B4 A4 | G4 A4 B4 C5 | D5 B4 C5 D5 | E5 F#5 E5 D5 | C5 B4 D5 C5 | D5w", "4 r G4 | G4 A4 | A4 G4 | E4 G4 | G4 F#4 | G4w", "cf G3 C4 B3 C4 A3 G3"], ask: {suspension: 2}, hints: {"1": [1]}, remark: "הסינקופה כמעט לא זזה, והכול קורה סביבה"},
        {kind: "write", prompt: "במינור. הסינקופה למעלה. כתבו בס ברבעים.", open: [2], key: ["רה", "minor"], voices: ["4 r D5 | D5 C5 | C5 D5 | D5 F5 | F5 E5 | E5 D5 | D5 C#5 | D5w", "cf D4 E4 F4 D4 G4 F4 E4 D4", "3 D3 E3 F3 G3 | E3 D3 E3 F3 | A3 G3 F3 E3 | F3 G3 A3 Bb3 | G3 A3 Bb3 C4 | A3 G3 F3 G3 | A3 G3 A3 A2 | D3w"], hints: {"2": [0]}, remark: "הבס בצעדים, ובכל תיבה יש לו רגע אחד שקט"},
      ],
    },
    {
      id: "both", title: "שני הקולות שלכם", instructions: "כתבו קודם את הפעמות החזקות של שניהם.",
      items: [
        {kind: "write", prompt: "חצאים מעל הקאנטוס וחצאים מתחתיו.", open: [0, 2], key: ["דו", "major"], voices: ["2 r E5 | D5 C5 | B4 A4 | B4 G4 | A4 F4 | G4 B4 | C5w", "cf C4 D4 F4 E4 A3 D4 C4", "2 C3 E3 | F3 E3 | D3 F3 | G3 E3 | C3 D3 | B2 G2 | C3w"], hints: {"0": [1], "2": [0]}, remark: "הקולות החיצוניים נעים לרוב בכיוונים מנוגדים"},
        {kind: "write", prompt: "רבעים למעלה, חצאים באמצע.", open: [0, 1], key: ["סי♭", "major"], voices: ["3 Bb4 A4 Bb4 A4 | Bb4 C5 D5 C5 | Bb4 A4 G4 Bb4 | A4 F4 G4 A4 | C5 Bb4 A4 Bb4 | C5 Bb4 G4 A4 | Bb4w", "2 F4 G4 | F4 Eb4 | D4 Bb3 | C4 D4 | Eb4 F4 | G4 Eb4 | D4w", "cf Bb2 D3 G3 F3 Eb3 C3 Bb2"], hints: {"0": [0], "1": [0]}, remark: "הרבעים סביב סי♭, והחצאים עוברים מתחתיהם"},
        {kind: "write", prompt: "הכי עשיר: סינקופה למעלה ורבעים באמצע. התחילו מהסינקופה.", open: [0, 1], key: ["פה", "major"], voices: ["4 r F4 | F4 A4 | A4 G4 | A4 F5 | F5 E5 | F5w", "3 A3 Bb3 C4 D4 | C4 A3 Bb3 C4 | D4 C4 E4 D4 | E4 F4 G4 F4 | G4 Bb4 C5 Bb4 | A4w", "cf F3 A3 Bb3 A3 G3 F3"], light: true, hints: {"0": [1], "1": [0]}, remark: "ההשהיה הגדולה שמורה לסוף"},
      ],
    },
    {
      id: "hunt", title: "מה לא מסתדר?", instructions: "לפעמים הכול תקין.",
      items: [
        {kind: "hunt", plant: "dissonance", why: "בחצי השני של תיבה 2 לה נכנס יחד עם מי שבבס, קוורטה מעליו. כששני קולות זזים יחד, גם הם צריכים להתאים זה לזה.", key: ["דו", "major"], voices: ["2 r E5 | D5 A4 | B4 A4 | B4 G4 | A4 F4 | G4 B4 | C5w", "cf C4 D4 F4 E4 A3 D4 C4", "2 C3 E3 | F3 E3 | D3 F3 | G3 E3 | C3 D3 | B2 G2 | C3w"], fix: ["2 r E5 | D5 C5 | B4 A4 | B4 G4 | A4 F4 | G4 B4 | C5w", "cf C4 D4 F4 E4 A3 D4 C4", "2 C3 E3 | F3 E3 | D3 F3 | G3 E3 | C3 D3 | B2 G2 | C3w"]},
        {kind: "hunt", plant: "dissonance", why: "פה הוא ספטימה מעל סול שבקול השני, והרבעים קפצו ממנו במקום לצאת בצעד.", key: ["רה", "minor"], voices: ["3 D5 E5 F5 Bb4 | D5 C5 Bb4 A4 | G4 Bb4 C5 D5 | C5 A4 G4 F4 | G4 A4 B4 C#5 | D5w", "2 A4 G4 | F4 D4 | E4 G4 | E4 F4 | E4 G4 | F4w", "cf D3 F3 G3 A3 E3 D3"], fix: ["3 D5 E5 F5 E5 | D5 C5 Bb4 A4 | G4 Bb4 C5 D5 | C5 A4 G4 F4 | G4 A4 B4 C#5 | D5w", "2 A4 G4 | F4 D4 | E4 G4 | E4 F4 | E4 G4 | F4w", "cf D3 F3 G3 A3 E3 D3"]},
        {kind: "hunt", plant: "dissonance", why: "ההשהיה נפתרת, ובאותו רגע מי נכנס מול רה. הפעמה השנייה הייתה צריכה לנוח.", key: ["דו", "major"], voices: ["cf C5 D5 E5 C5 F5 E5 D5 C5", "4 r G4 | G4 A4 | A4 B4 | B4 A4 | A4 C5 | C5 B4 | A4 B4 | C5w", "2 C4 E4 | B3 E4 | C4 G3 | A3 C4 | A3 F3 | G3 E3 | F3 G3 | C4w"], fix: ["cf C5 D5 E5 C5 F5 E5 D5 C5", "4 r G4 | G4 A4 | A4 B4 | B4 A4 | A4 C5 | C5 B4 | A4 B4 | C5w", "2 C4 E4 | B3 D4 | C4 G3 | A3 C4 | A3 F3 | G3 E3 | F3 G3 | C4w"]},
        {kind: "hunt", plant: null, why: "הכול תקין. הסינקופה נפתרת בכל תיבה, והרבעים מפנים לה רגע שקט.", key: ["סי", "minor"], voices: ["4 r D5 | D5 E5 | E5 D5 | D5 B4 | B4 A#4 | B4w", "3 B4 A4 G4 F#4 | G4 F#4 E4 F#4 | A4 G4 F#4 D4 | F#4 G4 F#4 D4 | E4 D4 F#4 E4 | F#4w", "cf B3 G3 F#3 D3 C#3 B2"]},
        {kind: "hunt", plant: "parallel-fifths", why: "דו–סול ומיד רה–לה: שתי קווינטות רצופות בין שני הקולות הנעים.", key: ["דו", "major"], voices: ["3 C5 B4 A4 B4 | A4 C5 B4 C5 | A4 B4 A4 G4 | A4 G4 A4 B4 | C5w", "2 G4 F4 | E4 C4 | D4 C4 | D4 F4 | E4w", "cf C3 A3 F3 D3 C3"], fix: ["3 C5 B4 A4 B4 | A4 C5 B4 C5 | A4 B4 A4 G4 | F4 G4 A4 B4 | C5w", "2 G4 F4 | E4 C4 | D4 C4 | D4 F4 | E4w", "cf C3 A3 F3 D3 C3"]},
      ],
    },
    {
      id: "notebook", title: "למחברת", instructions: "משימה פתוחה, בלי בדיקה.",
      items: [
        {kind: "open", prompt: "בחרו קאנטוס של שמונה תיבות, וכתבו עליו שלושה שילובים.", steps: ["חצאים בשני הקולות.", "חצאים בקול אחד ורבעים בשני.", "סינקופה למעלה ורבעים בבס.", "בכל פעם נגנו קודם כל זוג לבד, ורק אז את שלושתם."]},
      ],
    },
  ],
};
