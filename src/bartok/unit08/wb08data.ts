import type { TcWorkbook } from "../../twentieth/workbook/tasks";

const WHICH = ["מז׳ור", "מינור", "שניהם"];
const GREEK = ["β", "γ", "δ", "ε"];

export const BB08: TcWorkbook = {
  unit: 8,
  title: "אקורד מז׳ור־מינור",
  lede: "שתי טרצות על שורש אחד, וכל מי שגר לידן.",
  exercises: [
    {
      id: "ear",
      title: "אחד או שניהם?",
      instructions: "הקשיבו לטרצות.",
      items: [
        { kind: "ear", prompt: "מה שמעתם?", s: "q C#4 E4 A4 E4 w C#4+E4+A4+C5", b: "w A2 A2", bpm: 92, options: WHICH, answer: 2, is: [{ rule: "kinds", are: ["majmin"], cols: [4] }], why: "דו♯ למטה ודו למעלה, מעל לה." },
        { kind: "ear", prompt: "מה שמעתם?", s: "q F4 A4 D5 A4 w F4+A4+D5+F5", b: "w D3 D3", bpm: 92, options: WHICH, answer: 1, is: [{ rule: "kinds", are: ["m"], cols: [4] }], why: "פה למטה וגם למעלה. רק טרצה קטנה." },
        { kind: "ear", prompt: "הליווי והמנגינה. איזו טרצה שייכת למנגינה?", meter: [4, 4], s: "q Db5 Bb4 Ab4 Bb4 | F4 Ab4 h Bb4", b: "h Bb2+F3+D4 Bb2+F3+D4 | w Bb2+F3+D4", bpm: 92, options: ["קטנה", "גדולה"], answer: 0, is: [{ rule: "kinds", are: ["majmin"], cols: [0] }], why: "הליווי הוא סי♭ מז׳ור עם רה, והמנגינה מתחילה ברה♭." },
      ],
    },
    {
      id: "label",
      title: "מי מהמשפחה?",
      instructions: "הקישו על אקורד ובחרו את האות שלו.",
      items: [
        { kind: "label", key: "על דו", prompt: "אותו שורש, ארבעה חלונות.", ask: "greek", palette: GREEK, s: "h E4+G4+Bb4+C5+Eb5 G4+Bb4+C5+Eb5+F#5 Bb4+C5+Eb5+F#5+A5 G4+Bb4+C5+Eb5+F#5 C#4+E4+G4+Bb4+C5 E4+G4+Bb4+C5+Eb5", bpm: 60, why: "גמא, דלתא, אפסילון, דלתא, בטא, גמא. מטיילים על השורה וחוזרים." },
        { kind: "label", key: "שורשים שונים", prompt: "חפשו קודם את השורש. בגמא יש לו שתי טרצות, ובבטא הוא חצי טון מעל הבס.", ask: "greek", palette: GREEK, s: "h A4+C5+Eb5+F5+Ab5 G#4+B4+D5+F5+G5 B4+D5+F5+G5+Bb5 C5+Eb5+F5+Ab5+B5 E4+G4+Bb4+C5+Eb5", bpm: 60, why: "גמא על פה, בטא על סול, גמא על סול, דלתא על פה וגמא על דו." },
      ],
    },
    {
      id: "tap",
      title: "למצוא את הכפולים",
      instructions: "הקישו על כל אקורד מז׳ור־מינור.",
      items: [
        { kind: "tap", key: "קל", prompt: "כל השאר משולשים רגילים.", find: { is: "majmin" }, meter: [4, 4], s: "h F#4+A4+D5 F#4+A4+D5+F5 | G4+B4+E5 G#4+B4+E5+G5 | C#5+E5+A5 C#5+E5+A5+C6", b: "h D3 D3 | E3 E3 | A2 A2", bpm: 60, why: "פה♯ ופה, סול♯ וסול, דו♯ ודו. בכל זוג השני הוא הכפול." },
        { kind: "tap", key: "עם ספטימות", prompt: "ספטאקורד דומיננטי הוא לא מז׳ור־מינור. חפשו את הטרצה הקטנה.", find: { is: "majmin" }, meter: [4, 4], s: "h E4+Bb4+D5 E4+Bb4+Eb5 | A4+Eb5+G5 A4+Eb5+Ab5 | B3+F4+Bb4 B3+F4+A4", b: "h C3+G3 C3+G3 | F2+C3 F2+C3 | G2+D3 G2+D3", bpm: 60, why: "השני, הרביעי והחמישי. באחרים הצליל העליון הוא נונה גדולה." },
      ],
    },
    {
      id: "keys",
      title: "לבנות על המקלדת",
      instructions: "הצליל האפור הוא התחתון.",
      items: [
        { kind: "keys", key: "על רה", prompt: "בנו מז׳ור־מינור על רה, בסדר 3+5+3.", given: "F#4", range: ["F4", "A5"], want: [{ rule: "chords", are: ["majmin"] }, { rule: "stack", semis: [3, 5, 3] }], model: "F#4 A4 D5 F5", why: "פה♯, לה, רה, פה." },
        { kind: "keys", key: "על סי♭, עם ספטימה", prompt: "בנו גמא על סי♭: שורש, קווינטה, שתי טרצות וספטימה קטנה.", given: "D4", range: ["C4", "E5"], flats: true, want: [{ rule: "chords", are: ["gamma"] }, { rule: "has", notes: "Bb F Ab" }], model: "D4 F4 Ab4 Bb4 Db5", why: "רה, פה, לה♭, סי♭, רה♭." },
        { kind: "keys", key: "בטא", prompt: "בנו בטא על דו: אקורד מוקטן על דו♯, ומעליו דו.", given: "C#4", range: ["C4", "E5"], want: [{ rule: "chords", are: ["beta"] }, { rule: "has", notes: "C E G" }], model: "C#4 E4 G4 Bb4 C5", why: "דו♯, מי, סול, סי♭ ודו." },
      ],
    },
    {
      id: "write",
      title: "לצבוע",
      instructions: "כתבו את הקול החסר כך שכל אקורד יהיה מז׳ור־מינור.",
      items: [
        { kind: "write", key: "מלמעלה", prompt: "האקורדים מז׳וריים. הוסיפו מעליהם את הטרצה הקטנה.", open: ["s"], meter: [4, 4], s: "h Bb4 Eb5 | F5 Bb4", a: "h B3+D4+G4 E4+G4+C5 | F#4+A4+D5 B3+D4+G4", b: "h G2 C3 | D3 G2", bpm: 60, want: [{ rule: "chords", are: ["majmin"] }], why: "סי♭ מעל סול, מי♭ מעל דו, פה מעל רה, ושוב סי♭." },
        { kind: "write", key: "מלמטה", prompt: "ביד הימנית שתי הטרצות והקווינטה. מצאו את השורש.", open: ["b"], meter: [4, 4], s: "h C#4+E4+C5 D#4+F#4+D5 | G#3+B3+G4 C#4+E4+C5", b: "h A2 B2 | E2 A2", bpm: 60, want: [{ rule: "chords", are: ["majmin"] }], why: "לה, סי, מי, לה. השורש נמצא טרצה גדולה מתחת לצליל הנמוך של היד הימנית." },
      ],
    },
    {
      id: "hunt",
      title: "טרצה אחת חסרה",
      instructions: "הקישו על האקורד שלא תואם את התוכנית, או קבעו שהכול תקין.",
      items: [
        { kind: "hunt", key: "קדנצה", prompt: "התוכנית: כל האקורדים מז׳ור־מינור.", want: [{ rule: "chords", are: ["majmin"] }], plant: "chords", meter: [4, 4], s: "h G#4+B4+E5+G5 C#5+E5+A5+C6 | D#4+F#4+B4+D5 G#4+B4+E5+G#5", b: "h E3 A2 | B2 E3", bpm: 60, fix: { s: "h G#4+B4+E5+G5 C#5+E5+A5+C6 | D#4+F#4+B4+D5 G#4+B4+E5+G5", b: "h E3 A2 | B2 E3" }, why: "באחרון סול♯ מופיע פעמיים, וסול חסר. זה מי מז׳ור רגיל." },
        { kind: "hunt", key: "סידור", prompt: "התוכנית: תמיד 3+5+3.", want: [{ rule: "stack", semis: [3, 5, 3] }], plant: "stack", s: "h A3+C4+F4+Ab4 B3+D4+G4+Bb4 Db4+F4+Bb4+D5 E4+G4+C5+Eb5", bpm: 60, fix: { s: "h A3+C4+F4+Ab4 B3+D4+G4+Bb4 D4+F4+Bb4+Db5 E4+G4+C5+Eb5" }, why: "בשלישי רה♭ למטה ורה למעלה. אותם צלילים, ו־4+5+4 במקום 3+5+3." },
        { kind: "hunt", key: "משפחה אחת", prompt: "התוכנית: גמא, דלתא, גמא, בטא, גמא.", want: [{ rule: "chords", are: ["gamma", "delta", "gamma", "beta", "gamma"] }], plant: null, s: "h B4+D5+F5+G5+Bb5 D5+F5+G5+Bb5+C#6 B4+D5+F5+G5+Bb5 G#4+B4+D5+F5+G5 B4+D5+F5+G5+Bb5", bpm: 60, why: "כולם על סול. החלון זז צעד למעלה, חוזר, יורד צעד וחוזר." },
      ],
    },
    {
      id: "quiz",
      title: "לחשוב על זה",
      instructions: "נגנו וענו.",
      items: [
        { kind: "quiz", key: "איזה סידור", prompt: "שני סידורים של אותם צלילים. איזה מהם הוא 3+5+3?", scores: [{ s: "w C#4+E4+A4+C5", bpm: 72 }, { s: "w C4+E4+A4+C#5", bpm: 72 }], options: ["הראשון", "השני"], answer: 0, is: [{ rule: "stack", semis: [3, 5, 3] }], why: "דו♯ למטה. בשני הטרצה הקטנה למטה, והמרווחים הם 4+5+4." },
        { kind: "quiz", key: "שורש נסתר", prompt: "סול♯, סי, רה, פה וסול. מיהו השורש, לפי המשפחה?", options: ["סול", "סול♯", "רה"], answer: 0, why: "זה בטא על סול: אקורד מוקטן על סול♯, והשורש למעלה." },
        { kind: "quiz", key: "ציר", prompt: "אלפא על דו ואלפא על מי♭ מכילים בדיוק אותם שמונה צלילים. למה?", options: ["דו ומי♭ נמצאים באותו ציר", "שניהם במינור", "במקרה"], answer: 0, why: "כל שכבה היא ציר שלם, ולכן ארבעת השורשים של הציר נותנים אותה שורה." },
      ],
    },
    {
      id: "open",
      title: "למחברת",
      instructions: "בלי בדיקה. ליד הפסנתר.",
      items: [
        {
          kind: "open",
          prompt: "קחו שיר בלוז או שיר עם בסולם מינורי, ולוו אותו רק במז׳ור.",
          steps: [
            "מצאו את המקומות שבהם הטרצה הקטנה במנגינה פוגשת את הגדולה בליווי.",
            "הרחיקו ביניהן: הליווי נמוך, המנגינה גבוהה.",
            "במקום אחד החליפו גמא בבטא או בדלתא על אותו שורש. מה השתנה?",
            "סיימו פעם אחת במז׳ור־מינור ופעם אחת במז׳ור נקי. איזה סוף מתאים?",
          ],
        },
      ],
    },
  ],
};
