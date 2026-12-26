import { CASCARA, SON } from "../engine/patterns";
import type { RhWorkbook } from "../workbook/tasks";

const NONE = ".... .... .... ....";

export const RH08: RhWorkbook = {
  unit: 8,
  title: "בין הפעמות",
  lede: "בודדים, זוגות, ורגל שלא זזה.",
  exercises: [
    {
      id: "ear",
      title: "מה עושה היד?",
      instructions: "הרגל על כל פעמה. הקשיבו ליד.",
      items: [
        { kind: "which", prompt: "אוף־ביט, בקביט, או שניהם?", play: ".... x... .... x...", bpm: 104, options: ["אוף־ביט", "בקביט", "שניהם"], answer: 1, why: "רק 2 ו־4, יחד עם הרגל." },
        { kind: "which", prompt: "אוף־ביט, בקביט, או שניהם?", play: "..x. x.x. ..x. x.x.", bpm: 100, options: ["אוף־ביט", "בקביט", "שניהם"], answer: 2, why: "כל ה״ו״, ובנוסף 2 ו־4." },
        { kind: "which", prompt: "ממה בנוי המסלול הזה?", play: "x.x. .x.x ..x. x...", bpm: 84, options: ["רק בודדים", "רק זוגות", "גם וגם"], answer: 0, why: "אף פעם אין שתי הקשות צמודות." },
        { kind: "which", prompt: "ממה בנוי המסלול הזה?", play: ".xx. xx.. xx.x x...", bpm: 76, options: ["רק בודדים", "רק זוגות", "גם וגם"], answer: 1, why: "ארבעה זוגות, במרחקים שונים." },
      ],
    },
    {
      id: "spot",
      title: "איפה דורכים?",
      instructions: "הקישו על התשובות.",
      items: [
        { kind: "spot", prompt: "אילו הקשות של המסלול *דורכות על הפעמה*?", play: "x.xx .xx. xx.x .xx.", bpm: 72, find: { on: true }, why: "פעמות 1 ו־3. את 2 ואת 4 המסלול עוקף." },
        { kind: "spot", prompt: "הציר הוא קלאבת סון. אילו הקשות של הקסקרה *לא* נופלות עליו?", play: CASCARA, time: SON, bpm: 76, find: { misses: "time" }, why: "הקסקרה פוגשת את הקלאבה ארבע פעמים, ומדלגת על ההקשה של ה״ו״ בפעמה 2." },
        { kind: "spot", prompt: "סמנו את *הזוגות* בלבד.", play: "x.xx ..x. xx.x ..xx", bpm: 72, find: { cells: [2, 3, 8, 9] }, why: "שני זוגות. ההקשות שבסוף התיבה נוגעות ב־1 שאחריהן, ויחד הן שלוש." },
      ],
    },
    {
      id: "build",
      title: "לבנות מסלול",
      instructions: "כמה תשובות יתקבלו, כל עוד הן עומדות בתנאים.",
      items: [
        { kind: "build", prompt: "כתבו *בקביט*.", play: ".... x... .... x...", start: "x... .... x... ....", bpm: 104, want: [{ rule: "same", as: ".... x... .... x..." }], why: "הזזתם פעמה אחת, והשיר קיבל אופי אחר." },
        { kind: "build", prompt: "כתבו מסלול של *בודדים בלבד*, לפחות חמש הקשות, *שלא דורך על אף פעמה*.", play: ".x.x ..x. .x.. .x.x", start: NONE, bpm: 80, want: [{ rule: "off" }, { rule: "figures", sizes: [1] }, { rule: "count", n: 5, least: true }], why: "אף הקשה לא נוגעת בשכנה, ואף אחת לא נוגעת ברגל." },
        { kind: "build", prompt: "בנו קסקרה לפי הצעדים: *בודד, זוג, בודד, זוג, בודד, זוג*, תמיד עם משבצת ריקה אחת ביניהם, ומתחילים על 1.", play: CASCARA, start: NONE, bpm: 80, want: [{ rule: "hit", cells: [0] }, { rule: "gaps", gaps: [2, 1, 2, 2, 1, 2, 2, 1, 3] }], why: "נשארו שתי משבצות ריקות בסוף. שם הדפוס נושם." },
        { kind: "build", prompt: "הנה מסלול של בודדים כל שלוש. *הפכו כל בודד לזוג*, בהקשה שאחריו.", play: "xx.x x.xx .xx. xx..", start: "x..x ..x. .x.. x...", bpm: 72, want: [{ rule: "same", as: "xx.x x.xx .xx. xx.." }], why: "אותה דרך, כפולה." },
      ],
    },
    {
      id: "slip",
      title: "צעד לא נכון",
      instructions: "הקישו על המקום, ובחרו מה קרה.",
      items: [
        { kind: "slip", prompt: "אוף־ביט לאורך כל התיבה.", play: "..x. ..x. x... ..x.", bpm: 96, want: [{ rule: "off" }], plant: "off", fix: "..x. ..x. ..x. ..x.", why: "היד ירדה יחד עם הרגל ב־3." },
        { kind: "slip", prompt: "מסלול של *זוגות בלבד*.", play: ".xx. xx.. .xxx .xx.", bpm: 72, want: [{ rule: "figures", sizes: [2] }], plant: "figures", fix: ".xx. xx.. .xx. .xx.", why: "אחד הזוגות התעבה לשלוש." },
        { kind: "slip", prompt: "קסקרה.", play: CASCARA, bpm: 80, want: [{ rule: "same", as: CASCARA }], plant: null, why: "הכול במקום." },
      ],
    },
    {
      id: "drum",
      title: "היד מסביב, הרגל ישר",
      instructions: "הקישו גם ברגל, אמיתית, על הרצפה. האפליקציה שומעת רק את היד.",
      items: [
        { kind: "drum", prompt: "אוף־ביט. השקט ארוך הפעם.", play: "..x. ..x. ..x. ..x.", bpm: 96, session: { bars: 10, lead: 2, silent: [4, 6, 7, 8] }, why: "הרבה נגנים נופלים כאן לפעמה בלי לשים לב." },
        { kind: "drum", prompt: "בודדים כל שלוש משבצות.", play: "x..x ..x. .x.. x...", bpm: 76, session: { bars: 8, lead: 2, silent: [4, 6, 7] }, why: "המרחקים נשארו שווים, והרגל לא זזה איתם." },
        { kind: "drum", prompt: "קסקרה. *לאט.*", play: CASCARA, bpm: 66, session: { bars: 8, lead: 3, silent: [5, 7] }, why: "תשע הקשות, וכולן במקום." },
        { kind: "drum", prompt: "שתי ידיים: ימין אוף־ביט, שמאל בקביט.", play: ["..x. ..x. ..x. ..x.", ".... x... .... x..."], bpm: 84, session: { bars: 8, lead: 3, silent: [5, 7] }, why: "שלוש שכבות, אם סופרים את הרגל." },
      ],
    },
    {
      id: "open",
      title: "מחברת",
      instructions: "בלי בדיקה.",
      items: [
        { kind: "open", prompt: "מסלול למנגינה שאתם מכירים.", steps: ["בחרו מנגינה שכולה על הפעמות.", "העבירו את כל הצלילים שלה חצי פעמה אחורה, אל ה״ו״ שלפני.", "החזירו רק שניים מהם לפעמה. אילו?", "נגנו את שלוש הגרסאות עם רגל יציבה."] },
      ],
    },
  ],
};
