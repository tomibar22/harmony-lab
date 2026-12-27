import { ComponentType, lazy } from "react";

/** The fifth book of the hub: jazz harmony at the piano. It has its own units and
 *  addresses (#/jazz/01), so nothing here touches the other four. */
export type JzUnitMeta = {
  id: string;
  num: number;
  part: number;
  title: string;
  blurb: string;
  ready: boolean;
  component?: ComponentType;
  workbook?: ComponentType;
};

export const JZ_PARTS: { num: number; title: string; desc: string }[] = [
  { num: 1, title: "חלק ראשון · השלד", desc: "שלושה צלילים שמספיקים לכל שיר, והצבעים שמוסיפים להם." },
  { num: 2, title: "חלק שני · אקורד וסולם", desc: "לכל אקורד סולם משלו: מה מנגנים מעליו, ואיך בונים ממנו." },
  { num: 3, title: "חלק שלישי · הדרך של בארי האריס", desc: "אותם מהלכים מכיוון אחר: פחות אקורדים, יותר תנועה." },
  { num: 4, title: "חלק רביעי · שתי ידיים וצורה", desc: "לנגן שיר שלם: יד שמאל, ליווי, בלוז והרמוניה חדשה." },
  { num: 5, title: "חלק חמישי · אוויר וקלאבה", desc: "אקורדים שנפתחים לרוחב המקלדת, ושתי תיבות של סלסה." },
];

