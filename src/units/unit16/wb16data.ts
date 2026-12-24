import { parallelSixths, sixthChain } from "../../workbook/constraints";
import { WorkbookData } from "../../workbook/tasks";

/** Unit 16 - 6/3 techniques: chains of parallel sixth chords. All passages are original. */

export const WB16: WorkbookData = {
  unit: 16,
  title: "טכניקות 6/3 — תרגול",
  lede: "סקסט־אקורדים יכולים לצעוד בשורה. שלושה קולות הולכים יחד, והרביעי מזגזג כדי שלא ייווצרו אוקטבות.",
  exercises: [
    {
      id: "chain-ear",
      title: "איפה השרשרת?",
      instructions: "כששלושה קולות זזים יחד בצעדים, אל תחפשו פונקציות. מצאו את נקודת היציאה ואת נקודת הנחיתה.",
      items: [
        {
          kind: "ear", key: ["סי♭", "major"], rhythm: "h h | h h | h h | w", rn: "I V6 IV6 iii6 ii6 V I", sequence: [1, 4],
          lines: {
            s: "F5 F5 Eb5 D5 C5 A4 Bb4",
            a: "F4 F4 G4 A4 G4 F4 F4",
            t: "D4 C4 Bb3 A3 C4 C4 D4",
            b: "Bb3 A3 G3 F3 Eb3 F3 Bb2",
          },
          prompt: "הבס יורד בצעדים. מה יושב מעליו?", options: ["[I V6 vi iii6 IV V I]", "[I V6 IV6 iii6 ii6 V I]", "[I V6 IV6 V I]"], answer: 1,
          why: "ארבעה סקסט־אקורדים רצופים. הסופרן והבס יורדים בסקסטות, וב־V הבס הופך כיוון.",
        },
        {
          kind: "ear", key: ["דו", "major"], rhythm: "h h | h h | h h", rn: "I6 ii6 iii6 IV6 V I", sequence: [1, 3],
          lines: { s: "C5 D5 E5 F5 G5 E5", a: "G4 A4 B4 A4 B4 G4", t: "E4 D4 B3 C4 D4 C4", b: "E3 F3 G3 A3 G3 C3" },
          prompt: "ועכשיו בעלייה.", options: ["[I6 IV V vi V I]", "[I6 ii6 iii6 vi V I]", "[I6 ii6 iii6 IV6 V I]"], answer: 2,
          why: "הבס עולה {3-4-5-6}, והסופרן איתו בסקסטות. מ־IV6 הבס חוזר צעד אחורה אל V.",
        },
        {
          kind: "ear", key: ["דו", "minor"], rhythm: "h h | h h | w", rn: "i6 VII6 VI6 V6 i", sequence: [1, 2],
          lines: { s: "C5 Bb4 Ab4 G4 G4", a: "C4 D4 Eb4 D4 Eb4", t: "G3 F3 Eb3 G3 G3", b: "Eb3 D3 C3 B2 C3" },
          prompt: "במינור. מה קורה לבס בצעד האחרון?", options: ["[i6 VII6 VI6 V6 i]", "[i6 iv6 V V6 i]", "[i6 vii°6 i V6 i]"], answer: 0,
          why: "הבס יורד אל סי בקר ומיד חוזר למעלה. סי הוא צליל מוביל, ולכן השרשרת חייבת להיעצר שם.",
        },
        {
          kind: "ear", key: ["רה", "major"], rhythm: "h h | h h", rn: "I V6 IV6 V", sequence: [1, 2], open: true,
          lines: { s: "F#5 E5 D5 E5", a: "A4 A4 B4 C#5", t: "D4 E4 G4 E4", b: "D3 C#3 B2 A2" },
          prompt: "שרשרת קצרה.", options: ["[I V6 vi V]", "[I V6 IV6 V]", "[I vii°6 I6 V]"], answer: 1,
          why: "מעל סי נשמע סול: ‏IV6 ולא vi. הסופרן פונה למעלה בדיוק כשהבס מגיע אל V.",
        },
        {
          kind: "ear", key: ["לה♭", "major"], rhythm: "q q q q | h h | w", rn: "I6 vii°6 vi6 V6 I V7 I", sequence: [1, 3],
          lines: {
            s: "Ab4 G4 F4 Eb4 Eb4 G4 Ab4",
            a: "Ab3 Bb3 C4 Bb3 C4 Db4 C4",
            t: "Eb3 Db3 C3 Eb3 Eb3 Eb3 Eb3",
            b: "C3 Bb2 Ab2 G2 Ab2 Eb3 Ab2",
          },
          prompt: "השרשרת מתחילה מ־I6.", options: ["[I6 vii°6 vi6 V6 I V7 I]", "[I6 V43 I V6 I V7 I]", "[I6 ii6 iii6 IV6 I V7 I]"], answer: 0,
          why: "הכול בתוך הטוניקה: הבס יוצא מ־{3}, יורד עד {7} וחוזר אל {1}. השרשרת רק ממלאת את הדרך.",
        },
      ],
    },
    {
      id: "read",
      title: "קוראים את התווים",
      instructions: "בכל שרשרת חפשו שלושה קולות מקבילים ואחד שלא מוכן להצטרף.",
      items: [
        {
          kind: "label", key: ["פה", "major"], rhythm: "h h | h h | h h | w", rn: "I I6 ii6 iii6 IV6 V I", sequence: [2, 4],
          lines: {
            s: "C5 F4 G4 A4 Bb4 C5 A4",
            a: "C4 C4 D4 E4 D4 E4 C4",
            t: "A3 A3 G3 E3 F3 G3 F3",
            b: "F2 A2 Bb2 C3 D3 C3 F3",
          },
          prompt: "סמנו דרגות.", palette: "I ii iii IV V I6 ii6 iii6 IV6 V6", fixed: [0],
          why: "ארבעה סקסט־אקורדים בעלייה. היסוד של כל אחד נמצא בסופרן, סקסטה מעל הבס.",
        },
        {
          kind: "quiz",
          prompt: "איזה קול מזגזג, ולמה?",
          music: {
            key: ["דו", "major"], rhythm: "h h | h h | w", rn: "I V6 IV6 V I", showRn: true, sequence: [1, 2], marks: [["t", 1], ["t", 2], ["t", 3]],
            lines: { s: "G4 G4 F4 G4 G4", a: "E4 D4 C4 D4 E4", t: "G3 G3 A3 B3 C4", b: "C3 B2 A2 G2 C3" },
          },
          options: [
            "הטנור: הוא מחליף הכפלה מאקורד לאקורד ונע נגד הבס",
            "הסופרן: הוא נשאר על אותו צליל",
            "האלט: הוא יורד עם הבס",
          ],
          answer: 0,
          why: "אם הטנור היה מכפיל בכל פעם את אותו קול, ההכפלה עצמה הייתה יורדת באוקטבות.",
        },
        {
          kind: "quiz",
          prompt: "למה מותר לשני קולות עליונים לרדת בקוורטות מקבילות?",
          options: ["כי הקוורטה ביניהם מגובה בטרצה או בסקסטה מעל הבס", "כי קוורטה היא מרווח גדול", "כי הקוורטות מוקטנות"], answer: 0,
          why: "קוורטה מעל הבס היא דיסוננס, אבל בין קולות עליונים היא לא מפריעה. היפכו אותה לקווינטה והאיסור חוזר.",
        },
        {
          kind: "quiz",
          prompt: "לה מינור, הבס יורד דו–סי–לה. איזה צליל יופיע ב־VII6?",
          options: ["סול, טבעי", "סול♯", "אפשר את שניהם"], answer: 0,
          why: "בתוך הירידה נשארים בצד הטבעי. סול♯ היה יוצר סקונדה מוגדלת אל פה של האקורד הבא.",
        },
        {
          kind: "label", key: ["מי", "minor"], rhythm: "h h | h h | h h | w", rn: "i v6 iv6 V i6 ii°6 V", sequence: [1, 2], open: true,
          lines: {
            s: "B4 B4 A4 B4 E5 C5 B4",
            a: "G4 F#4 E4 F#4 G4 F#4 D#4",
            t: "B3 D4 E4 D#4 B3 A3 F#3",
            b: "E3 D3 C3 B2 G2 A2 B2",
          },
          prompt: "במינור. רה טבעי ורה♯ חיים כאן זה ליד זה.", palette: "i i6 v6 iv6 ii°6 V V6", fixed: [0],
          why: "‏v6 המינורי שייך לירידה: רה בדרך אל דו. כשמגיעים לסי, ה־V כבר מז'ורי ומבקש לחזור הביתה.",
        },
      ],
    },
    {
      id: "warmup",
      title: "חימום: לצעוד בלי להיתפס",
      instructions: "כתבו קודם את הקול שמקביל לבס, אחר כך את הטרצה או הסקסטה החסרה, ובסוף את הקול המזגזג.",
      items: [
        {
          kind: "write", key: ["סול", "major"], rhythm: "h h | h h", rn: "I V6 IV6 V", given: "sb", harmony: "figures", sequence: [1, 2], open: true,
          lines: { s: "B4 A4 G4 A4", a: "D4 D4 E4 F#4", t: "G3 A3 C4 A3", b: "G3 F#3 E3 D3" },
          prompt: "ירידה קצרה. הסופרן כבר מקביל לבס, השאר עליכם.",
        },
        {
          kind: "write", key: ["רה", "major"], rhythm: "h h | w", rn: "I6 ii6 iii6", given: "b", harmony: "figures", sequence: [1, 2], open: true,
          lines: { s: "D5 E5 F#5", a: "A4 G4 F#4", t: "A3 B3 C#4", b: "F#3 G3 A3" },
          prompt: "עלייה, עם הסופרן בסקסטות מעל הבס.",
          want: [parallelSixths(0, 2)],
        },
        {
          kind: "write", key: ["מי", "minor"], rhythm: "h h | h h | w", rn: "i6 VII6 VI6 V6 i", given: "b", harmony: "figures", sequence: [1, 2],
          lines: { s: "E5 D5 C5 B4 B4", a: "E4 F#4 G4 F#4 G4", t: "B3 A3 G3 B3 B3", b: "G3 F#3 E3 D#3 E3" },
          prompt: "במינור. הסופרן בסקסטות מעל הבס, עד V6.",
          want: [parallelSixths(0, 3)],
        },
        {
          kind: "write", key: ["לה", "major"], rhythm: "h h | h h | w", rn: "I V6 IV6 V I", given: "s", harmony: "choose", sequence: [1, 2],
          palette: "I I6 ii6 iii6 IV IV6 V V6 vi vii°6", fixed: [0, 4],
          lines: { s: "C#5 B4 A4 B4 C#5", a: "E4 E4 F#4 G#4 E4", t: "A3 B3 D4 B3 A3", b: "A3 G#3 F#3 E3 A2" },
          prompt: "הקו יורד וחוזר. הלבישו את הירידה בסקסט־אקורדים, לפחות שניים ברצף.",
          want: [sixthChain(2)],
        },
        {
          kind: "write", key: ["פה", "major"], rhythm: "q q q q | w", rn: "I6 vii°6 vi6 V6 I", given: "b", harmony: "figures", sequence: [1, 3],
          lines: { s: "F4 E4 D4 C4 C4", a: "A3 Bb3 A3 G3 A3", t: "C3 E3 F3 C3 C3", b: "A2 G2 F2 E2 F2" },
          prompt: "ארבעה סקסט־אקורדים, סופרן לבחירתכם. אוקטבות מקבילות אורבות בכל צעד.",
        },
      ],
    },
    {
      id: "hunt",
      title: "ציד שגיאות",
      instructions: "בשרשרת קל לשמוע שהכול מקביל, וקשה לשמוע מה אסור. בכל קטע לכל היותר שגיאה אחת.",
      items: [
        {
          kind: "hunt", key: ["רה", "major"], sequence: [1, 2], rhythm: "h h | h h | w", rn: "I V6 IV6 V I", plant: "parallel-octaves",
          lines: { s: "A4 A4 G4 A4 A4", a: "F#4 E4 D4 E4 F#4", t: "A3 C#4 B3 C#4 D4", b: "D3 C#3 B2 A2 D3" }, fix: { t: "A3 A3 B3 C#4 D4" },
          why: "הטנור מכפיל את הבס פעמיים ברצף, דו♯–סי. כשהוא מחזיק את לה ואז עולה, ההכפלה מתחלפת.",
        },
        {
          kind: "hunt", key: ["סול", "major"], sequence: [1, 3], rhythm: "h h | h h | w", rn: "I6 vii°6 vi6 V6 I", plant: "parallel-fifths",
          lines: { s: "G4 F#4 B4 A4 B4", a: "B3 C4 B3 D4 D4", t: "D3 C3 E3 D3 D3", b: "B2 A2 G2 F#2 G2" }, fix: { s: "G4 F#4 G4 A4 B4" },
          why: "סי–לה בסופרן מול מי–רה בטנור: קווינטה אחרי קווינטה. בסדר הפוך אלה היו קוורטות, וקוורטות בין קולות עליונים מותרות.",
        },
        {
          kind: "hunt", key: ["דו", "minor"], sequence: [1, 2], rhythm: "h h | h h | w", rn: "i v6 iv6 V i", plant: "leading-tone",
          lines: { s: "G4 Bb4 C5 B4 Eb5", a: "Eb4 D4 F4 D4 Eb4", t: "G3 G3 F3 G3 G3", b: "C3 Bb2 Ab2 G2 C3" }, fix: { s: "G4 Bb4 C5 B4 C5" },
          why: "סי♭ ב־v6 היה חופשי לרדת או לעלות, אבל סי בקר ב־V הוא כבר צליל מוביל, והוא קופץ אל מי♭ במקום לעלות אל דו.",
        },
        {
          kind: "hunt", key: ["סי", "minor"], sequence: [1, 2], rhythm: "h h | h h | w", rn: "i6 VII6 VI6 V6 i", plant: "parallel-fifths",
          lines: { s: "B4 A4 D5 C#5 D5", a: "B3 C#4 D4 F#4 F#4", t: "F#3 E3 G3 F#3 F#3", b: "D3 C#3 B2 A#2 B2" }, fix: { s: "B4 A4 B4 C#5 D5" },
          why: "הסופרן קופץ אל רה ומשם יורד עם הטנור, רה–דו♯ מול סול–פה♯. כשהוא נשאר בצעדים הוא עולה נגד הבס.",
        },
        {
          kind: "hunt", key: ["לה", "major"], sequence: [1, 4], rhythm: "h h | h h | h h", rn: "I V6 IV6 iii6 ii6 V", plant: null, open: true,
          lines: { s: "E5 E5 D5 C#5 B4 B4", a: "E4 E4 F#4 G#4 F#4 G#4", t: "C#4 B3 A3 G#3 B3 B3", b: "A3 G#3 F#3 E3 D3 E3" },
          why: "הסופרן והבס בסקסטות מקבילות, האלט בקוורטות מתחת לסופרן, והטנור מזגזג. כל ההקבלות כאן מותרות.",
        },
        {
          kind: "hunt", key: ["רה", "minor"], sequence: [1, 2], rhythm: "h h | h h | w", rn: "i6 VII6 VI6 V6 i", plant: "melodic",
          lines: { s: "D5 C5 Bb4 E5 D5", a: "A4 G4 Bb4 A4 A4", t: "D4 E4 F4 E4 F4", b: "F3 E3 D3 C#3 D3" }, fix: { s: "D5 C5 D5 E5 D5" },
          why: "הסופרן קופץ סי♭–מי, קוורטה מוגדלת. אחרי דו הוא יכול פשוט לטפס בצעדים, רה ואז מי.",
        },
      ],
    },
    {
      id: "figured",
      title: "בס ממוספר",
      instructions: "סמנו איפה השרשרת מתחילה ואיפה היא נגמרת. מה שמחוץ לה נכתב לפי הכללים הרגילים.",
      items: [
        {
          kind: "write", key: ["לה♭", "major"], rhythm: "h h | h h | h h | h h | w", rn: "I V6 IV6 iii6 ii6 I6 ii65 V7 I", given: "b", hints: { s: [0] }, harmony: "figures", sequence: [1, 5],
          lines: {
            s: "Eb5 Eb5 Db5 C5 Bb4 Ab4 Ab4 G4 Ab4",
            a: "Eb4 Eb4 F4 G4 F4 Eb4 F4 Eb4 Eb4",
            t: "C4 Bb3 Ab3 G3 Bb3 C4 Bb3 Db4 C4",
            b: "Ab3 G3 F3 Eb3 Db3 C3 Db3 Eb3 Ab2",
          },
          prompt: "הבס יורד סקסטה שלמה, ואז אוסף את עצמו לקדנצה.",
        },
        {
          kind: "write", key: ["לה", "minor"], meter: [3, 4], rhythm: "h q | h q | h q | h q | h.", rn: "i i6 VII6 VI6 V6 i iiø65 V7 i", given: "b", harmony: "figures", sequence: [2, 3],
          lines: {
            s: "A4 A4 G4 F4 E4 E4 F4 D4 C4",
            a: "C4 C4 D4 C4 B3 C4 B3 B3 A3",
            t: "E3 E3 G3 A3 B3 A3 A3 G#3 E3",
            b: "A2 C3 B2 A2 G#2 A2 D3 E3 A2",
          },
          prompt: "במינור. סול טבעי בירידה, סול♯ כשהבס מגיע לתחתית.",
        },
      ],
    },
    {
      id: "melody",
      title: "הרמוניזציה של סופרן",
      instructions: "קו ארוך בצעדים הוא הזמנה לשרשרת. תכננו קודם איפה היא נעצרת.",
      items: [
        {
          kind: "write", key: ["סול", "major"], rhythm: "h h | h h | h h | h h | w", rn: "I V6 IV6 iii6 ii6 I6 ii6 V I", given: "s", harmony: "choose", sequence: [1, 5],
          palette: "I I6 ii ii6 ii65 iii iii6 IV IV6 V V6 V7 V65 V43 V42 vi vi6 vii°6 Cad64", fixed: [0, 8],
          lines: {
            s: "B4 D5 C5 B4 A4 G4 A4 F#4 G4",
            a: "D4 D4 E4 F#4 E4 D4 E4 D4 D4",
            t: "G3 A3 G3 F#3 A3 B3 A3 A3 B3",
            b: "G3 F#3 E3 D3 C3 B2 C3 D3 G2",
          },
          prompt: "המנגינה קופצת ואז יורדת בצעדים. הוליכו את הבס איתה, לפחות שלושה סקסט־אקורדים ברצף.",
          want: [sixthChain(3)],
        },
        {
          kind: "write", key: ["רה", "minor"], meter: [3, 4], rhythm: "h q | h q | h q | h q | h.", rn: "i6 VII6 VI6 V6 i iv6 Cad64 V7 i", given: "s", harmony: "choose", sequence: [1, 2],
          palette: "i i6 ii°6 iiø65 III iv iv6 V V6 V7 V65 V43 V42 VI VI6 VII6 Cad64", fixed: [0, 8],
          lines: {
            s: "D5 C5 Bb4 A4 A4 G4 F4 E4 D4",
            a: "D4 E4 F4 E4 D4 D4 D4 C#4 A3",
            t: "A3 G3 F3 A3 F3 G3 A3 G3 F3",
            b: "F3 E3 D3 C#3 D3 Bb2 A2 A2 D3",
          },
          prompt: "במינור. הירידה בטבעי, הקדנצה בהגבהה.",
          want: [sixthChain(3)],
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
          prompt: "כתבו פסוקית לפסנתר שבה יד ימין יורדת סולם שלם בסקסט־אקורדים, והשמאלית יודעת מתי לעצור אותה.",
          steps: [
            "התחילו בשלושה קולות בלבד, כמו בפובורדון, והקשיבו לצבע.",
            "הוסיפו קול רביעי מזגזג. סמנו בכל אקורד איזה צליל הוא מכפיל.",
            "כתבו שלוש יציאות שונות מאותה שרשרת: אל V, אל ii65 ואל קדנצה נמנעת.",
          ],
        },
      ],
    },
  ],
};
