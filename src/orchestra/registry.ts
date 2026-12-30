import { ComponentType, lazy } from "react";

/** The eighth book of the hub: orchestration. It has its own units and addresses (#/orchestra/01),
 *  so nothing here touches the other books. */
export type OrUnitMeta = { id: string; num: number; part: number; title: string; blurb: string; ready: boolean; component?: ComponentType; workbook?: ComponentType };

export const OR_PARTS: { num: number; title: string; desc: string }[] = [
  { num: 1, title: "חלק ראשון · התזמורת וכלי הקשת", desc: "הכלים שמחזיקים את התזמורת: איך הם עובדים, ואיך כותבים להם יחד." },
  { num: 2, title: "חלק שני · כלי נשיפה מעץ", desc: "צבעים שונים לגמרי זה מזה, ואיך מחברים אותם לאקורד." },
  { num: 3, title: "חלק שלישי · כלי נשיפה ממתכת", desc: "סדרת העליונים, שסתומים ומגלשה, והכוח של המשפחה כולה." },
  { num: 4, title: "חלק רביעי · כלי הקשה וכלי מקלדת", desc: "מה שמכים, מנערים ולוחצים, ומתי זה עוזר למוזיקה." },
  { num: 5, title: "חלק חמישי · תזמור", desc: "התזמורת כולה: טוטי, שכבות, ליווי, ומעבר מפסנתר לתזמורת." },
];

