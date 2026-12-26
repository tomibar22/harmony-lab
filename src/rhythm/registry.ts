import { ComponentType, lazy } from "react";

/** The sixth book of the hub: rhythm and meter. It has its own units and
 *  addresses (#/rhythm/01), so nothing here touches the other five. */
export type RhUnitMeta = {
  id: string;
  num: number;
  part: number;
  title: string;
  blurb: string;
  ready: boolean;
  component?: ComponentType;
  workbook?: ComponentType;
};

export const RH_PARTS: { num: number; title: string; desc: string }[] = [
  { num: 1, title: "חלק ראשון · משקל", desc: "מאיפה באה הפעמה החזקה, ומה קורה מעבר לתיבה אחת." },
  { num: 2, title: "חלק שני · אוצר מילים", desc: "דפוסים שאפשר להקיש ביד: קלאבה, פעמון, ומה עושים איתם." },
  { num: 3, title: "חלק שלישי · שכבות מתנגשות", desc: "שתי פעימות בבת אחת, מהמיולה ועד חמש מול ארבע." },
  { num: 4, title: "חלק רביעי · לאלתר ולהחזיק זמן", desc: "מסעות ארוכים מעל הפעמה, והדרך חזרה הביתה." },
];

export const RH_UNITS: RhUnitMeta[] = [
  {
    id: "01", num: 1, part: 1, ready: true,
    title: "פעמה, חלוקה וקיבוץ",
    blurb: "שלוש שכבות של זמן, ואיך הן הופכות למשקל.",
    component: lazy(() => import("./unit01/Unit01").then((m) => ({ default: m.Unit01 }))),
    workbook: lazy(() => import("./unit01/Workbook01").then((m) => ({ default: m.Workbook01 }))),
  },
  {
    id: "02", num: 2, part: 1, ready: true,
    title: "מה הופך צליל לחזק",
    blurb: "אורך, גובה, צפיפות והרמוניה: כך האוזן בוחרת איפה מתחילים לספור.",
    component: lazy(() => import("./unit02/Unit02").then((m) => ({ default: m.Unit02 }))),
    workbook: lazy(() => import("./unit02/Workbook02").then((m) => ({ default: m.Workbook02 }))),
  },
  {
    id: "03", num: 3, part: 1, ready: true,
    title: "המשקל הכתוב והמשקל שנשמע",
    blurb: "לפעמים קו התיבה במקום אחד, והאוזן במקום אחר.",
    component: lazy(() => import("./unit03/Unit03").then((m) => ({ default: m.Unit03 }))),
    workbook: lazy(() => import("./unit03/Workbook03").then((m) => ({ default: m.Workbook03 }))),
  },
  {
    id: "04", num: 4, part: 1, ready: true,
    title: "תיבות של תיבות",
    blurb: "גם לתיבות יש חזק וחלש. לספור ארבע תיבות כמו ארבע פעמות.",
    component: lazy(() => import("./unit04/Unit04").then((m) => ({ default: m.Unit04 }))),
    workbook: lazy(() => import("./unit04/Workbook04").then((m) => ({ default: m.Workbook04 }))),
  },
  {
    id: "05", num: 5, part: 1, ready: true,
    title: "משפטים שמתארכים",
    blurb: "איך ארבע תיבות נמתחות לחמש, לשש ולשבע.",
    component: lazy(() => import("./unit05/Unit05").then((m) => ({ default: m.Unit05 }))),
    workbook: lazy(() => import("./unit05/Workbook05").then((m) => ({ default: m.Workbook05 }))),
  },
  {
    id: "06", num: 6, part: 2, ready: true,
    title: "ארבעה מקומות בכל פעמה",
    blurb: "אותה דמות קטנה, בארבעה מקומות. בכל אחד היא נשמעת אחרת.",
    component: lazy(() => import("./unit06/Unit06").then((m) => ({ default: m.Unit06 }))),
    workbook: lazy(() => import("./unit06/Workbook06").then((m) => ({ default: m.Workbook06 }))),
  },
  {
    id: "07", num: 7, part: 2, ready: true,
    title: "קלאבה",
    blurb: "חמש הקשות שמחזיקות להקה שלמה, ומה קורה כשאחת מהן זזה.",
    component: lazy(() => import("./unit07/Unit07").then((m) => ({ default: m.Unit07 }))),
    workbook: lazy(() => import("./unit07/Workbook07").then((m) => ({ default: m.Workbook07 }))),
  },
  {
    id: "08", num: 8, part: 2, ready: true,
    title: "בין הפעמות",
    blurb: "בודדים וזוגות, אוף־ביט ובקביט, ומסלולים שעוקפים את הפעמה.",
    component: lazy(() => import("./unit08/Unit08").then((m) => ({ default: m.Unit08 }))),
    workbook: lazy(() => import("./unit08/Workbook08").then((m) => ({ default: m.Workbook08 }))),
  },
  {
    id: "09", num: 9, part: 2, ready: true,
    title: "בשלוש: הפעמון",
    blurb: "דפוס אחד של שבע הקשות, וארבע פעימות שונות שמתאימות לו.",
    component: lazy(() => import("./unit09/Unit09").then((m) => ({ default: m.Unit09 }))),
    workbook: lazy(() => import("./unit09/Workbook09").then((m) => ({ default: m.Workbook09 }))),
  },
  {
    id: "10", num: 10, part: 2, ready: true,
    title: "לגוון דפוס",
    blurb: "אחת־עשרה פעולות קטנות שהופכות תיבה אחת לסולו.",
    component: lazy(() => import("./unit10/Unit10").then((m) => ({ default: m.Unit10 }))),
    workbook: lazy(() => import("./unit10/Workbook10").then((m) => ({ default: m.Workbook10 }))),
  },
  {
    id: "11", num: 11, part: 3, ready: true,
    title: "שלוש מול שתיים",
    blurb: "ההתנגשות הראשונה: יד מול יד, והמיולה בתוך יצירה.",
    component: lazy(() => import("./unit11/Unit11").then((m) => ({ default: m.Unit11 }))),
    workbook: lazy(() => import("./unit11/Workbook11").then((m) => ({ default: m.Workbook11 }))),
  },
  {
    id: "12", num: 12, part: 3, ready: true,
    title: "ארבע מול שלוש",
    blurb: "לשמוע שתי פעימות בבת אחת, ולעבור ביניהן.",
    component: lazy(() => import("./unit12/Unit12").then((m) => ({ default: m.Unit12 }))),
    workbook: lazy(() => import("./unit12/Workbook12").then((m) => ({ default: m.Workbook12 }))),
  },
  {
    id: "13", num: 13, part: 3, ready: true,
    title: "קיבוץ והזזה",
    blurb: "שתי הדרכים שבהן שכבות מתנגשות, ואיך קוראים להן בשם.",
    component: lazy(() => import("./unit13/Unit13").then((m) => ({ default: m.Unit13 }))),
    workbook: lazy(() => import("./unit13/Workbook13").then((m) => ({ default: m.Workbook13 }))),
  },
  {
    id: "14", num: 14, part: 3, ready: true,
    title: "להדק ולשחרר",
    blurb: "מתח של קצב: איך מתחילים רפוי, מתהדקים ונפתרים.",
    component: lazy(() => import("./unit14/Unit14").then((m) => ({ default: m.Unit14 }))),
    workbook: lazy(() => import("./unit14/Workbook14").then((m) => ({ default: m.Workbook14 }))),
  },
  {
    id: "15", num: 15, part: 3, ready: true,
    title: "חמש, ומשקלים לא שווים",
    blurb: "חמש מול ארבע, ופעמות באורכים של שתיים ושלוש.",
    component: lazy(() => import("./unit15/Unit15").then((m) => ({ default: m.Unit15 }))),
    workbook: lazy(() => import("./unit15/Workbook15").then((m) => ({ default: m.Workbook15 }))),
  },
  {
    id: "16", num: 16, part: 4, ready: true,
    title: "שלוש קבוצות כמעט שוות",
    blurb: "שש־עשרה לא מתחלק לשלוש. מה שיוצא מזה מחזיק חצי מהמוזיקה של היום.",
    component: lazy(() => import("./unit16/Unit16").then((m) => ({ default: m.Unit16 }))),
    workbook: lazy(() => import("./unit16/Workbook16").then((m) => ({ default: m.Workbook16 }))),
  },
  {
    id: "17", num: 17, part: 4, ready: true,
    title: "קרוס־ריתם",
    blurb: "דמות באורך של חמש, שבע או שלוש, שרצה על ארבע עד שהן נפגשות.",
    component: lazy(() => import("./unit17/Unit17").then((m) => ({ default: m.Unit17 }))),
    workbook: lazy(() => import("./unit17/Workbook17").then((m) => ({ default: m.Workbook17 }))),
  },
  {
    id: "18", num: 18, part: 4, ready: true,
    title: "לכופף את הרשת",
    blurb: "בין ארבע לשלוש יש דרך שלמה. סווינג הוא רק תחנה אחת בה.",
    component: lazy(() => import("./unit18/Unit18").then((m) => ({ default: m.Unit18 }))),
    workbook: lazy(() => import("./unit18/Workbook18").then((m) => ({ default: m.Workbook18 }))),
  },
  {
    id: "19", num: 19, part: 4, ready: true,
    title: "הזמן הפנימי",
    blurb: "המטרונום נעלם לאט, והזמן נשאר.",
    component: lazy(() => import("./unit19/Unit19").then((m) => ({ default: m.Unit19 }))),
    workbook: lazy(() => import("./unit19/Workbook19").then((m) => ({ default: m.Workbook19 }))),
  },
  {
    id: "20", num: 20, part: 4, ready: true,
    title: "סינתזה: מפה של יצירה",
    blurb: "קטע שלם, כל השכבות וכל ההתנגשויות שלו על ציר אחד.",
    component: lazy(() => import("./unit20/Unit20").then((m) => ({ default: m.Unit20 }))),
    workbook: lazy(() => import("./unit20/Workbook20").then((m) => ({ default: m.Workbook20 }))),
  },
];
