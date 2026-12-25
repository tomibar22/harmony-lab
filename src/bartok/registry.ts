import { ComponentType, lazy } from "react";

/** The fourth book of the hub: the musical language of Béla Bartók. It has its own units
 *  and addresses (#/bartok/01), so nothing here touches the other three. */
export type BbUnitMeta = {
  id: string;
  num: number;
  part: number;
  title: string;
  blurb: string;
  ready: boolean;
  component?: ComponentType;
  workbook?: ComponentType;
};

export const BB_PARTS: { num: number; title: string; desc: string }[] = [
  { num: 1, title: "חלק ראשון · הצירים", desc: "שנים־עשר צלילים ושלושה תפקידים: ארבעה צלילים לכל תפקיד." },
  { num: 2, title: "חלק שני · הצורה", desc: "כמה ארוך כל חלק, ואיפה עומד השיא." },
  { num: 3, title: "חלק שלישי · העולם הכרומטי", desc: "תאים, אקורדים וסולמות שנסגרים במעגל." },
  { num: 4, title: "חלק רביעי · העולם הדיאטוני", desc: "צלילים עיליים, קווים פתוחים והמראה של כל מה שלמדנו." },
  { num: 5, title: "חלק חמישי · הכול יחד", desc: "קצב, ואז יצירה שלמה." },
];

