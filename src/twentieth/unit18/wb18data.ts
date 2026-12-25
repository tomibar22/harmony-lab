import type { TcWorkbook } from "../workbook/tasks";

const N = null;

export const TC18: TcWorkbook = {
  unit: 18,
  title: "פוליטונליות",
  lede: "שתי טונליות, כל אחת במקום שלה.",
  exercises: [
    {
      id: "ear",
      title: "אחת או שתיים",
      instructions: "הקשיבו קודם לבס, ואז למנגינה.",
      items: [
        { kind: "ear", prompt: "כמה טונליות נשמעות כאן?", meter: [4, 4], s: "q G5 Bb5 Ab5 D5 | F5 D5 h Eb5", b: "e G2 D3 B2 D3 C3 F#3 D3 F#3 | G2 D3 B2 D3 h G2+D3", bpm: 88, options: ["אחת", "שתיים"], answer: 1, is: [{ rule: "scale", tonic: "Eb", scale: "ionian", voices: ["s"] }, { rule: "scale", tonic: "G", scale: "ionian", voices: ["b"] }], why: "סול מז'ור למטה ומי♭ מז'ור למעלה, טרצה גדולה ביניהן." },
        { kind: "ear", prompt: "וכאן, כמה טונליות?", meter: [4, 4], s: "q B4 D5 C5 E5 | F#5 A4 h B4", b: "e G2 D3 A2 E3 B2 F#3 C3 G3 | D3 A2 E3 B2 h G2+D3", bpm: 88, options: ["אחת", "שתיים"], answer: 0, is: [{ rule: "scale", tonic: "G", scale: "ionian" }], why: "הקולות עצמאיים, אבל כל הצלילים שייכים לסול מז'ור. עצמאות היא עוד לא פוליטונליות." },
        { kind: "ear", prompt: "מי נכנס ראשון?", meter: [3, 4], s: "h. - | q F#5 A5 E5 | C#5 D5 G5 | h. F#5", b: "q F2 C3 A2 | Bb2 E3 C3 | F2 C3 A2 | h. F2+C3", bpm: 96, options: ["השכבה הנמוכה", "השכבה הגבוהה"], answer: 0, is: [{ rule: "scale", tonic: "D", scale: "ionian", voices: ["s"] }, { rule: "scale", tonic: "F", scale: "ionian", voices: ["b"] }], why: "פה מז'ור מתיישב תיבה שלמה, ורק אז מצטרף רה מז'ור מלמעלה." },
        { kind: "ear", prompt: "לאן הולכות שתי הטונליות?", meter: [4, 4], s: "h F#4+B4+D#5 G#4+B4+E5 | A4+C#5+E5 A4+D5+F#5", b: "h C3+F3+A3 C3+E3+G3 | D3+G3+B3 D3+F#3+A3", bpm: 63, options: ["מתרחקות", "מתכנסות"], answer: 1, is: [{ rule: "close", notes: "D F# A", bass: "D" }], why: "סי מול פה, מי מול דו, לה מול סול, ובסוף רה מז'ור בשתי הידיים." },
      ],
    },
    {
      id: "label",
      title: "למדוד את המרחק",
      instructions: "הקישו על המקומות המסומנים ובחרו תשובה.",
      items: [
        { kind: "label", key: "מרחקים", prompt: "בכל תיבה משולש אחר למעלה ולמטה. כמה רחוק השורש העליון מהתחתון?", ask: { given: ["קווינטה", N, N, N, "טרצה גדולה", N, N, N, "טריטון", N, N, N, "סקונדה גדולה", N, N, N] }, palette: ["סקונדה גדולה", "טרצה גדולה", "טריטון", "קווינטה"], meter: [4, 4], s: "q G4 B4 D5 G5 | F#4 A4 D5 F#5 | F#4 A#4 C#5 F#5 | A4 C#5 E5 A5", b: "w C3+E3+G3 | w Bb2+D3+F3 | w C3+E3+G3 | w G2+D3+B3", bpm: 92, why: "סול מעל דו, רה מעל סי♭, פה♯ מעל דו, לה מעל סול." },
        { kind: "label", key: "למעלה", prompt: "מה המשולש של יד ימין בכל אקורד?", ask: "upper", palette: ["רה", "מי", "פה♯", "לה", "סי"], meter: [4, 4], s: "h F#4+A4+D5 E4+A4+C#5 | F#4+B4+D#5 E4+G#4+B4", b: "h C3+E3+G3 Bb2+Eb3+G3 | C3+F3+A3 Bb2+D3+F3", bpm: 63, why: "רה, לה, סי, מי. למטה עוברים דו, מי♭, פה וסי♭, ולכל יד יש הדרך שלה." },
      ],
    },
    {
      id: "tap",
      title: "איפה הגבול",
      instructions: "הקישו על כל המקומות שמתאימים.",
      items: [
        { kind: "tap", key: "זהות", prompt: "למטה דו מז'ור, למעלה מי מז'ור. סמנו כל צליל במנגינה שלא יכול לבוא מדו מז'ור.", find: { out: ["C", "ionian"] }, meter: [4, 4], s: "q B4 E5 G#5 A5 | F#5 E5 C#5 D#5 | w E5", b: "h C3+G3 F3+C4 | G2+F3 B2+D3 | w C3+G3", bpm: 88, why: "סול♯, פה♯, דו♯ ורה♯ הם הצלילים שמוכיחים שהמנגינה גרה במקום אחר. מי, לה וסי משותפים." },
        { kind: "tap", key: "מפגשים", prompt: "סמנו את המקומות שבהם שתי הידיים נפגשות על אותו משולש מז'ורי.", find: { is: "M" }, meter: [4, 4], s: "h G4+C5+E5 A4+D5+F#5 | A4+C5+F5 G4+B4+E5 | E4+A4+C#5 D4+G4+B4 | w E4+G4+C5", b: "h C3+G3 Bb2+F3 | F2+C3 C3+E3 | Eb3+Bb3 G2+D3 | w C3+G3", bpm: 72, why: "דו, פה, סול, ושוב דו. בין המפגשים הידיים מתרחקות, וכל חזרה נשמעת כמו נשימה." },
      ],
    },
    {
      id: "write",
      title: "לכתוב שכבה שנייה",
      instructions: "המקצב כבר כתוב. בחרו את הצלילים.",
      items: [
        { kind: "write", key: "לה מז'ור מעל דו", prompt: "כתבו מנגינה בלה מז'ור מעל אקורדים בדו מז'ור. השמיעו גם רה וגם סול♯, וסיימו בלה.", open: ["s"], meter: [4, 4], s: "q E5 A5 G#5 E5 | D5 C#5 h B4 | w A4", b: "h C3+E3+G3 G2+D3+F3 | F2+C3+A3 G2+D3+B3 | w C3+E3+G3", bpm: 84, want: [{ rule: "scale", tonic: "A", scale: "ionian", voices: ["s"] }, { rule: "has", notes: "D G#", voices: ["s"] }, { rule: "leap", max: 9, voices: ["s"] }, { rule: "top", notes: "A", cols: [7] }], why: "רה וסול♯ הם הטריטון של לה מז'ור. הם אלה שאומרים לאוזן באיזה בית אנחנו." },
        { kind: "write", key: "קנון במי♭", prompt: "הבס עונה שני רבעים אחרי המנגינה, באותם מרווחים בדיוק, החל ממי♭. כתבו אותו.", open: ["b"], meter: [4, 4], s: "q C5 E5 D5 G5 | F5 D5 h E5 | w C5", b: "h - q Eb3 G3 | F3 Bb3 Ab3 F3 | h G3 Eb3", bpm: 80, want: [{ rule: "line", notes: "Eb G F Bb Ab F G Eb", voices: ["b"] }], why: "כל צליל נמוך מהמקור באותו מרחק. כך נולד מי♭ מז'ור מתחת לדו מז'ור." },
      ],
    },
    {
      id: "hunt",
      title: "מי חצה את הגבול",
      instructions: "הקישו על המקום שבו קרה משהו, או קבעו שהכול תקין.",
      items: [
        { kind: "hunt", key: "מי מול פה", prompt: "המנגינה נשארת במי מז'ור, והבס בפה מז'ור.", want: [{ rule: "scale", tonic: "E", scale: "ionian", voices: ["s"] }, { rule: "scale", tonic: "F", scale: "ionian", voices: ["b"] }], plant: "scale", meter: [4, 4], s: "q G#5 B5 A5 F#5 | D#5 E5 G5 B4 | w E5", b: "h F2+C3 Bb2+F3 | C3+G3 A2+E3 | w F2+C3", bpm: 84, fix: { s: "q G#5 B5 A5 F#5 | D#5 E5 G#5 B4 | w E5", b: "h F2+C3 Bb2+F3 | C3+G3 A2+E3 | w F2+C3" }, why: "סול בא מהטונליות של הבס. ברגע שצליל חוצה את הגבול, שתי השכבות מתחילות להתערבב." },
        { kind: "hunt", key: "קנון בטריטון", prompt: "הבס חוזר על המנגינה תיבה אחת אחריה, טריטון מתחתיה: לה♭, סי♭, רה♭, דו, מי♭, רה♭, סי♭, לה♭.", want: [{ rule: "line", notes: "Ab Bb Db C Eb Db Bb Ab", voices: ["b"] }], plant: "line", meter: [4, 4], s: "q D5 E5 G5 F#5 | A5 G5 E5 D5 | w A4 | w D5", b: "w - | q Ab3 Bb3 Db4 C4 | Eb4 Db4 B3 Ab3 | w -", bpm: 88, fix: { s: "q D5 E5 G5 F#5 | A5 G5 E5 D5 | w A4 | w D5", b: "w - | q Ab3 Bb3 Db4 C4 | Eb4 Db4 Bb3 Ab3 | w -" }, why: "סי במקום סי♭. במנגינה המקורית הירידה מסול למי היא טרצה קטנה, וכאן יצאה טון אחד בלבד." },
        { kind: "hunt", key: "סול מול רה♭", prompt: "למעלה סול מז'ור, למטה רה♭ מז'ור.", want: [{ rule: "scale", tonic: "G", scale: "ionian", voices: ["s"] }, { rule: "scale", tonic: "Db", scale: "ionian", voices: ["b"] }], plant: null, meter: [3, 4], s: "q B4 D5 F#5 | G5 E5 C5 | h. D5", b: "h. Db3+Ab3 | h. Gb2+Db3 | h. Ab2+Eb3", bpm: 84, why: "טריטון בין שני הבתים, וכל אחד נשאר במקומו. החיכוך חזק, והגבול ברור." },
      ],
    },
    {
      id: "quiz",
      title: "לתכנן שתי שכבות",
      instructions: "נגנו, השוו וענו.",
      items: [
        { kind: "quiz", key: "ברור או מעורפל", prompt: "למטה סול מז'ור, למעלה דו מז'ור. באיזו גרסה באמת שומעים את שתיהן?", scores: [{ meter: [4, 4], s: "q E5 F5 D5 B4 | w C5", b: "q G2 F#3 C3 B2 | w G2", bpm: 88 }, { meter: [4, 4], s: "q E5 G5 D5 A4 | w C5", b: "q G2 D3 A2 B2 | w G2", bpm: 88 }], options: ["הראשונה", "השנייה"], answer: 0, is: [{ rule: "has", notes: "F B", voices: ["s"] }, { rule: "has", notes: "F# C", voices: ["b"] }], why: "בראשונה יש פה למעלה ופה♯ למטה, והם מוכיחים שיש שני סולמות. בשנייה הכול נכנס לסולם אחד." },
        { kind: "quiz", key: "צלילים משותפים", prompt: "דו מז'ור למטה, מי מז'ור למעלה. כמה צלילים משותפים לשני הסולמות?", music: { s: "q E4 F#4 G#4 A4 | B4 C#5 D#5 E5", b: "q C3 D3 E3 F3 | G3 A3 B3 C4", meter: [4, 4], bpm: 100 }, options: ["שלושה", "חמישה", "אף אחד"], answer: 0, is: [{ rule: "scale", tonic: "E", scale: "ionian", voices: ["s"] }], why: "מי, לה וסי. ארבעה צעדים במעגל, ולכן ארבעה צלילים מתחלפים." },
        { kind: "quiz", key: "רווח", prompt: "אותן שתי טונליות. באיזו גרסה קל יותר לעקוב אחרי שתיהן?", scores: [{ meter: [4, 4], s: "q E4 G4 F4 D4", a: "q B3 D4 C#4 A#3", bpm: 72 }, { meter: [4, 4], s: "q E5 G5 F5 D5", b: "q B2 D3 C#3 A#2", bpm: 72 }], options: ["הראשונה", "השנייה"], answer: 1, is: [{ rule: "scale", tonic: "C", scale: "ionian", voices: ["s"] }], why: "כשיש מרחב פנוי באמצע, כל קול נשמע לעצמו." },
      ],
    },
    {
      id: "open",
      title: "למחברת",
      instructions: "בלי בדיקה. ליד הפסנתר.",
      items: [
        {
          kind: "open",
          prompt: "כתבו קטע קצר לשתי ידיים, כל יד בטונליות אחרת.",
          steps: [
            "בחרו שתי טונליות במרחק טריטון או טרצה גדולה.",
            "יד שמאל לבד, שתי תיבות: תבנית שחוזרת, ובתוכה הטריטון של הטונליות שלה.",
            "יד ימין נכנסת בתיבה השלישית, גבוה, ומשמיעה מהר את הצלילים שרק שלה.",
            "בתיבה האחרונה שתי הידיים מתכנסות לאקורד אחד. בחרו מי מהן מוותרת.",
          ],
        },
      ],
    },
  ],
};
