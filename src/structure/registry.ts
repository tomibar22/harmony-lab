import { ComponentType, lazy } from "react";

/** The seventh book of the hub: hearing the structure under the surface. It has its own
 *  units and addresses (#/structure/01), so nothing here touches the others. */
export type StUnitMeta = {
  id: string;
  num: number;
  part: number;
  title: string;
  blurb: string;
  ready: boolean;
  component?: ComponentType;
  workbook?: ComponentType;
};

export const ST_PARTS: { num: number; title: string; desc: string }[] = [
  { num: 1, title: "חלק ראשון · כיוון", desc: "לשמוע לאן המוזיקה הולכת, ומה מחזיק אותה." },
  { num: 2, title: "חלק שני · אקורדים מתנועה", desc: "רוב האקורדים הם קולות בדרך ממקום למקום." },
  { num: 3, title: "חלק שלישי · הרמוניה בתוך הרמוניה", desc: "קדנצות, דומיננטות וסולמות שחיים בתוך תנועה אחת גדולה." },
  { num: 4, title: "חלק רביעי · צורה שלמה", desc: "מהמשפט אל היצירה: מה נקטע, מה חוזר, ומה נסגר." },
];

export const ST_UNITS: StUnitMeta[] = [
  {
    id: "01", num: 1, part: 1, ready: true,
    title: "אותו אקורד, תפקיד אחר",
    blurb: "מאיפה יצאנו, לאן אנחנו הולכים, ואיך מגיעים לשם.",
    component: lazy(() => import("./unit01/Unit01").then((m) => ({ default: m.Unit01 }))),
    workbook: lazy(() => import("./unit01/Workbook01").then((m) => ({ default: m.Workbook01 }))),
  },
  {
    id: "02", num: 2, part: 1, ready: true,
    title: "הקו שבתוך המנגינה",
    blurb: "אילו צלילים נושאים את המנגינה, ואילו מקשטים אותם.",
    component: lazy(() => import("./unit02/Unit02").then((m) => ({ default: m.Unit02 }))),
    workbook: lazy(() => import("./unit02/Workbook02").then((m) => ({ default: m.Workbook02 }))),
  },
  {
    id: "03", num: 3, part: 1, ready: true,
    title: "מנגינה ובס",
    blurb: "השלד של כמעט כל משפט טונאלי: שני קולות וארבעה מסלולים.",
    component: lazy(() => import("./unit03/Unit03").then((m) => ({ default: m.Unit03 }))),
    workbook: lazy(() => import("./unit03/Workbook03").then((m) => ({ default: m.Workbook03 }))),
  },
  {
    id: "04", num: 4, part: 2, ready: true,
    title: "אקורדים שעוברים",
    blurb: "אקורד שנולד מצעד של קולות, ולא מהרמוניה.",
    component: lazy(() => import("./unit04/Unit04").then((m) => ({ default: m.Unit04 }))),
    workbook: lazy(() => import("./unit04/Workbook04").then((m) => ({ default: m.Workbook04 }))),
  },
  {
    id: "05", num: 5, part: 2, ready: true,
    title: "אקורד אחד, הרבה זמן",
    blurb: "איך מותחים הרמוניה אחת על פני כמה תיבות.",
    component: lazy(() => import("./unit05/Unit05").then((m) => ({ default: m.Unit05 }))),
    workbook: lazy(() => import("./unit05/Workbook05").then((m) => ({ default: m.Workbook05 }))),
  },
  {
    id: "06", num: 6, part: 2, ready: true,
    title: "שני קולות בקו אחד",
    blurb: "מנגינה שמסתירה קול שני, וקפיצות שמחברות ביניהם.",
    component: lazy(() => import("./unit06/Unit06").then((m) => ({ default: m.Unit06 }))),
    workbook: lazy(() => import("./unit06/Workbook06").then((m) => ({ default: m.Workbook06 }))),
  },
  {
    id: "07", num: 7, part: 3, ready: false,
    title: "קדנצה בתוך הבית",
    blurb: "דומיננטה שסוגרת, ודומיננטה שרק מקשטת.",
  },
  {
    id: "08", num: 8, part: 3, ready: false,
    title: "דומיננטות בדרך",
    blurb: "דומיננטות משניות ושרשראות קווינטה כתנועה אחת גדולה.",
  },
  {
    id: "09", num: 9, part: 3, ready: false,
    title: "טונליות אחת",
    blurb: "מודולציה שהיא רק תחנה בדרך, וצבעים מהמינור.",
  },
  {
    id: "10", num: 10, part: 4, ready: false,
    title: "הקטיעה",
    blurb: "השלד נעצר באמצע, ומתחיל מהתחלה.",
  },
  {
    id: "11", num: 11, part: 4, ready: false,
    title: "העלייה והמוטיב הסמוי",
    blurb: "הצליל הראשון מתעכב, ומוטיב קטן שחוזר בגדול.",
  },
  {
    id: "12", num: 12, part: 4, ready: false,
    title: "יצירה שלמה",
    blurb: "פרלוד של באך, מהצליל הראשון עד השלד.",
  },
];
