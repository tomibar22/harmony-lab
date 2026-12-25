import { ComponentType, lazy } from "react";

/** The second book of the hub. It has its own units and addresses
 *  (#/counterpoint/01), so nothing here touches the harmony book. */
export type CpUnitMeta = {
  id: string;
  num: number;
  part: number;
  title: string;
  blurb: string;
  ready: boolean;
  component?: ComponentType;
  workbook?: ComponentType;
};

export const CP_PARTS: { num: number; title: string; desc: string }[] = [
  { num: 1, title: "חלק ראשון · הסוגים", desc: "קו אחד, ואז קול שני ושלישי. בכל שלב נפתח חופש אחד נוסף." },
  { num: 2, title: "חלק שני · מהתרגיל אל המוזיקה", desc: "איך אותם עקרונות פועלים בתוך יצירות: קישוט, הרחבת אקורד, כורל וסוגים משולבים." },
];

export const CP_UNITS: CpUnitMeta[] = [
  {
    id: "01", num: 1, part: 1, ready: true,
    title: "קאנטוס פירמוס: הקו היחיד",
    blurb: "איך בונים קו שיש לו כיוון, רצף ואיזון, עוד לפני שנכנס קול שני.",
    component: lazy(() => import("./unit01/Unit01").then((m) => ({ default: m.Unit01 }))),
    workbook: lazy(() => import("./unit01/Workbook01").then((m) => ({ default: m.Workbook01 }))),
  },
  {
    id: "02", num: 2, part: 1, ready: true,
    title: "סוג ראשון בשני קולות",
    blurb: "תו מול תו: בחירת קונסוננסים ועצמאות בין הקווים.",
    component: lazy(() => import("./unit02/Unit02").then((m) => ({ default: m.Unit02 }))),
    workbook: lazy(() => import("./unit02/Workbook02").then((m) => ({ default: m.Workbook02 }))),
  },
  {
    id: "03", num: 3, part: 1, ready: true,
    title: "סוג ראשון בשלושה קולות",
    blurb: "קול שלישי מצטרף: אקורדים מלאים וחסרים, הכפלות וסיומים.",
    component: lazy(() => import("./unit03/Unit03").then((m) => ({ default: m.Unit03 }))),
    workbook: lazy(() => import("./unit03/Workbook03").then((m) => ({ default: m.Workbook03 }))),
  },
  {
    id: "04", num: 4, part: 1, ready: true,
    title: "סוג שני בשני קולות",
    blurb: "שני תווים מול אחד, והדיסוננס הראשון: הצליל העובר.",
    component: lazy(() => import("./unit04/Unit04").then((m) => ({ default: m.Unit04 }))),
    workbook: lazy(() => import("./unit04/Workbook04").then((m) => ({ default: m.Workbook04 }))),
  },
  {
    id: "05", num: 5, part: 1, ready: true,
    title: "סוג שני בשלושה קולות",
    blurb: "קול אחד זז מהר יותר, והשניים האחרים מחזיקים.",
    component: lazy(() => import("./unit05/Unit05").then((m) => ({ default: m.Unit05 }))),
    workbook: lazy(() => import("./unit05/Workbook05").then((m) => ({ default: m.Workbook05 }))),
  },
  {
    id: "06", num: 6, part: 1, ready: true,
    title: "סוג שלישי בשני קולות",
    blurb: "ארבעה תווים מול אחד: צליל שכן, שכן כפול וקמביאטה.",
    component: lazy(() => import("./unit06/Unit06").then((m) => ({ default: m.Unit06 }))),
    workbook: lazy(() => import("./unit06/Workbook06").then((m) => ({ default: m.Workbook06 }))),
  },
  {
    id: "07", num: 7, part: 1, ready: true,
    title: "סוג שלישי בשלושה קולות",
    blurb: "קו זורם מעל רקע שקט, וגם שלושה תווים מול אחד.",
    component: lazy(() => import("./unit07/Unit07").then((m) => ({ default: m.Unit07 }))),
    workbook: lazy(() => import("./unit07/Workbook07").then((m) => ({ default: m.Workbook07 }))),
  },
  {
    id: "08", num: 8, part: 1, ready: true,
    title: "סוג רביעי בשני קולות",
    blurb: "השהיות: הכנה, דיסוננס על הפעמה החזקה ופתרון.",
    component: lazy(() => import("./unit08/Unit08").then((m) => ({ default: m.Unit08 }))),
    workbook: lazy(() => import("./unit08/Workbook08").then((m) => ({ default: m.Workbook08 }))),
  },
  {
    id: "09", num: 9, part: 1, ready: true,
    title: "סוג רביעי בשלושה קולות",
    blurb: "השהיה בתוך אקורד, ומה עושה הקול הנוסף בזמן הפתרון.",
    component: lazy(() => import("./unit09/Unit09").then((m) => ({ default: m.Unit09 }))),
    workbook: lazy(() => import("./unit09/Workbook09").then((m) => ({ default: m.Workbook09 }))),
  },
  {
    id: "10", num: 10, part: 1, ready: true,
    title: "סוג חמישי בשני קולות",
    blurb: "כל הערכים יחד: קו פורח שנשען על כל מה שנלמד.",
    component: lazy(() => import("./unit10/Unit10").then((m) => ({ default: m.Unit10 }))),
    workbook: lazy(() => import("./unit10/Workbook10").then((m) => ({ default: m.Workbook10 }))),
  },
  {
    id: "11", num: 11, part: 1, ready: true,
    title: "סוג חמישי בשלושה קולות",
    blurb: "קו פורח אחד בתוך מרקם של שלושה קולות.",
    component: lazy(() => import("./unit11/Unit11").then((m) => ({ default: m.Unit11 }))),
    workbook: lazy(() => import("./unit11/Workbook11").then((m) => ({ default: m.Workbook11 }))),
  },
  {
    id: "12", num: 12, part: 2, ready: true,
    title: "הסוגים בתוך יצירה",
    blurb: "מזהים את השלד הפשוט מתחת למוזיקה מוכרת.",
    component: lazy(() => import("./unit12/Unit12").then((m) => ({ default: m.Unit12 }))),
    workbook: lazy(() => import("./unit12/Workbook12").then((m) => ({ default: m.Workbook12 }))),
  },
  {
    id: "13", num: 13, part: 2, ready: true,
    title: "קווים שמתרחבים",
    blurb: "פריסה, העברת אוקטבה ועיטור של קו פשוט.",
    component: lazy(() => import("./unit13/Unit13").then((m) => ({ default: m.Unit13 }))),
    workbook: lazy(() => import("./unit13/Workbook13").then((m) => ({ default: m.Workbook13 }))),
  },
  {
    id: "14", num: 14, part: 2, ready: true,
    title: "קונטרפונקט בתוך אקורד",
    blurb: "תנועה בין קולות שמאריכה הרמוניה אחת.",
    component: lazy(() => import("./unit14/Unit14").then((m) => ({ default: m.Unit14 }))),
    workbook: lazy(() => import("./unit14/Workbook14").then((m) => ({ default: m.Workbook14 }))),
  },
  {
    id: "15", num: 15, part: 2, ready: true,
    title: "כרומטיקה ואקורדי צליל מוביל",
    blurb: "דיסוננס שמשתחרר מהכללים של התרגיל, ועדיין נשען עליהם.",
    component: lazy(() => import("./unit15/Unit15").then((m) => ({ default: m.Unit15 }))),
    workbook: lazy(() => import("./unit15/Workbook15").then((m) => ({ default: m.Workbook15 }))),
  },
  {
    id: "16", num: 16, part: 2, ready: true,
    title: "הכורל: פרזה אחת",
    blurb: "סופרן ובס כשני קווים, ומה הקולות הפנימיים מוסיפים.",
    component: lazy(() => import("./unit16/Unit16").then((m) => ({ default: m.Unit16 }))),
    workbook: lazy(() => import("./unit16/Workbook16").then((m) => ({ default: m.Workbook16 }))),
  },
  {
    id: "17", num: 17, part: 2, ready: true,
    title: "הכורל השלם",
    blurb: "קדנצות שמתחברות למהלך אחד גדול.",
    component: lazy(() => import("./unit17/Unit17").then((m) => ({ default: m.Unit17 }))),
    workbook: lazy(() => import("./unit17/Workbook17").then((m) => ({ default: m.Workbook17 }))),
  },
  {
    id: "18", num: 18, part: 2, ready: true,
    title: "סוגים משולבים",
    blurb: "שני קולות בתנועה מעל קאנטוס, כל אחד בסוג אחר.",
    component: lazy(() => import("./unit18/Unit18").then((m) => ({ default: m.Unit18 }))),
    workbook: lazy(() => import("./unit18/Workbook18").then((m) => ({ default: m.Workbook18 }))),
  },
  {
    id: "19", num: 19, part: 2, ready: true,
    title: "חיקוי בשני קווים פורחים",
    blurb: "שני קולות עצמאיים שעונים זה לזה.",
    component: lazy(() => import("./unit19/Unit19").then((m) => ({ default: m.Unit19 }))),
    workbook: lazy(() => import("./unit19/Workbook19").then((m) => ({ default: m.Workbook19 }))),
  },
  {
    id: "20", num: 20, part: 2, ready: true,
    title: "הובלת קולות לאורך הדורות",
    blurb: "ניתוחים קצרים, מהמאה ה־15 ועד סוף המאה ה־19.",
    component: lazy(() => import("./unit20/Unit20").then((m) => ({ default: m.Unit20 }))),
    workbook: lazy(() => import("./unit20/Workbook20").then((m) => ({ default: m.Workbook20 }))),
  },
];
