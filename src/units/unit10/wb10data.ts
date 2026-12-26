import { heldSeventh, uses } from "../../workbook/constraints";
import { WorkbookData } from "../../workbook/tasks";

/** Unit 10 - IV, ii, ii6 on the way to V. All passages are original. */

export const WB10: WorkbookData = {
  unit: 10,
  title: "בדרך אל V – תרגול",
  lede: "המשפט מקבל צלע שלישית: טוניקה, הכנה, דומיננטה. שומעים את ההבדל בין IV ל־ii6, ולומדים לעבור מהם אל V בלי מקבילות.",
  exercises: [
    {
      id: "prep-ear",
      title: "מי מכין את V?",
      instructions: "‏IV ו־ii6 יושבים על אותו בס, {4}. ההבדל הוא בצליל אחד: {1} או {2}. חפשו אותו בקולות העליונים.",
      items: [
        {
          kind: "ear", key: ["דו", "major"], rhythm: "h h | h h", rn: "I IV V I",
          lines: { s: "E5 C5 B4 C5", a: "C5 A4 G4 G4", t: "G4 F4 D4 E4", b: "C3 F3 G3 C3" },
          prompt: "איזה אקורד בא לפני V?", options: ["[I IV V I]", "[I ii6 V I]", "[I ii V I]"], answer: 0,
          why: "הבס עולה {4-5}, ומעליו מצלצלת הטוניקה, {1}. זה IV.",
        },
        {
          kind: "ear", key: ["סול", "major"], rhythm: "h h | h h", rn: "I ii6 V7 I",
          lines: { s: "B4 A4 A4 G4", a: "G4 E4 F#4 D4", t: "D4 C4 C4 B3", b: "G3 C3 D3 G2" },
          prompt: "איזה אקורד בא לפני V?", options: ["[I IV V7 I]", "[I ii6 V7 I]", "[I ii V7 I]"], answer: 1,
          why: "אותו בס כמו IV, אבל למעלה {2}: היא נשארת גם מעל V7, ורק אז יורדת.",
        },
        {
          kind: "ear", key: ["פה", "major"], rhythm: "h h | h h", rn: "I ii V I",
          lines: { s: "A4 G4 G4 F4", a: "F4 D4 E4 C4", t: "C4 Bb3 C4 A3", b: "F3 G3 C3 F3" },
          prompt: "עקבו אחרי הבס.", options: ["[I ii V I]", "[I ii6 V I]", "[I IV V I]"], answer: 0,
          why: "הבס עולה בצעד אל {2} ואז צונח: סול–דו–פה, שתי קווינטות יורדות ברצף.",
        },
        {
          kind: "ear", key: ["רה", "minor"], rhythm: "h h | h h", rn: "i iv V i",
          lines: { s: "A4 Bb4 A4 A4", a: "F4 G4 E4 F4", t: "D4 D4 C#4 D4", b: "D3 G3 A3 D3" },
          prompt: "במינור.", options: ["[i ii°6 V i]", "[i iv V i]", "[i V6 i V]"], answer: 1,
          why: "‏iv הוא משולש מינורי, רך וכהה. ב־ii°6 הייתם שומעים את המתח של הקווינטה המוקטנת.",
        },
        {
          kind: "ear", key: ["סי♭", "major"], rhythm: "h h | h h | w", rn: "I I6 ii6 V I",
          lines: { s: "D5 D5 C5 A4 Bb4", a: "Bb4 Bb4 G4 F4 F4", t: "F4 F4 Eb4 C4 D4", b: "Bb2 D3 Eb3 F3 Bb2" },
          prompt: "חמישה אקורדים. הבס מטפס בדרך אל V.", options: ["[I I6 IV V I]", "[I V43 I6 V I]", "[I I6 ii6 V I]"], answer: 2,
          why: "‏{1-3-4-5-1} בבס, ודו בסופרן מעל {4}: זה ii6.",
        },
      ],
    },
    {
      id: "read",
      title: "קוראים את התווים",
      instructions: "סמנו דרגות, ושאלו על כל אקורד: בית, הכנה או מתח?",
      items: [
        {
          kind: "label", key: ["לה", "major"], rhythm: "h h | h h | h h | w", rn: "I V65 I IV ii6 V I",
          lines: {
            s: "C#5 D5 C#5 A4 B4 B4 A4",
            a: "E4 E4 E4 F#4 F#4 E4 C#4",
            t: "A3 B3 A3 A3 F#3 G#3 E3",
            b: "A2 G#2 A2 D3 D3 E3 A2",
          },
          prompt: "הבס עומד על רה לאורך שני אקורדים. האם האקורד מתחלף?", palette: "I V V65 IV ii ii6", fixed: [0],
          why: "‏IV הופך ל־ii6 בתנועה של קול אחד: לה עולה לסי, והבס לא זז.",
        },
        {
          kind: "quiz",
          prompt: "הצליל המסומן נשאר במקומו. מה תפקידו בכל אקורד?",
          music: {
            key: ["דו", "major"], rhythm: "h h | w", rn: "ii6 V7 I", showRn: true, marks: [["a", 0], ["a", 1]],
            lines: { s: "D5 D5 C5", a: "F4 F4 E4", t: "A3 B3 G3", b: "F3 G3 C3" },
          },
          options: ["טרצה של ii6, ואז הספטימה של V7", "יסוד של ii6, ואז הקווינטה של V7", "טרצה של ii6, ואז היסוד של V7"], answer: 0,
          why: "הדיסוננס לא נכנס בקפיצה. פה כבר היה שם, והמשמעות שלו השתנתה.",
        },
        {
          kind: "quiz",
          prompt: "איזה מהלך הולך נגד הכיוון של התחביר?",
          options: ["[I ii6 V I]", "[I V IV I]", "[I IV ii6 V]"], answer: 1,
          why: "אחרי הדומיננטה לא חוזרים אל אקורד הכנה. ‏IV–ii6–V דווקא טבעי: ההכנה רק מתחדדת.",
        },
        {
          kind: "quiz",
          prompt: "למה במינור מעדיפים ii°6 על ii° ביסודו?",
          options: [
            "כי במצב יסודי הקווינטה המוקטנת נשמעת ישר מעל הבס",
            "כי ל־ii° אין צליל מוביל",
            "כי הבס של ii° אינו בסולם",
          ],
          answer: 0,
          why: "בהיפוך ראשון כל הקולות מתיישבים בטרצות ובסקסטות מעל הבס, והטריטון נבלע בין קולות עליונים.",
        },
        {
          kind: "label", key: ["מי", "minor"], rhythm: "h h | h h | h h | h h | w", rn: "i i6 iv V V42 i6 ii°6 V i",
          lines: {
            s: "B4 B4 C5 B4 B4 B4 A4 F#4 G4",
            a: "G4 B4 A4 F#4 F#4 G4 F#4 D#4 E4",
            t: "E4 E4 E4 D#4 D#4 E4 C4 B3 B3",
            b: "E3 G3 A3 B3 A3 G3 A3 B3 E3",
          },
          prompt: "במינור. לה מופיע בבס שלוש פעמים, ובכל פעם זה אקורד אחר.", palette: "i i6 iv ii°6 V V42", fixed: [0],
          why: "‏iv, אחר כך V42, ולבסוף ii°6. הבס לבדו לא מספיק: צריך להקשיב למה שמעליו.",
        },
      ],
    },
    {
      id: "warmup",
      title: "חימום: אל V בלי מקבילות",
      instructions: "בין IV ל־V אין צליל משותף. כשהבס עולה, שלושת הקולות העליונים יורדים.",
      items: [
        {
          kind: "write", key: ["פה", "major"], rhythm: "h h | w", rn: "IV V I", given: "sb", harmony: "labels",
          lines: { s: "F5 E5 F5", a: "Bb4 G4 A4", t: "D4 C4 C4", b: "Bb2 C3 F3" },
          prompt: "השלימו אלט וטנור, נגד הבס.",
        },
        {
          kind: "write", key: ["רה", "major"], rhythm: "h h | h h", rn: "I ii V I", given: "sb", harmony: "labels",
          lines: { s: "F#5 E5 C#5 D5", a: "A4 G4 E4 F#4", t: "D4 B3 A3 A3", b: "D3 E3 A2 D3" },
          prompt: "גם בין I ל־ii אין צליל משותף. איך יוצאים מ־I?",
        },
        {
          kind: "write", key: ["סי♭", "major"], rhythm: "h h | w", rn: "ii6 V7 I", given: "b", harmony: "figures",
          lines: { s: "C5 C5 Bb4", a: "G4 A4 F4", t: "Eb4 Eb4 D4", b: "Eb3 F3 Bb2" },
          prompt: "הכינו את הספטימה: מי♭ נשאר באותו קול משני הצדדים.",
          want: [heldSeventh(1)],
          remark: "לשם כך מכפילים ב־ii6 את הבס",
        },
        {
          kind: "write", key: ["דו", "minor"], rhythm: "h h | h h", rn: "i iv V i", given: "b", harmony: "figures",
          lines: { s: "G4 Ab4 G4 G4", a: "Eb4 F4 D4 Eb4", t: "C4 C4 B3 C4", b: "C3 F3 G3 C3" },
          prompt: "במינור. שימו לב ל־{6}: היא יורדת אל {5}, ולא מטפסת אל {7}.",
        },
        {
          kind: "write", key: ["סי", "minor"], rhythm: "h h | h h", rn: "i ii°6 V i", given: "s", harmony: "choose",
          palette: "i i6 iv ii°6 V V6", fixed: [0],
          lines: { s: "D5 C#5 A#4 B4", a: "F#4 G4 F#4 F#4", t: "B3 C#4 C#4 D4", b: "B2 E3 F#3 B2" },
          prompt: "איזה אקורד הכנה מכיל דו♯?",
          want: [uses(["ii°6"])],
        },
        {
          kind: "write", key: ["סול", "major"], rhythm: "h h | h h | h h", rn: "I V65 I ii6 V I", given: "sb", harmony: "choose",
          palette: "I I6 IV ii ii6 V V6 V7 V65", fixed: [0],
          lines: { s: "D5 C5 B4 A4 A4 G4", a: "B4 A4 G4 E4 F#4 D4", t: "D4 D4 D4 C4 A3 B3", b: "G3 F#3 G3 C3 D3 G2" },
          prompt: "קולות חיצוניים נתונים, בלי ספרות. קבעו דרגות והשלימו.",
        },
      ],
    },
    {
      id: "hunt",
      title: "ציד שגיאות",
      instructions: "בכל קטע לכל היותר שגיאה אחת. האזינו, הקישו על האקורד שבו היא נשמעת, ובחרו מה היא.",
      items: [
        {
          kind: "hunt", key: ["לה", "major"], rhythm: "h h | h h | w", rn: "I IV V V7 I", plant: "parallel-fifths",
          lines: { s: "C#5 D5 B4 G#4 A4", a: "E4 F#4 E4 D4 C#4", t: "E3 A3 G#3 B3 A3", b: "A2 D3 E3 E3 A2" }, fix: { t: "A3 A3 G#3 B3 A3" },
          why: "הטנור עולה עם הבס: מי מעל לה, ואז לה מעל רה. קווינטה זכה אחרי קווינטה זכה, כבר ביציאה מן הבית.",
        },
        {
          kind: "hunt", key: ["סול", "minor"], rhythm: "h h | h h | w", rn: "i i6 iv V i", plant: "melodic",
          lines: { s: "D5 D5 C5 A4 G4", a: "D4 D4 Eb4 D4 D4", t: "Bb3 G3 Eb3 F#3 Bb3", b: "G2 Bb2 C3 D3 G2" }, fix: { t: "Bb3 G3 G3 F#3 Bb3" },
          why: "הטנור עולה ממי♭ אל פה♯, סקונדה מוגדלת. ב־iv–V במינור {6} יורדת אל {5}, ומישהו אחר לוקח את הצליל המוביל.",
        },
        {
          kind: "hunt", key: ["פה", "major"], rhythm: "h h | h h | w", rn: "I ii6 V7 I V", plant: null, open: true,
          lines: { s: "C5 D5 C5 C5 C5", a: "A4 G4 Bb4 A4 G4", t: "F4 D4 E4 F4 E4", b: "F3 Bb3 C4 F3 C3" },
          why: "הספטימה סי♭ מוכנה ב־ii6 ונפתרת אל לה, והקולות העליונים נעים נגד הבס. אין כאן מה לתקן.",
        },
        {
          kind: "hunt", key: ["מי♭", "major"], rhythm: "h h | h h | w", rn: "I ii V7 I V", plant: "parallel-octaves", open: true,
          lines: { s: "G4 F4 F4 G4 F4", a: "Eb4 F4 D4 Eb4 D4", t: "Bb3 Ab3 Ab3 G3 Bb3", b: "Eb3 F3 Bb2 Eb3 Bb2" }, fix: { a: "Eb4 C4 D4 Eb4 D4" },
          why: "האלט עולה עם הבס, מי♭–פה מול מי♭–פה. בין I ל־ii אין צליל משותף, ולכן יוצאים למטה.",
        },
        {
          kind: "hunt", key: ["דו", "minor"], rhythm: "h h | h h | w", rn: "i ii°6 V i V", plant: "leading-tone", open: true,
          lines: { s: "Eb5 D5 B4 Eb5 B4", a: "G4 Ab4 G4 G4 G4", t: "C4 D4 D4 Eb4 D4", b: "C3 F3 G3 C3 G2" },
          fix: { s: "Eb5 D5 B4 C5 B4" },
          why: "סי בסופרן קופץ אל מי♭. גם כשהדרך אל V הייתה יפה, הצליל המוביל בקול העליון חייב להגיע אל דו.",
        },
        {
          kind: "hunt", key: ["רה", "major"], rhythm: "h h | h h | w", rn: "I IV ii6 V I", plant: "doubled-leading-tone",
          lines: { s: "F#5 G5 E5 C#5 D5", a: "A4 B4 B4 C#5 A4", t: "D4 D4 E4 E4 F#4", b: "D3 G3 G3 A3 D3" },
          fix: { a: "A4 B4 B4 A4 A4" },
          why: "דו♯ נמצא גם בסופרן וגם באלט. ב־V מכפילים את היסוד או את הקווינטה, אף פעם לא את הטרצה.",
        },
      ],
    },
    {
      id: "figured",
      title: "בס ממוספר",
      instructions: "סמנו לעצמכם איפה כל משפט יוצא מהבית: הבס אל {4} הוא כמעט תמיד התחנה שלפני V.",
      items: [
        {
          kind: "write", key: ["לה♭", "major"], rhythm: "q q h | h h | q q q q | w", rn: "I V43 I6 IV V V42 I6 ii6 V7 I",
          given: "b", hints: { s: [0] }, harmony: "figures",
          lines: {
            s: "C5 Db5 Eb5 Db5 Bb4 G4 Ab4 Bb4 G4 Ab4",
            a: "Eb4 Eb4 Eb4 F4 Eb4 Eb4 Eb4 F4 Eb4 Eb4",
            t: "Ab3 G3 Ab3 Ab3 G3 Bb3 C4 Bb3 Db4 C4",
            b: "Ab2 Bb2 C3 Db3 Eb3 Db3 C3 Db3 Eb3 Ab2",
          },
          prompt: "עשרה אקורדים. רה♭ בבס מופיע שלוש פעמים, בשלושה תפקידים.",
        },
        {
          kind: "write", key: ["דו", "minor"], meter: [3, 4], rhythm: "h q | h q | h q | q h | h.", rn: "i i6 iv V V42 i6 ii°6 V7 i",
          given: "b", harmony: "figures",
          lines: {
            s: "G4 G4 Ab4 G4 B4 C5 D5 B4 C5",
            a: "Eb4 G4 F4 D4 D4 C4 F4 F4 Eb4",
            t: "C4 C4 C4 B3 G3 G3 Ab3 G3 G3",
            b: "C3 Eb3 F3 G3 F3 Eb3 F3 G3 C3",
          },
          prompt: "במינור. בקדנצה הכינו את הספטימה של V7: פה כבר נמצא ב־ii°6.",
          want: [heldSeventh(7)],
        },
      ],
    },
    {
      id: "melody",
      title: "הרמוניזציה של סופרן",
      instructions: "סמנו קודם את הקדנצה, ואז חפשו מי מכין אותה. הבס יוצא מהבית, עובר דרך {4} או {2}, ומגיע אל {5}.",
      items: [
        {
          kind: "write", key: ["פה", "major"], rhythm: "q q q q | h h | q q h | w", rn: "I V43 I6 IV ii6 V V65 I V7 I",
          given: "s", harmony: "choose", palette: "I I6 IV ii ii6 V V6 V7 V65 V43 V42 vii°6", fixed: [0, 9],
          lines: {
            s: "A4 Bb4 C5 D5 D5 C5 Bb4 A4 G4 F4",
            a: "F4 E4 F4 F4 G4 G4 G4 F4 E4 C4",
            t: "C4 C4 C4 Bb3 D4 E4 C4 C4 Bb3 A3",
            b: "F3 G3 A3 Bb3 Bb3 C4 E3 F3 C3 F3",
          },
          prompt: "רה בסופרן, פעמיים ברצף: כאן יושבת ההכנה.",
          want: [uses(["IV", "ii", "ii6"])],
        },
        {
          kind: "write", key: ["סול", "minor"], meter: [3, 4], rhythm: "q q q | h q | h q | h.", rn: "i V65 i iv ii°6 V V7 i",
          given: "s", harmony: "choose", palette: "i i6 iv ii°6 V V6 V7 V65 V43 V42 vii°6", fixed: [0, 7],
          lines: {
            s: "D5 C5 Bb4 C5 A4 A4 F#4 G4",
            a: "Bb4 A4 G4 G4 A4 F#4 D4 D4",
            t: "D4 D4 D4 Eb4 Eb4 D4 C4 Bb3",
            b: "G3 F#3 G3 C3 C3 D3 D3 G2",
          },
          prompt: "במינור. דו ואז לה בסופרן: נסו להשאיר מתחתיהם בס אחד שעומד במקום.",
          want: [uses(["iv", "ii°6"])],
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
          prompt: "כתבו משפט אחד של שמונה תיבות, במשקל משולש, ששומעים בו היטב מתי עוזבים את הבית.",
          steps: [
            "ארבע תיבות ראשונות: טוניקה מורחבת בלבד, עם היפוכים של V7, עד חצי קדנצה שמגיעה דרך IV או ii6.",
            "ארבע תיבות אחרונות: פתחו כמו בהתחלה, אבל הגיעו אל ההכנה מוקדם יותר וסגרו בקדנצה אותנטית שלמה.",
            "העבירו את המשפט למינור, על אותה טוניקה. מה חייב להשתנות באקורדי ההכנה?",
          ],
        },
      ],
    },
  ],
};
