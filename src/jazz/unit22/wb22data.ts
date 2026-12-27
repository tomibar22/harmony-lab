import type { TcWorkbook } from "../../twentieth/workbook/tasks";
import { SalsaRoad, montunoMusic } from "../engine/montuno";

const M = { meter: [4, 4] as [number, number], bpm: 150, count: true as const };
const TOP = ["s" as const];
const LOW = ["b" as const];
const TWO_THREE = [[1, 2, 2.5, 3.5, 4.5], [1.5, 2.5, 3.5, 4.5]];
const THREE_TWO = [TWO_THREE[1], TWO_THREE[0]];

const road = (sig: number, ...halves: [string, string, string][]): SalsaRoad => ({ he: "", say: "", sig, halves: halves.map(([sym, outer, inner]) => ({ sym, outer, inner })) });
const IN_G = road(1, ["G", "D4", "G4 B4"], ["C", "E4", "G4 C5"], ["D7", "F#4", "A4 C5"], ["C", "E4", "G4 C5"]);
const MINOR = road(-3, ["Cm", "G4", "C5 Eb5"], ["Fm", "Ab4", "C5 F5"], ["G7", "G4", "B4 F5"], ["Fm", "Ab4", "C5 F5"]);
const WAY = [montunoMusic(IN_G, "2-3", "double"), montunoMusic(IN_G, "3-2", "double")];
const FLAT = montunoMusic(MINOR, "2-3", "bass");
const BASSES = [{ ...FLAT, b: "h C3 F2 | G2 F2" }, FLAT];
const CROSS = [montunoMusic(MINOR, "2-3", "double"), { ...montunoMusic(MINOR, "3-2", "double"), clave: "2-3" as const }];
const [AM, D7, G] = ["C4+E4+G4+B4", "C4+F#4+A4+B4", "B3+D4+F#4+A4"];

