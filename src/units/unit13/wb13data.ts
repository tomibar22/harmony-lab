import { uses } from "../../workbook/constraints";
import { WorkbookData } from "../../workbook/tasks";

/** Unit 13 - seventh chords on ii and IV. All passages are original. */

export const WB13: WorkbookData = {
  unit: 13,
  title: "ספטאקורדים של ii ו־IV – תרגול",
  lede: "הדיסוננס עובר גם אל אקורדי ההכנה. בכל תרגיל עוקבים אחרי צליל אחד: מאיפה הספטימה באה, ולאן היא יורדת.",
  exercises: [
    {
      id: "prep-ear",
      title: "הכנה עם חיכוך",
      instructions: "כשההכנה מקבלת ספטימה, {1} נשאר תלוי מהטוניקה אל תוך האקורד הבא ומתחכך בו. חפשו את החיכוך.",
      items: [
        {
          kind: "ear", key: ["סול", "major"], rhythm: "h h | h h", rn: "I ii65 V I",
          lines: { s: "G4 G4 F#4 G4", a: "D4 E4 D4 D4", t: "B3 A3 A3 B3", b: "G3 C3 D3 G2" },
          prompt: "איך נשמעת ההכנה?", options: ["[I IV V I]", "[I ii6 V I]", "[I ii65 V I]"], answer: 2,
          why: "סול של הטוניקה נשאר בסופרן, וצמוד אליו לה: סקונדה שדוחפת את סול למטה, אל פה♯.",
        },
        {
          kind: "ear", key: ["לה", "major"], rhythm: "h h | h h", rn: "I ii6 V7 I",
          lines: { s: "C#5 B4 G#4 A4", a: "A4 F#4 E4 E4", t: "E4 D4 D4 C#4", b: "A2 D3 E3 A2" },
          prompt: "איך נשמעת ההכנה?", options: ["[I ii6 V7 I]", "[I ii65 V7 I]", "[I IV7 V7 I]"], answer: 0,
          why: "הכנה נקייה, משולש בלבד. החיכוך הראשון מגיע רק ב־V7.",
        },
        {
          kind: "ear", key: ["פה", "major"], rhythm: "h h | h h", rn: "I ii7 V7 I",
          lines: { s: "A4 G4 G4 A4", a: "F4 F4 E4 C4", t: "C4 Bb3 Bb3 A3", b: "F3 G3 C3 F3" },
          prompt: "עקבו אחרי הבס.", options: ["[I ii7 V7 I]", "[I ii65 V7 I]", "[I IV7 V7 I]"], answer: 0,
          why: "סול–דו–פה: יסודות שנופלים בקווינטות, וכל אקורד מכין את הספטימה של הבא.",
        },
        {
          kind: "ear", key: ["רה", "minor"], rhythm: "h h | h h", rn: "i iiø65 V i",
          lines: { s: "D5 D5 C#5 D5", a: "F4 E4 E4 F4", t: "A3 Bb3 A3 A3", b: "D3 G2 A2 D3" },
          prompt: "במינור.", options: ["[i iv V i]", "[i iiø65 V i]", "[i ii°6 V i]"], answer: 1,
          why: "הצבע החצי־מוקטן: רה תלוי מעל מי, וסי♭ וסול מתחתיהם.",
        },
        {
          kind: "ear", key: ["סי♭", "major"], rhythm: "h h | h h", rn: "I ii42 V65 I",
          lines: { s: "D5 C5 C5 Bb4", a: "F4 Eb4 Eb4 D4", t: "F3 G3 F3 F3", b: "Bb2 Bb2 A2 Bb2" },
          prompt: "הפעם הבס כמעט לא זז.", options: ["[I V43 V65 I]", "[I ii42 V65 I]", "[I IV7 V65 I]"], answer: 1,
          why: "הבס עצמו מחזיק את הספטימה: סי♭ נשאר מתחת ל־ii, ואז יורד אל לה.",
        },
      ],
    },
    {
      id: "read",
      title: "קוראים את התווים",
      instructions: "בכל ספטאקורד מצאו קודם את הספטימה. ממנה ברורים גם היסוד וגם ההיפוך.",
      items: [
        {
          kind: "label", key: ["דו", "major"], rhythm: "h h | h h | h h | w", rn: "I ii42 V65 I ii65 V7 I",
          lines: { s: "E5 D5 D5 C5 C5 B4 C5", a: "C5 A4 G4 G4 A4 G4 G4", t: "G4 F4 F4 E4 D4 F4 E4", b: "C3 C3 B2 C3 F3 G3 C3" },
          prompt: "סמנו דרגות.", palette: "I IV ii6 ii7 ii65 ii42 V65 V7", fixed: [0],
          why: "באקורד 2 הספטימה, דו, נמצאת בבס. באקורד 5 היא בסופרן, והבס הוא פה.",
        },
        {
          kind: "quiz",
          prompt: "הצליל המסומן עובר דרך שלושה אקורדים. מה קורה לו?",
          music: {
            key: ["רה", "major"], rhythm: "h h | w", rn: "I ii65 V", showRn: true, open: true, marks: [["s", 0], ["s", 1], ["s", 2]],
            lines: { s: "D5 D5 C#5", a: "F#4 E4 E4", t: "A3 B3 A3", b: "D3 G2 A2" },
          },
          options: ["עיצור, אחר כך דיסוננס, ואז ירידה בצעד", "דיסוננס, אחר כך עיצור, ואז קפיצה", "עיצור לכל האורך"], answer: 0,
          why: "הכנה, מתח ופתרון בקול אחד: יסוד של I, ספטימה של ii65, ואז הצליל המוביל.",
        },
        {
          kind: "quiz",
          prompt: "למה ii7 במז׳ור הוא דיסוננס רך יותר מ־V7?",
          options: ["כי אין בו טריטון", "כי אין בו ספטימה", "כי הספטימה שלו עולה"], answer: 0,
          why: "ספטימה קטנה מעל משולש מינורי, בלי טריטון. ב־V7 הטריטון מוסיף דחיפות.",
        },
        {
          kind: "quiz",
          prompt: "איפה מסתתרת הסכנה כש־IV7 הולך אל V?",
          options: [
            "הטרצה והספטימה שלו יוצרות קווינטה זכה, ומתחתן מחכה עוד אחת",
            "שני האקורדים חולקים שלושה צלילים",
            "הבס שלהם יורד בקווינטה",
          ],
          answer: 0,
          why: "בדו מז׳ור: לה–מי יורדות יחד אל סול–רה. הפכו את הסדר, מי מתחת ללה, והקווינטה נעשית קוורטה.",
        },
        {
          kind: "label", key: ["סי", "minor"], rhythm: "h h | h h | h h | w", rn: "i VI iiø65 V V42 i6 iiø65",
          lines: {
            s: "D5 D5 C#5 C#5 C#5 B4 B4",
            a: "F#4 G4 G4 F#4 F#4 F#4 G4",
            t: "B3 B3 B3 A#3 A#3 B3 C#4",
            b: "B2 G2 E3 F#3 E3 D3 E3",
          }, open: true,
          prompt: "במינור. מי מופיע בבס שלוש פעמים.", palette: "i i6 iv iiø65 V V42 VI", fixed: [0],
          why: "פעמיים iiø65, ופעם אחת V42. בשני המקרים מי מחפש את הדרך אל פה♯ או אל רה.",
        },
      ],
    },
    {
      id: "warmup",
      title: "חימום: להכין ולפתור",
      instructions: "הספטימה נכנסת מוכנה, באותו קול, ויורדת בצעד. לא מכפילים אותה.",
      items: [
        {
          kind: "write", key: ["לה", "major"], rhythm: "h h | w", rn: "I ii65 V", given: "sb", harmony: "labels", open: true,
          lines: { s: "A4 A4 G#4", a: "E4 F#4 E4", t: "C#4 B3 B3", b: "A2 D3 E3" },
          prompt: "הספטימה כבר בסופרן. השלימו סביבה.",
        },
        {
          kind: "write", key: ["מי♭", "major"], rhythm: "h h | w", rn: "ii7 V7 I", given: "b", harmony: "figures",
          lines: { s: "Ab4 Ab4 G4", a: "Eb4 D4 Eb4", t: "C4 Bb3 Bb3", b: "F3 Bb2 Eb3" },
          prompt: "שני ספטאקורדים ברצף. אם אחד מהם שלם, השני כנראה יוותר על הקווינטה.",
        },
        {
          kind: "write", key: ["פה", "major"], rhythm: "h h | w", rn: "I IV7 V", given: "sb", harmony: "labels", open: true,
          lines: { s: "F4 F4 E4", a: "C4 D4 C4", t: "A3 A3 G3", b: "F2 Bb2 C3" },
          prompt: "המקום המועד לקווינטות מקבילות. שימו לב איך פרוסות לה ורה.",
        },
        {
          kind: "write", key: ["סי", "minor"], rhythm: "h h | w", rn: "i iiø65 V", given: "b", harmony: "figures", open: true,
          lines: { s: "B4 B4 A#4", a: "F#4 G4 F#4", t: "D4 C#4 C#4", b: "B2 E3 F#3" },
          prompt: "במינור, עם הצבע החצי־מוקטן.",
        },
        {
          kind: "write", key: ["רה", "major"], rhythm: "h h | h h", rn: "I ii42 V65 I", given: "s", harmony: "choose",
          palette: "I I6 ii6 ii65 ii42 V V65 V43 V42", fixed: [0, 3],
          lines: { s: "F#4 E4 E4 D4", a: "D4 B3 A3 A3", t: "A3 G3 G3 F#3", b: "D3 D3 C#3 D3" },
          prompt: "מצאו הרמוניה שבה הבס מחזיק את רה ככל האפשר, ורק אז יורד.",
          want: [uses(["ii42"])],
        },
        {
          kind: "write", key: ["סול", "major"], rhythm: "h h | h h | w", rn: "I ii65 Cad64 V7 I", given: "b", harmony: "figures",
          lines: { s: "G4 A4 B4 A4 G4", a: "G4 G4 G4 F#4 D4", t: "B3 E4 D4 C4 B3", b: "G3 C3 D3 D3 G2" },
          prompt: "כאן הספטימה לא ממהרת. היא נשארת עוד אקורד, כקוורטה של V64, ורק אז יורדת.",
        },
      ],
    },
    {
      id: "hunt",
      title: "ציד שגיאות",
      instructions: "בכל קטע לכל היותר שגיאה אחת. האזינו, הקישו על האקורד שבו היא נשמעת, ובחרו מה היא.",
      items: [
        {
          kind: "hunt", key: ["רה", "major"], rhythm: "h h | h h", rn: "I IV7 V I", plant: "parallel-fifths",
          lines: { s: "A4 B4 C#5 D5", a: "F#4 F#4 E4 F#4", t: "D4 B3 A3 A3", b: "D3 G2 A2 D3" }, fix: { t: "D4 D4 A3 A3" },
          why: "סי ופה♯, הטרצה והספטימה של IV7, יורדות יחד אל לה ומי. מספיק שהטנור ייקח את רה במקום את סי.",
        },
        {
          kind: "hunt", key: ["מי♭", "major"], rhythm: "h h | h h", rn: "I ii7 V7 I", plant: "seventh-preparation",
          lines: { s: "G5 F5 F5 Eb5", a: "Bb4 Ab4 Ab4 G4", t: "G4 Eb4 D4 Eb4", b: "Eb3 F3 Bb2 Eb3" }, fix: { t: "Eb4 Eb4 D4 Eb4" },
          why: "מי♭, הספטימה של ii7, באה בקפיצה מסול. היא כבר נמצאת ב־I: תנו לאותו קול להחזיק אותה.",
        },
        {
          kind: "hunt", key: ["סי♭", "major"], rhythm: "h h | h h | w", rn: "I vi ii7 V I", plant: "parallel-octaves",
          lines: { s: "F4 G4 G4 F4 Bb4", a: "D4 D4 Eb4 C4 D4", t: "Bb3 Bb3 Bb3 A3 Bb3", b: "Bb2 G2 C3 F2 Bb2" }, fix: { s: "F4 G4 G4 F4 F4" },
          why: "בקדנצה הסופרן קופץ פה–סי♭ יחד עם הבס. פה שייך גם ל־I ויכול להישאר.",
        },
        {
          kind: "hunt", key: ["סי", "minor"], rhythm: "h h | h h", rn: "i iv7 V i", plant: "melodic",
          lines: { s: "F#5 G5 F#5 F#5", a: "B4 G4 A#4 B4", t: "D4 D4 C#4 D4", b: "B2 E3 F#3 B2" }, fix: { a: "B4 B4 A#4 B4" },
          why: "האלט עולה מסול אל לה♯, סקונדה מוגדלת. סי משותף לשני האקורדים הראשונים, וממנו יורדים בחצי טון אל לה♯.",
        },
        {
          kind: "hunt", key: ["פה", "major"], rhythm: "h h | h h", rn: "I ii42 V65 I", plant: null,
          lines: { s: "C5 D5 C5 C5", a: "A4 G4 G4 F4", t: "C4 Bb3 Bb3 A3", b: "F3 F3 E3 F3" },
          why: "הספטימה בבס, מוכנה מראש ונפתרת בצעד אל מי. פתיחה קלאסית, בלי שום שגיאה.",
        },
        {
          kind: "hunt", key: ["דו", "major"], rhythm: "h h | h h", rn: "I IV7 V7 I", plant: "seventh-resolution",
          lines: { s: "E5 E5 G4 G4", a: "G4 F4 F4 E4", t: "G3 A3 B3 G3", b: "C3 F2 G2 C3" }, fix: { s: "E5 E5 D5 C5" },
          why: "מי היא הספטימה של IV7, והיא קופצת אל סול. בצעד למטה היא מגיעה אל רה, הקווינטה של V7.",
        },
      ],
    },
    {
      id: "figured",
      title: "בס ממוספר",
      instructions: "סמנו כל ספטימה עוד לפני שכותבים, וחברו אותה בקו אל ההכנה ואל הפתרון.",
      items: [
        {
          kind: "write", key: ["לה", "major"], rhythm: "h h | h h | h h | h h | w", rn: "I ii42 V65 I I6 ii65 Cad64 V7 I",
          given: "b", hints: { s: [0] }, harmony: "figures",
          lines: {
            s: "C#5 B4 B4 A4 A4 A4 A4 G#4 A4",
            a: "A4 F#4 E4 E4 E4 F#4 E4 D4 C#4",
            t: "E4 D4 D4 C#4 C#4 B3 C#4 B3 A3",
            b: "A2 A2 G#2 A2 C#3 D3 E3 E3 A2",
          },
          prompt: "ספטימה בבס בתחילת המשפט, ובקול עליון בסופו.",
        },
        {
          kind: "write", key: ["סול", "minor"], meter: [3, 4], rhythm: "h q | h q | h q | h q | h.", rn: "i VI iiø65 V V42 i6 iv7 V i",
          given: "b", harmony: "figures",
          lines: {
            s: "D5 Eb5 Eb5 D5 D5 D5 Eb5 D5 D5",
            a: "G4 G4 G4 F#4 F#4 G4 G4 F#4 G4",
            t: "Bb3 Bb3 A3 A3 A3 Bb3 Bb3 A3 Bb3",
            b: "G3 Eb3 C3 D3 C3 Bb2 C3 D3 G2",
          },
          prompt: "במינור. בתיבה הרביעית iv7: זכרו את מלכודת הקווינטות.",
        },
      ],
    },
    {
      id: "melody",
      title: "הרמוניזציה של סופרן",
      instructions: "{1} שנמשך ואז יורד אל {7} הוא הזמנה לספטאקורד על ii.",
      items: [
        {
          kind: "write", key: ["רה", "major"], rhythm: "h h | h h | h q q | h h | w", rn: "I vi ii65 V V42 I6 ii65 Cad64 V7 I",
          given: "s", harmony: "choose", palette: "I I6 IV IV6 IV7 ii6 ii7 ii65 ii43 ii42 V V6 V7 V65 V43 V42 vi Cad64", fixed: [0, 9],
          lines: {
            s: "F#5 D5 D5 C#5 E5 F#5 E5 F#5 E5 D5",
            a: "A4 B4 B4 A4 A4 A4 B4 A4 G4 F#4",
            t: "D4 F#4 E4 E4 C#4 D4 D4 D4 C#4 A3",
            b: "D3 B2 G2 A2 G2 F#2 G2 A2 A2 D3",
          },
          prompt: "השתמשו לפחות פעם אחת ב־ii7, באיזה היפוך שתרצו.",
          want: [uses(["ii7", "ii65", "ii43", "ii42"])],
        },
        {
          kind: "write", key: ["מי", "minor"], meter: [3, 4], rhythm: "h q | h q | h q | h q | h.", rn: "i iiø65 V i VI iiø65 Cad64 V7 i",
          given: "s", harmony: "choose", palette: "i i6 iv iv6 iv7 ii°6 iiø65 iiø43 iiø42 V V6 V7 V65 V43 V42 VI Cad64", fixed: [0, 8],
          lines: {
            s: "E5 E5 D#5 E5 E5 C5 B4 A4 G4",
            a: "G4 F#4 F#4 G4 G4 F#4 G4 F#4 E4",
            t: "B3 C4 B3 B3 E4 E4 E4 D#4 B3",
            b: "E3 A2 B2 E3 C3 A2 B2 B2 E3",
          },
          prompt: "במינור. מי שבסופרן נמשך אל תוך האקורד השני: תנו לו להתחכך.",
          want: [uses(["iiø65", "iiø43", "iiø42"])],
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
          prompt: "קחו את הסלסול הפשוט ביותר, {1-1-7-1}, וכתבו מתחתיו שלוש הרמוניות שונות.",
          steps: [
            "פעם אחת עם ii65, פעם אחת עם ii42 ו־V65, ופעם אחת במינור עם iiø65.",
            "בכל גרסה סמנו בחץ את ההכנה, את הספטימה ואת הפתרון.",
            "בחרו אחת מהן והפכו אותה לפתיחה של קטע קצר לפסנתר, באקורדים שבורים.",
          ],
        },
      ],
    },
  ],
};
