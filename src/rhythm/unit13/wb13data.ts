import type { RhWorkbook } from "../workbook/tasks";

const KINDS = ["קיבוץ", "הזזה", "הסכמה"];
const feet = "x... x... x... x...";

export const RH13: RhWorkbook = {
  unit: 13,
  title: "קיבוץ והזזה",
  lede: "לשמוע, לקרוא בשם, ולהחזיק.",
  exercises: [
    {
      id: "ear",
      title: "איזו משפחה?",
      instructions: "הקשיבו אם הידיים נפגשות. אף פעם? מדי פעם? תמיד?",
      items: [
        { kind: "which", prompt: "קיבוץ, הזזה או הסכמה?", play: ["...x ...x ...x ...x", feet], pulse: false, bpm: 80, options: KINDS, answer: 1, why: "אותו מרחק, וימין תמיד רגע לפני שמאל. הן לא נפגשות." },
        { kind: "which", prompt: "קיבוץ, הזזה או הסכמה?", play: ["x..x ..x. .x..", "x... x... x..."], pulse: false, bar: 3, bpm: 72, options: KINDS, answer: 0, why: "ארבע מול שלוש. מפגש אחד בסיבוב." },
        { kind: "which", prompt: "קיבוץ, הזזה או הסכמה?", play: ["x.x. x.x. x.x. x.x.", feet], pulse: false, bpm: 80, options: KINDS, answer: 2, why: "ימין מהירה פי שניים, וכל הקשה של שמאל פוגשת אותה." },
        { kind: "which", prompt: "קיבוץ, הזזה או הסכמה?", play: ["..x. ..x. ..x. ..x.", feet], pulse: false, bpm: 92, options: KINDS, answer: 1, why: "אוף־ביט. הזזה של חצי פעמה." },
      ],
    },
    {
      id: "name",
      title: "לקרוא בשם",
      instructions: "הסימון הקצר. G לקיבוץ, D להזזה. סופרים בשש־עשריות.",
      items: [
        { kind: "ask", prompt: "מה הסימון?", beat: { play: [".x.. .x.. .x.. .x..", feet], pulse: false, bpm: 72 }, options: ["⁦D4+1⁩", "⁦D4+3⁩", "⁦G4/1⁩"], answer: 0, why: "שתי שכבות של ארבע, וימין מאחרת באחת." },
        { kind: "ask", prompt: "מה הסימון? הפעם סופרים ב*שמיניות*.", beat: { play: ["x.x .x.", "x.. x.."], pulse: false, bar: 2, unit: "q.", bpm: 80 }, options: ["⁦G3/2⁩", "⁦D3+2⁩", "⁦G6/2⁩"], answer: 0, why: "אחת כל שלוש, אחת כל שתיים." },
        { kind: "ask", prompt: "מה הסימון?", beat: { play: ["x... .x.. ..x. ...x", feet], pulse: false, bpm: 72 }, options: ["⁦G5/4⁩", "⁦D5+4⁩", "⁦G4/3⁩"], answer: 0, why: "ימין כל חמש. בתיבה אחת הן עוד לא הספיקו להיפגש שוב: זה ייקח חמש פעמות." },
      ],
    },
    {
      id: "build",
      title: "לבנות התנגשות",
      instructions: "שמאל קבועה. אתם כותבים את ימין.",
      items: [
        { kind: "build", prompt: "צרו *הזזה*: שכבה של ארבע שמאחרת *בשלוש* משבצות.", play: ["...x ...x ...x ...x", feet], hand: 0, pulse: false, bpm: 76, start: ".... .... .... ....", want: [{ rule: "every", n: 4 }, { rule: "hit", cells: [3] }], why: "איחור של שלוש נשמע כמו הקדמה של אחת." },
        { kind: "build", prompt: "צרו *קיבוץ* של *שלוש* מול שמאל, ומתחילים יחד. שלוש פעמות.", play: ["x..x ..x. .x..", "x... x... x..."], hand: 0, pulse: false, bar: 3, bpm: 72, start: ".... .... ....", want: [{ rule: "every", n: 3 }, { rule: "hit", cells: [0] }], why: "ארבע הקשות, ורק הראשונה פוגשת את שמאל." },
        { kind: "build", prompt: "עכשיו *פתרו* את ההתנגשות: שנו כמה שצריך כדי שימין תסכים עם שמאל בכל פעמה, בלי הקשות נוספות.", play: [feet, feet], hand: 0, pulse: false, bpm: 76, start: ".x.. .x.. .x.. .x..", want: [{ rule: "on" }, { rule: "count", n: 4 }], why: "כל ארבע ההקשות הקדימו באחת, והמתח נעלם." },
      ],
    },
    {
      id: "spot",
      title: "מפגשים",
      instructions: "הקישו על התשובות.",
      items: [
        { kind: "spot", prompt: "ימין כל שלוש, שמאל כל ארבע. אילו הקשות של ימין *פוגשות* את שמאל?", play: ["x..x ..x. .x.. x..x ..x. .x..", "x... x... x... x... x... x..."], pulse: false, bar: 3, bpm: 76, find: { meets: "left" }, why: "פעם בשתים־עשרה משבצות." },
        { kind: "spot", prompt: "ההתנגשות כאן *מתחילה באמצע*. סמנו את ההקשות שכבר לא נופלות עם שמאל.", play: ["x... x... .x.. .x..", feet], pulse: false, bpm: 76, find: { misses: "left" }, why: "שתי פעמות של הסכמה, ואז הזזה של אחת." },
      ],
    },
    {
      id: "slip",
      title: "התנגשות שהתבלבלה",
      instructions: "גם להתנגשות יש חוקים.",
      items: [
        { kind: "slip", prompt: "הזזה עקבית: הידיים *לא אמורות להיפגש*.", play: ["..x. ..x. x... ..x.", feet], pulse: false, bpm: 80, want: [{ rule: "together", at: [] }], plant: "together", fix: ["..x. ..x. ..x. ..x.", feet], why: "בפעמה השלישית ימין נפלה עם שמאל, והמתח נקטע." },
        { kind: "slip", prompt: "ימין אמורה להישאר *כל שלוש*.", play: ["x..x ...x .x..", "x... x... x..."], pulse: false, bar: 3, bpm: 72, want: [{ rule: "every", n: 3 }], plant: "every", fix: ["x..x ..x. .x..", "x... x... x..."], why: "ההקשה השלישית איחרה באחת, והקבוצות כבר לא שוות." },
        { kind: "slip", prompt: "הזזה של אחת, לאורך כל התיבה.", play: [".x.. .x.. .x.. .x..", feet], pulse: false, bpm: 72, want: [{ rule: "together", at: [] }, { rule: "every", n: 4 }], plant: null, why: "עקבית לגמרי. בדיוק מה שהתבקש." },
      ],
    },
    {
      id: "drum",
      title: "להחזיק את הצד שלכם",
      instructions: "ההתנגשות קיימת רק אם שתי הידיים עקשניות.",
      items: [
        { kind: "drum", prompt: "*הזזה*: ימין רגע לפני שמאל, בכל פעמה.", play: ["...x ...x ...x ...x", feet], pulse: false, bpm: 72, session: { bars: 8, lead: 3, silent: [5, 7] }, why: "אף יד לא נמשכה לשנייה." },
        { kind: "drum", prompt: "*קיבוץ*: שתיים מול שלוש, בשמיניות.", play: ["x.x .x.", "x.. x.."], pulse: false, bar: 2, unit: "q.", bpm: 76, session: { bars: 10, lead: 4, silent: [6, 8, 9] }, why: "המיולה חיה, ביד מול יד." },
        { kind: "drum", prompt: "*עקיפה*: שלוש, שלוש, ואז שתיים, שתיים, שתיים. הרגל ממשיכה.", play: "x.. x.. | x.. x.. | x.x .x. | x.x .x.", bar: 2, unit: "q.", bpm: 80, session: { bars: 12, lead: 4, silent: [6, 7, 10, 11] }, why: "המעבר היה חד, והרגל לא התבלבלה ממנו." },
      ],
    },
    {
      id: "open",
      title: "מחברת",
      instructions: "בלי בדיקה.",
      items: [
        { kind: "open", prompt: "ציד התנגשויות.", steps: ["בחרו שלוש הקלטות: אחת קלאסית, אחת ג׳אז ואחת פופ.", "מצאו בכל אחת רגע שבו הרגל והמנגינה לא מסכימות.", "כתבו: קיבוץ או הזזה? מי מחזיק כל שכבה?", "כמה זמן זה נמשך, ומה פותר את זה?"] },
      ],
    },
  ],
};