export const JZ22: TcWorkbook = {
  unit: 22,
  title: "מונטונו",
  lede: "קלאבה, בס וידיים. קודם לשמוע מי איפה.",
  exercises: [
    {
      id: "ear",
      title: "לאן זה פונה?",
      instructions: "תיבה אחת של ספירה, ואז שתי תיבות. העץ מנגן את הקלאבה.",
      items: [
        { kind: "ear", prompt: "הקלאבה והפסנתר מתחילים יחד. באיזה צד?", ...WAY[1], options: ["2–3", "3–2"], answer: 1, scores: WAY, is: [{ rule: "strikes", at: THREE_TWO, voices: TOP }], why: "על 1 של התיבה הראשונה שומעים קלאבה, והפסנתר שותק. הנגיעה שלו על הפעמה מגיעה רק בתיבה השנייה." },
        { kind: "ear", prompt: "מה עושה הבס?", ...BASSES[1], options: ["יושב על 1 ו־3", "מקדים"], answer: 1, scores: BASSES, is: [{ rule: "strikes", at: [[1, 2.5, 4], [2.5, 4]], voices: LOW }], why: "אחרי הצליל הראשון הבס מנגן אחרי 2 ועל 4. על 1 של התיבה השנייה אין נגיעה חדשה." },
        { kind: "ear", prompt: "קלאבה 2–3. האם הפסנתר איתה?", ...CROSS[1], options: ["איתה", "נגדה"], answer: 1, scores: CROSS, is: [{ rule: "strikes", at: THREE_TWO, voices: TOP }], why: "הפסנתר מתחיל בין הפעמות, והנגיעות על 1 ו־2 נופלות בצד של השלוש. הוא ב־3–2, והקלאבה ב־2–3." },
      ],
    },
    {
      id: "label",
      title: "מה הבס אומר?",
      instructions: "הקישו על צליל של הבס ובחרו מה הוא.",
      items: [
        { kind: "label", key: "סי♭ מז׳ור", prompt: "ii–V–I עם בס שמקדים. כל צליל הוא השורש של האקורד הכתוב, הקווינטה שלו, או כבר השורש של האקורד הבא.", ask: { given: ["שורש", "קווינטה", null, "האקורד הבא", null, "קווינטה", null, "האקורד הבא", null, "קווינטה", null, "שורש"] }, palette: ["שורש", "קווינטה", "האקורד הבא"], ...M, sig: -2, s: "w Bb3+D4+Eb4+G4 | A3+D4+Eb4+G4 | A3+C4+D4+F4", b: "q. C3 e G2~ q G2 q F2~ | q. F2 e C3~ q C3 q Bb2~ | q. Bb2 e F2~ q F2 q Bb2", changes: "Cm9 | F13 | Bbmaj9", why: "על 4 הבס תמיד כבר בתיבה הבאה. בתיבה האחרונה אין לאן להקדים, ולכן הוא נשאר על השורש." },
      ],
    },
    {
      id: "keys",
      title: "הנגיעה הפנימית",
      instructions: "האוקטבה נתונה בטקסט. בנו את שני הצלילים שבתוכה, כך שישמעו 3 של האקורד ועוד צליל אחד שלו.",
      items: [
        { kind: "keys", key: "F7", prompt: "האוקטבה היא לה–לה. בפנים 5 ו־7.", range: ["A4", "A5"], flats: true, want: [{ rule: "has", notes: "C Eb", only: true }, { rule: "count", n: 2 }], model: "C5 Eb5", why: "לה היא כבר 3. דו ומי♭ משלימים אותה ל־F7." },
        { kind: "keys", key: "Gm7", prompt: "האוקטבה היא סול–סול. בפנים 3 ו־7.", range: ["G4", "G5"], flats: true, want: [{ rule: "has", notes: "Bb F", only: true }, { rule: "count", n: 2 }], model: "Bb4 F5", why: "סי♭ ופה." },
        { kind: "keys", key: "A7", prompt: "האוקטבה היא סול–סול, והיא 7. בפנים 3 ו־5.", range: ["G4", "G5"], want: [{ rule: "has", notes: "C# E", only: true }, { rule: "count", n: 2 }], model: "C#5 E5", why: "דו♯ ומי. עם סול זה משולש מוקטן, והאוזן שומעת A7." },
      ],
    },
    {
      id: "write",
      title: "לכתוב שתי שכבות",
      instructions: "הקצב כבר כתוב. אתם בוחרים צלילים.",
      items: [
        { kind: "write", key: "הבס", prompt: "אחרי 2: הקווינטה של האקורד, הקרובה ביותר. על 4: השורש של האקורד הבא. הצליל האחרון הוא כבר שורש.", open: ["b"], hints: { b: [0] }, ...M, bpm: 132, sig: 1, s: `w ${AM} | ${D7} | ${G}`, b: "q A2 e - E3 q - q D3 | q - e - A2 q - q G2 | q - e - D3 q - q G2", changes: "Am9 | D13 | Gmaj9", want: [{ rule: "line", notes: "A E D A G D G", voices: LOW }, { rule: "leap", max: 7, voices: LOW }], why: "לה, מי, רה, לה, סול, רה, סול. כל שורש נשמע פעמה לפני התיבה שלו." },
        { kind: "write", key: "האוקטבה", prompt: "למטה כתובות הנגיעות הפנימיות. כתבו את הצליל העליון של כל אוקטבה: הקו יורד בחצאי טונים, צליל אחד לכל חצי תיבה, מסול ועד מי. בסוף חוזרים לסול.", open: ["s"], hints: { s: [0] }, clefs: ["treble", "treble"], ...M, bpm: 132, sig: -1, s: "e G5 - - F#5 q - e - F5 | q - e - E5 q - e - G5", b: "q - e Bb4+D5 - e - Bb4+D5 q - | e - Bb4+C5 q - e - Bb4+C5 q -", changes: "Gm7 | C7", want: [{ rule: "line", notes: "G F# F E G", voices: TOP }], why: "סול, פה♯, פה, מי. מעל Gm7 ו־C7 זה אותו קו שראינו מעל Dm7 ו־G7, קווינטה למטה." },
      ],
    },
    {
      id: "hunt",
      title: "מי התבלבל?",
      instructions: "הקישו על המקום הבעייתי, או קבעו שהכול תקין.",
      items: [
        { kind: "hunt", key: "מונטונו 2–3", prompt: "בתיבה הראשונה: 1, ‏2, אחרי 2, אחרי 3, אחרי 4. בשנייה: אחרי כל פעמה.", want: [{ rule: "strikes", at: TWO_THREE, voices: TOP }], plant: "strikes", ...M, clave: "2-3", s: "q D4+D5 e F4+A4 D4+D5~ D4+D5 q F4+A4 e C4+C5~ | e C4+C5 q E4+A4 e C4+C5~ q C4+C5 E4+A4", b: "w D3 | A2", changes: "Dm | Am", fix: { s: "q D4+D5 e F4+A4 D4+D5~ D4+D5 q F4+A4 e C4+C5~ | e C4+C5 q E4+A4 e C4+C5~ C4+C5 q E4+A4 e D4+D5", b: "w D3 | A2" }, why: "בסוף התיבה השנייה הנגיעה נחתה על 4, והאחרונה נעלמה. נגיעה אחת על הפעמה, וכל הדמות נעצרת." },
        { kind: "hunt", key: "בס", prompt: "הבס מנגן רק אחרי 2 ועל 4, חוץ מהצליל הראשון.", want: [{ rule: "strikes", at: [[1, 2.5, 4], [2.5, 4], [2.5, 4]], voices: LOW }], plant: "strikes", ...M, sig: -2, s: "w Bb3+D4+Eb4+G4 | A3+D4+Eb4+G4 | A3+C4+D4+F4", b: "q. C3 e G2~ q G2 q F2~ | q. F2 e C3~ q C3 e - Bb2~ | q. Bb2 e F2~ q F2 q Bb2", changes: "Cm9 | F13 | Bbmaj9", fix: { s: "w Bb3+D4+Eb4+G4 | A3+D4+Eb4+G4 | A3+C4+D4+F4", b: "q. C3 e G2~ q G2 q F2~ | q. F2 e C3~ q C3 q Bb2~ | q. Bb2 e F2~ q F2 q Bb2" }, why: "בסוף התיבה השנייה הבס איחר בחצי פעמה: אחרי 4, במקום על 4. ההקדמה התקצרה, והדחיפה שלה נעלמה." },
        { kind: "hunt", key: "מונטונו 3–2", prompt: "קלאבה 3–2. בתיבה הראשונה אחרי כל פעמה, בשנייה: 1, ‏2, אחרי 2, אחרי 3, אחרי 4.", want: [{ rule: "strikes", at: THREE_TWO, voices: TOP }], plant: null, ...montunoMusic(MINOR, "3-2", "bass"), why: "שתי הנגיעות על הפעמה נמצאות בתיבה השנייה, בצד של השתיים. בדיוק במקום." },
      ],
    },
    {
      id: "open",
      title: "במחברת",
      instructions: "לאט, עם רגל.",
      items: [
        { kind: "open", prompt: "חמש דקות על שתי תיבות.", steps: ["מחאו קלאבה 2–3 ושרו מעליה את המונטונו, בלי פסנתר.", "נגנו אותו על אקורד אחד, עד שהידיים מפסיקות לחשוב.", "הוסיפו אקורד שני. החליפו רק את הצלילים, לא את הקצב.", "הפעילו הקלטה של סלסה, ומצאו קודם כול את הצד של השתיים. אחר כך הצטרפו."] },
      ],
    },
  ],
};
