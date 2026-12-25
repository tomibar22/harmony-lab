import { ComponentType, lazy } from "react";

/** The third book of the hub. It has its own units and addresses
 *  (#/twentieth/01), so nothing here touches the other two. */
export type TcUnitMeta = {
  id: string;
  num: number;
  part: number;
  title: string;
  blurb: string;
  ready: boolean;
  component?: ComponentType;
  workbook?: ComponentType;
};

export const TC_PARTS: { num: number; title: string; desc: string }[] = [
  { num: 1, title: "חלק ראשון · החומרים", desc: "מרווחים וסולמות: ממה בונים, עוד לפני שיש אקורד." },
  { num: 2, title: "חלק שני · האקורדים", desc: "טרצות, קוורטות, סקונדות, צלילים מוספים, פוליאקורדים ומראה." },
  { num: 3, title: "חלק שלישי · המוזיקה", desc: "כיוון, זמן, קישוט, מרכז וסדרה: איך האקורדים הופכים ליצירה." },
];

export const TC_UNITS: TcUnitMeta[] = [
  {
    id: "01", num: 1, part: 1, ready: true,
    title: "מרווחים ומתח",
    blurb: "שישה סוגי מתח, ואיך פיזור ורגיסטר משנים את אותו אקורד.",
    component: lazy(() => import("./unit01/Unit01").then((m) => ({ default: m.Unit01 }))),
    workbook: lazy(() => import("./unit01/Workbook01").then((m) => ({ default: m.Workbook01 }))),
  },
  {
    id: "02", num: 2, part: 1, ready: true,
    title: "המודוסים",
    blurb: "שבעה צבעים של אותו סולם: הצליל האופייני, האקורדים שלו וההשוואה ביניהם.",
    component: lazy(() => import("./unit02/Unit02").then((m) => ({ default: m.Unit02 }))),
    workbook: lazy(() => import("./unit02/Workbook02").then((m) => ({ default: m.Workbook02 }))),
  },
  {
    id: "03", num: 3, part: 1, ready: true,
    title: "סולמות סינתטיים",
    blurb: "סולמות שבונים מטטראקורדים: הרמוני כפול, הונגרי, העיליים ואחרים.",
    component: lazy(() => import("./unit03/Unit03").then((m) => ({ default: m.Unit03 }))),
    workbook: lazy(() => import("./unit03/Workbook03").then((m) => ({ default: m.Workbook03 }))),
  },
  {
    id: "04", num: 4, part: 1, ready: true,
    title: "חמישה, שישה ושנים־עשר צלילים",
    blurb: "פנטטוני, הקסטוני, טונים שלמים והסולם הכרומטי.",
    component: lazy(() => import("./unit04/Unit04").then((m) => ({ default: m.Unit04 }))),
    workbook: lazy(() => import("./unit04/Workbook04").then((m) => ({ default: m.Workbook04 }))),
  },
  {
    id: "05", num: 5, part: 2, ready: true,
    title: "משולשים ומחזורי שורשים",
    blurb: "השורש זז בקווינטות, בטרצות או בסקונדות, גם מחוץ לסולם.",
    component: lazy(() => import("./unit05/Unit05").then((m) => ({ default: m.Unit05 }))),
    workbook: lazy(() => import("./unit05/Workbook05").then((m) => ({ default: m.Workbook05 }))),
  },
  {
    id: "06", num: 6, part: 2, ready: true,
    title: "ספטאקורדים ונונאקורדים",
    blurb: "שבעה סוגי ספטימה ושנים־עשר סוגי נונה, בלי חובה לפתור.",
    component: lazy(() => import("./unit06/Unit06").then((m) => ({ default: m.Unit06 }))),
    workbook: lazy(() => import("./unit06/Workbook06").then((m) => ({ default: m.Workbook06 }))),
  },
  {
    id: "07", num: 7, part: 2, ready: true,
    title: "אקורדי 11, 13 ומעלה",
    blurb: "ערימות גבוהות של טרצות: מה משמיטים, ואיך שומרים על בהירות.",
    component: lazy(() => import("./unit07/Unit07").then((m) => ({ default: m.Unit07 }))),
    workbook: lazy(() => import("./unit07/Workbook07").then((m) => ({ default: m.Workbook07 }))),
  },
  {
    id: "08", num: 8, part: 2, ready: true,
    title: "אקורדים בקוורטות",
    blurb: "בלי שורש ובלי טרצה: צליל פתוח שיכול ללכת לכל מקום.",
    component: lazy(() => import("./unit08/Unit08").then((m) => ({ default: m.Unit08 }))),
    workbook: lazy(() => import("./unit08/Workbook08").then((m) => ({ default: m.Workbook08 }))),
  },
  {
    id: "09", num: 9, part: 2, ready: true,
    title: "אקורדים עם צלילים מוספים",
    blurb: "משולש מוכר, ולידו עוד צליל. התפקיד נשאר, הצבע משתנה.",
    component: lazy(() => import("./unit09/Unit09").then((m) => ({ default: m.Unit09 }))),
    workbook: lazy(() => import("./unit09/Workbook09").then((m) => ({ default: m.Workbook09 }))),
  },
  {
    id: "10", num: 10, part: 2, ready: true,
    title: "סקונדות וקלאסטרים",
    blurb: "אקורדים צפופים, פיזור שלהם, וגושי צליל שזזים כגוף אחד.",
    component: lazy(() => import("./unit10/Unit10").then((m) => ({ default: m.Unit10 }))),
    workbook: lazy(() => import("./unit10/Workbook10").then((m) => ({ default: m.Workbook10 }))),
  },
  {
    id: "11", num: 11, part: 2, ready: true,
    title: "פוליאקורדים",
    blurb: "שני אקורדים מוכרים שנשמעים יחד, כל אחד במקום משלו.",
    component: lazy(() => import("./unit11/Unit11").then((m) => ({ default: m.Unit11 }))),
    workbook: lazy(() => import("./unit11/Workbook11").then((m) => ({ default: m.Workbook11 }))),
  },
  {
    id: "12", num: 12, part: 2, ready: true,
    title: "אקורדים מעורבים ומראה",
    blurb: "מרווחים שונים באותו אקורד, וכתיבה שבה כל קול רואה את היפוכו.",
    component: lazy(() => import("./unit12/Unit12").then((m) => ({ default: m.Unit12 }))),
    workbook: lazy(() => import("./unit12/Workbook12").then((m) => ({ default: m.Workbook12 }))),
  },
  {
    id: "13", num: 13, part: 3, ready: true,
    title: "כיוון הרמוני",
    blurb: "מה דוחף אקורד הלאה: שורשים, קולות חיצוניים ומתח יחסי.",
    component: lazy(() => import("./unit13/Unit13").then((m) => ({ default: m.Unit13 }))),
    workbook: lazy(() => import("./unit13/Workbook13").then((m) => ({ default: m.Workbook13 }))),
  },
  {
    id: "14", num: 14, part: 3, ready: true,
    title: "הרמוניה מקבילה וקדנצות",
    blurb: "אקורד שנע כמו קו אחד, וסיומים בלי הדומיננטה הרגילה.",
    component: lazy(() => import("./unit14/Unit14").then((m) => ({ default: m.Unit14 }))),
    workbook: lazy(() => import("./unit14/Workbook14").then((m) => ({ default: m.Workbook14 }))),
  },
  {
    id: "15", num: 15, part: 3, ready: true,
    title: "זמן ודינמיקה",
    blurb: "קצב הרמוני, משקלים מתחלפים, שכבות של משקל והרמוניה כמו כלי הקשה.",
    component: lazy(() => import("./unit15/Unit15").then((m) => ({ default: m.Unit15 }))),
    workbook: lazy(() => import("./unit15/Workbook15").then((m) => ({ default: m.Workbook15 }))),
  },
  {
    id: "16", num: 16, part: 3, ready: true,
    title: "קישוט והתמרה",
    blurb: "צלילים ואקורדים מקשטים, אוסטינטו, והארכה של רעיון קטן.",
    component: lazy(() => import("./unit16/Unit16").then((m) => ({ default: m.Unit16 }))),
    workbook: lazy(() => import("./unit16/Workbook16").then((m) => ({ default: m.Workbook16 }))),
  },
  {
    id: "17", num: 17, part: 3, ready: true,
    title: "מרכז ומודולציה",
    blurb: "איך מרגישים בית בלי סולם אחד, ואיך עוברים למרכז אחר.",
    component: lazy(() => import("./unit17/Unit17").then((m) => ({ default: m.Unit17 }))),
    workbook: lazy(() => import("./unit17/Workbook17").then((m) => ({ default: m.Workbook17 }))),
  },
  {
    id: "18", num: 18, part: 3, ready: true,
    title: "פוליטונליות",
    blurb: "שני מרכזים בבת אחת: מרווח ביניהם, הפרדה והתכנסות.",
    component: lazy(() => import("./unit18/Unit18").then((m) => ({ default: m.Unit18 }))),
    workbook: lazy(() => import("./unit18/Workbook18").then((m) => ({ default: m.Workbook18 }))),
  },
  {
    id: "19", num: 19, part: 3, ready: true,
    title: "אטונליות וסדרה",
    blurb: "שנים־עשר צלילים שווים, ארבע צורות של שורה, והרמוניה שנולדת ממנה.",
    component: lazy(() => import("./unit19/Unit19").then((m) => ({ default: m.Unit19 }))),
    workbook: lazy(() => import("./unit19/Workbook19").then((m) => ({ default: m.Workbook19 }))),
  },
  {
    id: "20", num: 20, part: 3, ready: true,
    title: "סינתזה",
    blurb: "איך עוברים ממרקם למרקם בלי תפר, ואיך הרמוניה בונה צורה.",
    component: lazy(() => import("./unit20/Unit20").then((m) => ({ default: m.Unit20 }))),
    workbook: lazy(() => import("./unit20/Workbook20").then((m) => ({ default: m.Workbook20 }))),
  },
];
