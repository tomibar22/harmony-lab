import { CASCARA, RUMBA, SON } from "../engine/patterns";
import type { RhWorkbook } from "../workbook/tasks";

const A = "x.x. .xx. x... x.x.";
const B = "x..x x... x..x x.x.";

export const RH10: RhWorkbook = {
  unit: 10,
  title: "לגוון דפוס",
  lede: "מקור, שינוי, מקור, שינוי.",
  exercises: [
    {
      id: "ear",
      title: "מה עשו לו?",
      instructions: "שמעו את המקור, ואז את הגרסה החדשה.",
      items: [
        { kind: "which", prompt: "מה השתנה?", from: { play: A, bpm: 80 }, play: "x.o. .xo. x... o.x.", bpm: 80, options: ["החליפו קול", "הזיזו הכול", "מילאו"], answer: 0, why: "כל ההקשות במקומן. חלק מהן ירדו לצליל הנמוך." },
        { kind: "which", prompt: "מה השתנה?", from: { play: A, bpm: 80 }, play: "x.x. .xx. x.xx x.x.", bpm: 80, options: ["פינו", "מילאו", "הזיזו הקשה"], answer: 1, why: "שתי הקשות חדשות בפעמה 3, במקום השקט." },
        { kind: "which", prompt: "מה השתנה?", from: { play: A, bpm: 80 }, play: "x.x. x.x. x.x. .xx.", bpm: 80, options: ["הזיזו הכול בחצי פעמה", "חזרו על המחצית הראשונה", "הזיזו הכול בפעמה שלמה"], answer: 2, why: "מה שהיה בפעמה 1 עבר לפעמה 2, והסוף הסתובב להתחלה." },
        { kind: "which", prompt: "מה השתנה?", from: { play: A, bpm: 80 }, play: "x... x... ..x. x...", bpm: 80, options: ["מתחו את המחצית הראשונה", "פינו", "חזרו על המחצית הראשונה"], answer: 0, why: "0, 2, 5, 6 הפכו ל־0, 4, 10, 12. המרחקים הוכפלו." },
      ],
    },
    {
      id: "build",
      title: "לבצע פעולה",
      instructions: "המקור כתוב. שנו רק מה שצריך.",
      items: [
        { kind: "build", prompt: "*פנו*: השאירו רק את ההקשות שעל פעמה.", play: "x... x... x... x...", start: B, bpm: 84, want: [{ rule: "on" }, { rule: "within", of: B }, { rule: "count", n: 4 }], why: "ארבע הקשות, והשלד של הדפוס נחשף." },
        { kind: "build", prompt: "*הוסיפו קדמה* של שתי הקשות רצופות לפני ״אחת״, בלי לגעת בשאר.", play: "x..x ..x. ..x. x.xx", start: SON, bpm: 80, want: [{ rule: "holds", of: SON }, { rule: "hit", cells: [14, 15] }, { rule: "count", n: 7 }], why: "״ו־אה־1״. הסון שלם, והסיבוב הבא מקבל דחיפה." },
        { kind: "build", prompt: "*הזיזו הכול* משבצת אחת ימינה.", from: { play: SON, bpm: 80 }, play: ".x.. x..x ...x .x..", start: SON, bpm: 80, want: [{ rule: "same", as: ".x.. x..x ...x .x.." }], why: "אותם מרחקים, ועכשיו שום דבר לא יושב היכן שהיה." },
        { kind: "build", prompt: "*חזרו על המחצית השנייה*: שתי המחציות יהיו כמו השנייה.", from: { play: RUMBA, bpm: 80 }, play: "..x. x... ..x. x...", start: RUMBA, bpm: 80, want: [{ rule: "same", as: "..x. x... ..x. x..." }], why: "רק החלק הפתור נשאר, והמתח נעלם." },
        { kind: "build", prompt: "כאן מותר גם *נמוך*: עוד הקשה על אותה משבצת. השאירו את המקומות, ותנו *נמוך על כל ״ו״*, וגבוה בשאר.", play: "x..x x.o. x..x ..o.", start: "x..x x.x. x..x ..x.", low: true, bpm: 80, want: [{ rule: "voices", as: "x..x x.o. x..x ..o." }, { rule: "same", as: "x..x x.x. x..x ..x." }], why: "דפוס אחד, ועכשיו יש בו שאלה ותשובה." },
      ],
    },
    {
      id: "slip",
      title: "עדיין אותו דפוס?",
      instructions: "וריאציה טובה שומרת על משהו. מה נשבר כאן?",
      items: [
        { kind: "slip", prompt: "מילאו את הסון, ו*כל ההקשות שלה אמורות להישאר*.", play: "x.xx .x.. ..x. xxx.", bpm: 80, want: [{ rule: "holds", of: SON }], plant: "holds", fix: "x.xx ..x. ..x. xxx.", why: "ה״ו״ של פעמה 2 נעלמה, ובמקומה באה הקשה מוקדמת." },
        { kind: "slip", prompt: "פינו את הקסקרה, ו*לא אמורה להופיע שום הקשה חדשה*.", play: "x..x .x.. x..x x...", bpm: 80, want: [{ rule: "within", of: CASCARA }], plant: "within", fix: "x..x .x.. x... x...", why: "ההקשה שלפני פעמה 4 לא הייתה במקור." },
        { kind: "slip", prompt: "החליפו קולות בסון, והמקומות נשארו.", play: "x..o ..x. ..o. x...", bpm: 80, want: [{ rule: "same", as: SON }], plant: null, why: "חמש הקשות, בדיוק במקום." },
      ],
    },
    {
      id: "drum",
      title: "מקור ווריאציה",
      instructions: "תיבה אחת כמו שהיא, ואחריה השינוי. הליווי שותק דווקא בתיבת השינוי.",
      items: [
        { kind: "drum", prompt: "המקור, ואז *קדמה*.", play: "x.x. ..x. x.x. x... | x.x. ..x. x.x. x.xx", bpm: 76, session: { bars: 8, lead: 2, silent: [3, 5, 7] }, why: "הקדמה הגיעה בזמן, ו״אחת״ לא זזה." },
        { kind: "drum", prompt: "המקור, ואז *בלי ״אחת״*.", play: "x..x ..x. x.x. x... | ...x ..x. x.x. x...", bpm: 76, session: { bars: 8, lead: 2, silent: [3, 5, 7] }, why: "החזקתם שקט במקום שהגוף רצה לנגן בו." },
        { kind: "drum", prompt: "סון, ואז *הפעמה האחרונה בטריולה*.", play: `${SON} | x..x ..x. ..x. xxx`, bpm: 72, session: { bars: 8, lead: 2, silent: [5, 7] }, why: "שלוש הקשות שוות על פעמה אחת, וחזרה חלקה לארבע." },
      ],
    },
    {
      id: "plan",
      title: "לתכנן סולו",
      instructions: "שאלות של טעם, עם תשובה שאפשר להצדיק.",
      items: [
        { kind: "ask", prompt: "שמעו את ארבע התיבות. מה קורה בתיבה השלישית?", beat: { play: "x.x. x... x.x. x... | x.x. x... x.x. x... | x... x... x... x... | x.x. x... x.x. x.xx", bpm: 88 }, options: ["פינו", "מילאו", "הזיזו הכול"], answer: 0, why: "רק השלד נשאר, ולכן המילוי שבתיבה הרביעית בולט כל כך." },
        { kind: "ask", prompt: "באיזו תיבה כאן משתנה *רק מקום אחד*?", beat: { play: "x..x x... x..x x... | x..x x... x..x .x.. | ..x. ..x. ..x. ..x. | x..x x... x..x x...", bpm: 88 }, options: ["2", "3", "4"], answer: 0, why: "ההקשה האחרונה איחרה במשבצת. התיבה השלישית כבר דפוס אחר." },
      ],
    },
    {
      id: "open",
      title: "מחברת",
      instructions: "בלי בדיקה.",
      items: [
        { kind: "open", prompt: "שש־עשרה תיבות מדפוס אחד.", steps: ["בחרו דפוס של חמש עד שמונה הקשות. נגנו אותו עד שהוא משעמם.", "רשמו ארבע פעולות מהרשימה, לפי הסדר שבו תשתמשו בהן.", "נגנו: שתי תיבות מקור, שתי תיבות שינוי, ארבע פעמים.", "הקליטו והקשיבו. איפה הקשבתם, ואיפה הפסקתם?"] },
      ],
    },
  ],
};
