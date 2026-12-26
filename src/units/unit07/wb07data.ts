import { complete, sopranoOn } from "../../workbook/constraints";
import { WorkbookData } from "../../workbook/tasks";

/** Unit 7 - I, V, V7. All passages are original. */

const CADENCES = ["קדנצה אותנטית שלמה", "קדנצה אותנטית לא שלמה", "חצי קדנצה"];

export const WB07: WorkbookData = {
  unit: 7,
  title: "‏I, V ו־V7 – תרגול",
  lede: "מהאוזן אל הכתב: קדנצות בשמיעה, חיבורים קצרים, ציד שגיאות, ואז בס ממוספר ומלודיה שלמה – והכול בשלושה אקורדים בלבד.",
  exercises: [
    {
      id: "cadence-ear",
      title: "איזו קדנצה שמעתם?",
      instructions: "הקשיבו לסוף: האם המשפט נסגר, נסגר ברכות או נעצר על V? אחרי התשובה ייפתחו התווים.",
      items: [
        {
          kind: "ear", key: ["סול", "major"], rhythm: "h h | h h | w", rn: "I V I V7 I",
          lines: { s: "B4 A4 B4 A4 G4", a: "G4 F#4 G4 F#4 D4", t: "D4 D4 D4 C4 B3", b: "G2 D3 G2 D3 G2" },
          prompt: "איך נגמר המשפט?", options: CADENCES, answer: 0,
          why: "‏V7–I ביסודם, והסופרן נוחת על {1}. זו הנקודה שבסוף המשפט.",
        },
        {
          kind: "ear", key: ["רה", "major"], rhythm: "h h | h h | w", rn: "I V I I V", open: true,
          lines: { s: "F#4 E4 D4 F#4 E4", a: "D4 C#4 D4 D4 C#4", t: "A3 A3 F#3 A3 A3", b: "D3 A2 D3 D3 A2" },
          prompt: "איך נגמר המשפט?", options: CADENCES, answer: 2,
          why: "המשפט נעצר על V, בלי ספטימה. שאלה שמחכה לתשובה.",
        },
        {
          kind: "ear", key: ["פה", "major"], rhythm: "h h | h h | w", rn: "I V7 I V7 I",
          lines: { s: "A4 G4 A4 Bb4 A4", a: "C4 Bb3 A3 C4 C4", t: "F3 E3 F3 E3 F3", b: "F2 C3 F2 C3 F2" },
          prompt: "איך נגמר המשפט?", options: CADENCES, answer: 1,
          why: "הבס סוגר, אבל הסופרן נשאר על {3}: סגירה רכה.",
        },
        {
          kind: "ear", key: ["מי", "minor"], rhythm: "h h | h h | w", rn: "i V i V7 i",
          lines: { s: "G4 F#4 E4 D#4 E4", a: "B3 B3 B3 B3 B3", t: "E3 D#3 G3 A3 G3", b: "E2 B2 E2 B2 E2" },
          prompt: "במינור: איך נגמר המשפט?", options: CADENCES, answer: 0,
          why: "רה♯, הצליל המוביל, עולה בסופרן אל {1}. סגירה מלאה.",
        },
        {
          kind: "ear", key: ["לה", "minor"], rhythm: "h h | h h | w", rn: "i V7 i i V", open: true,
          lines: { s: "C5 B4 A4 C5 B4", a: "A4 G#4 E4 E4 E4", t: "E4 D4 C4 A3 G#3", b: "A2 E3 A2 A2 E2" },
          prompt: "במינור: איך נגמר המשפט?", options: CADENCES, answer: 2,
          why: "עצירה על V. הסופרן נשאר על {2}, הצליל שמעל הטוניקה.",
        },
        {
          kind: "ear", key: ["סי♭", "major"], rhythm: "h h | h h | w", rn: "I V I V7 I",
          lines: { s: "F5 F5 F5 F5 F5", a: "Bb4 A4 Bb4 A4 Bb4", t: "D4 C4 D4 Eb4 D4", b: "Bb2 F2 Bb2 F3 Bb2" },
          prompt: "הסופרן לא זז. ובכל זאת, איך נגמר המשפט?", options: CADENCES, answer: 1,
          why: "הסופרן יושב על {5}, הצליל המשותף. ההרמוניה נסגרת, המלודיה לא.",
        },
      ],
    },
    {
      id: "read",
      title: "קוראים את התווים",
      instructions: "סמנו דרגות, ומצאו מי מחזיק את הצלילים שיש להם חובות.",
      items: [
        {
          kind: "label", key: ["רה", "major"], rhythm: "h h | h h | h h | w", rn: "I V I I V V7 I",
          lines: {
            s: "F#5 E5 D5 A4 A4 C#5 D5", a: "A4 A4 F#4 F#4 E4 G4 F#4", t: "D4 C#4 D4 D4 C#4 A3 A3", b: "D3 A2 D3 D3 A2 A2 D3",
          },
          prompt: "סמנו כל אקורד: I, V או V7.", palette: "I V V7", fixed: [0],
          why: "ה־V הופך ל־V7 ברגע שסול נכנס באלט.",
        },
        {
          kind: "quiz",
          prompt: "איזה קול מחזיק את הצליל המוביל של V7?",
          music: {
            key: ["מי♭", "major"], rhythm: "h h | w", rn: "I V7 I", showRn: true,
            lines: { s: "Bb4 Ab4 G4", a: "Eb4 D4 Eb4", t: "G3 F3 Eb3", b: "Eb3 Bb2 Eb3" },
          },
          options: ["סופרן", "אלט", "טנור", "בס"], answer: 1,
          why: "רה באלט הוא {7}, והוא עולה למי♭. לה♭ בסופרן הוא הספטימה, והיא יורדת לסול.",
        },
        {
          kind: "quiz",
          prompt: "באקורד האחרון אין קווינטה. למה?",
          music: {
            key: ["דו", "major"], rhythm: "h h | w", rn: "I V7 I", showRn: true,
            lines: { s: "E5 D5 C5", a: "G4 F4 E4", t: "C4 B3 C4", b: "C3 G2 C3" },
          },
          options: [
            "כי V7 שלם וכל הקולות נפתרו כחוק",
            "כי הכותב שכח את הסול",
            "כי אסור לסיים באקורד שלם",
          ],
          answer: 0,
          why: "סי עולה, פה יורד, רה יורד אל {1}. לא נשאר קול שיתפוס את סול, וזה בסדר גמור.",
        },
        {
          kind: "label", key: ["דו", "minor"], rhythm: "h h | h h | h h | h h", rn: "i V7 i V i i V7 i",
          lines: {
            s: "Eb5 F5 Eb5 D5 C5 G4 F4 Eb4", a: "G4 G4 G4 G4 Eb4 Eb4 D4 C4", t: "C4 B3 C4 B3 C4 C4 B3 G3", b: "C3 G2 C3 G2 C3 C3 G2 C3",
          },
          prompt: "במינור: i, V או V7? שימו לב מתי פה נמצא באקורד.", palette: "i V V7", fixed: [0],
          why: "פעמיים פה בסופרן, ופעמיים הוא יורד בצעד למי♭.",
        },
        {
          kind: "quiz",
          prompt: "לאן ימשיכו שני הצלילים המסומנים כשיגיע i?",
          music: {
            key: ["סול", "minor"], rhythm: "h h", rn: "i V7", showRn: true, open: true, marks: [["s", 1], ["a", 1]],
            lines: { s: "Bb4 C5", a: "G4 F#4", t: "D4 D4", b: "G3 D3" },
          },
          options: ["דו יורד לסי♭, פה♯ עולה לסול", "שניהם עולים בצעד", "דו נשאר במקומו, פה♯ יורד לרה"], answer: 0,
          why: "דו הוא הספטימה, פה♯ הוא הצליל המוביל. הם נעים בכיוונים מנוגדים ונפגשים בטרצה סול–סי♭.",
        },
      ],
    },
    {
      id: "warmup",
      title: "חימום: חיבורים קצרים",
      instructions: "השלימו את הקולות החסרים. כל פתרון חוקי מתקבל: בלי מקבילות, צליל מוביל עולה, ספטימה יורדת בצעד.",
      items: [
        {
          kind: "write", key: ["דו", "major"], rhythm: "h h | w", rn: "I V I", given: "sb", harmony: "labels",
          lines: { s: "E5 D5 C5", a: "G4 G4 E4", t: "C4 B3 G3", b: "C3 G3 C3" },
          prompt: "השלימו אלט וטנור.",
        },
        {
          kind: "write", key: ["רה", "major"], rhythm: "h h | w", rn: "I V7 I", given: "sb", harmony: "labels",
          lines: { s: "D5 C#5 D5", a: "F#4 G4 F#4", t: "A3 A3 A3", b: "D3 A2 D3" },
          prompt: "השלימו אלט וטנור, כך שהטוניקה האחרונה תהיה שלמה.",
          want: [complete(2)],
          remark: "‏V7 ויתר על הקווינטה מי, והכפיל את היסוד",
        },
        {
          kind: "write", key: ["סול", "minor"], rhythm: "h h | w", rn: "i V7 i", given: "sb", harmony: "labels",
          lines: { s: "D5 C5 Bb4", a: "G4 F#4 G4", t: "Bb3 A3 G3", b: "G3 D3 G2" },
          prompt: "והפעם V7 שלם. זכרו להגביה את הצליל המוביל.",
          want: [complete(1)],
          remark: "המחיר: טוניקה אחרונה בלי קווינטה",
        },
        {
          kind: "write", key: ["פה", "major"], rhythm: "h q q | w", rn: "I V V7 I", given: "sb", harmony: "labels",
          lines: { s: "F5 E5 E5 F5", a: "A4 G4 G4 F4", t: "C4 C4 Bb3 A3", b: "F3 C3 C3 F2" },
          prompt: "הכניסו את הספטימה של V7 בצעד, אחרי ש־V כבר נשמע.",
          remark: "הטנור יורד דו–סי♭–לה: הספטימה נכנסת כצליל עובר",
        },
        {
          kind: "write", key: ["מי", "minor"], rhythm: "h h | h h", rn: "i V i V", given: "s", harmony: "labels", open: true,
          lines: { s: "G4 F#4 E4 D#4", a: "E4 D#4 B3 B3", t: "B3 B3 G3 F#3", b: "E3 B2 E2 B2" },
          prompt: "רק הסופרן נתון. השלימו שלושה קולות עד חצי הקדנצה.",
        },
        {
          kind: "write", key: ["לה♭", "major"], rhythm: "h h | w", rn: "I V7 I", given: "", harmony: "labels",
          lines: { s: "C5 Bb4 Ab4", a: "Eb4 Db4 C4", t: "Ab3 G3 Ab3", b: "Ab2 Eb3 Ab2" },
          prompt: "כתבו לבד את כל ארבעת הקולות, עם {3-2-1} בסופרן.",
          want: [sopranoOn(0, 3), sopranoOn(1, 2), sopranoOn(2, 1)],
        },
      ],
    },
    {
      id: "hunt",
      title: "ציד שגיאות",
      instructions: "בכל קטע לכל היותר שגיאה אחת. האזינו, הקישו על האקורד שבו היא נשמעת, ובחרו מה היא.",
      items: [
        {
          kind: "hunt", key: ["סי", "minor"], rhythm: "h h | h h | w", rn: "i V i V7 i", plant: "leading-tone",
          lines: { s: "B4 A#4 D5 C#5 D5", a: "F#4 F#4 F#4 A#4 F#4", t: "D4 C#4 D4 E4 D4", b: "B2 F#2 B2 F#3 B2" },
          fix: { s: "B4 A#4 B4 C#5 D5" },
          why: "לה♯ בסופרן קופץ אל רה במקום לעלות לסי. בקול העליון אין לצליל המוביל לאן להתחמק.",
        },
        {
          kind: "hunt", key: ["רה", "major"], rhythm: "h h | h h | w", rn: "I V7 I V7 I", plant: "seventh-resolution",
          lines: { s: "D5 E5 F#5 E5 D5", a: "F#4 G4 A4 G4 F#4", t: "A3 C#4 D4 C#4 A3", b: "D3 A2 D3 A2 D3" },
          fix: { a: "F#4 G4 F#4 G4 F#4" },
          why: "סול באלט הוא הספטימה של V7, והוא עולה ללה. הספטימה יורדת בצעד.",
        },
        {
          kind: "hunt", key: ["דו", "minor"], rhythm: "h h | h h | w", rn: "i V i V7 i", plant: null,
          lines: { s: "Eb5 D5 C5 B4 C5", a: "G4 G4 G4 F4 Eb4", t: "C4 B3 Eb4 D4 C4", b: "C3 G2 C3 G2 C3" },
          why: "הכול במקומו: סי עולה לדו, פה יורד למי♭, והאקורד האחרון מוותר על הקווינטה כחוק.",
        },
        {
          kind: "hunt", key: ["לה", "minor"], rhythm: "h h | h h | w", rn: "i V i V7 i", plant: "parallel-octaves",
          lines: { s: "C5 B4 A4 B4 C5", a: "A4 E4 E4 D4 C4", t: "A3 G#3 C4 G#3 E3", b: "A2 E2 A2 E2 A2" },
          fix: { a: "E4 E4 E4 D4 C4" },
          why: "האלט והבס יורדים יחד מלה אל מי. שני קולות הפכו לאחד.",
        },
        {
          kind: "hunt", key: ["מי♭", "major"], rhythm: "h h | h h | w", rn: "I V I V7 I", plant: "doubled-leading-tone",
          lines: { s: "Bb4 Bb4 G4 F4 Eb4", a: "Eb4 D4 Eb4 D4 Bb3", t: "G3 D4 Bb3 Ab3 G3", b: "Eb3 Bb2 Eb3 Bb2 Eb3" },
          fix: { t: "G3 Bb3 Bb3 Ab3 G3" },
          why: "רה מופיע גם באלט וגם בטנור. שני צלילים מובילים היו רוצים לעלות יחד, באוקטבות או באוניסון.",
        },
        {
          kind: "hunt", key: ["פה", "minor"], rhythm: "h h | h h | w", rn: "i V i V7 i", plant: "seventh-resolution",
          lines: { s: "F4 E4 F4 G4 Ab4", a: "C4 C4 C4 E4 C4", t: "Ab3 G3 Ab3 Bb3 C4", b: "F2 C3 F2 C3 F2" },
          fix: { t: "Ab3 G3 Ab3 Bb3 Ab3" },
          why: "סי♭ בטנור עולה לדו. גם בקול פנימי הספטימה יורדת בצעד.",
        },
      ],
    },
    {
      id: "figured",
      title: "בס ממוספר",
      instructions: "הבס והספרור נתונים. כתבו שלושה קולות עליונים, ותנו לסופרן קו שאפשר לשיר.",
      items: [
        {
          kind: "write", key: ["מי♭", "major"], meter: [3, 4], rhythm: "h q | h q | q q q | h.", rn: "I V7 I I V V V7 I",
          given: "b", hints: { s: [0] }, harmony: "figures",
          lines: {
            s: "G4 Ab4 G4 Eb4 D4 F4 F4 Eb4", a: "Eb4 D4 Eb4 Bb3 Bb3 D4 D4 Bb3",
            t: "Bb3 Bb3 Bb3 G3 F3 Bb3 Ab3 G3", b: "Eb3 Bb2 Eb3 Eb3 Bb2 Bb2 Bb2 Eb3",
          },
          prompt: "שמונה אקורדים. התו הראשון של הסופרן נתון.",
        },
        {
          kind: "write", key: ["פה♯", "minor"], rhythm: "h h | h h | h h | h h", rn: "i V i i V7 i V7 i",
          given: "b", harmony: "figures",
          lines: {
            s: "A4 G#4 A4 A4 B4 A4 G#4 F#4", a: "F#4 E#4 F#4 F#4 E#4 F#4 E#4 C#4",
            t: "C#4 C#4 C#4 C#4 C#4 C#4 B3 A3", b: "F#3 C#3 F#3 F#2 C#3 F#3 C#3 F#2",
          },
          prompt: "במינור. דיאז לבדו מתחת לבס מגביה את הטרצה שמעליו.",
          want: [sopranoOn(7, 1)],
          remark: "הסופרן מסתיים {3-2-1}",
        },
      ],
    },
    {
      id: "melody",
      title: "הרמוניזציה של סופרן",
      instructions: "בחרו לכל צליל I, V או V7, ואז כתבו בס, טנור ואלט. התחילו מהקדנצה ומהבס.",
      items: [
        {
          kind: "write", key: ["סול", "major"], rhythm: "h h | h h | h h | w", rn: "I V I I V7 V7 I",
          given: "s", harmony: "choose", palette: "I V V7", fixed: [0, 6],
          lines: {
            s: "B4 A4 B4 D5 C5 A4 G4", a: "G4 F#4 G4 G4 F#4 F#4 D4", t: "D4 D4 D4 B3 A3 C4 B3", b: "G3 D3 G2 G2 D3 D3 G2",
          },
          prompt: "הרמנו את המלודיה. לאילו צלילים יש רק אפשרות אחת?",
          remark: "הספטימה דו עוברת מהסופרן לטנור, ונפתרת שם",
        },
        {
          kind: "write", key: ["דו", "minor"], meter: [3, 4], rhythm: "h q | h q | h q | h q | h.", rn: "i V i V i V7 i V7 i",
          given: "s", harmony: "choose", palette: "i V V7", fixed: [0, 8],
          lines: {
            s: "C5 B4 C5 D5 Eb5 F5 Eb5 D5 C5", a: "G4 G4 G4 G4 G4 G4 G4 F4 Eb4",
            t: "Eb4 D4 Eb4 B3 C4 B3 C4 B3 G3", b: "C4 G3 C3 G2 C3 G2 C3 G2 C3",
          },
          prompt: "במינור, ובמשקל משולש. הצליל המוביל כבר מסומן בסופרן.",
        },
      ],
    },
    {
      id: "notebook",
      title: "למחברת",
      instructions: "משימה פתוחה, בלי בדיקה. ליד הפסנתר או עם דף תווים.",
      items: [
        {
          kind: "open",
          prompt: "כתבו שני משפטים קצרים של ארבע תיבות, ששואלים ועונים זה לזה, באקורדים I, V ו־V7 בלבד.",
          steps: [
            "המשפט הראשון נעצר בחצי קדנצה, השני נסגר בקדנצה אותנטית שלמה.",
            "התחילו מהסופרן: קו שירה פשוט, רובו בצעדים.",
            "נגנו ושירו את הסופרן והבס לבדם. רק כשהם טובים, הוסיפו קולות פנימיים.",
          ],
        },
      ],
    },
  ],
};
