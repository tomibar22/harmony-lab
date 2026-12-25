import { sopranoOn, uses, voiceExchange } from "../../workbook/constraints";
import { WorkbookData } from "../../workbook/tasks";

/** Unit 17 - 6/4 techniques: passing, neighbour, arpeggiated, cadential. All passages are original. */

export const WB17: WorkbookData = {
  unit: 17,
  title: "טכניקות 6/4 – תרגול",
  lede: "אותם שלושה צלילים, ארבעה תפקידים. הסתכלו תמיד על הבס: הוא זז, עומד או מטייל?",
  exercises: [
    {
      id: "ear",
      title: "מה הבס עושה?",
      instructions: "הקשיבו לבס בלבד. אם הוא עומד זה שכן, אם הוא צועד זה עובר, ואם הוא קופץ בתוך האקורד זה מפורק.",
      items: [
        {
          kind: "ear", key: ["דו", "major"], rhythm: "h h | h h | h h", rn: "I V64 I6 ii6 V I",
          lines: { s: "C5 B4 C5 D5 D5 E5", a: "G4 G4 G4 A4 G4 G4", t: "E4 D4 C4 A3 B3 C4", b: "C3 D3 E3 F3 G3 C3" },
          prompt: "הבס כאן לא עוצר.", options: ["[I V64 I6 ii6 V I]", "[I IV64 I ii6 V I]", "[I I6 I64 ii6 V I]"], answer: 0,
          why: "בס {1-2-3-4-5}. ה־6/4 יושב על {2}, בין I ל־I6, ואף אחד לא מתעכב עליו.",
        },
        {
          kind: "ear", key: ["פה", "major"], rhythm: "h h | h h | w", rn: "I IV64 I V7 I",
          lines: { s: "A4 Bb4 A4 G4 F4", a: "F4 F4 F4 E4 C4", t: "C4 D4 C4 Bb3 A3", b: "F3 F3 F3 C3 F2" },
          prompt: "שימו לב לשלושת האקורדים הראשונים.", options: ["[I V64 I6 V7 I]", "[I IV I V7 I]", "[I IV64 I V7 I]"], answer: 2,
          why: "הבס עומד על פה, ושני קולות מעליו עולים צעד וחוזרים. אם הבס היה קופץ לסי♭, זה היה IV רגיל.",
        },
        {
          kind: "ear", key: ["סול", "major"], meter: [3, 4], rhythm: "q q q | h q | h.", rn: "I I6 I64 IV V7 I",
          lines: { s: "D5 D5 D5 E5 F#5 G5", a: "G4 G4 G4 C5 A4 G4", t: "B3 B3 B3 C4 C4 B3", b: "G2 B2 D3 C3 D3 G2" },
          prompt: "ואלס קטן.", options: ["[I I6 I64 IV V7 I]", "[I V64 I6 IV V7 I]", "[I IV64 I IV V7 I]"], answer: 0,
          why: "תיבה שלמה של הרמוניה אחת: הבס מטייל {1-3-5} והקולות העליונים כמעט לא זזים.",
        },
        {
          kind: "ear", key: ["רה", "minor"], rhythm: "h h | h h | w", rn: "i iv64 i V6 i",
          lines: { s: "A4 Bb4 A4 A4 A4", a: "D4 D4 F4 E4 F4", t: "F3 G3 A3 A3 A3", b: "D3 D3 D3 C#3 D3" },
          prompt: "במינור.", options: ["[i V64 i6 V6 i]", "[i iv64 i V6 i]", "[i VI i V6 i]"], answer: 1,
          why: "הבס קפוא על רה, והסופרן נשען חצי טון למעלה: {5-6-5}. במינור זו אנחה ממש.",
        },
        {
          kind: "ear", key: ["לה", "major"], rhythm: "q q h | w | h h | w", rn: "I IV64 I IV Cad64 V7 I",
          lines: {
            s: "C#5 D5 C#5 D5 C#5 B4 A4",
            a: "E4 F#4 E4 F#4 E4 D4 C#4",
            t: "A3 A3 A3 A3 A3 G#3 E3",
            b: "A2 A2 A2 D3 E3 E3 A2",
          },
          prompt: "שני אקורדי 6/4 במשפט אחד.", options: ["[I V64 I6 IV Cad64 V7 I]", "[I IV64 I IV V V7 I]", "[I IV64 I IV Cad64 V7 I]"], answer: 2,
          why: "הראשון קל ומתנדנד מעל הטוניקה. השני על פעמה חזקה, ובלעדיו אין קדנצה.",
        },
      ],
    },
    {
      id: "read",
      title: "איזה 6/4 זה?",
      instructions: "הצלילים לא יספרו לכם. בדקו את הבס לפני ואחרי, ואת הפעמה.",
      items: [
        {
          kind: "label", key: ["סי♭", "major"], rhythm: "h h | h h | h h | w", rn: "I IV64 I V64 I6 V7 I",
          lines: {
            s: "F4 G4 F4 F4 F4 Eb4 D4",
            a: "D4 Eb4 D4 C4 Bb3 A3 Bb3",
            t: "Bb3 Bb3 Bb3 A3 F3 F3 F3",
            b: "Bb2 Bb2 Bb2 C3 D3 F3 Bb2",
          },
          prompt: "סמנו דרגות. יש כאן שני אקורדי 6/4 משני סוגים.", palette: "I I6 IV IV64 V64 V7 vi ii6", fixed: [0],
          why: "‏IV64 מעל בס שלא זז הוא שכן. V64 בדרך מ־{1} אל {3} הוא עובר.",
        },
        {
          kind: "quiz",
          prompt: "איזה 6/4 מסומן?",
          music: {
            key: ["פה", "major"], rhythm: "h h | h h | w", rn: "IV I64 IV6 V7 I", showRn: true, open: true, marks: [["b", 0], ["b", 1], ["b", 2]],
            lines: { s: "D5 C5 Bb4 Bb4 A4", a: "F4 F4 F4 E4 F4", t: "Bb3 A3 Bb3 C4 C4", b: "Bb2 C3 D3 C3 F2" },
          },
          options: ["קדנציאלי", "עובר, בין שני מצבים של IV", "מפורק"],
          answer: 1,
          why: "הבס עולה סי♭–דו–רה. ה־I64 כאן לא טוניקה ולא קדנצה, רק גשר בתוך הסובדומיננטה.",
        },
        {
          kind: "quiz",
          prompt: "סול בבס, דו ומי מעליו, על פעמה שלישית חלשה, אחרי דו ומי בבס. מה זה בדו מז'ור?",
          options: ["קוורט־סקסט קדנציאלי", "קוורט־סקסט מפורק", "קוורט־סקסט שכן"], answer: 1,
          why: "הבס טייל {1-3-5} בתוך אקורד אחד. הזיזו את אותו סול לפעמה חזקה והמשיכו ל־V, וקיבלתם קדנציאלי.",
        },
        {
          kind: "quiz",
          prompt: "איזה צליל מכפילים ב־6/4 ולמה?",
          options: ["את היסוד, כמו בכל אקורד", "את הבס, כי הוא העוגן שהקולות נשענים עליו", "את הסקסטה מעל הבס, כי היא עיצור"], answer: 1,
          why: "הקוורטה והסקסטה הן הצלילים שזזים. מכפילים את מה שיציב.",
        },
        {
          kind: "label", key: ["מי", "minor"], rhythm: "h h | h h | h h | w", rn: "i V64 i6 iiø65 Cad64 V7 i",
          lines: {
            s: "E5 D#5 E5 E5 E5 D#5 E5",
            a: "B4 B4 B4 C5 B4 A4 G4",
            t: "G4 F#4 E4 F#4 G4 F#4 E4",
            b: "E3 F#3 G3 A3 B3 B3 E3",
          },
          prompt: "במינור. האקורד השני והאקורד החמישי נכתבים אותו דבר. סמנו את שאר הדרגות.", palette: "i i6 iv iiø65 V V7 VI", fixed: [0, 1, 4],
          why: "‏V64 על פה♯ הוא V אמיתי בהיפוך, בדרך אל i6. ‏V64 על סי הוא עיכוב של V. אותו סימן, אקורדים אחרים.",
        },
      ],
    },
    {
      id: "warmup",
      title: "חימום: תבנית אחת בכל פעם",
      instructions: "כתבו קודם את הבס המוכפל. שני הקולות שנשארו זזים בצעדים.",
      items: [
        {
          kind: "write", key: ["רה", "major"], rhythm: "h h | w", rn: "I V64 I6", given: "sb", harmony: "figures", open: true,
          lines: { s: "D5 C#5 D5", a: "A4 A4 A4", t: "F#4 E4 D4", b: "D3 E3 F#3" },
          prompt: "עובר. הבס עולה, הסופרן מצייר שכן תחתון.",
        },
        {
          kind: "write", key: ["לה♭", "major"], rhythm: "h h | w", rn: "I IV64 I", given: "b", harmony: "figures", open: true,
          lines: { s: "Eb5 F5 Eb5", a: "Ab4 Ab4 Ab4", t: "C4 Db4 C4", b: "Ab2 Ab2 Ab2" },
          prompt: "שכן. הסופרן נשען {5-6-5}, והבס לא מתרגש.",
          want: [sopranoOn(1, 6)],
        },
        {
          kind: "write", key: ["סי", "minor"], rhythm: "h h | w", rn: "i V64 i6", given: "b", harmony: "figures", open: true,
          lines: { s: "B4 A#4 B4", a: "F#4 F#4 F#4", t: "D4 C#4 B3", b: "B2 C#3 D3" },
          prompt: "עובר במינור. שימו את הצליל המוביל בסופרן.",
          want: [sopranoOn(1, 7)],
        },
        {
          kind: "write", key: ["סול", "major"], rhythm: "h h | w", rn: "I V64 I6", given: "", hints: { s: [0], b: [0] }, harmony: "choose", open: true,
          palette: "I I6 IV64 V64 V43 vii°6", fixed: [0, 2],
          lines: { s: "B4 A4 G4", a: "D4 D4 D4", t: "G3 F#3 G3", b: "G2 A2 B2" },
          prompt: "הסופרן והבס מחליפים ביניהם את {1} ואת {3}. גשרו עם 6/4.",
          want: [uses(["V64"]), voiceExchange(0, 2, ["s", "b"])],
        },
        {
          kind: "write", key: ["מי♭", "major"], meter: [3, 4], rhythm: "q q q | h.", rn: "I I6 I64 IV", given: "b", harmony: "figures", open: true,
          lines: { s: "Bb4 Bb4 Bb4 C5", a: "G4 G4 G4 Ab4", t: "Eb4 Eb4 Eb4 Eb4", b: "Eb3 G3 Bb3 Ab3" },
          prompt: "מפורק. ככל שהקולות העליונים זזים פחות, כך טוב יותר.",
        },
        {
          kind: "write", key: ["דו", "minor"], rhythm: "h h | h h | w", rn: "iv i64 iv6 V i", given: "sb", harmony: "figures", open: true,
          lines: { s: "Ab4 G4 F4 G4 Eb4", a: "F4 Eb4 C4 D4 C4", t: "C4 C4 C4 B3 G3", b: "F3 G3 Ab3 G3 C3" },
          prompt: "הטוניקה כאורחת: ‏i64 עובר בתוך הסובדומיננטה.",
        },
      ],
    },
    {
      id: "hunt",
      title: "ציד שגיאות",
      instructions: "בכל קטע לכל היותר שגיאה אחת. בדקו קודם מה מוכפל ב־6/4.",
      items: [
        {
          kind: "hunt", key: ["לה", "major"], rhythm: "h h | h h | w", rn: "I IV64 I V I", plant: "doubling",
          lines: { s: "C#5 D5 C#5 B4 C#5", a: "E4 F#4 E4 E4 E4", t: "A3 F#3 A3 G#3 A3", b: "A2 A2 A2 E2 A2" }, fix: { t: "A3 A3 A3 G#3 A3" },
          why: "הטנור עוזב את לה ומכפיל את פה♯, אחד הקולות שנשענים. ב־6/4 מכפילים את הבס.",
        },
        {
          kind: "hunt", key: ["סי♭", "major"], rhythm: "h h | h h | h h", rn: "I V64 I6 ii6 V I", plant: "parallel-octaves",
          lines: { s: "D5 C5 D5 C5 C5 D5", a: "F4 F4 F4 G4 F4 F4", t: "Bb3 A3 Bb3 G3 A3 Bb3", b: "Bb2 C3 D3 Eb3 F3 Bb2" }, fix: { s: "D5 C5 Bb4 C5 C5 D5" },
          why: "הסופרן חוזר אל רה יחד עם הבס, דו–רה מול דו–רה. אם הוא ממשיך לרדת אל סי♭, מתקבלת החלפת קולות.",
        },
        {
          kind: "hunt", key: ["סי", "minor"], rhythm: "h h | h h | h h", rn: "i V64 i6 iv V i", plant: "leading-tone",
          lines: { s: "B4 A#4 F#4 G4 F#4 F#4", a: "F#4 F#4 F#4 E4 C#4 D4", t: "D4 C#4 B3 B3 A#3 B3", b: "B2 C#3 D3 E3 F#3 B2" }, fix: { s: "B4 A#4 B4 G4 F#4 F#4" },
          why: "לה♯ היא שכן תחתון של סי, וגם ב־6/4 עובר היא חייבת לחזור אליו. הקפיצה אל פה♯ משאירה אותה באוויר.",
        },
        {
          kind: "hunt", key: ["רה", "major"], rhythm: "h h | h h | w", rn: "I IV64 I V I", plant: "parallel-fifths",
          lines: { s: "F#5 G5 F#5 E5 D5", a: "A4 B4 A4 E4 F#4", t: "D4 D4 D4 C#4 A3", b: "D3 D3 D3 A2 D3" }, fix: { a: "A4 B4 A4 A4 F#4" },
          why: "לה מעל רה ואז מי מעל לה: האלט יורד עם הבס, קווינטה אחרי קווינטה. כשהוא נשאר על לה אין מה להקביל.",
        },
        {
          kind: "hunt", key: ["מי", "major"], rhythm: "q q q q | q q h | w", rn: "I IV64 I V64 I6 IV V I", plant: null,
          lines: {
            s: "B4 C#5 B4 B4 B4 A4 F#4 G#4",
            a: "G#4 A4 G#4 F#4 E4 E4 D#4 E4",
            t: "E4 E4 E4 D#4 B3 C#4 B3 B3",
            b: "E3 E3 E3 F#3 G#3 A3 B3 E3",
          },
          why: "שני אקורדי 6/4 ברצף, ושניהם על פעמות קלות: הראשון שכן, השני עובר. בשניהם הבס מוכפל.",
        },
        {
          kind: "hunt", key: ["פה", "major"], rhythm: "h h | w | h h | w", rn: "I I6 IV Cad64 V7 I", plant: "six-four",
          lines: { s: "A4 C5 Bb4 A4 C5 A4", a: "F4 F4 F4 F4 E4 C4", t: "C4 C4 D4 C4 Bb3 A3", b: "F3 A2 Bb2 C3 C3 F3" }, fix: { s: "A4 C5 Bb4 A4 G4 F4" },
          why: "פעמה חזקה לפני V7: זה הקדנציאלי. הסקסטה לה היא עיכוב, והיא צריכה לרדת אל סול ולא לקפוץ.",
        },
      ],
    },
    {
      id: "figured",
      title: "בס ממוספר",
      instructions: "ליד כל 6/4 רשמו לעצמכם את הסוג שלו לפני שאתם כותבים צליל.",
      items: [
        {
          kind: "write", key: ["רה♭", "major"], rhythm: "h h | h h | h h | h h | w", rn: "I IV64 I V64 I6 ii65 Cad64 V7 I", given: "b", hints: { s: [0] }, harmony: "figures",
          lines: {
            s: "Ab4 Bb4 Ab4 Ab4 Ab4 Bb4 Ab4 Gb4 F4",
            a: "F4 Gb4 F4 Eb4 Ab4 Eb4 F4 Eb4 Db4",
            t: "Db4 Db4 Db4 C4 Db4 Db4 Db4 C4 Ab3",
            b: "Db3 Db3 Db3 Eb3 F3 Gb3 Ab3 Ab3 Db3",
          },
          prompt: "שלושה סוגים בחמש תיבות: שכן, עובר, קדנציאלי.",
        },
        {
          kind: "write", key: ["סול", "minor"], meter: [3, 4], rhythm: "h q | h. | h q | h q | h.", rn: "i V64 i6 iv i64 iv6 V7 i", given: "b", harmony: "figures",
          lines: {
            s: "D5 D5 D5 Eb5 D5 C5 C5 Bb4",
            a: "G4 F#4 G4 G4 G4 G4 F#4 G4",
            t: "Bb3 A3 G3 G3 Bb3 C4 D4 D4",
            b: "G2 A2 Bb2 C3 D3 Eb3 D3 G2",
          },
          prompt: "במינור. שני גשרים עוברים, אחד בתוך i ואחד בתוך iv.",
        },
      ],
    },
    {
      id: "melody",
      title: "הרמוניזציה של סופרן",
      instructions: "חפשו צליל שכן וצליל עובר במנגינה. שם 6/4 ירגיש בבית.",
      items: [
        {
          kind: "write", key: ["פה", "major"], rhythm: "h h | h h | h h | h h | w", rn: "I IV64 I V64 I6 IV ii6 V7 I", given: "s", harmony: "choose",
          palette: "I I6 I64 ii ii6 ii65 iii IV IV6 IV64 V V6 V7 V65 V43 V42 V64 vi vii°6", fixed: [0, 8],
          lines: {
            s: "A4 Bb4 A4 G4 F4 F4 G4 E4 F4",
            a: "C4 D4 C4 C4 C4 Bb3 Bb3 Bb3 A3",
            t: "F3 F3 F3 E3 F3 D3 D3 C3 C3",
            b: "F2 F2 F2 G2 A2 Bb2 Bb2 C3 F2",
          },
          prompt: "השתמשו לפחות בשני אקורדי 6/4, אחד עובר ואחד שכן.",
          want: [uses(["V64"]), uses(["IV64"])],
        },
        {
          kind: "write", key: ["לה", "minor"], meter: [3, 4], rhythm: "h q | h q | h q | h q | h.", rn: "i iv64 i V65 i iv6 Cad64 V7 i", given: "s", harmony: "choose",
          palette: "i i6 i64 ii°6 iiø65 iv iv6 iv64 V V6 V7 V65 V43 V42 VI Cad64", fixed: [0, 8],
          lines: {
            s: "E5 F5 E5 D5 C5 A4 A4 G#4 A4",
            a: "A4 A4 C5 B4 A4 A4 E4 D4 C4",
            t: "C4 D4 E4 E4 E4 D4 C4 B3 A3",
            b: "A3 A3 A3 G#3 A3 F3 E3 E3 A2",
          },
          prompt: "פתחו עם נדנוד מעל הטוניקה וסיימו עם קוורט־סקסט קדנציאלי.",
          want: [uses(["iv64"]), uses(["Cad64"])],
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
          prompt: "כתבו שמונה תיבות ליווי לשיר ערש, שבהן הבס נשאר על הטוניקה כמה שיותר.",
          steps: [
            "הניחו מנגינה פשוטה מעל נדנוד של I ו־IV64.",
            "בתיבה החמישית הזיזו סוף סוף את הבס, עם 6/4 עובר.",
            "סיימו בקוורט־סקסט קדנציאלי, ואז נסו סוף אחר: נדנוד I–IV64–I שהולך ונעלם.",
          ],
        },
      ],
    },
  ],
};
