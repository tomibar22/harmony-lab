import { cascade, sopranoOn, uses } from "../../workbook/constraints";
import { WorkbookData } from "../../workbook/tasks";

/** Unit 11 - the cadential six-four. All passages are original. */

export const WB11: WorkbookData = {
  unit: 11,
  title: "הקוורט־סקסט הקדנציאלי – תרגול",
  lede: "עיכוב אחד, במקום אחד, ברגע הנכון. לומדים לשמוע אותו, לפתור אותו, ולדעת מתי אין לו מקום.",
  exercises: [
    {
      id: "delay-ear",
      title: "האם V מתעכב?",
      instructions: "הקשיבו לרגע שבו הבס מגיע אל {5}. האם מעליו כבר יושב V, או שהקולות העליונים עוד תלויים באוויר?",
      items: [
        {
          kind: "ear", key: ["רה", "major"], rhythm: "h h | h h | w", rn: "I ii6 Cad64 V I",
          lines: { s: "F#5 E5 D5 C#5 D5", a: "D5 B4 A4 A4 A4", t: "D4 E4 F#4 E4 F#4", b: "D3 G3 A3 A2 D3" },
          prompt: "חמישה אקורדים. מה שמעתם?", options: ["[I ii6 V V7 I]", "[I ii6 Cad64 V I]", "[I V43 I6 V I]"], answer: 1,
          why: "הבס כבר הגיע אל לה, אבל רה ופה♯ עוד מחזיקים. רק באמצע התיבה הם יורדים ומגלים את V.",
        },
        {
          kind: "ear", key: ["פה", "major"], rhythm: "h h | h h | w", rn: "I IV V V7 I",
          lines: { s: "C5 Bb4 G4 Bb4 A4", a: "A4 F4 E4 E4 F4", t: "C4 D4 C4 C4 C4", b: "F3 Bb3 C4 C3 F3" },
          prompt: "חמישה אקורדים. האם V מתעכב?", options: ["[I IV Cad64 V I]", "[I IV V V7 I]", "[I ii6 Cad64 V7 I]"], answer: 1,
          why: "‏V מופיע מיד, נקי, ורק הספטימה מצטרפת אליו. אין עיכוב.",
        },
        {
          kind: "ear", key: ["סול", "minor"], rhythm: "h h | h h | w", rn: "i iv Cad64 V i",
          lines: { s: "Bb4 C5 Bb4 A4 G4", a: "G4 G4 G4 F#4 D4", t: "D4 Eb4 D4 D4 Bb3", b: "G3 C3 D3 D3 G2" },
          prompt: "במינור.", options: ["[i iv Cad64 V i]", "[i iv V V7 i]", "[i ii°6 V V7 i]"], answer: 0,
          why: "סי♭ וסול נתלים מעל רה, ואז יורדים אל לה ופה♯. העיכוב נפתר ישר אל הצליל המוביל.",
        },
        {
          kind: "ear", key: ["סי♭", "major"], rhythm: "q q q q | h h", rn: "I V6 I ii6 Cad64 V", open: true,
          lines: { s: "D5 C5 Bb4 C5 Bb4 A4", a: "F4 F4 F4 G4 F4 F4", t: "Bb3 C4 D4 Eb4 D4 C4", b: "Bb2 A2 Bb2 Eb3 F3 F3" },
          prompt: "המשפט נעצר באמצע. איך הוא מגיע לעצירה?",
          options: ["[I V6 I ii6 Cad64 V]", "[I V6 I ii6 V V7]", "[I V43 I6 IV Cad64 V]"], answer: 0,
          why: "גם חצי קדנצה יכולה להתעכב: V64, ואז V שנשאר פתוח.",
        },
        {
          kind: "ear", key: ["לה", "major"], rhythm: "q q q q | h h | w", rn: "I V43 I6 ii6 Cad64 V7 I",
          lines: {
            s: "C#5 D5 E5 D5 C#5 B4 A4",
            a: "A4 G#4 A4 B4 A4 G#4 E4",
            t: "E4 E4 E4 F#4 E4 D4 C#4",
            b: "A2 B2 C#3 D3 E3 E3 A2",
          },
          prompt: "שבעה אקורדים. שירו את הבס עד הסוף.",
          options: ["[I V65 I ii6 Cad64 V7 I]", "[I V43 I6 IV V V7 I]", "[I V43 I6 ii6 Cad64 V7 I]"], answer: 2,
          why: "הבס מטפס בצעדים מלה עד מי, ועל מי הוא עומד. הסופרן מגיע לשיא ויורד {5-4-3-2-1}.",
        },
      ],
    },
    {
      id: "read",
      title: "קוראים את התווים",
      instructions: "המבחן הוא הבס והפעמה, לא רק שמות הצלילים.",
      items: [
        {
          kind: "label", key: ["סול", "major"], rhythm: "h h | h h | h h | w", rn: "I V65 I IV Cad64 V7 I",
          lines: {
            s: "D5 C5 B4 C5 B4 A4 G4",
            a: "B4 A4 G4 G4 G4 F#4 D4",
            t: "D4 D4 D4 E4 D4 C4 B3",
            b: "G3 F#3 G3 C3 D3 D3 G2",
          },
          prompt: "סמנו דרגות.", palette: "I IV ii6 V65 V7 Cad64", fixed: [0],
          why: "סול, סי ורה על בס של רה, בפעמה החזקה: זו דומיננטה מעוכבת, לא טוניקה.",
        },
        {
          kind: "quiz",
          prompt: "איזה צליל מוכפל ב־V64, ולמה?",
          music: {
            key: ["דו", "major"], rhythm: "h h | w", rn: "Cad64 V I", showRn: true,
            lines: { s: "E5 D5 C5", a: "C5 B4 G4", t: "G4 G4 E4", b: "G3 G3 C3" },
          },
          options: ["סול: הבס, הצליל היחיד ששייך ל־V", "דו: היסוד של הטוניקה", "מי: הצליל שבסופרן"], answer: 0,
          why: "דו ומי הם צלילי עיכוב, ועיכוב לא מכפילים. סול הוא הצליל היציב.",
        },
        {
          kind: "quiz",
          prompt: "לאן הולכים שני הצלילים המסומנים?",
          music: {
            key: ["מי♭", "major"], rhythm: "h h", rn: "ii6 Cad64", showRn: true, open: true, marks: [["s", 1], ["a", 1]],
            lines: { s: "Ab4 G4", a: "F4 Eb4", t: "C4 Bb3", b: "Ab2 Bb2" },
          },
          options: ["סול אל פה, מי♭ אל רה", "סול אל לה♭, מי♭ אל פה", "שניהם נשארים, והבס יורד אל מי♭"], answer: 0,
          why: "הסקסטה יורדת אל הקווינטה, הקוורטה אל הטרצה. הבס מחכה.",
        },
        {
          kind: "quiz",
          prompt: "במשקל 4/4, איפה V64 יישמע כעיכוב אמיתי?",
          options: ["על פעמה 1, ופתרונו על פעמה 3", "על פעמה 2, ופתרונו על פעמה 3", "על פעמה 4, ופתרונו על פעמה 1"], answer: 0,
          why: "המתח צריך לשבת על פעמה חזקה מזו של הפתרון. אחרת הוא נשמע כתאונה, לא כעיכוב.",
        },
        {
          kind: "label", key: ["פה", "minor"], rhythm: "h h | h h | h h | w", rn: "i vii°6 i6 iv Cad64 V7 i",
          lines: {
            s: "C5 Bb4 Ab4 Db5 C5 Bb4 Ab4",
            a: "F4 E4 F4 F4 Ab4 G4 F4",
            t: "Ab3 Bb3 C4 F4 F4 E4 C4",
            b: "F3 G3 Ab3 Bb3 C4 C3 F3",
          },
          prompt: "במינור. הבס מטפס חמישה צעדים. איפה הוא מפסיק להיות גשר?", palette: "i i6 iv vii°6 V7 Cad64", fixed: [0],
          why: "עד לה♭ זו עדיין טוניקה. סי♭ היא ההכנה, ודו כבר הדומיננטה, גם אם היא מתעכבת.",
        },
      ],
    },
    {
      id: "warmup",
      title: "חימום: עיכוב ופתרון",
      instructions: "הבס עומד, הסקסטה והקוורטה יורדות בצעד. מכפילים את הבס.",
      items: [
        {
          kind: "write", key: ["דו", "major"], rhythm: "h h | w", rn: "Cad64 V I", given: "b", harmony: "figures", figs: "= 5/3 =",
          lines: { s: "E5 D5 C5", a: "C5 B4 G4", t: "G4 G4 E4", b: "G3 G3 C3" },
          prompt: "העיכוב לבדו: 6/4 אל 5/3, ואז הביתה.",
        },
        {
          kind: "write", key: ["סול", "major"], rhythm: "h | h h | w", rn: "ii6 Cad64 V7 I", given: "b", harmony: "labels",
          lines: { s: "C5 B4 A4 G4", a: "A4 G4 F#4 D4", t: "E4 D4 C4 B3", b: "C3 D3 D3 G2" },
          prompt: "עכשיו אל V7: גם האוקטבה מעל הבס יורדת, וכל הקולות העליונים גולשים יחד.",
          want: [cascade(1)],
        },
        {
          kind: "write", key: ["סי", "minor"], rhythm: "h | h h | w", rn: "iv Cad64 V i", given: "b", harmony: "figures", figs: "= = 5/♯ =",
          lines: { s: "E5 D5 C#5 B4", a: "G4 F#4 F#4 F#4", t: "B3 B3 A#3 D4", b: "E3 F#3 F#3 B2" },
          prompt: "במינור הקוורטה יורדת אל הצליל המוביל המוגבה.",
        },
        {
          kind: "write", key: ["לה", "major"], rhythm: "h h | h h | w", rn: "I IV Cad64 V I", given: "s", harmony: "choose",
          palette: "I I6 IV ii6 V V7 Cad64", fixed: [0],
          lines: { s: "C#5 D5 C#5 B4 A4", a: "A4 A4 A4 G#4 E4", t: "E4 F#4 E4 E4 C#4", b: "A2 D3 E3 E3 A2" },
          prompt: "דו♯ על הפעמה החזקה, רגע לפני הסוף. נצלו אותו.",
          want: [uses(["Cad64"])],
        },
        {
          kind: "write", key: ["פה", "major"], rhythm: "h h | h h | w", rn: "I I6 V V7 I", given: "s", harmony: "choose",
          palette: "I I6 IV ii6 V V7 Cad64", fixed: [0],
          lines: { s: "C5 A4 G4 E4 F4", a: "F4 F4 E4 C4 C4", t: "A3 C4 C4 Bb3 A3", b: "F3 A3 C3 C3 F3" },
          prompt: "גם כאן {3-2} לפני הסוף, אבל {3} על פעמה חלשה. האם יש מקום ל־V64?",
          remark: "אין: עיכוב על פעמה חלשה לא מתעכב. לה מתאים כאן לטוניקה",
        },
        {
          kind: "write", key: ["מי", "major"], rhythm: "h | h h | w", rn: "ii6 Cad64 V7 I", given: "", harmony: "labels",
          lines: { s: "A4 G#4 F#4 E4", a: "F#4 E4 D#4 B3", t: "C#4 B3 A3 G#3", b: "A2 B2 B2 E3" },
          prompt: "קדנצה שלמה, כולה שלכם. סיימו כשהסופרן על {1}.",
          want: [sopranoOn(-1, 1)],
        },
      ],
    },
    {
      id: "hunt",
      title: "ציד שגיאות",
      instructions: "בכל קטע לכל היותר שגיאה אחת. האזינו, הקישו על האקורד שבו היא נשמעת, ובחרו מה היא.",
      items: [
        {
          kind: "hunt", key: ["סי♭", "major"], rhythm: "h h | h h | w", rn: "I ii6 Cad64 V I", plant: "six-four",
          lines: { s: "D5 C5 D5 C5 Bb4", a: "Bb4 G4 Bb4 A4 F4", t: "F4 G4 F4 F4 D4", b: "Bb2 Eb3 F3 F3 Bb2" }, fix: { a: "Bb4 C5 Bb4 A4 F4" },
          why: "סי♭ באלט באה בקפיצה מסול. לעיכוב צריך להתכונן: הקוורטה נכנסת מצליל משותף או בצעד.",
        },
        {
          kind: "hunt", key: ["לה", "minor"], rhythm: "h h | h h | w", rn: "i iv Cad64 V7 i", plant: null,
          lines: { s: "C5 D5 C5 B4 A4", a: "A4 A4 A4 G#4 E4", t: "E4 F4 E4 D4 C4", b: "A2 D3 E3 E3 A2" },
          why: "דו יורד לסי, לה יורד לסול♯, והאוקטבה יורדת אל הספטימה. הכול נפתר כמו שצריך.",
        },
        {
          kind: "hunt", key: ["סול", "major"], rhythm: "h h | h h | w", rn: "I IV Cad64 V I", plant: "parallel-fifths",
          lines: { s: "B4 C5 B4 A4 G4", a: "D4 E4 D4 D4 B3", t: "D3 G3 G3 F#3 G3", b: "G2 C3 D3 D3 G2" }, fix: { t: "G3 G3 G3 F#3 G3" },
          why: "הטנור והבס יוצאים יחד, סול–רה ואז דו–סול. השאירו את סול במקומו: הוא ממילא הקוורטה של V64 בתיבה הבאה.",
        },
        {
          kind: "hunt", key: ["דו", "minor"], rhythm: "h h | h h | w", rn: "i ii°6 Cad64 V7 i", plant: "seventh-resolution",
          lines: { s: "C5 D5 C5 B4 C5", a: "Eb4 D4 Eb4 D4 Eb4", t: "G3 Ab3 G3 F3 G3", b: "C3 F2 G2 G2 C3" }, fix: { t: "G3 Ab3 G3 F3 Eb3" },
          why: "האוקטבה מעל הבס ירדה יפה אל הספטימה פה, אבל הספטימה חזרה למעלה. היא צריכה להמשיך עוד צעד, אל מי♭.",
        },
        {
          kind: "hunt", key: ["מי", "major"], rhythm: "h h | h h | w", rn: "I ii6 Cad64 V I", plant: "doubled-leading-tone",
          lines: { s: "E4 F#4 E4 D#4 E4", a: "B3 C#4 B3 D#4 B3", t: "G#3 A3 G#3 F#3 G#3", b: "E2 A2 B2 B2 E2" }, fix: { a: "B3 C#4 B3 B3 B3" },
          why: "רה♯ כבר נמצא בסופרן, כפתרון של הקוורטה. האלט לא צריך לקפוץ אליו: סי, הבס המוכפל, פשוט נשאר.",
        },
        {
          kind: "hunt", key: ["פה", "major"], rhythm: "h h | h h | w", rn: "I IV Cad64 V I", plant: "parallel-octaves",
          lines: { s: "A4 Bb4 A4 G4 A4", a: "F4 F4 F4 E4 F4", t: "C4 D4 C4 C4 F3", b: "F2 Bb2 C3 C3 F2" }, fix: { t: "C4 D4 C4 C4 C4" },
          why: "בצעד האחרון הטנור קופץ דו–פה בדיוק כמו הבס. דו שייך גם ל־I, אז הוא יכול להישאר.",
        },
      ],
    },
    {
      id: "figured",
      title: "בס ממוספר",
      instructions: "ספרור 6/4 ואחריו 5/3 מעל אותו בס: העיכוב כתוב לפניכם. חשבו מראש מאיפה הקוורטה תגיע.",
      items: [
        {
          kind: "write", key: ["סי♭", "major"], rhythm: "h q q | h h | h h | h h | w", rn: "I I6 ii6 Cad64 V42 I6 ii6 Cad64 V7 I",
          given: "b", harmony: "figures",
          lines: {
            s: "D5 D5 C5 Bb4 A4 Bb4 C5 Bb4 A4 Bb4",
            a: "Bb4 Bb4 G4 F4 F4 F4 G4 F4 Eb4 D4",
            t: "F4 F4 Eb4 D4 C4 D4 C4 D4 C4 Bb3",
            b: "Bb2 D3 Eb3 F3 Eb3 D3 Eb3 F3 F2 Bb2",
          },
          prompt: "שתי כניסות של 6/4. בראשונה הבס לא ממתין: הוא יורד אל הספטימה, והקדנצה נדחית.",
        },
        {
          kind: "write", key: ["מי", "minor"], meter: [3, 4], rhythm: "h q | h q | h q | h q | h.", rn: "i V65 i vii°6 i6 iv Cad64 V7 i",
          given: "b", hints: { s: [0] }, harmony: "figures",
          lines: {
            s: "B4 A4 G4 A4 B4 C5 B4 A4 G4",
            a: "G4 F#4 G4 F#4 E4 E4 G4 F#4 E4",
            t: "B3 B3 B3 D#4 E4 E4 E4 D#4 B3",
            b: "E3 D#3 E3 F#3 G3 A3 B3 B2 E3",
          },
          prompt: "במינור, במשקל משולש. הבס מטפס בצעדים עד הקדנצה.",
        },
      ],
    },
    {
      id: "melody",
      title: "הרמוניזציה של סופרן",
      instructions: "חפשו {3-2} או {1-7} שמתחילים על פעמה חזקה לפני הסוף: שם V64 מרגיש בבית.",
      items: [
        {
          kind: "write", key: ["רה", "major"], rhythm: "h h | q q q q | h h | w", rn: "I V65 I V43 I6 ii6 Cad64 V I",
          given: "s", harmony: "choose", palette: "I I6 IV ii ii6 V V6 V7 V65 V43 V42 vii°6 Cad64", fixed: [0, 8],
          lines: {
            s: "F#4 G4 F#4 G4 A4 G4 F#4 E4 D4",
            a: "D4 E4 D4 C#4 D4 E4 D4 C#4 A3",
            t: "A3 A3 A3 A3 A3 B3 A3 A3 F#3",
            b: "D3 C#3 D3 E3 F#3 G3 A3 A2 D3",
          },
          prompt: "סיימו ב־V64, ומצאו לו הכנה.",
          want: [uses(["Cad64"]), uses(["IV", "ii", "ii6"])],
        },
        {
          kind: "write", key: ["דו", "minor"], meter: [3, 4], rhythm: "q q q | h q | h q | h q | h.", rn: "i V6 i vii°6 i6 iv ii°6 Cad64 V7 i",
          given: "s", harmony: "choose", palette: "i i6 iv ii°6 V V6 V7 V65 V43 V42 vii°6 Cad64", fixed: [0, 9],
          lines: {
            s: "Eb5 D5 C5 B4 C5 C5 D5 C5 B4 C5",
            a: "G4 G4 G4 F4 G4 Ab4 Ab4 G4 F4 Eb4",
            t: "C4 D4 Eb4 D4 C4 C4 F4 Eb4 D4 C4",
            b: "C3 B2 C3 D3 Eb3 F3 F3 G3 G2 C3",
          },
          prompt: "במינור. דו על הפעמה החזקה, רגע לפני הסוף: האם זו כבר הטוניקה?",
          want: [uses(["Cad64"])],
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
          prompt: "קחו משפט שכתבתם ביחידה קודמת, ושכתבו רק את שתי התיבות האחרונות שלו עם V64.",
          steps: [
            "ודאו ש־V64 יושב על פעמה חזקה. אם אין מקום, הרחיבו את המשפט בתיבה.",
            "כתבו שלושה סופרנים שונים מעל אותה קדנצה: {3-2-1}, {1-7-1} ו־{5-4-3}.",
            "נגנו עם העיכוב ובלעדיו. מה קורה לציפייה?",
          ],
        },
      ],
    },
  ],
};
