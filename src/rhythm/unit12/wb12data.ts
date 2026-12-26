import type { RhWorkbook } from "../workbook/tasks";

const four3 = "x..x ..x. .x..";
const three3 = "x... x... x...";
const three4 = "x.. .x. ..x ...";
const four4 = "x.. x.. x.. x..";

export const RH12: RhWorkbook = {
  unit: 12,
  title: "ארבע מול שלוש",
  lede: "שתים־עשרה משבצות, שתי ידיים, משפט אחד.",
  exercises: [
    {
      id: "ear",
      title: "איזו התנגשות?",
      instructions: "ספרו כמה הקשות יש לכל יד עד שהן נפגשות.",
      items: [
        { kind: "which", prompt: "מה מול מה?", play: ["xxxx*3", "x x x"], pulse: false, bar: 3, bpm: 60, options: ["3 מול 2", "4 מול 3", "6 מול 3"], answer: 1, why: "ארבע למעלה, שלוש למטה, ומפגש אחד." },
        { kind: "which", prompt: "מה מול מה?", play: ["xx xx xx", "x x x"], pulse: false, bar: 3, bpm: 72, options: ["3 מול 2", "4 מול 3", "6 מול 3"], answer: 2, why: "כל הקשה של שמאל פוגשת את ימין. אין התנגשות, רק חלוקה." },
        { kind: "which", prompt: "מה מול מה?", play: ["xxx*2", "x x"], pulse: false, bar: 2, bpm: 52, options: ["3 מול 2", "4 מול 3", "6 מול 3"], answer: 0, why: "ארבעה רגעים בלבד. המשפט הקצר." },
        { kind: "which", prompt: "ארבע מול שלוש. *עם מי הרגל?*", play: "x.. xx. x.x x..", bar: 4, bpm: 72, options: ["עם השלוש", "עם הארבע"], answer: 1, why: "אפשר לספור ארבע פעמות בין ״אחת״ ל״אחת״." },
      ],
    },
    {
      id: "build",
      title: "לכתוב את השכבות",
      instructions: "שתים־עשרה משבצות.",
      items: [
        { kind: "build", prompt: "שלוש פעמות. כתבו לימין *ארבע הקשות שוות*.", play: [four3, three3], hand: 0, bar: 3, bpm: 60, start: ".... .... ....", want: [{ rule: "hit", cells: [0] }, { rule: "every", n: 3 }], why: "כל שלוש משבצות. בכל פעמה ההקשה זזה מקום אחד אחורה." },
        { kind: "build", prompt: "ארבע פעמות. כתבו לימין *שלוש הקשות שוות*.", play: [three4, four4], hand: 0, bar: 4, bpm: 76, start: "... ... ... ...", want: [{ rule: "hit", cells: [0] }, { rule: "every", n: 4 }], why: "יחד, אחרי, לפני." },
        { kind: "build", prompt: "כתבו ביד אחת את המקצב המשותף: *3, 1, 2, 2, 1, 3*.", play: "x..x x.x. xx..", bar: 3, bpm: 56, start: ".... .... ....", want: [{ rule: "hit", cells: [0] }, { rule: "gaps", gaps: [3, 1, 2, 2, 1, 3] }], why: "״מה, אתה כבר הולך?״ שש הברות, שש הקשות." },
      ],
    },
    {
      id: "spot",
      title: "קרוב לרגל, רחוק מהרגל",
      instructions: "הקישו על התשובות.",
      items: [
        { kind: "spot", prompt: "אילו מההקשות של ימין נופלות *רגע לפני* פעמה?", play: [four3, three3], bar: 3, bpm: 60, find: { cells: [3] }, why: "השנייה. היא על ה״אה״ של 1. השלישית באמצע, והרביעית רגע אחרי." },
        { kind: "spot", prompt: "כאן המקצב המשותף ביד אחת. אילו הקשות נופלות *על הפעמות*?", play: "x..x x.x. xx..", bar: 3, bpm: 56, find: { on: true }, why: "אלה שלוש ההקשות של השכבה הנמוכה. האחרות שייכות לארבע." },
        { kind: "spot", prompt: "הקשה כל שלוש שמיניות. אילו הקשות *פוגשות את הרגל*?", play: "x. .x .. x. | .x .. x. .x | .. x. .x ..", bpm: 104, find: { on: true }, why: "כל הקשה שנייה. בין לבין הן על ה״ו״." },
      ],
    },
    {
      id: "slip",
      title: "איבדנו את השוויון",
      instructions: "הקישו על המקום, ובחרו מה קרה.",
      items: [
        { kind: "slip", prompt: "ארבע הקשות שוות מעל שלוש פעמות.", play: ["x..x ..x. x...", three3], bar: 3, bpm: 60, want: [{ rule: "every", n: 3 }], plant: "every", fix: [four3, three3], why: "ההקשה הרביעית ויתרה, ונפלה עם הרגל." },
        { kind: "slip", prompt: "שלוש מעל ארבע. הידיים נפגשות *רק על 1*.", play: ["x.. .x. ... x..", four4], bar: 4, bpm: 76, want: [{ rule: "together", at: [0] }], plant: "together", fix: [three4, four4], why: "ההקשה השלישית צריכה להקדים את 4, ולא לחכות לה." },
        { kind: "slip", prompt: "המקצב המשותף, ביד אחת.", play: "x..x x.x. xx..", bar: 3, bpm: 56, want: [{ rule: "gaps", gaps: [3, 1, 2, 2, 1, 3] }], plant: null, why: "שש הקשות, והכול במקום." },
      ],
    },
    {
      id: "drum",
      title: "לנגן ארבע מול שלוש",
      instructions: "אמרו את המשפט בקול לפני שאתם מתחילים.",
      items: [
        { kind: "drum", prompt: "*יד אחת*, רגל על שלוש.", play: "x..x x.x. xx..", bar: 3, bpm: 56, session: { bars: 8, lead: 3, silent: [5, 7] }, why: "המשפט יושב. עכשיו אפשר לחלק אותו לשתי ידיים." },
        { kind: "drum", prompt: "*שתי ידיים*, רגל על שלוש.", play: ["xxxx*3", "x x x"], bar: 3, bpm: 60, session: { bars: 8, lead: 3, silent: [5, 7] }, why: "ארבע שוות מעל שלוש, וגם כשהרגל נעלמה." },
        { kind: "drum", prompt: "*הפוך*: שלוש מעל ארבע.", play: ["xxx*4", "x x x x"], bar: 4, bpm: 80, session: { bars: 8, lead: 3, silent: [5, 7] }, why: "יחד, אחרי, לפני. בלי לספור." },
      ],
    },
    {
      id: "open",
      title: "מחברת",
      instructions: "בלי בדיקה.",
      items: [
        { kind: "open", prompt: "משפט משלכם.", steps: ["חברו משפט בעברית בן שש הברות, שנופל על 3-1-2-2-1-3.", "נגנו אותו ביד אחת בזמן שאתם אומרים אותו.", "חלקו לשתי ידיים בלי להפסיק לומר.", "נגנו איתו שני אקורדים, אחד לכל תיבה."] },
      ],
    },
  ],
};
