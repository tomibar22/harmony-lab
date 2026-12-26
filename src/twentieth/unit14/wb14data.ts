import type { TcWorkbook } from "../workbook/tasks";

const KIND = ["אמיתית", "סולמית"];

export const TC14: TcWorkbook = {
  unit: 14,
  title: "הרמוניה מקבילה וקדנצות",
  lede: "אקורדים שזזים יחד, ואקורדים שעוצרים.",
  exercises: [
    {
      id: "ear",
      title: "לשמוע את התנועה",
      instructions: "הקשיבו אם הצבע של האקורד משתנה בדרך.",
      items: [
        { kind: "ear", prompt: "איזה סוג של תנועה מקבילה זה?", meter: [4, 4], s: "q D4+F#4+A4 E4+G#4+B4 F4+A4+C5 E4+G#4+B4 | w D4+F#4+A4", bpm: 80, options: KIND, answer: 0, is: [{ rule: "parallel" }, { rule: "chords", are: ["M"] }], why: "כולם מז׳וריים, ולכן המבנה זהה." },
        { kind: "ear", prompt: "איזה סוג של תנועה מקבילה זה?", meter: [4, 4], s: "q G4+B4+E5 F4+A4+D5 E4+G4+C5 F4+A4+D5 | w G4+B4+E5", bpm: 80, options: KIND, answer: 1, is: [{ rule: "scale", tonic: "C", scale: "ionian" }, { rule: "planing", tonic: "C", scale: "ionian" }], why: "מינורי, מינורי, מז׳ורי. הסולם נשמר, והצבע מתחלף." },
        { kind: "ear", prompt: "איך השורש חוזר לדו?", meter: [4, 4], s: "h G4+C5+E5 G#4+B4+E5 | w G4+C5+E5", b: "h C3 E3 | w C3", bpm: 60, options: ["יורד קווינטה", "יורד טרצה", "יורד סקונדה"], answer: 1, is: [{ rule: "rootline", notes: "C E C" }], why: "ממי לדו. בקול העליון מי לא זז בכלל." },
        { kind: "ear", prompt: "האקורד האחרון הוא הבית שהובטח?", meter: [4, 4], s: "h F4+Bb4+D5 E4+G4+C5 | w F4+Ab4+Db5", b: "h Bb2 C3 | w Db3", bpm: 60, options: ["כן", "לא, סטינו"], answer: 1, is: [{ rule: "rootline", notes: "Bb C Db" }], why: "סי♭ ודו מכינים את פה. במקומו השורש עולה חצי טון לרה♭." },
      ],
    },
    {
      id: "label",
      title: "הצבע והדרגה",
      instructions: "הקישו על אקורד ובחרו.",
      items: [
        { kind: "label", key: "צבע", prompt: "תנועה סולמית. איזה משולש יש בכל צעד?", ask: "triad", palette: ["מז׳ורי", "מינורי", "מוקטן"], meter: [4, 4], s: "h C5+E5+G5 B4+D5+F5 | A4+C5+E5 G4+B4+D5 | w F4+A4+C5", bpm: 72, why: "רק על סי המשולש מוקטן. הסולם מחליט, לא אנחנו." },
        { kind: "label", key: "לפני הבית", prompt: "הבית הוא סול. מה הדרגה של כל אקורד?", ask: { degree: ["G", "ionian"] }, palette: ["I", "ii", "iii", "IV", "vi"], meter: [4, 4], sig: 1, s: "h F#4+B4+D5 G4+B4+D5 | G4+C5+E5 G4+B4+D5 | E4+A4+C5 D4+G4+B4", b: "h B2 G2 | C3 G2 | A2 G2", bpm: 66, why: "iii ו־ii יורדים הביתה, ו־IV עולה. שלוש קדנצות, ואף לא דומיננטה אחת." },
      ],
    },
    {
      id: "tap",
      title: "למצוא את היוצאים מהכלל",
      instructions: "הקישו על כל האקורדים שמתאימים.",
      items: [
        { kind: "tap", key: "מחוץ לסולם", prompt: "כל האקורדים מז׳וריים. אילו מהם יוצאים מדו מז׳ור?", find: { out: ["C", "ionian"] }, meter: [4, 4], s: "h E4+G4+C5 F#4+A4+D5 | A4+C5+F5 G#4+B4+E5 | w E4+G4+C5", bpm: 72, why: "רה מז׳ור ומי מז׳ור. דו ופה יושבים בסולם גם בתנועה אמיתית." },
        { kind: "tap", key: "קווינטות חשופות", prompt: "באילו מקומות נשארה קווינטה בלבד, בלי טרצה?", find: { is: "fifth" }, meter: [4, 4], s: "h G4+D5 F4+A4+C5 | A4+E5 G4+B4+D5 | w C4+G4", bpm: 66, why: "בראשון, בשלישי ובאחרון. הטרצה מופיעה ונעלמת, וכל פעם האור משתנה." },
      ],
    },
    {
      id: "build",
      title: "להזיז בידיים",
      instructions: "בנו את האקורד על המקלדת.",
      items: [
        { kind: "keys", key: "קוורטות", prompt: "האקורד רה–סול–דו עולה טון, במבנה זהה. מה מתקבל?", range: ["C4", "E5"], want: [{ rule: "chords", are: ["PP"] }, { rule: "has", notes: "E A D" }, { rule: "count", n: 3 }], model: "E4 A4 D5", why: "מי–לה–רה. שתי קוורטות זכות, וכולן בקלידים לבנים." },
        { kind: "keys", key: "לפני דו", prompt: "בנו משולש מז׳ורי ששורשו נמצא טרצה גדולה מעל דו, כדי לסיים איתו בדו.", range: ["C4", "E5"], want: [{ rule: "chords", are: ["M"] }, { rule: "has", notes: "E G# B" }, { rule: "count", n: 3 }], model: "E4 G#4 B4", why: "מי–סול♯–סי. סול♯ יורד לסול, ומי נשאר." },
      ],
    },
    {
      id: "write",
      title: "לכתוב תנועה ועצירה",
      instructions: "כתבו את הקול החסר.",
      items: [
        { kind: "write", key: "מבנה זהה", prompt: "תנועה אמיתית. כתבו את הקול התחתון, כך שכל אקורד יהיה מז׳ורי ובאותו מבנה כמו הראשון.", open: ["a"], meter: [4, 4], s: "h Ab4+Db5 Bb4+Eb5 | G4+C5 F4+Bb4 | w Ab4+Db5", a: "h F4 G4 | E4 D4 | w F4", bpm: 66, want: [{ rule: "chords", are: ["M"] }, { rule: "parallel" }], why: "הטרצה תמיד סקסטה קטנה מתחת לקול העליון." },
        { kind: "write", key: "בס נגדי", prompt: "כתבו בס שזז תמיד נגד הגוש, רק בקלידים לבנים, וסיימו במשולש רה מינור.", open: ["b"], meter: [4, 4], s: "h E4+G4+C5 F4+A4+D5 | A4+C5+F5 G4+B4+E5 | w F4+A4+D5", b: "h C3 A2 | F2 A2 | w D3", bpm: 66, want: [{ rule: "contrary" }, { rule: "scale", tonic: "D", scale: "dorian" }, { rule: "close", notes: "D F A", bass: "D" }], why: "קו אחד עצמאי, והגוש כבר לא נשמע מכני." },
        { kind: "write", key: "בלי דומיננטה", prompt: "כתבו בס כך שהשורשים יהיו רה, סי וסול.", open: ["b"], meter: [4, 4], s: "h F#4+A4+D5 F#4+B4+D5 | w G4+B4+D5", b: "h D3 B2 | w G2", bpm: 56, want: [{ rule: "rootline", notes: "D B G" }, { rule: "close", notes: "G B D", bass: "G" }], why: "שתי ירידות של טרצה. הקול העליון נשאר על רה כל הזמן." },
      ],
    },
    {
      id: "hunt",
      title: "צליל שלא זז עם כולם",
      instructions: "הקישו על המקום שבו קרה משהו, או קבעו שהכול תקין.",
      items: [
        { kind: "hunt", key: "קוורטות", prompt: "שתי קוורטות זכות היו אמורות לנוע במבנה זהה.", want: [{ rule: "parallel" }], plant: "parallel", meter: [4, 4], s: "h D4+G4+C5 E4+A4+D5 | G4+C5+F5 F4+B4+Eb5 | w D4+G4+C5", bpm: 72, fix: { s: "h D4+G4+C5 E4+A4+D5 | G4+C5+F5 F4+Bb4+Eb5 | w D4+G4+C5" }, why: "סי במקום סי♭. הקוורטה התחתונה נעשתה טריטון." },
        { kind: "hunt", key: "בתוך הסולם", prompt: "משולשים בתנועה סולמית, בסול מז׳ור.", want: [{ rule: "planing", tonic: "G", scale: "ionian" }], plant: "planing", meter: [4, 4], sig: 1, s: "h B4+D5+G5 A4+C5+F#5 | G4+B4+E5 F#4+A#4+D5 | w G4+B4+E5", bpm: 72, fix: { s: "h B4+D5+G5 A4+C5+F#5 | G4+B4+E5 F#4+A4+D5 | w G4+B4+E5" }, why: "לה♯ לא שייך לסול מז׳ור. האקורד נעשה מוגדל, והסולם נשבר לרגע." },
        { kind: "hunt", key: "קווינטות למטה", prompt: "ביד שמאל רק קווינטות, והקול העליון זז נגדן.", want: [{ rule: "contrary" }, { rule: "chords", are: ["fifth"], voices: ["b"] }], plant: null, meter: [4, 4], s: "h B4 D5 | E5 C5 | w B4", b: "h G2+D3 F2+C3 | E2+B2 F2+C3 | w G2+D3", bpm: 66, why: "הקווינטות מקבילות, והקצוות זזים הפוך. ככה הן נעלמות ברקע." },
      ],
    },
    {
      id: "quiz",
      title: "איזה סוף זה",
      instructions: "נגנו וענו.",
      items: [
        { kind: "quiz", key: "פתוח", prompt: "באיזו גרסה הסיום נשאר פתוח?", scores: [{ meter: [4, 4], s: "h F4+A4+D5 E4+A4+C#5 | w F4+A4+D5", b: "h D3 A2 | w D3", bpm: 60 }, { meter: [4, 4], s: "h F4+A4+D5 E4+G4+C#5 | w F4+G4+D5", b: "h D3 A2 | w D3+A3", bpm: 60 }], options: ["הראשונה", "השנייה"], answer: 1, is: [{ rule: "has", notes: "D G F A" }], why: "סול נשאר גם באקורד האחרון ומתחכך בטרצה." },
        { kind: "quiz", key: "ישיר או פלגלי", prompt: "לאיזה סוג שייכת הקדנצה הזאת?", music: { meter: [4, 4], s: "h G4+C5+E5 Ab4+C5+F5 | w G4+C5+E5", b: "h C3 F2 | w C3", bpm: 60 }, options: ["פלגלית", "ישירה", "מטעה"], answer: 0, is: [{ rule: "rootline", notes: "C F C" }], why: "פה מינור אל דו מז׳ור. השורש עולה קווינטה הביתה, ולה♭ מוסיף צל." },
        { kind: "quiz", key: "מה מרענן", prompt: "מה קורה בתיבה השנייה?", music: { meter: [4, 4], s: "q C5+E5+A5 B4+D5+G5 A4+C5+F5 G4+B4+E5 | A3+C4+F4 G3+B3+E4 h A3+C4+F4", bpm: 84 }, options: ["הגוש עובר לרגיסטר אחר", "הגוש נהיה דק יותר", "המבנה נעשה זהה"], answer: 0, is: [{ rule: "planing", tonic: "C", scale: "ionian" }], why: "אותם צעדים, אוקטבה למטה." },
      ],
    },
    {
      id: "open",
      title: "למחברת",
      instructions: "בלי בדיקה. ליד הפסנתר.",
      items: [
        {
          kind: "open",
          prompt: "קחו שיר ילדים פשוט, והרמנו אותו רק באקורדים מקבילים.",
          steps: [
            "בחרו מבנה אחד לכל השיר, למשל שתי קוורטות או משולש עם השורש למעלה.",
            "נגנו פעם אחת בתוך הסולם, ופעם שנייה במבנה זהה.",
            "במקום אחד החליפו רגיסטר, ובמקום אחר הוסיפו בס נגדי.",
            "כתבו שני סיומים: אחד ישיר בלי דומיננטה, ואחד שנשאר פתוח.",
          ],
        },
      ],
    },
  ],
};
