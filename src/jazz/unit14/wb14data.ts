import type { TcWorkbook } from "../../twentieth/workbook/tasks";

const C = { meter: [4, 4] as [number, number], bpm: 72 };
const TOP = ["s" as const];

export const JZ14: TcWorkbook = {
  unit: 14,
  title: "אקורדים שזזים",
  lede: "לתרגם, להזיז, לשאול צליל.",
  exercises: [
    {
      id: "ear",
      title: "מה זז?",
      instructions: "הקשיבו לכל קול בנפרד.",
      items: [
        { kind: "ear", prompt: "קול אחד מאחר ואז יורד. איזה?", ...C, s: "h G4+Bb4+D5+Eb5 F4+Bb4+D5+Eb5", b: "w Eb3", options: ["התחתון ביד ימין", "העליון", "השני מלמעלה"], answer: 0, is: [{ rule: "smooth", max: 2, voices: TOP }], why: "סול ירד לפה, והשאר חיכו." },
        { kind: "ear", prompt: "מה נשמע בין האקורד הראשון לאחרון?", ...C, sig: -2, s: "q D4+F4+G4+Bb4 Eb4+Gb4+A4+C5 h F4+G4+Bb4+D5", b: "w G2", options: ["אקורד מוקטן שמחבר", "דומיננטה חדשה בבס", "אותו אקורד בלי שינוי"], answer: 0, is: [{ rule: "slide", tonic: "Bb", scale: "sixthDim", voices: TOP }], why: "Gm7 בשני היפוכים, ומוקטן קצר ביניהם." },
        { kind: "ear", prompt: "ארבעה צלילים מעל בס. איזה אקורד יצא?", ...C, s: "w D4+F4+G#4+B4", b: "w E2", options: ["דומיננטה", "מינור", "מז'ור"], answer: 0, is: [{ rule: "fits", to: "E7b9" }], why: "המוקטן מעל מי הוא E7♭9." },
      ],
    },
    {
      id: "label",
      title: "לתרגם לסקסטה",
      instructions: "הקישו על אקורד, ובחרו את הסקסטה שיד ימין מנגנת.",
      items: [
        { kind: "label", key: "ארבעה אקורדים", prompt: "התעלמו מהבס, וקראו רק את יד ימין.", ask: { given: ["B♭6", "Gm6", "D♭m6", "A♭6"] }, palette: ["B♭6", "A♭6", "Gm6", "D♭m6", "Cm6"], ...C, s: "w Bb3+D4+F4+G4 | Bb3+D4+E4+G4 | Bb3+Db4+E4+Ab4 | Ab3+C4+Eb4+F4", b: "w G2 | E2 | C3 | F2", changes: "Gm7 | Em7b5 | C7alt | Fm7", why: "שני הראשונים שונים בצליל אחד. D♭m6 יושב חצי טון מעל דו." },
      ],
    },
    {
      id: "keys",
      title: "לבנות דרך הסקסטה",
      instructions: "חשבו על הסקסטה, לא על האקורד.",
      items: [
        { kind: "keys", key: "Bm7♭5", prompt: "הבס הוא סי. מעליו השלימו את Dm6.", given: "B2", range: ["B2", "C4"], want: [{ rule: "fits", to: "Bm7b5" }, { rule: "count", n: 4 }, { rule: "bass", notes: "B" }], model: "B2 D3 F3 A3", why: "רה, פה, לה, ועם סי: Dm6." },
        { kind: "keys", key: "F7alt", prompt: "בלי שורש: סקסטה מינורית חצי טון מעל פה.", given: "A3", range: ["G3", "B4"], flats: true, want: [{ rule: "fits", to: "F7alt" }, { rule: "has", notes: "Gb A Db Eb" }, { rule: "count", n: 4 }], model: "A3 Db4 Eb4 Gb4", why: "G♭m6: סול♭, לה, רה♭, מי♭." },
        { kind: "keys", key: "B♭maj9", prompt: "בלי שורש: F6.", given: "D4", range: ["C4", "E5"], flats: true, want: [{ rule: "fits", to: "Bbmaj9" }, { rule: "count", n: 4 }], model: "D4 F4 A4 C5", why: "3, ‏5, ‏7 ו־9 של סי♭ הם F6, או Dm7. הכול אותו אקורד." },
      ],
    },
    {
      id: "tap",
      title: "איפה מושאל?",
      instructions: "הבית הוא G6, שהוא Em7. הקישו על כל אקורד שיש בו צליל מהשכן המוקטן.",
      items: [
        { kind: "tap", key: "Em7", prompt: "הבית: סול, סי, רה, מי. השכן: פה♯, לה, דו, מי♭.", find: { cols: [1, 3, 4] }, ...C, sig: 1, s: "q G4+B4+D5+E5 G4+B4+D5+F#5 G4+B4+D5+E5 G4+B4+Eb5+E5 | A4+B4+D5+E5 G4+B4+D5+E5 h G4+B4+D5+E5", b: "w E2+B2 | E2+B2", changes: "Em7 | .", why: "פה♯ למעלה, מי♭ באמצע, לה למטה." },
      ],
    },
    {
      id: "write",
      title: "כל הקולות יחד",
      instructions: "השלימו את הקולות החסרים.",
      items: [
        { kind: "write", key: "Gm7", prompt: "הסולם של B♭6. כל הקולות עולים מדרגה, עוד מדרגה, וחוזרים. הבס והאקורד הראשון כתובים.", open: ["s", "a", "t"], hints: { s: [0], a: [0], t: [0] }, ...C, sig: -2, s: "h D4 Eb4 | F4 Eb4 | w D4", a: "h Bb3 C4 | D4 C4 | w Bb3", t: "h G3 A3 | Bb3 A3 | w G3", b: "h F3 Gb3 | G3 Gb3 | w F3", want: [{ rule: "slide", tonic: "Bb", scale: "sixthDim" }], why: "בית, מוקטן, בית, מוקטן, בית. הבס סיפר לכם בכל פעם איפה אתם." },
        { kind: "write", key: "מי♭ מז'ור", prompt: "Fm7–B♭7alt–E♭maj9–C7alt–Fm7, בלי שורשים. השלימו שני קולות עליונים. אף קול לא זז יותר מטון.", open: ["s", "a"], hints: { s: [0], a: [0] }, ...C, sig: -3, s: "h F4 Gb4 | F4 E4 | w F4", a: "h Eb4 D4 | D4 Db4 | w Eb4", t: "h C4 B3 | Bb3 Bb3 | w C4", b: "h Ab3 Ab3 | G3 Ab3 | w Ab3", changes: "Fm7 Bb7alt | Ebmaj9 C7alt | Fm7", want: [{ rule: "fits" }, { rule: "smooth", max: 2 }], why: "A♭6, ‏Bm6, ‏B♭6, ‏D♭m6, ‏A♭6. חמש סקסטות שמסתובבות במקום." },
      ],
    },
    {
      id: "hunt",
      title: "סקסטה לא נכונה",
      instructions: "הקישו על אקורד שלא מתאים לסימן שלו, או קבעו שהכול תקין.",
      items: [
        { kind: "hunt", key: "סי♭ מז'ור", prompt: "Cm7–F7alt–B♭maj9.", want: [{ rule: "fits" }], plant: "fits", ...C, sig: -2, s: "h Eb4+G4+Bb4+C5 Eb4+G4+A4+Db5 | w D4+F4+A4+C5", b: "h C3 F2 | w Bb2", changes: "Cm7 F7alt | Bbmaj9", fix: { s: "h Eb4+G4+Bb4+C5 Eb4+Gb4+A4+Db5 | w D4+F4+A4+C5", b: "h C3 F2 | w Bb2" }, why: "G♭m6 מתחיל בסול♭. סול טבעי הוא 9 רגילה, והיא לא חלק מ־alt." },
        { kind: "hunt", key: "סול מינור", prompt: "Am7♭5–D7alt–Gm6.", want: [{ rule: "fits" }], plant: null, ...C, sig: -2, s: "h C4+Eb4+G4+A4 C4+Eb4+F#4+Bb4 | w Bb3+D4+E4+G4", b: "h A2 D3 | w G2", changes: "Am7b5 D7alt | Gm6", why: "Cm6, ‏E♭m6, ‏Gm6. שלוש סקסטות מינוריות." },
      ],
    },
    {
      id: "open",
      title: "במחברת",
      instructions: "על הפסנתר.",
      items: [
        { kind: "open", prompt: "אקורד אחד, ארבע דקות.", steps: ["בחרו m7 אחד ושימו שעון.", "רק הסולם של הסקסטה שלו: עלו, רדו, שאלו צלילים.", "כתבו שתי תיבות שאהבתם.", "קחו שיר עם אקורד שעומד שתי תיבות, ושימו אותן שם."] },
      ],
    },
  ],
};
