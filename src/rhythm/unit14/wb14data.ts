import type { RhWorkbook } from "../workbook/tasks";

const half = "..x. ..x. ..x. ..x.";
const near = ".x.. .x.. .x.. .x..";
const home = "x... x... x... x...";
const three = "x..x ..x. .x.. x..x";

export const RH14: RhWorkbook = {
  unit: 14,
  title: "להדק ולשחרר",
  lede: "לשמוע לאן המתח הולך, ולהוביל אותו.",
  exercises: [
    {
      id: "ear",
      title: "לאן זה הולך?",
      instructions: "שתי תיבות. הקשיבו למעבר ביניהן, מול הרגל.",
      items: [
        { kind: "which", prompt: "מה קורה בתיבה השנייה?", play: `${near} | ${home}`, bpm: 84, options: ["נוחתים על הרגל", "מתקרבים לרגל בלי לנחות", "מתחיל קיבוץ"], answer: 0, why: "ארבע הקשות יחד עם הרגל. המתח נגמר." },
        { kind: "which", prompt: "מה קורה בתיבה השנייה?", play: `${half} | ${near}`, bpm: 84, options: ["נוחתים על הרגל", "מתקרבים לרגל בלי לנחות", "מתחיל קיבוץ"], answer: 1, why: "מאמצע הפעמה אל רגע אחרי הרגל. המתח התהדק." },
        { kind: "which", prompt: "מה קורה בתיבה השנייה?", play: `${home} | ${three}`, bpm: 84, options: ["נוחתים על הרגל", "מתקרבים לרגל בלי לנחות", "מתחיל קיבוץ"], answer: 2, why: "המרחקים התקצרו מארבע לשלוש, וההקשות נודדות." },
        { kind: "which", prompt: "ארבע תיבות. מה המהלך?", play: `${home} | ${half} | ${near} | ${home}`, bpm: 92, options: ["עולה ונפתר", "יורד לאורך כל הדרך", "נשאר פתוח בסוף"], answer: 0, why: "ביחד, באמצע, צמוד, ונחיתה." },
      ],
    },
    {
      id: "build",
      title: "לכווץ, להרחיב, לקצר",
      instructions: "הקישו על המשבצות.",
      items: [
        { kind: "build", prompt: "*כווצו* את הדפוס פי שניים, ונגנו אותו *פעמיים* באותו זמן.", from: { play: "x... ..x. .... x...", bpm: 84 }, play: "x..x ..x. x..x ..x.", bpm: 84, start: ".... .... .... ....", want: [{ rule: "hit", cells: [0, 3, 6, 8, 11, 14] }, { rule: "count", n: 6 }], why: "6-6-4 הפך ל־3-3-2. הטרסיו הסתתר שם מההתחלה." },
        { kind: "build", prompt: "*הרחיבו* את הדפוס פי שניים, כך שימלא תיבה שלמה.", from: { play: "x.xx x...", bar: 2, bpm: 84 }, play: "x... x.x. x... ....", bpm: 84, start: ".... .... .... ....", want: [{ rule: "hit", cells: [0, 4, 6, 8] }, { rule: "count", n: 4 }], why: "כל מרחק הוכפל: 2, 1, 1 הפכו ל־4, 2, 2." },
        { kind: "build", prompt: "כתבו תיבה שבה המרחקים *מתקצרים*: 4, 4, 3, 2, 2, 1.", play: "x... x... x..x .x.x", bpm: 84, start: "x... .... .... ....", want: [{ rule: "hit", cells: [0] }, { rule: "gaps", gaps: [4, 4, 3, 2, 2, 1] }], why: "הרגל קבועה, וההקשות נערמות לקראת הסוף." },
        { kind: "build", prompt: "תיבת המתח כתובה. כתבו אחריה *פתרון*: ארבע הקשות, כולן על הרגל.", play: `${near} | ${home}`, bpm: 84, start: `${near} | .... .... .... ....`, lock: Array.from({ length: 16 }, (_, i) => i), want: [{ rule: "hit", cells: [16, 20, 24, 28] }, { rule: "count", n: 8 }], why: "המרחק הראשון קצר יותר מכל האחרים. שם נשמעת הנחיתה." },
      ],
    },
    {
      id: "spot",
      title: "איפה המתח?",
      instructions: "הקישו על ההקשות.",
      items: [
        { kind: "spot", prompt: "סמנו את ההקשות ש*מתנגשות* עם הרגל.", play: "x... x... ..x. ..x. | .x.. .x.. x... x...", bpm: 80, find: { off: true }, why: "ארבע באמצע. לפניהן הסכמה, ואחריהן פתרון." },
        { kind: "spot", prompt: "כאן יש קיבוץ של שלוש. סמנו את ההקשות ש*פוגשות* את הרגל.", play: `${three} | x... x... x... x...`, bpm: 80, find: { on: true }, why: "שתיים בתיבה הראשונה, וכולן בשנייה." },
      ],
    },
    {
      id: "slip",
      title: "קו שנשבר",
      instructions: "מתח טוב הוא עקבי.",
      items: [
        { kind: "slip", prompt: "המרחקים אמורים *להתקצר*: 4, 4, 3, 2, 2, 1.", play: "x... x... x.x. .x.x", bpm: 84, want: [{ rule: "gaps", gaps: [4, 4, 3, 2, 2, 1] }], plant: "gaps", fix: "x... x... x..x .x.x", why: "אחרי ארבע בא 2 ואז 3. הקו חזר אחורה." },
        { kind: "slip", prompt: "כל התיבה *צמודה לרגל*, רגע אחריה.", play: ".x.. .x.. x... .x..", bpm: 80, want: [{ rule: "off" }], plant: "off", fix: near, why: "בפעמה 3 ההקשה נחתה, והמתח נעלם לפני הזמן." },
        { kind: "slip", prompt: "קיבוץ של שלוש, לאורך כל התיבה.", play: three, bpm: 80, want: [{ rule: "every", n: 3 }], plant: null, why: "עקבי עד הסוף." },
      ],
    },
    {
      id: "drum",
      title: "לנגן את הקו",
      instructions: "הקפידו על ההבדל בין המדרגות. הן קרובות.",
      items: [
        { kind: "drum", prompt: "*ארבע מדרגות*: ביחד, באמצע, צמוד, ביחד.", play: `${home} | ${half} | ${near} | ${home}`, bpm: 80, session: { bars: 12, lead: 4, silent: [7, 11] }, why: "כל מדרגה במקומה, והנחיתה נקייה." },
        { kind: "drum", prompt: "*מתקצר*, ואז נוחתים ב״אחת״ של הסיבוב הבא.", play: "x... .... x... .... | x... x... x.x. xxxx", bpm: 76, session: { bars: 8, lead: 2, silent: [5, 7] }, why: "הצטופפתם בלי להאיץ. זה החלק הקשה." },
        { kind: "drum", prompt: "*3 מול 2*, בינוני ואז צפוף. שתי ידיים.", play: ["x. x. x. | x.x. x.x. x.x.", "x. .x .. | x..x ..x. .x.."], bar: 3, bpm: 66, session: { bars: 8, lead: 4, silent: [6, 7] }, why: "אותו יחס בשני גדלים, והרגל לא נבהלה." },
      ],
    },
    {
      id: "open",
      title: "מחברת",
      instructions: "בלי בדיקה.",
      items: [
        { kind: "open", prompt: "שמונה תיבות, קו אחד.", steps: ["בחרו שני אקורדים, ותנו ליד שמאל להחזיק אותם על הפעמות.", "ציירו קו מתח לשמונה תיבות, עם שיא בתיבה 7.", "אלתרו לפי הקו, רק עם שלושה צלילים.", "הקליטו, ובדקו אם מי ששומע מרגיש את הנחיתה."] },
      ],
    },
  ],
};
