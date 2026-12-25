import { WorkbookData } from "../../workbook/tasks";

/** Unit 21 - modulation to the dominant and to the relative major.
 *  A pivot is written with both its names, "vi=ii"; from there on the numerals
 *  are read in the next key of `to`. All music here is original. */

export const WB21: WorkbookData = {
  unit: 21,
  title: "מודולציה – תרגול",
  lede: "יציאה, אות, אישור. שומעים מתי הבית התחלף, מוצאים את הדלת, ואז עוברים בה.",
  exercises: [
    {
      id: "ear",
      title: "איפה הבית עכשיו?",
      instructions: "שירו את הטוניקה של ההתחלה, ואז את הצליל האחרון של הבס. אותו צליל?",
      items: [
        {
          kind: "ear", key: ["סול", "major"], to: [["רה", "major"]], rhythm: "h h | h h | h h", rn: "I V6 I vi=ii V7 I",
          lines: { s: "B4 D5 D5 E5 C#5 D5", a: "G4 A4 G4 G4 G4 F#4", t: "D4 D4 B3 B3 A3 A3", b: "G3 F#3 G3 E3 A2 D3" },
          prompt: "איפה המשפט נגמר?", options: ["בבית", "בסולם של הדומיננטה"], answer: 1,
          why: "דו♯ הוא האות, והקדנצה שאחריו מאשרת: רה הוא הבית החדש.",
        },
        {
          kind: "ear", key: ["פה", "major"], rhythm: "h h | h h | h h | w", rn: "I V65/V V42 I6 ii6 V7 I",
          lines: {
            s: "C5 D5 C5 C5 D5 E5 F5",
            a: "A4 G4 G4 A4 G4 Bb4 A4",
            t: "F4 F4 E4 F4 D4 C4 C4",
            b: "F3 B2 Bb2 A2 Bb2 C3 F2",
          },
          prompt: "גם כאן מופיע סי טבעי. האם הבית התחלף?",
          options: ["כן, זו מודולציה", "לא, זו רק טוניקיזציה"], answer: 1,
          why: "סי♭ חזר מיד בבס, והקדנצה הייתה בפה. בלי קדנצה בסולם החדש אין בית חדש, רק הצצה.",
        },
        {
          kind: "ear", key: ["רה", "minor"], to: [["פה", "major"]], rhythm: "h h | h h | h h", rn: "i V6 i iv=ii V7 I",
          lines: { s: "F5 E5 D5 D5 E5 F5", a: "A4 A4 F4 G4 G4 F4", t: "A3 A3 A3 Bb3 Bb3 A3", b: "D3 C#3 D3 G2 C3 F2" },
          prompt: "מתחילים במינור. איפה מסיימים?", options: ["באותו מינור", "במז'ור הרלטיבי", "במז'ור של הדומיננטה"], answer: 1,
          why: "פה מז'ור. הסימן היחיד שהיה, דו♯, שייך לבית הישן. החדש לא נזקק לאף סימן.",
        },
        {
          kind: "ear", key: ["סי♭", "major"], to: [["פה", "major"], ["סי♭", "major"]], rhythm: "h h | h h | h h", rn: "I vi=ii V7 I=V V7 I",
          lines: { s: "D5 D5 E5 F5 Eb5 D5", a: "Bb4 Bb4 Bb4 A4 A4 Bb4", t: "F4 G4 G4 F4 F4 F4", b: "Bb3 G3 C3 F3 F3 Bb2" },
          prompt: "ומה קרה כאן?", options: ["יצאנו ונשארנו בחוץ", "יצאנו וחזרנו", "לא יצאנו בכלל"], answer: 1,
          why: "מי טבעי הוציא אותנו אל פה, ומי♭ החזיר. האקורד של פה נכנס כטוניקה ויצא כדומיננטה.",
        },
        {
          kind: "ear", key: ["לה", "major"], to: [["מי", "major"]], rhythm: "h h | h h | w", rn: "I I6 vi=ii V7 I",
          lines: { s: "C#5 E5 F#5 D#5 E5", a: "A4 A4 A4 A4 G#4", t: "E4 E4 C#4 B3 B3", b: "A2 C#3 F#3 B2 E3" },
          prompt: "באיזה אקורד נשמע הצליל הראשון שלא שייך ללה מז'ור?", options: ["בשני", "בשלישי", "ברביעי"], answer: 2,
          why: "רה♯, ב־[V7] של מי. האקורד השלישי הוא הציר, והוא עוד נשמע תמים לגמרי.",
        },
      ],
    },
    {
      id: "read",
      title: "מוצאים את הדלת",
      instructions: "הציר הוא האקורד האחרון לפני הדומיננטה של הסולם החדש. אחריו קוראים את הדרגות בבית החדש, בשורה השנייה.",
      items: [
        {
          kind: "label", key: ["לה♭", "major"], to: [["מי♭", "major"]], rhythm: "h h | h h | h h | h h | w", rn: "I V43 I6 vi=ii V7 I ii6 V7 I",
          lines: {
            s: "C5 Db5 Eb5 C5 D5 Eb5 F5 D5 Eb5",
            a: "Ab4 G4 Ab4 Ab4 Ab4 G4 Ab4 Ab4 G4",
            t: "Eb4 Eb4 Eb4 F4 F4 Eb4 C4 Bb3 Bb3",
            b: "Ab2 Bb2 C3 F3 Bb2 Eb3 Ab2 Bb2 Eb3",
          },
          prompt: "סמנו דרגות. לציר יש שני שמות.", palette: "I I6 IV ii6 V7 V43 vi I=IV iii=vi vi=ii", fixed: [0],
          why: "פה מינור נכנס כ־[vi] ויצא כ־[ii]. רה טבעי מגיע רק אחריו.",
        },
        {
          kind: "label", key: ["מי", "minor"], to: [["סול", "major"]], rhythm: "h h | h h | h h | h h", rn: "i V6 i VI=IV V65 I V7 I",
          lines: {
            s: "G4 F#4 G4 C5 C5 B4 A4 G4",
            a: "E4 F#4 E4 E4 D4 D4 C4 B3",
            t: "B3 B3 B3 C4 A3 G3 F#3 D3",
            b: "E3 D#3 E3 C3 F#2 G2 D3 G2",
          },
          prompt: "ובמינור, אל המז'ור הרלטיבי.", palette: "i V6 V65 V7 VI iv I i=vi iv=ii VI=IV", fixed: [0],
          why: "דו מז'ור הוא [VI] של מי מינור ו־[IV] של סול. אחרי שרה♯ נעלם, שני הסולמות כתובים אותו דבר.",
        },
        {
          kind: "quiz",
          prompt: "מדו מז'ור לסול מז'ור: איזה אקורד לא יכול להיות ציר?",
          options: ["לה מינור", "רה מינור", "מי מינור"], answer: 1,
          why: "ברה מינור יש פה טבעי, והוא לא קיים בסול מז'ור. ציר חייב לגור בשני הבתים.",
        },
        {
          kind: "quiz",
          prompt: "מי♭ מז'ור עובר אל סולם הדומיננטה. איזה צליל יכריז על כך?",
          options: ["לה טבעי", "מי טבעי", "רה♭"], answer: 0,
          why: "הדומיננטה היא סי♭ מז'ור, והצליל המוביל שלה הוא לה.",
        },
        {
          kind: "quiz",
          prompt: "מה מאשר כאן שהגענו לבית חדש?",
          music: {
            key: ["דו", "major"], to: [["סול", "major"]], rhythm: "h h | q q h | h h | w", rn: "I V=I V7 I ii6 Cad64 V7 I", showRn: true, marks: [["s", 7], ["b", 7]],
            lines: {
            s: "E5 D5 C5 B4 C5 B4 A4 G4",
            a: "G4 G4 F#4 G4 A4 G4 F#4 D4",
            t: "C4 B3 D4 D4 E4 D4 C4 B3",
            b: "C3 G2 D3 G2 C3 D3 D3 G2",
          },
          },
          options: ["הפה♯ הראשון", "אקורד הציר", "הקדנצה המלאה בסול"], answer: 2,
          why: "הציר פתח דלת, והפה♯ רמז. רק הקדנצה סגרה אותה מאחורינו.",
        },
      ],
    },
    {
      id: "warmup",
      title: "חימום: לעבור בדלת",
      instructions: "מהלכים קצרים סביב הציר. כתבו כל צליל לפי הסולם שבו האקורד נמצא עכשיו.",
      items: [
        {
          kind: "write", key: ["פה", "major"], to: [["דו", "major"]], rhythm: "h h | h h", rn: "I vi=ii V7 I", given: "sb", harmony: "labels",
          lines: { s: "C5 D5 B4 C5", a: "F4 F4 F4 E4", t: "A3 A3 G3 G3", b: "F3 D3 G2 C3" },
          prompt: "הדלת הנפוצה ביותר. השלימו את הקולות הפנימיים.",
        },
        {
          kind: "write", key: ["רה", "major"], to: [["לה", "major"]], rhythm: "h h | w", rn: "I=IV V7 I", given: "b", harmony: "labels",
          lines: { s: "D5 D5 C#5", a: "F#4 E4 E4", t: "A3 G#3 A3", b: "D3 E3 A2" },
          prompt: "הטוניקה עצמה היא הציר. איזה סימן צריך [V7] של לה?",
        },
        {
          kind: "write", key: ["סי♭", "major"], to: [["פה", "major"]], rhythm: "h h | h h | w", rn: "I iii=vi ii6 V7 I", given: "b", harmony: "labels",
          lines: { s: "Bb4 A4 G4 E4 F4", a: "D4 D4 D4 C4 C4", t: "F3 F3 G3 Bb3 A3", b: "Bb2 D3 Bb2 C3 F2" },
          prompt: "דרך [iii].",
        },
        {
          kind: "write", key: ["סול", "minor"], to: [["סי♭", "major"]], rhythm: "h h | h h", rn: "i iv=ii V7 I", given: "b", harmony: "labels",
          lines: { s: "Bb4 C5 A4 Bb4", a: "G4 G4 F4 F4", t: "D4 Eb4 Eb4 D4", b: "G3 C3 F3 Bb2" },
          prompt: "מהמינור אל הרלטיבי. בדקו: צריך כאן פה♯?",
        },
        {
          kind: "write", key: ["לה", "major"], to: [["רה", "major"]], rhythm: "h h | w", rn: "I=V V42 I6", given: "b", harmony: "labels",
          lines: { s: "C#5 C#5 D5", a: "A4 A4 A4", t: "E4 E4 D4", b: "A3 G3 F#3" },
          prompt: "השיבה. לה היה בית לרגע, וסול טבעי בבס מזכיר לו שהוא [V] של רה.",
        },
        {
          kind: "write", key: ["מי♭", "major"], to: [["סי♭", "major"]], rhythm: "h h | h h", rn: "I vi=ii V7 I", given: "s", hints: { b: [0] }, harmony: "choose",
          palette: "I I6 ii6 IV V7 V65 vi I=IV vi=ii iii=vi V=I", fixed: [0, 3],
          lines: { s: "G4 G4 A4 Bb4", a: "Eb4 Eb4 Eb4 D4", t: "Bb3 C4 C4 Bb3", b: "Eb3 C3 F3 Bb2" },
          prompt: "לה טבעי בסופרן. בחרו ציר שמכין אותו.",
        },
      ],
    },
    {
      id: "hunt",
      title: "ציד שגיאות",
      instructions: "השגיאות אוהבות את התפר: רגע לפני הציר ורגע אחרי הצליל החדש.",
      items: [
        {
          kind: "hunt", key: ["רה", "major"], to: [["לה", "major"]], rhythm: "h h | h h", rn: "I vi=ii V7 I", plant: "wrong-tone",
          lines: { s: "F#4 F#4 G4 A4", a: "D4 D4 D4 C#4", t: "A3 B3 B3 A3", b: "D3 B2 E3 A2" }, fix: { s: "F#4 F#4 G#4 A4" },
          why: "אחרי הציר כבר נמצאים בלה מז'ור, ולכן הסופרן צריך סול♯. סול טבעי משאיר אותנו עם רגל אחת בבית הישן.",
        },
        {
          kind: "hunt", key: ["לה", "minor"], to: [["דו", "major"]], rhythm: "h h | h h | h h | w", rn: "i V VII=V I IV V I", plant: "cross-relation",
          lines: { s: "E5 E5 D5 E5 F5 D5 E5", a: "A4 G#4 B4 G4 A4 G4 G4", t: "C4 B3 B3 C4 C4 B3 C4", b: "A2 E3 G3 C3 F3 G3 C3" }, fix: { a: "A4 G#4 G4 G4 A4 G4 G4" },
          why: "סול♯ באלט, ומיד סול טבעי בבס. כשהאלט עצמו גולש לסול, שומעים בדיוק איך הצליל המוביל מוותר והמינור נמס.",
        },
        {
          kind: "hunt", key: ["סול", "major"], to: [["רה", "major"]], rhythm: "h h | h h | h h | w", rn: "I V=I V7 I ii6 V7 I", plant: "doubled-leading-tone",
          lines: { s: "G5 F#5 C#5 D5 E5 E5 D5", a: "B4 A4 G4 F#4 G4 G4 F#4", t: "D4 D4 C#4 A3 B3 C#4 A3", b: "G3 D3 A2 D3 G2 A2 D3" }, fix: { s: "G5 F#5 E5 D5 E5 E5 D5" },
          why: "דו♯ בסופרן וגם בטנור. הצליל החדש מושך תשומת לב, ודי בו פעם אחת.",
        },
        {
          kind: "hunt", key: ["סי", "minor"], to: [["רה", "major"]], rhythm: "h h | h h", rn: "i VI=IV V7 I", plant: "seventh-resolution",
          lines: { s: "F#5 G5 E5 F#5", a: "B4 B4 G4 A4", t: "D4 D4 C#4 A3", b: "B2 G2 A2 D3" }, fix: { a: "B4 B4 G4 F#4" },
          why: "סול הוא הספטימה של [V7] בסולם החדש. גם כאן היא יורדת בצעד, אל פה♯.",
        },
        {
          kind: "hunt", key: ["מי♭", "major"], to: [["סי♭", "major"]], rhythm: "h h | h h | h h", rn: "I V6 I vi=ii V7 I", plant: "parallel-fifths",
          lines: { s: "G5 F5 Eb5 Eb5 Eb5 D5", a: "Bb4 Bb4 G4 G4 F4 F4", t: "Bb3 Bb3 Bb3 G3 A3 Bb3", b: "Eb3 D3 Eb3 C3 F3 Bb2" }, fix: { t: "Bb3 Bb3 Bb3 C4 A3 Bb3" },
          why: "בדיוק בכניסה לציר: הטנור והבס יורדים יחד בטרצה, קווינטה אל קווינטה. טנור שעולה אל דו פותר את זה.",
        },
        {
          kind: "hunt", key: ["פה", "major"], to: [["דו", "major"], ["פה", "major"]], rhythm: "h h | h h | h h | h h", rn: "I vi=ii V7 I=V V42 I6 V7 I", plant: null,
          lines: {
            s: "A4 A4 B4 C5 C5 C5 E4 F4",
            a: "F4 F4 F4 E4 E4 C4 C4 C4",
            t: "C4 D4 D4 C4 G3 F3 Bb3 A3",
            b: "F3 D3 G3 C3 Bb2 A2 C3 F3",
          },
          why: "סי טבעי ואחריו סי♭, ובכל זאת אין הצלבה כרומטית: האקורד של דו עומד ביניהם. יצאנו וחזרנו בשמונה אקורדים.",
        },
      ],
    },
    {
      id: "journey",
      title: "המסע המלא",
      instructions: "משפט שלם מעל בס נתון. סמנו לעצמכם איפה כל אחד משלושת הפרקים: יציאה, אות, אישור.",
      items: [
        {
          kind: "write", key: ["מי", "major"], to: [["סי", "major"]], rhythm: "h h | h h | h q q | h h | w", rn: "I V6 I vi=ii V7 I ii6 Cad64 V7 I", given: "b", hints: { s: [0] }, harmony: "labels",
          lines: {
            s: "B4 B4 G#4 G#4 A#4 B4 C#5 B4 A#4 B4",
            a: "G#4 F#4 E4 E4 F#4 F#4 G#4 F#4 E4 D#4",
            t: "B3 B3 B3 C#4 E4 D#4 E4 D#4 C#4 B3",
            b: "E3 D#3 E3 C#3 F#2 B2 E3 F#3 F#2 B2",
          },
          prompt: "אל הדומיננטה, עם קדנצה מלאה.",
        },
        {
          kind: "write", key: ["דו", "minor"], to: [["מי♭", "major"]], rhythm: "h h | h h | h h | h h | w", rn: "i V43 i6 iv=ii V7 I ii65 V7 I", given: "b", hints: { s: [0] }, harmony: "figures",
          lines: {
            s: "C5 B4 C5 Ab4 Ab4 G4 F4 F4 Eb4",
            a: "G4 G4 G4 F4 F4 Eb4 Eb4 D4 Bb3",
            t: "Eb4 F4 Eb4 C4 D4 Bb3 C4 Ab3 G3",
            b: "C3 D3 Eb3 F3 Bb2 Eb3 Ab2 Bb2 Eb3",
          },
          prompt: "במינור, והפעם רק ספרות. באיזה אקורד הבית מתחלף?",
        },
      ],
    },
    {
      id: "melody",
      title: "הרמוניזציה של סופרן",
      instructions: "כתבו קודם את הקדנצה האחרונה, בסולם החדש. אחר כך חפשו אחורה ציר מתאים.",
      items: [
        {
          kind: "write", key: ["פה", "major"], to: [["דו", "major"]], rhythm: "h h | h h | h h | h h | w", rn: "I V6 I vi=ii V7 I ii6 V7 I", given: "s", harmony: "choose",
          palette: "I I6 ii ii6 IV V V6 V65 V43 V7 vi vii°6 I=IV iii=vi V=I vi=ii", fixed: [0, 8],
          lines: {
            s: "A4 G4 A4 A4 B4 C5 D5 B4 C5",
            a: "F4 G4 F4 F4 G4 G4 A4 G4 G4",
            t: "C4 C4 C4 D4 F4 E4 F4 F4 E4",
            b: "F3 E3 F3 D3 G3 C3 F3 G3 C3",
          },
          prompt: "מפה מז'ור אל דו מז'ור. כל ציר חוקי יתקבל.",
        },
        {
          kind: "write", key: ["לה", "minor"], to: [["דו", "major"]], rhythm: "h h | h h | h h | h h | w", rn: "i V6 i iv=ii V7 I ii6 V7 I", given: "s", harmony: "choose",
          palette: "i i6 iv iv6 V V6 V65 V7 VI I I6 ii6 IV i=vi iv=ii VI=IV VII=V", fixed: [0, 8],
          lines: {
            s: "E5 E5 E5 F5 F5 E5 D5 B4 C5",
            a: "C5 B4 C5 A4 B4 C5 A4 G4 G4",
            t: "E4 E4 E4 D4 D4 C4 D4 F4 E4",
            b: "A3 G#3 A3 D3 G3 C3 F3 G3 C3",
          },
          prompt: "מלה מינור אל דו מז'ור. במנגינה אין שום סימן, אז אתם מחליטים מתי לעבור.",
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
          prompt: "מסע הלוך ושוב בשש עשרה תיבות.",
          steps: [
            "כתבו משפט של שמונה תיבות שמסתיים בקדנצה מלאה בסולם הדומיננטה.",
            "בשמונה הבאות חזרו הביתה. נסו לעשות את זה רק בעזרת צליל אחד שמשתנה.",
            "נגנו את הכול ברצף, ושימו לב לאקורד שבאמצע: מתי הוא מפסיק להישמע כמו בית?",
          ],
        },
      ],
    },
  ],
};