export const OR_UNITS: OrUnitMeta[] = [
  {
    id: "01", num: 1, part: 1, ready: true,
    title: "התזמורת, אתמול והיום",
    blurb: "ארבע משפחות, מפת ישיבה, סדר הפרטיטורה, ואיך התזמורת גדלה.",
    component: lazy(() => import("./unit01/Unit01").then((m) => ({ default: m.Unit01 }))),
    workbook: lazy(() => import("./unit01/Workbook01").then((m) => ({ default: m.Workbook01 }))),
  },
  {
    id: "02", num: 2, part: 1, ready: true,
    title: "מיתרים, אצבעות וצלילים כפולים",
    blurb: "ארבעה מיתרים בקווינטות, מצבים, צלילים כפולים, חלוקה, ויברטו וגליסנדו.",
    component: lazy(() => import("./unit02/Unit02").then((m) => ({ default: m.Unit02 }))),
    workbook: lazy(() => import("./unit02/Workbook02").then((m) => ({ default: m.Workbook02 }))),
  },
  {
    id: "03", num: 3, part: 1, ready: true,
    title: "הקשת",
    blurb: "לגטו, דטשה, מרטלה, ספיקטו, טרמולו, ופיציקטו בלי קשת.",
    component: lazy(() => import("./unit03/Unit03").then((m) => ({ default: m.Unit03 }))),
    workbook: lazy(() => import("./unit03/Workbook03").then((m) => ({ default: m.Workbook03 }))),
  },
  {
    id: "04", num: 4, part: 1, ready: true,
    title: "צלילים עיליים ואפקטים",
    blurb: "נגיעה קלה במיתר, צלילים עיליים טבעיים ומלאכותיים, סורדינה וסקורדטורה.",
    component: lazy(() => import("./unit04/Unit04").then((m) => ({ default: m.Unit04 }))),
    workbook: lazy(() => import("./unit04/Workbook04").then((m) => ({ default: m.Workbook04 }))),
  },
  {
    id: "05", num: 5, part: 1, ready: true,
    title: "כינור וויולה",
    blurb: "האזורים של כל מיתר, מפתח אלט, ומה כל אחד מהם יודע לעשות.",
    component: lazy(() => import("./unit05/Unit05").then((m) => ({ default: m.Unit05 }))),
    workbook: lazy(() => import("./unit05/Workbook05").then((m) => ({ default: m.Workbook05 }))),
  },
  {
    id: "06", num: 6, part: 1, ready: true,
    title: "צ׳לו וקונטרבס",
    blurb: "מפתח טנור, הבס שכתוב אוקטבה גבוה, ומי מחזיק את התזמורת.",
    component: lazy(() => import("./unit06/Unit06").then((m) => ({ default: m.Unit06 }))),
    workbook: lazy(() => import("./unit06/Workbook06").then((m) => ({ default: m.Workbook06 }))),
  },
  {
    id: "07", num: 7, part: 1, ready: true,
    title: "נבל, גיטרה ומנדולינה",
    blurb: "שבע דוושות, גליסנדו, צלילים עיליים, ואיך כותבים לכלי שפורטים עליו.",
    component: lazy(() => import("./unit07/Unit07").then((m) => ({ default: m.Unit07 }))),
    workbook: lazy(() => import("./unit07/Workbook07").then((m) => ({ default: m.Workbook07 }))),
  },
  {
    id: "08", num: 8, part: 1, ready: true,
    title: "כתיבה לכלי קשת",
    blurb: "קדמה, אמצע ורקע, פיזור של אקורד, ומפסנתר לכלי קשת.",
    component: lazy(() => import("./unit08/Unit08").then((m) => ({ default: m.Unit08 }))),
    workbook: lazy(() => import("./unit08/Workbook08").then((m) => ({ default: m.Workbook08 }))),
  },
  {
    id: "09", num: 9, part: 2, ready: true,
    title: "איך עובד כלי עץ",
    blurb: "צינור פתוח וסגור, משפחות, העתקה, נשימה ולשון.",
    component: lazy(() => import("./unit09/Unit09").then((m) => ({ default: m.Unit09 }))),
    workbook: lazy(() => import("./unit09/Workbook09").then((m) => ({ default: m.Workbook09 }))),
  },
  {
    id: "10", num: 10, part: 2, ready: true,
    title: "חלילים ואבובים",
    blurb: "חליל, פיקולו וחליל אלט; אבוב וקרן אנגלית.",
    component: lazy(() => import("./unit10/Unit10").then((m) => ({ default: m.Unit10 }))),
    workbook: lazy(() => import("./unit10/Workbook10").then((m) => ({ default: m.Workbook10 }))),
  },
  {
    id: "11", num: 11, part: 2, ready: true,
    title: "קלרינטים, סקסופונים ובסונים",
    blurb: "ארבעת האזורים של הקלרינט, בס קלרינט, סקסופון, בסון וקונטרבסון.",
    component: lazy(() => import("./unit11/Unit11").then((m) => ({ default: m.Unit11 }))),
    workbook: lazy(() => import("./unit11/Workbook11").then((m) => ({ default: m.Workbook11 }))),
  },
  {
    id: "12", num: 12, part: 2, ready: true,
    title: "כתיבה לכלי עץ",
    blurb: "זה מעל זה, שזור, עטוף וחופף: ארבע דרכים לשבץ אקורד.",
    component: lazy(() => import("./unit12/Unit12").then((m) => ({ default: m.Unit12 }))),
    workbook: lazy(() => import("./unit12/Workbook12").then((m) => ({ default: m.Workbook12 }))),
  },
  {
    id: "13", num: 13, part: 3, ready: true,
    title: "סדרת העליונים ושסתומים",
    blurb: "למה לכלי מתכת יש רק צלילים מסוימים, ואיך השסתומים פתרו את זה.",
    component: lazy(() => import("./unit13/Unit13").then((m) => ({ default: m.Unit13 }))),
    workbook: lazy(() => import("./unit13/Workbook13").then((m) => ({ default: m.Workbook13 }))),
  },
  {
    id: "14", num: 14, part: 3, ready: true,
    title: "קרן וחצוצרה",
    blurb: "קרן ב־F, קרן סתומה, חצוצרה ב־B♭ וב־C, ועמעמות.",
    component: lazy(() => import("./unit14/Unit14").then((m) => ({ default: m.Unit14 }))),
    workbook: lazy(() => import("./unit14/Workbook14").then((m) => ({ default: m.Workbook14 }))),
  },
  {
    id: "15", num: 15, part: 3, ready: true,
    title: "טרומבון וטובה",
    blurb: "שבעה מצבים של מגלשה, גליסנדו, טרומבון בס וטובה.",
    component: lazy(() => import("./unit15/Unit15").then((m) => ({ default: m.Unit15 }))),
    workbook: lazy(() => import("./unit15/Workbook15").then((m) => ({ default: m.Workbook15 }))),
  },
  {
    id: "16", num: 16, part: 3, ready: true,
    title: "כתיבה לכלי מתכת",
    blurb: "כורל, מנגינה, קונטרפונקט ושיא.",
    component: lazy(() => import("./unit16/Unit16").then((m) => ({ default: m.Unit16 }))),
    workbook: lazy(() => import("./unit16/Workbook16").then((m) => ({ default: m.Workbook16 }))),
  },
  {
    id: "17", num: 17, part: 4, ready: true,
    title: "טימפני וכלי מקושים",
    blurb: "טימפני מכוונים, קסילופון, מרימבה, ויברפון, גלוקנשפיל ופעמונים.",
    component: lazy(() => import("./unit17/Unit17").then((m) => ({ default: m.Unit17 }))),
    workbook: lazy(() => import("./unit17/Workbook17").then((m) => ({ default: m.Workbook17 }))),
  },
  {
    id: "18", num: 18, part: 4, ready: true,
    title: "כלי הקשה בלי גובה",
    blurb: "מתכת, עץ ועור, מקלות, וכתיבה על קו אחד.",
    component: lazy(() => import("./unit18/Unit18").then((m) => ({ default: m.Unit18 }))),
    workbook: lazy(() => import("./unit18/Workbook18").then((m) => ({ default: m.Workbook18 }))),
  },
  {
    id: "19", num: 19, part: 4, ready: true,
    title: "כלי מקלדת, וכלי הקשה בתזמורת",
    blurb: "פסנתר, צ׳לסטה, צ׳מבלו ועוגב. ומתי כלי הקשה עוזרים.",
    component: lazy(() => import("./unit19/Unit19").then((m) => ({ default: m.Unit19 }))),
    workbook: lazy(() => import("./unit19/Workbook19").then((m) => ({ default: m.Workbook19 }))),
  },
  {
    id: "20", num: 20, part: 5, ready: false,
    title: "טוטי באוניסון ובאוקטבות",
    blurb: "כולם מנגנים את אותו קו: מי מוסיף מה, ואיך נשמע מסה.",
  },
  {
    id: "21", num: 21, part: 5, ready: false,
    title: "קדמה, אמצע ורקע",
    blurb: "שלוש שכבות, וצבע לכל שכבה: מנגינה, אקורד ובס בתזמורת מלאה.",
  },
  {
    id: "22", num: 22, part: 5, ready: false,
    title: "התזמורת מלווה",
    blurb: "סולן מעל תזמורת, זמר ומקהלה: מה מכסה ומה משאיר מקום.",
  },
  {
    id: "23", num: 23, part: 5, ready: false,
    title: "מפסנתר לתזמורת",
    blurb: "מה עושים עם פדל, ארפג׳ים, אוקטבות ובס אלברטי.",
  },
  {
    id: "24", num: 24, part: 5, ready: false,
    title: "פרטיטורה, תפקידים ותזמורת נשיפה",
    blurb: "סדר הפרטיטורה, פרטיטורה מקוצרת, תפקידים, ותזמורת כלי נשיפה.",
  },
];
