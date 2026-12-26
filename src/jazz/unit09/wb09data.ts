import type { TcWorkbook } from "../../twentieth/workbook/tasks";

const C = { meter: [4, 4] as [number, number], bpm: 66 };
const COLOURS = ["13♯11, בהיר", "alt, כהה", "13♭9, מתוק וחריף"];
const D7 = ["E4+G#4+B4", "F4+Bb4+D5", "F#4+B4+D#5"].map((x) => ({ s: `w ${x}`, t: "w C3+F#3", b: "w D2" }));
const AB7 = ["F4+Bb4+D5", "E4+Ab4+B4", "F4+A4+C5"].map((x) => ({ s: `w ${x}`, t: "w C3+Gb3", b: "w Ab2" }));

export const JZ09: TcWorkbook = {
  unit: 9,
  title: "מבנים עליונים",
  lede: "משולש מעל טריטון: לשמוע אותו, לבנות אותו, לבחור אותו.",
  exercises: [
    {
      id: "ear",
      title: "איזה צבע?",
      instructions: "דומיננטה אחת עם משולש מעליה. הקשיבו כמה היא כהה.",
      items: [
        { kind: "ear", prompt: "מה נשמע מעל D7?", ...C, ...D7[1], options: COLOURS, answer: 1, scores: D7, is: [{ rule: "fits", to: "D7alt" }], why: "סי♭ מז'ור, ♭VI. יש כאן ♭13 ו־♯9." },
        { kind: "ear", prompt: "ומה מעל A♭7?", ...C, ...AB7[0], options: COLOURS, answer: 0, scores: AB7, is: [{ rule: "fits", to: "Ab13#11" }], why: "סי♭ מז'ור, הפעם II. אותו משולש, דומיננטה אחרת, ואופי אחר לגמרי." },
        { kind: "ear", prompt: "ושוב D7.", ...C, ...D7[2], options: COLOURS, answer: 2, scores: D7, is: [{ rule: "fits", to: "D13b9" }], why: "סי מז'ור, VI." },
      ],
    },
    {
      id: "label",
      title: "מה שמו?",
      instructions: "הקישו על אקורד ובחרו איזה משולש מנגנת יד ימין, לפי המרחק מהשורש.",
      items: [
        { kind: "label", key: "F7", prompt: "ארבעה משולשים מעל אותו טריטון.", ask: "over", palette: ["II", "♭VI", "VI", "♯iv"], ...C, s: "h G4+B4+D5 F4+Ab4+Db5 | F#4+A4+D5 F#4+B4+D5", t: "h Eb3+A3 Eb3+A3 | Eb3+A3 Eb3+A3", b: "h F2 F2 | F2 F2", changes: "F13#11 F7alt | F13b9 .", why: "סול מז'ור, רה♭ מז'ור, רה מז'ור, סי מינור." },
        { kind: "label", key: "B♭7", prompt: "ושוב, בסדר אחר.", ask: "over", palette: ["II", "♭VI", "VI", "♯iv"], ...C, s: "h G4+B4+D5 G4+C5+E5 | G4+B4+E5 Gb4+Bb4+Db5", t: "h D3+Ab3 D3+Ab3 | D3+Ab3 D3+Ab3", b: "h Bb2 Bb2 | Bb2 Bb2", changes: "Bb13b9 Bb13#11 | Bb13b9 Bb7alt", why: "סול מז'ור היה II מעל F7, וכאן הוא VI. המשולש אותו משולש. התפקיד משתנה עם הבס." },
      ],
    },
    {
      id: "keys",
      title: "לבנות מהסימן",
      instructions: "הטריטון אפור. הוסיפו את המשולש.",
      items: [
        { kind: "keys", key: "A13♯11", prompt: "הוסיפו את II.", given: "G3 C#4", range: ["F3", "C5"], want: [{ rule: "fits", to: "A13#11" }, { rule: "has", notes: "B D# F#" }, { rule: "count", n: 5 }], model: "G3 C#4 D#4 F#4 B4", why: "סי מז'ור." },
        { kind: "keys", key: "E♭7alt", prompt: "הוסיפו את ♭VI.", given: "G3 Db4", range: ["F3", "C5"], flats: true, want: [{ rule: "fits", to: "Eb7alt" }, { rule: "has", notes: "B Eb Gb" }, { rule: "count", n: 5 }], model: "G3 Db4 Eb4 Gb4 B4", why: "סי מז'ור, או בשמו המלא דו♭ מז'ור: אותו משולש כמו קודם, מעל שורש אחר." },
        { kind: "keys", key: "D13♭9", prompt: "הוסיפו את VI. אחד מצלילי המשולש כבר נמצא ביד שמאל, והכפילו אותו למעלה.", given: "F#3 C4", range: ["F3", "C5"], want: [{ rule: "fits", to: "D13b9" }, { rule: "has", notes: "B D# F#" }, { rule: "count", n: 4 }], model: "F#3 C4 D#4 F#4 B4", why: "ושוב סי מז'ור. שלוש דומיננטות, משולש אחד." },
      ],
    },
    {
      id: "choose",
      title: "לבחור לפי המנגינה",
      instructions: "צליל המנגינה נתון. איזה מבנה מכיל אותו?",
      items: [
        { kind: "quiz", key: "C7", prompt: "המנגינה היא פה♯.", options: ["II או ♯iv", "♭VI או VI", "VI בלבד"], answer: 0, why: "רה מז'ור ופה♯ מינור מכילים פה♯." },
        { kind: "quiz", key: "G7", prompt: "המנגינה היא סי♭, ואחריו בא Cm.", options: ["♭VI", "II", "VI"], answer: 0, why: "סי♭ הוא ♯9. מי♭ מז'ור מכיל אותו, ומוביל יפה למינור." },
        { kind: "quiz", key: "F7", prompt: "המנגינה היא רה, ואחריו בא B♭maj7. מה הכי בהיר?", options: ["II", "VI", "♭VI"], answer: 0, why: "רה נמצא גם ב־II, סול מז'ור, וגם ב־VI. בלי ♭9 זה בהיר יותר." },
      ],
    },
    {
      id: "write",
      title: "משולש מתחת למנגינה",
      instructions: "המנגינה והטריטונים כתובים. השלימו שני קולות, כך שיחד עם המנגינה יהיה משולש.",
      items: [
        { kind: "write", key: "שרשרת", prompt: "II, אחר כך ♭VI, אחר כך VI. האקורד האחרון כתוב.", open: ["a", "t"], hints: { a: [3], t: [3] }, ...C, sig: -2, s: "h A4 Ab4 | A4 A4", a: "h E4 Eb4 | F#4 F4", t: "h C#4 C4 | D4 C4", b: "h F3+B3 E3+Bb3 | Eb3+A3 D3+A3", changes: "G13#11 C7alt | F13b9 Bbmaj9", want: [{ rule: "upper", are: ["II", "♭VI", "VI"], voices: ["s", "a", "t"], cols: [0, 1, 2] }, { rule: "fits" }], why: "לה מז'ור, לה♭ מז'ור, רה מז'ור. יד שמאל יורדת כל הזמן בחצאי טונים." },
      ],
    },
    {
      id: "hunt",
      title: "משולש שלא מתאים",
      instructions: "הקישו על אקורד שלא מתאים לסימן שלו, או קבעו שהכול תקין.",
      items: [
        { kind: "hunt", key: "מי♭ מז'ור", prompt: "Fm9, ‏B♭13♯11 עם II, ‏E♭maj9.", want: [{ rule: "fits" }], plant: "fits", ...C, sig: -3, s: "w G4+C5+Eb5 | G4+C5+Eb5 | F4+Bb4+D5", t: "w Eb3+Ab3 | D3+Ab3 | D3+G3", b: "w F2 | Bb2 | Eb2", changes: "Fm9 | Bb13#11 | Ebmaj9", fix: { s: "w G4+C5+Eb5 | G4+C5+E5 | F4+Bb4+D5", t: "w Eb3+Ab3 | D3+Ab3 | D3+G3", b: "w F2 | Bb2 | Eb2" }, why: "המשולש צריך להיות דו מז'ור. דו מינור מביא את מי♭, שמתנגש בטרצה רה." },
        { kind: "hunt", key: "רה מינור", prompt: "Em7♭5, ‏A7alt, ‏Dm6.", want: [{ rule: "fits" }], plant: null, ...C, sig: -1, s: "w G4+Bb4+D5 | F4+A4+C5 | E4+A4+D5", t: "w D3+G3 | C#3+G3 | F3+B3", b: "w E2 | A2 | D2", changes: "Em7b5 | A7alt | Dm6", why: "פה מז'ור מעל A7 הוא ♭VI." },
        { kind: "hunt", key: "רה♭ מז'ור", prompt: "E♭m9, ‏A♭13♭9 עם VI, ‏D♭maj9.", want: [{ rule: "fits" }], plant: "fits", ...C, sig: -5, s: "w F4+Bb4+Db5 | F4+Ab4+C5 | Eb4+Ab4+C5", t: "w Db3+Gb3 | C3+Gb3 | C3+F3", b: "w Eb2 | Ab2 | Db2", changes: "Ebm9 | Ab13b9 | Dbmaj9", fix: { s: "w F4+Bb4+Db5 | F4+A4+C5 | Eb4+Ab4+C5", t: "w Db3+Gb3 | C3+Gb3 | C3+F3", b: "w Eb2 | Ab2 | Db2" }, why: "VI הוא פה מז'ור. הטרצה שלו, לה, היא ה־♭9 שבסימן." },
      ],
    },
    {
      id: "open",
      title: "במחברת",
      instructions: "רבע שעה, שני מבנים.",
      items: [
        { kind: "open", prompt: "♭VI ו־II בכל מקום.", steps: ["עברו על מעגל הקווינטות: דומיננטה בכל תיבה, עם ♭VI ביד ימין.", "שוב, עם II.", "קחו שיר שאתם מכירים, ומצאו בו דומיננטה אחת ארוכה. רשמו את צליל המנגינה שמעליה.", "כתבו אילו מבנים מכילים אותו, נגנו את כולם, ובחרו."] },
      ],
    },
  ],
};
