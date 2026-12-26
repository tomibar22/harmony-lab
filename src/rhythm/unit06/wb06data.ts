import type { RhWorkbook } from "../workbook/tasks";

const PAIRS = ["1־אי", "אי־ו", "ו־אה", "אה־1"];
const row = (b: string) => Array.from({ length: 4 }, () => b).join(" ");

export const RH06: RhWorkbook = {
  unit: 6,
  title: "ארבעה מקומות בכל פעמה",
  lede: "לומר בקול, לשמוע, ואז לנגן.",
  exercises: [
    {
      id: "ear",
      title: "איזה צמד?",
      instructions: "אותו צמד חוזר בכל פעמה. הקישו עם הרגל, ואמרו איפה הוא יושב.",
      items: [
        { kind: "which", prompt: "איפה הצמד?", play: row(".xx."), beats: ["xx..", ".xx.", "..xx", "x..x"].map((x) => ({ play: row(x), bpm: 72 })), bpm: 72, options: PAIRS, answer: 1, why: "שתי הקשות באמצע, ואף אחת לא עם הרגל." },
        { kind: "which", prompt: "איפה הצמד?", play: row("x..x"), beats: ["xx..", ".xx.", "..xx", "x..x"].map((x) => ({ play: row(x), bpm: 72 })), bpm: 72, options: PAIRS, answer: 3, why: "ההקשה השנייה נוחתת עם הרגל." },
        { kind: "which", prompt: "איפה הצמד?", play: row("..xx"), beats: ["xx..", ".xx.", "..xx", "x..x"].map((x) => ({ play: row(x), bpm: 72 })), bpm: 72, options: PAIRS, answer: 2, why: "המחצית השנייה של הפעמה, והרגל אחריה לבד." },
        { kind: "which", prompt: "איפה הצמד?", play: row("xx.."), beats: ["xx..", ".xx.", "..xx", "x..x"].map((x) => ({ play: row(x), bpm: 72 })), bpm: 72, options: PAIRS, answer: 0, why: "ההקשה הראשונה עם הרגל, והשנייה מיד אחריה." },
      ],
    },
    {
      id: "spot",
      title: "למצוא מקום",
      instructions: "אמרו את הדפוס בקול לפני שאתם מקישים על התשובות.",
      items: [
        { kind: "spot", prompt: "סמנו את כל ה*״אה״*.", play: "x.xx .x.x xx.. ..xx", bpm: 66, find: { cells: [3, 7, 15] }, why: "המשבצת האחרונה בכל פעמה. בפעמה השלישית היא ריקה." },
        { kind: "spot", prompt: "סמנו את כל ה*״אי״*.", play: ".xx. x..x xx.x .x..", bpm: 66, find: { cells: [1, 9, 13] }, why: "המשבצת השנייה בכל פעמה." },
        { kind: "spot", prompt: "סמנו את כל ההקשות ששייכות ל*דמות של שלוש*.", play: "xxx. .xx. x... xxx.", bpm: 66, find: { size: 3 }, why: "שתי דמויות כאלה, ושתיהן יוצאות מפעמה." },
      ],
    },
    {
      id: "build",
      title: "לכתוב לפי תיאור",
      instructions: "הקישו על המשבצות.",
      items: [
        { kind: "build", prompt: "בכל פעמה *ו־אה*, ושום דבר על הרגל.", play: row("..xx"), start: row("...."), bpm: 72, want: [{ rule: "hit", cells: [2, 3, 6, 7, 10, 11, 14, 15] }, { rule: "count", n: 8 }], why: "המחצית השנייה של כל פעמה. נסו לנגן את זה עם רגל יציבה." },
        { kind: "build", prompt: "שתי דמויות של *שלוש* הקשות. האחת *נוחתת* על 1, והשנייה *נוחתת* על 3.", play: "x... ..xx x... ..xx", start: row("...."), bpm: 72, want: [{ rule: "figures", sizes: [3] }, { rule: "hit", cells: [0, 8] }, { rule: "quiet", cells: [1, 9] }, { rule: "count", n: 6 }], why: "ו־אה־1, ו־אה־3. שתי הקשות מכינות, ואחת מגיעה." },
        { kind: "build", prompt: "הקשיבו וכתבו.", play: "x..x .x.. x..x ..x.", hear: true, start: row("...."), bpm: 66, want: [{ rule: "same", as: "x..x .x.. x..x ..x." }], why: "1־אה, אי, 3־אה, ו. בכל מקום הקשה אחת לכל היותר." },
        { kind: "build", prompt: "הצמד הולך *אחורה*: בפעמה 1 הוא *ו־אה*, בפעמה 2 *אי־ו*, ובפעמה 3 *1־אי*. פעמה 4 ריקה.", play: "..xx .xx. xx.. ....", start: row("...."), bpm: 66, want: [{ rule: "same", as: "..xx .xx. xx.. ...." }], why: "בכל פעמה מקום אחד מוקדם יותר. הצמדים מתקרבים זה לזה." },
      ],
    },
    {
      id: "slip",
      title: "מי זז?",
      instructions: "הקישו על מה שהשתבש, ובחרו מה קרה.",
      items: [
        { kind: "slip", prompt: "אותה דמות אמורה לחזור *בכל פעמה*.", play: "..xx ..xx .xx. ..xx", bpm: 66, want: [{ rule: "repeat", n: 4 }], plant: "repeat", fix: row("..xx"), why: "בפעמה השלישית הצמד הקדים מקום אחד." },
        { kind: "slip", prompt: "הדפוס אמור *לעקוף את הרגל* לגמרי.", play: ".x.x .x.x x..x .x.x", bpm: 66, want: [{ rule: "off" }], plant: "off", fix: row(".x.x"), why: "ה״אי״ של פעמה 3 נמשך אל הרגל. זה הפספוס השכיח ביותר במקום הזה." },
        { kind: "slip", prompt: "הכול אמור להיות *בצמדים*.", play: "xx.. .xx. ..xx .xx.", bpm: 66, want: [{ rule: "figures", sizes: [2] }], plant: null, why: "ארבעה צמדים, בשלושה מקומות שונים. הכול במקום." },
      ],
    },
    {
      id: "drum",
      title: "לנגן את המקומות",
      instructions: "אמרו ״אחת־אי־ו־אה״ בקול כל הזמן, גם בשקט.",
      items: [
        { kind: "drum", prompt: "*אה־1* בכל פעמה. הצמד שנוחת.", play: row("x..x"), bpm: 66, session: { bars: 6, lead: 2, silent: [3, 5] }, why: "״אה״ לא התעכב, והפעמה נשארה במקום." },
        { kind: "drum", prompt: "*אי־ו* בכל פעמה. אף הקשה עם הרגל.", play: row(".xx."), bpm: 60, session: { bars: 6, lead: 2, silent: [3, 5] }, why: "כאן רוב האנשים מחליקים אל הפעמה. אתם לא." },
        { kind: "drum", prompt: "הצמד ההולך.", play: "xx.. .xx. ..xx ...x", bpm: 60, session: { bars: 8, lead: 2, silent: [4, 6, 7] }, why: "ארבעה מקומות בתיבה אחת, וגם לבד." },
      ],
    },
    {
      id: "open",
      title: "מחברת",
      instructions: "בלי בדיקה.",
      items: [
        { kind: "open", prompt: "דמות אחת, חמש דקות.", steps: ["בחרו דמות של שתיים או שלוש הקשות.", "נגנו אותה על צליל אחד, בכל אחד מארבעת המקומות, ארבע תיבות בכל מקום.", "עכשיו עברו ממקום למקום בלי לעצור.", "תנו לה צלילים. באיזה מקום היא הכי שלכם?"] },
      ],
    },
  ],
};
