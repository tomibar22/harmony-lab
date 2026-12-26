import type { RhWorkbook } from "../workbook/tasks";

const three = "x.x .x.";
const two = "x.. x..";

export const RH11: RhWorkbook = {
  unit: 11,
  title: "שלוש מול שתיים",
  lede: "קודם מקצב אחד, אחר כך שתי ידיים.",
  exercises: [
    {
      id: "ear",
      title: "מה מתנגש?",
      instructions: "ימין גבוהה, שמאל נמוכה. הקשיבו לכל אחת לבד, ואז לשתיהן.",
      items: [
        { kind: "which", prompt: "מה מנגנות הידיים?", play: ["xxx*2", "x x"], pulse: false, bar: 2, bpm: 56, options: ["ימין שלוש, שמאל שתיים", "ימין שתיים, שמאל שלוש", "שתיהן אותו דבר"], answer: 0, why: "הגבוה צפוף יותר, והנמוך נופל באמצע." },
        { kind: "which", prompt: "מה מנגנות הידיים?", play: ["x x", "xxx*2"], pulse: false, bar: 2, bpm: 56, options: ["ימין שלוש, שמאל שתיים", "ימין שתיים, שמאל שלוש", "שתיהן אותו דבר"], answer: 1, why: "אותו מקצב משותף, והתפקידים התחלפו." },
        { kind: "which", prompt: "מה מנגנות הידיים?", play: ["xxx xxx", "x x"], pulse: false, bar: 2, bpm: 56, options: ["שלוש מול שתיים", "שלוש בכל הקשה של שמאל", "ארבע מול שתיים"], answer: 1, why: "אין כאן התנגשות: בכל הקשה של שמאל נכנסות בדיוק שלוש של ימין." },
      ],
    },
    {
      id: "build",
      title: "על הרשת המשותפת",
      instructions: "שש משבצות. כולן שוות.",
      items: [
        { kind: "build", prompt: "שמאל כבר מנגנת שתיים. כתבו לימין *שלוש הקשות שוות*.", play: [three, two], hand: 0, bar: 2, bpm: 56, start: "... ...", want: [{ rule: "hit", cells: [0] }, { rule: "every", n: 2 }], why: "כל שתי משבצות. השלישית כבר בצד של הפעמה השנייה." },
        { kind: "build", prompt: "הפעם הרגל על השלוש, וימין מנגנת אותן. כתבו לשמאל *שתי הקשות שוות*.", play: ["x. x. x.", "x. .x .."], hand: 1, bar: 3, bpm: 84, start: ".. .. ..", want: [{ rule: "hit", cells: [0] }, { rule: "every", n: 3 }], why: "השנייה נופלת ב״ו״ של פעמה 2. הרגל לא תעזור לכם שם." },
        { kind: "build", prompt: "כתבו ביד אחת *את כל הרגעים* שבהם משהו נשמע בשלוש מול שתיים.", play: "x.x xx.", bar: 2, bpm: 56, start: "... ...", want: [{ rule: "gaps", gaps: [2, 1, 1, 2] }, { rule: "hit", cells: [0] }], why: "ארוך, קצר, קצר, ארוך. ״תה עם נענע״." },
      ],
    },
    {
      id: "spot",
      title: "מי פוגש את מי?",
      instructions: "הקישו על התשובות.",
      items: [
        { kind: "spot", prompt: "אילו הקשות של ימין *פוגשות* את שמאל?", play: [`${three} | ${three}`, `${two} | ${two}`], bar: 2, bpm: 56, find: { meets: "left" }, why: "רק תחילת כל סיבוב." },
        { kind: "spot", prompt: "כאן הרגל על שלוש, ושמאל מנגנת שתיים. אילו הקשות של *ימין* נופלות בדיוק בין הפעמות?", play: ["x. xx .x", "x. .x .."], bar: 3, bpm: 80, find: { off: true }, why: "הראשונה מהן היא גם המקום שבו שמאל מצטרפת." },
      ],
    },
    {
      id: "hemiola",
      title: "למצוא המיולה",
      instructions: "ספרו שלוש, עד שזה מפסיק לעבוד.",
      items: [
        { kind: "tap", prompt: "הקישו על *כל המקומות שבהם הבס מתחלף* בשתי התיבות האחרונות שלפני הסוף.", sig: -1, meter: [3, 4], s: "q A4 C5 F5 | E5 D5 C5 | Bb4 D5 C5 | A4 Bb4 G4 | h. F4", b: "h. F2+C3 | A2+C3 | h Bb2+D3 q F3+A3~ | F3+A3 h C3+E3 | h. F2+C3", find: { cols: [6, 8, 10] }, bpm: 120, why: "כל שני רבעים. שלוש הרמוניות על פני שתי תיבות." },
        { kind: "quiz", prompt: "איך מתקבצות כאן שש השמיניות של כל תיבה?", music: { sig: 0, meter: [3, 4], s: "e C5 D5 E5 F5 E5 D5 | C5 B4 A4 B4 C5 D5 | h. E5", b: "q. A2+E3 A2+E3 | F2+C3 G2+D3 | h. A2+E3", bpm: 104 }, options: ["3+3", "2+2+2", "4+2"], answer: 0, why: "כתוב 3/4, והבס מנגן שתי פעמות של שלוש שמיניות. נשמע כמו 6/8." },
      ],
    },
    {
      id: "slip",
      title: "יד שהתיישרה",
      instructions: "הטעות השכיחה: יד אחת מוותרת והולכת עם השנייה.",
      items: [
        { kind: "slip", prompt: "ימין אמורה לנגן שלוש *שוות*.", play: ["x.x x..", two], bar: 2, bpm: 56, want: [{ rule: "every", n: 2 }], plant: "every", fix: [three, two], why: "ההקשה השלישית נמשכה אל שמאל, ונפלה יחד איתה." },
        { kind: "slip", prompt: "הידיים אמורות להיפגש *רק על ״אחת״*.", play: ["x. x. x.", "x. x. .."], bar: 3, bpm: 84, want: [{ rule: "together", at: [0] }], plant: "together", fix: ["x. x. x.", "x. .x .."], why: "שמאל הקדימה, והצטרפה לפעמה 2 במקום לחכות ל״ו״." },
        { kind: "slip", prompt: "שלוש שוות מול שתיים.", play: [three, two], bar: 2, bpm: 56, want: [{ rule: "every", n: 2 }, { rule: "together", at: [0] }], plant: null, why: "הכול במקום." },
      ],
    },
    {
      id: "drum",
      title: "לנגן שלוש מול שתיים",
      instructions: "בשתי ידיים: שמאל על F או על הצד השמאלי, ימין על J או על הצד הימני.",
      items: [
        { kind: "drum", prompt: "קודם *יד אחת*: תה עם נענע.", play: "x.x xx.", bar: 2, bpm: 64, session: { bars: 10, lead: 3, silent: [6, 8, 9] }, why: "זה כל הפולי־ריתמוס, ביד אחת." },
        { kind: "drum", prompt: "*שתי ידיים*, הרגל על השתיים.", play: ["xxx*2", "x x"], bar: 2, bpm: 60, session: { bars: 10, lead: 4, silent: [6, 8, 9] }, why: "השלוש נשארו שוות גם כששמאל נכנסה ביניהן." },
        { kind: "drum", prompt: "אותו דבר, *והרגל על השלוש*.", play: ["x x x", "xx*3"], bar: 3, bpm: 88, session: { bars: 10, lead: 4, silent: [6, 8, 9] }, why: "אותן תנועות, ותחושה הפוכה. אתם שולטים בשתיהן." },
      ],
    },
    {
      id: "open",
      title: "מחברת",
      instructions: "בלי בדיקה.",
      items: [
        { kind: "open", prompt: "שלוש מול שתיים בצלילים.", steps: ["שמאל: שני צלילי בס בכל תיבה של 3/4. ימין: שלושה רבעים.", "נגנו את זה על Am7 ואז על D7, ארבע תיבות כל אחד.", "תנו לימין מנגינה, ואל תאבדו את השוויון.", "החליפו תפקידים: שלוש בבס, שתיים במנגינה."] },
      ],
    },
  ],
};