export const JZ_UNITS: JzUnitMeta[] = [
  {
    id: "01", num: 1, part: 1, ready: true,
    title: "ii–V–I בשלושה צלילים",
    blurb: "המהלך של הג׳אז בשלד הקטן ביותר: שורש, טרצה וספטימה.",
    component: lazy(() => import("./unit01/Unit01").then((m) => ({ default: m.Unit01 }))),
    workbook: lazy(() => import("./unit01/Workbook01").then((m) => ({ default: m.Workbook01 }))),
  },
  {
    id: "02", num: 2, part: 1, ready: true,
    title: "9, 11 ו־13",
    blurb: "הצלילים שמעל הספטימה, ומה מוסיפים לכל אקורד.",
    component: lazy(() => import("./unit02/Unit02").then((m) => ({ default: m.Unit02 }))),
    workbook: lazy(() => import("./unit02/Workbook02").then((m) => ({ default: m.Workbook02 }))),
  },
  {
    id: "03", num: 3, part: 1, ready: true,
    title: "sus ופריגי",
    blurb: "אקורדים שמרחפים: קוורטה במקום טרצה, ומשולש מעל בס זר.",
    component: lazy(() => import("./unit03/Unit03").then((m) => ({ default: m.Unit03 }))),
    workbook: lazy(() => import("./unit03/Workbook03").then((m) => ({ default: m.Workbook03 }))),
  },
  {
    id: "04", num: 4, part: 1, ready: true,
    title: "יד שמאל בלי שורש",
    blurb: "שתי פריסות של ארבעה צלילים, והדרך הקצרה ביניהן.",
    component: lazy(() => import("./unit04/Unit04").then((m) => ({ default: m.Unit04 }))),
    workbook: lazy(() => import("./unit04/Workbook04").then((m) => ({ default: m.Workbook04 }))),
  },
  {
    id: "05", num: 5, part: 1, ready: true,
    title: "תחליף הטריטון",
    blurb: "שני צלילים שמשותפים לשתי דומיננטות, ובס שיורד בחצאי טונים.",
    component: lazy(() => import("./unit05/Unit05").then((m) => ({ default: m.Unit05 }))),
    workbook: lazy(() => import("./unit05/Workbook05").then((m) => ({ default: m.Workbook05 }))),
  },
  {
    id: "06", num: 6, part: 2, ready: true,
    title: "מודוס לכל אקורד",
    blurb: "איזה סולם שייך לכל אקורד, ואיזה צליל בו מתנגש.",
    component: lazy(() => import("./unit06/Unit06").then((m) => ({ default: m.Unit06 }))),
    workbook: lazy(() => import("./unit06/Workbook06").then((m) => ({ default: m.Workbook06 }))),
  },
  {
    id: "07", num: 7, part: 2, ready: true,
    title: "מינור מלודי",
    blurb: "סולם אחד שנותן שישה אקורדים, מ־alt ועד חצי מוקטן.",
    component: lazy(() => import("./unit07/Unit07").then((m) => ({ default: m.Unit07 }))),
    workbook: lazy(() => import("./unit07/Workbook07").then((m) => ({ default: m.Workbook07 }))),
  },
  {
    id: "08", num: 8, part: 2, ready: true,
    title: "הסולם המוקטן וטונים שלמים",
    blurb: "סולמות שחוזרים על עצמם, ואקורדים שזזים בתוכם.",
    component: lazy(() => import("./unit08/Unit08").then((m) => ({ default: m.Unit08 }))),
    workbook: lazy(() => import("./unit08/Workbook08").then((m) => ({ default: m.Workbook08 }))),
  },
  {
    id: "09", num: 9, part: 2, ready: true,
    title: "מבנים עליונים",
    blurb: "משולש פשוט ביד ימין שהופך דומיננטה לצבעונית.",
    component: lazy(() => import("./unit09/Unit09").then((m) => ({ default: m.Unit09 }))),
    workbook: lazy(() => import("./unit09/Workbook09").then((m) => ({ default: m.Workbook09 }))),
  },
  {
    id: "10", num: 10, part: 2, ready: true,
    title: "קוורטות ופנטטוניות",
    blurb: "לבנות בקוורטות, לזוז במקביל, ולצאת מהסולם ולחזור.",
    component: lazy(() => import("./unit10/Unit10").then((m) => ({ default: m.Unit10 }))),
    workbook: lazy(() => import("./unit10/Workbook10").then((m) => ({ default: m.Workbook10 }))),
  },
  {
    id: "11", num: 11, part: 3, ready: true,
    title: "סולם אחד לשני אקורדים",
    blurb: "שוכחים מה־ii: סולם הדומיננטה מכסה את שניהם.",
    component: lazy(() => import("./unit11/Unit11").then((m) => ({ default: m.Unit11 }))),
    workbook: lazy(() => import("./unit11/Workbook11").then((m) => ({ default: m.Workbook11 }))),
  },
  {
    id: "12", num: 12, part: 3, ready: true,
    title: "חצאי טונים שנופלים נכון",
    blurb: "צליל אחד נוסף, וצלילי האקורד חוזרים אל הפעמה.",
    component: lazy(() => import("./unit12/Unit12").then((m) => ({ default: m.Unit12 }))),
    workbook: lazy(() => import("./unit12/Workbook12").then((m) => ({ default: m.Workbook12 }))),
  },
  {
    id: "13", num: 13, part: 3, ready: true,
    title: "סולם הסקסטה־מוקטן",
    blurb: "שמונה מדרגות שמתחלפות בין בית לתנועה.",
    component: lazy(() => import("./unit13/Unit13").then((m) => ({ default: m.Unit13 }))),
    workbook: lazy(() => import("./unit13/Workbook13").then((m) => ({ default: m.Workbook13 }))),
  },
  {
    id: "14", num: 14, part: 3, ready: true,
    title: "אקורדים שזזים",
    blurb: "במקום להחזיק אקורד, מזיזים כל קול מדרגה אחת.",
    component: lazy(() => import("./unit14/Unit14").then((m) => ({ default: m.Unit14 }))),
    workbook: lazy(() => import("./unit14/Workbook14").then((m) => ({ default: m.Workbook14 }))),
  },
  {
    id: "15", num: 15, part: 3, ready: true,
    title: "אקורדי בלוק",
    blurb: "מנגינה שכל צליל שלה גורר אחריו אקורד שלם.",
    component: lazy(() => import("./unit15/Unit15").then((m) => ({ default: m.Unit15 }))),
    workbook: lazy(() => import("./unit15/Workbook15").then((m) => ({ default: m.Workbook15 }))),
  },
  {
    id: "16", num: 16, part: 4, ready: true,
    title: "יד שמאל: סטרייד ו־shells",
    blurb: "בס, אקורד, ושני צלילים שמספיקים להרמוניה שלמה.",
    component: lazy(() => import("./unit16/Unit16").then((m) => ({ default: m.Unit16 }))),
    workbook: lazy(() => import("./unit16/Workbook16").then((m) => ({ default: m.Workbook16 }))),
  },
  {
    id: "17", num: 17, part: 4, ready: true,
    title: "ליווי",
    blurb: "איפה לשים אקורד בתיבה, ואיך לא להפריע למנגינה.",
    component: lazy(() => import("./unit17/Unit17").then((m) => ({ default: m.Unit17 }))),
    workbook: lazy(() => import("./unit17/Workbook17").then((m) => ({ default: m.Workbook17 }))),
  },
  {
    id: "18", num: 18, part: 4, ready: true,
    title: "בלוז ו״ריתם״",
    blurb: "שתי צורות שכל נגן ג׳אז מכיר בעל פה.",
    component: lazy(() => import("./unit18/Unit18").then((m) => ({ default: m.Unit18 }))),
    workbook: lazy(() => import("./unit18/Workbook18").then((m) => ({ default: m.Workbook18 }))),
  },
  {
    id: "19", num: 19, part: 4, ready: true,
    title: "לשנות הרמוניה, ועד קולטריין",
    blurb: "להוסיף, להחליף ולחבר, עד שלושה מרכזים שווים.",
    component: lazy(() => import("./unit19/Unit19").then((m) => ({ default: m.Unit19 }))),
    workbook: lazy(() => import("./unit19/Workbook19").then((m) => ({ default: m.Workbook19 }))),
  },
  {
    id: "20", num: 20, part: 4, ready: true,
    title: "סינתזה",
    blurb: "מנגינה אחת בחמש דרכים, ואיך בוחרים ביניהן.",
    component: lazy(() => import("./unit20/Unit20").then((m) => ({ default: m.Unit20 }))),
    workbook: lazy(() => import("./unit20/Workbook20").then((m) => ({ default: m.Workbook20 }))),
  },
  {
    id: "21", num: 21, part: 5, ready: true,
    title: "פריסות פתוחות",
    blurb: "אותם ארבעה קולות, אחד מהם אוקטבה למטה, ופתאום יש אוויר.",
    component: lazy(() => import("./unit21/Unit21").then((m) => ({ default: m.Unit21 }))),
    workbook: lazy(() => import("./unit21/Workbook21").then((m) => ({ default: m.Workbook21 }))),
  },
  {
    id: "22", num: 22, part: 5, ready: true,
    title: "מונטונו",
    blurb: "קלאבה, בס שמקדים, ודמות של שתי תיבות לשתי ידיים.",
    component: lazy(() => import("./unit22/Unit22").then((m) => ({ default: m.Unit22 }))),
    workbook: lazy(() => import("./unit22/Workbook22").then((m) => ({ default: m.Workbook22 }))),
  },
];