export const BB_UNITS: BbUnitMeta[] = [
  {
    id: "01", num: 1, part: 1, ready: true,
    title: "שלושה צירים",
    blurb: "טוניקה, דומיננטה וסובדומיננטה, וכל אחת מהן בארבעה מקומות.",
    component: lazy(() => import("./unit01/Unit01").then((m) => ({ default: m.Unit01 }))),
    workbook: lazy(() => import("./unit01/Workbook01").then((m) => ({ default: m.Workbook01 }))),
  },
  {
    id: "02", num: 2, part: 1, ready: true,
    title: "קוטב וקוטב נגדי",
    blurb: "שני צלילים במרחק טריטון שיכולים להחליף זה את זה.",
    component: lazy(() => import("./unit02/Unit02").then((m) => ({ default: m.Unit02 }))),
    workbook: lazy(() => import("./unit02/Workbook02").then((m) => ({ default: m.Workbook02 }))),
  },
  {
    id: "03", num: 3, part: 1, ready: true,
    title: "מהקלאסיקה אל הציר",
    blurb: "יחסי מז'ור ומינור, צלילים עיליים וצלילים מובילים: שלוש דרכים אל אותו מקום.",
    component: lazy(() => import("./unit03/Unit03").then((m) => ({ default: m.Unit03 }))),
    workbook: lazy(() => import("./unit03/Workbook03").then((m) => ({ default: m.Workbook03 }))),
  },
  {
    id: "04", num: 4, part: 1, ready: true,
    title: "מרחקים שווים",
    blurb: "לחלק את האוקטבה לחלקים שווים, ולבנות מזה תוכנית של יצירה שלמה.",
    component: lazy(() => import("./unit04/Unit04").then((m) => ({ default: m.Unit04 }))),
    workbook: lazy(() => import("./unit04/Workbook04").then((m) => ({ default: m.Workbook04 }))),
  },
  {
    id: "05", num: 5, part: 2, ready: true,
    title: "חתך הזהב",
    blurb: "איפה מגיע השיא, ולמה לא באמצע.",
    component: lazy(() => import("./unit05/Unit05").then((m) => ({ default: m.Unit05 }))),
    workbook: lazy(() => import("./unit05/Workbook05").then((m) => ({ default: m.Workbook05 }))),
  },
  {
    id: "06", num: 6, part: 2, ready: true,
    title: "פיבונאצ'י והגל",
    blurb: "מספרים שגדלים כמו צמח, ופרק שעולה ויורד כמו גל.",
    component: lazy(() => import("./unit06/Unit06").then((m) => ({ default: m.Unit06 }))),
    workbook: lazy(() => import("./unit06/Workbook06").then((m) => ({ default: m.Workbook06 }))),
  },
  {
    id: "07", num: 7, part: 3, ready: true,
    title: "תאים של 2, 3, 5 ו־8",
    blurb: "ארבעה מרווחים שמהם נבנים גם המנגינה וגם האקורד.",
    component: lazy(() => import("./unit07/Unit07").then((m) => ({ default: m.Unit07 }))),
    workbook: lazy(() => import("./unit07/Workbook07").then((m) => ({ default: m.Workbook07 }))),
  },
  {
    id: "08", num: 8, part: 3, ready: true,
    title: "אקורד מז'ור־מינור",
    blurb: "שתי טרצות על שורש אחד, ומשפחה של אקורדים שנולדת מהן.",
    component: lazy(() => import("./unit08/Unit08").then((m) => ({ default: m.Unit08 }))),
    workbook: lazy(() => import("./unit08/Workbook08").then((m) => ({ default: m.Workbook08 }))),
  },
  {
    id: "09", num: 9, part: 3, ready: true,
    title: "פנטטוניות",
    blurb: "הסולם העתיק ביותר, והתאים שמסתתרים בו.",
    component: lazy(() => import("./unit09/Unit09").then((m) => ({ default: m.Unit09 }))),
    workbook: lazy(() => import("./unit09/Workbook09").then((m) => ({ default: m.Workbook09 }))),
  },
  {
    id: "10", num: 10, part: 3, ready: true,
    title: "שלושה מודלים",
    blurb: "סולמות שחוזרים על צעד קטן וצעד גדול, וכל אחד מהם הוא ציר.",
    component: lazy(() => import("./unit10/Unit10").then((m) => ({ default: m.Unit10 }))),
    workbook: lazy(() => import("./unit10/Workbook10").then((m) => ({ default: m.Workbook10 }))),
  },
  {
    id: "11", num: 11, part: 3, ready: true,
    title: "מרווחים שווים",
    blurb: "טונים שלמים, קוורטות ושאר שרשראות שאין להן התחלה.",
    component: lazy(() => import("./unit11/Unit11").then((m) => ({ default: m.Unit11 }))),
    workbook: lazy(() => import("./unit11/Workbook11").then((m) => ({ default: m.Workbook11 }))),
  },
  {
    id: "12", num: 12, part: 4, ready: true,
    title: "הסולם האקוסטי",
    blurb: "הסולם שיוצא מתוך צליל אחד, והאקורד שלו.",
    component: lazy(() => import("./unit12/Unit12").then((m) => ({ default: m.Unit12 }))),
    workbook: lazy(() => import("./unit12/Workbook12").then((m) => ({ default: m.Workbook12 }))),
  },
  {
    id: "13", num: 13, part: 4, ready: true,
    title: "עולם ומראה",
    blurb: "הופכים כל מרווח, והכרומטי נעשה דיאטוני.",
    component: lazy(() => import("./unit13/Unit13").then((m) => ({ default: m.Unit13 }))),
    workbook: lazy(() => import("./unit13/Workbook13").then((m) => ({ default: m.Workbook13 }))),
  },
  {
    id: "14", num: 14, part: 4, ready: true,
    title: "מעגל וקו",
    blurb: "מנגינה שסוגרת סביב צליל, ומנגינה שהולכת קדימה.",
    component: lazy(() => import("./unit14/Unit14").then((m) => ({ default: m.Unit14 }))),
    workbook: lazy(() => import("./unit14/Workbook14").then((m) => ({ default: m.Workbook14 }))),
  },
  {
    id: "15", num: 15, part: 4, ready: true,
    title: "מתח והשלמה",
    blurb: "פלגלי מול אותנטי, ושתי טונליות שמשלימות זו את זו.",
    component: lazy(() => import("./unit15/Unit15").then((m) => ({ default: m.Unit15 }))),
    workbook: lazy(() => import("./unit15/Workbook15").then((m) => ({ default: m.Workbook15 }))),
  },
  {
    id: "16", num: 16, part: 4, ready: true,
    title: "אקורדים פתוחים",
    blurb: "ספטימה גדולה, קווינטות וערימות של טרצות.",
    component: lazy(() => import("./unit16/Unit16").then((m) => ({ default: m.Unit16 }))),
    workbook: lazy(() => import("./unit16/Workbook16").then((m) => ({ default: m.Workbook16 }))),
  },
  {
    id: "17", num: 17, part: 5, ready: true,
    title: "זוגי ואי־זוגי",
    blurb: "אותה מנגינה בשני משקלים, וסיום חזק מול סיום חלש.",
    component: lazy(() => import("./unit17/Unit17").then((m) => ({ default: m.Unit17 }))),
    workbook: lazy(() => import("./unit17/Workbook17").then((m) => ({ default: m.Workbook17 }))),
  },
  {
    id: "18", num: 18, part: 5, ready: true,
    title: "סינתזה",
    blurb: "קטע אחד, שני עולמות, וכל הכלים ביחד.",
    component: lazy(() => import("./unit18/Unit18").then((m) => ({ default: m.Unit18 }))),
    workbook: lazy(() => import("./unit18/Workbook18").then((m) => ({ default: m.Workbook18 }))),
  },
];
